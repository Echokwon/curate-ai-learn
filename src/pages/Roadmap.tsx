import { useState } from "react";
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
    <div className="mt-0">
      {/* Difficulty Header */}
      <div className="bg-muted/30 border border-border rounded-xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl bg-background flex items-center justify-center ${info.color}`}>
            {info.icon}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground mb-1">
              {difficulty} 단계
            </h2>
            <p className="text-muted-foreground">
              {info.description}
            </p>
            <p className="text-sm text-primary mt-2 font-medium">
              📚 총 {videos.length}개 영상
            </p>
          </div>
        </div>
      </div>

      {/* Video List with Order */}
      {isLoading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-4 items-start">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="flex-1 space-y-3">
                <Skeleton className="aspect-video max-w-2xl rounded-lg" />
                <Skeleton className="h-4 w-3/4 max-w-md" />
              </div>
            </div>
          ))}
        </div>
      ) : videos.length > 0 ? (
        <div className="space-y-6">
          {videos.map((video, index) => (
            <div key={video.id} className="flex gap-4 items-start">
              {/* Order Number */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                  difficulty === "입문" ? "bg-difficulty-beginner" :
                  difficulty === "기초" ? "bg-difficulty-basic" :
                  difficulty === "실전" ? "bg-difficulty-practical" :
                  "bg-difficulty-advanced"
                }`}>
                  {index + 1}
                </div>
                {index < videos.length - 1 && (
                  <div className="w-0.5 h-full min-h-[200px] bg-border mt-2" />
                )}
              </div>

              {/* Video Card */}
              <div className="flex-1 pb-6">
                <VideoCard video={video} className="max-w-2xl" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-8">
          이 난이도의 영상이 아직 없습니다.
        </p>
      )}

      {/* Next Step CTA */}
      {!isLast && (
        <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-xl text-center">
          <p className="text-muted-foreground mb-3">
            {difficulty} 단계를 완료하셨나요?
          </p>
          <button
            onClick={onNextTab}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            다음 단계로 이동
            <Rocket className="w-4 h-4" />
          </button>
        </div>
      )}

      {isLast && (
        <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-xl text-center">
          <Crown className="w-12 h-12 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-bold text-foreground mb-2">
            축하합니다! 🎉
          </h3>
          <p className="text-muted-foreground mb-4">
            모든 단계를 완료하면 AI 전문가로 거듭날 수 있습니다.
            <br />
            더 깊이 있는 학습을 원하시면 KAEC 교육 프로그램을 확인해보세요.
          </p>
        </div>
      )}
    </div>
  );
};

const Roadmap = () => {
  const [activeTab, setActiveTab] = useState<Video["difficulty"]>("입문");

  const handleNextTab = () => {
    const currentIndex = difficultyOrder.indexOf(activeTab);
    if (currentIndex < difficultyOrder.length - 1) {
      setActiveTab(difficultyOrder[currentIndex + 1]);
    }
  };

  return (
    <Layout>
      <div className="bg-gradient-to-b from-primary/5 to-background">
        {/* Hero Section */}
        <div className="container-custom py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Map className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                AI 학습 로드맵
              </h1>
              <p className="text-muted-foreground">
                단계별로 체계적으로 AI를 학습하세요
              </p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-2 mt-8 mb-8 overflow-x-auto pb-2">
            {difficultyOrder.map((diff, index) => (
              <div key={diff} className="flex items-center">
                <button
                  onClick={() => setActiveTab(diff)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === diff
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    activeTab === diff ? "bg-white/20" : "bg-background"
                  }`}>
                    {index + 1}
                  </span>
                  {diff}
                </button>
                {index < difficultyOrder.length - 1 && (
                  <div className="w-8 h-0.5 bg-border mx-1" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container-custom py-8 pb-16">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as Video["difficulty"])}>
          <TabsList className="hidden">
            {difficultyOrder.map((diff) => (
              <TabsTrigger key={diff} value={diff}>
                {diff}
              </TabsTrigger>
            ))}
          </TabsList>

          {difficultyOrder.map((difficulty, index) => (
            <TabsContent key={difficulty} value={difficulty}>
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
