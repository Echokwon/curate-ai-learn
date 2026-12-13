import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { NewsAdmin } from "@/components/admin/NewsAdmin";
import { InquiryAdmin } from "@/components/admin/InquiryAdmin";
import { FacebookColumnAdd } from "@/components/admin/FacebookColumnAdd";
import { RecordsManager } from "@/components/cms/RecordsManager";
import { useAllNews, useDeleteNews, type NewsDbItem } from "@/hooks/useNewsAdmin";
import { useAdminAuth } from "@/hooks/useAdminSession";
import "@/styles/kaec-admin.css";

const tabs = [
  { key: "news", label: "센터 소식" },
  { key: "ceo", label: "CEO 칼럼" },
  { key: "records", label: "교육 실적" },
  { key: "inquiries", label: "문의 게시판" },
] as const;
type Tab = (typeof tabs)[number]["key"];

function CeoColumnsAdmin() {
  const { data = [], isLoading } = useAllNews();
  const remove = useDeleteNews();
  const [deleting, setDeleting] = useState<NewsDbItem | null>(null);
  const columns = data.filter(
    (item) => (item as unknown as { display_tab?: string }).display_tab === "ceo_column",
  );
  return (
    <section className="ka-section" aria-labelledby="ka-ceo-title">
      <div className="ka-section-head">
        <div>
          <h2 id="ka-ceo-title">CEO 칼럼</h2>
          <p>페이스북 글은 주소만 붙여 넣으면 원본 그대로 보입니다. 직접 쓰려면 편집기를 쓰세요. 첫 화면 '센터 소식'에도 함께 나옵니다.</p>
        </div>
        <div className="ka-head-actions">
          <FacebookColumnAdd />
          <Button asChild className="gap-2">
            <Link to="/news/ceo-column/write">
              <Plus size={16} /> 새 칼럼 쓰기
            </Link>
          </Button>
        </div>
      </div>
      {isLoading ? (
        <p className="ka-muted">불러오는 중…</p>
      ) : columns.length === 0 ? (
        <p className="ka-muted">아직 칼럼이 없습니다.</p>
      ) : (
        <ul className="ka-list">
          {columns.map((item) => (
            <li key={item.id}>
              <div className="ka-list-main">
                <span className="ka-badge">CEO 칼럼</span>
                <strong>{item.title.replace(/^■\s*/, "")}</strong>
                <time>{item.published_at?.slice(0, 10).replace(/-/g, ".")}</time>
              </div>
              <div className="ka-list-actions">
                <Button variant="ghost" size="sm" asChild>
                  <Link to={`/news/${item.id}`} target="_blank" aria-label={`${item.title} 사이트에서 보기`}>
                    <ExternalLink size={16} />
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="gap-1" asChild>
                  <Link to={`/news/ceo-column/write/${item.id}`}>
                    <Pencil size={14} /> 고치기
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={() => setDeleting(item)}
                  aria-label={`${item.title} 지우기`}
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <AlertDialog open={!!deleting} onOpenChange={(value) => !value && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>이 칼럼을 지울까요?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleting?.title}" 칼럼이 사이트에서 사라지며 되돌릴 수 없습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>취소</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleting && remove.mutate(deleting.id)}
            >
              지우기
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

/** /cms — KAEC 관리자. Password sign-in happens in RequireAdmin. */
const AdminCenter = () => {
  const [params, setParams] = useSearchParams();
  const { logout } = useAdminAuth();
  const raw = params.get("tab");
  const tab: Tab = tabs.some((t) => t.key === raw) ? (raw as Tab) : "news";

  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>관리자 | 한국AI에듀센터</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="ka-page">
        <header className="ka-header">
          <div>
            <p className="ka-gate-kicker">KAEC 관리자</p>
            <h1>사이트 글 관리</h1>
            <p className="ka-muted">
              저장하면 1~2분 안에 사이트에 반영됩니다. 다 쓰면 로그아웃해 주세요.
            </p>
          </div>
          <button type="button" className="ka-btn" onClick={logout}>
            <LogOut size={16} aria-hidden="true" /> 로그아웃
          </button>
        </header>
        <nav className="ka-tabs" aria-label="관리 메뉴">
          {tabs.map((t) => (
            <button
              type="button"
              key={t.key}
              aria-current={tab === t.key ? "page" : undefined}
              onClick={() => setParams({ tab: t.key })}
            >
              {t.label}
            </button>
          ))}
        </nav>
        {tab === "news" && <NewsAdmin />}
        {tab === "ceo" && <CeoColumnsAdmin />}
        {tab === "inquiries" && <InquiryAdmin />}
        {tab === "records" && (
          <section className="ka-section">
            <div className="ka-section-head">
              <div>
                <h2>교육 실적 · 컨설팅 실적</h2>
                <p>
                  '보이기'를 켠 실적만 사이트에 나옵니다. 교육 실적의 최근 글은 첫 화면 '센터
                  소식'과 '교육 실적'에 함께 나옵니다.
                </p>
              </div>
            </div>
            <RecordsManager />
          </section>
        )}
      </div>
    </BranchLayout>
  );
};

export default AdminCenter;
