-- Create inquiry board table
CREATE TABLE public.inquiry_board (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  password TEXT NOT NULL,
  is_answered BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create inquiry replies table
CREATE TABLE public.inquiry_replies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  inquiry_id UUID NOT NULL REFERENCES public.inquiry_board(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_admin BOOLEAN NOT NULL DEFAULT false,
  author_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.inquiry_board ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiry_replies ENABLE ROW LEVEL SECURITY;

-- RLS policies for inquiry_board
CREATE POLICY "Anyone can view inquiries"
ON public.inquiry_board
FOR SELECT
USING (true);

CREATE POLICY "Anyone can create inquiries"
ON public.inquiry_board
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can update inquiries"
ON public.inquiry_board
FOR UPDATE
USING (true)
WITH CHECK (true);

-- RLS policies for inquiry_replies
CREATE POLICY "Anyone can view replies"
ON public.inquiry_replies
FOR SELECT
USING (true);

CREATE POLICY "Anyone can create replies"
ON public.inquiry_replies
FOR INSERT
WITH CHECK (true);

-- Create trigger for updated_at
CREATE TRIGGER update_inquiry_board_updated_at
BEFORE UPDATE ON public.inquiry_board
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();