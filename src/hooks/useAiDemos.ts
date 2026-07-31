import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface AiDemo {
  id: string;
  title: string;
  description: string | null;
  content: string;
  thumbnail_url: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export const useAiDemos = (publishedOnly = true) => {
  return useQuery({
    queryKey: ["ai-demos", publishedOnly],
    queryFn: async () => {
      let query = supabase
        .from("ai_demos")
        .select("*")
        .order("created_at", { ascending: false });

      if (publishedOnly) {
        query = query.eq("is_published", true);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as AiDemo[];
    },
  });
};

export const useAiDemo = (id: string) => {
  return useQuery({
    queryKey: ["ai-demo", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ai_demos")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as AiDemo;
    },
    enabled: !!id,
  });
};

export const useCreateAiDemo = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (demo: {
      title: string;
      description?: string;
      content: string;
      thumbnail_url?: string;
      is_published?: boolean;
    }) => {
      const { data, error } = await supabase
        .from("ai_demos")
        .insert(demo)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-demos"] });
      toast({ title: "체험 콘텐츠가 등록되었습니다." });
    },
    onError: (error: Error) => {
      toast({
        title: "등록 실패",
        description: error.message,
        variant: "destructive",
      });
    },
  });
};

export const useUpdateAiDemo = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<AiDemo> & { id: string }) => {
      const { data, error } = await supabase
        .from("ai_demos")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-demos"] });
      toast({ title: "수정되었습니다." });
    },
    onError: (error: Error) => {
      toast({
        title: "수정 실패",
        description: error.message,
        variant: "destructive",
      });
    },
  });
};

export const useDeleteAiDemo = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("ai_demos").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-demos"] });
      toast({ title: "삭제되었습니다." });
    },
    onError: (error: Error) => {
      toast({
        title: "삭제 실패",
        description: error.message,
        variant: "destructive",
      });
    },
  });
};
