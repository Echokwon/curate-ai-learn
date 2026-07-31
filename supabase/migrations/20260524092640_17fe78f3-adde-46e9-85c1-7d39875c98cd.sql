
CREATE TABLE public.live_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  is_live boolean NOT NULL DEFAULT false,
  title text NOT NULL DEFAULT '',
  embed_url text NOT NULL DEFAULT '',
  notice text NOT NULL DEFAULT '',
  started_at timestamptz,
  ended_at timestamptz,
  vod_video_id uuid,
  vod_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.live_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view live settings"
ON public.live_settings FOR SELECT
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can insert live settings"
ON public.live_settings FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update live settings"
ON public.live_settings FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete live settings"
ON public.live_settings FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_live_settings_updated_at
BEFORE UPDATE ON public.live_settings
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.live_settings (is_live, title, embed_url, notice)
VALUES (false, '', '', '');

ALTER PUBLICATION supabase_realtime ADD TABLE public.live_settings;
ALTER TABLE public.live_settings REPLICA IDENTITY FULL;
