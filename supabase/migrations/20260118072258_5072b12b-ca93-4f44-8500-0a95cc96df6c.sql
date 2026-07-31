-- Allow anyone to update videos for now (simple CMS)
CREATE POLICY "Anyone can update videos" 
ON public.videos 
FOR UPDATE 
USING (true)
WITH CHECK (true);

-- Allow anyone to insert videos
CREATE POLICY "Anyone can insert videos" 
ON public.videos 
FOR INSERT 
WITH CHECK (true);

-- Allow anyone to delete videos
CREATE POLICY "Anyone can delete videos" 
ON public.videos 
FOR DELETE 
USING (true);