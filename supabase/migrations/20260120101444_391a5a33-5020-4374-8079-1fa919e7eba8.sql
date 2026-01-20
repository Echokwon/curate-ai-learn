-- 교육 실적 테이블
CREATE TABLE public.education_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic text NOT NULL,
  title text NOT NULL,
  date date NOT NULL,
  thumbnail_url text,
  tags text[] NOT NULL DEFAULT '{}',
  description text,
  display_order integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- 컨설팅 실적 테이블
CREATE TABLE public.consulting_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL,
  content text NOT NULL,
  thumbnail_url text,
  description text,
  display_order integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- RLS 활성화
ALTER TABLE public.education_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consulting_records ENABLE ROW LEVEL SECURITY;

-- 읽기 정책 (누구나 볼 수 있음)
CREATE POLICY "Education records are viewable by everyone"
ON public.education_records FOR SELECT
USING (true);

CREATE POLICY "Consulting records are viewable by everyone"
ON public.consulting_records FOR SELECT
USING (true);

-- 쓰기 정책 (임시: 누구나 가능 - CMS 접근 제한 없음 정책에 따라)
CREATE POLICY "Anyone can insert education records (temporary)"
ON public.education_records FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can update education records (temporary)"
ON public.education_records FOR UPDATE
USING (true) WITH CHECK (true);

CREATE POLICY "Anyone can delete education records (temporary)"
ON public.education_records FOR DELETE
USING (true);

CREATE POLICY "Anyone can insert consulting records (temporary)"
ON public.consulting_records FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can update consulting records (temporary)"
ON public.consulting_records FOR UPDATE
USING (true) WITH CHECK (true);

CREATE POLICY "Anyone can delete consulting records (temporary)"
ON public.consulting_records FOR DELETE
USING (true);

-- updated_at 트리거
CREATE TRIGGER update_education_records_updated_at
BEFORE UPDATE ON public.education_records
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_consulting_records_updated_at
BEFORE UPDATE ON public.consulting_records
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();