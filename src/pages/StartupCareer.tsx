import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Rocket,
  Briefcase,
  GraduationCap,
  Users,
  Lightbulb,
  TrendingUp,
  Globe,
  Network,
  Target,
  Sparkles,
  Building2,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const StartupCareer = () => {
  const programs = [
    {
      icon: GraduationCap,
      title: "생성형 AI 창업 교육",
      description:
        "ChatGPT, 이미지 생성 등 최신 생성형 AI 도구를 활용한 비즈니스 모델 개발과 실전 창업 역량을 키웁니다.",
    },
    {
      icon: Briefcase,
      title: "커리어 재설계(창직) 워크숍",
      description:
        "기존 경력과 AI를 결합해 새로운 직업을 설계합니다. 중·장년의 경험이 곧 경쟁력이 됩니다.",
    },
    {
      icon: Lightbulb,
      title: "비즈니스 모델 및 시장 진입 컨설팅",
      description:
        "아이디어를 실현 가능한 비즈니스로 발전시키고, 시장 진입 전략을 함께 수립합니다.",
    },
    {
      icon: TrendingUp,
      title: "AI 창업 인큐베이팅 & 멘토링",
      description:
        "초기 창업팀을 위한 집중 지원 프로그램. 전문가 멘토링과 네트워크 연결을 제공합니다.",
    },
    {
      icon: Globe,
      title: "온·오프라인 블렌디드 플랫폼",
      description:
        "시간과 장소에 구애받지 않는 학습 환경. 온라인 콘텐츠와 오프라인 실습을 결합합니다.",
    },
    {
      icon: Network,
      title: "커뮤니티 & 세대 융합 네트워크",
      description:
        "청년과 중·장년이 함께 배우고 협업하는 커뮤니티. 세대를 넘는 시너지를 창출합니다.",
    },
  ];

  const targetAudiences = [
    {
      icon: Rocket,
      title: "청년 예비창업자",
      description: "AI 시대의 새로운 사업 기회를 찾는 청년",
    },
    {
      icon: Users,
      title: "중·장년 커리어 전환자",
      description: "축적된 경험을 AI와 결합해 새 직업을 만들고 싶은 분",
    },
    {
      icon: Sparkles,
      title: "AI 기반 창업/창직 관심자",
      description: "AI를 활용한 비즈니스에 관심 있는 모든 분",
    },
    {
      icon: Building2,
      title: "지자체·기관 담당자",
      description: "지역 AI 창업 생태계 구축을 계획하는 공공기관",
    },
  ];

  const expectedEffects = [
    {
      icon: Lightbulb,
      title: "새로운 직업과 비즈니스 창출",
      description: "AI 기반의 혁신적인 일자리와 사업 모델 탄생",
    },
    {
      icon: GraduationCap,
      title: "AI 인재 저변 확대",
      description: "다양한 세대가 AI를 활용할 수 있는 역량 확보",
    },
    {
      icon: HeartHandshake,
      title: "세대 융합형 창업 생태계",
      description: "청년의 기술력과 중·장년의 경험이 만나는 협력 구조",
    },
    {
      icon: Target,
      title: "삶의 질 향상",
      description: "자기주도적 커리어 설계를 통한 개인 만족도 증가",
    },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout>
      {/* Section 1: Hero */}
      <section className="gradient-navy py-20 lg:py-28">
        <div className="container-kaec">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-accent/20 text-accent border-accent/30 mb-6">
              한국AI 창업·창직연구소
            </Badge>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
              AI로, 당신의 일을
              <br />
              직접 만드세요
            </h1>
            <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              한국AI 창업·창직연구소는
              <br />
              청년과 중·장년 모두가 AI를 활용해
              <br />
              새로운 비즈니스와 직업을 설계하도록 돕는 플랫폼입니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => scrollToSection("programs")}
              >
                <Rocket className="w-5 h-5 mr-2" />
                창업·창직 프로그램 알아보기
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <Link to="/contact?type=startup">무료 상담 신청</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 창업 vs 창직 */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-kaec">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Startup vs Career Creation
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              창업과 창직, 무엇이 다른가요?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* 창업 */}
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Rocket className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl text-primary">창업</CardTitle>
                <p className="text-sm text-muted-foreground">Startup</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      AI 기반 비즈니스 모델 개발
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      스타트업 창업 및 사업화
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      주요 대상: 청년 예비창업자
                    </span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-border">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    청년 중심
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* 창직 */}
            <Card className="border-2 border-accent/20 hover:border-accent/40 transition-colors">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-2xl text-accent">창직</CardTitle>
                <p className="text-sm text-muted-foreground">Career Creation</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      기존 경력 기반 새로운 직업 설계
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      AI와 경험의 융합
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      주요 대상: 중·장년 커리어 전환자
                    </span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-border">
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    중·장년 중심
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 강조 문구 */}
          <div className="mt-16 text-center">
            <blockquote className="text-xl lg:text-2xl font-medium text-foreground max-w-3xl mx-auto leading-relaxed">
              "AI 시대에는 일자리를 찾는 것이 아니라,
              <br />
              <span className="text-primary">스스로 일을 설계하는 사람</span>이
              경쟁력을 갖습니다."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Section 3: 핵심 프로그램 */}
      <section id="programs" className="py-20 lg:py-28 bg-background">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Core Programs
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              핵심 프로그램
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              창업부터 창직까지, 단계별 맞춤 프로그램을 제공합니다
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="group hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <program.icon className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {program.description}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-accent hover:text-accent/80 p-0 h-auto"
                    asChild
                  >
                    <Link to="/contact?type=startup">
                      자세히 보기
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: 추천 대상 */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Who Should Join
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              이런 분들께 추천합니다
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetAudiences.map((audience, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <audience.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {audience.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: 기대 효과 */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Expected Outcomes
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              기대 효과
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {expectedEffects.map((effect, index) => (
              <div
                key={index}
                className="text-center p-6"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <effect.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {effect.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {effect.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: CTA */}
      <section className="py-20 lg:py-28 gradient-navy">
        <div className="container-kaec">
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="w-12 h-12 text-accent mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              지금, AI로 당신의 일을 설계하세요.
            </h2>
            <p className="text-lg text-white/80 mb-8">
              한국AI 창업·창직연구소가 함께합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                asChild
              >
                <Link to="/contact?type=startup">
                  <Rocket className="w-5 h-5 mr-2" />
                  창업·창직 상담 신청
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <Link to="/contact?type=program">프로그램 문의하기</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default StartupCareer;
