import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, MessageCircleQuestion, Cpu, User, GraduationCap, Award, Target, Mic, Building2, Users, Presentation, BookOpen } from "lucide-react";
import instructorPhoto from "@/assets/instructor-kwon-jaejin.jpg";

const careers = [
  "(현) 바른질문연구소 대표",
  "(현) 한국AI에듀센터 대표",
  "(전) 삼성SDS 책임컨설턴트",
  "(전) 한국생산성본부 선임연구원",
  "(전) 교육컨설팅 및 IT 컨설팅 기업 임원",
  "다수의 기업·공공기관 교육 프로젝트 수행",
];

const expertise = [
  "바른질문 기반 사고력·문제해결 교육",
  "생성형 AI 활용 교육 (ChatGPT 등)",
  "기업 교육체계 수립 및 강사 양성",
  "리더십 및 커뮤니케이션 교육",
  "디지털 전환(DX) 및 AI 역량 향상",
];

const certifications = [
  "직업능력개발훈련교사 (교육학)",
  "AI활용지도사 1급",
  "프롬프트 엔지니어 전문가",
  "바른질문지도사® 자격 과정 운영",
  "다수의 교육/컨설팅 관련 자격 보유",
];

const activities = [
  {
    icon: Building2,
    title: "기업·공공 교육 파트너",
    desc: "삼성, LG, SK, 현대, 포스코, 공공기관 등 다수의 조직 대상 교육 및 컨설팅 수행",
  },
  {
    icon: Users,
    title: "교육 프로그램 개발",
    desc: "질문력 향상, 문제해결, AI 활용 등 실무 중심의 교육 프로그램 개발 및 보급",
  },
  {
    icon: Presentation,
    title: "강의 및 출강",
    desc: "전국 기업, 학교, 기관에서 연간 100회 이상 강의 및 워크숍 진행",
  },
  {
    icon: BookOpen,
    title: "저서 및 콘텐츠",
    desc: "질문과 AI 관련 도서 집필 및 온라인 교육 콘텐츠 다수 제작·운영",
  },
];

const topics = [
  { title: "바른질문과 생각의 힘", desc: "질문력 향상으로 문제해결력 높이기" },
  { title: "생성형 AI 실무 활용", desc: "ChatGPT 등 AI 도구를 업무에 적용하는 방법" },
  { title: "AI 시대의 리더십", desc: "디지털 전환 시대, 리더의 역할과 역량" },
  { title: "AI 강사 양성 전문 과정", desc: "AI 교육을 가르치는 전문 강사 되기" },
  { title: "미래 교육과 AI", desc: "교육의 미래와 AI 교육 트렌드" },
];

