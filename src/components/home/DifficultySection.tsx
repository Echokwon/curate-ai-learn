import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VideoCard } from "@/components/video/VideoCard";
import { Difficulty, getVideosByDifficulty, difficultyOrder, getDifficultyColor } from "@/data/dummyVideos";
import { cn } from "@/lib/utils";

const difficultyLabels: Record<Difficulty, string> = {
  입문: "AI가 처음이라면",
  기초: "기본기를 다지려면",
  실전: "업무에 바로 적용하려면",
  심화: "전문가가 되려면",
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
          {difficultyOrder.map((difficulty) => {
            const videos = getVideosByDifficulty(difficulty).slice(0, 3);
            const colorClass = getDifficultyColor(difficulty);

            return (
              <div key={difficulty}>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {videos.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
