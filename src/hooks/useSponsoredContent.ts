import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { getSessionAnalytics, getUserPreferences } from './useAnalytics';

export interface SponsoredContent {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  link_url: string;
  sponsor_name: string;
  display_label: string;
  target_difficulty: string[] | null;
  target_categories: string[] | null;
  min_views_required: number;
  min_dwell_time_seconds: number;
}

export const useSponsoredContent = (limit: number = 2) => {
  return useQuery({
    queryKey: ['sponsored-content', limit],
    queryFn: async () => {
      const analytics = await getSessionAnalytics();
      const prefs = getUserPreferences();
      
      // Fetch all active sponsored content
      const { data, error } = await supabase
        .from('sponsored_content')
        .select('*')
        .eq('is_active', true)
        .or(`start_date.is.null,start_date.lte.${new Date().toISOString().split('T')[0]}`)
        .or(`end_date.is.null,end_date.gte.${new Date().toISOString().split('T')[0]}`);
      
      if (error) throw error;
      
      // Filter based on targeting criteria
      const filtered = (data || []).filter((item: SponsoredContent) => {
        // Check view requirement
        if (item.min_views_required > 0 && analytics.viewCount < item.min_views_required) {
          return false;
        }
        
        // Check dwell time requirement
        if (item.min_dwell_time_seconds > 0 && analytics.totalDwellTime < item.min_dwell_time_seconds) {
          return false;
        }
        
        // Check difficulty targeting
        if (item.target_difficulty && item.target_difficulty.length > 0) {
          if (prefs.difficulty && !item.target_difficulty.includes(prefs.difficulty)) {
            return false;
          }
        }
        
        // Check category targeting
        if (item.target_categories && item.target_categories.length > 0) {
          if (prefs.categories && prefs.categories.length > 0) {
            const hasMatch = prefs.categories.some((cat: string) => 
              item.target_categories?.includes(cat)
            );
            if (!hasMatch) return false;
          }
        }
        
        return true;
      });
      
      // Return limited results, randomized
      return filtered
        .sort(() => Math.random() - 0.5)
        .slice(0, limit) as SponsoredContent[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Admin hook for managing sponsored content
export const useAllSponsoredContent = () => {
  return useQuery({
    queryKey: ['sponsored-content-admin'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sponsored_content')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as SponsoredContent[];
    },
  });
};
