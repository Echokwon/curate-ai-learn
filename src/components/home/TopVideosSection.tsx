import { Link } from "react-router-dom";
import { VideoCard } from "@/components/video/VideoCard";
import { useWeeklyPicks } from "@/hooks/useVideos";
import { Skeleton } from "@/components/ui/skeleton";

export const TopVideosSection = () => {
  const { data: videos = [], isLoading } = useWeeklyPicks();
  const top3 = videos.slice(0, 3);

  return (
    <section className="py-10 md:py-14">
      <div className="container-kaec">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">
            이번 주 가장 많이 본 영상
          </h2>
          <Link
            to="/categories"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors whitespace-nowrap"
          >
            더 보기 →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-video rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : top3.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {top3.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8 text-sm">
            이번 주 인기 영상이 아직 없습니다.
          </p>
        )}
      </div>
    </section>
  );
};
