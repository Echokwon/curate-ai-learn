import { useEffect, useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Loader2, Lock, MessageSquareReply } from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { formatDate, inquiryApi, type InquiryPost } from "@/lib/inquiryApi";
import "@/styles/kaec-home.css";
import "@/styles/kaec-landing.css";
import "@/styles/kaec-board.css";

type Mode = "read" | "unlock" | "edit-auth" | "delete-auth" | "edit";

function PasswordBox({
  title,
  help,
  action,
  onSubmit,
  onCancel,
}: {
  title: string;
  help: string;
  action: string;
  onSubmit: (password: string) => Promise<string | null>;
  onCancel?: () => void;
}) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!password) return setError("글 비밀번호를 입력해 주세요.");
    setBusy(true);
    setError("");
    const message = await onSubmit(password);
    setBusy(false);
    if (message) setError(message);
  };
  return (
    <form className="kb-lock" onSubmit={submit}>
      <Lock size={26} aria-hidden="true" />
      <h2>{title}</h2>
      <p>{help}</p>
      <label className="kb-field">
        <span>글 비밀번호</span>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus autoComplete="current-password" />
      </label>
      {error && (
        <p className="kb-error" role="alert">
          {error}
        </p>
      )}
      <div className="kb-actions">
        {onCancel && (
          <button type="button" className="kb-btn" onClick={onCancel}>
            취소
          </button>
        )}
        <button type="submit" className="kb-btn kb-btn-primary" disabled={busy}>
          {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
          {action}
        </button>
      </div>
    </form>
  );
}

