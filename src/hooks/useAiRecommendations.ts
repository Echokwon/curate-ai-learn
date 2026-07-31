import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Video, transformVideo } from "./useVideos";

interface FetchAiRecommendationsParams {
  difficulty?: string;
  purposeTags?: string[];
  jobTags?: string[];
  toolTags?: string[];
}

// Fetch AI auto-recommended videos
export const useAiRecommendedVideos = (limit: number = 6) => {
  return useQuery({
    queryKey: ["videos", "ai_auto", limit],
    queryFn: async (): Promise<Video[]> => {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("source_type", "ai_auto")
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) throw error;
      return (data || []).map(transformVideo);
    },
  });
};

// Fetch KAEC Pick videos (admin curated)
export const useKaecPickVideos = (limit: number = 6) => {
  return useQuery({
    queryKey: ["videos", "kaec_pick", limit],
    queryFn: async (): Promise<Video[]> => {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("source_type", "kaec_pick")
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) throw error;
      return (data || []).map(transformVideo);
    },
  });
};

// Count AI recommended videos
export const useAiVideoCount = () => {
  return useQuery({
    queryKey: ["videos", "ai_auto", "count"],
    queryFn: async (): Promise<number> => {
      const { count, error } = await supabase
        .from("videos")
        .select("*", { count: "exact", head: true })
        .eq("source_type", "ai_auto");

      if (error) throw error;
      return count || 0;
    },
  });
};

// Trigger AI video collection
export const useFetchAiRecommendations = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: FetchAiRecommendationsParams) => {
      const response = await supabase.functions.invoke("youtube-search", {
        body: {
          difficulty: params.difficulty || "입문",
          purposeTags: params.purposeTags || ["업무", "학습"],
          jobTags: params.jobTags || [],
          toolTags: params.toolTags || ["ChatGPT", "AI"],
          maxResults: 6,
        },
      });

      if (response.error) {
        throw response.error;
      }

      return response.data;
    },
    onSuccess: () => {
      // Invalidate queries to refresh the video lists
      queryClient.invalidateQueries({ queryKey: ["videos"] });
    },
  });
};

// Auto-fetch AI recommendations if count is low
export const useAutoFetchAiRecommendations = (threshold: number = 30) => {
  const { data: count = 0 } = useAiVideoCount();
  const fetchMutation = useFetchAiRecommendations();

  const shouldFetch = count < threshold && !fetchMutation.isPending;

  return {
    count,
    shouldFetch,
    isLoading: fetchMutation.isPending,
    fetch: fetchMutation.mutate,
  };
};
