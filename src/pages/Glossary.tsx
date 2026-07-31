import { useMemo, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, BookOpen, Sparkles } from "lucide-react";
import { usePublishedGlossary, type GlossaryTerm } from "@/hooks/useGlossary";
import { usePageTracking } from "@/hooks/useAnalytics";

const Glossary = () => {
  usePageTracking();
  const { data: terms = [], isLoading } = usePublishedGlossary();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("전체");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(terms.map((t) => t.category));
    return ["전체", ...Array.from(set)];
  }, [terms]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (activeCategory !== "전체" && t.category !== activeCategory) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.short_definition.toLowerCase().includes(q) ||
        (t.long_definition?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [terms, query, activeCategory]);

  const grouped = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    filtered.forEach((t) => {
      const first = (t.term.match(/[A-Za-z]/) ? t.term[0].toUpperCase() : "한글");
      const key = first;
      const arr = map.get(key) ?? [];
      arr.push(t);
      map.set(key, arr);
    });
    return Array.from(map.entries()).sort(([a], [b]) => {
      if (a === "한글") return -1;
      if (b === "한글") return 1;
      return a.localeCompare(b);
    });
  }, [filtered]);

  const active = activeSlug ? terms.find((t) => t.slug === activeSlug) : null;

  return (
    <Layout>
      <Helmet>
        <title>AI 용어사전 | 한국AI에듀센터</title>
        <meta
          name="description"
          content="LLM, RAG, 프롬프트 엔지니어링 등 생성형 AI를 이해하기 위한 핵심 용어를 한국어로 쉽게 정리한 용어집입니다."
        />
        <link rel="canonical" href="https://kaec.kr/glossary" />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden gradient-navy py-16 md:py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary/12 blur-[120px]" />
        </div>
        <div className="container-kaec relative text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary mb-5 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            AI Glossary
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            AI 용어사전
          </h1>
          <p className="text-base md:text-lg text-white/70 mb-8">
            생성형 AI를 처음 배우는 분도 이해할 수 있도록 핵심 용어를 한국어로 정리했어요.
          </p>
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="용어를 검색하세요 (예: LLM, RAG, 프롬프트)"
              className="h-14 pl-12 text-base bg-white border-border"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-border bg-background">
        <div className="container-kaec py-5 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-white border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Terms */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container-kaec">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">검색 결과가 없습니다.</p>
            </div>
          ) : (
            <div className="space-y-12">
              {grouped.map(([letter, items]) => (
                <div key={letter}>
                  <h2 className="text-xl font-bold text-primary mb-4 border-b border-border pb-2">
                    {letter}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setActiveSlug(t.slug)}
                        className="text-left rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-bold text-foreground text-lg">{t.term}</h3>
                          <Badge variant="outline" className="text-[10px]">
                            {t.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {t.short_definition}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveSlug(null)}
        >
          <div
            className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-2xl font-bold text-foreground">{active.term}</h2>
              <Badge variant="outline">{active.category}</Badge>
            </div>
            <p className="text-base text-foreground leading-relaxed mb-4">
              {active.short_definition}
            </p>
            {active.long_definition && (
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line mb-6">
                {active.long_definition}
              </p>
            )}
            {active.related_terms.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  관련 용어
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.related_terms.map((r) => (
                    <Badge key={r} variant="secondary">
                      {r}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            <button
              onClick={() => setActiveSlug(null)}
              className="text-sm text-primary font-semibold hover:underline"
            >
              ✕ 닫기
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Glossary;
