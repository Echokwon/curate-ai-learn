import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  MessageCircleQuestion,
  Cpu,
  User,
  GraduationCap,
  Award,
  Target,
  Mic,
  Building2,
  Users,
  Presentation,
  BookOpen,
  Code2,
  Sparkles,
  FlaskConical,
  Layers,
  Database,
  Bot,
} from "lucide-react";
import instructorPhoto from "@/assets/optimized/instructor-kwon-jaejin.webp";
import minguPhoto from "@/assets/optimized/instructor-mingu.webp";

type ProfileKey = "jaejin" | "mingu";

interface ProfileData {
  name: string;
  role: string;
  roleEn?: string;
  tagline: string;
  affiliations: string[];
  bio: string[];
  careers: string[];
  expertise: string[];
  certifications: string[];
  certificationsTitle?: string;
  certificationsIcon?: typeof User;
  activities: { icon: typeof User; title: string; desc: string }[];
  topics: { title: string; desc: string }[];
}

const profiles: Record<ProfileKey, ProfileData> = {
  jaejin: {
    name: "권재진",
    role: "대표",
    tagline: "바른 질문으로 바른 미래를 만듭니다",
    affiliations: ["바른질문연구소 대표", "한국AI에듀센터 대표", "한국AI 창업·창직연구소 대표"],
    bio: [
      "질문과 AI 교육을 융합하여 개인과 조직의 성장을 돕는 교육 전문가이자 기업·공공기관의 교육혁신 파트너로 활동하고 있습니다.",
      "생성형 AI 시대에 필요한 질문력, 사고력, 활용 역량을 키워 더 나은 미래 교육을 만들어 갑니다.",
    ],
    careers: [
      "(현) 바른질문연구소 대표",
      "(현) 한국AI에듀센터 대표",
      "(전) 삼성SDS 책임컨설턴트",
      "(전) 한국생산성본부 선임연구원",
      "(전) 교육컨설팅 및 IT 컨설팅 기업 임원",
      "다수의 기업·공공기관 교육 프로젝트 수행",
    ],
    expertise: [
      "바른질문 기반 사고력·문제해결 교육",
      "생성형 AI 활용 교육 (ChatGPT 등)",
      "기업 교육체계 수립 및 강사 양성",
      "리더십 및 커뮤니케이션 교육",
      "디지털 전환(DX) 및 AI 역량 향상",
    ],
    certifications: [
      "직업능력개발훈련교사 (교육학)",
      "AI활용지도사 1급",
      "프롬프트 엔지니어 전문가",
      "바른질문지도사® 자격 과정 운영",
      "다수의 교육/컨설팅 관련 자격 보유",
    ],
    activities: [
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
    ],
    topics: [
      { title: "바른질문과 생각의 힘", desc: "질문력 향상으로 문제해결력 높이기" },
      { title: "생성형 AI 실무 활용", desc: "ChatGPT 등 AI 도구를 업무에 적용하는 방법" },
      { title: "AI 시대의 리더십", desc: "디지털 전환 시대, 리더의 역할과 역량" },
      { title: "AI 강사 양성 전문 과정", desc: "AI 교육을 가르치는 전문 강사 되기" },
      { title: "미래 교육과 AI", desc: "교육의 미래와 AI 교육 트렌드" },
    ],
  },
  mingu: {
    name: "권민구",
    role: "전임 연구원",
    roleEn: "Associate Research Engineer",
    tagline: "AI 기술과 교육의 다리를 놓습니다",
    affiliations: ["한국AI에듀센터 연구원", "AI 교육 콘텐츠 R&D"],
    bio: [
      "생성형 AI 기술 연구와 교육 콘텐츠 개발을 담당하며, 실무 현장에 적용 가능한 AI 솔루션을 설계하고 있습니다.",
      "최신 AI 트렌드를 분석하고, 교육 프로그램과 플랫폼에 기술적 깊이를 더하는 연구·개발 활동을 수행합니다.",
    ],
    careers: [
      "(현) 한국AI에듀센터 전임 연구원",
      "(현) AI 교육 콘텐츠 R&D 총괄",
      "#주요 프로젝트 경험",
      "● 태권도장 AI 웹플랫폼 개발 총괄 (진행 중)",
      "- 태권도장 운영 통합 AI 웹플랫폼 기획 및 개발 총괄",
      "- 수련생 관리·출결·학부모 소통 시스템 구축",
      "- AI 기반 문서·성장리포트 자동 생성 기능 개발",
      "- 카카오 알림톡 기반 자동 입·퇴실 알림 시스템 구축",
      "- 구독형 SaaS 구조 및 관리자 시스템 설계",
      "- PWA 기반 모바일 출결·셔틀관리 기능 개발",
      "● AI 기반 콘텐츠 기획 및 문제 해결",
      "- ChatGPT 교육 플랫폼 기획 (한국AI에듀센터)",
      "- AI 도서관 좌석 예약 시스템 제안",
      "- 생성형 AI 활용 아이디어 제안",
      "- 프롬프트 엔지니어링 분야별 설계",
      "● 서울예술가곡제 AI를 활용한 영상 제작",
      "● 영상디자인 및 3D 콘텐츠 제작 실습",
      "- 디지털 드로잉 → 콘셉트 기획 → 포트폴리오 영상 실습 수행",
      "- Cinema 4D, After Effects 중심의 3D 콘텐츠 및 모션그래픽 제작",
    ],
    expertise: [
      "생성형 AI / LLM 활용 연구",
      "프롬프트 엔지니어링 및 워크플로우 설계",
      "AI 기반 교육 콘텐츠 R&D",
      "AI 에이전트 및 자동화 시스템 구축",
      "교육용 AI 플랫폼 기획 및 개발 지원",
    ],
    certificationsTitle: "강의 경험",
    certificationsIcon: Mic,
    certifications: [
      "● 울산 종가집 도서관 특강 - AI 활용법 보조강사 참여",
      "● 인덕대 평생교육원 특강 - AI 활용법 보조강사 참여",
      "● 인덕대 방송메이크업학과 특강 - AI를 활용한 \"창의적 메이크업\" 보조강사 참여",
      "● 태권도장 AI 웹플랫폼 기능 강의",
      "● 청소년을 위한 AI 교육 강의",
    ],
    activities: [
      {
        icon: FlaskConical,
        title: "AI 기술 연구",
        desc: "최신 LLM·생성형 AI 동향을 분석하고 교육 현장에 적용 가능한 기술을 연구합니다",
      },
      {
        icon: Code2,
        title: "콘텐츠 R&D",
        desc: "AI 교육 콘텐츠와 실습 자료, 인터랙티브 학습 모듈을 기획·제작합니다",
      },
      {
        icon: Layers,
        title: "플랫폼 개발 지원",
        desc: "AI 교육 플랫폼의 기능 설계와 사용자 경험(UX) 개선에 기여합니다",
      },
      {
        icon: Bot,
        title: "AI 자동화 운영",
        desc: "프롬프트 기반 자동화 워크플로우와 AI 에이전트를 설계·운영합니다",
      },
    ],
    topics: [
      { title: "프롬프트 엔지니어링 실전", desc: "효과적인 프롬프트 설계와 최적화 기법" },
      { title: "LLM 활용 워크플로우", desc: "업무·교육에 LLM을 적용하는 실전 사례" },
      { title: "AI 콘텐츠 제작 자동화", desc: "AI로 학습 콘텐츠를 빠르게 만드는 방법" },
      { title: "노코드 AI 도구 활용", desc: "코딩 없이 AI 서비스를 만드는 방법" },
      { title: "AI 에이전트 설계 입문", desc: "업무를 자동화하는 AI 에이전트 만들기" },
    ],
  },
};

