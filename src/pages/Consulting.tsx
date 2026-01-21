import { Layout } from "@/components/layout/Layout";
import { 
  GraduationCap, 
  Users, 
  Building2, 
  Landmark, 
  Mic, 
  User, 
  Building, 
  Share2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
  TrendingUp,
  MessageSquare,
  Calendar,
  Award,
  Edit
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useVisibleEducationRecords, useVisibleConsultingRecords } from "@/hooks/useRecords";

const Consulting = () => {
  const { data: educationRecords = [], isLoading: eduLoading } = useVisibleEducationRecords();
  const { data: consultingRecords = [], isLoading: conLoading } = useVisibleConsultingRecords();

  const educationPrograms = [
    {
      icon: GraduationCap,
      title: "초·중·고 학생 대상",
      titleEn: "K-12 AI Education",
      overview: "AI 시대를 살아갈 학생들에게 필요한 사고력, 질문력, AI 리터러시를 기릅니다.",
      recommended: ["AI에 관심 있는 학생", "창의적 문제해결 역량을 키우고 싶은 학생", "미래 진로 탐색 중인 학생"],
      goals: ["AI 도구 활용 능력 습득", "논리적 사고와 질문력 강화", "AI 윤리 의식 함양"],
      curriculum: ["AI 기초 개념과 원리", "ChatGPT 실습 및 프로젝트", "AI 윤리와 책임", "창작 프로젝트 발표"],
      outcomes: ["개인 AI 프로젝트 포트폴리오", "AI 활용 역량 인증서", "진로 탐색 보고서"]
    },
    {
      icon: Users,
      title: "일반인 대상",
      titleEn: "General Public AI Education",
      overview: "일상과 업무에서 AI를 실질적으로 활용할 수 있는 역량을 기릅니다.",
      recommended: ["AI 활용을 처음 시작하는 분", "업무 생산성을 높이고 싶은 분", "AI로 새로운 수익을 창출하고 싶은 분"],
      goals: ["AI 도구 기초 활용 능력", "업무·일상 적용 실습", "콘텐츠·수익 연결 전략"],
      curriculum: ["기초: AI 이해와 ChatGPT 입문", "심화: 업무 자동화와 프롬프트 설계", "실전: 콘텐츠 제작과 수익화"],
      outcomes: ["개인 맞춤 AI 활용 가이드", "업무 자동화 템플릿", "실습 결과물 포트폴리오"]
    },
    {
      icon: Building2,
      title: "기업체 직원 대상",
      titleEn: "Corporate AI Training",
      overview: "조직의 업무 생산성을 높이고, 부서별 AI 활용 역량을 표준화합니다.",
      recommended: ["AI 도입을 준비 중인 기업", "직원 생산성 향상이 필요한 조직", "디지털 전환을 추진 중인 기업"],
      goals: ["부서별 AI 활용 시나리오 수립", "보고서·기획·문서 자동화", "보안·윤리 가이드라인 이해"],
      curriculum: ["AI 업무 활용 기초", "부서별 맞춤 실습 (마케팅/인사/재무 등)", "보안·윤리 가이드라인", "성과 측정과 개선"],
      outcomes: ["부서별 프롬프트 라이브러리", "업무 자동화 SOP", "AI 활용 성과 보고서"]
    },
    {
      icon: Landmark,
      title: "공무원 대상",
      titleEn: "Public Sector AI Training",
      overview: "행정 업무의 효율성을 높이고, 공공 영역에서의 AI 윤리와 보안을 다룹니다.",
      recommended: ["행정 업무 효율화가 필요한 공무원", "AI 정책 담당자", "민원 응대 업무 담당자"],
      goals: ["행정 문서 작성 자동화", "민원 대응 효율화", "공공 AI 윤리·보안 이해"],
      curriculum: ["공공 AI 활용 개론", "문서·보고서 자동화 실습", "민원 대응 시나리오", "공공 AI 윤리와 보안"],
      outcomes: ["행정 문서 템플릿", "민원 응대 프롬프트", "부서 AI 활용 가이드"]
    },
    {
      icon: Mic,
      title: "강사 양성 / 창업·창직 지원",
      titleEn: "Instructor & Entrepreneur Program",
      overview: "AI 강사로 활동하거나 AI 기반 1인 비즈니스를 시작할 수 있도록 지원합니다.",
      recommended: ["AI 강사로 활동하고 싶은 분", "AI 기반 창업을 준비하는 분", "프리랜서·1인 기업을 꿈꾸는 분"],
      goals: ["AI 강의 커리큘럼 설계", "실습 중심 강의 운영 역량", "AI 기반 비즈니스 모델 수립"],
      curriculum: ["AI 강의 기획과 설계", "실습 운영과 피드백", "1인 비즈니스 모델 개발", "KAEC 인증 프로세스"],
      outcomes: ["개인 강의 커리큘럼", "KAEC 인증 강사 자격", "비즈니스 모델 캔버스"]
    }
  ];

  const consultingServices = [
    {
      icon: User,
      title: "개인 맞춤 AI 컨설팅",
      titleEn: "Personal AI Consulting",
      target: "취업 준비생, 공모전 준비자, 프리랜서, 1인 기업가",
      items: ["자기소개서·지원서 작성", "공모전·공모사업 제안서", "개인 업무 자동화"],
      details: [
        "AI 초안 작성 + 인간 스토리 강화",
        "표절·윤리 리스크 사전 점검",
        "개인 맞춤 프롬프트 설계",
        "반복 업무 자동화 시스템 구축"
      ],
      results: "단순 AI 출력이 아닌, 본인만의 강점이 담긴 결과물. 시간 절약과 품질 향상을 동시에."
    },
    {
      icon: Building,
      title: "조직·기관 AI 전환 컨설팅",
      titleEn: "Organizational AI Transformation",
      target: "기업, 공공기관, 비영리단체, 교육기관",
      items: ["AI 도입 진단", "맞춤 전략 수립", "실행 지원"],
      details: [
        "현재 업무 구조 분석 및 AI 적용 가능 영역 도출",
        "조직 맞춤 AI 전환 로드맵 설계",
        "교육 + 실행 병행 프로그램",
        "내부 프롬프트 가이드 및 표준화",
        "보안·윤리 기준 수립 지원"
      ],
      results: "도입에서 정착까지, 실제 업무에서 작동하는 AI 전환. 직원 역량과 조직 효율성 동시 향상."
    },
    {
      icon: Share2,
      title: "커뮤니티·미디어 운영 컨설팅",
      titleEn: "Community & Media Consulting",
      target: "소상공인, 크리에이터, 커뮤니티 운영자, 브랜드 담당자",
      items: ["SNS 채널 운영", "AI 콘텐츠 기획", "자동화 시스템"],
      details: [
        "밴드, 인스타그램, 페이스북, 카카오채널 등 채널별 전략",
        "AI 기반 콘텐츠 기획 및 제작",
        "자동 게시·관리 시스템 구축",
        "커뮤니티 성장 전략 수립",
        "KAEC 브랜드 연계 가능"
      ],
      results: "지속 가능한 콘텐츠 운영 체계. 시간은 줄이고, 도달과 참여는 높이는 시스템."
    }
  ];

  const funnelSteps = [
    { step: "01", title: "교육 참여", description: "AI 기초부터 실전까지, 체계적으로 배웁니다" },
    { step: "02", title: "실전 활용 경험", description: "배운 내용을 실제 업무와 프로젝트에 적용합니다" },
    { step: "03", title: "맞춤 컨설팅", description: "개인·조직의 상황에 맞는 전략을 수립합니다" },
    { step: "04", title: "성과·수익 창출", description: "측정 가능한 결과와 실질적 가치를 만듭니다" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace('.', '.');
  };

  return (
    <Layout>
      {/* Edit Button - Fixed Position */}
      <Link to="/cms" className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg rounded-full"
        >
          <Edit className="w-5 h-5 mr-2" />
          페이지 수정
        </Button>
      </Link>

      {/* Hero Section */}
      <section className="gradient-navy py-20 lg:py-28">
        <div className="container-kaec">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-accent font-medium mb-4 tracking-wide">
              EDUCATION & CONSULTING
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              AI를 배우고, 일하고,<br />직업으로 연결합니다
            </h1>
            <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              KAEC는 AI를 단순한 도구 사용법이 아닌, 
              실제 성과로 이어지는 실천 역량으로 다룹니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => scrollToSection('education-records')}
              >
                <Award className="w-5 h-5 mr-2" />
                교육 실적
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10"
                onClick={() => scrollToSection('consulting-records')}
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                컨설팅 실적
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Education Records Section */}
      <section id="education-records" className="py-20 lg:py-28 bg-secondary">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Education Records
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              교육 실적
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              KAEC가 진행한 다양한 AI 교육 프로그램을 확인하세요
            </p>
          </div>

          {eduLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-video w-full rounded-2xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : educationRecords.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              등록된 교육 실적이 없습니다.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {educationRecords.map((record) => (
                <div
                  key={record.id}
                  className="bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/30 hover:shadow-lg transition-all group"
                >
                  <div className="aspect-video relative overflow-hidden bg-muted">
                    <img
                      src={record.thumbnail_url || "/placeholder.svg"}
                      alt={record.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-accent text-accent-foreground">
                        {record.topic}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {record.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="w-4 h-4" />
                      {formatDate(record.date)}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {record.tags.map((tag, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Consulting Records Section */}
      <section id="consulting-records" className="py-20 lg:py-28 bg-background">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Consulting Records
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              컨설팅 실적
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              KAEC가 수행한 AI 컨설팅 프로젝트를 확인하세요
            </p>
          </div>

          {conLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-video w-full rounded-2xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : consultingRecords.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              등록된 컨설팅 실적이 없습니다.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {consultingRecords.map((record) => (
                <div
                  key={record.id}
                  className="bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/30 hover:shadow-lg transition-all group"
                >
                  <div className="aspect-video relative overflow-hidden bg-muted">
                    <img
                      src={record.thumbnail_url || "/placeholder.svg"}
                      alt={record.content}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-semibold text-foreground mb-2 line-clamp-2">
                      {record.content}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="w-4 h-4" />
                      {formatDate(record.date)}
                    </div>
                    {record.tags && record.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {record.tags.map((tag, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Education Programs Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Ⅰ. Education Programs
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              KAEC 교육 프로그램
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              대상별 맞춤 교육으로, AI 역량을 체계적으로 키웁니다
            </p>
          </div>

          <div className="space-y-8">
            {educationPrograms.map((program, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/30 transition-colors"
              >
                <div className="p-8 lg:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Header */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                        <program.icon className="w-8 h-8 text-accent" />
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-6">
                      {/* Title & Overview */}
                      <div>
                        <p className="text-sm text-accent font-medium mb-1">{program.titleEn}</p>
                        <h3 className="text-2xl font-bold text-foreground mb-3">{program.title}</h3>
                        <p className="text-muted-foreground">{program.overview}</p>
                      </div>

                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Recommended */}
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            이런 분께 추천합니다
                          </h4>
                          <ul className="space-y-2">
                            {program.recommended.map((item, i) => (
                              <li key={i} className="text-sm text-muted-foreground">• {item}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Goals */}
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                            <Target className="w-4 h-4 text-accent" />
                            교육 목표
                          </h4>
                          <ul className="space-y-2">
                            {program.goals.map((item, i) => (
                              <li key={i} className="text-sm text-muted-foreground">• {item}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Curriculum */}
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-accent" />
                            커리큘럼
                          </h4>
                          <ul className="space-y-2">
                            {program.curriculum.map((item, i) => (
                              <li key={i} className="text-sm text-muted-foreground">• {item}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Outcomes */}
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-accent" />
                            교육 결과
                          </h4>
                          <ul className="space-y-2">
                            {program.outcomes.map((item, i) => (
                              <li key={i} className="text-sm text-muted-foreground">• {item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting Services Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Ⅱ. Consulting Services
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              KAEC 컨설팅 프로그램
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              개인과 조직의 상황에 맞는 맞춤 전략을 제공합니다
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {consultingServices.map((service, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-8 hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-accent" />
                </div>
                
                <p className="text-sm text-accent font-medium mb-1">{service.titleEn}</p>
                <h3 className="text-xl font-bold text-foreground mb-4">{service.title}</h3>
                
                <div className="space-y-5">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">컨설팅 대상</h4>
                    <p className="text-sm text-muted-foreground">{service.target}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">주요 컨설팅 항목</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.items.map((item, i) => (
                        <span key={i} className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">세부 내용</h4>
                    <ul className="space-y-1.5">
                      {service.details.map((detail, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-2">기대 효과</h4>
                    <p className="text-sm text-muted-foreground">{service.results}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funnel Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Ⅲ. Education → Consulting Flow
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              교육에서 성과까지, 하나의 흐름으로
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              KAEC는 교육으로 신뢰를 만들고, 컨설팅으로 성과와 수익을 만듭니다
            </p>
          </div>

          <div className="relative">
            {/* Connection line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {funnelSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-card border border-border rounded-2xl p-8 text-center relative z-10 hover:border-accent/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground font-bold text-lg flex items-center justify-center mx-auto mb-4">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                  
                  {/* Arrow for mobile/tablet */}
                  {index < funnelSteps.length - 1 && (
                    <div className="flex justify-center py-4 lg:hidden">
                      <ArrowRight className="w-5 h-5 text-accent rotate-90 sm:rotate-0" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-accent/10 rounded-2xl">
              <Sparkles className="w-5 h-5 text-accent" />
              <p className="text-foreground font-medium">
                배움에서 끝나지 않습니다. 실제 변화와 성과로 이어집니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 gradient-navy">
        <div className="container-kaec">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              지금 시작하세요
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              AI 학습의 첫 걸음부터 실질적 성과까지, KAEC가 함께합니다
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link
              to="/contact?type=education"
              className="group bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-8 text-center hover:bg-white/20 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                <GraduationCap className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">교육 문의하기</h3>
              <p className="text-sm text-white/70">
                대상별 맞춤 교육 프로그램을 안내해드립니다
              </p>
            </Link>

            <Link
              to="/contact?type=consulting"
              className="group bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-8 text-center hover:bg-white/20 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                <MessageSquare className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">컨설팅 상담 신청</h3>
              <p className="text-sm text-white/70">
                개인·조직 맞춤 컨설팅을 상담해드립니다
              </p>
            </Link>

            <Link
              to="/contact?type=diagnosis"
              className="group bg-accent/20 backdrop-blur border border-accent/30 rounded-2xl p-8 text-center hover:bg-accent/30 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">무료 AI 활용 진단</h3>
              <p className="text-sm text-white/70">
                현재 AI 활용 수준을 무료로 진단해드립니다
              </p>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Consulting;
