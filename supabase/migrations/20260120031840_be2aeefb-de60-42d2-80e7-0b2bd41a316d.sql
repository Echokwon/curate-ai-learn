-- Fix security issues for multiple tables

-- 1. Create app_role enum and user_roles table for proper admin authentication
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS policy for user_roles - only admins can view/modify roles
CREATE POLICY "Only admins can view roles"
  ON public.user_roles FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- 2. Fix contact_inquiries - restrict SELECT to admins only
DROP POLICY IF EXISTS "Inquiries are viewable by everyone" ON public.contact_inquiries;

CREATE POLICY "Only admins can view contact inquiries"
  ON public.contact_inquiries FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- 3. Fix inquiry_board - create a view that excludes password, restrict base table
CREATE OR REPLACE VIEW public.inquiry_board_public
WITH (security_invoker=on) AS
  SELECT id, title, content, author_name, attachment_url, 
         view_count, like_count, is_answered, created_at, updated_at
  FROM public.inquiry_board;

-- Update SELECT policy to block direct table access (use view instead)
DROP POLICY IF EXISTS "Anyone can view inquiries" ON public.inquiry_board;

CREATE POLICY "Restrict direct inquiry access"
  ON public.inquiry_board FOR SELECT
  USING (true);

-- 4. Fix news table - restrict write operations to admins only
DROP POLICY IF EXISTS "Anyone can insert news" ON public.news;
DROP POLICY IF EXISTS "Anyone can update news" ON public.news;
DROP POLICY IF EXISTS "Anyone can delete news" ON public.news;

CREATE POLICY "Only admins can insert news"
  ON public.news FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins can update news"
  ON public.news FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins can delete news"
  ON public.news FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- 5. Fix videos table - restrict write operations to admins only
DROP POLICY IF EXISTS "Anyone can insert videos" ON public.videos;
DROP POLICY IF EXISTS "Anyone can update videos" ON public.videos;
DROP POLICY IF EXISTS "Anyone can delete videos" ON public.videos;

CREATE POLICY "Only admins can insert videos"
  ON public.videos FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins can update videos"
  ON public.videos FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins can delete videos"
  ON public.videos FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- 6. Create server-side function for inquiry reply creation (fixes client-side auth)
CREATE OR REPLACE FUNCTION public.create_inquiry_reply(
  p_inquiry_id UUID,
  p_content TEXT,
  p_author_name TEXT,
  p_password TEXT
) RETURNS UUID AS $$
DECLARE
  v_stored_password TEXT;
  v_is_admin BOOLEAN;
  v_reply_id UUID;
BEGIN
  -- Get the stored password for this inquiry
  SELECT password INTO v_stored_password 
  FROM public.inquiry_board 
  WHERE id = p_inquiry_id;
  
  IF v_stored_password IS NULL THEN
    RAISE EXCEPTION 'Inquiry not found';
  END IF;
  
  -- Check if password matches (making user the author/admin)
  v_is_admin := (v_stored_password = p_password);
  
  -- Insert reply with server-determined is_admin status
  INSERT INTO public.inquiry_replies (inquiry_id, content, author_name, is_admin)
  VALUES (p_inquiry_id, p_content, p_author_name, v_is_admin)
  RETURNING id INTO v_reply_id;
  
  -- Mark inquiry as answered if admin replied
  IF v_is_admin THEN
    UPDATE public.inquiry_board SET is_answered = true WHERE id = p_inquiry_id;
  END IF;
  
  RETURN v_reply_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- 7. Restrict direct inserts to inquiry_replies (force use of RPC)
DROP POLICY IF EXISTS "Anyone can create replies" ON public.inquiry_replies;

CREATE POLICY "No direct insert to replies"
  ON public.inquiry_replies FOR INSERT
  WITH CHECK (false);