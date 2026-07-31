CREATE OR REPLACE FUNCTION public.get_weekly_popular_content(p_limit integer DEFAULT 10)
RETURNS TABLE(content_id uuid, content_type text, view_count bigint)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT content_id, content_type, COUNT(*) as view_count
  FROM public.content_interactions
  WHERE interaction_type = 'view'
    AND created_at >= (now() - interval '7 days')
  GROUP BY content_id, content_type
  ORDER BY view_count DESC
  LIMIT p_limit;
$$;