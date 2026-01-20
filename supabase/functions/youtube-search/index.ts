import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface YouTubeSearchParams {
  difficulty: string;
  purposeTags?: string[];
  jobTags?: string[];
  toolTags?: string[];
  maxResults?: number;
}

interface YouTubeVideo {
  id: string;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  duration: string;
  durationSeconds: number;
}

// Search query templates for AI recommendations
const searchQueryTemplates = [
  "{tool} {difficulty} 사용법",
  "{tool} {purpose} 활용",
  "{tool} 초보자 가이드",
  "{tool} 실전 활용",
  "AI {purpose} 자동화",
  "{tool} 튜토리얼 한국어",
  "{job} AI 활용법",
  "{job} {tool} 사용법",
  "생성형 AI {purpose}",
  "{difficulty} AI 강의",
];

function generateSearchQuery(params: YouTubeSearchParams): string {
  const { difficulty, purposeTags = [], jobTags = [], toolTags = [] } = params;
  
  const tool = toolTags[Math.floor(Math.random() * toolTags.length)] || "ChatGPT";
  const purpose = purposeTags[Math.floor(Math.random() * purposeTags.length)] || "업무";
  const job = jobTags[Math.floor(Math.random() * jobTags.length)] || "";
  
  const template = searchQueryTemplates[Math.floor(Math.random() * searchQueryTemplates.length)];
  
  return template
    .replace("{tool}", tool)
    .replace("{purpose}", purpose)
    .replace("{job}", job)
    .replace("{difficulty}", difficulty)
    .trim();
}

