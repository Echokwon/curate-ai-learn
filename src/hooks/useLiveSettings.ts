import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface LiveSettings {
  id: string;
  is_live: boolean;
  title: string;
  embed_url: string;
  notice: string;
  started_at: string | null;
  ended_at: string | null;
  vod_video_id: string | null;
  vod_url: string | null;
  updated_at: string;
}

export const useLiveSettings = (enabled = true) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["live_settings"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("live_settings" as never)
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) {
        // Unauthenticated users will get RLS errors — return null gracefully
        if (error.code === "PGRST116" || error.message?.includes("permission")) return null;
        return null;
      }
      return (data as unknown as LiveSettings) ?? null;
    },
  });

  useEffect(() => {
    if (!enabled) return;
    const channel = supabase
      .channel("live_settings_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "live_settings" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["live_settings"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient, enabled]);

  return query;
};
