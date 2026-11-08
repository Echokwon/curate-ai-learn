import { useParams, Link } from "react-router-dom";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { usePageTracking } from "@/hooks/useAnalytics";
import {
  ArrowLeft,
  Calendar,
  Users,
  Phone,
  Lightbulb,
  TrendingUp,
  Globe,
  UserCheck,
  Clock,
  MapPin,
  BookOpen,
  Sparkles,
  Award,
  Bot,
  Rocket,
  Star,
  Target,
  Zap,
  Heart,
  Shield,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReviewsList } from "@/components/reviews/ReviewsList";
import { useCourseBySlug } from "@/hooks/useCourses";
import { Skeleton } from "@/components/ui/skeleton";
import "@/styles/kaec-directory.css";

const iconMap: Record<string, LucideIcon> = {
  Lightbulb,
  TrendingUp,
  Globe,
  UserCheck,
  Calendar,
  Users,
  Phone,
  Clock,
  MapPin,
  BookOpen,
  Sparkles,
  Award,
  Bot,
  Rocket,
  Star,
  Target,
  Zap,
  Heart,
  Shield,
};

// Kept for backward compatibility with BranchPage links
const courseSlugMap: Record<string, string> = {
  "AI CEO 최고위과정": "ai-ceo",
  "AI 실무 활용과정": "ai-practical",
  "기업 맞춤 AI교육": "corporate",
  "AI 강사양성과정": "instructor",
  "AI 차세대리더과정": "next-leader",
};

const CourseDetail = () => {
  usePageTracking();
  const { courseSlug } = useParams<{ courseSlug: string }>();
  const branchName = "";
  const { data: course, isLoading } = useCourseBySlug(courseSlug);

  if (isLoading) {
    return (
      <BranchLayout branchName={branchName}>
        <div className="container-kaec py-20 space-y-6">
          <Skeleton className="h-12 w-2/3 mx-auto" />
          <Skeleton className="h-6 w-1/2 mx-auto" />
          <Skeleton className="h-64 w-full" />
        </div>
      </BranchLayout>
    );
  }

  if (!course) {
    return (
      <BranchLayout branchName={branchName}>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              과정 정보를 찾을 수 없습니다.
            </p>
            <Link to="/">
              <Button variant="outline">← 교육 과정으로 돌아가기</Button>
            </Link>
          </div>
        </div>
      </BranchLayout>
    );
  }

  return (
    <BranchLayout branchName={branchName}>
      <div className="kaec-directory kaec-course-detail">
        {/* Hero */}
        <section className="relative overflow-hidden gradient-navy kaec-course-hero py-16 md:py-24">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary/10 blur-[120px]" />
            <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/8 blur-[140px]" />
          </div>
          <div className="container-kaec relative text-center max-w-3xl mx-auto">
            <p className="kaec-course-eyebrow">
              KAEC PROGRAMS / LEARNING THAT MATTERS
            </p>
            <Badge className="bg-primary/10 text-primary border-primary/30 mb-6 text-sm px-4 py-1.5">
              모집중
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {course.title}
            </h1>
            <p className="text-sm text-white/40 mb-3">
              한국AI에듀센터 · {course.subtitle.split("\n")[0]}
            </p>
            <p className="text-lg md:text-xl font-bold text-primary mb-8">
              {course.open_date}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8"
                onClick={() =>
                  document
                    .getElementById("curriculum")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                커리큘럼 보기
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/40 text-primary hover:bg-primary/10 font-bold px-8"
                onClick={() =>
                  document
                    .getElementById("inquiry")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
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
                <p className="font-bold text-foreground text-sm">
                  {course.period}
                </p>
                <p className="text-xs text-muted-foreground">
                  {course.schedule}
                </p>
              </div>
              <div className="text-center p-5 rounded-xl bg-card border border-border">
                <Users className="w-5 h-5 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground mb-1">모집인원</p>
                <p className="font-bold text-foreground text-sm">
                  {course.seats}
                </p>
              </div>
              <div className="text-center p-5 rounded-xl bg-card border border-border">
                <Clock className="w-5 h-5 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground mb-1">교육시간</p>
                <p className="font-bold text-foreground text-sm">
                  {course.time}
                </p>
                <p className="text-xs text-muted-foreground">
                  {course.total_hours}
                </p>
              </div>
              <div className="text-center p-5 rounded-xl bg-card border border-border">
                <MapPin className="w-5 h-5 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground mb-1">교육장소</p>
                <p className="font-bold text-foreground text-sm">
                  {course.location}
                </p>
                <p className="text-xs text-muted-foreground">한국AI에듀센터</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Features */}
        {course.features.length > 0 && (
          <section className="py-16 md:py-20 bg-background">
            <div className="container-kaec">
              <div className="text-center mb-12">
                <p className="text-xs font-bold text-primary tracking-[0.12em] uppercase mb-2">
                  Core Features
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  과정 핵심 특징
                </h2>
                <p className="text-muted-foreground mt-2 text-sm">
                  체계적이고 실전적인 교육 프로그램을 소개합니다.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {course.features.map((f, i) => {
                  const Icon = iconMap[f.icon] ?? Lightbulb;
                  return (
                    <div
                      key={i}
                      className="group flex gap-5 p-6 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all"
                    >
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold text-primary">
                            0{i + 1}
                          </span>
                          <h3 className="font-bold text-foreground">
                            {f.title}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Curriculum */}
        {course.curriculum.length > 0 && (
          <section id="curriculum" className="py-16 md:py-20 bg-muted/30">
            <div className="container-kaec">
              <div className="text-center mb-12">
                <p className="text-xs font-bold text-primary tracking-[0.12em] uppercase mb-2">
                  Curriculum
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  상세 커리큘럼
                </h2>
                <p className="text-muted-foreground mt-2 text-sm">
                  총 {course.total_weeks}주 과정 · {course.total_hours}
                </p>
              </div>
              <div className="max-w-3xl mx-auto">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium w-16">
                          회차
                        </th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                          주제
                        </th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium hidden md:table-cell">
                          세부내용
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {course.curriculum.map((item) => (
                        <tr
                          key={item.week}
                          className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-xs font-bold">
                              {item.week}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-medium text-foreground">
                            {item.topic}
                          </td>
                          <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">
                            {item.detail}
                          </td>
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
              branch="ulsan"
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
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  문의하기
                </Button>
              </Link>
              <Link to="/">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/40 text-primary hover:bg-primary/10 font-bold px-8"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  교육 과정으로
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </BranchLayout>
  );
};

export { courseSlugMap };
export default CourseDetail;
