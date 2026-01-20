-- Drop existing restrictive policies for news table
DROP POLICY IF EXISTS "Only admins can insert news" ON public.news;
DROP POLICY IF EXISTS "Only admins can update news" ON public.news;
DROP POLICY IF EXISTS "Only admins can delete news" ON public.news;

-- Create permissive policies for public CMS access (temporary)
-- TODO: Re-add admin authentication when implemented
CREATE POLICY "Anyone can insert news (temporary)"
ON public.news FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can update news (temporary)"
ON public.news FOR UPDATE
USING (true)
WITH CHECK (true);

CREATE POLICY "Anyone can delete news (temporary)"
ON public.news FOR DELETE
USING (true);