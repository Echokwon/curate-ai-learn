import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Trophy, Video, Newspaper } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface RankedItem {
  id: string;
  title: string;
  type: "video" | "news";
  views: number;
}

const useWeeklyRanking = () =>
  useQuery({
    queryKey: ["weekly-ranking"],
    queryFn: async (): Promise<RankedItem[]> => {
      const { data } = await supabase.rpc("get_weekly_popular_content" as any, { p_limit: 10 });
      const rows = data as any[];
      if (!rows || rows.length === 0) return [];

      const videoIds = rows.filter((d) => d.content_type === "video").map((d) => d.content_id);
      const newsIds = rows.filter((d) => d.content_type === "news").map((d) => d.content_id);

      const [videos, news] = await Promise.all([
        videoIds.length ? supabase.from("videos").select("id, title").in("id", videoIds) : { data: [] },
        newsIds.length ? supabase.from("news").select("id, title").in("id", newsIds) : { data: [] },
      ]);

      const titleMap = new Map<string, string>();
      (videos.data || []).forEach((v: any) => titleMap.set(v.id, v.title));
      (news.data || []).forEach((n: any) => titleMap.set(n.id, n.title));

      return rows
        .filter((d) => titleMap.has(d.content_id))
        .map((d) => ({
          id: d.content_id,
          title: titleMap.get(d.content_id)!,
          type: d.content_type as "video" | "news",
          views: Number(d.view_count),
        }));
    },
    staleTime: 5 * 60 * 1000,
  });

export const WeeklyRankingSection = () => {
  const { data: items = [], isLoading } = useWeeklyRanking();

  if (!isLoading && items.length === 0) return null;

  return (
    <section className="py-12">
      <div className="container-kaec">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-6">
          <Trophy className="h-6 w-6 text-amber-500" />
          이번 주 인기 콘텐츠
        </h2>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {items.map((item, idx) => {
              const path = item.type === "video" ? `/video/${item.id}` : `/news/${item.id}`;
              const Icon = item.type === "video" ? Video : Newspaper;
              return (
                <Link
                  key={item.id}
                  to={path}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      idx < 3
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <Icon className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                  <span className="flex-1 truncate text-foreground group-hover:text-primary transition-colors font-medium">
                    {item.title}
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {item.views}회
                  </Badge>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
