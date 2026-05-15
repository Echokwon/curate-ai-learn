import { Star, Check, Trash2, Loader2, MessageSquare, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllReviews, useReviewReports } from "@/hooks/useReviews";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useState, useMemo } from "react";

export const ReviewsManager = () => {
  const { data: reviews = [], isLoading } = useAllReviews();
  const { data: reports = [] } = useReviewReports();
  const reportsByReview = useMemo(() => {
    const map = new Map<string, number>();
    reports.forEach((r) => map.set(r.review_id, (map.get(r.review_id) ?? 0) + 1));
    return map;
  }, [reports]);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["course_reviews"] });

  const toggleApproval = async (id: string, current: boolean) => {
    setBusyId(id);
    const { error } = await supabase
      .from("course_reviews")
      .update({ is_approved: !current })
      .eq("id", id);
    setBusyId(null);
    if (error) {
      toast({ title: "변경 실패", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: !current ? "공개로 전환" : "비공개로 전환" });
    refresh();
  };

  const remove = async (id: string) => {
    if (!confirm("이 후기를 삭제할까요?")) return;
    setBusyId(id);
    const { error } = await supabase.from("course_reviews").delete().eq("id", id);
    setBusyId(null);
    if (error) {
      toast({ title: "삭제 실패", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "삭제 완료" });
    refresh();
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
    );
  }

  const pending = reviews.filter((r) => !r.is_approved);
  const approved = reviews.filter((r) => r.is_approved);

  const Card = ({ r }: { r: typeof reviews[number] }) => (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4 mb-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-foreground">{r.author_name}</span>
            <Badge variant="outline" className="text-[10px]">
              {r.branch === "yongin" ? "용인점" : "울산점"}
            </Badge>
            {r.course_slug && (
              <Badge variant="outline" className="text-[10px]">{r.course_slug}</Badge>
            )}
            {(reportsByReview.get(r.id) ?? 0) > 0 && (
              <Badge variant="destructive" className="text-[10px] gap-1">
                <Flag className="w-3 h-3" />
                신고 {reportsByReview.get(r.id)}
              </Badge>
            )}
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i <= r.rating ? "fill-primary text-primary" : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {new Date(r.created_at).toLocaleString("ko-KR")}
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button
            size="sm"
            variant={r.is_approved ? "outline" : "default"}
            onClick={() => toggleApproval(r.id, r.is_approved)}
            disabled={busyId === r.id}
          >
            {busyId === r.id ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : r.is_approved ? (
              "비공개"
            ) : (
              <>
                <Check className="w-4 h-4 mr-1" />
                승인
              </>
            )}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => remove(r.id)}
            disabled={busyId === r.id}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <p className="text-sm text-foreground whitespace-pre-line">{r.content}</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <MessageSquare className="w-4 h-4 text-primary" />
          <h3 className="font-bold text-foreground">승인 대기</h3>
          <Badge variant="secondary">{pending.length}</Badge>
        </div>
        {pending.length === 0 ? (
          <p className="text-sm text-muted-foreground">대기 중인 후기가 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {pending.map((r) => (
              <Card key={r.id} r={r} />
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Check className="w-4 h-4 text-primary" />
          <h3 className="font-bold text-foreground">공개 중</h3>
          <Badge variant="secondary">{approved.length}</Badge>
        </div>
        {approved.length === 0 ? (
          <p className="text-sm text-muted-foreground">공개된 후기가 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {approved.map((r) => (
              <Card key={r.id} r={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
