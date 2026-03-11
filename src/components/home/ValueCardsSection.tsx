import { Link } from "react-router-dom";
import { Brain, BookOpen, Wrench, Gamepad2 } from "lucide-react";

const values = [
  {
    icon: Brain,
    title: "내 AI 수준 진단",
    description: "AI 활용 능력을 테스트해보세요",
    href: "/ai-assessment.html",
    external: true,
  },
  {
    icon: BookOpen,
    title: "맞춤 학습 로드맵",
    description: "수준별 체계적 AI 학습 가이드",
    href: "/roadmap",
    external: false,
  },
  {
    icon: Wrench,
    title: "AI 도구 가이드",
    description: "실무에 바로 쓰는 AI 도구 소개",
    href: "/ai-tools-guide",
    external: false,
  },
  {
    icon: Gamepad2,
    title: "직접 체험하기",
    description: "AI를 직접 써보는 플레이그라운드",
    href: "/ai-playground",
    external: false,
  },
];

export const ValueCardsSection = () => {
  return (
    <section className="py-10 md:py-14 bg-background">
      <div className="container-kaec">
        <h2 className="text-center text-xl md:text-2xl font-bold text-foreground mb-8">
          이 사이트에서 할 수 있는 것
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {values.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="group flex flex-col items-center text-center p-5 md:p-6 rounded-xl border border-border bg-card hover:border-accent/50 hover:shadow-lg transition-all duration-200 cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-sm md:text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );

            if (item.external) {
              return (
                <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              );
            }
            return (
              <Link key={item.title} to={item.href}>
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
