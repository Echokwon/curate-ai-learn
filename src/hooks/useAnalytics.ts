import { useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

// Generate or retrieve anonymous session ID
const getSessionId = (): string => {
  const key = 'kaec_session_id';
  let sessionId = localStorage.getItem(key);
  
  if (!sessionId) {
    sessionId = `anon_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem(key, sessionId);
  }
  
  return sessionId;
};

// Get user preferences from localStorage
export const getUserPreferences = () => {
  const prefsKey = 'kaec_user_prefs';
  const stored = localStorage.getItem(prefsKey);
  return stored ? JSON.parse(stored) : { difficulty: null, categories: [] };
};

// Save user preferences
export const setUserPreferences = (prefs: { difficulty?: string; categories?: string[] }) => {
  const prefsKey = 'kaec_user_prefs';
  const current = getUserPreferences();
  const updated = { ...current, ...prefs };
  localStorage.setItem(prefsKey, JSON.stringify(updated));
  
  // Update session in database
  const sessionId = getSessionId();
  supabase
    .from('anonymous_sessions')
    .upsert({
      session_id: sessionId,
      preferred_difficulty: updated.difficulty,
      interest_categories: updated.categories,
      last_seen_at: new Date().toISOString(),
    }, { onConflict: 'session_id' })
    .then(() => {});
};

// Track page view
const trackPageView = async (pagePath: string, pageTitle?: string) => {
  const sessionId = getSessionId();
  
  try {
    await supabase.from('page_views').insert({
      session_id: sessionId,
      page_path: pagePath,
      page_title: pageTitle || document.title,
      referrer: document.referrer || null,
    });
  } catch (error) {
    console.error('Failed to track page view:', error);
  }
};

// Track content interaction
export const trackContentInteraction = async (
  contentType: 'video' | 'news' | 'article',
  contentId: string,
  interactionType: 'view' | 'click' | 'complete',
  dwellTimeSeconds?: number
) => {
  const sessionId = getSessionId();
  
  try {
    await supabase.from('content_interactions').insert({
      session_id: sessionId,
      content_type: contentType,
      content_id: contentId,
      interaction_type: interactionType,
      dwell_time_seconds: dwellTimeSeconds || 0,
    });
  } catch (error) {
    console.error('Failed to track interaction:', error);
  }
};

// Track sponsor impression
export const trackSponsorImpression = async (
  sponsoredContentId: string,
  impressionType: 'view' | 'click' = 'view'
) => {
  const sessionId = getSessionId();
  
  try {
    await supabase.from('sponsor_impressions').insert({
      session_id: sessionId,
      sponsored_content_id: sponsoredContentId,
      impression_type: impressionType,
    });
  } catch (error) {
    console.error('Failed to track sponsor impression:', error);
  }
};

// Track service icon click on hub/branch pages
export const trackServiceClick = async (serviceHref: string, serviceName: string) => {
  const sessionId = getSessionId();
  try {
    await supabase.from('page_views').insert({
      session_id: sessionId,
      page_path: `/_event/service_click${serviceHref}`,
      page_title: `service_click: ${serviceName}`,
      referrer: typeof window !== 'undefined' ? window.location.pathname : null,
    });
  } catch (error) {
    console.error('Failed to track service click:', error);
  }
};

// Track service hub search
export const trackServiceSearch = async (query: string) => {
  if (!query.trim()) return;
  const sessionId = getSessionId();
  try {
    await supabase.from('page_views').insert({
      session_id: sessionId,
      page_path: `/_event/service_search`,
      page_title: `service_search: ${query}`,
      referrer: typeof window !== 'undefined' ? window.location.pathname : null,
    });
  } catch (error) {
    console.error('Failed to track service search:', error);
  }
};

// Track service hub category filter change
export const trackServiceFilter = async (category: string, sort?: string) => {
  const sessionId = getSessionId();
  try {
    await supabase.from('page_views').insert({
      session_id: sessionId,
      page_path: `/_event/service_filter`,
      page_title: `service_filter: ${category}${sort ? ` | sort:${sort}` : ''}`,
      referrer: typeof window !== 'undefined' ? window.location.pathname : null,
    });
  } catch (error) {
    console.error('Failed to track service filter:', error);
  }
};
export const usePageTracking = () => {
  const location = useLocation();
  
  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);
};

// Hook for dwell time tracking on content
export const useDwellTimeTracking = (
  contentType: 'video' | 'news' | 'article',
  contentId: string | undefined
) => {
  const startTimeRef = useRef<number>(Date.now());
  const hasTrackedRef = useRef(false);
  
  useEffect(() => {
    if (!contentId) return;
    
    startTimeRef.current = Date.now();
    hasTrackedRef.current = false;
    
    // Track initial view
    trackContentInteraction(contentType, contentId, 'view');
    
    return () => {
      if (!hasTrackedRef.current && contentId) {
        const dwellTime = Math.round((Date.now() - startTimeRef.current) / 1000);
        trackContentInteraction(contentType, contentId, 'complete', dwellTime);
        hasTrackedRef.current = true;
      }
    };
  }, [contentType, contentId]);
};

// Get session analytics (for targeting)
export const getSessionAnalytics = async () => {
  const sessionId = getSessionId();
  
  try {
    // Get interaction count
    const { count: viewCount } = await supabase
      .from('content_interactions')
      .select('*', { count: 'exact', head: true })
      .eq('session_id', sessionId);
    
    // Get total dwell time
    const { data: dwellData } = await supabase
      .from('content_interactions')
      .select('dwell_time_seconds')
      .eq('session_id', sessionId);
    
    const totalDwellTime = dwellData?.reduce((sum, item) => sum + (item.dwell_time_seconds || 0), 0) || 0;
    
    return {
      sessionId,
      viewCount: viewCount || 0,
      totalDwellTime,
      preferences: getUserPreferences(),
    };
  } catch (error) {
    console.error('Failed to get session analytics:', error);
    return {
      sessionId,
      viewCount: 0,
      totalDwellTime: 0,
      preferences: getUserPreferences(),
    };
  }
};

export { getSessionId };
