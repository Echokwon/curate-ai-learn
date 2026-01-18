import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VideoCard } from "@/components/video/VideoCard";
import { useVideosByDifficulty, difficultyOrder, getDifficultyColor, Video } from "@/hooks/useVideos";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

const difficultyLabels: Record<Video["difficulty"], string> = {
  입문: "AI가 처음이라면",
  기초: "기본기를 다지려면",
  실전: "업무에 바로 적용하려면",
  심화: "전문가가 되려면",
};

interface DifficultyGroupProps {
  difficulty: Video["difficulty"];
}

const DifficultyGroup = ({ difficulty }: DifficultyGroupProps) => {
  const { data: videos = [], isLoading } = useVideosByDifficulty(difficulty);
  const colorClass = getDifficultyColor(difficulty);

  return (
    <div>
      {/* Difficulty Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "h-8 w-8 rounded-full flex items-center justify-center text-white text-sm font-bold",
              colorClass
            )}
          >
            {difficulty.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground">{difficulty}</h3>
            <p className="text-sm text-muted-foreground">{difficultyLabels[difficulty]}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" asChild className="text-primary">
          <Link to={`/roadmap?level=${difficulty}`}>
            전체보기
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Video Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-video w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : videos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {videos.slice(0, 3).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-4">
          이 난이도의 영상이 아직 없습니다.
        </p>
      )}
    </div>
  );
};

export const DifficultySection = () => {
  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container-kaec">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            난이도별 대표 콘텐츠
          </h2>
          <p className="text-muted-foreground">
            단계별로 체계적으로 학습하세요
          </p>
        </div>

        {/* Difficulty Groups */}
        <div className="space-y-12">
          {difficultyOrder.map((difficulty) => (
            <DifficultyGroup key={difficulty} difficulty={difficulty} />
          ))}
        </div>
      </div>
    </section>
  );
};
