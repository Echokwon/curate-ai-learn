import { useParams, Link } from "react-router-dom";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { usePageTracking } from "@/hooks/useAnalytics";
import {
  ArrowLeft, Calendar, Users, CreditCard, Phone,
  Lightbulb, TrendingUp, Globe, UserCheck,
  CheckCircle2, Clock, MapPin, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReviewsList } from "@/components/reviews/ReviewsList";

interface CourseConfig {
  slug: string;
  title: string;
  subtitle: string;
  openDate: string;
  period: string;
  schedule: string;
  seats: string;
  totalWeeks: number;
  totalHours: string;
  time: string;
  location: string;
  features: { icon: React.ElementType; title: string; desc: string }[];
  curriculum: { week: number; date: string; topic: string; detail: string }[];
}

const courseConfigs: Record<string, CourseConfig> = {
  "ai-ceo": {
    slug: "ai-ceo",
    title: "AI CEO 최고위과정",
    subtitle: "비즈니스 모델 혁신과 AI 도입을 원하는 CEO를 위해 특별히 설계된 과정입니다.\n최신 생성형 AI 도구와 전략적 활용법을 체계적으로 학습하세요.",
    openDate: "2026년 05월 개강",
    period: "05월 ~ 08월",
    schedule: "매주 목요일",
    seats: "30명 (선착순 마감)",
    totalWeeks: 15,
    totalHours: "총 45시간",
    time: "PM 18:00 ~ 21:00",
    location: "한국AI에듀센터",
    features: [
      { icon: Lightbulb, title: "AI 혁신 리더십", desc: "ChatGPT, Claude, Gemini 등 최신 생성형 AI 도구를 마스터하고, 비즈니스 의사결정과 경영 전략에 즉시 적용하는 리더십을 배양합니다." },
      { icon: TrendingUp, title: "디지털 전환 마스터", desc: "기업의 AI 도입 로드맵 수립부터 실행까지. 실제 기업의 DX 성공 사례를 분석하고 우리 기업에 맞는 전략을 수립합니다." },
      { icon: Globe, title: "CEO 네트워킹", desc: "다양한 산업의 CEO 동문과의 강력한 네트워크. 워크샵과 네트워킹 프로그램을 통해 비즈니스 인사이트를 확장합니다." },
      { icon: UserCheck, title: "1:1 프리미엄 케어", desc: "AI 전문가들의 개인별 맞춤 멘토링과 컨설팅을 제공하며, 과정 수료 후에도 지속적인 기술 자문을 지원합니다." },
    ],
    curriculum: [
      { week: 1, date: "1주차", topic: "입학 OT & AI 비전 특강", detail: "과정 오리엔테이션 및 AI 트렌드 특강" },
      { week: 2, date: "2주차", topic: "GPT로 내 업무 혁신 시작하기", detail: "업무 비효율 발견 및 해결 프롬프트 제작 실습" },
      { week: 3, date: "3주차", topic: "AI에게 일 잘 시키는 기술", detail: "GPTs 설계 및 제작, Instructions 심화 실습" },
      { week: 4, date: "4주차", topic: "자료 분석부터 콘텐츠 생성까지", detail: "NotebookLM 자료 분석 및 AI Studio 콘텐츠 제작" },
      { week: 5, date: "5주차", topic: "AI 전문가 초청 특강", detail: "AI 에이전트, LLM 기술 트렌드" },
      { week: 6, date: "6주차", topic: "마케팅/기획/영업자료 90% 자동화", detail: "제안서 PPT 자동화 템플릿 제작 실습" },
      { week: 7, date: "7주차", topic: "매출/고객 이탈 예측모델 만들기", detail: "엑셀 데이터 분석 및 매출 예측 시뮬레이션" },
      { week: 8, date: "8주차", topic: "1박 2일 워크샵", detail: "네트워킹 워크샵 및 팀 빌딩" },
      { week: 9, date: "9주차", topic: "AI도입 ROI 계산과 사내 설득법", detail: "ROI 계산 템플릿 실습 및 설득 논리 개발" },
      { week: 10, date: "10주차", topic: "나만의 AI 비서 챗봇 만들기", detail: "AI 활용 맞춤형 비서 앱 완성" },
      { week: 11, date: "11주차", topic: "AI 기업 대표 초청 특강", detail: "AI 도입 성공 전략과 실패 회피법" },
      { week: 12, date: "12주차", topic: "AI 법무/보안 리스크 대응", detail: "보안 리스크 및 Local LLM 도입 전략" },
      { week: 13, date: "13주차", topic: "개인 AI 프로젝트 기획", detail: "비즈니스 적용 문제 선정 및 기획서 작성" },
      { week: 14, date: "14주차", topic: "개인 AI 프로젝트 구현 & 발표", detail: "프로젝트 완성, 발표 및 전문가 피드백" },
      { week: 15, date: "15주차", topic: "수료식 및 종강 파티 🎓", detail: "개인소감 발표 및 수료증 수여" },
    ],
  },
  "ai-practical": {
    slug: "ai-practical",
    title: "AI 실무 활용과정",
    subtitle: "현업에 바로 적용할 수 있는 실전 AI 활용 교육.\nAI 도구를 업무에 즉시 활용하는 방법을 배웁니다.",
    openDate: "2026년 05월 개강",
    period: "05월 ~ 07월",
    schedule: "매주 화요일",
    seats: "30명 (선착순 마감)",
    totalWeeks: 12,
    totalHours: "총 36시간",
    time: "PM 19:00 ~ 22:00",
    location: "한국AI에듀센터",
    features: [
      { icon: Lightbulb, title: "실무 중심 교육", desc: "이론보다 실습 위주. 배운 내용을 바로 업무에 적용할 수 있는 커리큘럼으로 구성됩니다." },
      { icon: TrendingUp, title: "AI 도구 마스터", desc: "ChatGPT, Claude, Midjourney 등 주요 AI 도구의 고급 활용법을 체계적으로 학습합니다." },
      { icon: Globe, title: "업무 자동화", desc: "반복 업무를 AI로 자동화하는 실전 노하우를 배우고, 업무 효율을 극대화합니다." },
      { icon: UserCheck, title: "포트폴리오 완성", desc: "과정 중 실무 프로젝트를 진행하여 AI 활용 포트폴리오를 완성합니다." },
    ],
    curriculum: [
      { week: 1, date: "1주차", topic: "AI 도구 총정리 & 실습 환경 설정", detail: "주요 AI 도구 소개 및 계정 설정" },
      { week: 2, date: "2주차", topic: "ChatGPT 고급 활용법", detail: "프롬프트 엔지니어링 심화" },
      { week: 3, date: "3주차", topic: "문서 작성 자동화", detail: "보고서, 기획서 AI 자동 생성" },
      { week: 4, date: "4주차", topic: "데이터 분석 with AI", detail: "엑셀 데이터 AI 분석 실습" },
      { week: 5, date: "5주차", topic: "AI 이미지/영상 제작", detail: "Midjourney, DALL-E 활용" },
      { week: 6, date: "6주차", topic: "마케팅 콘텐츠 자동화", detail: "SNS, 블로그, 뉴스레터 자동 생성" },
      { week: 7, date: "7주차", topic: "AI 기반 고객 서비스", detail: "챗봇 구축 및 고객 응대 자동화" },
      { week: 8, date: "8주차", topic: "업무 워크플로우 자동화", detail: "Zapier, Make 연동 실습" },
      { week: 9, date: "9주차", topic: "AI 프레젠테이션", detail: "AI 활용 발표자료 제작" },
      { week: 10, date: "10주차", topic: "AI 코딩 입문", detail: "바이브코딩으로 간단한 도구 만들기" },
      { week: 11, date: "11주차", topic: "개인 프로젝트 발표", detail: "실무 적용 프로젝트 완성 및 발표" },
      { week: 12, date: "12주차", topic: "수료식", detail: "수료증 수여 및 네트워킹" },
    ],
  },
  "corporate": {
    slug: "corporate",
    title: "기업 맞춤 AI교육",
    subtitle: "조직의 니즈에 맞는 커스터마이징 교육 프로그램.\n기업별 특화된 AI 도입과 활용 전략을 설계합니다.",
    openDate: "상시 운영",
    period: "기업 일정에 맞춰 조율",
    schedule: "협의 후 결정",
    seats: "기업별 맞춤 (10~50명)",
    totalWeeks: 0,
    totalHours: "맞춤 설계",
    time: "기업 일정에 맞춤",
    location: "기업 방문 또는 센터 교육",
    features: [
      { icon: Lightbulb, title: "맞춤 커리큘럼", desc: "기업의 산업군, 규모, 니즈에 맞춘 커스텀 교육 프로그램을 설계합니다." },
      { icon: TrendingUp, title: "실무 적용 중심", desc: "교육 직후 업무에 바로 적용할 수 있는 실전 중심 커리큘럼입니다." },
      { icon: Globe, title: "전사 디지털 전환", desc: "전 직원 대상 AI 리터러시 향상부터 임원 대상 전략 교육까지 지원합니다." },
      { icon: UserCheck, title: "사후 컨설팅", desc: "교육 후 AI 도입 실행 단계까지 전문 컨설턴트가 지속 지원합니다." },
    ],
    curriculum: [],
  },
  "instructor": {
    slug: "instructor",
    title: "AI 강사양성과정",
    subtitle: "AI 교육 전문 강사를 양성하는 과정입니다.\nAI 지식과 교수법을 동시에 습득하여 전문 강사로 성장하세요.",
    openDate: "2026년 06월 개강",
    period: "06월 ~ 09월",
    schedule: "매주 수요일",
    seats: "20명 (선착순 마감)",
    totalWeeks: 12,
    totalHours: "총 48시간",
    time: "PM 14:00 ~ 18:00",
    location: "한국AI에듀센터",
    features: [
      { icon: Lightbulb, title: "교수법 훈련", desc: "AI 교육 전문 교수법과 효과적인 강의 설계 방법을 체계적으로 학습합니다." },
      { icon: TrendingUp, title: "AI 전문 지식", desc: "생성형 AI 전반의 심화 지식을 습득하여 전문 강사로서의 역량을 갖춥니다." },
      { icon: Globe, title: "실습 강의 경험", desc: "모의 강의와 피드백을 통해 실전 강의 역량을 키웁니다." },
      { icon: UserCheck, title: "강사 네트워크", desc: "수료 후 KAEC 소속 강사로 활동할 수 있는 기회를 제공합니다." },
    ],
    curriculum: [
      { week: 1, date: "1주차", topic: "AI 교육 트렌드와 강사의 역할", detail: "AI 교육 시장 분석 및 강사 역량 모델" },
      { week: 2, date: "2주차", topic: "생성형 AI 심화 이해", detail: "LLM 원리, 주요 AI 도구 비교 분석" },
      { week: 3, date: "3주차", topic: "교육 설계 방법론", detail: "학습 목표 설정, 커리큘럼 구성법" },
      { week: 4, date: "4주차", topic: "프롬프트 엔지니어링 교수법", detail: "프롬프트 교육 실습 및 교안 작성" },
      { week: 5, date: "5주차", topic: "실습형 교육 설계", detail: "핸즈온 실습 과정 설계 및 운영법" },
      { week: 6, date: "6주차", topic: "AI 도구 교육 실전", detail: "ChatGPT, Claude, Gemini 교육법" },
      { week: 7, date: "7주차", topic: "기업 교육 설계", detail: "기업 맞춤 교육 프로그램 개발" },
      { week: 8, date: "8주차", topic: "교육 콘텐츠 제작", detail: "교안, 실습자료, 평가도구 제작" },
      { week: 9, date: "9주차", topic: "모의 강의 1차", detail: "30분 모의 강의 및 상호 피드백" },
      { week: 10, date: "10주차", topic: "모의 강의 2차", detail: "개선 반영 모의 강의 및 전문가 피드백" },
      { week: 11, date: "11주차", topic: "강사 포트폴리오 완성", detail: "이력서, 강의 제안서 작성" },
      { week: 12, date: "12주차", topic: "수료식 및 강사 등록", detail: "수료증 수여, KAEC 강사 등록 안내" },
    ],
  },
  "next-leader": {
    slug: "next-leader",
    title: "AI 차세대리더과정",
    subtitle: "미래 기술 트렌드를 선도하는 차세대 리더 양성 과정.\nAI 시대의 비즈니스 전략과 디지털 혁신 리더십을 학습합니다.",
    openDate: "2026년 05월 개강",
    period: "05월 ~ 08월",
    schedule: "매주 월요일",
    seats: "30명 (선착순 마감)",
    totalWeeks: 15,
    totalHours: "총 45시간",
    time: "PM 19:00 ~ 22:00",
    location: "한국AI에듀센터",
    features: [
      { icon: Lightbulb, title: "미래 리더십", desc: "AI 시대에 필요한 리더십 역량과 의사결정 능력을 체계적으로 개발합니다." },
      { icon: TrendingUp, title: "전략적 AI 활용", desc: "비즈니스 전략 수립에 AI를 활용하는 방법을 실전 사례를 통해 학습합니다." },
      { icon: Globe, title: "글로벌 트렌드", desc: "해외 AI 도입 사례와 글로벌 트렌드를 분석하여 시야를 확장합니다." },
      { icon: UserCheck, title: "멘토링 프로그램", desc: "현직 CEO 멘토와의 1:1 멘토링을 통해 실전 경영 감각을 키웁니다." },
    ],
    curriculum: [
      { week: 1, date: "1주차", topic: "AI 시대의 리더십 패러다임", detail: "디지털 전환과 리더의 역할 변화" },
      { week: 2, date: "2주차", topic: "생성형 AI 완전 정복", detail: "주요 AI 도구 실습 및 비교 분석" },
      { week: 3, date: "3주차", topic: "AI 기반 의사결정", detail: "데이터 분석과 AI 활용 전략 수립" },
      { week: 4, date: "4주차", topic: "디지털 마케팅 혁신", detail: "AI 마케팅 도구 활용 실습" },
      { week: 5, date: "5주차", topic: "CEO 초청 특강", detail: "성공적인 AI 도입 경험담" },
      { week: 6, date: "6주차", topic: "조직 혁신과 AI", detail: "AI 도입을 위한 조직 문화 변화 전략" },
      { week: 7, date: "7주차", topic: "AI 비즈니스 모델 설계", detail: "AI 기반 신사업 기회 발굴" },
      { week: 8, date: "8주차", topic: "워크샵 & 네트워킹", detail: "1박 2일 집중 워크샵" },
      { week: 9, date: "9주차", topic: "글로벌 AI 트렌드", detail: "해외 성공 사례 분석" },
      { week: 10, date: "10주차", topic: "AI 프로젝트 매니지먼트", detail: "AI 프로젝트 기획 및 관리법" },
      { week: 11, date: "11주차", topic: "AI 윤리와 거버넌스", detail: "AI 활용의 윤리적 고려사항" },
      { week: 12, date: "12주차", topic: "비즈니스 플랜 수립", detail: "AI 활용 사업 계획서 작성" },
      { week: 13, date: "13주차", topic: "프로젝트 멘토링", detail: "전문가 1:1 멘토링" },
      { week: 14, date: "14주차", topic: "최종 발표", detail: "비즈니스 플랜 발표 및 피드백" },
      { week: 15, date: "15주차", topic: "수료식 🎓", detail: "수료증 수여 및 동문 네트워크 가입" },
    ],
  },
};

