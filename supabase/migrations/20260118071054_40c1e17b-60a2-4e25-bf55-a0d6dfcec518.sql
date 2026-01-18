-- Add new columns to videos table for AI recommendation feature
ALTER TABLE public.videos 
ADD COLUMN IF NOT EXISTS source_type text NOT NULL DEFAULT 'kaec_pick',
ADD COLUMN IF NOT EXISTS youtube_id text,
ADD COLUMN IF NOT EXISTS duration_seconds integer,
ADD COLUMN IF NOT EXISTS ai_reason text;

-- Add constraint to ensure source_type is valid
ALTER TABLE public.videos 
ADD CONSTRAINT videos_source_type_check CHECK (source_type IN ('kaec_pick', 'ai_auto'));