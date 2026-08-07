import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Newspaper, ChevronLeft, ChevronRight, PenLine, Plus, Archive, Award } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsFilters } from "@/components/news/NewsFilters";
import { useKaecPickNews, useAiPickNews } from "@/hooks/useNews";
import { usePageTracking } from "@/hooks/useAnalytics";
import { useAuth } from "@/hooks/useAuth";
import { type NewsTab, type NewsTopic, topicLabels } from "@/data/dummyNews";
import { format, parseISO } from "date-fns";

const ITEMS_PER_PAGE = 6;

const FacebookPostEmbed = ({ url, title }: { url: string; title: string }) => (
  <article className="mx-auto w-full max-w-[540px] overflow-hidden rounded-xl border bg-card p-3 shadow-sm">
    <iframe
      title={`Facebook 원문: ${title}`}
      src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=500`}
      width="500"
      height="760"
      style={{ border: "none", overflow: "hidden", width: "100%", maxWidth: 500 }}
      scrolling="no"
      frameBorder="0"
      allowFullScreen
      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
    />
  </article>
);

export default function News() {
  usePageTracking();
  const { isAdmin } = useAuth();

  const [contentTab, setContentTab] = useState<NewsTab>(() =>
    new URLSearchParams(window.location.search).get("tab") === "ceo_column" ? "ceo_column" : "today",
  );
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState<NewsTopic | "all">("all");
  const [archiveMonth, setArchiveMonth] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const { data: kaecNews = [], isLoading: kaecLoading } = useKaecPickNews();
  const { data: aiNews = [], isLoading: aiLoading } = useAiPickNews();

  const allNews = useMemo(() => [...kaecNews, ...aiNews], [kaecNews, aiNews]);
  const isLoading = kaecLoading || aiLoading;

  // Get available months for archive
  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    allNews.forEach((news) => {
      if (news.published_at) {
        months.add(news.published_at.slice(0, 7)); // YYYY-MM
      }
    });
    return Array.from(months).sort().reverse();
  }, [allNews]);

  const filteredNews = useMemo(() => {
    if (!allNews) return [];

    return allNews.filter((news) => {
      // Archive tab: show all news regardless of display_tab, filter by month
      if (contentTab === "archive") {
        const matchesTopic = topic === "all" || news.topic === topic;
        const matchesSearch =
          !search ||
          news.title.toLowerCase().includes(search.toLowerCase()) ||
          news.summary.toLowerCase().includes(search.toLowerCase());
        const matchesMonth =
          archiveMonth === "all" || (news.published_at && news.published_at.startsWith(archiveMonth));
        return matchesTopic && matchesSearch && matchesMonth;
      }

      const matchesTab = news.display_tab === contentTab;
      const matchesTopic = topic === "all" || news.topic === topic;
      const matchesSearch =
        !search ||
        news.title.toLowerCase().includes(search.toLowerCase()) ||
        news.summary.toLowerCase().includes(search.toLowerCase());

      return matchesTab && matchesTopic && matchesSearch;
    });
  }, [allNews, contentTab, topic, search, archiveMonth]);

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);

  const paginatedNews = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredNews.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredNews, currentPage]);

  const handleContentTabChange = (tab: NewsTab) => {
    setContentTab(tab);
    setCurrentPage(1);
  };

  const handleFilterChange =
    <T,>(setter: React.Dispatch<React.SetStateAction<T>>) =>
    (value: T) => {
      setter(value);
      setCurrentPage(1);
    };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("ellipsis");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push("ellipsis");
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  const formatMonth = (ym: string) => {
    try {
      const d = parseISO(`${ym}-01`);
      return format(d, "yyyy년 M월");
    } catch {
      return ym;
    }
  };

  return (
    <>
      <Helmet>
        <title>AI News - 한국AI에듀센터가 골라주는 핵심 AI 업데이트</title>
        <meta
          name="description"
          content="AI 초보부터 중급자까지, 오늘 꼭 알아야 할 AI 뉴스를 한국AI에듀센터가 쉽게 정리해드립니다."
        />
      </Helmet>

      <Layout>
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-background pt-12 pb-8">
          <div className="container-kaec">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Newspaper className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">AI News</h1>
            </div>
            <p className="text-muted-foreground text-lg">오늘 꼭 알아야 할 AI 뉴스를 한눈에 확인하세요</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container-kaec">
            {/* Content Category Tabs */}
            <Tabs value={contentTab} onValueChange={(v) => handleContentTabChange(v as NewsTab)} className="space-y-6">
              <TabsList className="grid w-full grid-cols-6 max-w-3xl">
                <TabsTrigger value="today">오늘의 핵심</TabsTrigger>
                <TabsTrigger value="weekly">주간 정리</TabsTrigger>
                <TabsTrigger value="tools">툴/업데이트</TabsTrigger>
                <TabsTrigger value="ceo_column">CEO 칼럼</TabsTrigger>
                <TabsTrigger value="featured" className="flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" />
                  참여 기사
                </TabsTrigger>
                <TabsTrigger value="archive" className="flex items-center gap-1">
                  <Archive className="h-3.5 w-3.5" />
                  아카이브
                </TabsTrigger>
              </TabsList>

              {/* 관리자 액션 버튼 */}
              {isAdmin && contentTab !== "archive" && (
                <div className="flex justify-end">
                  {contentTab === "ceo_column" ? (
                    <Button asChild>
                      <Link to="/news/ceo-column/write">
                        <PenLine className="h-4 w-4 mr-2" />
                        칼럼 작성
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild>
                      <Link to="/cms">
                        <Plus className="h-4 w-4 mr-2" />새 뉴스 추가
                      </Link>
                    </Button>
                  )}
                </div>
              )}

              {/* Archive month selector */}
              {contentTab === "archive" && (
                <div className="flex flex-col sm:flex-row gap-3">
                  <Select value={archiveMonth} onValueChange={handleFilterChange(setArchiveMonth)}>
                    <SelectTrigger className="w-full sm:w-48">
                      <SelectValue placeholder="월 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">전체 기간</SelectItem>
                      {availableMonths.map((m) => (
                        <SelectItem key={m} value={m}>
                          {formatMonth(m)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={topic} onValueChange={(v) => handleFilterChange(setTopic)(v as NewsTopic | "all")}>
                    <SelectTrigger className="w-full sm:w-36">
                      <SelectValue placeholder="주제" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">전체 주제</SelectItem>
                      {Object.entries(topicLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Filters (non-archive) */}
              {contentTab !== "archive" && (
                <NewsFilters
                  search={search}
                  onSearchChange={handleFilterChange(setSearch)}
                  topic={topic}
                  onTopicChange={handleFilterChange(setTopic)}
                />
              )}

              {/* Results Count */}
              {!isLoading && filteredNews.length > 0 && (
                <div className="text-sm text-muted-foreground">
                  총 {filteredNews.length}개의 뉴스 중 {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
                  {Math.min(currentPage * ITEMS_PER_PAGE, filteredNews.length)}번째
                </div>
              )}

              {/* News List */}
              <div className="space-y-4">
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-40 w-full" />)
                ) : paginatedNews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">해당 조건에 맞는 뉴스가 없습니다.</div>
                ) : (
                  paginatedNews.map((news) =>
                    contentTab === "ceo_column" && news.source_url?.includes("facebook.com") ? (
                      <FacebookPostEmbed key={news.id} url={news.source_url} title={news.title} />
                    ) : (
                      <NewsCard key={news.id} news={news} />
                    ),
                  )
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1 pt-6">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="h-9 w-9"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  {renderPageNumbers().map((page, index) =>
                    page === "ellipsis" ? (
                      <span key={`ellipsis-${index}`} className="px-2 text-muted-foreground">
                        ...
                      </span>
                    ) : (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="icon"
                        onClick={() => goToPage(page)}
                        className="h-9 w-9"
                      >
                        {page}
                      </Button>
                    ),
                  )}

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="h-9 w-9"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </Tabs>
          </div>
        </section>
      </Layout>
    </>
  );
}
