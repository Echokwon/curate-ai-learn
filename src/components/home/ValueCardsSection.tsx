import { Link } from "react-router-dom";
import { Brain, BookOpen, Wrench, Gamepad2 } from "lucide-react";

const values = [
  {
    icon: Brain,
    title: "내 AI 수준 진단",
    description: "AI 활용 능력을 테스트해보세요",
    href: "/ai-assessment.html",
    external: true,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: BookOpen,
    title: "맞춤 학습 로드맵",
    description: "수준별 체계적 AI 학습 가이드",
    href: "/roadmap",
    external: false,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Wrench,
    title: "AI 도구 가이드",
    description: "실무에 바로 쓰는 AI 도구 소개",
    href: "/ai-tools-guide",
    external: false,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Gamepad2,
    title: "직접 체험하기",
    description: "AI를 직접 써보는 플레이그라운드",
    href: "/ai-playground",
    external: false,
    gradient: "from-emerald-500 to-teal-500",
  },
];

export const ValueCardsSection = () => {
  return (
    <section className="relative py-12 md:py-16 bg-background">
      {/* Section Divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />
      
      <div className="container-kaec">
        <h2 className="text-center text-xl md:text-2xl font-bold text-foreground mb-10">
          이 사이트에서 할 수 있는 것
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {values.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="gradient-border-card group flex flex-col items-center text-center p-6 md:p-7 rounded-xl bg-card hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1 border border-border">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground text-sm md:text-base mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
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
