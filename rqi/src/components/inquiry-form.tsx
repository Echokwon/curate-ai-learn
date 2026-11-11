import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import { btnGhost, btnPrimary, fieldClass, textAreaClass } from "@/lib/classes";
import { topicLabel, topics, type TopicId } from "@/lib/content";
import { formatDraft, loadDrafts, saveDrafts, type InquiryDraft } from "@/lib/inquiries";

type Errors = Partial<Record<"name" | "org" | "email" | "message", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InquiryForm({ initialTopic }: { initialTopic: TopicId }) {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<TopicId>(initialTopic);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [drafts, setDrafts] = useState<InquiryDraft[]>([]);
  const [saved, setSaved] = useState<InquiryDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const orgRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    setDrafts(loadDrafts());
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  function validate() {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "이름을 두 글자 이상 적어 주세요.";
    if (org.trim().length < 2) next.org = "소속이나 역할을 적어 주세요.";
    if (!emailPattern.test(email.trim())) next.email = "이메일 형식을 확인해 주세요.";
    if (message.trim().length < 10) next.message = "문의 내용을 10자 이상 적어 주세요.";
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStorageError(null);
    const next = validate();
    setErrors(next);
    if (next.name) {
      nameRef.current?.focus();
      return;
    }
    if (next.org) {
      orgRef.current?.focus();
      return;
    }
    if (next.email) {
      emailRef.current?.focus();
      return;
    }
    if (next.message) {
      messageRef.current?.focus();
      return;
    }

    const draft: InquiryDraft = {
      id: crypto.randomUUID(),
      name: name.trim(),
      org: org.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    const nextDrafts = [draft, ...drafts].slice(0, 20);
    if (!saveDrafts(nextDrafts)) {
      setStorageError("브라우저 저장 공간을 사용할 수 없어 초안을 저장하지 못했습니다. 작성한 내용을 별도로 복사해 보관해 주세요.");
      return;
    }
    setDrafts(nextDrafts);
    setSaved(draft);
    setCopied(false);
  }

  async function copySaved() {
    if (!saved) return;
    setStorageError(null);
    try {
      await navigator.clipboard.writeText(formatDraft(saved));
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setStorageError("자동 복사를 사용할 수 없습니다. 아래 문의 내용을 직접 선택해 복사해 주세요.");
    }
  }

  function removeDraft(id: string) {
    const nextDrafts = drafts.filter((draft) => draft.id !== id);
    if (!saveDrafts(nextDrafts)) {
      setStorageError("저장 공간에 접근할 수 없어 초안을 지우지 못했습니다.");
      return;
    }
    setStorageError(null);
    setDrafts(nextDrafts);
    if (saved?.id === id) setSaved(null);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {storageError ? <p role="alert" className="mb-2 text-sm text-seal">{storageError}</p> : null}
        {saved ? (
          <div role="status" className="border border-line bg-card p-6">
            <p className="font-serif text-sm text-seal">초안이 남았습니다</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">이 브라우저에 보관했습니다</h2>
            <p className="mt-4 leading-relaxed text-muted">
              {saved.name} · {saved.org} · {topicLabel(saved.topic)}. 연구소 서버로는 전송되지 않습니다. 내용을
              복사해 메일이나 메신저로 보내실 수 있습니다.
            </p>
            <pre className="mt-6 overflow-x-auto border border-line bg-paper p-4 text-sm leading-relaxed whitespace-pre-wrap">
              {formatDraft(saved)}
            </pre>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" className={btnPrimary} onClick={() => void copySaved()}>
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                {copied ? "복사됨" : "내용 복사"}
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() => {
                  setSaved(null);
                  setName("");
                  setOrg("");
                  setEmail("");
                  setMessage("");
                  setErrors({});
                  setStorageError(null);
                }}
              >
                새로 작성
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                이름
              </label>
              <input
                ref={nameRef}
                id="name"
                name="name"
                autoComplete="name"
                value={name}
                maxLength={80}
                className={fieldClass}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name ? (
                <p id="name-error" role="alert" className="mt-2 text-sm text-seal">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="org" className="mb-2 block text-sm font-medium">
                소속
              </label>
              <input
                ref={orgRef}
                id="org"
                name="organization"
                autoComplete="organization"
                value={org}
                maxLength={120}
                placeholder="학교, 기관, 회사, 또는 역할"
                className={fieldClass}
                onChange={(event) => setOrg(event.target.value)}
                aria-invalid={Boolean(errors.org)}
                aria-describedby={errors.org ? "org-error" : undefined}
              />
              {errors.org ? (
                <p id="org-error" role="alert" className="mt-2 text-sm text-seal">
                  {errors.org}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                이메일
              </label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                maxLength={120}
                className={fieldClass}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email ? (
                <p id="email-error" role="alert" className="mt-2 text-sm text-seal">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="topic" className="mb-2 block text-sm font-medium">
                관심 사업
              </label>
              <select
                id="topic"
                name="topic"
                value={topic}
                className={fieldClass}
                onChange={(event) => setTopic(event.target.value as TopicId)}
              >
                {topics.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                내용
              </label>
              <textarea
                ref={messageRef}
                id="message"
                name="message"
                value={message}
                maxLength={2000}
                placeholder="누구와, 얼마나의 시간으로, 끝나면 무엇이 남아야 하는지."
                className={textAreaClass}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : "message-hint"}
              />
              <div className="mt-2 flex items-start justify-between gap-4">
                {errors.message ? (
                  <p id="message-error" role="alert" className="text-sm text-seal">
                    {errors.message}
                  </p>
                ) : (
                  <p id="message-hint" className="text-sm text-muted">
                    대상, 시간, 남기고 싶은 자료를 적어 주시면 제안이 구체해집니다.
                  </p>
                )}
                <p className="shrink-0 text-xs text-muted tabular-nums">{message.length}/2000</p>
              </div>
            </div>
            <button type="submit" className={btnPrimary}>
              초안 남기기
            </button>
          </form>
        )}
      </div>

      <aside className="lg:col-span-5">
        <div className="border border-line bg-cream p-5">
          <h2 className="font-serif text-xl font-semibold">시작 전에 여쭙는 것</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            <li>누구와 함께하는 자리인가</li>
            <li>얼마나의 시간인가</li>
            <li>끝나면 무엇이 남아야 하는가</li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed">
            비용은 정가표로 고정하지 않습니다. 준비 범위에 따라 제안서로 안내합니다.
          </p>
        </div>

        <div className="mt-6">
          <h2 className="font-serif text-lg font-semibold">이 브라우저의 초안</h2>
          {drafts.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">아직 남긴 초안이 없습니다.</p>
          ) : (
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {drafts.map((draft) => (
                <li key={draft.id} className="py-4">
                  <p className="text-sm font-medium">
                    {draft.name} · {topicLabel(draft.topic)}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {draft.org} ·{" "}
                    <time dateTime={draft.createdAt}>
                      {new Intl.DateTimeFormat("ko-KR", {
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }).format(new Date(draft.createdAt))}
                    </time>
                  </p>
                  <button
                    type="button"
                    className="mt-2 min-h-11 text-sm text-seal"
                    onClick={() => removeDraft(draft.id)}
                  >
                    이 초안 지우기
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
