-- Drop existing restrictive policies for videos table
DROP POLICY IF EXISTS "Only admins can insert videos" ON public.videos;
DROP POLICY IF EXISTS "Only admins can update videos" ON public.videos;
DROP POLICY IF EXISTS "Only admins can delete videos" ON public.videos;

-- Create permissive policies for public CMS access (temporary)
-- TODO: Re-add admin authentication when implemented
CREATE POLICY "Anyone can insert videos (temporary)"
ON public.videos FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can update videos (temporary)"
ON public.videos FOR UPDATE
USING (true)
WITH CHECK (true);

CREATE POLICY "Anyone can delete videos (temporary)"
ON public.videos FOR DELETE
USING (true);