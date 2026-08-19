-- Drop the definer view; use column-level privileges instead
DROP VIEW IF EXISTS public.inquiry_board_public;

DROP POLICY IF EXISTS "Admins can view inquiries" ON public.inquiry_board;
CREATE POLICY "Inquiries are viewable by everyone"
ON public.inquiry_board FOR SELECT
USING (true);

REVOKE SELECT, INSERT, UPDATE, DELETE ON public.inquiry_board FROM anon, authenticated;

GRANT SELECT (id, title, content, author_name, is_answered, view_count, like_count,
              attachment_url, created_at, updated_at)
  ON public.inquiry_board TO anon, authenticated;

GRANT INSERT (title, content, author_name, author_email, password, attachment_url)
  ON public.inquiry_board TO anon, authenticated;

GRANT SELECT, UPDATE ON public.inquiry_board TO service_role;
GRANT ALL ON public.inquiry_board TO service_role;

-- Remove default PUBLIC execute rights on internal functions
REVOKE ALL ON FUNCTION public.hash_inquiry_password() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.enforce_review_rate_limit() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.update_updated_at_column() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.notify_new_contact_inquiry() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.email_queue_wake() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.email_queue_dispatch() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.delete_email(text, bigint) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.enqueue_email(text, jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.read_email_batch(text, integer, integer) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.delete_email(text, bigint) TO service_role;
GRANT EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) TO service_role;