const InquiryDetail = () => {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const fromWrite = (location.state as { post?: InquiryPost } | null)?.post;
  const [post, setPost] = useState<InquiryPost | null>(fromWrite ?? null);
  // The just-written post lives in browser history; drop it right away so a reload or
  // "back" on a shared computer shows the password screen for secret posts.
  useEffect(() => {
    if (fromWrite) navigate(location.pathname, { replace: true, state: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [mode, setMode] = useState<Mode>("read");
  const [password, setPassword] = useState("");
  const [draft, setDraft] = useState({ title: "", content: "", is_secret: true });
  const [editError, setEditError] = useState("");
  const [saving, setSaving] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["inquiry", id],
    queryFn: () => inquiryApi.get(id),
    enabled: !fromWrite,
    retry: false,
  });
  const shown = post ?? (data && !data.secret ? (data.post as InquiryPost) : null);
  const lockedMeta = data?.secret ? (data.post as { author_name: string; created_at: string; answered: boolean }) : null;

  const unlock = async (pw: string) => {
    try {
      const result = await inquiryApi.act<{ post: InquiryPost }>(id, { action: "view", password: pw });
      setPost(result.post);
      setPassword(pw);
      return null;
    } catch (err) {
      return err instanceof Error ? err.message : "열지 못했습니다.";
    }
  };
  const authEdit = async (pw: string) => {
    try {
      const result = await inquiryApi.act<{ post: InquiryPost }>(id, { action: "view", password: pw });
      setPost(result.post);
      setPassword(pw);
      setDraft({ title: result.post.title, content: result.post.content, is_secret: result.post.is_secret });
      setMode("edit");
      return null;
    } catch (err) {
      return err instanceof Error ? err.message : "확인하지 못했습니다.";
    }
  };
  const remove = async (pw: string) => {
    if (!window.confirm("이 글을 지울까요? 지운 글은 되돌릴 수 없습니다.")) return null;
    try {
      await inquiryApi.act(id, { action: "delete", password: pw });
      navigate("/inquiry-board", { replace: true });
      return null;
    } catch (err) {
      return err instanceof Error ? err.message : "지우지 못했습니다.";
    }
  };
  const saveEdit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setEditError("");
    try {
      const result = await inquiryApi.act<{ post: InquiryPost }>(id, { action: "edit", password, ...draft });
      setPost(result.post);
      setMode("read");
    } catch (err) {
      setEditError(err instanceof Error ? err.message : "저장하지 못했습니다.");
    } finally {
      setSaving(false);
    }
  };
  const startEdit = () => {
    if (password && shown) {
      setDraft({ title: shown.title, content: shown.content, is_secret: shown.is_secret });
      setMode("edit");
    } else setMode("edit-auth");
  };

  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>교육 문의 | 한국AI에듀센터</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="kaec-renewal kh-home">
        <div className="kaec-wrap kh-inner kb-page">
          <Link to="/inquiry-board" className="kb-back">
            <ArrowLeft size={16} aria-hidden="true" /> 목록으로
          </Link>

          {isLoading && !shown ? (
            <p className="kb-muted">글을 불러오는 중…</p>
          ) : isError && !shown ? (
            <p className="kb-error">{error instanceof Error ? error.message : "글을 불러오지 못했습니다."}</p>
          ) : !shown && lockedMeta ? (
            <PasswordBox
              title="비밀글입니다"
              help={`${lockedMeta.author_name}님이 ${formatDate(lockedMeta.created_at)}에 남긴 글입니다. 글 비밀번호를 넣으면 볼 수 있어요.${lockedMeta.answered ? " (답변 완료)" : ""}`}
              action="글 보기"
              onSubmit={unlock}
            />
          ) : shown && mode === "edit" ? (
            <form className="kb-write" onSubmit={saveEdit}>
              <h2>글 고치기</h2>
              <label className="kb-field">
                <span>제목</span>
                <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} maxLength={100} required />
              </label>
              <label className="kb-field">
                <span>내용</span>
                <textarea rows={8} value={draft.content} onChange={(e) => setDraft({ ...draft, content: e.target.value })} maxLength={3000} required />
              </label>
              <label className="kb-check">
                <input type="checkbox" checked={draft.is_secret} onChange={(e) => setDraft({ ...draft, is_secret: e.target.checked })} />
                <span>
                  <strong>비밀글</strong> — 나와 관리자만 볼 수 있어요
                </span>
              </label>
              {editError && (
                <p className="kb-error" role="alert">
                  {editError}
                </p>
              )}
              <div className="kb-actions">
                <button type="button" className="kb-btn" onClick={() => setMode("read")}>
                  취소
                </button>
                <button type="submit" className="kb-btn kb-btn-primary" disabled={saving}>
                  {saving && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
                  저장
                </button>
              </div>
            </form>
          ) : shown ? (
            <>
              <article className="kb-post">
                <header>
                  <p className="kb-post-state">
                    {shown.is_secret && (
                      <span className="kb-tag">
                        <Lock size={12} aria-hidden="true" /> 비밀글
                      </span>
                    )}
                    <span className={shown.answer ? "kb-state is-done" : "kb-state"}>
                      {shown.answer ? "답변 완료" : "답변 대기"}
                    </span>
                  </p>
                  <h1>{shown.title}</h1>
                  <p className="kb-meta">
                    {shown.author_name} · {formatDate(shown.created_at)} · 조회 {shown.view_count}
                  </p>
                </header>
                <div className="kb-body">{shown.content}</div>
              </article>

              {shown.answer ? (
                <section className="kb-answer" aria-label="센터 답변">
                  <h2>
                    <MessageSquareReply size={18} aria-hidden="true" /> 한국AI에듀센터 답변
                  </h2>
                  <div className="kb-body">{shown.answer}</div>
                  <p className="kb-meta">{formatDate(shown.answered_at ?? "")}</p>
                </section>
              ) : (
                <p className="kb-wait">담당자가 확인 후 이곳에 답변을 남겨 드립니다.</p>
              )}

              {mode === "edit-auth" || mode === "delete-auth" ? (
                <PasswordBox
                  title={mode === "edit-auth" ? "글 고치기" : "글 지우기"}
                  help="글을 쓸 때 정한 글 비밀번호를 넣어 주세요."
                  action={mode === "edit-auth" ? "확인" : "지우기"}
                  onSubmit={mode === "edit-auth" ? authEdit : remove}
                  onCancel={() => setMode("read")}
                />
              ) : (
                <div className="kb-actions kb-post-actions">
                  {!shown.answer && (
                    <button type="button" className="kb-btn" onClick={startEdit}>
                      고치기
                    </button>
                  )}
                  <button
                    type="button"
                    className="kb-btn kb-btn-danger"
                    onClick={() => (password ? remove(password) : setMode("delete-auth"))}
                  >
                    지우기
                  </button>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </BranchLayout>
  );
};

export default InquiryDetail;
