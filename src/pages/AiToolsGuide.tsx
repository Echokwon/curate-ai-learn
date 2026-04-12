import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, Wrench } from "lucide-react";
import { Helmet } from "react-helmet-async";

type Category = "전체" | "AI 챗봇" | "이미지 생성" | "영상 생성" | "음악 생성" | "생산성 AI";

interface AiTool {
  name: string;
  description: string;
  features: string[];
  url: string;
  category: Category;
  popular?: boolean;
  logo?: string;
}

const tools: AiTool[] = [
  {
    name: "ChatGPT",
    description: "가장 널리 사용되는 AI 챗봇",
    features: ["글쓰기 및 코딩 지원", "다양한 작업 가능", "이미지 생성 가능"],
    url: "https://chat.openai.com",
    category: "AI 챗봇",
    popular: true,
  },
  {
    name: "Gemini",
    description: "Google AI 챗봇",
    features: ["Google 서비스 연동", "검색 기반 답변", "긴 문서 분석"],
    url: "https://gemini.google.com",
    category: "AI 챗봇",
    popular: true,
  },
  {
    name: "Claude",
    description: "Anthropic의 안전 중심 AI 챗봇",
    features: ["긴 문맥 처리", "정확한 분석", "안전한 응답"],
    url: "https://claude.ai",
    category: "AI 챗봇",
    popular: true,
  },
  {
    name: "Perplexity",
    description: "AI 기반 검색 엔진",
    features: ["실시간 웹 검색", "출처 표시", "정확한 정보 제공"],
    url: "https://www.perplexity.ai",
    category: "AI 챗봇",
  },
  {
    name: "Grok",
    description: "xAI의 AI 챗봇",
    features: ["실시간 정보 접근", "유머러스한 응답", "X 플랫폼 연동"],
    url: "https://grok.x.ai",
    category: "AI 챗봇",
  },
  {
    name: "Microsoft Copilot",
    description: "Microsoft의 AI 어시스턴트",
    features: ["Office 통합", "웹 검색 지원", "이미지 생성"],
    url: "https://copilot.microsoft.com",
    category: "AI 챗봇",
  },
  {
    name: "Midjourney",
    description: "텍스트로 이미지를 생성하는 AI",
    features: ["고품질 이미지 생성", "예술적 스타일", "디자이너 활용"],
    url: "https://www.midjourney.com",
    category: "이미지 생성",
    popular: true,
  },
  {
    name: "Leonardo AI",
    description: "AI 이미지 및 에셋 생성 플랫폼",
    features: ["게임 에셋 제작", "다양한 모델", "실시간 캔버스"],
    url: "https://leonardo.ai",
    category: "이미지 생성",
  },
  {
    name: "Stable Diffusion",
    description: "오픈소스 이미지 생성 AI",
    features: ["로컬 실행 가능", "커스텀 모델", "무료 사용"],
    url: "https://stability.ai",
    category: "이미지 생성",
  },
  {
    name: "Runway",
    description: "AI 기반 영상 편집 및 생성",
    features: ["영상 생성", "배경 제거", "모션 트래킹"],
    url: "https://runwayml.com",
    category: "영상 생성",
    popular: true,
  },
  {
    name: "Sora",
    description: "OpenAI의 텍스트-영상 생성 AI",
    features: ["고품질 영상 생성", "자연스러운 모션", "다양한 스타일"],
    url: "https://openai.com/sora",
    category: "영상 생성",
  },
  {
    name: "Suno AI",
    description: "AI 음악 생성 서비스",
    features: ["보컬 포함 노래 생성", "다양한 장르 지원", "빠른 음악 제작"],
    url: "https://suno.ai",
    category: "음악 생성",
    popular: true,
  },
  {
    name: "Udio",
    description: "AI 기반 음악 창작 플랫폼",
    features: ["고품질 음악 생성", "장르 커스텀", "가사 기반 생성"],
    url: "https://udio.com",
    category: "음악 생성",
  },
  {
    name: "Notion AI",
    description: "Notion 내장 AI 어시스턴트",
    features: ["문서 작성 지원", "요약 및 번역", "워크스페이스 통합"],
    url: "https://www.notion.so/product/ai",
    category: "생산성 AI",
  },
  {
    name: "Grammarly",
    description: "AI 기반 영문 교정 도구",
    features: ["문법 교정", "톤 분석", "글쓰기 개선"],
    url: "https://www.grammarly.com",
    category: "생산성 AI",
  },
  {
    name: "Futurepedia",
    description: "AI 도구 디렉토리",
    features: ["AI 도구 검색", "카테고리 분류", "최신 도구 업데이트"],
    url: "https://www.futurepedia.io",
    category: "생산성 AI",
  },
  {
    name: "AIxploria",
    description: "AI 도구 탐색 플랫폼",
    features: ["도구 비교", "추천 시스템", "리뷰 확인"],
    url: "https://www.aixploria.com",
    category: "생산성 AI",
  },
];

const categories: Category[] = ["전체", "AI 챗봇", "이미지 생성", "영상 생성", "음악 생성", "생산성 AI"];

const categoryEmoji: Record<string, string> = {
  "AI 챗봇": "💬",
  "이미지 생성": "🎨",
  "영상 생성": "🎬",
  "음악 생성": "🎵",
  "생산성 AI": "⚡",
};

export default function AiToolsGuide() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("전체");

  const filtered = useMemo(() => {
    return tools.filter((t) => {
      const matchCategory = activeCategory === "전체" || t.category === activeCategory;
      const matchSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.includes(search);
      return matchCategory && matchSearch;
    });
  }, [search, activeCategory]);

  return (
    <Layout>
      <Helmet>
        <title>AI 도구 가이드 | 울산AI에듀센터</title>
        <meta name="description" content="이미지 생성, 영상 제작, 음악 생성 등 다양한 AI 서비스를 한눈에 확인하고 바로 이용할 수 있습니다." />
      </Helmet>

      {/* Hero */}
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-kaec text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-4">
            <Wrench className="h-4 w-4 text-accent" />
            <span className="text-white/90 text-sm">AI Tools Guide</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">AI 도구 가이드</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            이미지 생성, 영상 제작, 음악 생성 등 다양한 AI 서비스를
            <br className="hidden sm:block" />
            한눈에 확인하고 바로 이용할 수 있습니다.
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container-kaec">
          <div className="relative max-w-md mx-auto mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="AI 도구 검색..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className="rounded-full"
              >
                {cat !== "전체" && <span className="mr-1">{categoryEmoji[cat]}</span>}
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="py-12 bg-muted/30">
        <div className="container-kaec">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">검색 결과가 없습니다.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((tool) => (
                <Card
                  key={tool.name}
                  className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden">
                          <img
                            src={`https://www.google.com/s2/favicons?domain=${new URL(tool.url).hostname}&sz=64`}
                            alt={`${tool.name} logo`}
                            className="h-7 w-7 object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                              (e.target as HTMLImageElement).parentElement!.innerHTML = `<span class="text-lg">${categoryEmoji[tool.category] || "🤖"}</span>`;
                            }}
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground flex items-center gap-2">
                            {tool.name}
                            {tool.popular && (
                              <Badge variant="secondary" className="text-xs px-1.5 py-0">
                                🔥 인기
                              </Badge>
                            )}
                          </h3>
                          <span className="text-xs text-muted-foreground">{tool.category}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>

                    <ul className="space-y-1.5 mb-5">
                      {tool.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button className="w-full gap-2" size="sm">
                        <ExternalLink className="h-4 w-4" />
                        사이트 바로가기
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
