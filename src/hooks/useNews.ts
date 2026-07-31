import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { dummyNews, type NewsItem, type NewsTopic, type NewsDbTab, type NewsTab, type DifficultyLevel, type NewsSourceType } from "@/data/dummyNews";

type DatabaseDifficulty = '입문' | '기초' | '실전' | '심화';

const difficultyMap: Record<DatabaseDifficulty, DifficultyLevel> = {
  '입문': '입문',
  '기초': '기초',
  '실전': '실전',
  '심화': '심화',
};

const reverseDifficultyMap: Record<DifficultyLevel, DatabaseDifficulty> = {
  '입문': '입문',
  '기초': '기초',
  '실전': '실전',
  '심화': '심화',
};

interface UseNewsOptions {
  tab?: NewsDbTab;
  topic?: NewsTopic;
  difficulty?: DifficultyLevel;
  search?: string;
  sourceType?: NewsSourceType;
}

export function useNews(options: UseNewsOptions = {}) {
  return useQuery({
    queryKey: ['news', options],
    queryFn: async () => {
      let query = supabase
        .from('news')
        .select('*')
        .order('published_at', { ascending: false });

      if (options.tab) {
        query = query.eq('display_tab', options.tab);
      }
      if (options.topic) {
        query = query.eq('topic', options.topic);
      }
      if (options.difficulty) {
        const dbDifficulty = reverseDifficultyMap[options.difficulty];
        query = query.eq('difficulty', dbDifficulty as any);
      }
      if (options.search) {
        query = query.or(`title.ilike.%${options.search}%,summary.ilike.%${options.search}%`);
      }
      if (options.sourceType) {
        query = query.eq('source_type', options.sourceType);
      }

      const { data, error } = await query;

      if (error) throw error;

      // If no data from DB, fall back to dummy data with filters
      if (!data || data.length === 0) {
        let filtered = [...dummyNews];
        if (options.tab) {
          filtered = filtered.filter(n => n.display_tab === options.tab);
        }
        if (options.topic) {
          filtered = filtered.filter(n => n.topic === options.topic);
        }
        if (options.difficulty) {
          filtered = filtered.filter(n => n.difficulty === options.difficulty);
        }
        if (options.search) {
          const searchLower = options.search.toLowerCase();
          filtered = filtered.filter(n => 
            n.title.toLowerCase().includes(searchLower) || 
            n.summary.toLowerCase().includes(searchLower)
          );
        }
        if (options.sourceType) {
          filtered = filtered.filter(n => n.source_type === options.sourceType);
        }
        return filtered;
      }

      return data.map((item): NewsItem => ({
        id: item.id,
        title: item.title,
        summary: item.summary,
        content: (item as any).content || undefined,
        content_points: item.content_points || [],
        thumbnail_url: item.thumbnail_url || undefined,
        topic: item.topic as NewsTopic,
        difficulty: difficultyMap[item.difficulty as DatabaseDifficulty] || '기초',
        published_at: item.published_at,
        read_time_minutes: item.read_time_minutes,
        source_name: item.source_name,
        source_url: item.source_url || '',
        kaec_comment_importance: item.kaec_comment_importance,
        kaec_comment_impact: item.kaec_comment_impact,
        kaec_comment_action: item.kaec_comment_action,
        display_tab: item.display_tab as NewsTab,
        source_type: (item.source_type as NewsSourceType) || 'kaec_pick',
      }));
    },
  });
}

// Fetch KAEC picked news
export function useKaecPickNews(limit?: number) {
  return useQuery({
    queryKey: ['news', 'kaec_pick', limit],
    queryFn: async (): Promise<NewsItem[]> => {
      let query = supabase
        .from('news')
        .select('*')
        .eq('source_type', 'kaec_pick')
        .order('published_at', { ascending: false });

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;

      if (error || !data || data.length === 0) {
        const filtered = dummyNews.filter(n => n.source_type === 'kaec_pick');
        return limit ? filtered.slice(0, limit) : filtered;
      }

      return data.map((item): NewsItem => ({
        id: item.id,
        title: item.title,
        summary: item.summary,
        content: (item as any).content || undefined,
        content_points: item.content_points || [],
        thumbnail_url: item.thumbnail_url || undefined,
        topic: item.topic as NewsTopic,
        difficulty: difficultyMap[item.difficulty as DatabaseDifficulty] || '기초',
        published_at: item.published_at,
        read_time_minutes: item.read_time_minutes,
        source_name: item.source_name,
        source_url: item.source_url || '',
        kaec_comment_importance: item.kaec_comment_importance,
        kaec_comment_impact: item.kaec_comment_impact,
        kaec_comment_action: item.kaec_comment_action,
        display_tab: item.display_tab as NewsTab,
        source_type: 'kaec_pick',
      }));
    },
  });
}

