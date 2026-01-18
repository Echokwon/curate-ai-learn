import { useTodaysPicks } from "@/hooks/useVideos";
import { VideoCard } from "@/components/video/VideoCard";
import { Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export const TodaysPicksSection = () => {
  const { data: todaysPicks = [], isLoading } = useTodaysPicks();

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-kaec">
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-8">
          <Sparkles className="h-6 w-6 text-accent" />
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">오늘의 추천</h2>
        </div>

        {/* Video Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-video w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : todaysPicks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {todaysPicks.slice(0, 6).map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">
            추천 영상이 아직 없습니다.
          </p>
        )}
      </div>
    </section>
  );
};
