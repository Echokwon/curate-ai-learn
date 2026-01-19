import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { type NewsTab, type NewsTopic, type DifficultyLevel } from "@/data/dummyNews";

type DatabaseDifficulty = 'beginner' | 'basic' | 'practical' | 'advanced';

const difficultyToDb: Record<DifficultyLevel, DatabaseDifficulty> = {
  '입문': 'beginner',
  '기초': 'basic',
  '실전': 'practical',
  '심화': 'advanced',
};

const dbToDifficulty: Record<DatabaseDifficulty, DifficultyLevel> = {
  beginner: '입문',
  basic: '기초',
  practical: '실전',
  advanced: '심화',
};

export type NewsSourceType = 'kaec_pick' | 'ai_auto';

export interface NewsFormData {
  title: string;
  summary: string;
  content_points: string[];
  thumbnail_url?: string;
  topic: NewsTopic;
  difficulty: DifficultyLevel;
  published_at: string;
  read_time_minutes: number;
  source_name: string;
  source_url?: string;
  kaec_comment_importance: string;
  kaec_comment_impact: string;
  kaec_comment_action: string;
  display_tab: NewsTab;
  source_type: NewsSourceType;
}

export interface NewsDbItem {
  id: string;
  title: string;
  summary: string;
  content_points: string[];
  thumbnail_url: string | null;
  topic: NewsTopic;
  difficulty: DatabaseDifficulty;
  published_at: string;
  read_time_minutes: number;
  source_name: string;
  source_url: string | null;
  kaec_comment_importance: string;
  kaec_comment_impact: string;
  kaec_comment_action: string;
  display_tab: NewsTab;
  source_type: NewsSourceType;
  created_at: string;
  updated_at: string;
}

export function useAllNews() {
  return useQuery({
    queryKey: ['admin-news'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('published_at', { ascending: false });

      if (error) throw error;
      return (data || []) as unknown as NewsDbItem[];
    },
  });
}

export function useAddNews() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (formData: NewsFormData) => {
      const { error } = await supabase.from('news').insert({
        title: formData.title,
        summary: formData.summary,
        content_points: formData.content_points,
        thumbnail_url: formData.thumbnail_url || null,
        topic: formData.topic,
        difficulty: difficultyToDb[formData.difficulty] as any,
        published_at: formData.published_at,
        read_time_minutes: formData.read_time_minutes,
        source_name: formData.source_name,
        source_url: formData.source_url || null,
        kaec_comment_importance: formData.kaec_comment_importance,
        kaec_comment_impact: formData.kaec_comment_impact,
        kaec_comment_action: formData.kaec_comment_action,
        display_tab: formData.display_tab,
        source_type: formData.source_type,
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-news'] });
      queryClient.invalidateQueries({ queryKey: ['news'] });
      toast({ title: "뉴스가 추가되었습니다." });
    },
    onError: (error) => {
      console.error('Add news error:', error);
      toast({ title: "뉴스 추가 실패", variant: "destructive" });
    },
  });
}

export function useUpdateNews() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: NewsFormData }) => {
      const { error } = await supabase
        .from('news')
        .update({
          title: formData.title,
          summary: formData.summary,
          content_points: formData.content_points,
          thumbnail_url: formData.thumbnail_url || null,
          topic: formData.topic,
          difficulty: difficultyToDb[formData.difficulty] as any,
          published_at: formData.published_at,
          read_time_minutes: formData.read_time_minutes,
          source_name: formData.source_name,
          source_url: formData.source_url || null,
          kaec_comment_importance: formData.kaec_comment_importance,
          kaec_comment_impact: formData.kaec_comment_impact,
          kaec_comment_action: formData.kaec_comment_action,
          display_tab: formData.display_tab,
          source_type: formData.source_type,
        })
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-news'] });
      queryClient.invalidateQueries({ queryKey: ['news'] });
      toast({ title: "뉴스가 수정되었습니다." });
    },
    onError: (error) => {
      console.error('Update news error:', error);
      toast({ title: "뉴스 수정 실패", variant: "destructive" });
    },
  });
}

export function useDeleteNews() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-news'] });
      queryClient.invalidateQueries({ queryKey: ['news'] });
      toast({ title: "뉴스가 삭제되었습니다." });
    },
    onError: (error) => {
      console.error('Delete news error:', error);
      toast({ title: "뉴스 삭제 실패", variant: "destructive" });
    },
  });
}

export { dbToDifficulty, difficultyToDb };
