import { useState } from "react";
import { Star, MessageSquare, Loader2 } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useApprovedReviews } from "@/hooks/useReviews";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const reviewSchema = z.object({
  author_name: z.string().trim().min(1, "이름을 입력해주세요").max(40),
  content: z.string().trim().min(10, "10자 이상 작성해주세요").max(1000),
  rating: z.number().int().min(1).max(5),
});

interface Props {
  branch: "yongin" | "ulsan";
  branchLabel: string;
}

export const ReviewsSection = ({ branch, branchLabel }: Props) => {
  const { data: reviews = [], isLoading } = useApprovedReviews(branch);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);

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
      author_name: parsed.data.author_name,
      content: parsed.data.content,
      rating: parsed.data.rating,
      is_approved: false,
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "등록 실패", description: error.message, variant: "destructive" });
      return;
    }
    toast({
      title: "후기 등록 완료",
      description: "관리자 검토 후 공개됩니다. 소중한 후기 감사합니다!",
    });
    setName("");
    setContent("");
    setRating(5);
    setOpen(false);
    queryClient.invalidateQueries({ queryKey: ["course_reviews"] });
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-secondary/30">
      <div className="container-kaec">
        <div className="flex items-center justify-center gap-2 mb-3">
          <MessageSquare className="w-5 h-5 text-primary" />
          <span className="text-sm font-bold text-primary tracking-wider uppercase">
            Student Reviews
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-2">
          수강 후기
        </h2>
        <p className="text-muted-foreground text-center mb-6">
          {branchLabel} 수강생들이 직접 남긴 후기입니다
        </p>

        {/* Average */}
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

        {/* Reviews list */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-40 rounded-xl" />
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {reviews.slice(0, 6).map((r) => (
              <div
                key={r.id}
                className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-1 mb-3">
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
                <p className="text-sm text-foreground leading-relaxed mb-4 line-clamp-5 whitespace-pre-line">
                  {r.content}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">{r.author_name}</span>
                  <span>{new Date(r.created_at).toLocaleDateString("ko-KR")}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 mb-6">
            <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">
              첫 번째 후기를 남겨주세요!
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
              <h3 className="text-lg font-bold text-foreground mb-4">후기 작성</h3>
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
                  ※ 작성하신 후기는 관리자 검토 후 공개됩니다.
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
      </div>
    </section>
  );
};
