-- Create enum for news topic
CREATE TYPE public.news_topic AS ENUM ('generative_ai', 'work_automation', 'policy', 'tools', 'prompt', 'video_ai', 'education', 'research');

-- Create enum for news tab
CREATE TYPE public.news_tab AS ENUM ('today', 'weekly', 'tools');

-- Create a table for AI news
CREATE TABLE public.news (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content_points TEXT[] NOT NULL DEFAULT '{}',
  thumbnail_url TEXT,
  topic news_topic NOT NULL,
  difficulty difficulty_level NOT NULL,
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  read_time_minutes INTEGER NOT NULL DEFAULT 2,
  source_name TEXT NOT NULL DEFAULT 'Tech News Desk',
  source_url TEXT,
  kaec_comment_importance TEXT NOT NULL,
  kaec_comment_impact TEXT NOT NULL,
  kaec_comment_action TEXT NOT NULL,
  display_tab news_tab NOT NULL DEFAULT 'today',
  related_news_ids UUID[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "News are viewable by everyone" 
ON public.news 
FOR SELECT 
USING (true);

-- Create policies for CMS management (anyone for now, can restrict later)
CREATE POLICY "Anyone can insert news" 
ON public.news 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update news" 
ON public.news 
FOR UPDATE 
USING (true)
WITH CHECK (true);

CREATE POLICY "Anyone can delete news" 
ON public.news 
FOR DELETE 
USING (true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_news_updated_at
BEFORE UPDATE ON public.news
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();