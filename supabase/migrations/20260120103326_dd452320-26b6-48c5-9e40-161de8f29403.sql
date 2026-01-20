-- Create storage bucket for record images
INSERT INTO storage.buckets (id, name, public)
VALUES ('record-images', 'record-images', true);

-- Allow public read access
CREATE POLICY "Public read access for record images"
ON storage.objects FOR SELECT
USING (bucket_id = 'record-images');

-- Allow authenticated users to upload images
CREATE POLICY "Allow upload for record images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'record-images');

-- Allow authenticated users to update images
CREATE POLICY "Allow update for record images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'record-images');

-- Allow authenticated users to delete images
CREATE POLICY "Allow delete for record images"
ON storage.objects FOR DELETE
USING (bucket_id = 'record-images');