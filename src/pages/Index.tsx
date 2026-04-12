import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Users, Building2, Star, BookOpen, Target, Monitor, Building, Handshake, Mail, MessageCircle } from "lucide-react";
import { usePageTracking } from "@/hooks/useAnalytics";
import kaecLogo from "@/assets/kaec-logo.png";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className="transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionTimingFunction: "cubic-bezier(.16,1,.3,1)",
      }}
    >
      {children}
    </div>
  );
}

const stats = [
  { icon: Users, number: "1,200+", label: "누적 수강생" },
  { icon: Building2, number: "50+", label: "기업교육 수행" },
  { icon: Star, number: "98%", label: "수강 만족도" },
  { icon: BookOpen, number: "15+", label: "교육 과정" },
];

const branches = [
  {
    key: "suji",
    name: "수지점",
    region: "경기 용인시 수지구",
    courses: ["AI CEO과정", "AI실무과정", "기업교육", "강사양성"],
    path: "/suji",
    nextOpen: "2026년 5월 개강 예정",
    review: "실무에 바로 적용할 수 있어서 정말 좋았습니다.",
  },
  {
    key: "ulsan",
    name: "울산점",
    region: "울산광역시",
    courses: ["AI CEO과정", "AI실무과정", "차세대리더", "기업교육"],
    path: "/ulsan",
    nextOpen: "2026년 5월 개강 예정",
    review: "AI를 이렇게 쉽게 배울 수 있다니 놀랍습니다.",
  },
];

const services = [
  { icon: Target, title: "AI CEO 과정", desc: "경영자를 위한 AI 전략 수립과 의사결정 교육" },
  { icon: Monitor, title: "AI 실무 과정", desc: "현업에 바로 적용 가능한 AI 도구 활용법" },
  { icon: Building, title: "기업 맞춤 교육", desc: "조직 니즈에 맞는 커스터마이징 교육 설계" },
  { icon: Handshake, title: "1:1 컨설팅", desc: "개인·기업 맞춤 AI 도입 전략 컨설팅" },
];

const Index = () => {
  usePageTracking();

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#2C2C2C] overflow-x-hidden">
      <div className="relative z-10">
        {/* ── Hero ── */}
        <FadeIn delay={100}>
          <div className="text-center pt-16 px-5">
            <div className="flex items-center justify-center gap-3 mb-3">
              <img src={kaecLogo} alt="한국AI에듀센터" className="h-12 w-auto object-contain" />
            </div>
            <h1 className="text-[clamp(28px,5vw,42px)] font-extrabold tracking-tight mb-3 leading-tight text-[#1A1A1A]">
              한국AI에듀센터
            </h1>
            <div className="inline-flex items-center rounded-full border border-[#B8963F] px-6 py-1.5 mb-4">
              <span className="text-xs md:text-sm tracking-[0.08em] text-[#B8963F] font-semibold">
                Korea AI Education Center
              </span>
            </div>
            <p className="text-[15px] text-[#6B6B6B] mb-1.5">AI 교육의 새로운 기준</p>
            <p className="text-[13px] text-[#8A8A8A] max-w-[380px] mx-auto leading-relaxed">
              AI 공부, 여기서부터 시작하세요.<br />
              실무 중심 AI 교육으로 당신의 경쟁력을 높이세요.
            </p>
          </div>
        </FadeIn>

        {/* ── Stats ── */}
        <FadeIn delay={300}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-[680px] mx-auto mt-10 px-5">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="text-center py-5 px-2 bg-white rounded-2xl border border-[#E8E6E0] shadow-sm">
                  <Icon className="w-5 h-5 mx-auto mb-1.5 text-[#9A9A9A]" />
                  <div className="text-[clamp(18px,3vw,24px)] font-extrabold text-[#B8963F] mb-0.5">{s.number}</div>
                  <div className="text-[11px] text-[#7A7A7A]">{s.label}</div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* ── Branch Cards ── */}
        <FadeIn delay={500}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[740px] mx-auto mt-12 px-5">
            {branches.map((branch) => (
              <Link
                key={branch.key}
                to={branch.path}
                className="group relative overflow-hidden rounded-2xl border border-[#E8E6E0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#B8963F]/50"
              >
                {/* Image area */}
                <div className="h-[100px] flex items-center justify-center border-b border-[#E8E6E0] relative overflow-hidden bg-gradient-to-br from-[#F9F8F5] to-[#F0EFE8]">
                  <div className="absolute w-[120px] h-[120px] rounded-full -top-5 -right-5 bg-[#B8963F]/[0.05]" />
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#B8963F]/10 border border-[#B8963F]/20">
                    <MapPin className="w-5 h-5 text-[#B8963F]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-[22px] font-bold mb-1 text-[#1A1A1A]">{branch.name}</h3>
                  <p className="text-[13px] text-[#B8963F] mb-4">{branch.region}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {branch.courses.map((course) => (
                      <span
                        key={course}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-[#F5F5F0] border border-[#E8E6E0] text-[#6B6B6B]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-[12px] text-[#7A7A7A] mb-2">
                    <span className="text-[#B8963F]">▸</span>
                    {branch.nextOpen}
                  </div>

                  <p className="text-[12px] text-[#9A9A9A] italic mb-5 leading-relaxed">
                    "{branch.review}"
                  </p>

                  <div className="w-full py-3 rounded-xl text-center text-sm font-bold transition-all duration-300 bg-[#B8963F]/10 text-[#B8963F] group-hover:bg-[#B8963F] group-hover:text-white">
                    입장하기 →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </FadeIn>

        {/* ── Services ── */}
        <FadeIn delay={700}>
          <div className="max-w-[740px] mx-auto mt-16 px-5">
            <div className="text-center mb-7">
              <p className="text-[11px] font-bold text-[#B8963F] tracking-[0.12em] uppercase mb-2">Our Services</p>
              <h2 className="text-[22px] font-bold text-[#1A1A1A]">KAEC에서 할 수 있는 것들</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="bg-white rounded-2xl p-6 md:p-5 text-center border border-[#E8E6E0] shadow-sm hover:border-[#B8963F]/30 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
                  >
                    <Icon className="w-7 h-7 mx-auto mb-3 text-[#B8963F]" />
                    <h4 className="text-sm font-bold mb-2 text-[#2C2C2C]">{s.title}</h4>
                    <p className="text-[11px] text-[#7A7A7A] leading-relaxed">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* ── Footer ── */}
        <FadeIn delay={900}>
          <div className="mt-16 py-7 px-5 border-t border-[#E8E6E0] text-center">
            <Link
              to="/services"
              className="inline-block px-7 py-2.5 rounded-full border border-[#B8963F]/40 text-[#B8963F] text-[13px] font-semibold hover:bg-[#B8963F]/10 transition-colors mb-4"
            >
              전체 서비스 보기 →
            </Link>
            <div className="flex justify-center gap-6 mb-4">
              <span className="flex items-center gap-1.5 text-[12px] text-[#8A8A8A]">
                <Mail className="w-3.5 h-3.5" /> contact@kaec.ai
              </span>
              <span className="flex items-center gap-1.5 text-[12px] text-[#8A8A8A]">
                <MessageCircle className="w-3.5 h-3.5" /> 카카오톡 문의
              </span>
            </div>
            <p className="text-[11px] text-[#BFBFBF]">© 2026 한국AI에듀센터. All rights reserved.</p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Index;
