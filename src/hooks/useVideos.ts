import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type VideoRow = Database["public"]["Tables"]["videos"]["Row"];

export interface Video {
  id: string;
  title: string;
  youtubeUrl: string;
  youtubeId?: string;
  thumbnailUrl: string;
  channelName: string;
  duration: string;
  durationSeconds?: number;
  difficulty: "입문" | "기초" | "실전" | "심화";
  purposeTags: string[];
  jobTags: string[];
  toolTags: string[];
  summary: string;
  kaecCommentary: string;
  relatedVideoIds: string[];
  createdAt: string;
  isWeeklyPick: boolean;
  isTodaysPick: boolean;
  sourceType: "kaec_pick" | "ai_auto";
  aiReason?: string;
}

// Transform database row to Video interface
export const transformVideo = (row: VideoRow): Video => ({
  id: row.id,
  title: row.title,
  youtubeUrl: row.youtube_url,
  youtubeId: (row as any).youtube_id || undefined,
  thumbnailUrl: row.thumbnail_url,
  channelName: row.channel_name,
  duration: row.duration,
  durationSeconds: (row as any).duration_seconds || undefined,
  difficulty: row.difficulty as Video["difficulty"],
  purposeTags: row.purpose_tags || [],
  jobTags: row.job_tags || [],
  toolTags: row.tool_tags || [],
  summary: row.summary,
  kaecCommentary: row.kaec_commentary,
  relatedVideoIds: row.related_video_ids || [],
  createdAt: row.created_at,
  isWeeklyPick: row.is_weekly_pick,
  isTodaysPick: row.is_todays_pick,
  sourceType: ((row as any).source_type as "kaec_pick" | "ai_auto") || "kaec_pick",
  aiReason: (row as any).ai_reason || undefined,
});

// Fetch all videos
export const useVideos = () => {
  return useQuery({
    queryKey: ["videos"],
    queryFn: async (): Promise<Video[]> => {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data || []).map(transformVideo);
    },
  });
};

// Fetch videos by difficulty
export const useVideosByDifficulty = (difficulty: Video["difficulty"]) => {
  return useQuery({
    queryKey: ["videos", "difficulty", difficulty],
    queryFn: async (): Promise<Video[]> => {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("difficulty", difficulty)
        .order("created_at", { ascending: true });

      if (error) throw error;
      return (data || []).map(transformVideo);
    },
  });
};

// Fetch today's picks
export const useTodaysPicks = () => {
  return useQuery({
    queryKey: ["videos", "todaysPicks"],
    queryFn: async (): Promise<Video[]> => {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("is_todays_pick", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data || []).map(transformVideo);
    },
  });
};

// Fetch weekly picks
export const useWeeklyPicks = () => {
  return useQuery({
    queryKey: ["videos", "weeklyPicks"],
    queryFn: async (): Promise<Video[]> => {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("is_weekly_pick", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data || []).map(transformVideo);
    },
  });
};

// Fetch single video by ID
export const useVideo = (id: string) => {
  return useQuery({
    queryKey: ["videos", id],
    queryFn: async (): Promise<Video | null> => {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data ? transformVideo(data) : null;
    },
    enabled: !!id,
  });
};

// Fetch related videos
export const useRelatedVideos = (videoId: string, relatedIds: string[]) => {
  return useQuery({
    queryKey: ["videos", "related", videoId],
    queryFn: async (): Promise<Video[]> => {
      if (relatedIds.length === 0) return [];
      
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .in("id", relatedIds);

      if (error) throw error;
      return (data || []).map(transformVideo);
    },
    enabled: relatedIds.length > 0,
  });
};

// Difficulty utilities
export const difficultyOrder: Video["difficulty"][] = ["입문", "기초", "실전", "심화"];

export const getDifficultyColor = (difficulty: Video["difficulty"]): string => {
  switch (difficulty) {
    case "입문":
      return "bg-difficulty-beginner";
    case "기초":
      return "bg-difficulty-basic";
    case "실전":
      return "bg-difficulty-practical";
    case "심화":
      return "bg-difficulty-advanced";
    default:
      return "bg-muted";
  }
};
