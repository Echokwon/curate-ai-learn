import { useState } from "react";
import { Facebook, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAddNews } from "@/hooks/useNewsAdmin";

const hosts = ["facebook.com", "www.facebook.com", "m.facebook.com", "web.facebook.com"];

/** Keeps only what identifies the post; drops tracking parameters (fbclid, __cft__ …). */
function cleanFacebookUrl(raw: string) {
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:" || url.username || url.password || !hosts.includes(url.hostname)) return null;
    const keep = new URLSearchParams();
    for (const key of ["story_fbid", "id", "fbid", "v"]) {
      const value = url.searchParams.get(key);
      if (value) keep.set(key, value);
    }
    url.hostname = "www.facebook.com";
    url.search = keep.toString();
    url.hash = "";
    if (url.pathname === "/" || url.pathname.length < 3) return null;
    return url.toString();
  } catch {
    return null;
  }
}

const today = () => new Date().toISOString().slice(0, 10);

/** 관리자: 페이스북 게시물 주소만으로 CEO 칼럼 추가 (사이트에는 원본 게시물이 그대로 보임). */
export function FacebookColumnAdd() {
  const add = useAddNews();
  const [open, setOpen] = useState(false);
  const [raw, setRaw] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [date, setDate] = useState(today());
  const [error, setError] = useState("");
  const url = raw ? cleanFacebookUrl(raw) : null;

  const reset = () => {
    setRaw("");
    setTitle("");
    setSummary("");
    setDate(today());
    setError("");
  };
  const save = async () => {
    if (!url) return setError("페이스북 게시물 주소를 붙여 넣어 주세요. (⋯ 메뉴 → 링크 복사)");
    if (!title.trim()) return setError("사이트 목록에 보일 제목을 적어 주세요.");
    setError("");
    try {
      await add.mutateAsync({
        title: title.trim(),
        summary: summary.trim() || "권재진 대표가 페이스북에 남긴 글입니다. 아래에서 원문을 그대로 읽을 수 있습니다.",
        content_points: [],
        thumbnail_url: "",
        topic: "generative_ai",
        difficulty: "입문",
        published_at: date,
        read_time_minutes: 3,
        source_name: "권재진 CEO",
        source_url: url,
        kaec_comment_importance: "",
        kaec_comment_impact: "",
        kaec_comment_action: "",
        display_tab: "ceo_column",
        source_type: "kaec_pick",
      });
      reset();
      setOpen(false);
    } catch (err) {
      setError((err as { message?: string })?.message ?? "저장하지 못했습니다.");
    }
  };

  return (
    <>
      <Button variant="outline" className="gap-2" onClick={() => setOpen(true)}>
        <Facebook size={16} /> 페이스북 글 추가
      </Button>
      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>페이스북 글을 CEO 칼럼으로 올리기</DialogTitle>
          </DialogHeader>
          <div className="ka-form">
            <p className="ka-muted">
              페이스북 게시물의 <b>⋯ → 링크 복사</b>로 주소를 복사해 붙여 넣으세요. 게시물 공개 범위가
              <b> 전체 공개</b>여야 사이트에 보입니다.
            </p>
            <div className="ka-field">
              <Label htmlFor="fb-url">게시물 주소 *</Label>
              <Input id="fb-url" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="https://www.facebook.com/..." />
              {raw && !url && <p className="ka-error">페이스북 게시물 주소가 아닌 것 같습니다.</p>}
            </div>
            {url && (
              <div className="ka-fb-preview">
                <p className="ka-muted">미리보기 · 사이트에도 이렇게 보입니다</p>
                <iframe
                  title="페이스북 게시물 미리보기"
                  src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=500`}
                  width="500"
                  height="520"
                  style={{ border: 0, width: "100%", maxWidth: 500 }}
                  scrolling="no"
                  allow="encrypted-media; picture-in-picture; web-share"
                />
              </div>
            )}
            <div className="ka-field">
              <Label htmlFor="fb-title">사이트에 보일 제목 *</Label>
              <Input id="fb-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="미리보기를 보며 한 줄로 적어 주세요" />
            </div>
            <div className="ka-row">
              <div className="ka-field">
                <Label htmlFor="fb-date">게시일</Label>
                <Input id="fb-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>
            <div className="ka-field">
              <Label htmlFor="fb-summary">한 줄 소개 (선택)</Label>
              <Textarea id="fb-summary" rows={2} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="비워 두면 기본 문구가 들어갑니다." />
            </div>
            {error && <p className="ka-error" role="alert">{error}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>취소</Button>
            <Button onClick={save} disabled={add.isPending} className="gap-2">
              {add.isPending && <Loader2 size={16} className="animate-spin" />}
              칼럼으로 올리기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
