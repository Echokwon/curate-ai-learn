import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { transformVideo, type Video } from "./useVideos";
import { toast } from "sonner";

type SaveType = "watch_later" | "favorite";

export const useSavedVideoIds = (saveType: SaveType) => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["savedVideoIds", saveType, user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("user_video_saves")
        .select("video_id")
        .eq("user_id", user.id)
        .eq("save_type", saveType);
      if (error) throw error;
      return (data || []).map((r) => r.video_id);
    },
    enabled: !!user,
  });
};

export const useSavedVideos = (saveType: SaveType) => {
  const { user } = useAuth();
  return useQuery<Video[]>({
    queryKey: ["savedVideos", saveType, user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data: saves, error: savesErr } = await supabase
        .from("user_video_saves")
        .select("video_id")
        .eq("user_id", user.id)
        .eq("save_type", saveType)
        .order("created_at", { ascending: false });
      if (savesErr) throw savesErr;
      if (!saves || saves.length === 0) return [];

      const ids = saves.map((s) => s.video_id);
      const { data: videos, error: vidErr } = await supabase
        .from("videos")
        .select("*")
        .in("id", ids);
      if (vidErr) throw vidErr;

      // Preserve order from saves
      const videoMap = new Map((videos || []).map((v) => [v.id, v]));
      return ids
        .map((id) => videoMap.get(id))
        .filter(Boolean)
        .map((v) => transformVideo(v!));
    },
    enabled: !!user,
  });
};

export const useToggleSave = () => {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      videoId,
      saveType,
      isSaved,
    }: {
      videoId: string;
      saveType: SaveType;
      isSaved: boolean;
    }) => {
      if (!user) throw new Error("로그인이 필요합니다");

      if (isSaved) {
        const { error } = await supabase
          .from("user_video_saves")
          .delete()
          .eq("user_id", user.id)
          .eq("video_id", videoId)
          .eq("save_type", saveType);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("user_video_saves")
          .insert({ user_id: user.id, video_id: videoId, save_type: saveType });
        if (error) throw error;
      }
    },
    onSuccess: (_, { saveType, isSaved }) => {
      qc.invalidateQueries({ queryKey: ["savedVideoIds", saveType] });
      qc.invalidateQueries({ queryKey: ["savedVideos", saveType] });
      toast.success(
        isSaved
          ? saveType === "favorite"
            ? "즐겨찾기에서 제거했습니다"
            : "나중에 보기에서 제거했습니다"
          : saveType === "favorite"
          ? "즐겨찾기에 추가했습니다"
          : "나중에 보기에 추가했습니다"
      );
    },
    onError: () => {
      toast.error("저장에 실패했습니다");
    },
  });
};
