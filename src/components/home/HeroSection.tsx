import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, BookOpen, Rocket, Crown } from "lucide-react";

const levels = [
  { label: "입문", short: "입", icon: <Sparkles className="w-5 h-5" />, color: "bg-green-500", desc: "AI가 뭔지 궁금해요" },
  { label: "기초", short: "기", icon: <BookOpen className="w-5 h-5" />, color: "bg-blue-500", desc: "기본기를 다지고 싶어요" },
  { label: "실전", short: "실", icon: <Rocket className="w-5 h-5" />, color: "bg-orange-500", desc: "업무에 바로 적용할래요" },
  { label: "심화", short: "심", icon: <Crown className="w-5 h-5" />, color: "bg-red-500", desc: "전문가가 되고 싶어요" },
];

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-navy py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='hsl(var(--accent))' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container-kaec relative text-center">
        {/* Top Tags */}
        <p className="text-sm md:text-base text-amber-300/80 mb-4 tracking-wide">
          AI 교육 · 체험 · 도구 가이드 · 실무 활용 · 컨설팅
        </p>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
          AI를 배우고, 체험하고,
          <br />
          <span className="text-amber-300">실무에 활용하는 공간</span>
        </h1>

        <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto mb-10">
          초보자부터 실무자까지, 내 수준에 맞는 AI 학습을 시작하세요.
        </p>

        {/* Level Selection */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-bold text-amber-300 mb-5">
            내 수준을 선택하세요
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {levels.map((level) => (
              <Link
                key={level.label}
                to={`/roadmap?level=${level.label}`}
                className="bg-white/95 hover:bg-white rounded-xl p-4 md:p-5 text-center transition-all hover:scale-105 hover:shadow-lg group"
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 ${level.color} rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base mx-auto mb-2`}>
                  {level.short}
                </div>
                <div className="font-bold text-foreground text-sm md:text-base mb-1">{level.label}</div>
                <div className="text-xs text-muted-foreground">{level.desc}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
          <a
            href="/ai-assessment.html"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-primary-foreground font-bold text-sm md:text-base hover:bg-accent/90 transition-all hover:scale-105 shadow-xl"
          >
            🧠 AI 활용 능력 테스트
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/ai-explainer.html"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-bold text-sm md:text-base hover:bg-white/20 transition-all border border-white/20"
          >
            🖥️ AI란 무엇인가?
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-white/50">
          AI가 처음이라면? AI의 기본 개념부터 알아보세요
        </p>
      </div>
    </section>
  );
};
