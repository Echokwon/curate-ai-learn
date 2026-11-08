import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Archive,
  Award,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NewsFilters } from "@/components/news/NewsFilters";
import { useKaecPickNews, useAiPickNews } from "@/hooks/useNews";
import { usePageTracking } from "@/hooks/useAnalytics";
import {
  type NewsItem,
  type NewsTab,
  type NewsTopic,
  topicLabels,
} from "@/data/dummyNews";
import { format, parseISO } from "date-fns";
import "@/styles/kaec-directory.css";

const ITEMS_PER_PAGE = 6;

const FacebookPostEmbed = ({ url, title }: { url: string; title: string }) => (
  <article className="kaec-news-embed">
    <header className="kaec-news-embed-header">
      <p>CEO COLUMN · ORIGINAL</p>
      <h2>{title}</h2>
      <a href={url} target="_blank" rel="noopener noreferrer">
        Facebook에서 원문 읽기 <ArrowUpRight size={13} />
      </a>
    </header>
    <iframe
      title={`Facebook 원문: ${title}`}
      src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(url)}&show_text=true&width=500`}
      width="500"
      height="760"
      style={{
        border: "none",
        overflow: "hidden",
        width: "100%",
        maxWidth: 500,
      }}
      scrolling="no"
      frameBorder="0"
      allowFullScreen
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
    />
    <p className="kaec-news-embed-footer">
      원문이 표시되지 않으면 위의 Facebook 원문 링크를 이용해 주세요.
    </p>
  </article>
);

const EditorialNewsCard = ({ news }: { news: NewsItem }) => (
  <Link to={`/news/${news.id}`} className="kaec-news-story">
    <div className="kaec-news-story-meta">
      <span className="kaec-news-story-topic">
        {news.display_tab === "ceo_column"
          ? "CEO 칼럼"
          : topicLabels[news.topic]}
      </span>
      <time dateTime={news.published_at}>
        {new Date(news.published_at).toLocaleDateString("ko-KR")}
      </time>
      {news.read_time_minutes > 0 && (
        <span className="text-xs text-muted-foreground">
          {news.read_time_minutes}분 읽기
        </span>
      )}
    </div>
    <div className="kaec-news-story-copy">
      <h2>{news.title}</h2>
      <p>{news.summary}</p>
      {news.kaec_comment_importance && (
        <div className="kaec-news-story-comment">
          <span>KAEC VIEW</span>
          <p>{news.kaec_comment_importance}</p>
        </div>
      )}
    </div>
    <ArrowUpRight
      className="kaec-news-story-arrow"
      size={23}
      strokeWidth={1.4}
      aria-hidden="true"
    />
  </Link>
);

export default function News() {
  usePageTracking();

  const [contentTab, setContentTab] = useState<NewsTab>(() =>
    new URLSearchParams(window.location.search).get("tab") === "ceo_column"
      ? "ceo_column"
      : "today",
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
          archiveMonth === "all" ||
          (news.published_at && news.published_at.startsWith(archiveMonth));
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
        <title>AI 인사이트 · CEO 칼럼 | 한국AI에듀센터</title>
        <meta
          name="description"
          content="AI 초보부터 중급자까지, 오늘 꼭 알아야 할 AI 뉴스를 한국AI에듀센터가 쉽게 정리해드립니다."
        />
      </Helmet>

      <Layout>
        <div className="kaec-directory">
          {/* Hero */}
          <section className="kaec-directory-hero">
            <div className="container-kaec">
              <p className="kaec-directory-eyebrow">
                <span /> INSIGHTS & PERSPECTIVES
              </p>
              <div className="kaec-directory-heading">
                <h1>
                  AI의 변화,
                  <br />
                  <span>우리의 다음 생각.</span>
                </h1>
                <div className="kaec-directory-intro">
                  <p>
                    쏟아지는 정보 속, 놓치지 말아야 할 이야기.
                    <br />
                    AI 뉴스와 CEO 칼럼에서 관점을 넓혀보세요.
                  </p>
                  <a href="#news-collection">
                    인사이트 살펴보기 <ArrowDown size={16} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content */}
          <section
            id="news-collection"
            className="kaec-news-main scroll-mt-24"
            aria-label="AI 뉴스 및 CEO 칼럼 목록"
          >
            <div className="container-kaec">
              {/* Content Category Tabs */}
              <Tabs
                value={contentTab}
                onValueChange={(v) => handleContentTabChange(v as NewsTab)}
                className="space-y-6"
              >
                <TabsList className="kaec-news-tabs" aria-label="콘텐츠 분류">
                  <TabsTrigger value="today">오늘의 핵심</TabsTrigger>
                  <TabsTrigger value="weekly">주간 정리</TabsTrigger>
                  <TabsTrigger value="tools">툴/업데이트</TabsTrigger>
                  <TabsTrigger value="ceo_column">CEO 칼럼</TabsTrigger>
                  <TabsTrigger
                    value="featured"
                    className="flex items-center gap-1"
                  >
                    <Award className="h-3.5 w-3.5" />
                    참여 기사
                  </TabsTrigger>
                  <TabsTrigger
                    value="archive"
                    className="flex items-center gap-1"
                  >
                    <Archive className="h-3.5 w-3.5" />
                    아카이브
                  </TabsTrigger>
                </TabsList>

                {/* Archive month selector */}
                {contentTab === "archive" && (
                  <div className="kaec-news-filters flex flex-col sm:flex-row gap-3">
                    <Select
                      value={archiveMonth}
                      onValueChange={handleFilterChange(setArchiveMonth)}
                    >
                      <SelectTrigger
                        className="w-full sm:w-48"
                        aria-label="게시 월 선택"
                      >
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
                    <Select
                      value={topic}
                      onValueChange={(v) =>
                        handleFilterChange(setTopic)(v as NewsTopic | "all")
                      }
                    >
                      <SelectTrigger
                        className="w-full sm:w-36"
                        aria-label="뉴스 주제 선택"
                      >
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
                  <div className="kaec-news-filters">
                    <NewsFilters
                      search={search}
                      onSearchChange={handleFilterChange(setSearch)}
                      topic={topic}
                      onTopicChange={handleFilterChange(setTopic)}
                    />
                  </div>
                )}

                {/* Results Count */}
                {!isLoading && filteredNews.length > 0 && (
                  <div className="kaec-news-count" aria-live="polite">
                    총 {filteredNews.length}개의 뉴스 중{" "}
                    {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
                    {Math.min(
                      currentPage * ITEMS_PER_PAGE,
                      filteredNews.length,
                    )}
                    번째
                  </div>
                )}

                {/* News List */}
                <div
                  className={
                    contentTab === "ceo_column" &&
                    !isLoading &&
                    paginatedNews.length > 0
                      ? "kaec-news-embeds"
                      : "kaec-news-list"
                  }
                >
                  {isLoading ? (
                    Array.from({ length: 4 }).map((_, i) => (
                      <Skeleton key={i} className="h-40 w-full" />
                    ))
                  ) : paginatedNews.length === 0 ? (
                    <div className="kaec-directory-empty">
                      <h2>해당 조건의 콘텐츠가 없습니다.</h2>
                      <p>다른 분류를 선택하거나 검색 조건을 바꿔보세요.</p>
                    </div>
                  ) : (
                    paginatedNews.map((news) =>
                      contentTab === "ceo_column" &&
                      news.source_url?.includes("facebook.com") ? (
                        <FacebookPostEmbed
                          key={news.id}
                          url={news.source_url}
                          title={news.title}
                        />
                      ) : (
                        <EditorialNewsCard key={news.id} news={news} />
                      ),
                    )
                  )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <nav
                    className="kaec-news-pagination"
                    aria-label="뉴스 페이지 이동"
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      aria-label="이전 페이지"
                      className="h-9 w-9"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    {renderPageNumbers().map((page, index) =>
                      page === "ellipsis" ? (
                        <span
                          key={`ellipsis-${index}`}
                          className="px-2 text-muted-foreground"
                        >
                          ...
                        </span>
                      ) : (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="icon"
                          onClick={() => goToPage(page)}
                          aria-label={`${page}페이지`}
                          aria-current={
                            currentPage === page ? "page" : undefined
                          }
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
                      aria-label="다음 페이지"
                      className="h-9 w-9"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </nav>
                )}
              </Tabs>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
}