const Instructor = () => {
  const [activeProfile, setActiveProfile] = useState<"jaejin" | "mingu">("jaejin");
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>강사 소개 | 권재진 대표 - 한국AI에듀센터</title>
        <meta
          name="description"
          content="한국AI에듀센터 권재진 대표 - 바른질문연구소 대표. 질문과 AI 교육을 융합한 교육 전문가"
        />
        <link rel="canonical" href="https://kaec.kr/instructor" />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container-kaec flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[#C9A84C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>돌아가기</span>
          </Link>
          <span className="font-bold text-foreground">강사 소개</span>
          <div className="w-20" />
        </div>
      </header>

      {/* Hero - Profile */}
      <section className="bg-gradient-to-b from-[#0A1628] to-[#1A2438] py-16 md:py-20">
        <div className="container-kaec">
          {/* Profile Toggle */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <button
                onClick={() => setActiveProfile("jaejin")}
                className={`px-5 md:px-7 py-2.5 rounded-full text-sm md:text-base font-semibold transition-all ${
                  activeProfile === "jaejin"
                    ? "bg-[#C9A84C] text-[#0A1628] shadow-lg"
                    : "text-white/70 hover:text-white"
                }`}
              >
                권재진 대표
              </button>
              <button
                onClick={() => setActiveProfile("mingu")}
                className={`px-5 md:px-7 py-2.5 rounded-full text-sm md:text-base font-semibold transition-all ${
                  activeProfile === "mingu"
                    ? "bg-[#C9A84C] text-[#0A1628] shadow-lg"
                    : "text-white/70 hover:text-white"
                }`}
              >
                권민구 연구원
              </button>
            </div>
          </div>

          {activeProfile === "jaejin" ? (
            <div className="grid md:grid-cols-[320px_1fr] gap-8 md:gap-12 items-start animate-in fade-in duration-300">
              {/* Photo */}
              <div className="mx-auto md:mx-0">
                <div className="relative w-72 md:w-80 rounded-2xl overflow-hidden ring-4 ring-[#C9A84C]/30 shadow-2xl bg-[#0A1628]">
                  <img
                    src={instructorPhoto}
                    alt="권재진 대표"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              {/* Profile Info */}
              <div className="text-center md:text-left">
                <p className="text-[#C9A84C] text-sm md:text-base mb-3 font-medium">
                  바른 질문으로 바른 미래를 만듭니다
                </p>
                <div className="flex items-baseline justify-center md:justify-start gap-3 mb-4">
                  <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                    권재진
                  </h1>
                  <span className="text-xl md:text-2xl text-white/80 font-medium">대표</span>
                </div>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 mb-6 text-[#C9A84C] font-semibold">
                  <span>바른질문연구소 대표</span>
                  <span className="text-white/30">|</span>
                  <span>한국AI에듀센터 대표</span>
                </div>
                <p className="text-white/80 leading-relaxed mb-3 text-base md:text-lg">
                  질문과 AI 교육을 융합하여 개인과 조직의 성장을 돕는
                  <br className="hidden md:block" />
                  교육 전문가이자 기업·공공기관의 교육혁신 파트너로 활동하고 있습니다.
                </p>
                <p className="text-white/70 leading-relaxed text-sm md:text-base">
                  생성형 AI 시대에 필요한 질문력, 사고력, 활용 역량을 키워
                  <br className="hidden md:block" />
                  더 나은 미래 교육을 만들어 갑니다.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-[320px_1fr] gap-8 md:gap-12 items-start animate-in fade-in duration-300">
              {/* Photo placeholder */}
              <div className="mx-auto md:mx-0">
                <div className="relative w-72 md:w-80 aspect-[3/4] rounded-2xl overflow-hidden ring-4 ring-[#C9A84C]/30 shadow-2xl bg-gradient-to-br from-[#0A1628] to-[#1A2438] flex items-center justify-center">
                  <User className="w-28 h-28 text-[#C9A84C]/40" />
                </div>
              </div>

              {/* Profile Info */}
              <div className="text-center md:text-left">
                <p className="text-[#C9A84C] text-sm md:text-base mb-3 font-medium">
                  AI 기술과 교육의 다리를 놓습니다
                </p>
                <div className="flex items-baseline justify-center md:justify-start gap-3 mb-2 flex-wrap">
                  <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                    권민구
                  </h1>
                  <span className="text-xl md:text-2xl text-white/80 font-medium">
                    전임 연구원
                  </span>
                </div>
                <p className="text-sm md:text-base text-white/50 mb-5 italic">
                  Associate Research Engineer
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 mb-6 text-[#C9A84C] font-semibold">
                  <span>한국AI에듀센터 연구원</span>
                  <span className="text-white/30">|</span>
                  <span>AI 교육 콘텐츠 개발</span>
                </div>
                <p className="text-white/80 leading-relaxed mb-3 text-base md:text-lg">
                  생성형 AI 기술 연구와 교육 콘텐츠 개발을 담당하며,
                  <br className="hidden md:block" />
                  실무 현장에 적용 가능한 AI 솔루션을 설계하고 있습니다.
                </p>
                <p className="text-white/70 leading-relaxed text-sm md:text-base">
                  최신 AI 트렌드를 분석하고, 교육 프로그램과 플랫폼에
                  <br className="hidden md:block" />
                  기술적 깊이를 더하는 연구·개발 활동을 수행합니다.
                </p>
              </div>
            </div>
          )}

          {/* Two Brand Cards */}
          <div className="grid md:grid-cols-2 gap-4 mt-12">
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/15 flex items-center justify-center">
                  <MessageCircleQuestion className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">바른질문연구소</h3>
                  <p className="text-white/50 text-xs">Barun Question Institute</p>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-white/70">
                <li>• 바른질문® 프로그램 개발 및 보급</li>
                <li>• 사고력·문제해결력·의사소통 교육</li>
                <li>• 교사 및 강사 양성, 조직 교육 컨설팅</li>
              </ul>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/15 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">한국AI에듀센터</h3>
                  <p className="text-white/50 text-xs">Korea AI Education Center</p>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-white/70">
                <li>• 생성형 AI 활용 교육 및 실무 적용 과정 운영</li>
                <li>• 기업·공공기관·학교 대상 맞춤형 AI 교육</li>
                <li>• AI 강사 양성 및 교육 콘텐츠 개발</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Associate Researcher */}
      <section className="py-16 md:py-20 bg-background border-b border-border">
        <div className="container-kaec">
          <div className="grid md:grid-cols-[280px_1fr] gap-8 md:gap-12 items-start">
            {/* Photo placeholder */}
            <div className="mx-auto md:mx-0">
              <div className="relative w-64 md:w-72 aspect-[3/4] rounded-2xl overflow-hidden ring-4 ring-[#C9A84C]/30 shadow-xl bg-gradient-to-br from-[#0A1628] to-[#1A2438] flex items-center justify-center">
                <User className="w-24 h-24 text-[#C9A84C]/40" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="text-center md:text-left">
              <p className="text-[#C9A84C] text-sm md:text-base mb-3 font-medium">
                AI 기술과 교육의 다리를 놓습니다
              </p>
              <div className="flex items-baseline justify-center md:justify-start gap-3 mb-4 flex-wrap">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  권민구
                </h2>
                <span className="text-lg md:text-xl text-muted-foreground font-medium">
                  전임 연구원
                </span>
              </div>
              <p className="text-sm text-muted-foreground/80 mb-4 italic">
                Associate Research Engineer
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 mb-6 text-[#C9A84C] font-semibold">
                <span>한국AI에듀센터 연구원</span>
                <span className="text-muted-foreground/30">|</span>
                <span>AI 교육 콘텐츠 개발</span>
              </div>
              <p className="text-foreground/80 leading-relaxed mb-3 text-base md:text-lg">
                생성형 AI 기술 연구와 교육 콘텐츠 개발을 담당하며,
                <br className="hidden md:block" />
                실무 현장에 적용 가능한 AI 솔루션을 설계하고 있습니다.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                최신 AI 트렌드를 분석하고, 교육 프로그램과 플랫폼에
                <br className="hidden md:block" />
                기술적 깊이를 더하는 연구·개발 활동을 수행합니다.
              </p>

              {/* Mini info grid */}
              <div className="grid sm:grid-cols-3 gap-3 mt-8">
                <div className="rounded-lg border border-border bg-card p-4">
                  <p className="text-xs text-muted-foreground mb-1">전문 분야</p>
                  <p className="text-sm font-semibold text-foreground">
                    생성형 AI / 프롬프트 엔지니어링
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <p className="text-xs text-muted-foreground mb-1">담당 업무</p>
                  <p className="text-sm font-semibold text-foreground">
                    AI 콘텐츠 R&D / 플랫폼 개발
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <p className="text-xs text-muted-foreground mb-1">관심 영역</p>
                  <p className="text-sm font-semibold text-foreground">
                    AI 교육 자동화 / LLM 활용
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three columns: career / expertise / certs */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container-kaec grid md:grid-cols-3 gap-6">
          <ProfileCard icon={User} title="주요 경력" items={careers} />
          <ProfileCard icon={GraduationCap} title="전문 분야" items={expertise} />
          <ProfileCard icon={Award} title="자격 및 인증" items={certifications} />
        </div>
      </section>

      {/* Activities */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container-kaec">
          <div className="flex items-center gap-3 mb-8">
            <Target className="w-6 h-6 text-[#C9A84C]" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">주요 활동 및 성과</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {activities.map((a) => (
              <div
                key={a.title}
                className="rounded-xl border border-border bg-card p-6 hover:border-[#C9A84C]/40 hover:shadow-lg transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center mb-4">
                  <a.icon className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{a.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container-kaec">
          <div className="flex items-center gap-3 mb-8">
            <Mic className="w-6 h-6 text-[#C9A84C]" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">대표 강의/교육 주제</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {topics.map((t) => (
              <div
                key={t.title}
                className="rounded-xl border border-border bg-card p-5 text-center hover:border-[#C9A84C]/40 hover:shadow-md transition-all"
              >
                <h3 className="font-bold text-foreground mb-2 text-sm">{t.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0A1628]">
        <div className="container-kaec text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            교육 문의 및 강의 요청
          </h2>
          <p className="text-white/60 mb-8">
            기업·공공기관 맞춤형 AI 교육과 강의가 필요하신가요?
          </p>
          <Link
            to="/contact-select"
            className="inline-flex items-center gap-2 rounded-lg bg-[#C9A84C] text-[#0A1628] font-bold px-8 py-4 hover:bg-[#C9A84C]/90 transition-colors"
          >
            상담 문의하기
          </Link>
        </div>
      </section>
    </div>
  );
};

const ProfileCard = ({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof User;
  title: string;
  items: string[];
}) => (
  <div className="rounded-xl border border-border bg-card p-6">
    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
      <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center">
        <Icon className="w-5 h-5 text-[#C9A84C]" />
      </div>
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
    </div>
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
          <span className="text-[#C9A84C] mt-1">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Instructor;