const Instructor = () => {
  const [activeProfile, setActiveProfile] = useState<ProfileKey>("jaejin");
  const data = profiles[activeProfile];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>강사 소개 | 한국AI에듀센터</title>
        <meta
          name="description"
          content="한국AI에듀센터 강사진 소개 - 권재진 대표, 권민구 전임 연구원. 질문과 AI 교육을 융합한 교육 전문가."
        />
        <link rel="canonical" href="https://kaec.kr/instructor" />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container-kaec flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>돌아가기</span>
          </Link>
          <span className="font-bold text-foreground">강사 소개</span>
          <div className="w-20" />
        </div>
      </header>

      {/* Hero - Profile */}
      <section className="bg-gradient-to-b from-background to-secondary py-16 md:py-20 border-b border-border">
        <div className="container-kaec">
          {/* Profile Toggle */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/70 border border-border backdrop-blur-md shadow-sm">
              <button
                onClick={() => setActiveProfile("jaejin")}
                className={`px-5 md:px-7 py-2.5 rounded-full text-sm md:text-base font-semibold transition-all ${
                  activeProfile === "jaejin"
                    ? "bg-primary text-white shadow-lg"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                권재진 대표
              </button>
              <button
                onClick={() => setActiveProfile("mingu")}
                className={`px-5 md:px-7 py-2.5 rounded-full text-sm md:text-base font-semibold transition-all ${
                  activeProfile === "mingu"
                    ? "bg-primary text-white shadow-lg"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                권민구 연구원
              </button>
            </div>
          </div>

          <div
            key={`hero-${activeProfile}`}
            className="grid md:grid-cols-[320px_1fr] gap-8 md:gap-12 items-start animate-profile-in"
          >
            {/* Photo */}
            <div className="mx-auto md:mx-0">
              {activeProfile === "jaejin" ? (
                <div className="relative w-72 md:w-80 rounded-2xl overflow-hidden ring-4 ring-primary/30 shadow-2xl bg-white">
                  <img
                    src={instructorPhoto}
                    width={728}
                    height={972}
                    decoding="async"
                    alt="권재진 대표"
                    className="w-full h-auto object-contain"
                  />
                </div>
              ) : (
                <div className="relative w-72 md:w-80 aspect-[728/972] rounded-2xl overflow-hidden ring-4 ring-primary/30 shadow-2xl bg-white">
                  <img
                    src={minguPhoto}
                    width={1023}
                    height={1537}
                    decoding="async"
                    alt="권민구 전임 연구원"
                    className="w-full h-full object-cover object-[center_15%]"
                  />
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="text-center md:text-left">
              <p className="text-primary text-sm md:text-base mb-3 font-medium">
                {data.tagline}
              </p>
              <div className="flex items-baseline justify-center md:justify-start gap-3 mb-2 flex-wrap">
                <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
                  {data.name}
                </h1>
                <span className="text-xl md:text-2xl text-foreground/70 font-medium">
                  {data.role}
                </span>
              </div>
              {data.roleEn && (
                <p className="text-sm md:text-base text-foreground/50 mb-5 italic">
                  {data.roleEn}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 mb-6 text-primary font-semibold">
                {data.affiliations.map((a, i) => (
                  <span key={a} className="flex items-center gap-3">
                    {i > 0 && <span className="text-foreground/30">|</span>}
                    <span>{a}</span>
                  </span>
                ))}
              </div>
              {data.bio.map((line, i) => (
                <p
                  key={i}
                  className={`leading-relaxed mb-3 ${
                    i === 0
                      ? "text-foreground/80 text-base md:text-lg"
                      : "text-foreground/65 text-sm md:text-base"
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* Context Cards */}
          <div key={`context-${activeProfile}`} className="animate-profile-in">
            {activeProfile === "jaejin" ? (
              <div className="grid md:grid-cols-3 gap-4 mt-12">
                <div className="rounded-xl border border-border bg-white/70 backdrop-blur-md p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center">
                      <MessageCircleQuestion className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-bold text-lg">바른질문연구소</h3>
                      <p className="text-foreground/50 text-xs">Barun Question Institute</p>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-sm text-foreground/75">
                    <li>• 바른질문® 프로그램 개발 및 보급</li>
                    <li>• 사고력·문제해결력·의사소통 교육</li>
                    <li>• 교사 및 강사 양성, 조직 교육 컨설팅</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-border bg-white/70 backdrop-blur-md p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center">
                      <Cpu className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-bold text-lg">한국AI에듀센터</h3>
                      <p className="text-foreground/50 text-xs">Korea AI Education Center</p>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-sm text-foreground/75">
                    <li>• 생성형 AI 활용 교육 및 실무 적용 과정 운영</li>
                    <li>• 기업·공공기관·학교 대상 맞춤형 AI 교육</li>
                    <li>• AI 강사 양성 및 교육 콘텐츠 개발</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-border bg-white/70 backdrop-blur-md p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-bold text-lg">한국AI 창업·창직연구소</h3>
                      <p className="text-foreground/50 text-xs">Korea AI Startup & Job Creation Lab</p>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-sm text-foreground/75">
                    <li>• AI 기반 창업·창직 모델 발굴 및 컨설팅</li>
                    <li>• 1인 기업·프리랜서를 위한 AI 활용 코칭</li>
                    <li>• 지역사회·청년·중장년 AI 창직 교육 운영</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-3 gap-4 mt-12">
                <div className="rounded-xl border border-border bg-white/70 backdrop-blur-md p-5">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Sparkles className="w-4 h-4" />
                    <p className="text-xs text-foreground/50">전문 분야</p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    생성형 AI / 프롬프트 엔지니어링
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-white/70 backdrop-blur-md p-5">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Database className="w-4 h-4" />
                    <p className="text-xs text-foreground/50">담당 업무</p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    AI 콘텐츠 R&D / 플랫폼 개발
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-white/70 backdrop-blur-md p-5">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Bot className="w-4 h-4" />
                    <p className="text-xs text-foreground/50">관심 영역</p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    AI 교육 자동화 / LLM 활용
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Three columns: career / expertise / certs */}
      <section className="py-16 md:py-20 bg-background">
        <div
          key={`info-${activeProfile}`}
          className="container-kaec grid md:grid-cols-3 gap-6 animate-profile-in"
        >
          <ProfileCard icon={User} title="주요 경력" items={data.careers} />
          <ProfileCard icon={GraduationCap} title="전문 분야" items={data.expertise} />
          <ProfileCard
            icon={data.certificationsIcon ?? Award}
            title={data.certificationsTitle ?? "자격 및 인증"}
            items={data.certifications}
          />
        </div>
      </section>

      {/* Activities */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container-kaec">
          <div className="flex items-center gap-3 mb-8">
            <Target className="w-6 h-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">주요 활동 및 성과</h2>
          </div>
          <div
            key={`activities-${activeProfile}`}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-profile-in"
          >
            {data.activities.map((a) => (
              <div
                key={a.title}
                className="rounded-xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <a.icon className="w-5 h-5 text-primary" />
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
            <Mic className="w-6 h-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">대표 강의/교육 주제</h2>
          </div>
          <div
            key={`topics-${activeProfile}`}
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 animate-profile-in"
          >
            {data.topics.map((t) => (
              <div
                key={t.title}
                className="rounded-xl border border-border bg-card p-5 text-center hover:border-primary/40 hover:shadow-md transition-all"
              >
                <h3 className="font-bold text-foreground mb-2 text-sm">{t.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-b from-secondary to-background border-t border-border">
        <div className="container-kaec text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            교육 문의 및 강의 요청
          </h2>
          <p className="text-foreground/60 mb-8">
            기업·공공기관 맞춤형 AI 교육과 강의가 필요하신가요?
          </p>
          <Link
            to="/contact-select"
            className="inline-flex items-center gap-2 rounded-lg bg-primary text-white font-bold px-8 py-4 hover:bg-primary/90 transition-colors shadow-lg"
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
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
    </div>
    <ul className="space-y-2.5">
      {items.map((item) => {
        if (item.startsWith("#")) {
          return (
            <li
              key={item}
              className="pt-3 first:pt-0 text-sm font-bold text-foreground flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>{item.slice(1)}</span>
            </li>
          );
        }
        return (
          <li key={item} className="flex gap-2 text-sm text-muted-foreground leading-relaxed pl-3.5">
            <span className="text-primary mt-1">•</span>
            <span>{item}</span>
          </li>
        );
      })}
    </ul>
  </div>
);

export default Instructor;
