-- Add content column for CEO column rich text posts
ALTER TABLE public.news ADD COLUMN IF NOT EXISTS content text;