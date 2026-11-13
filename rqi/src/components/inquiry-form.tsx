import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import { btnGhost, btnPrimary, fieldClass, textAreaClass } from "@/lib/classes";
import { parseTopic, topicLabel, topics, type TopicId } from "@/lib/content";
import { formatDraft, loadDrafts, saveDrafts, type InquiryDraft } from "@/lib/inquiries";
import {
  clearPendingInquiry, inquiryAvailability, inquiryFingerprint, loadPendingInquiry, normalizeInquiry,
  savePendingInquiry, submitInquiry, type InquiryReceipt, type InquiryValues, type PendingInquiry,
} from "@/lib/submit-inquiry";

type Errors = Partial<Record<"name" | "org" | "email" | "message" | "consent", string>>;
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const fieldControls = /[\u0000-\u001f\u007f]/;
const messageControls = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

export function InquiryForm({ initialTopic }: { initialTopic: TopicId }) {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<TopicId>(initialTopic);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [available, setAvailable] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);
  const [drafts, setDrafts] = useState<InquiryDraft[]>([]);
  const [viewDraft, setViewDraft] = useState<InquiryDraft | null>(null);
  const [pending, setPending] = useState<PendingInquiry | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const pendingRef = useRef<PendingInquiry | null>(null);
  const sendingRef = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const orgRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setDrafts(loadDrafts());
    const previous = loadPendingInquiry();
    pendingRef.current = previous;
    setPending(previous);
    void inquiryAvailability(controller.signal).then((ready) => { if (active) setAvailable(ready); });
    return () => {
      active = false;
      controller.abort();
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => { if (receipt) resultRef.current?.focus(); }, [receipt]);

  function values(): InquiryValues {
    return normalizeInquiry({ name, org, email, topic, message });
  }

  function validate(requireConsent: boolean) {
    const current = values();
    const next: Errors = {};
    if (current.name.length < 2 || current.name.length > 80) next.name = "이름을 2~80자로 적어 주세요.";
    if (current.org.length < 2 || current.org.length > 120) next.org = "소속이나 역할을 2~120자로 적어 주세요.";
    if (!emailPattern.test(current.email) || current.email.length > 254) next.email = "이메일 형식을 확인해 주세요.";
    if (current.message.length < 10 || current.message.length > 2000) next.message = "문의 내용을 10~2,000자로 적어 주세요.";
    if (fieldControls.test(current.name)) next.name = "이름에 입력된 특수 제어 문자를 지워 주세요.";
    if (fieldControls.test(current.org)) next.org = "소속에 입력된 특수 제어 문자를 지워 주세요.";
    if (fieldControls.test(current.email)) next.email = "이메일 형식을 확인해 주세요.";
    if (messageControls.test(current.message)) next.message = "문의 내용에 입력된 특수 제어 문자를 지워 주세요.";
    if (requireConsent && !consent) next.consent = "개인정보 수집·이용 안내를 읽고 동의해 주세요.";
    setErrors(next);
    const first = next.name ? nameRef : next.org ? orgRef : next.email ? emailRef : next.message ? messageRef : next.consent ? consentRef : null;
    first?.current?.focus();
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    setRequestError(null); setNotice(null);
    if (!validate(true)) return;
    if (!available) {
      setRequestError("온라인 접수가 아직 연결되지 않았습니다. 임시저장하거나 이메일로 문의해 주세요.");
      return;
    }
    const current = values();
    const previous = pendingRef.current;
    const payload = {
      ...current,
      id: previous && inquiryFingerprint(previous.payload) === inquiryFingerprint(current)
        ? previous.payload.id : crypto.randomUUID(),
      consent: true as const,
      website,
    };
    const attempt = { createdAt: Date.now(), payload };
    pendingRef.current = attempt; setPending(attempt);
    if (!savePendingInquiry(attempt)) setNotice("이 브라우저에서는 재시도 정보를 저장할 수 없습니다. 결과가 나올 때까지 창을 닫지 말아 주세요.");
    sendingRef.current = true; setSubmitting(true);
    try {
      const confirmed = await submitInquiry(payload);
      clearPendingInquiry(confirmed.id);
      pendingRef.current = null; setPending(null); setNotice(null); setReceipt(confirmed);
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "접수 결과를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally { sendingRef.current = false; setSubmitting(false); }
  }

  function saveLocalDraft() {
    if (sendingRef.current) return;
    setRequestError(null);
    if (!name.trim() && !org.trim() && !email.trim() && !message.trim()) { setNotice("저장할 내용을 먼저 적어 주세요."); return; }
    const next: InquiryDraft = { ...values(), id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    // Do not evict existing drafts when the original twenty-draft limit is reached.
    if (drafts.length >= 20) { setNotice("임시저장 공간이 가득 찼습니다. 기존 초안을 불러와 확인하거나 내용을 직접 복사해 주세요."); return; }
    const nextDrafts = [next, ...drafts];
    if (!saveDrafts(nextDrafts)) { setNotice("브라우저 저장 공간을 사용할 수 없습니다. 내용을 직접 복사해 보관해 주세요."); return; }
    setDrafts(nextDrafts);
    setNotice("이 브라우저에만 임시저장했습니다. 아직 연구소에 접수되지 않았습니다.");
  }

  function restore(draft: InquiryValues) {
    setName(draft.name); setOrg(draft.org); setEmail(draft.email);
    setTopic(parseTopic(draft.topic)); setMessage(draft.message);
    setConsent(false); setReceipt(null); setErrors({}); setRequestError(null); setViewDraft(null);
    setNotice("내용을 불러왔습니다. 확인 후 동의하고 ‘문의 접수하기’를 눌러 주세요.");
    nameRef.current?.focus();
  }

  async function copyDraft(draft: InquiryDraft) {
    try {
      await navigator.clipboard.writeText(formatDraft(draft)); setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch { setNotice("자동 복사를 사용할 수 없습니다. 펼쳐진 내용을 직접 선택해 복사해 주세요."); }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {receipt ? (
          <div ref={resultRef} tabIndex={-1} role="status" className="border border-line bg-card p-6">
            <p className="font-serif text-sm text-seal">문의 접수 완료</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">문의가 접수되었습니다</h2>
            <p className="mt-4 leading-relaxed text-muted">연구소 서버에 접수했습니다. 담당자가 내용을 확인한 뒤 남겨주신 이메일로 연락드리겠습니다.</p>
            <p className="mt-4 text-sm text-muted">접수번호 <span className="rqi-receipt-id">{receipt.id}</span></p>
            <p className="mt-3 text-sm leading-relaxed text-muted">담당자 알림 메일은 순차적으로 발송됩니다. 이 화면은 접수 확인이며, 메일 수신함 도착을 의미하지는 않습니다.</p>
            <button type="button" className={`${btnGhost} mt-6`} onClick={() => {
              setReceipt(null); setName(""); setOrg(""); setEmail(""); setMessage(""); setConsent(false); setErrors({}); setRequestError(null);
            }}>새 문의 작성</button>
          </div>
        ) : (
          <>
            <div className="rqi-inquiry-availability" role="status">
              {available === null ? "온라인 접수 연결을 확인하고 있습니다." : available ? "온라인으로 문의를 접수하실 수 있습니다." : (
                <>온라인 접수를 준비 중입니다. <a href="mailto:jjk2469@naver.com">이메일로 문의해 주세요.</a> 작성한 내용은 임시저장할 수 있습니다.</>
              )}
            </div>
            {pending && !submitting ? <div className="rqi-inquiry-pending">
              <p>접수 결과를 확인하지 못한 이전 전송 내용이 있습니다. 불러온 뒤 다시 접수하면 같은 접수번호로 확인합니다.</p>
              <button type="button" disabled={submitting} onClick={() => restore(pending.payload)}>이전 전송 내용 불러오기</button>
            </div> : null}
            {notice ? <p role="status" className="rqi-inquiry-notice">{notice}</p> : null}
            {requestError ? <p role="alert" className="rqi-inquiry-error">{requestError}</p> : null}
            <form onSubmit={(event) => void onSubmit(event)} noValidate className="space-y-5" aria-busy={submitting}>
              <fieldset disabled={submitting} className="rqi-inquiry-fields space-y-5">
                <legend className="sr-only">문의 내용</legend>
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">이름 <span aria-hidden="true">*</span></label>
                  <input ref={nameRef} id="name" name="name" autoComplete="name" required value={name} maxLength={80} className={fieldClass} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
                  {errors.name ? <p id="name-error" role="alert" className="mt-2 text-sm text-seal">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="org" className="mb-2 block text-sm font-medium">소속 또는 역할 <span aria-hidden="true">*</span></label>
                  <input ref={orgRef} id="org" name="organization" autoComplete="organization" required value={org} maxLength={120} placeholder="학교, 기관, 회사, 또는 개인" className={fieldClass} onChange={(event) => setOrg(event.target.value)} aria-invalid={Boolean(errors.org)} aria-describedby={errors.org ? "org-error" : undefined} />
                  {errors.org ? <p id="org-error" role="alert" className="mt-2 text-sm text-seal">{errors.org}</p> : null}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">답변받을 이메일 <span aria-hidden="true">*</span></label>
                  <input ref={emailRef} id="email" name="email" type="email" autoComplete="email" inputMode="email" required value={email} maxLength={254} className={fieldClass} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
                  {errors.email ? <p id="email-error" role="alert" className="mt-2 text-sm text-seal">{errors.email}</p> : null}
                </div>
                <div>
                  <label htmlFor="topic" className="mb-2 block text-sm font-medium">관심 사업</label>
                  <select id="topic" name="topic" value={topic} className={fieldClass} onChange={(event) => setTopic(event.target.value as TopicId)}>{topics.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">문의 내용 <span aria-hidden="true">*</span></label>
                  <textarea ref={messageRef} id="message" name="message" required value={message} maxLength={2000} placeholder="교육 대상, 희망 일정, 함께 다루고 싶은 내용을 알려주세요." className={textAreaClass} onChange={(event) => setMessage(event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : "message-hint"} />
                  <div className="mt-2 flex items-start justify-between gap-4">
                    {errors.message ? <p id="message-error" role="alert" className="text-sm text-seal">{errors.message}</p> : <p id="message-hint" className="text-sm text-muted">주민등록번호, 건강정보 등 민감한 정보는 적지 말아 주세요.</p>}
                    <p className="shrink-0 text-xs text-muted tabular-nums">{message.length}/2000</p>
                  </div>
                </div>
                <div className="rqi-honeypot" aria-hidden="true">
                  <label htmlFor="rqi-website">Website</label>
                  <input id="rqi-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                </div>
                <div className="rqi-consent-box">
                  <p className="font-medium">개인정보 수집·이용 안내</p>
                  <ul id="inquiry-privacy" className="mt-3 space-y-1 text-sm leading-relaxed text-muted">
                    <li>수집 항목: 이름, 소속·역할, 이메일, 관심 사업, 문의 내용</li>
                    <li>이용 목적: 문의 확인 및 답변. 접수 내용은 연구소 담당자의 알림 메일로 전달됩니다.</li>
                    <li>웹 접수 서버 보관 기간: 접수일부터 90일 후 자동 삭제. 담당자에게 발송된 이메일 사본은 서버 자동 삭제 대상에 포함되지 않습니다.</li>
                    <li>동의를 거부할 수 있으며, 동의하지 않으면 온라인 접수는 이용할 수 없습니다.</li>
                  </ul>
                  <label className="rqi-consent-label" htmlFor="inquiry-consent">
                    <input ref={consentRef} id="inquiry-consent" name="consent" type="checkbox" checked={consent} required onChange={(event) => setConsent(event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "inquiry-privacy consent-error" : "inquiry-privacy"} />
                    <span>안내를 확인했으며 개인정보 수집·이용에 동의합니다. (필수)</span>
                  </label>
                  {errors.consent ? <p id="consent-error" role="alert" className="mt-2 text-sm text-seal">{errors.consent}</p> : null}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" className={btnPrimary} disabled={!available || submitting}>{submitting ? "접수 중…" : "문의 접수하기"}</button>
                  <button type="button" className={btnGhost} disabled={submitting} onClick={saveLocalDraft}>임시저장</button>
                </div>
                <p className="text-xs leading-relaxed text-muted">‘임시저장’은 이 브라우저에만 보관되며 연구소로 전송되지 않습니다.</p>
              </fieldset>
            </form>
          </>
        )}
      </div>
      <aside className="lg:col-span-5">
        <div className="border border-line bg-cream p-5">
          <h2 className="font-serif text-xl font-semibold">함께 알려주시면 좋습니다</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted"><li>누구와 함께하는 자리인가요?</li><li>희망 일정과 교육 시간은 어느 정도인가요?</li><li>어떤 변화나 결과를 기대하시나요?</li></ul>
          <p className="mt-4 text-sm leading-relaxed">비용은 준비 범위에 따라 제안서로 안내합니다.</p>
          <a className="rqi-inquiry-email" href="mailto:jjk2469@naver.com">이메일 문의 · jjk2469@naver.com</a>
        </div>
        <div className="mt-6">
          <h2 className="font-serif text-lg font-semibold">이 브라우저의 임시저장</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">아래 내용은 아직 접수되지 않은 개인 초안입니다. 불러온 뒤 확인하고 접수해 주세요.</p>
          {drafts.length === 0 ? <p className="mt-3 text-sm text-muted">저장한 초안이 없습니다.</p> : (
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {drafts.map((draft) => (
                <li key={draft.id} className="py-4">
                  <p className="text-sm font-medium">{draft.name || "이름 미입력"} · {topicLabel(draft.topic)}</p>
                  <p className="mt-1 text-xs text-muted"><time dateTime={draft.createdAt}>{new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(draft.createdAt))}</time></p>
                  <div className="rqi-draft-actions">
                    <button type="button" disabled={submitting} onClick={() => { setViewDraft(viewDraft?.id === draft.id ? null : draft); setCopied(false); }} aria-expanded={viewDraft?.id === draft.id} aria-controls={`draft-${draft.id}`}>{viewDraft?.id === draft.id ? "내용 접기" : "내용 보기"}</button>
                    <button type="button" disabled={submitting} onClick={() => restore(draft)}>불러오기</button>
                  </div>
                  {viewDraft?.id === draft.id ? <div id={`draft-${draft.id}`}>
                    <pre className="mt-3 overflow-x-auto border border-line bg-paper p-4 text-sm leading-relaxed whitespace-pre-wrap">{formatDraft(draft)}</pre>
                    <button className="rqi-draft-copy" type="button" onClick={() => void copyDraft(draft)}>{copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{copied ? "복사됨" : "내용 복사"}</button>
                  </div> : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
