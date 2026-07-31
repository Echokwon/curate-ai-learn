import { Link } from "react-router-dom";
import { useNews } from "@/hooks/useNews";
import { Badge } from "@/components/ui/badge";
import { PenLine } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export const CeoColumnSection = () => {
  const { data: newsItems = [], isLoading } = useNews({ tab: "ceo_column" });
  const top3 = newsItems.slice(0, 3);

  return (
    <section className="py-10 md:py-14 bg-background">
      <div className="container-kaec">
        <div className="flex items-end justify-between mb-6">
          <div className="flex items-center gap-2">
            <PenLine className="w-5 h-5 text-accent" />
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              CEO 칼럼
            </h2>
          </div>
          <Link
            to="/news"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors whitespace-nowrap"
          >
            전체 보기 →
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-14 rounded-lg" />
            ))}
          </div>
        ) : top3.length > 0 ? (
          <div className="space-y-3">
            {top3.map((news) => (
              <Link
                key={news.id}
                to={`/news/${news.id}`}
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover:border-accent/40 hover:shadow-sm transition-all group"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground line-clamp-1 group-hover:text-accent transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                    {news.summary}
                  </p>
                </div>
                <Badge variant="outline" className="text-[10px] px-2 py-0.5 border-accent text-accent whitespace-nowrap flex-shrink-0">
                  CEO 칼럼
                </Badge>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8 text-sm">
            CEO 칼럼이 곧 업데이트됩니다.
          </p>
        )}
      </div>
    </section>
  );
};
