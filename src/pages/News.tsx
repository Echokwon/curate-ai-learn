import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Newspaper, ChevronLeft, ChevronRight, Sparkles, Bot } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsFilters } from "@/components/news/NewsFilters";
import { useKaecPickNews, useAiPickNews } from "@/hooks/useNews";
import { type NewsTab, type NewsTopic, type DifficultyLevel, type NewsSourceType } from "@/data/dummyNews";

const ITEMS_PER_PAGE = 6;

export default function News() {
  const [sourceTab, setSourceTab] = useState<NewsSourceType>('kaec_pick');
  const [contentTab, setContentTab] = useState<NewsTab>('today');
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState<NewsTopic | 'all'>('all');
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const { data: kaecNews = [], isLoading: kaecLoading } = useKaecPickNews();
  const { data: aiNews = [], isLoading: aiLoading } = useAiPickNews();

  const allNews = sourceTab === 'kaec_pick' ? kaecNews : aiNews;
  const isLoading = sourceTab === 'kaec_pick' ? kaecLoading : aiLoading;

  const filteredNews = useMemo(() => {
    if (!allNews) return [];
    
    return allNews.filter(news => {
      const matchesTab = news.display_tab === contentTab;
      const matchesTopic = topic === 'all' || news.topic === topic;
      const matchesDifficulty = difficulty === 'all' || news.difficulty === difficulty;
      const matchesSearch = !search || 
        news.title.toLowerCase().includes(search.toLowerCase()) ||
        news.summary.toLowerCase().includes(search.toLowerCase());
      
      return matchesTab && matchesTopic && matchesDifficulty && matchesSearch;
    });
  }, [allNews, contentTab, topic, difficulty, search]);

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  
  const paginatedNews = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredNews.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredNews, currentPage]);

  const handleSourceTabChange = (tab: NewsSourceType) => {
    setSourceTab(tab);
    setCurrentPage(1);
  };

  const handleContentTabChange = (tab: NewsTab) => {
    setContentTab(tab);
    setCurrentPage(1);
  };

  const handleFilterChange = <T,>(setter: React.Dispatch<React.SetStateAction<T>>) => (value: T) => {
    setter(value);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPageNumbers = () => {
    const pages: (number | 'ellipsis')[] = [];
    
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push('ellipsis');
      }
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) {
          pages.push(i);
        }
      }
      
      if (currentPage < totalPages - 2) {
        pages.push('ellipsis');
      }
      
      if (!pages.includes(totalPages)) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <>
      <Helmet>
        <title>AI News - KAEC가 골라주는 핵심 AI 업데이트</title>
        <meta name="description" content="AI 초보부터 중급자까지, 오늘 꼭 알아야 할 AI 뉴스를 KAEC가 쉽게 정리해드립니다." />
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
            <p className="text-muted-foreground text-lg">
              {sourceTab === 'kaec_pick' 
                ? 'KAEC 에디터가 엄선한 핵심 AI 뉴스' 
                : 'AI가 자동으로 수집한 최신 AI 뉴스'}
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container-kaec">
            {/* Source Type Tabs (KAEC PICK vs AI) */}
            <Tabs value={sourceTab} onValueChange={(v) => handleSourceTabChange(v as NewsSourceType)} className="mb-8">
              <TabsList className="grid grid-cols-2 w-auto">
                <TabsTrigger value="kaec_pick" className="flex items-center gap-2 px-6">
                  <Sparkles className="h-4 w-4" />
                  <span>KAEC PICK</span>
                </TabsTrigger>
                <TabsTrigger value="ai_auto" className="flex items-center gap-2 px-6">
                  <Bot className="h-4 w-4" />
                  <span>AI 추천</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="kaec_pick" className="mt-0">
                <p className="text-sm text-muted-foreground mb-6">
                  KAEC 에디터가 엄선한 오늘 꼭 알아야 할 AI 뉴스입니다.
                </p>
              </TabsContent>
              <TabsContent value="ai_auto" className="mt-0">
                <p className="text-sm text-muted-foreground mb-6">
                  AI가 자동으로 수집하고 분석한 최신 AI 뉴스입니다.
                </p>
              </TabsContent>
            </Tabs>

            {/* Content Category Tabs */}
            <Tabs value={contentTab} onValueChange={(v) => handleContentTabChange(v as NewsTab)} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 max-w-md">
                <TabsTrigger value="today">오늘의 핵심</TabsTrigger>
                <TabsTrigger value="weekly">주간 정리</TabsTrigger>
                <TabsTrigger value="tools">툴/업데이트</TabsTrigger>
              </TabsList>

              {/* Filters */}
              <NewsFilters
                search={search}
                onSearchChange={handleFilterChange(setSearch)}
                topic={topic}
                onTopicChange={handleFilterChange(setTopic)}
                difficulty={difficulty}
                onDifficultyChange={handleFilterChange(setDifficulty)}
              />

              {/* Results Count */}
              {!isLoading && filteredNews.length > 0 && (
                <div className="text-sm text-muted-foreground">
                  총 {filteredNews.length}개의 뉴스 중 {((currentPage - 1) * ITEMS_PER_PAGE) + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filteredNews.length)}번째
                </div>
              )}

              {/* News List */}
              <div className="space-y-4">
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-40 w-full" />
                  ))
                ) : paginatedNews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    해당 조건에 맞는 뉴스가 없습니다.
                  </div>
                ) : (
                  paginatedNews.map((news) => (
                    <NewsCard key={news.id} news={news} />
                  ))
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
                    page === 'ellipsis' ? (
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
                    )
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