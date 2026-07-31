-- Add source_type column to news table for KAEC/AI categorization
ALTER TABLE public.news 
ADD COLUMN IF NOT EXISTS source_type text NOT NULL DEFAULT 'kaec_pick';

-- Add constraint to ensure source_type is valid
ALTER TABLE public.news 
ADD CONSTRAINT news_source_type_check CHECK (source_type IN ('kaec_pick', 'ai_auto'));