import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { ImageUpload } from "@/components/cms/ImageUpload";
import {
  useAddNews,
  useAllNews,
  useDeleteNews,
  useUpdateNews,
  type NewsDbItem,
  type NewsFormData,
} from "@/hooks/useNewsAdmin";
import { topicLabels, type NewsDbTab, type NewsTopic } from "@/data/dummyNews";

const newsTabs: { value: Exclude<NewsDbTab, "ceo_column">; label: string }[] = [
  { value: "today", label: "오늘의 핵심" },
  { value: "weekly", label: "주간 정리" },
  { value: "tools", label: "툴·업데이트" },
  { value: "featured", label: "참여 기사" },
];

const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = (): NewsFormData => ({
  title: "",
  summary: "",
  content_points: [],
  thumbnail_url: "",
  topic: "generative_ai",
  difficulty: "입문",
  published_at: today(),
  read_time_minutes: 3,
  source_name: "",
  source_url: "",
  kaec_comment_importance: "",
  kaec_comment_impact: "",
  kaec_comment_action: "",
  display_tab: "today",
  source_type: "kaec_pick",
});

const toForm = (item: NewsDbItem): NewsFormData => ({
  title: item.title ?? "",
  summary: item.summary ?? "",
  content_points: item.content_points ?? [],
  thumbnail_url: item.thumbnail_url ?? "",
  topic: (item as unknown as { topic: NewsTopic }).topic ?? "generative_ai",
  difficulty: (item as unknown as { difficulty: NewsFormData["difficulty"] }).difficulty ?? "입문",
  published_at: (item.published_at ?? today()).slice(0, 10),
  read_time_minutes: item.read_time_minutes ?? 3,
  source_name: item.source_name ?? "",
  source_url: item.source_url ?? "",
  kaec_comment_importance: item.kaec_comment_importance ?? "",
  kaec_comment_impact: item.kaec_comment_impact ?? "",
  kaec_comment_action: item.kaec_comment_action ?? "",
  display_tab: (item as unknown as { display_tab: NewsDbTab }).display_tab ?? "today",
  source_type: "kaec_pick",
});

