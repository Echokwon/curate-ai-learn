import { getTodaysPicks } from "@/data/dummyVideos";
import { VideoCard } from "@/components/video/VideoCard";
import { Sparkles } from "lucide-react";

export const TodaysPicksSection = () => {
  const todaysPicks = getTodaysPicks();

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-kaec">
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-8">
          <Sparkles className="h-6 w-6 text-accent" />
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">오늘의 추천</h2>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {todaysPicks.slice(0, 6).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
};
