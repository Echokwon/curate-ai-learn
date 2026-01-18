-- Create enum for difficulty levels
CREATE TYPE public.difficulty_level AS ENUM ('입문', '기초', '실전', '심화');

-- Create videos table
CREATE TABLE public.videos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  youtube_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  channel_name TEXT NOT NULL,
  duration TEXT NOT NULL,
  difficulty difficulty_level NOT NULL,
  purpose_tags TEXT[] NOT NULL DEFAULT '{}',
  job_tags TEXT[] NOT NULL DEFAULT '{}',
  tool_tags TEXT[] NOT NULL DEFAULT '{}',
  summary TEXT NOT NULL,
  kaec_commentary TEXT NOT NULL,
  is_todays_pick BOOLEAN NOT NULL DEFAULT false,
  is_weekly_pick BOOLEAN NOT NULL DEFAULT false,
  related_video_ids UUID[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (videos are public content)
CREATE POLICY "Videos are viewable by everyone"
ON public.videos
FOR SELECT
USING (true);

-- Create indexes for better query performance
CREATE INDEX idx_videos_difficulty ON public.videos(difficulty);
CREATE INDEX idx_videos_todays_pick ON public.videos(is_todays_pick) WHERE is_todays_pick = true;
CREATE INDEX idx_videos_weekly_pick ON public.videos(is_weekly_pick) WHERE is_weekly_pick = true;
CREATE INDEX idx_videos_purpose_tags ON public.videos USING GIN(purpose_tags);
CREATE INDEX idx_videos_job_tags ON public.videos USING GIN(job_tags);
CREATE INDEX idx_videos_tool_tags ON public.videos USING GIN(tool_tags);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_videos_updated_at
BEFORE UPDATE ON public.videos
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();