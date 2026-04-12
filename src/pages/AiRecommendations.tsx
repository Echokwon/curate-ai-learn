import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { VideoCard } from "@/components/video/VideoCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Loader2, Filter, Search } from "lucide-react";
import { useAiRecommendedVideos, useFetchAiRecommendations, useAiVideoCount } from "@/hooks/useAiRecommendations";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const difficulties = ["입문", "기초", "실전", "심화"] as const;
const purposes = ["업무", "학습", "돈", "취미", "부모/아이"] as const;
const tools = ["ChatGPT", "Claude", "Gemini", "Midjourney", "Runway", "Notion AI", "Cursor"] as const;

// 일반 사용자용 툴 필터
const userTools = ["전체", "ChatGPT", "Claude", "Gemini", "Midjourney", "Runway", "Notion AI"] as const;

const difficultyColors: Record<string, string> = {
  입문: "bg-green-500",
  기초: "bg-blue-500",
  실전: "bg-orange-500",
  심화: "bg-red-500",
};

const AiRecommendations = () => {
  // Admin filter state
  const [difficulty, setDifficulty] = useState<string>("입문");
  const [purpose, setPurpose] = useState<string>("업무");
  const [tool, setTool] = useState<string>("ChatGPT");

  // User filter state
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("전체");
  const [selectedTool, setSelectedTool] = useState<string>("전체");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const { isAdmin } = useAuth();

  const { data: videos = [], isLoading } = useAiRecommendedVideos(200);
  const { data: count = 0 } = useAiVideoCount();
  const fetchMutation = useFetchAiRecommendations();

  const handleFetch = () => {
    fetchMutation.mutate({
      difficulty,
      purposeTags: [purpose],
      toolTags: [tool],
    });
  };

  // 일반 사용자용 필터링 로직
  const filteredVideos = useMemo(() => {
    if (isAdmin) return videos;

    return videos.filter((video) => {
      const matchesDifficulty =
        selectedDifficulty === "전체" || video.difficulty === selectedDifficulty;

      const matchesTool =
        selectedTool === "전체" ||
        (video.toolTags && video.toolTags.some((tag: string) =>
          tag.toLowerCase().includes(selectedTool.toLowerCase())
        ));

      const matchesSearch =
        searchQuery.trim() === "" ||
        video.title.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesDifficulty && matchesTool && matchesSearch;
    });
  }, [videos, isAdmin, selectedDifficulty, selectedTool, searchQuery]);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="gradient-navy py-12">
          <div className="container-kaec">
            <div className="flex items-center gap-3 mb-4">
              <Bot className="h-8 w-8 text-accent" />
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                AI 추천 영상
              </h1>
            </div>
            <p className="text-white/80 max-w-2xl">
              AI가 유튜브에서 자동으로 찾아낸 AI 학습 영상입니다.<br />
              관심 분야를 선택하고 새 영상을 수집해보세요.
            </p>
            <p className="text-white/80 max-w-2xl mt-4">
              한국AI에듀센터는 AI를 단순한 도구 사용법이 아닌,<br />
              실제 성과로 이어지는 실천 역량으로 다룹니다.
            </p>
          </div>
        </div>

        {/* Filter Section */}
        <div className="border-b bg-muted/30">
          <div className="container-kaec py-4">
            {isAdmin ? (
              /* 관리자 필터 */
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">필터:</span>
                </div>

                <Select value={difficulty} onValueChange={setDifficulty}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="난이도" />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={purpose} onValueChange={setPurpose}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="목적" />
                  </SelectTrigger>
                  <SelectContent>
                    {purposes.map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={tool} onValueChange={setTool}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="도구" />
                  </SelectTrigger>
                  <SelectContent>
                    {tools.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button onClick={handleFetch} disabled={fetchMutation.isPending}>
                  {fetchMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      수집 중...
                    </>
                  ) : (
                    "새 영상 수집"
                  )}
                </Button>

                <span className="text-sm text-muted-foreground ml-auto">
                  총 {count}개 보유
                </span>
              </div>
            ) : (
              /* 일반 사용자 필터 */
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  {/* 난이도 버튼 */}
                  {["전체", ...difficulties].map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDifficulty(d)}
                      className={cn(
                        "px-4 py-1.5 rounded-full text-sm font-medium transition-all border",
                        selectedDifficulty === d
                          ? d === "전체"
                            ? "bg-primary text-primary-foreground border-primary"
                            : `${difficultyColors[d]} text-white border-transparent`
                          : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                      )}
                    >
                      {d}
                    </button>
                  ))}

                  <div className="w-px h-5 bg-border mx-1" />

                  {/* 툴 필터 */}
                  {userTools.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTool(t)}
                      className={cn(
                        "px-4 py-1.5 rounded-full text-sm font-medium transition-all border",
                        selectedTool === t
                          ? "bg-accent text-primary border-transparent"
                          : "bg-background text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
                      )}
                    >
                      {t}
                    </button>
                  ))}

                  {/* 검색창 */}
                  <div className="relative ml-auto w-full sm:w-52">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="제목 검색..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 h-9 text-sm"
                    />
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  총 {filteredVideos.length}개 영상
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Video Grid */}
        <div className="container-kaec py-8">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-video w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Bot className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium mb-2">아직 AI 추천 영상이 없습니다</h3>
              {isAdmin && (
                <>
                  <p className="text-muted-foreground mb-6">
                    위의 필터를 선택하고 "새 영상 수집" 버튼을 클릭해보세요.
                  </p>
                  <Button onClick={handleFetch} disabled={fetchMutation.isPending}>
                    {fetchMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        수집 중...
                      </>
                    ) : (
                      "영상 수집 시작"
                    )}
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AiRecommendations;
