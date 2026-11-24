import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { EyeOff, Eye, ExternalLink, Loader2, Lock, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface AdminInquiry {
  id: string;
  title: string;
  content: string;
  author_name: string;
  is_secret: boolean;
  is_hidden: boolean;
  answer: string | null;
  answered_at: string | null;
  view_count: number;
  created_at: string;
}

const headers = { "Content-Type": "application/json", "X-KAEC-Admin": "1" };
const date = (value: string | null) => {
  const d = value ? new Date(value) : null;
  if (!d || Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

async function load() {
  const response = await fetch("/api/admin/inquiries", { credentials: "same-origin", cache: "no-store" });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? "불러오지 못했습니다.");
  return body.items as AdminInquiry[];
}

function Item({ item, onChanged }: { item: AdminInquiry; onChanged: () => void }) {
  const [open, setOpen] = useState(!item.answer && !item.is_hidden);
  const [answer, setAnswer] = useState(item.answer ?? "");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const act = async (action: string, extra: Record<string, unknown> = {}) => {
    if (action === "delete" && !window.confirm(`"${item.title}" 글을 지울까요? 되돌릴 수 없습니다.`)) return;
    setBusy(action);
    setError("");
    try {
      const response = await fetch("/api/admin/inquiries", {
        method: "POST",
        credentials: "same-origin",
        headers,
        body: JSON.stringify({ action, id: item.id, ...extra }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error ?? "처리하지 못했습니다.");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "처리하지 못했습니다.");
    } finally {
      setBusy("");
    }
  };

  return (
    <li className={item.is_hidden ? "ka-inq is-hidden" : "ka-inq"}>
      <button type="button" className="ka-inq-head" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span className={item.answer ? "ka-badge" : "ka-badge ka-badge-wait"}>{item.answer ? "답변 완료" : "답변 대기"}</span>
        {item.is_secret && <Lock size={14} aria-label="비밀글" />}
        {item.is_hidden && <span className="ka-badge ka-badge-hidden">숨김</span>}
        <strong>{item.title}</strong>
        <time>
          {item.author_name} · {date(item.created_at)}
        </time>
      </button>
      {open && (
        <div className="ka-inq-body">
          <p className="ka-inq-content">{item.content}</p>
          <label className="ka-field">
            <span className="ka-inq-label">답변</span>
            <Textarea rows={5} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="문의하신 분께 보이는 답변을 써 주세요." />
          </label>
          {error && <p className="ka-error">{error}</p>}
          <div className="ka-inq-actions">
            <Button onClick={() => act("answer", { answer })} disabled={!!busy} className="gap-1">
              {busy === "answer" && <Loader2 size={14} className="animate-spin" />}
              {item.answer ? "답변 고치기" : "답변 올리기"}
            </Button>
            <Button variant="outline" className="gap-1" asChild>
              <Link to={`/inquiry/${item.id}`} target="_blank">
                <ExternalLink size={14} /> 게시판에서 보기
              </Link>
            </Button>
            <Button variant="outline" className="gap-1" onClick={() => act(item.is_hidden ? "unhide" : "hide")} disabled={!!busy}>
              {item.is_hidden ? <Eye size={14} /> : <EyeOff size={14} />}
              {item.is_hidden ? "다시 보이기" : "숨기기"}
            </Button>
            <Button variant="ghost" className="gap-1 text-destructive" onClick={() => act("delete")} disabled={!!busy}>
              <Trash2 size={14} /> 지우기
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}

/** 교육 문의 게시판 관리: 답변, 숨기기, 지우기. */
export function InquiryAdmin() {
  const queryClient = useQueryClient();
  const { data = [], isLoading, isError, error } = useQuery({ queryKey: ["admin-inquiries"], queryFn: load });
  const [filter, setFilter] = useState<"wait" | "all">("wait");
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-inquiries"] });
    queryClient.invalidateQueries({ queryKey: ["inquiries"] });
  };
  const waiting = data.filter((item) => !item.answer && !item.is_hidden);
  const shown = filter === "wait" ? waiting : data;

  return (
    <section className="ka-section" aria-labelledby="ka-inq-title">
      <div className="ka-section-head">
        <div>
          <h2 id="ka-inq-title">교육 문의 게시판</h2>
          <p>
            로그인 없이 남긴 문의입니다. 비밀글도 관리자에게는 모두 보입니다. 광고·욕설·개인정보가 드러난 글은
            숨기거나 지워 주세요.
          </p>
        </div>
        <div className="ka-filter" role="group" aria-label="보기">
          <button type="button" aria-pressed={filter === "wait"} onClick={() => setFilter("wait")}>
            답변 대기 {waiting.length}
          </button>
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            전체 {data.length}
          </button>
        </div>
      </div>
      {isLoading ? (
        <p className="ka-muted">불러오는 중…</p>
      ) : isError ? (
        <p className="ka-error">{error instanceof Error ? error.message : "불러오지 못했습니다."}</p>
      ) : shown.length === 0 ? (
        <p className="ka-muted">{filter === "wait" ? "답변을 기다리는 문의가 없습니다." : "아직 문의가 없습니다."}</p>
      ) : (
        <ul className="ka-inq-list">
          {shown.map((item) => (
            <Item key={item.id} item={item} onChanged={refresh} />
          ))}
        </ul>
      )}
    </section>
  );
}