/** 센터 소식(AI 소식) — write, edit and delete without the old scraping step. */
export function NewsAdmin() {
  const { data = [], isLoading, isError } = useAllNews();
  const add = useAddNews();
  const update = useUpdateNews();
  const remove = useDeleteNews();
  const [editing, setEditing] = useState<NewsDbItem | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<NewsFormData>(emptyForm);
  const [points, setPoints] = useState("");
  const [deleting, setDeleting] = useState<NewsDbItem | null>(null);
  const [formError, setFormError] = useState("");

  const items = data.filter(
    (item) => (item as unknown as { display_tab?: string }).display_tab !== "ceo_column",
  );
  const set = <K extends keyof NewsFormData>(key: K, value: NewsFormData[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const openNew = () => {
    setEditing(null);
    setForm(emptyForm());
    setPoints("");
    setFormError("");
    setOpen(true);
  };
  const openEdit = (item: NewsDbItem) => {
    setEditing(item);
    const next = toForm(item);
    setForm(next);
    setPoints(next.content_points.join("\n"));
    setFormError("");
    setOpen(true);
  };
  const save = async () => {
    if (!form.title.trim()) return setFormError("제목을 입력해 주세요.");
    if (!form.summary.trim()) return setFormError("요약을 입력해 주세요.");
    const formData = {
      ...form,
      title: form.title.trim(),
      summary: form.summary.trim(),
      content_points: points.split("\n").map((line) => line.trim()).filter(Boolean),
    };
    try {
      if (editing) await update.mutateAsync({ id: editing.id, formData });
      else await add.mutateAsync(formData);
      setOpen(false);
    } catch (error) {
      setFormError((error as { message?: string })?.message ?? "저장하지 못했습니다.");
    }
  };
  const saving = add.isPending || update.isPending;

  return (
    <section className="ka-section" aria-labelledby="ka-news-title">
      <div className="ka-section-head">
        <div>
          <h2 id="ka-news-title">센터 소식 · AI 소식</h2>
          <p>첫 화면 '센터 소식'과 AI 소식 페이지에 나오는 글입니다. 최신 날짜 순으로 보입니다.</p>
        </div>
        <Button onClick={openNew} className="gap-2">
          <Plus size={16} /> 새 소식 쓰기
        </Button>
      </div>

      {isLoading ? (
        <p className="ka-muted">불러오는 중…</p>
      ) : isError ? (
        <p className="ka-error">소식을 불러오지 못했습니다.</p>
      ) : items.length === 0 ? (
        <p className="ka-muted">아직 소식이 없습니다. '새 소식 쓰기'로 첫 글을 올려 보세요.</p>
      ) : (
        <ul className="ka-list">
          {items.map((item) => {
            const tab = newsTabs.find(
              (t) => t.value === (item as unknown as { display_tab?: string }).display_tab,
            );
            return (
              <li key={item.id}>
                <div className="ka-list-main">
                  <span className="ka-badge">{tab?.label ?? "소식"}</span>
                  <strong>{item.title}</strong>
                  <time>{item.published_at?.slice(0, 10).replace(/-/g, ".")}</time>
                </div>
                <div className="ka-list-actions">
                  <Button variant="ghost" size="sm" asChild>
                    <Link to={`/news/${item.id}`} target="_blank" aria-label={`${item.title} 사이트에서 보기`}>
                      <ExternalLink size={16} />
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1" onClick={() => openEdit(item)}>
                    <Pencil size={14} /> 고치기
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
            );
          })}
        </ul>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "소식 고치기" : "새 소식 쓰기"}</DialogTitle>
          </DialogHeader>
          <div className="ka-form">
            <div className="ka-field">
              <Label htmlFor="ka-title">제목 *</Label>
              <Input id="ka-title" value={form.title} onChange={(e) => set("title", e.target.value)} maxLength={120} />
            </div>
            <div className="ka-field">
              <Label htmlFor="ka-summary">요약 * (목록에 보이는 두세 문장)</Label>
              <Textarea id="ka-summary" rows={3} value={form.summary} onChange={(e) => set("summary", e.target.value)} />
            </div>
            <div className="ka-field">
              <Label htmlFor="ka-points">핵심 포인트 (한 줄에 하나씩)</Label>
              <Textarea id="ka-points" rows={4} value={points} onChange={(e) => setPoints(e.target.value)} />
            </div>
            <div className="ka-row">
              <div className="ka-field">
                <Label htmlFor="ka-tab">분류</Label>
                <select
                  id="ka-tab"
                  className="ka-select"
                  value={form.display_tab}
                  onChange={(e) => set("display_tab", e.target.value as NewsDbTab)}
                >
                  {newsTabs.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="ka-field">
                <Label htmlFor="ka-topic">주제</Label>
                <select
                  id="ka-topic"
                  className="ka-select"
                  value={form.topic}
                  onChange={(e) => set("topic", e.target.value as NewsTopic)}
                >
                  {Object.entries(topicLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="ka-field">
                <Label htmlFor="ka-date">게시일</Label>
                <Input id="ka-date" type="date" value={form.published_at} onChange={(e) => set("published_at", e.target.value)} />
              </div>
            </div>
            <div className="ka-row">
              <div className="ka-field">
                <Label htmlFor="ka-source">출처 이름</Label>
                <Input id="ka-source" value={form.source_name} onChange={(e) => set("source_name", e.target.value)} placeholder="예: 연합뉴스" />
              </div>
              <div className="ka-field ka-grow">
                <Label htmlFor="ka-url">출처 링크</Label>
                <Input id="ka-url" type="url" value={form.source_url} onChange={(e) => set("source_url", e.target.value)} placeholder="https://" />
              </div>
            </div>
            <ImageUpload
              value={form.thumbnail_url ?? ""}
              onChange={(url) => set("thumbnail_url", url)}
              folder="news"
              label="대표 사진 (선택)"
            />
            <fieldset className="ka-fieldset">
              <legend>KAEC 한마디 (선택)</legend>
              <div className="ka-field">
                <Label htmlFor="ka-c1">왜 중요한가요?</Label>
                <Textarea id="ka-c1" rows={2} value={form.kaec_comment_importance} onChange={(e) => set("kaec_comment_importance", e.target.value)} />
              </div>
              <div className="ka-field">
                <Label htmlFor="ka-c2">무엇이 달라지나요?</Label>
                <Textarea id="ka-c2" rows={2} value={form.kaec_comment_impact} onChange={(e) => set("kaec_comment_impact", e.target.value)} />
              </div>
              <div className="ka-field">
                <Label htmlFor="ka-c3">오늘 해 볼 일</Label>
                <Textarea id="ka-c3" rows={2} value={form.kaec_comment_action} onChange={(e) => set("kaec_comment_action", e.target.value)} />
              </div>
            </fieldset>
            {formError && (
              <p className="ka-error" role="alert">
                {formError}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button onClick={save} disabled={saving} className="gap-2">
              {saving && <Loader2 size={16} className="animate-spin" />}
              {editing ? "고친 내용 저장" : "올리기"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleting} onOpenChange={(value) => !value && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>이 소식을 지울까요?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleting?.title}" 글이 사이트에서 사라지며 되돌릴 수 없습니다.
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
