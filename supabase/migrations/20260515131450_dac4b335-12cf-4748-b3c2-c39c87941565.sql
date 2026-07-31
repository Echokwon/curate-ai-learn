-- =====================================================
-- 1. GLOSSARY TERMS
-- =====================================================
CREATE TABLE public.glossary_terms (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  term TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL DEFAULT '일반',
  short_definition TEXT NOT NULL,
  long_definition TEXT,
  related_terms TEXT[] NOT NULL DEFAULT '{}',
  is_published BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.glossary_terms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published glossary terms viewable by everyone"
ON public.glossary_terms FOR SELECT
USING (is_published = true);

CREATE POLICY "Admins can view all glossary terms"
ON public.glossary_terms FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert glossary terms"
ON public.glossary_terms FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update glossary terms"
ON public.glossary_terms FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete glossary terms"
ON public.glossary_terms FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_glossary_terms_updated_at
BEFORE UPDATE ON public.glossary_terms
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_glossary_terms_published ON public.glossary_terms(is_published, display_order, term);
CREATE INDEX idx_glossary_terms_category ON public.glossary_terms(category);

-- Seed a few common terms
INSERT INTO public.glossary_terms (term, slug, category, short_definition, long_definition) VALUES
('LLM', 'llm', '기초', '대규모 언어 모델(Large Language Model). 방대한 텍스트로 학습한 AI 모델.', 'GPT, Claude, Gemini 등이 LLM에 해당합니다. 수십억~수조 개의 파라미터를 가진 신경망으로, 자연어 이해와 생성이 가능합니다.'),
('프롬프트', 'prompt', '기초', 'AI에게 주는 지시문 또는 질문. 결과 품질을 좌우하는 핵심 입력.', '명확한 역할, 맥락, 출력 형식을 지정할수록 결과 품질이 높아집니다.'),
('프롬프트 엔지니어링', 'prompt-engineering', '실무', '원하는 결과를 얻기 위해 프롬프트를 설계·최적화하는 기술.', '역할 부여, Few-shot 예시, Chain-of-Thought 등 다양한 기법이 있습니다.'),
('RAG', 'rag', '실무', 'Retrieval-Augmented Generation. 외부 지식을 검색해 답변에 활용하는 기법.', '내부 문서 기반 챗봇 등에서 환각(hallucination)을 줄이는 데 사용됩니다.'),
('환각(Hallucination)', 'hallucination', '기초', 'AI가 사실이 아닌 내용을 그럴듯하게 만들어내는 현상.', '근거 자료를 함께 제공하거나 RAG를 활용하여 줄일 수 있습니다.'),
('파인튜닝', 'fine-tuning', '심화', '사전 학습된 모델을 특정 데이터로 추가 학습시키는 과정.', '도메인 특화 성능 향상에 유용하지만 비용이 들고 과적합 위험이 있습니다.'),
('토큰', 'token', '기초', 'LLM이 텍스트를 처리하는 최소 단위. 한국어는 보통 1글자가 1~3토큰.', 'API 비용과 컨텍스트 길이는 토큰 수로 계산됩니다.'),
('GPT', 'gpt', '도구', 'OpenAI가 만든 생성형 사전학습 트랜스포머 계열 모델.', 'ChatGPT 서비스의 기반 모델이며 GPT-4, GPT-5 등으로 발전했습니다.'),
('GPTs', 'gpts', '도구', 'ChatGPT 안에서 사용자가 만들 수 있는 맞춤형 챗봇.', '특정 업무에 특화된 지시문, 지식, 액션을 결합할 수 있습니다.'),
('AI 에이전트', 'ai-agent', '심화', '목표를 받아 스스로 도구를 호출하며 작업을 수행하는 자율형 AI.', '계획 수립, 도구 사용, 자가 검증 등의 능력을 갖춘 AI 시스템입니다.');

-- =====================================================
-- 2. COURSE REVIEWS - HARDENING
-- =====================================================

-- Add session_id column for rate limiting and reporter linkage
ALTER TABLE public.course_reviews
  ADD COLUMN IF NOT EXISTS session_id TEXT;

-- DB-level length checks (defense in depth)
ALTER TABLE public.course_reviews
  ADD CONSTRAINT course_reviews_author_name_len CHECK (char_length(trim(author_name)) BETWEEN 1 AND 40),
  ADD CONSTRAINT course_reviews_content_len CHECK (char_length(trim(content)) BETWEEN 10 AND 1000);

-- Rate-limit trigger: max 3 review submissions per session per 24h
CREATE OR REPLACE FUNCTION public.enforce_review_rate_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  recent_count INTEGER;
BEGIN
  IF NEW.session_id IS NULL OR length(NEW.session_id) < 5 THEN
    RAISE EXCEPTION 'session_id is required for review submission';
  END IF;
  SELECT COUNT(*) INTO recent_count
  FROM public.course_reviews
  WHERE session_id = NEW.session_id
    AND created_at > now() - interval '24 hours';
  IF recent_count >= 3 THEN
    RAISE EXCEPTION 'Too many reviews from this session in the last 24 hours';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_course_reviews_rate_limit
BEFORE INSERT ON public.course_reviews
FOR EACH ROW EXECUTE FUNCTION public.enforce_review_rate_limit();

-- Replace permissive INSERT policy with stricter version
DROP POLICY IF EXISTS "Anyone can submit a review" ON public.course_reviews;

CREATE POLICY "Visitors can submit a review with session"
ON public.course_reviews FOR INSERT
WITH CHECK (
  is_approved = false
  AND session_id IS NOT NULL
  AND length(session_id) >= 5
  AND char_length(trim(author_name)) BETWEEN 1 AND 40
  AND char_length(trim(content)) BETWEEN 10 AND 1000
  AND rating BETWEEN 1 AND 5
);

CREATE INDEX IF NOT EXISTS idx_course_reviews_course_slug ON public.course_reviews(course_slug, is_approved);
CREATE INDEX IF NOT EXISTS idx_course_reviews_session ON public.course_reviews(session_id, created_at);

-- =====================================================
-- 3. REVIEW REPORTS
-- =====================================================
CREATE TABLE public.review_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  review_id UUID NOT NULL REFERENCES public.course_reviews(id) ON DELETE CASCADE,
  reporter_session TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT review_reports_reason_len CHECK (char_length(trim(reason)) BETWEEN 1 AND 300),
  UNIQUE (review_id, reporter_session)
);

ALTER TABLE public.review_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a report"
ON public.review_reports FOR INSERT
WITH CHECK (
  reporter_session IS NOT NULL
  AND length(reporter_session) >= 5
  AND char_length(trim(reason)) BETWEEN 1 AND 300
);

CREATE POLICY "Admins can view reports"
ON public.review_reports FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete reports"
ON public.review_reports FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE INDEX idx_review_reports_review ON public.review_reports(review_id);