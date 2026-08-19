-- =========================================================
-- 1. INQUIRY BOARD: hash passwords
-- =========================================================
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

CREATE OR REPLACE FUNCTION public.hash_inquiry_password()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  IF NEW.password IS NULL THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' AND NEW.password IS NOT DISTINCT FROM OLD.password THEN
    RETURN NEW;
  END IF;
  IF NEW.password ~ '^\$2[aby]\$' THEN
    RETURN NEW;
  END IF;
  NEW.password := extensions.crypt(NEW.password, extensions.gen_salt('bf'));
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hash_inquiry_password ON public.inquiry_board;
CREATE TRIGGER trg_hash_inquiry_password
BEFORE INSERT OR UPDATE ON public.inquiry_board
FOR EACH ROW EXECUTE FUNCTION public.hash_inquiry_password();

UPDATE public.inquiry_board
SET password = extensions.crypt(password, extensions.gen_salt('bf'))
WHERE password IS NOT NULL AND password !~ '^\$2[aby]\$';

CREATE OR REPLACE FUNCTION public.create_inquiry_reply(p_inquiry_id uuid, p_content text, p_author_name text, p_password text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_stored_password TEXT;
  v_is_admin BOOLEAN;
  v_reply_id UUID;
BEGIN
  IF p_content IS NULL OR length(btrim(p_content)) = 0 OR length(p_content) > 2000 THEN
    RAISE EXCEPTION 'Invalid reply content';
  END IF;
  IF p_author_name IS NULL OR length(btrim(p_author_name)) = 0 OR length(p_author_name) > 100 THEN
    RAISE EXCEPTION 'Invalid author name';
  END IF;

  SELECT password INTO v_stored_password
  FROM public.inquiry_board
  WHERE id = p_inquiry_id;

  IF v_stored_password IS NULL THEN
    RAISE EXCEPTION 'Inquiry not found';
  END IF;

  v_is_admin := (v_stored_password = extensions.crypt(coalesce(p_password, ''), v_stored_password))
                OR public.has_role(auth.uid(), 'admin'::app_role);

  INSERT INTO public.inquiry_replies (inquiry_id, content, author_name, is_admin)
  VALUES (p_inquiry_id, p_content, p_author_name, v_is_admin)
  RETURNING id INTO v_reply_id;

  IF v_is_admin THEN
    UPDATE public.inquiry_board SET is_answered = true WHERE id = p_inquiry_id;
  END IF;

  RETURN v_reply_id;
END;
$$;

-- =========================================================
-- 2. INQUIRY BOARD RLS
-- =========================================================
DROP POLICY IF EXISTS "Restrict direct inquiry access" ON public.inquiry_board;
DROP POLICY IF EXISTS "Anyone can update inquiries" ON public.inquiry_board;

CREATE POLICY "Admins can view inquiries"
ON public.inquiry_board FOR SELECT
USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update inquiries"
ON public.inquiry_board FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

DROP VIEW IF EXISTS public.inquiry_board_public;
CREATE VIEW public.inquiry_board_public
WITH (security_invoker = off) AS
SELECT id, title, content, author_name, is_answered, view_count, like_count,
       attachment_url, created_at, updated_at
FROM public.inquiry_board;

GRANT SELECT ON public.inquiry_board_public TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.increment_inquiry_view(p_inquiry_id uuid)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.inquiry_board SET view_count = view_count + 1 WHERE id = p_inquiry_id;
$$;

CREATE OR REPLACE FUNCTION public.increment_inquiry_like(p_inquiry_id uuid)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.inquiry_board SET like_count = like_count + 1 WHERE id = p_inquiry_id;
$$;

-- =========================================================
-- 3. ADMIN-ONLY WRITES for content tables
-- =========================================================
DROP POLICY IF EXISTS "Anyone can insert news (temporary)" ON public.news;
DROP POLICY IF EXISTS "Anyone can update news (temporary)" ON public.news;
DROP POLICY IF EXISTS "Anyone can delete news (temporary)" ON public.news;
CREATE POLICY "Admins can insert news" ON public.news FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update news" ON public.news FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete news" ON public.news FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Anyone can insert videos (temporary)" ON public.videos;
DROP POLICY IF EXISTS "Anyone can update videos (temporary)" ON public.videos;
DROP POLICY IF EXISTS "Anyone can delete videos (temporary)" ON public.videos;
CREATE POLICY "Admins can insert videos" ON public.videos FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update videos" ON public.videos FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete videos" ON public.videos FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Anyone can insert education records (temporary)" ON public.education_records;
DROP POLICY IF EXISTS "Anyone can update education records (temporary)" ON public.education_records;
DROP POLICY IF EXISTS "Anyone can delete education records (temporary)" ON public.education_records;
CREATE POLICY "Admins can insert education records" ON public.education_records FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update education records" ON public.education_records FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete education records" ON public.education_records FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Anyone can insert consulting records (temporary)" ON public.consulting_records;
DROP POLICY IF EXISTS "Anyone can update consulting records (temporary)" ON public.consulting_records;
DROP POLICY IF EXISTS "Anyone can delete consulting records (temporary)" ON public.consulting_records;
CREATE POLICY "Admins can insert consulting records" ON public.consulting_records FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update consulting records" ON public.consulting_records FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete consulting records" ON public.consulting_records FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================
-- 4. ANONYMOUS SESSIONS
-- =========================================================
DROP POLICY IF EXISTS "Anyone can update their session" ON public.anonymous_sessions;
CREATE POLICY "Sessions can be updated by their owner"
ON public.anonymous_sessions FOR UPDATE
USING (user_id IS NULL OR user_id = auth.uid())
WITH CHECK (user_id IS NULL OR user_id = auth.uid());

-- =========================================================
-- 5. STORAGE POLICIES
-- =========================================================
DROP POLICY IF EXISTS "Restrict direct access to inquiry attachments" ON storage.objects;
CREATE POLICY "Admins can read inquiry attachments"
ON storage.objects FOR SELECT
USING (bucket_id = 'inquiry-attachments' AND public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Public upload to inquiry attachments" ON storage.objects;
CREATE POLICY "Scoped upload to inquiry attachments"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'inquiry-attachments'
  AND (storage.foldername(name))[1] = 'inquiries'
  AND array_length(storage.foldername(name), 1) = 2
  AND lower(storage.extension(name)) IN ('png','jpg','jpeg','gif','webp','pdf')
);

DROP POLICY IF EXISTS "Allow update for record images" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete for record images" ON storage.objects;
CREATE POLICY "Admins can update record images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'record-images' AND public.has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (bucket_id = 'record-images' AND public.has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete record images"
ON storage.objects FOR DELETE
USING (bucket_id = 'record-images' AND public.has_role(auth.uid(), 'admin'::app_role));

-- =========================================================
-- 6. FUNCTION HARDENING
-- =========================================================
ALTER FUNCTION public.delete_email(text, bigint) SET search_path = public, pgmq;
ALTER FUNCTION public.enqueue_email(text, jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.move_to_dlq(text, text, bigint, jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.read_email_batch(text, integer, integer) SET search_path = public, pgmq;
ALTER FUNCTION public.kaec_email_html_escape(text) SET search_path = public;

REVOKE ALL ON FUNCTION public.delete_email(text, bigint) FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.enqueue_email(text, jsonb) FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.read_email_batch(text, integer, integer) FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.email_queue_dispatch() FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.email_queue_wake() FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.hash_inquiry_password() FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.enforce_review_rate_limit() FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.update_updated_at_column() FROM anon, authenticated;
REVOKE ALL ON FUNCTION public.notify_new_contact_inquiry() FROM anon, authenticated;

GRANT EXECUTE ON FUNCTION public.increment_inquiry_view(uuid) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_inquiry_like(uuid) TO anon, authenticated;