// Map from BranchPage course titles to slugs
const courseSlugMap: Record<string, string> = {
  "AI CEO 최고위과정": "ai-ceo",
  "AI 실무 활용과정": "ai-practical",
  "기업 맞춤 AI교육": "corporate",
  "AI 강사양성과정": "instructor",
  "AI 차세대리더과정": "next-leader",
};

const CourseDetail = () => {
  usePageTracking();
  const { branch, courseSlug } = useParams<{ branch: string; courseSlug: string }>();
  const course = courseSlug ? courseConfigs[courseSlug] : null;
  const branchName = branch === "yongin" ? "용인점" : "울산점";

  if (!course) {
    return (
      <BranchLayout branchName={branchName}>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">과정 정보를 찾을 수 없습니다.</p>
            <Link to={`/${branch}`}>
              <Button variant="outline">← 지점 페이지로 돌아가기</Button>
            </Link>
          </div>
        </div>
      </BranchLayout>
    );
  }

  return (
    <BranchLayout branchName={branchName}>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-navy py-16 md:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/8 blur-[140px]" />
        </div>
        <div className="container-kaec relative text-center max-w-3xl mx-auto">
          <Badge className="bg-primary/10 text-primary border-primary/30 mb-6 text-sm px-4 py-1.5">
            모집중
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {course.title}
          </h1>
          <p className="text-sm text-white/40 mb-3">
            한국AI에듀센터 {branchName} · {course.subtitle.split("\n")[0]}
          </p>
          <p className="text-lg md:text-xl font-bold text-primary mb-8">
            {course.openDate}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-foreground hover:bg-primary/90 font-bold px-8"
              onClick={() => document.getElementById("curriculum")?.scrollIntoView({ behavior: "smooth" })}
            >
              커리큘럼 보기
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-primary/10 font-bold px-8"
              onClick={() => document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" })}
            >
              수강 문의
            </Button>
          </div>
        </div>
      </section>

      {/* Course Info Cards */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container-kaec">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="text-center p-5 rounded-xl bg-card border border-border">
              <Calendar className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-xs text-muted-foreground mb-1">교육기간</p>
              <p className="font-bold text-foreground text-sm">{course.period}</p>
              <p className="text-xs text-muted-foreground">{course.schedule}</p>
            </div>
            <div className="text-center p-5 rounded-xl bg-card border border-border">
              <Users className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-xs text-muted-foreground mb-1">모집인원</p>
              <p className="font-bold text-foreground text-sm">{course.seats}</p>
            </div>
            <div className="text-center p-5 rounded-xl bg-card border border-border">
              <Clock className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-xs text-muted-foreground mb-1">교육시간</p>
              <p className="font-bold text-foreground text-sm">{course.time}</p>
              <p className="text-xs text-muted-foreground">{course.totalHours}</p>
            </div>
            <div className="text-center p-5 rounded-xl bg-card border border-border">
              <MapPin className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-xs text-muted-foreground mb-1">교육장소</p>
              <p className="font-bold text-foreground text-sm">{course.location}</p>
              <p className="text-xs text-muted-foreground">{branchName}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container-kaec">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-primary tracking-[0.12em] uppercase mb-2">Core Features</p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">과정 핵심 특징</h2>
            <p className="text-muted-foreground mt-2 text-sm">체계적이고 실전적인 교육 프로그램을 소개합니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {course.features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="group flex gap-5 p-6 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-primary">0{i + 1}</span>
                      <h3 className="font-bold text-foreground">{f.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      {course.curriculum.length > 0 && (
        <section id="curriculum" className="py-16 md:py-20 bg-muted/30">
          <div className="container-kaec">
            <div className="text-center mb-12">
              <p className="text-xs font-bold text-primary tracking-[0.12em] uppercase mb-2">Curriculum</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">상세 커리큘럼</h2>
              <p className="text-muted-foreground mt-2 text-sm">
                총 {course.totalWeeks}주 과정 · {course.totalHours}
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium w-16">회차</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium">주제</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium hidden md:table-cell">세부내용</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.curriculum.map((item) => (
                      <tr key={item.week} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-xs font-bold">
                            {item.week}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium text-foreground">{item.topic}</td>
                        <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">{item.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                ℹ️ 학사일정 및 강의내용은 사정에 따라 일부 변경될 수 있습니다.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Course Reviews */}
      <section className="py-16 md:py-20 bg-secondary/30 border-t border-border">
        <div className="container-kaec">
          <ReviewsList
            branch={(branch as "yongin" | "ulsan") ?? "yongin"}
            courseSlug={course.slug}
            courseLabel={course.title}
          />
        </div>
      </section>

      {/* Inquiry CTA */}
      <section id="inquiry" className="py-16 md:py-20 gradient-navy">
        <div className="container-kaec text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            수강 문의
          </h2>
          <p className="text-white/60 mb-8">
            {course.title}에 대해 궁금하신 점이 있으시면 편하게 문의해주세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-primary text-foreground hover:bg-primary/90 font-bold px-8">
                <Phone className="w-4 h-4 mr-2" />
                문의하기
              </Button>
            </Link>
            <Link to={`/${branch}`}>
              <Button size="lg" variant="outline" className="border-primary/40 text-primary hover:bg-primary/10 font-bold px-8">
                <ArrowLeft className="w-4 h-4 mr-2" />
                지점 페이지로
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </BranchLayout>
  );
};

export { courseSlugMap };
export default CourseDetail;
