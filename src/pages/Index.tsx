import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { usePageTracking } from "@/hooks/useAnalytics";
import kaecLogo from "@/assets/kaec-logo.png";

const branches = [
  {
    key: "suji",
    name: "수지점",
    region: "경기 용인시 수지구",
    courses: ["AI CEO과정", "AI실무과정", "기업교육", "강사양성"],
    path: "/suji",
  },
  {
    key: "ulsan",
    name: "울산점",
    region: "울산광역시",
    courses: ["AI CEO과정", "AI실무과정", "차세대리더", "기업교육"],
    path: "/ulsan",
  },
];

const Index = () => {
  usePageTracking();

  return (
    <div className="min-h-screen bg-[#0A1628] flex flex-col items-center justify-center relative">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#C9A84C]/10 blur-[120px] animate-float" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/8 blur-[140px] animate-float-delay" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-[#C9A84C]/5 blur-[100px] animate-float-slow" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 w-full max-w-4xl px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <img src={kaecLogo} alt="한국AI에듀센터" className="h-14 w-auto object-contain" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            한국AI에듀센터
          </h1>

          {/* Gold bordered badge */}
          <div className="inline-flex items-center rounded-full border border-[#C9A84C]/60 px-4 py-1 mb-2">
            <span className="text-xs md:text-sm tracking-[0.15em] text-[#C9A84C] font-medium">
              Korea AI Education Center
            </span>
          </div>

          <p className="text-sm text-white/50">
            AI 교육의 새로운 기준
          </p>
        </div>

        {/* Gold divider */}
        <div className="flex justify-center mb-8">
          <div className="w-10 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />
        </div>

        {/* Branch Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {branches.map((branch) => (
            <Link
              key={branch.key}
              to={branch.path}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm text-center transition-all duration-500 hover:border-[#C9A84C]/50 hover:shadow-[0_0_60px_-10px_rgba(201,168,76,0.25)] hover:-translate-y-[3px]"
            >
              {/* Top gold gradient line — visible on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="p-8 md:p-10">
                {/* Icon */}
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#C9A84C]/10 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors">
                  <MapPin className="w-6 h-6 text-[#C9A84C]" />
                </div>

                {/* Branch name */}
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-[#C9A84C] transition-colors">
                  {branch.name}
                </h2>

                {/* Region in small gold text */}
                <p className="text-xs text-[#C9A84C]/70 tracking-wide mb-4">
                  {branch.region}
                </p>

                {/* Gold divider inside card */}
                <div className="w-8 h-px mx-auto bg-[#C9A84C]/30 mb-4" />

                {/* Course chips */}
                <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                  {branch.courses.map((course) => (
                    <span
                      key={course}
                      className="inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/60 group-hover:border-[#C9A84C]/30 group-hover:text-white/80 transition-colors"
                    >
                      {course}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C9A84C]/70 group-hover:text-[#C9A84C] transition-colors">
                  입장하기
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 z-10 py-5 text-center border-t border-white/5">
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
