import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const jsonHeaders = { "Content-Type": "application/json" };

interface FacebookPost {
  id: string;
  message?: string;
  created_time?: string;
  permalink_url?: string;
}

function koreanDate(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(iso));
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function firstTitleLine(message?: string): string | null {
  const firstLine = message
    ?.split(/\r?\n/)
    .map((line) => line.trim())
    .find(Boolean);

  if (!firstLine?.startsWith("■")) return null;
  return firstLine.slice(0, 300);
}

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: jsonHeaders,
    });
  }

  const expectedSecret = Deno.env.get("FACEBOOK_SYNC_SECRET");
  if (!expectedSecret || req.headers.get("x-sync-secret") !== expectedSecret) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: jsonHeaders,
    });
  }

  const pageId = Deno.env.get("FACEBOOK_PAGE_ID") ?? "149914784879638";
  const pageToken = Deno.env.get("FACEBOOK_PAGE_ACCESS_TOKEN");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!pageToken || !supabaseUrl || !serviceRoleKey) {
    return new Response(JSON.stringify({ error: "Server secrets are not configured" }), {
      status: 500,
      headers: jsonHeaders,
    });
  }

  const graphUrl = new URL(`https://graph.facebook.com/v26.0/${pageId}/posts`);
  graphUrl.searchParams.set("fields", "id,message,created_time,permalink_url");
  graphUrl.searchParams.set("limit", "100");
  graphUrl.searchParams.set("access_token", pageToken);

  const graphResponse = await fetch(graphUrl);
  const graphData = await graphResponse.json();

  if (!graphResponse.ok) {
    console.error("Facebook Graph API error", graphData?.error?.code);
    return new Response(JSON.stringify({ error: "Facebook API request failed" }), {
      status: 502,
      headers: jsonHeaders,
    });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  let inserted = 0;
  let skipped = 0;
  const failures: Array<{ postId: string; reason: string }> = [];

  for (const post of (graphData.data ?? []) as FacebookPost[]) {
    const title = firstTitleLine(post.message);
    if (!title || !post.permalink_url || !post.created_time) {
      skipped += 1;
      continue;
    }

    const { data: existing, error: lookupError } = await supabase
      .from("news")
      .select("id")
      .eq("source_url", post.permalink_url)
      .limit(1);

    if (lookupError) {
      failures.push({ postId: post.id, reason: "duplicate check failed" });
      continue;
    }

    if (existing?.length) {
      skipped += 1;
      continue;
    }

    const { error: insertError } = await supabase.from("news").insert({
      title,
      summary: "Facebook 원본 게시물에서 바로 확인하세요.",
      content: "",
      content_points: [],
      thumbnail_url: null,
      topic: "generative_ai",
      difficulty: "입문",
      published_at: koreanDate(post.created_time),
      read_time_minutes: 1,
      source_name: "KAEC Facebook",
      source_url: post.permalink_url,
      kaec_comment_importance: "",
      kaec_comment_impact: "",
      kaec_comment_action: "",
      display_tab: "ceo_column",
      source_type: "kaec_pick",
    });

    if (insertError) {
      failures.push({ postId: post.id, reason: insertError.code ?? "insert failed" });
      continue;
    }

    inserted += 1;
  }

  return new Response(
    JSON.stringify({ success: failures.length === 0, inserted, skipped, failures }),
    { status: failures.length ? 207 : 200, headers: jsonHeaders },
  );
});
