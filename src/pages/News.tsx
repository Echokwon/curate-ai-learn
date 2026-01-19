import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Newspaper } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsFilters } from "@/components/news/NewsFilters";
import { useNews } from "@/hooks/useNews";
import { type NewsTab, type NewsTopic, type DifficultyLevel } from "@/data/dummyNews";

export default function News() {
  const [activeTab, setActiveTab] = useState<NewsTab>('today');
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState<NewsTopic | 'all'>('all');
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'all'>('all');

  const { data: allNews, isLoading } = useNews();

  const filteredNews = useMemo(() => {
    if (!allNews) return [];
    
    return allNews.filter(news => {
      const matchesTab = news.display_tab === activeTab;
      const matchesTopic = topic === 'all' || news.topic === topic;
      const matchesDifficulty = difficulty === 'all' || news.difficulty === difficulty;
      const matchesSearch = !search || 
        news.title.toLowerCase().includes(search.toLowerCase()) ||
        news.summary.toLowerCase().includes(search.toLowerCase());
      
      return matchesTab && matchesTopic && matchesDifficulty && matchesSearch;
    });
  }, [allNews, activeTab, topic, difficulty, search]);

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
              KAEC가 골라주는 핵심 AI 업데이트
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container-kaec">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as NewsTab)} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 max-w-md">
                <TabsTrigger value="today">오늘의 핵심</TabsTrigger>
                <TabsTrigger value="weekly">주간 정리</TabsTrigger>
                <TabsTrigger value="tools">툴/업데이트</TabsTrigger>
              </TabsList>

              {/* Filters */}
              <NewsFilters
                search={search}
                onSearchChange={setSearch}
                topic={topic}
                onTopicChange={setTopic}
                difficulty={difficulty}
                onDifficultyChange={setDifficulty}
              />

              {/* News List */}
              <div className="space-y-4">
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-40 w-full" />
                  ))
                ) : filteredNews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    해당 조건에 맞는 뉴스가 없습니다.
                  </div>
                ) : (
                  filteredNews.map((news) => (
                    <NewsCard key={news.id} news={news} />
                  ))
                )}
              </div>
            </Tabs>
          </div>
        </section>
      </Layout>
    </>
  );
}
