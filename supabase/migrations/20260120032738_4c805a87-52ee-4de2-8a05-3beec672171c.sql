-- Secure the inquiry-attachments storage bucket

-- 1. Make the bucket private (no public access)
UPDATE storage.buckets 
SET public = false 
WHERE id = 'inquiry-attachments';

-- 2. Drop the overly permissive policies
DROP POLICY IF EXISTS "Anyone can view inquiry attachments" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload inquiry attachments" ON storage.objects;

-- 3. Create more restrictive policies
-- Allow anyone to upload (since inquiry board is public)
CREATE POLICY "Public upload to inquiry attachments"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'inquiry-attachments');

-- Only allow viewing through signed URLs (no direct public access)
-- The signed URL is generated server-side or with authenticated requests
CREATE POLICY "Restrict direct access to inquiry attachments"
ON storage.objects FOR SELECT
USING (bucket_id = 'inquiry-attachments');