// Fetch AI auto-picked news
export function useAiPickNews(limit?: number) {
  return useQuery({
    queryKey: ['news', 'ai_auto', limit],
    queryFn: async (): Promise<NewsItem[]> => {
      let query = supabase
        .from('news')
        .select('*')
        .eq('source_type', 'ai_auto')
        .order('published_at', { ascending: false });

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;

      if (error || !data || data.length === 0) {
        const filtered = dummyNews.filter(n => n.source_type === 'ai_auto');
        return limit ? filtered.slice(0, limit) : filtered;
      }

      return data.map((item): NewsItem => ({
        id: item.id,
        title: item.title,
        summary: item.summary,
        content: (item as any).content || undefined,
        content_points: item.content_points || [],
        thumbnail_url: item.thumbnail_url || undefined,
        topic: item.topic as NewsTopic,
        difficulty: difficultyMap[item.difficulty as DatabaseDifficulty] || '기초',
        published_at: item.published_at,
        read_time_minutes: item.read_time_minutes,
        source_name: item.source_name,
        source_url: item.source_url || '',
        kaec_comment_importance: item.kaec_comment_importance,
        kaec_comment_impact: item.kaec_comment_impact,
        kaec_comment_action: item.kaec_comment_action,
        display_tab: item.display_tab as NewsTab,
        source_type: 'ai_auto',
      }));
    },
  });
}

export function useNewsById(id: string) {
  return useQuery({
    queryKey: ['news', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        // Fall back to dummy data
        const dummyItem = dummyNews.find(n => n.id === id);
        if (dummyItem) return dummyItem;
        throw error;
      }

      const item = data;
      return {
        id: item.id,
        title: item.title,
        summary: item.summary,
        content: (item as any).content || undefined,
        content_points: item.content_points || [],
        thumbnail_url: item.thumbnail_url || undefined,
        topic: item.topic as NewsTopic,
        difficulty: difficultyMap[item.difficulty as DatabaseDifficulty] || '기초',
        published_at: item.published_at,
        read_time_minutes: item.read_time_minutes,
        source_name: item.source_name,
        source_url: item.source_url || '',
        kaec_comment_importance: item.kaec_comment_importance,
        kaec_comment_impact: item.kaec_comment_impact,
        kaec_comment_action: item.kaec_comment_action,
        display_tab: item.display_tab as NewsTab,
        source_type: (item.source_type as NewsSourceType) || 'kaec_pick',
      } as NewsItem;
    },
    enabled: !!id,
  });
}

export function useRelatedNews(currentId: string, topic: NewsTopic, limit = 6) {
  return useQuery({
    queryKey: ['related-news', currentId, topic],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('topic', topic)
        .neq('id', currentId)
        .order('published_at', { ascending: false })
        .limit(limit);

      if (error || !data || data.length === 0) {
        // Fall back to dummy data
        return dummyNews
          .filter(n => n.topic === topic && n.id !== currentId)
          .slice(0, limit);
      }

      return data.map((item): NewsItem => ({
        id: item.id,
        title: item.title,
        summary: item.summary,
        content: (item as any).content || undefined,
        content_points: item.content_points || [],
        thumbnail_url: item.thumbnail_url || undefined,
        topic: item.topic as NewsTopic,
        difficulty: difficultyMap[item.difficulty as DatabaseDifficulty] || '기초',
        published_at: item.published_at,
        read_time_minutes: item.read_time_minutes,
        source_name: item.source_name,
        source_url: item.source_url || '',
        kaec_comment_importance: item.kaec_comment_importance,
        kaec_comment_impact: item.kaec_comment_impact,
        kaec_comment_action: item.kaec_comment_action,
        display_tab: item.display_tab as NewsTab,
        source_type: (item.source_type as NewsSourceType) || 'kaec_pick',
      }));
    },
    enabled: !!currentId && !!topic,
  });
}
