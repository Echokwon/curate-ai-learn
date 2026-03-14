import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VideoCard } from "@/components/video/VideoCard";
import { useVideosByDifficulty, difficultyOrder, Video } from "@/hooks/useVideos";
import { Map, Sparkles, BookOpen, Rocket, Crown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const difficultyInfo: Record<Video["difficulty"], { icon: React.ReactNode; description: string; color: string }> = {
  "입문": {
    icon: <Sparkles className="w-5 h-5" />,
    description: "AI가 처음이라면 여기서 시작하세요. 기본 개념과 도구 소개로 AI 세계에 첫 발을 내딛습니다.",
    color: "text-difficulty-beginner",
  },
  "기초": {
    icon: <BookOpen className="w-5 h-5" />,
    description: "기본기를 다지는 단계입니다. 프롬프트 작성법과 실용적인 활용법을 배웁니다.",
    color: "text-difficulty-basic",
  },
  "실전": {
    icon: <Rocket className="w-5 h-5" />,
    description: "배운 것을 업무에 적용합니다. 마케팅, 자동화, 콘텐츠 제작 등 실무 활용법을 익힙니다.",
    color: "text-difficulty-practical",
  },
  "심화": {
    icon: <Crown className="w-5 h-5" />,
    description: "전문가 수준으로 도약합니다. API 연동, 워크플로우 자동화, 서비스 구축까지 도전하세요.",
    color: "text-difficulty-advanced",
  },
};

interface DifficultyTabContentProps {
  difficulty: Video["difficulty"];
  onNextTab: () => void;
  isLast: boolean;
}

const DifficultyTabContent = ({ difficulty, onNextTab, isLast }: DifficultyTabContentProps) => {
  const { data: videos = [], isLoading } = useVideosByDifficulty(difficulty);
  const info = difficultyInfo[difficulty];

  return (
    <div>
      {/* Difficulty Header - Compact */}
      <div className="bg-muted/30 border border-border rounded-lg p-4 mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg bg-background flex items-center justify-center ${info.color}`}>
            {info.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">
                {difficulty} 단계
              </h2>
              <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                {videos.length}개 영상
              </span>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {info.description}
            </p>
          </div>
        </div>
      </div>

      {/* Video Grid - Compact */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="aspect-video rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : videos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {videos.map((video, index) => (
            <div key={video.id} className="relative">
              {/* Order Badge */}
              <div className={`absolute -top-2 -left-2 z-10 w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold shadow-md ${
                difficulty === "입문" ? "bg-difficulty-beginner" :
                difficulty === "기초" ? "bg-difficulty-basic" :
                difficulty === "실전" ? "bg-difficulty-practical" :
                "bg-difficulty-advanced"
              }`}>
                {index + 1}
              </div>
              <VideoCard video={video} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-6 text-sm">
          이 난이도의 영상이 아직 없습니다.
        </p>
      )}

      {/* Next Step CTA - Compact */}
      {!isLast && videos.length > 0 && (
        <div className="mt-4 p-4 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {difficulty} 단계를 완료하셨나요?
          </p>
          <button
            onClick={onNextTab}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            다음 단계
            <Rocket className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {isLast && videos.length > 0 && (
        <div className="mt-4 p-4 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-lg flex items-center gap-3">
          <Crown className="w-8 h-8 text-primary flex-shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-foreground">
              축하합니다! 🎉 모든 단계를 완료하면 AI 전문가로 거듭날 수 있습니다.
            </h3>
            <p className="text-xs text-muted-foreground">
              더 깊이 있는 학습을 원하시면 KAEC 교육 프로그램을 확인해보세요.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const Roadmap = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<Video["difficulty"]>("입문");

  useEffect(() => {
    const level = searchParams.get("level") as Video["difficulty"] | null;
    if (level && difficultyOrder.includes(level)) {
      setActiveTab(level);
    }
  }, [searchParams]);

  const handleNextTab = () => {
    const currentIndex = difficultyOrder.indexOf(activeTab);
    if (currentIndex < difficultyOrder.length - 1) {
      setActiveTab(difficultyOrder[currentIndex + 1]);
    }
  };

  return (
    <Layout>
      <div className="bg-gradient-to-b from-primary/5 to-background">
        {/* Hero Section - Compact */}
        <div className="container-custom py-8 md:py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Map className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground">
                AI 학습 로드맵
              </h1>
              <p className="text-sm text-muted-foreground">
                단계별로 체계적으로 AI를 학습하세요
              </p>
            </div>
          </div>

          {/* Progress Indicator - Compact */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
            {difficultyOrder.map((diff, index) => (
              <div key={diff} className="flex items-center">
                <button
                  onClick={() => setActiveTab(diff)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                    activeTab === diff
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                    activeTab === diff ? "bg-white/20" : "bg-background"
                  }`}>
                    {index + 1}
                  </span>
                  {diff}
                </button>
                {index < difficultyOrder.length - 1 && (
                  <div className="w-4 h-0.5 bg-border mx-0.5" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Section - Compact */}
      <div className="container-custom py-6 md:py-8 pb-12 md:pb-16">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as Video["difficulty"])}>
          <TabsList className="hidden">
            {difficultyOrder.map((diff) => (
              <TabsTrigger key={diff} value={diff}>
                {diff}
              </TabsTrigger>
            ))}
          </TabsList>

          {difficultyOrder.map((difficulty, index) => (
            <TabsContent key={difficulty} value={difficulty} className="mt-0">
              <DifficultyTabContent 
                difficulty={difficulty}
                onNextTab={handleNextTab}
                isLast={index === difficultyOrder.length - 1}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Layout>
  );
};

export default Roadmap;
