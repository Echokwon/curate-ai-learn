CREATE OR REPLACE FUNCTION public.notify_new_contact_inquiry()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_catalog'
AS $function$
DECLARE
  recipient text;
  message_uuid uuid;
  html_body text;
  text_body text;
  subject_line text;
  unsub_token text;
BEGIN
  subject_line := '[KAEC] 새 교육 상담 신청 - ' || coalesce(NEW.name, '이름 미입력');

  html_body := format(
    '<div style="font-family:Arial,sans-serif;line-height:1.7;color:#172033;max-width:640px;margin:auto">' ||
    '<h2 style="color:#0f2747">한국AI에듀센터 새 상담 신청</h2>' ||
    '<table style="width:100%%;border-collapse:collapse">' ||
    '<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #ddd">이름</th><td style="padding:8px;border-bottom:1px solid #ddd">%s</td></tr>' ||
    '<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #ddd">연락처</th><td style="padding:8px;border-bottom:1px solid #ddd">%s</td></tr>' ||
    '<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #ddd">이메일</th><td style="padding:8px;border-bottom:1px solid #ddd">%s</td></tr>' ||
    '<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #ddd">관심 과정</th><td style="padding:8px;border-bottom:1px solid #ddd">%s</td></tr>' ||
    '<tr><th style="text-align:left;padding:8px;vertical-align:top">문의 내용</th><td style="padding:8px;white-space:pre-wrap">%s</td></tr>' ||
    '</table><p style="margin-top:20px;color:#667085;font-size:12px">kaec.kr 상담 신청 폼에서 자동 발송된 알림입니다.</p></div>',
    public.kaec_email_html_escape(NEW.name),
    public.kaec_email_html_escape(coalesce(NEW.phone, '미입력')),
    public.kaec_email_html_escape(NEW.email),
    public.kaec_email_html_escape(NEW.inquiry_type),
    public.kaec_email_html_escape(NEW.message)
  );

  text_body := format(
    E'한국AI에듀센터 새 상담 신청\n\n이름: %s\n연락처: %s\n이메일: %s\n관심 과정: %s\n문의 내용:\n%s\n',
    coalesce(NEW.name, '이름 미입력'),
    coalesce(NEW.phone, '미입력'),
    coalesce(NEW.email, '미입력'),
    coalesce(NEW.inquiry_type, '미입력'),
    coalesce(NEW.message, '미입력')
  );

  FOREACH recipient IN ARRAY ARRAY['jjk2469@naver.com', 'kmg98a@gmail.com']
  LOOP
    message_uuid := gen_random_uuid();

    SELECT token INTO unsub_token FROM public.email_unsubscribe_tokens WHERE email = recipient LIMIT 1;
    IF unsub_token IS NULL THEN
      unsub_token := encode(gen_random_bytes(24), 'hex');
      INSERT INTO public.email_unsubscribe_tokens (email, token) VALUES (recipient, unsub_token);
    END IF;

    PERFORM public.enqueue_email(
      'transactional_emails',
      jsonb_build_object(
        'to', recipient,
        'from', '한국AI에듀센터 <noreply@notify.kaec.kr>',
        'sender_domain', 'notify.kaec.kr',
        'subject', subject_line,
        'html', html_body,
        'text', text_body,
        'purpose', 'transactional',
        'label', 'contact-inquiry',
        'idempotency_key', 'contact-inquiry:' || NEW.id::text || ':' || recipient,
        'message_id', message_uuid::text,
        'unsubscribe_token', unsub_token,
        'queued_at', now()::text
      )
    );
  END LOOP;

  RETURN NEW;
END;
$function$;

DELETE FROM pgmq.q_transactional_emails;

INSERT INTO public.email_unsubscribe_tokens (email, token)
SELECT e, encode(gen_random_bytes(24), 'hex')
FROM (values ('jjk2469@naver.com'),('kmg98a@gmail.com')) v(e)
WHERE NOT EXISTS (SELECT 1 FROM public.email_unsubscribe_tokens t WHERE t.email = v.e);

select public.enqueue_email('transactional_emails', jsonb_build_object(
 'to', t.email,
 'from', '한국AI에듀센터 <noreply@notify.kaec.kr>',
 'sender_domain', 'notify.kaec.kr',
 'subject', '[KAEC] 이메일 발송 점검',
 'html', '<p>이메일 발송 인프라 점검 메일입니다.</p>',
 'text', '이메일 발송 인프라 점검 메일입니다.',
 'purpose', 'transactional',
 'label', 'infra-verification',
 'idempotency_key', 'infra-verify-4:' || t.email,
 'message_id', gen_random_uuid()::text,
 'unsubscribe_token', t.token,
 'queued_at', now()::text
)) from public.email_unsubscribe_tokens t where t.email in ('jjk2469@naver.com','kmg98a@gmail.com');