function parseDuration(duration: string): number {
  // Parse ISO 8601 duration (PT1H2M3S)
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  
  const hours = parseInt(match[1] || "0");
  const minutes = parseInt(match[2] || "0");
  const seconds = parseInt(match[3] || "0");
  
  return hours * 3600 + minutes * 60 + seconds;
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

async function searchYouTubeVideos(
  apiKey: string,
  query: string,
  maxResults: number = 10
): Promise<YouTubeVideo[]> {
  // Search for videos
  const searchUrl = new URL("https://www.googleapis.com/youtube/v3/search");
  searchUrl.searchParams.set("part", "snippet");
  searchUrl.searchParams.set("q", query);
  searchUrl.searchParams.set("type", "video");
  searchUrl.searchParams.set("maxResults", String(maxResults));
  searchUrl.searchParams.set("relevanceLanguage", "ko");
  searchUrl.searchParams.set("videoDuration", "medium"); // 4-20 minutes
  searchUrl.searchParams.set("order", "relevance");
  searchUrl.searchParams.set("key", apiKey);

  console.log(`Searching YouTube for: ${query}`);
  
  const searchResponse = await fetch(searchUrl.toString());
  if (!searchResponse.ok) {
    const errorText = await searchResponse.text();
    console.error("YouTube search error:", errorText);
    throw new Error(`YouTube search failed: ${searchResponse.status}`);
  }
  
  const searchData = await searchResponse.json();
  const videoIds = searchData.items?.map((item: any) => item.id.videoId) || [];
  
  if (videoIds.length === 0) {
    return [];
  }

  // Get video details including duration
  const videosUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
  videosUrl.searchParams.set("part", "snippet,contentDetails");
  videosUrl.searchParams.set("id", videoIds.join(","));
  videosUrl.searchParams.set("key", apiKey);

  const videosResponse = await fetch(videosUrl.toString());
  if (!videosResponse.ok) {
    throw new Error(`YouTube videos API failed: ${videosResponse.status}`);
  }
  
  const videosData = await videosResponse.json();
  
  return videosData.items
    ?.map((item: any) => {
      const durationSeconds = parseDuration(item.contentDetails.duration);
      
      // Filter out shorts (< 180 seconds) and very long videos (> 3600 seconds for beginner)
      if (durationSeconds < 180) return null;
      
      return {
        id: item.id,
        title: item.snippet.title,
        channelName: item.snippet.channelTitle,
        thumbnailUrl: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
        duration: formatDuration(durationSeconds),
        durationSeconds,
      };
    })
    .filter(Boolean) as YouTubeVideo[];
}

async function generateAiReason(title: string, difficulty: string): Promise<string> {
  // Simple AI reason generation without calling external LLM
  const reasons = [
    `${difficulty} 수준에 딱 맞는 내용으로, 핵심만 빠르게 익힐 수 있어요.`,
    `실무에서 바로 활용할 수 있는 팁이 가득해요.`,
    `단계별로 차근차근 설명해서 따라하기 쉬워요.`,
    `최신 AI 트렌드를 반영한 실용적인 강의예요.`,
    `한국어로 쉽게 설명해서 이해가 잘 돼요.`,
    `입문자도 부담없이 시작할 수 있는 콘텐츠예요.`,
    `업무 생산성을 높이는 꿀팁이 담겨있어요.`,
    `다른 분들의 좋은 반응을 받은 영상이에요.`,
  ];
  
  return reasons[Math.floor(Math.random() * reasons.length)];
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authentication check
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return new Response(
        JSON.stringify({ success: false, error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });

    // Verify the JWT token
    const token = authHeader.replace('Bearer ', '');
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    
    if (claimsError || !claimsData?.claims) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid or expired token' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const userId = claimsData.claims.sub;

    // Check if user has admin role
    const { data: roleData } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .eq('role', 'admin')
      .maybeSingle();

    if (!roleData) {
      return new Response(
        JSON.stringify({ success: false, error: 'Admin access required' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const YOUTUBE_API_KEY = Deno.env.get("YOUTUBE_API_KEY");
    
    if (!YOUTUBE_API_KEY) {
      console.log("YouTube API key not configured, returning empty results");
      return new Response(
        JSON.stringify({ success: true, videos: [], message: "API key not configured" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { difficulty, purposeTags, jobTags, toolTags, maxResults = 6 } = await req.json() as YouTubeSearchParams;
    
    // Generate search query
    const query = generateSearchQuery({ difficulty, purposeTags, jobTags, toolTags });
    
    console.log(`User ${userId} searching YouTube:`, query);
    
    // Search YouTube
    const youtubeVideos = await searchYouTubeVideos(YOUTUBE_API_KEY, query, maxResults);
    
    // Create Supabase client with service role for database writes
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    // Check for existing videos to avoid duplicates
    const existingIds = (
      await supabaseAdmin
        .from("videos")
        .select("youtube_id")
        .in("youtube_id", youtubeVideos.map((v) => v.id))
    ).data?.map((v) => v.youtube_id) || [];

    const newVideos = youtubeVideos.filter((v) => !existingIds.includes(v.id));
    
    // Insert new videos
    const insertedVideos = [];
    for (const video of newVideos) {
      const aiReason = await generateAiReason(video.title, difficulty);
      
      const { data, error } = await supabaseAdmin
        .from("videos")
        .insert({
          source_type: "ai_auto",
          title: video.title,
          youtube_id: video.id,
          youtube_url: `https://www.youtube.com/watch?v=${video.id}`,
          channel_name: video.channelName,
          thumbnail_url: video.thumbnailUrl,
          duration: video.duration,
          duration_seconds: video.durationSeconds,
          difficulty,
          purpose_tags: purposeTags || [],
          job_tags: jobTags || [],
          tool_tags: toolTags || [],
          ai_reason: aiReason,
          summary: aiReason,
          kaec_commentary: "",
        })
        .select()
        .single();

      if (data) {
        insertedVideos.push(data);
      } else if (error) {
        console.error("Insert error:", error);
      }
    }

    console.log(`User ${userId} inserted ${insertedVideos.length} new AI recommended videos`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        videos: insertedVideos,
        query,
        totalFound: youtubeVideos.length,
        newInserted: insertedVideos.length 
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    console.error("YouTube search error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});