import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Sparkles } from "lucide-react";
import { Helmet } from "react-helmet-async";

interface ToolPair {
  category: string;
  emoji: string;
  free: { name: string; url: string };
  paid: { name: string; url: string };
}

const toolPairs: ToolPair[] = [
  {
    category: "이미지 생성",
    emoji: "🎨",
    free: { name: "나노바나나", url: "https://gemini.google/kr/overview/image-generation/?hl=ko-KR" },
    paid: { name: "미드저니", url: "https://www.midjourney.com" },
  },
  {
    category: "비디오 생성",
    emoji: "🎬",
    free: { name: "Sora", url: "https://openai.com/sora" },
    paid: { name: "Veo 3.1", url: "https://deepmind.google/technologies/veo/" },
  },
  {
    category: "AI 음성 생성",
    emoji: "🎙️",
    free: { name: "미니맥스", url: "https://www.minimax.io/" },
    paid: { name: "ElevenLabs", url: "https://elevenlabs.io" },
  },
  {
    category: "AI 디자인 툴",
    emoji: "✏️",
    free: { name: "마이크로소프트 디자이너", url: "https://designer.microsoft.com" },
    paid: { name: "Canva", url: "https://www.canva.com" },
  },
  {
    category: "웹/앱 제작",
    emoji: "🌐",
    free: { name: "구글 AI 스튜디오", url: "https://aistudio.google.com" },
    paid: { name: "Lovable", url: "https://lovable.dev" },
  },
  {
    category: "자료 조사",
    emoji: "🔍",
    free: { name: "Gemini", url: "https://gemini.google.com" },
    paid: { name: "ChatGPT", url: "https://chat.openai.com" },
  },
  {
    category: "프레젠테이션",
    emoji: "📊",
    free: { name: "구글 SlidesAI", url: "https://www.slidesai.io" },
    paid: { name: "Gamma", url: "https://gamma.app" },
  },
  {
    category: "음악 생성",
    emoji: "🎵",
    free: { name: "Udio", url: "https://udio.com" },
    paid: { name: "Suno AI", url: "https://suno.com/home" },
  },
  {
    category: "AI 코딩",
    emoji: "💻",
    free: { name: "Codium", url: "https://www.codium.ai" },
    paid: { name: "Cursor", url: "https://cursor.sh" },
  },
];

function ToolLink({ name, url }: { name: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-2"
    >
      {name}
      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
    </a>
  );
}

export default function AiToolsRecommend() {
  return (
    <Layout>
      <Helmet>
        <title>AI 도구 추천 | 울산AI에듀센터</title>
        <meta
          name="description"
          content="카테고리별 무료·유료 AI 도구를 한눈에 비교하고 바로 사용해보세요."
        />
      </Helmet>

      {/* Hero */}
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-kaec text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-white/90 text-sm">AI Tools Recommend</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            AI 도구 추천
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            카테고리별 무료·유료 AI 도구를 한눈에 비교하고
            <br className="hidden sm:block" />
            바로 사용해보세요.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 bg-muted/30">
        <div className="container-kaec">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {toolPairs.map((pair) => (
              <Card
                key={pair.category}
                className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-5">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="text-2xl">{pair.emoji}</span>
                    <h2 className="font-semibold text-foreground text-base">
                      {pair.category}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {/* Free */}
                    <div className="flex items-center justify-between gap-2 bg-muted/50 rounded-lg px-3 py-2.5">
                      <Badge
                        variant="secondary"
                        className="shrink-0 text-xs bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 border-0"
                      >
                        무료
                      </Badge>
                      <ToolLink name={pair.free.name} url={pair.free.url} />
                    </div>

                    {/* Paid */}
                    <div className="flex items-center justify-between gap-2 bg-muted/50 rounded-lg px-3 py-2.5">
                      <Badge
                        variant="secondary"
                        className="shrink-0 text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border-0"
                      >
                        유료
                      </Badge>
                      <ToolLink name={pair.paid.name} url={pair.paid.url} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tips */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-full px-5 py-2.5 text-sm font-medium">
              💡 처음엔 무료 툴로 시작하세요!
            </div>
            <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 rounded-full px-5 py-2.5 text-sm font-medium">
              🚀 기능 익숙해지면 유료 전환 추천!
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
