import { ArrowRight, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-navy py-20 md:py-32 min-h-[70vh] flex items-center">
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gold/10 blur-[120px] animate-float" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[140px] animate-float-delay" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-gold/5 blur-[100px] animate-float-slow" />
      </div>

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/svg%3E")`
      }} />

      <div className="container-kaec relative text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gold/30 bg-gold/5 text-gold mb-6 text-sm tracking-wide">
          <GraduationCap className="w-4 h-4" />
          Ulsan AI Education Center
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
          한국AI에듀센터
        </h1>

        <p className="text-xl md:text-2xl lg:text-3xl font-medium text-gold mb-6">
          울산에서 시작하는 AI 혁신
        </p>

        <p className="text-base md:text-lg text-white/60 max-w-2xl mx-auto mb-10">
          AI CEO 최고위과정부터 기업 맞춤 교육까지,
          <br className="hidden md:block" />
          실무 중심 AI 역량을 키워드립니다.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-gold text-primary-foreground hover:bg-gold/90 font-bold text-base px-8 py-6 shadow-[0_4px_24px_hsl(var(--gold)/0.4)]"
            asChild
          >
            <Link to="/courses">
              과정 살펴보기
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 font-bold text-base px-8 py-6"
            asChild
          >
            <Link to="/contact">
              입학 상담
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
