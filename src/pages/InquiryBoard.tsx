import { useEffect, useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Lock, PenLine, X } from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { Turnstile } from "@/components/board/Turnstile";
import { formatDate, inquiryApi } from "@/lib/inquiryApi";
import "@/styles/kaec-home.css";
import "@/styles/kaec-landing.css";
import "@/styles/kaec-board.css";

const empty = { author_name: "", password: "", title: "", content: "", is_secret: true, website: "" };

function WriteForm({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const { data: config } = useQuery({ queryKey: ["inquiry-config"], queryFn: inquiryApi.config, staleTime: 300_000 });
  const siteKey = config?.turnstileSiteKey ?? null;
  const [form, setForm] = useState(empty);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reset, setReset] = useState(0);
  const set = <K extends keyof typeof empty>(key: K, value: (typeof empty)[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (siteKey && !token) return setError("'사람인지 확인'을 마친 뒤 올려 주세요.");
    setBusy(true);
    setError("");
    try {
      const result = await inquiryApi.create({ ...form, turnstile_token: token });
      if (result.id) {
        // The writer sees the new post right away (kept in memory only, never the password).
        navigate(`/inquiry/${result.id}`, { state: { post: result.post } });
      } else {
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "글을 올리지 못했습니다.");
      setReset((value) => value + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="kb-write" onSubmit={submit} aria-labelledby="kb-write-title">
      <div className="kb-write-head">
        <h2 id="kb-write-title">문의 글쓰기</h2>
        <button type="button" className="kb-icon" onClick={onClose} aria-label="글쓰기 닫기">
          <X size={20} />
        </button>
      </div>
      <p className="kb-notice">
        로그인 없이 쓸 수 있습니다. <strong>글 비밀번호</strong>는 나중에 글을 보거나 고치고 지울 때
        필요하니 꼭 기억해 주세요. 전화번호·이메일 같은 개인정보는 <strong>비밀글</strong>로만 남겨
        주세요.
      </p>
      <div className="kb-row">
        <label className="kb-field">
          <span>이름 *</span>
          <input value={form.author_name} onChange={(e) => set("author_name", e.target.value)} maxLength={20} required autoComplete="nickname" />
        </label>
        <label className="kb-field">
          <span>글 비밀번호 * (4자 이상)</span>
          <input
            type="password"
            value={form.password}
            onChange={(e) => set("password", e.target.value)}
            minLength={4}
            maxLength={50}
            required
            autoComplete="new-password"
          />
        </label>
      </div>
      <label className="kb-field">
        <span>제목 *</span>
        <input value={form.title} onChange={(e) => set("title", e.target.value)} maxLength={100} required />
      </label>
      <label className="kb-field">
        <span>내용 * <small>{form.content.length}/3000</small></span>
        <textarea
          rows={8}
          value={form.content}
          onChange={(e) => set("content", e.target.value)}
          maxLength={3000}
          required
          placeholder="교육 대상, 인원, 원하는 일정, 궁금한 점을 알려 주세요."
        />
      </label>
      {/* Hidden from people; bots that fill every field are ignored. */}
      <label className="kb-hp" aria-hidden="true">
        웹사이트
        <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
      </label>
      <label className="kb-check">
        <input type="checkbox" checked={form.is_secret} onChange={(e) => set("is_secret", e.target.checked)} />
        <span>
          <strong>비밀글</strong> — 나(글 비밀번호)와 관리자만 볼 수 있어요
        </span>
      </label>
      <Turnstile siteKey={siteKey} onToken={setToken} resetSignal={reset} />
      {error && (
        <p className="kb-error" role="alert">
          {error}
        </p>
      )}
      <div className="kb-actions">
        <button type="button" className="kb-btn" onClick={onClose}>
          취소
        </button>
        <button type="submit" className="kb-btn kb-btn-primary" disabled={busy}>
          {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
          올리기
        </button>
      </div>
      <p className="kb-small">
        광고·욕설·다른 사람의 개인정보가 담긴 글은 알림 없이 숨기거나 지울 수 있습니다.
      </p>
    </form>
  );
}

const InquiryBoard = () => {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get("page")) || 1);
  const [writing, setWriting] = useState(params.get("write") === "1");
  const { data, isLoading, isError } = useQuery({
    queryKey: ["inquiries", page],
    queryFn: () => inquiryApi.list(page),
  });
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  useEffect(() => {
    if (writing) document.getElementById("kb-write-title")?.scrollIntoView({ block: "center" });
  }, [writing]);

  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>교육 문의 게시판 | 한국AI에듀센터</title>
        <meta name="description" content="로그인 없이 교육 일정, 수강, 기업 맞춤 교육을 문의하세요. 한국AI에듀센터가 답변해 드립니다." />
      </Helmet>
      <div className="kaec-renewal kh-home">
        <div className="kaec-wrap kh-inner kb-page">
          <nav className="kh-breadcrumb" aria-label="현재 위치">
            <Link to="/">홈</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">교육 문의 게시판</span>
          </nav>
          <header className="kb-hero">
            <div>
              <p className="kaec-eyebrow">질문·답변</p>
              <h1>교육 문의 게시판</h1>
              <p>로그인 없이 이름과 글 비밀번호만으로 문의를 남길 수 있어요. 담당자가 확인 후 답변드립니다.</p>
            </div>
            {!writing && (
              <button type="button" className="kb-btn kb-btn-primary kb-write-btn" onClick={() => setWriting(true)}>
                <PenLine size={17} aria-hidden="true" /> 글쓰기
              </button>
            )}
          </header>

          {writing && <WriteForm onClose={() => setWriting(false)} />}

          <section aria-label="문의 글 목록">
            {isLoading ? (
              <p className="kb-muted">글을 불러오는 중…</p>
            ) : isError ? (
              <p className="kb-error">글을 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.</p>
            ) : !data || data.items.length === 0 ? (
              <p className="kb-muted kb-empty">아직 문의가 없습니다. 첫 문의를 남겨 주세요.</p>
            ) : (
              <ol className="kb-list">
                {data.items.map((item, index) => (
                  <li key={item.id}>
                    <Link to={`/inquiry/${item.id}`}>
                      <span className="kb-no">{data.total - (page - 1) * data.pageSize - index}</span>
                      <span className="kb-title">
                        {item.is_secret ? (
                          <>
                            <Lock size={14} aria-hidden="true" /> 비밀글입니다
                          </>
                        ) : (
                          item.title
                        )}
                      </span>
                      <span className={item.answered ? "kb-state is-done" : "kb-state"}>
                        {item.answered ? "답변 완료" : "답변 대기"}
                      </span>
                      <span className="kb-meta">
                        {item.author_name} · {formatDate(item.created_at)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
            {pages > 1 && (
              <nav className="kb-pages" aria-label="페이지">
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button
                    type="button"
                    key={n}
                    aria-current={n === page ? "page" : undefined}
                    onClick={() => setParams(n === 1 ? {} : { page: String(n) })}
                  >
                    {n}
                  </button>
                ))}
              </nav>
            )}
          </section>
          <p className="kb-small kb-foot">
            급한 문의는 전화 <a href="tel:01034902721">010-3490-2721</a> 또는 이메일{" "}
            <a href="mailto:jjk2469@naver.com">jjk2469@naver.com</a>으로 연락해 주세요.
          </p>
        </div>
      </div>
    </BranchLayout>
  );
};

export default InquiryBoard;
