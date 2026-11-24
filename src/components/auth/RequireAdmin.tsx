import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { useAdminAuth, useAdminSession } from "@/hooks/useAdminSession";
import "@/styles/kaec-admin.css";

function LoginForm({ notice }: { notice: string }) {
  const { login } = useAdminAuth();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!password) return setError("비밀번호를 입력해 주세요.");
    setBusy(true);
    setError("");
    const message = await login(password);
    setBusy(false);
    if (message) setError(message);
    else setPassword("");
  };

  return (
    <form className="ka-login" onSubmit={submit}>
      <p className="ka-gate-kicker">KAEC 관리자</p>
      <h1>관리자 로그인</h1>
      <p className="ka-gate-help">{notice}</p>
      <label htmlFor="ka-password" className="ka-login-label">
        관리자 비밀번호
      </label>
      <div className="ka-password">
        <input
          id="ka-password"
          type={show ? "text" : "password"}
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoFocus
        />
        <button
          type="button"
          onClick={() => setShow((value) => !value)}
          aria-label={show ? "비밀번호 숨기기" : "비밀번호 보기"}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && (
        <p className="ka-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="ka-btn ka-btn-primary ka-login-submit" disabled={busy}>
        {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
        로그인
      </button>
      <p className="ka-gate-help ka-small">
        다섯 번 틀리면 15분 동안 로그인이 막힙니다. 로그인은 하루 동안 유지됩니다.
      </p>
      <Link to="/" className="ka-link">
        홈으로 돌아가기
      </Link>
    </form>
  );
}

/** Shows its children only to a signed-in administrator; otherwise a password form. */
export const RequireAdmin = ({ children }: { children: ReactNode }) => {
  const { data: session, isLoading } = useAdminSession();

  if (session?.state === "ok") return <>{children}</>;

  return (
    <BranchLayout branchName="">
      <div className="ka-gate">
        {isLoading || !session ? (
          <p aria-busy="true">관리자 정보를 확인하고 있습니다…</p>
        ) : session.state === "login" ? (
          <LoginForm notice={session.message} />
        ) : (
          <>
            <p className="ka-gate-kicker">KAEC 관리자</p>
            <h1>관리자 화면을 열 수 없습니다</h1>
            <p>{session.message}</p>
            {session.state === "unconfigured" && (
              <p className="ka-gate-help">
                Cloudflare에 관리자 비밀번호(ADMIN_PASSWORD)를 넣으면 로그인할 수 있습니다. 방법은
                프로젝트의 docs/ADMIN_SETUP.md에 있습니다.
              </p>
            )}
            <Link to="/" className="ka-link">
              홈으로 돌아가기
            </Link>
          </>
        )}
      </div>
    </BranchLayout>
  );
};
