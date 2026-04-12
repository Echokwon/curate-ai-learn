import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Users, Building2, Star, BookOpen, Target, Monitor, Building, Handshake, Mail, MessageCircle } from "lucide-react";
import { usePageTracking } from "@/hooks/useAnalytics";
import kaecLogo from "@/assets/kaec-logo-light.png";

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
    <div className="min-h-screen bg-[#1A1F2E] text-[#E8ECF2] overflow-x-hidden">
      {/* Ambient glow */}
      <div className="fixed top-[-30%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(201,168,76,0.04)_0%,transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10">
        {/* ── Hero ── */}
        <FadeIn delay={100}>
          <div className="text-center pt-14 px-5">
            <div className="flex items-center justify-center gap-3 mb-3">
              <img src={kaecLogo} alt="한국AI에듀센터" className="h-20 w-auto object-contain brightness-[1.8] contrast-[1.1]" />
            </div>
            <h1 className="text-[clamp(28px,5vw,42px)] font-extrabold tracking-tight mb-3 leading-tight text-white">
              한국AI에듀센터
            </h1>
            <div className="inline-flex items-center rounded-full border border-[#C9A84C] px-6 py-1.5 mb-4">
              <span className="text-xs md:text-sm tracking-[0.08em] text-[#C9A84C] font-semibold">
                Korea AI Education Center
              </span>
            </div>
            <p className="text-[15px] text-[#8896AB] mb-1.5">AI 교육의 새로운 기준</p>
            <p className="text-[13px] text-[#6B7A90] max-w-[380px] mx-auto leading-relaxed">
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
                <div key={s.label} className="text-center py-5 px-2 bg-[#232A3C] rounded-2xl border border-[#2E3750]">
                  <Icon className="w-5 h-5 mx-auto mb-1.5 text-[#6B7A90]" />
                  <div className="text-[clamp(18px,3vw,24px)] font-extrabold text-[#C9A84C] mb-0.5">{s.number}</div>
                  <div className="text-[11px] text-[#8896AB]">{s.label}</div>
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
                className="group relative overflow-hidden rounded-[20px] border border-[#2E3750] bg-gradient-to-br from-[#232A3C] to-[#1E2535] transition-all duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-[#C9A84C]/40"
              >
                {/* Image area */}
                <div className="h-[100px] flex items-center justify-center border-b border-[#2E3750] relative overflow-hidden bg-[#C9A84C]/[0.03]">
                  <div className="absolute w-[120px] h-[120px] rounded-full -top-5 -right-5 bg-[#C9A84C]/[0.04]" />
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#C9A84C]/15 border border-[#C9A84C]/25">
                    <MapPin className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-[22px] font-bold mb-1 text-white">{branch.name}</h3>
                  <p className="text-[13px] text-[#C9A84C] mb-4">{branch.region}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {branch.courses.map((course) => (
                      <span
                        key={course}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#8896AB]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-[12px] text-[#8896AB] mb-2">
                    <span className="text-[#C9A84C]">▸</span>
                    {branch.nextOpen}
                  </div>

                  <p className="text-[12px] text-[#6B7A90] italic mb-5 leading-relaxed">
                    "{branch.review}"
                  </p>

                  <div className="w-full py-3 rounded-xl text-center text-sm font-bold transition-all duration-300 bg-[#C9A84C]/15 text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#1A1F2E]">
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
              <p className="text-[11px] font-bold text-[#C9A84C] tracking-[0.12em] uppercase mb-2">Our Services</p>
              <h2 className="text-[22px] font-bold text-white">KAEC에서 할 수 있는 것들</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="bg-[#232A3C]/60 rounded-2xl p-6 md:p-5 text-center border border-[#2E3750] hover:border-[#C9A84C]/30 hover:-translate-y-0.5 hover:bg-[#232A3C] hover:shadow-md transition-all duration-300"
                  >
                    <Icon className="w-7 h-7 mx-auto mb-3 text-[#C9A84C]" />
                    <h4 className="text-sm font-bold mb-2 text-[#E8ECF2]">{s.title}</h4>
                    <p className="text-[11px] text-[#8896AB] leading-relaxed">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* ── Footer ── */}
        <FadeIn delay={900}>
          <div className="mt-16 py-7 px-5 border-t border-[#2E3750] text-center">
            <Link
              to="/services"
              className="inline-block px-7 py-2.5 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] text-[13px] font-semibold hover:bg-[#C9A84C]/10 transition-colors mb-4"
            >
              전체 서비스 보기 →
            </Link>
            <div className="flex justify-center gap-6 mb-4">
              <span className="flex items-center gap-1.5 text-[12px] text-[#6B7A90]">
                <Mail className="w-3.5 h-3.5" /> contact@kaec.ai
              </span>
              <span className="flex items-center gap-1.5 text-[12px] text-[#6B7A90]">
                <MessageCircle className="w-3.5 h-3.5" /> 카카오톡 문의
              </span>
            </div>
            <p className="text-[11px] text-[#4A566A]">© 2026 한국AI에듀센터. All rights reserved.</p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Index;
