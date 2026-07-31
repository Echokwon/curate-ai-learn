import { BranchLayout } from "@/components/layout/BranchLayout";
import { NewsSummarySection } from "@/components/home/NewsSummarySection";
import { CeoColumnSection } from "@/components/home/CeoColumnSection";
import { EnrollmentSection } from "@/components/home/EnrollmentSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";
import { useVisibleEducationRecords } from "@/hooks/useRecords";
import { useVisibleInfographics } from "@/hooks/useInfographics";
import { usePageTracking } from "@/hooks/useAnalytics";
import { ArrowRight, Crown, Briefcase, Building2, GraduationCap, Users, Award, Image as ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface BranchConfig {
  branchName: string;
  branchKey: "yongin" | "ulsan";
  location: string;
  courses: { title: string; desc: string; icon: React.ElementType; slug: string }[];
}

const branchConfigs: Record<string, BranchConfig> = {
  yongin: {
    branchName: "용인점",
    branchKey: "yongin",
    location: "경기 용인시",
    courses: [
      { title: "AI CEO 최고위과정", desc: "경영진을 위한 AI 전략 리더십 과정", icon: Crown, slug: "ai-ceo" },
      { title: "AI 실무 활용과정", desc: "현업에 바로 적용하는 AI 실무 교육", icon: Briefcase, slug: "ai-practical" },
      { title: "기업 맞춤 AI교육", desc: "기업별 특화된 AI 도입 교육 프로그램", icon: Building2, slug: "corporate" },
      { title: "AI 강사양성과정", desc: "AI 교육 전문 강사 양성 프로그램", icon: GraduationCap, slug: "instructor" },
    ],
  },
  ulsan: {
    branchName: "울산점",
    branchKey: "ulsan",
    location: "울산광역시",
    courses: [
      { title: "AI CEO 최고위과정", desc: "경영진을 위한 AI 전략 리더십 과정", icon: Crown, slug: "ai-ceo" },
      { title: "AI 실무 활용과정", desc: "현업에 바로 적용하는 AI 실무 교육", icon: Briefcase, slug: "ai-practical" },
      { title: "AI 차세대리더과정", desc: "미래 리더를 위한 AI 역량 강화 과정", icon: Users, slug: "next-leader" },
      { title: "기업 맞춤 AI교육", desc: "기업별 특화된 AI 도입 교육 프로그램", icon: Building2, slug: "corporate" },
    ],
  },
};

const BranchPage = ({ branch }: { branch: "yongin" | "ulsan" }) => {
  usePageTracking();
  const config = branchConfigs[branch];
  const { data: records = [], isLoading: recordsLoading } = useVisibleEducationRecords();
  const { data: infographics = [], isLoading: infoLoading } = useVisibleInfographics();

  return (
    <BranchLayout branchName={config.branchName}>
      {/* Hero */}
      <section
        className="relative overflow-hidden py-12 md:py-20 flex items-center"
        style={{ background: "linear-gradient(135deg, #EFEAE0 0%, #DCD3BF 100%)" }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary/12 blur-[120px] animate-float" />
          <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[140px] animate-float-delay" />
        </div>
        <div className="container-kaec relative text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary mb-6 text-sm font-semibold">
            <GraduationCap className="w-4 h-4" />
            Korea AI Education Center
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            한국AI에듀센터 <span className="text-primary">{config.branchName}</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            AI 교육의 새로운 기준
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-white hover:bg-primary/90 font-bold px-8 py-6"
              onClick={() => document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" })}
            >
              과정 살펴보기
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-primary/10 font-bold px-8 py-6"
              onClick={() => document.getElementById("enrollment")?.scrollIntoView({ behavior: "smooth" })}
            >
              교육 상담
            </Button>
            <Link to="/instructor">
              <Button
                size="lg"
                variant="outline"
                className="bg-white border-border text-foreground hover:bg-background font-bold px-8 py-6 shadow-sm"
              >
                강사 소개
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-16 md:py-24 bg-background">
        <div className="container-kaec">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-4">
            교육 과정
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            비즈니스 현장에서 바로 활용 가능한 AI 교육 프로그램
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.courses.map((course) => (
              <Link
                key={course.title}
                to={`/${branch}/course/${course.slug}`}
                className="group rounded-xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <course.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{course.desc}</p>
                <span className="text-sm font-semibold text-primary group-hover:underline">자세히 보기 →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <NewsSummarySection />

      {/* CEO Column */}
      <CeoColumnSection />

      {/* Education Records */}
      <section id="records" className="py-16 md:py-24 bg-background">
        <div className="container-kaec">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-4">
            교육 실적
          </h2>
          <p className="text-muted-foreground text-center mb-12">
            한국AI에듀센터의 교육 및 컨설팅 실적
          </p>

          {recordsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-48 rounded-xl" />
              ))}
            </div>
          ) : records.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {records.slice(0, 6).map((record) => (
                <div
                  key={record.id}
                  className="rounded-xl border border-border bg-card overflow-hidden hover:shadow-md transition-shadow"
                >
                  {record.thumbnail_url && (
                    <img
                      src={record.thumbnail_url}
                      alt={record.title}
                      className="w-full h-40 object-cover"
                    />
                  )}
                  <div className="p-5">
                    <p className="text-xs text-muted-foreground mb-2">{record.date}</p>
                    <h3 className="font-bold text-foreground mb-1 line-clamp-2">{record.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{record.description}</p>
                    {record.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {record.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-[10px]">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Award className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">교육 실적이 준비 중입니다.</p>
            </div>
          )}
        </div>
      </section>


      {/* AI Infographics Gallery */}
      <section id="infographics" className="py-16 md:py-24 bg-secondary/30">
        <div className="container-kaec">
          <div className="flex items-center justify-center gap-2 mb-3">
            <ImageIcon className="w-5 h-5 text-primary" />
            <span className="text-sm font-bold text-primary tracking-wider uppercase">AI Infographics</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-4">
            AI 인포그래픽스 갤러리
          </h2>
          <p className="text-muted-foreground text-center mb-12">
            AI를 활용해 직접 제작한 인포그래픽 모음
          </p>

          {infoLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-64 rounded-xl" />
              ))}
            </div>
          ) : infographics.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {infographics.map((item) => (
                <a
                  key={item.id}
                  href={item.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg hover:border-primary/40 transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-foreground mb-1 line-clamp-1">{item.title}</h3>
                    {item.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <ImageIcon className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">인포그래픽이 곧 업데이트될 예정입니다.</p>
            </div>
          )}
        </div>
      </section>

      {/* Reviews */}
      {/* All Services */}
      <ServicesPreviewSection />

      {/* Reviews */}
      <ReviewsSection branch={config.branchKey} branchLabel={config.branchName} />

      {/* Enrollment */}
      <EnrollmentSection />
    </BranchLayout>
  );
};

export default BranchPage;
