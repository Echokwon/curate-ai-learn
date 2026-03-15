import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { VideoCard } from "@/components/video/VideoCard";
import { useWeeklyPicks } from "@/hooks/useVideos";
import { Skeleton } from "@/components/ui/skeleton";

export const TopVideosSection = () => {
  const { data: videos, isLoading } = useWeeklyPicks();
  const top3 = videos?.slice(0, 3) ?? [];

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container-kaec">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">
            이번 주 가장 많이 본 영상
          </h2>
          <Link
            to="/categories"
            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
          >
            더 보기 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="aspect-video rounded-lg" />
            ))}
          </div>
        ) : top3.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-3">
            {top3.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">
            아직 등록된 영상이 없습니다.
          </p>
        )}
      </div>
    </section>
  );
};
