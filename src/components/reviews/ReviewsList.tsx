import { useState } from "react";
import { Star, Flag, Loader2, MessageSquare } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useApprovedReviews, type CourseReview } from "@/hooks/useReviews";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { getSessionId } from "@/hooks/useAnalytics";

const reviewSchema = z.object({
  author_name: z.string().trim().min(1, "이름을 입력해주세요").max(40),
  content: z.string().trim().min(10, "10자 이상 작성해주세요").max(1000),
  rating: z.number().int().min(1).max(5),
});

interface Props {
  branch: "yongin" | "ulsan";
  courseSlug?: string;
  courseLabel?: string;
  /** Hide the "all branch" reviews and only show course-specific. Default true when courseSlug given */
  filterByCourse?: boolean;
  compact?: boolean;
  title?: string;
  description?: string;
}

export const ReviewsList = ({
  branch,
  courseSlug,
  courseLabel,
  filterByCourse = !!courseSlug,
  compact = false,
  title = "수강 후기",
  description,
}: Props) => {
  const { data: reviews = [], isLoading } = useApprovedReviews(
    branch,
    filterByCourse ? courseSlug : undefined,
  );
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [reportTarget, setReportTarget] = useState<CourseReview | null>(null);
  const [reportReason, setReportReason] = useState("");
  const [reporting, setReporting] = useState(false);

  const avg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : "0.0";

  const submit = async () => {
    const parsed = reviewSchema.safeParse({ author_name: name, content, rating });
    if (!parsed.success) {
      toast({
        title: "입력 오류",
        description: parsed.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("course_reviews").insert({
      branch,
      course_slug: courseSlug ?? null,
      author_name: parsed.data.author_name,
      content: parsed.data.content,
      rating: parsed.data.rating,
      is_approved: false,
      session_id: getSessionId(),
    });
    setSubmitting(false);
    if (error) {
      const msg = error.message.includes("Too many reviews")
        ? "24시간 내 최대 3개까지만 작성할 수 있어요."
        : error.message;
      toast({ title: "등록 실패", description: msg, variant: "destructive" });
      return;
    }
    toast({
      title: "후기 등록 완료",
      description: "관리자 검토 후 공개됩니다. 감사합니다!",
    });
    setName("");
    setContent("");
    setRating(5);
    setOpen(false);
    queryClient.invalidateQueries({ queryKey: ["course_reviews"] });
  };

  const submitReport = async () => {
    if (!reportTarget) return;
    if (reportReason.trim().length < 1) {
      toast({ title: "신고 사유를 입력해주세요", variant: "destructive" });
      return;
    }
    setReporting(true);
    const { error } = await supabase.from("review_reports").insert({
      review_id: reportTarget.id,
      reporter_session: getSessionId(),
      reason: reportReason.trim().slice(0, 300),
    });
    setReporting(false);
    if (error) {
      const dup = error.message.toLowerCase().includes("duplicate");
      toast({
        title: "신고 실패",
        description: dup ? "이미 신고하신 후기입니다." : error.message,
        variant: "destructive",
      });
      return;
    }
    toast({ title: "신고 접수", description: "관리자가 검토 후 조치하겠습니다." });
    setReportTarget(null);
    setReportReason("");
  };

  return (
    <>
      <div className="flex items-center justify-center gap-2 mb-3">
        <MessageSquare className="w-5 h-5 text-primary" />
        <span className="text-sm font-bold text-primary tracking-wider uppercase">
          Reviews
        </span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-2">
        {title}
      </h2>
      <p className="text-muted-foreground text-center mb-6">
        {description ??
          (courseLabel
            ? `${courseLabel} 수강생들이 직접 남긴 후기입니다`
            : "수강생들이 직접 남긴 솔직한 후기")}
      </p>

      <div className="flex flex-col items-center mb-10">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className={`w-6 h-6 ${
                i <= Math.round(Number(avg))
                  ? "fill-primary text-primary"
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          <span className="text-foreground font-bold text-lg">{avg}</span> / 5.0 ·{" "}
          {reviews.length}개의 후기
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : reviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {reviews.slice(0, compact ? 3 : 6).map((r) => (
            <div
              key={r.id}
              className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-center justify-between gap-1 mb-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i <= r.rating
                          ? "fill-primary text-primary"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
                {r.course_slug && !filterByCourse && (
                  <Badge variant="outline" className="text-[10px]">
                    {r.course_slug}
                  </Badge>
                )}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-4 line-clamp-5 whitespace-pre-line flex-1">
                {r.content}
              </p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">{r.author_name}</span>
                <div className="flex items-center gap-2">
                  <span>{new Date(r.created_at).toLocaleDateString("ko-KR")}</span>
                  <button
                    onClick={() => setReportTarget(r)}
                    className="text-muted-foreground/60 hover:text-destructive transition-colors"
                    title="신고"
                    aria-label="후기 신고하기"
                  >
                    <Flag className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 mb-6">
          <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">
            {courseLabel
              ? `${courseLabel}의 첫 번째 후기를 남겨주세요!`
              : "첫 번째 후기를 남겨주세요!"}
          </p>
        </div>
      )}

      {/* Write review */}
      <div className="max-w-2xl mx-auto">
        {!open ? (
          <div className="text-center">
            <Button
              size="lg"
              onClick={() => setOpen(true)}
              className="bg-primary text-white hover:bg-primary/90 font-bold"
            >
              후기 작성하기
            </Button>
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 className="text-lg font-bold text-foreground mb-4">
              후기 작성{courseLabel ? ` · ${courseLabel}` : ""}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  별점
                </label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      type="button"
                      key={i}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(0)}
                      onClick={() => setRating(i)}
                      className="transition-transform hover:scale-110"
                      aria-label={`${i}점`}
                    >
                      <Star
                        className={`w-7 h-7 ${
                          i <= (hover || rating)
                            ? "fill-primary text-primary"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  이름 / 닉네임
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  maxLength={40}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  후기 내용
                </label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="강의를 들으며 좋았던 점, 도움이 된 점을 자유롭게 적어주세요. (최소 10자)"
                  rows={5}
                  maxLength={1000}
                />
                <p className="text-xs text-muted-foreground mt-1 text-right">
                  {content.length}/1000
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                ※ 작성하신 후기는 관리자 검토 후 공개됩니다. 24시간 내 최대 3개까지 작성할 수 있어요.
              </p>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
                  취소
                </Button>
                <Button
                  onClick={submit}
                  disabled={submitting}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      등록 중...
                    </>
                  ) : (
                    "후기 등록"
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Report dialog */}
      <Dialog open={!!reportTarget} onOpenChange={(o) => !o && setReportTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>후기 신고하기</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            부적절하거나 허위라고 생각하시는 사유를 알려주세요. 관리자가 검토 후 조치합니다.
          </p>
          <Textarea
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            placeholder="신고 사유 (예: 욕설, 광고, 허위 후기 등)"
            rows={4}
            maxLength={300}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setReportTarget(null)} disabled={reporting}>
              취소
            </Button>
            <Button onClick={submitReport} disabled={reporting} variant="destructive">
              {reporting ? <Loader2 className="w-4 h-4 animate-spin" /> : "신고 접수"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
