import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useNews } from "@/hooks/useNews";
import { Skeleton } from "@/components/ui/skeleton";

export const NewsSummarySection = () => {
  const { data: news, isLoading } = useNews({});
  const latest = news?.slice(0, 3) ?? [];

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-kaec max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">
            오늘의 AI 소식 한 줄 요약
          </h2>
          <Link
            to="/news"
            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
          >
            전체 보기 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))}
          </div>
        ) : latest.length > 0 ? (
          <div className="space-y-3">
            {latest.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="block p-4 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm md:text-base truncate">
                      {item.title}
                    </p>
                    <p className="text-muted-foreground text-xs md:text-sm mt-1 line-clamp-1">
                      {item.summary}
                    </p>
                  </div>
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    KAEC 관점
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">
            아직 등록된 뉴스가 없습니다.
          </p>
        )}
      </div>
    </section>
  );
};
