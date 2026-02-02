-- Function to increment sponsor impression count
CREATE OR REPLACE FUNCTION public.increment_sponsor_impression(content_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.sponsored_content
  SET impression_count = impression_count + 1
  WHERE id = content_id;
END;
$$;

-- Function to increment sponsor click count
CREATE OR REPLACE FUNCTION public.increment_sponsor_click(content_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.sponsored_content
  SET click_count = click_count + 1
  WHERE id = content_id;
END;
$$;