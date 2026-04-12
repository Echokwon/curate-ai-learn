import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { usePageTracking } from "@/hooks/useAnalytics";
import kaecLogo from "@/assets/kaec-logo.png";

const Index = () => {
  usePageTracking();

  return (
    <div className="min-h-screen bg-[#0A1628] flex flex-col">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#C9A84C]/10 blur-[120px] animate-float" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/8 blur-[140px] animate-float-delay" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-[#C9A84C]/5 blur-[100px] animate-float-slow" />
      </div>

      {/* Header */}
      <header className="relative z-10 pt-12 pb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <img src={kaecLogo} alt="한국AI에듀센터" className="h-14 w-auto object-contain" />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
          한국AI에듀센터
        </h1>
        <p className="text-lg md:text-xl text-[#C9A84C] font-medium mb-2">
          Korea AI Education Center
        </p>
        <p className="text-sm text-white/50">
          AI 교육의 새로운 기준
        </p>
      </header>

      {/* Branch Selection */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 w-full max-w-4xl">
          {/* 수지점 */}
          <Link
            to="/suji"
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-10 md:p-14 text-center transition-all duration-500 hover:border-[#C9A84C]/50 hover:bg-[#C9A84C]/5 hover:shadow-[0_0_60px_-10px_rgba(201,168,76,0.3)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/0 to-[#C9A84C]/0 group-hover:from-[#C9A84C]/5 group-hover:to-[#C9A84C]/10 transition-all duration-500" />
            <div className="relative">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#C9A84C]/10 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors">
                <MapPin className="w-8 h-8 text-[#C9A84C]" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-[#C9A84C] transition-colors">
                수지점
              </h2>
              <p className="text-white/50 text-sm md:text-base leading-relaxed">
                경기 용인시 수지구
                <br />
                AI CEO과정 · AI실무과정 · 기업교육 · 강사양성
              </p>
            </div>
          </Link>

          {/* 울산점 */}
          <Link
            to="/ulsan"
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-10 md:p-14 text-center transition-all duration-500 hover:border-[#C9A84C]/50 hover:bg-[#C9A84C]/5 hover:shadow-[0_0_60px_-10px_rgba(201,168,76,0.3)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/0 to-[#C9A84C]/0 group-hover:from-[#C9A84C]/5 group-hover:to-[#C9A84C]/10 transition-all duration-500" />
            <div className="relative">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#C9A84C]/10 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors">
                <MapPin className="w-8 h-8 text-[#C9A84C]" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-[#C9A84C] transition-colors">
                울산점
              </h2>
              <p className="text-white/50 text-sm md:text-base leading-relaxed">
                울산광역시
                <br />
                AI CEO과정 · AI실무과정 · 차세대리더 · 기업교육
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center border-t border-white/5">
        <p className="text-xs text-white/30">
          © 2026 한국AI에듀센터. All rights reserved.
        </p>
        <Link to="/services" className="text-xs text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors mt-1 inline-block">
          전체 서비스 보기 →
        </Link>
      </footer>
    </div>
  );
};

export default Index;
