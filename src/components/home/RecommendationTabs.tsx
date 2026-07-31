import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Bot, Loader2 } from "lucide-react";
import { VideoCard } from "@/components/video/VideoCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useKaecPickVideos, useAiRecommendedVideos, useAutoFetchAiRecommendations } from "@/hooks/useAiRecommendations";

export const RecommendationTabs = () => {
  const [activeTab, setActiveTab] = useState("kaec");
  
  const { data: kaecVideos = [], isLoading: kaecLoading } = useKaecPickVideos(6);
  const { data: aiVideos = [], isLoading: aiLoading } = useAiRecommendedVideos(6);
  const { count: aiCount, shouldFetch, isLoading: isFetching, fetch: fetchAiVideos } = useAutoFetchAiRecommendations(30);

  // Auto-fetch AI recommendations if needed
  useEffect(() => {
    if (shouldFetch && activeTab === "ai") {
      fetchAiVideos({
        difficulty: "입문",
        purposeTags: ["업무", "학습"],
        toolTags: ["ChatGPT", "AI"],
      });
    }
  }, [shouldFetch, activeTab, fetchAiVideos]);

  const renderVideoGrid = (videos: typeof kaecVideos, isLoading: boolean) => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-video w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      );
    }

    if (videos.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            아직 추천 영상이 없습니다.
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    );
  };

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-kaec">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex items-center justify-between mb-8">
            <TabsList className="grid grid-cols-2 w-auto">
              <TabsTrigger value="kaec" className="flex items-center gap-2 px-4">
                <Sparkles className="h-4 w-4" />
                <span>울산AI PICK</span>
              </TabsTrigger>
              <TabsTrigger value="ai" className="flex items-center gap-2 px-4">
                <Bot className="h-4 w-4" />
                <span>AI 추천</span>
                {isFetching && <Loader2 className="h-3 w-3 animate-spin" />}
              </TabsTrigger>
            </TabsList>

            <Link to="/ai-recommendations">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                더보기 →
              </Button>
            </Link>
          </div>

          <TabsContent value="kaec" className="mt-0">
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                울산AI 에디터가 엄선한 AI 학습 영상입니다.
              </p>
            </div>
            {renderVideoGrid(kaecVideos, kaecLoading)}
          </TabsContent>

          <TabsContent value="ai" className="mt-0">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                AI가 자동으로 추천한 영상입니다. ({aiCount}개 보유)
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchAiVideos({
                  difficulty: "입문",
                  purposeTags: ["업무", "학습"],
                  toolTags: ["ChatGPT", "AI"],
                })}
                disabled={isFetching}
              >
                {isFetching ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    수집 중...
                  </>
                ) : (
                  "새 영상 수집"
                )}
              </Button>
            </div>
            {renderVideoGrid(aiVideos, aiLoading || isFetching)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
