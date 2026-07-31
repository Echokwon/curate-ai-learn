-- Add view_count and like_count to inquiry_board
ALTER TABLE public.inquiry_board 
ADD COLUMN view_count INTEGER NOT NULL DEFAULT 0,
ADD COLUMN like_count INTEGER NOT NULL DEFAULT 0;

-- Create storage bucket for inquiry attachments
INSERT INTO storage.buckets (id, name, public) 
VALUES ('inquiry-attachments', 'inquiry-attachments', true);

-- Storage policies for inquiry attachments
CREATE POLICY "Anyone can view inquiry attachments"
ON storage.objects FOR SELECT
USING (bucket_id = 'inquiry-attachments');

CREATE POLICY "Anyone can upload inquiry attachments"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'inquiry-attachments');

-- Add attachment_url column to inquiry_board
ALTER TABLE public.inquiry_board
ADD COLUMN attachment_url TEXT;