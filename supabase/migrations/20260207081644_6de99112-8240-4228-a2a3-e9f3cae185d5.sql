-- Add 'ceo_column' to news_tab enum
ALTER TYPE public.news_tab ADD VALUE IF NOT EXISTS 'ceo_column';