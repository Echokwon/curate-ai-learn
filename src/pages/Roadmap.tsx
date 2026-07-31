import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useVideosByDifficulty, difficultyOrder, Video } from "@/hooks/useVideos";
import { useSavedVideoIds } from "@/hooks/useSavedVideos";
import { useAuth } from "@/hooks/useAuth";
import { Map, Sparkles, BookOpen, Rocket, Crown, ChevronDown, Play, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { getDifficultyColor } from "@/hooks/useVideos";
import { cn } from "@/lib/utils";

const difficultyInfo: Record<Video["difficulty"], { icon: React.ReactNode; description: string; color: string; step: number }> = {
  "입문": {
    icon: <Sparkles className="w-5 h-5" />,
    description: "AI가 처음이라면 여기서 시작하세요. 기본 개념과 도구 소개로 AI 세계에 첫 발을 내딛습니다.",
    color: "text-difficulty-beginner",
    step: 1,
  },
  "기초": {
    icon: <BookOpen className="w-5 h-5" />,
    description: "기본기를 다지는 단계입니다. 프롬프트 작성법과 실용적인 활용법을 배웁니다.",
    color: "text-difficulty-basic",
    step: 2,
  },
  "실전": {
    icon: <Rocket className="w-5 h-5" />,
    description: "배운 것을 업무에 적용합니다. 마케팅, 자동화, 콘텐츠 제작 등 실무 활용법을 익힙니다.",
    color: "text-difficulty-practical",
    step: 3,
  },
  "심화": {
    icon: <Crown className="w-5 h-5" />,
    description: "전문가 수준으로 도약합니다. API 연동, 워크플로우 자동화, 서비스 구축까지 도전하세요.",
    color: "text-difficulty-advanced",
    step: 4,
  },
};

const tabLabels: Record<Video["difficulty"], string> = {
  "입문": "1단계 · 입문",
  "기초": "2단계 · 기초",
  "실전": "3단계 · 실전",
  "심화": "4단계 · 심화",
};

interface DifficultyTabContentProps {
  difficulty: Video["difficulty"];
  onNextTab: () => void;
  isLast: boolean;
}

const DifficultyTabContent = ({ difficulty, onNextTab, isLast }: DifficultyTabContentProps) => {
  const { data: videos = [], isLoading } = useVideosByDifficulty(difficulty);
  const { user } = useAuth();
  const { data: savedIds = [] } = useSavedVideoIds("favorite");
  const [showAll, setShowAll] = useState(false);
  const info = difficultyInfo[difficulty];

  const completedCount = user ? videos.filter(v => savedIds.includes(v.id)).length : 0;
  const estimatedMinutes = videos.length * 10;
  const displayedVideos = showAll ? videos : videos.slice(0, 5);

  return (
    <div>
      {/* Phase Intro Card */}
      <div className="bg-muted/30 border border-border rounded-xl p-5 md:p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl bg-background flex items-center justify-center ${info.color} flex-shrink-0`}>
            {info.icon}
          </div>
          <div className="flex-1">
            <h2 className="text-lg md:text-xl font-bold text-foreground mb-1">
              {tabLabels[difficulty]}
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              {info.description}
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Play className="w-3.5 h-3.5" /> 추천 영상 {videos.length}개
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 예상 {estimatedMinutes}분
              </span>
              {user && (
                <span className="flex items-center gap-1 text-primary font-medium">
                  진도 {completedCount}/{videos.length}
                </span>
              )}
            </div>
            {user && videos.length > 0 && (
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span>학습 진도</span>
                  <span className="font-medium text-primary">{Math.round((completedCount / videos.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all duration-500", getDifficultyColor(difficulty))}
                    style={{ width: `${(completedCount / videos.length) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Video List */}
      {isLoading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-lg" />
          ))}
        </div>
      ) : videos.length > 0 ? (
        <>
          <div className="space-y-2">
            {displayedVideos.map((video, index) => (
              <Link
                key={video.id}
                to={`/video/${video.id}`}
                className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all group"
              >
                {/* Order Number */}
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0",
                  getDifficultyColor(difficulty)
                )}>
                  {index + 1}
                </div>
                {/* Thumbnail */}
                <div className="relative w-24 md:w-32 aspect-video rounded-md overflow-hidden bg-muted flex-shrink-0">
                  <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute bottom-1 right-1 text-[10px] bg-foreground/80 text-background px-1 rounded">
                    {video.duration}
                  </div>
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{video.channelName}</p>
                  <div className="flex gap-1 mt-1.5">
                    {video.toolTags.slice(0, 2).map(tag => (
                      <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0 font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Show More */}
          {!showAll && videos.length > 5 && (
            <button
              onClick={() => setShowAll(true)}
              className="mt-4 w-full flex items-center justify-center gap-1.5 py-3 rounded-lg border border-border bg-muted/50 text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
            >
              나머지 {videos.length - 5}개 더 보기
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </>
      ) : (
        <p className="text-center text-muted-foreground py-8 text-sm">
          이 단계의 영상이 아직 없습니다.
        </p>
      )}

      {/* Next Step CTA */}
      {!isLast && videos.length > 0 && (
        <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {difficulty} 단계를 완료하셨나요?
          </p>
          <button
            onClick={onNextTab}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            다음 단계 보기
            <Rocket className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {isLast && videos.length > 0 && (
        <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Crown className="w-8 h-8 text-primary flex-shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-foreground">
                🎉 모든 단계를 완료하면 AI 전문가!
              </h3>
              <p className="text-xs text-muted-foreground">
                더 다양한 콘텐츠를 카테고리에서 탐색해보세요.
              </p>
            </div>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors whitespace-nowrap"
          >
            카테고리 보기 →
          </Link>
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
        <div className="container-custom py-8 md:py-12">
          <div className="flex items-center gap-3 mb-6">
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

          {/* Progress Steps */}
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
                  {tabLabels[diff]}
                </button>
                {index < difficultyOrder.length - 1 && (
                  <div className="w-4 h-0.5 bg-border mx-0.5" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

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
