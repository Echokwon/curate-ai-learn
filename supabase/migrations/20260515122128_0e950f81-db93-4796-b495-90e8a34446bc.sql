
CREATE TABLE public.infographics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.infographics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visible infographics viewable by everyone"
ON public.infographics FOR SELECT
USING (is_visible = true);

CREATE POLICY "Admins can view all infographics"
ON public.infographics FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert infographics"
ON public.infographics FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update infographics"
ON public.infographics FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete infographics"
ON public.infographics FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_infographics_updated_at
BEFORE UPDATE ON public.infographics
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
