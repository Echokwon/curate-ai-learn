select public.enqueue_email('transactional_emails', jsonb_build_object(
 'run_id', gen_random_uuid()::text,
 'to', r.email,
 'from', '한국AI에듀센터 <noreply@notify.kaec.kr>',
 'sender_domain', 'kaec.kr',
 'subject', '[KAEC] 이메일 발송 점검',
 'html', '<p>이메일 발송 인프라 점검 메일입니다.</p>',
 'text', '이메일 발송 인프라 점검 메일입니다.',
 'purpose', 'transactional',
 'label', 'infra-verification',
 'idempotency_key', 'infra-verify-20260810b:' || r.email,
 'message_id', gen_random_uuid()::text,
 'queued_at', now()::text
)) from (values ('jjk2469@naver.com'),('kmg98a@gmail.com')) as r(email);