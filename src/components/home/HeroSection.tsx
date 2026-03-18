import { ArrowRight, Sparkles, BookOpen, Rocket, Crown } from "lucide-react";
import { Link } from "react-router-dom";

const levels = [
  { label: "입문", short: "입", icon: <Sparkles className="w-5 h-5" />, color: "from-emerald-400 to-teal-500", desc: "AI가 뭔지 궁금해요" },
  { label: "기초", short: "기", icon: <BookOpen className="w-5 h-5" />, color: "from-blue-400 to-indigo-500", desc: "기본기를 다지고 싶어요" },
  { label: "실전", short: "실", icon: <Rocket className="w-5 h-5" />, color: "from-orange-400 to-rose-500", desc: "업무에 바로 적용할래요" },
  { label: "심화", short: "심", icon: <Crown className="w-5 h-5" />, color: "from-red-400 to-pink-500", desc: "전문가가 되고 싶어요" },
];

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-navy py-12 md:py-16">
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-accent/20 blur-[100px] animate-float" />
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-blue-500/15 blur-[120px] animate-float-delay" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-amber-400/10 blur-[80px] animate-float-slow" />
      </div>

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/svg%3E")`
      }} />

      <div className="container-kaec relative text-center">
        {/* Tags */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-amber-300/90 text-xs md:text-sm mb-6 tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          AI 교육 · 체험 · 도구 가이드 · 실무 활용 · 컨설팅
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
          AI를 배우고, 체험하고,
          <br />
          <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent animate-gradient-shift" style={{ backgroundSize: '200% auto' }}>
            실무에 활용하는 공간
          </span>
        </h1>

        <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto mb-12">
          초보자부터 실무자까지, 내 수준에 맞는 AI 학습을 시작하세요.
        </p>

        {/* Level Cards — Glassmorphism */}
        <div className="mb-10">
          <h2 className="text-lg md:text-xl font-bold text-white/90 mb-6">
            내 수준을 선택하세요
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-2xl mx-auto">
            {levels.map((level) => (
              <Link
                key={level.label}
                to={`/roadmap?level=${level.label}`}
                className="glass-dark rounded-xl p-4 md:p-5 text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_32px_hsl(var(--accent)/0.2)] group"
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${level.color} rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base mx-auto mb-2 shadow-lg group-hover:shadow-xl transition-shadow`}>
                  {level.short}
                </div>
                <div className="font-bold text-white text-sm md:text-base mb-1">{level.label}</div>
                <div className="text-xs text-white/50">{level.desc}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
          <a
            href="/ai-assessment.html"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-bold text-sm md:text-base hover:bg-accent/90 transition-all hover:scale-105 shadow-[0_4px_24px_hsl(var(--accent)/0.4)] animate-pulse-glow"
          >
            🧠 AI 활용 능력 테스트
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/ai-explainer.html"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-dark text-white font-bold text-sm md:text-base hover:bg-white/20 transition-all"
          >
            🖥️ AI란 무엇인가?
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-white/40">
          AI가 처음이라면? AI의 기본 개념부터 알아보세요
        </p>
      </div>
    </section>
  );
};
