-- Add tags column to consulting_records table
ALTER TABLE public.consulting_records 
ADD COLUMN tags text[] NOT NULL DEFAULT '{}'::text[];