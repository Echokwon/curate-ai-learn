import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { VideoCard } from "@/components/video/VideoCard";
import { useVideos, getDifficultyColor, Video } from "@/hooks/useVideos";
import {
  TagFilter,
  purposeTags,
  jobTags,
  toolTags,
} from "@/components/category/TagFilter";
import { Filter, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type PurposeTag = "업무" | "돈벌기" | "학습" | "취미";
type JobTag = "직장인" | "자영업" | "교육자" | "학생" | "프리랜서";
type ToolTag = "ChatGPT" | "자동화" | "영상AI" | "이미지AI" | "업무툴" | "노션" | "엑셀" | "프롬프트";

const difficulties: Video["difficulty"][] = ["입문", "기초", "실전", "심화"];

const Categories = () => {
  const { data: allVideos = [], isLoading } = useVideos();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPurpose, setSelectedPurpose] = useState<PurposeTag[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobTag[]>([]);
  const [selectedTool, setSelectedTool] = useState<ToolTag[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Video["difficulty"][]>([]);
  const [showFilters, setShowFilters] = useState(true);

  const toggleTag = <T extends string>(
    tag: T,
    selected: T[],
    setSelected: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    if (selected.includes(tag)) {
      setSelected(selected.filter((t) => t !== tag));
    } else {
      setSelected([...selected, tag]);
    }
  };

  const clearAllFilters = () => {
    setSelectedPurpose([]);
    setSelectedJob([]);
    setSelectedTool([]);
    setSelectedDifficulty([]);
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedPurpose.length > 0 ||
    selectedJob.length > 0 ||
    selectedTool.length > 0 ||
    selectedDifficulty.length > 0 ||
    searchQuery.length > 0;

  const filteredVideos = useMemo(() => {
    return allVideos.filter((video) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          video.title.toLowerCase().includes(query) ||
          video.summary.toLowerCase().includes(query) ||
          video.channelName.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Difficulty filter
      if (
        selectedDifficulty.length > 0 &&
        !selectedDifficulty.includes(video.difficulty)
      ) {
        return false;
      }

      // Purpose filter
      if (
        selectedPurpose.length > 0 &&
        !selectedPurpose.some((tag) => video.purposeTags.includes(tag))
      ) {
        return false;
      }

      // Job filter
      if (
        selectedJob.length > 0 &&
        !selectedJob.some((tag) => video.jobTags.includes(tag))
      ) {
        return false;
      }

      // Tool filter
      if (
        selectedTool.length > 0 &&
        !selectedTool.some((tag) => video.toolTags.includes(tag))
      ) {
        return false;
      }

      return true;
    });
  }, [allVideos, searchQuery, selectedDifficulty, selectedPurpose, selectedJob, selectedTool]);

  const activeFilterCount =
    selectedPurpose.length +
    selectedJob.length +
    selectedTool.length +
    selectedDifficulty.length;

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/20 py-12 md:py-16">
          <div className="container-main">
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                카테고리 탐색
              </h1>
              <p className="text-muted-foreground text-lg">
                목적, 직업, 도구별로 나에게 맞는 AI 영상을 찾아보세요
              </p>
            </div>
          </div>
        </section>

        <div className="container-main py-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="영상 제목, 키워드로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-base rounded-xl border-border bg-card"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside
              className={cn(
                "lg:w-72 shrink-0 space-y-6",
                showFilters ? "block" : "hidden lg:block"
              )}
            >
              <div className="bg-card rounded-xl border border-border p-5 space-y-6">
                {/* Filter Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-foreground">필터</span>
                    {activeFilterCount > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {activeFilterCount}
                      </Badge>
                    )}
                  </div>
                  {hasActiveFilters && (
                    <button
                      onClick={clearAllFilters}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      초기화
                    </button>
                  )}
                </div>

                {/* Difficulty Filter */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-foreground">난이도</h3>
                  <div className="flex flex-wrap gap-2">
                    {difficulties.map((diff) => {
                      const isSelected = selectedDifficulty.includes(diff);
                      return (
                        <button
                          key={diff}
                          onClick={() =>
                            toggleTag(diff, selectedDifficulty, setSelectedDifficulty)
                          }
                          className={cn(
                            "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                            "border border-border hover:border-primary/50",
                            isSelected
                              ? `${getDifficultyColor(diff)} text-white border-transparent`
                              : "bg-background text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {diff}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-border" />

                {/* Purpose Filter */}
                <TagFilter
                  title="목적"
                  tags={purposeTags}
                  selectedTags={selectedPurpose}
                  onToggle={(tag) =>
                    toggleTag(tag, selectedPurpose, setSelectedPurpose)
                  }
                  colorClass="bg-primary"
                />

                <div className="border-t border-border" />

                {/* Job Filter */}
                <TagFilter
                  title="직업"
                  tags={jobTags}
                  selectedTags={selectedJob}
                  onToggle={(tag) => toggleTag(tag, selectedJob, setSelectedJob)}
                  colorClass="bg-accent"
                />

                <div className="border-t border-border" />

                {/* Tool Filter */}
                <TagFilter
                  title="도구"
                  tags={toolTags}
                  selectedTags={selectedTool}
                  onToggle={(tag) => toggleTag(tag, selectedTool, setSelectedTool)}
                  colorClass="bg-secondary text-secondary-foreground"
                />
              </div>
            </aside>

            {/* Mobile Filter Toggle */}
            <div className="lg:hidden">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full mb-4"
              >
                <Filter className="w-4 h-4 mr-2" />
                필터 {showFilters ? "숨기기" : "보기"}
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Video Grid */}
            <main className="flex-1">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {filteredVideos.length}
                  </span>
                  개의 영상
                </p>
              </div>

              {/* Active Filters Display */}
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedDifficulty.map((diff) => (
                    <Badge
                      key={diff}
                      variant="secondary"
                      className="pl-3 pr-1 py-1 gap-1"
                    >
                      {diff}
                      <button
                        onClick={() =>
                          toggleTag(diff, selectedDifficulty, setSelectedDifficulty)
                        }
                        className="ml-1 hover:bg-muted rounded p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                  {selectedPurpose.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="pl-3 pr-1 py-1 gap-1"
                    >
                      {tag}
                      <button
                        onClick={() =>
                          toggleTag(tag, selectedPurpose, setSelectedPurpose)
                        }
                        className="ml-1 hover:bg-muted rounded p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                  {selectedJob.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="pl-3 pr-1 py-1 gap-1"
                    >
                      {tag}
                      <button
                        onClick={() => toggleTag(tag, selectedJob, setSelectedJob)}
                        className="ml-1 hover:bg-muted rounded p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                  {selectedTool.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="pl-3 pr-1 py-1 gap-1"
                    >
                      {tag}
                      <button
                        onClick={() => toggleTag(tag, selectedTool, setSelectedTool)}
                        className="ml-1 hover:bg-muted rounded p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}

              {/* Video Grid */}
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="space-y-3">
                      <Skeleton className="aspect-video w-full rounded-lg" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  ))}
                </div>
              ) : filteredVideos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredVideos.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    검색 결과가 없습니다
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    필터를 조정하거나 다른 키워드로 검색해보세요
                  </p>
                  <Button variant="outline" onClick={clearAllFilters}>
                    필터 초기화
                  </Button>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Categories;
