-- Anonymous user sessions for tracking
CREATE TABLE public.anonymous_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  last_seen_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  preferred_difficulty TEXT,
  interest_categories TEXT[] DEFAULT '{}'::TEXT[]
);

-- Page view tracking
CREATE TABLE public.page_views (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  page_path TEXT NOT NULL,
  page_title TEXT,
  referrer TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Content interaction tracking (clicks, dwell time)
CREATE TABLE public.content_interactions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  content_type TEXT NOT NULL, -- 'video', 'news', 'article'
  content_id UUID NOT NULL,
  interaction_type TEXT NOT NULL, -- 'view', 'click', 'complete'
  dwell_time_seconds INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Sponsored content management
CREATE TABLE public.sponsored_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  link_url TEXT NOT NULL,
  sponsor_name TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  target_difficulty TEXT[], -- 입문, 기초, 실전, 심화
  target_categories TEXT[],
  min_views_required INTEGER DEFAULT 0, -- Premium targeting: minimum content views
  min_dwell_time_seconds INTEGER DEFAULT 0, -- Premium targeting: minimum dwell time
  display_label TEXT DEFAULT '추천 자료 (스폰서)',
  impression_count INTEGER DEFAULT 0,
  click_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  start_date DATE,
  end_date DATE
);

-- Sponsor content impressions tracking
CREATE TABLE public.sponsor_impressions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  sponsored_content_id UUID NOT NULL REFERENCES public.sponsored_content(id) ON DELETE CASCADE,
  impression_type TEXT NOT NULL DEFAULT 'view', -- 'view', 'click'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.anonymous_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sponsored_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sponsor_impressions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for anonymous_sessions
CREATE POLICY "Anyone can create sessions" ON public.anonymous_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update their session" ON public.anonymous_sessions FOR UPDATE USING (true);
CREATE POLICY "Sessions viewable by admins" ON public.anonymous_sessions FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for page_views (insert only for tracking, select for admins)
CREATE POLICY "Anyone can insert page views" ON public.page_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Page views viewable by admins" ON public.page_views FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for content_interactions
CREATE POLICY "Anyone can insert interactions" ON public.content_interactions FOR INSERT WITH CHECK (true);
CREATE POLICY "Interactions viewable by admins" ON public.content_interactions FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for sponsored_content (public read, admin write)
CREATE POLICY "Sponsored content viewable by everyone" ON public.sponsored_content FOR SELECT USING (true);
CREATE POLICY "Admins can manage sponsored content" ON public.sponsored_content FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for sponsor_impressions
CREATE POLICY "Anyone can insert impressions" ON public.sponsor_impressions FOR INSERT WITH CHECK (true);
CREATE POLICY "Impressions viewable by admins" ON public.sponsor_impressions FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- Indexes for performance
CREATE INDEX idx_page_views_session ON public.page_views(session_id);
CREATE INDEX idx_page_views_created ON public.page_views(created_at);
CREATE INDEX idx_content_interactions_session ON public.content_interactions(session_id);
CREATE INDEX idx_content_interactions_content ON public.content_interactions(content_type, content_id);
CREATE INDEX idx_sponsored_content_active ON public.sponsored_content(is_active) WHERE is_active = true;
CREATE INDEX idx_sponsor_impressions_content ON public.sponsor_impressions(sponsored_content_id);

-- Update trigger for sponsored_content
CREATE TRIGGER update_sponsored_content_updated_at
  BEFORE UPDATE ON public.sponsored_content
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();