import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-navy py-20 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='hsl(var(--accent))' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container-kaec relative text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          AI, 어디서부터 시작해야 할지
          <br />
          <span className="text-amber-300">모르겠다면?</span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-xl mx-auto mb-10">
          내 수준에 맞는 학습 경로를 딱 하나만 골라보세요
        </p>

        <Link
          to="/roadmap?level=입문"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-primary-foreground font-bold text-base md:text-lg hover:bg-accent/90 transition-all hover:scale-105 shadow-xl"
        >
          내 수준 확인하고 시작하기
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};
