-- Create table for AI demos/games
CREATE TABLE public.ai_demos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  content TEXT NOT NULL, -- React component code
  thumbnail_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.ai_demos ENABLE ROW LEVEL SECURITY;

-- Public can view published demos
CREATE POLICY "Published demos are viewable by everyone" 
ON public.ai_demos 
FOR SELECT 
USING (is_published = true);

-- Admins can view all demos
CREATE POLICY "Admins can view all demos" 
ON public.ai_demos 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Admins can insert demos
CREATE POLICY "Admins can insert demos" 
ON public.ai_demos 
FOR INSERT 
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Admins can update demos
CREATE POLICY "Admins can update demos" 
ON public.ai_demos 
FOR UPDATE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Admins can delete demos
CREATE POLICY "Admins can delete demos" 
ON public.ai_demos 
FOR DELETE 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add trigger for updated_at
CREATE TRIGGER update_ai_demos_updated_at
BEFORE UPDATE ON public.ai_demos
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();