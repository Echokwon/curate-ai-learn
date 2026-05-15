import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Users,
  Building2,
  Star,
  BookOpen,
  Target,
  Monitor,
  Building,
  Handshake,
  Mail,
  MessageCircle,
} from "lucide-react";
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
    key: "ulsan",
    name: "울산점",
    region: "울산광역시",
    courses: ["AI CEO과정", "AI실무과정", "차세대리더", "기업교육"],
    path: "/ulsan",
    nextOpen: "2026년 5월 개강 예정",
    review: "AI를 이렇게 쉽게 배울 수 있다니 놀랍습니다.",
  },
  {
    key: "suji",
    name: "수지점",
    region: "경기 용인시 수지구",
    courses: ["AI CEO과정", "AI실무과정", "기업교육", "강사양성"],
    path: "/suji",
    nextOpen: "2026년 5월 개강 예정",
    review: "실무에 바로 적용할 수 있어서 정말 좋았습니다.",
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
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Ambient glow */}
      <div className="fixed top-[-30%] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(184,146,58,0.10)_0%,transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10">
        {/* ── Hero ── */}
        <FadeIn delay={100}>
          <div className="text-center pt-16 px-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img src={kaecLogo} alt="한국AI에듀센터" className="h-32 w-auto object-contain" />
            </div>
            <h1 className="text-[clamp(40px,6vw,64px)] font-black tracking-tight mb-4 leading-[1.1] text-foreground">
              한국AI에듀센터
            </h1>
            <div className="inline-flex items-center rounded-full border-2 border-primary px-7 py-2 mb-6">
              <span className="text-sm md:text-base tracking-[0.10em] text-primary font-bold">
                Korea AI Education Center
              </span>
            </div>
            <p className="text-[clamp(20px,2.2vw,26px)] font-semibold text-foreground mb-3">AI 교육의 새로운 기준</p>
            <p className="text-[clamp(16px,1.6vw,18px)] text-muted-foreground max-w-[560px] mx-auto leading-loose">
              AI 공부, 여기서부터 시작하세요.
              <br />
              실무 중심 AI 교육으로 당신의 경쟁력을 높이세요.
            </p>
          </div>
        </FadeIn>

        {/* ── Stats ── */}
        <FadeIn delay={300}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[820px] mx-auto mt-14 px-6">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="text-center py-7 px-3 bg-white rounded-2xl border border-border shadow-[0_4px_16px_rgba(184,146,58,0.06)]"
                >
                  <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-[clamp(28px,3.5vw,36px)] font-extrabold text-primary mb-1">{s.number}</div>
                  <div className="text-[13px] font-medium text-muted-foreground">{s.label}</div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* ── Branch Cards ── */}
        <FadeIn delay={500}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[840px] mx-auto mt-14 px-6">
            {branches.map((branch) => (
              <Link
                key={branch.key}
                to={branch.path}
                className="group relative overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_4px_20px_rgba(184,146,58,0.08)] transition-all duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(184,146,58,0.18)] hover:border-primary/50"
              >
                {/* Image area */}
                <div className="h-[110px] flex items-center justify-center border-b border-border relative overflow-hidden bg-secondary">
                  <div className="absolute w-[140px] h-[140px] rounded-full -top-6 -right-6 bg-primary/[0.08]" />
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/15 border border-primary/30">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="text-[28px] font-bold mb-1.5 text-foreground">{branch.name}</h3>
                  <p className="text-[15px] font-semibold text-primary mb-5">{branch.region}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {branch.courses.map((course) => (
                      <span
                        key={course}
                        className="text-[13px] px-3 py-1.5 rounded-full bg-[#F4EFE0] border border-border text-muted-foreground font-medium"
                      >
                        {course}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-[14px] text-muted-foreground font-medium mb-2">
                    <span className="text-primary">▸</span>
                    {branch.nextOpen}
                  </div>

                  <p className="text-[14px] text-muted-foreground italic mb-6 leading-relaxed">"{branch.review}"</p>

                  <div className="w-full py-3.5 rounded-xl text-center text-base font-bold transition-all duration-300 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white">
                    입장하기 →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </FadeIn>

        {/* ── Services ── */}
        <FadeIn delay={700}>
          <div className="max-w-[840px] mx-auto mt-20 px-6">
            <div className="text-center mb-9">
              <p className="text-[13px] font-bold text-primary tracking-[0.14em] uppercase mb-3">Our Services</p>
              <h2 className="text-[28px] md:text-[32px] font-bold text-foreground">KAEC에서 할 수 있는 것들</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="bg-white rounded-2xl p-6 text-center border border-border shadow-[0_4px_16px_rgba(184,146,58,0.06)] hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(184,146,58,0.14)] transition-all duration-300"
                  >
                    <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <h4 className="text-base font-bold mb-2 text-foreground">{s.title}</h4>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* ── Footer ── */}
        <FadeIn delay={900}>
          <div className="mt-20 py-9 px-5 border-t border-border text-center">
            <Link
              to="/services"
              className="inline-block px-8 py-3 rounded-full border-2 border-primary/50 text-primary text-[14px] font-bold hover:bg-primary/10 transition-colors mb-5"
            >
              전체 서비스 보기 →
            </Link>
            <div className="flex justify-center gap-7 mb-4 flex-wrap">
              <span className="flex items-center gap-2 text-[14px] text-muted-foreground font-medium">
                <Mail className="w-4 h-4" /> jjk2469@naver.com
              </span>
              <span className="flex items-center gap-2 text-[14px] text-muted-foreground font-medium">
                <MessageCircle className="w-4 h-4" /> 카카오톡 문의
              </span>
            </div>
            <p className="text-[13px] text-muted-foreground">© 2026 한국AI에듀센터. All rights reserved.</p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Index;
