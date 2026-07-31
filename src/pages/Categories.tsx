import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { VideoCard } from "@/components/video/VideoCard";
import { useVideos, getDifficultyColor, Video } from "@/hooks/useVideos";
import {
  TagFilter,
  purposeTags,
  jobTags,
  toolTags,
} from "@/components/category/TagFilter";
import { Filter, X, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type PurposeTag = "업무" | "돈벌기" | "학습" | "취미";
type JobTag = "직장인" | "자영업" | "교육자" | "학생" | "프리랜서" | "부모/아이";
type ToolTag = "ChatGPT" | "자동화" | "영상AI" | "이미지AI" | "업무툴" | "노션" | "엑셀" | "프롬프트";

const difficulties: Video["difficulty"][] = ["입문", "기초", "실전", "심화"];

const Categories = () => {
  const [searchParams] = useSearchParams();
  const { data: allVideos = [], isLoading } = useVideos();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPurpose, setSelectedPurpose] = useState<PurposeTag[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobTag[]>([]);
  const [selectedTool, setSelectedTool] = useState<ToolTag[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Video["difficulty"][]>([]);
  const [showFilters, setShowFilters] = useState(true);

  // Apply URL query params as initial filters
  useEffect(() => {
    const purposeParams = searchParams.getAll("purpose") as PurposeTag[];
    const jobParams = searchParams.getAll("job") as JobTag[];
    const toolParams = searchParams.getAll("tool") as ToolTag[];
    const diffParams = searchParams.getAll("difficulty") as Video["difficulty"][];

    if (purposeParams.length) setSelectedPurpose(purposeParams.filter(p => purposeTags.includes(p)));
    if (jobParams.length) setSelectedJob(jobParams.filter(j => jobTags.includes(j)));
    if (toolParams.length) setSelectedTool(toolParams.filter(t => toolTags.includes(t)));
    if (diffParams.length) setSelectedDifficulty(diffParams.filter(d => difficulties.includes(d)));
  }, [searchParams]);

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
            {/* Filters Sidebar - Enhanced */}
            <aside
              className={cn(
                "lg:w-80 shrink-0",
                showFilters ? "block" : "hidden lg:block"
              )}
            >
              {/* Filter Container with Enhanced Styling */}
              <div className="bg-gradient-to-br from-accent/5 via-primary/5 to-secondary/10 rounded-2xl p-1 max-h-[60vh] lg:max-h-none overflow-y-auto">
                <div className="bg-card rounded-xl border-2 border-accent/20 p-4 lg:p-6 space-y-4 lg:space-y-6 shadow-lg">
                  {/* Filter Header with Icon Emphasis */}
                  <div className="flex items-center justify-between pb-4 border-b border-accent/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-md">
                        <Filter className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div>
                        <span className="font-bold text-lg text-foreground">필터</span>
                        {activeFilterCount > 0 && (
                          <Badge className="ml-2 bg-accent text-accent-foreground">
                            {activeFilterCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                    {hasActiveFilters && (
                      <button
                        onClick={clearAllFilters}
                        className="text-sm font-medium text-accent hover:text-accent/80 transition-colors flex items-center gap-1"
                      >
                        <X className="w-4 h-4" />
                        초기화
                      </button>
                    )}
                  </div>

                  {/* Filter Tip */}
                  <div className="flex items-start gap-2 p-3 bg-accent/10 rounded-lg border border-accent/20">
                    <Sparkles className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground">
                      여러 필터를 조합하여 나에게 딱 맞는 영상을 찾아보세요!
                    </p>
                  </div>

                  {/* Difficulty Filter - Enhanced */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                      난이도
                    </h3>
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
                              "px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200",
                              "border-2 hover:scale-105",
                              isSelected
                                ? `${getDifficultyColor(diff)} text-white border-transparent shadow-md`
                                : "bg-background text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
                            )}
                          >
                            {diff}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-accent/20" />

                  {/* Purpose Filter - Enhanced */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      목적
                    </h3>
                    <TagFilter
                      title=""
                      tags={purposeTags}
                      selectedTags={selectedPurpose}
                      onToggle={(tag) =>
                        toggleTag(tag, selectedPurpose, setSelectedPurpose)
                      }
                      colorClass="bg-primary"
                    />
                  </div>

                  <div className="border-t border-accent/20" />

                  {/* Job Filter - Enhanced */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                      직업
                    </h3>
                    <TagFilter
                      title=""
                      tags={jobTags}
                      selectedTags={selectedJob}
                      onToggle={(tag) => toggleTag(tag, selectedJob, setSelectedJob)}
                      colorClass="bg-accent"
                    />
                  </div>

                  <div className="border-t border-accent/20" />

                  {/* Tool Filter - Enhanced */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary-foreground"></span>
                      도구
                    </h3>
                    <TagFilter
                      title=""
                      tags={toolTags}
                      selectedTags={selectedTool}
                      onToggle={(tag) => toggleTag(tag, selectedTool, setSelectedTool)}
                      colorClass="bg-secondary text-secondary-foreground"
                    />
                  </div>
                </div>
              </div>
            </aside>

            {/* Mobile Filter Toggle - Enhanced */}
            <div className="lg:hidden">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "w-full mb-4 border-2",
                  hasActiveFilters ? "border-accent bg-accent/10" : "border-border"
                )}
              >
                <Filter className="w-4 h-4 mr-2" />
                필터 {showFilters ? "숨기기" : "보기"}
                {activeFilterCount > 0 && (
                  <Badge className="ml-2 bg-accent text-accent-foreground">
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
