-- Create contact_inquiries table for storing education/consulting inquiries
CREATE TABLE public.contact_inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  inquiry_type TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  organization TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

-- Create policy for inserting (anyone can submit an inquiry)
CREATE POLICY "Anyone can submit inquiries" 
ON public.contact_inquiries 
FOR INSERT 
WITH CHECK (true);

-- Create policy for viewing (for admin purposes, restrict later if needed)
CREATE POLICY "Inquiries are viewable by everyone" 
ON public.contact_inquiries 
FOR SELECT 
USING (true);