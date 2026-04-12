import { Crown, Briefcase, Rocket, Building2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const courses = [
  {
    icon: Crown,
    title: "AI CEO 최고위과정",
    description: "경영진을 위한 AI 전략 수립과 의사결정 역량 강화 과정",
    color: "from-amber-500/20 to-yellow-500/10",
    borderColor: "hover:border-gold/50",
    to: "/courses/ceo",
  },
  {
    icon: Briefcase,
    title: "AI 실무 활용과정",
    description: "현업에서 바로 적용 가능한 AI 도구 활용 및 업무 자동화 과정",
    color: "from-blue-500/20 to-indigo-500/10",
    borderColor: "hover:border-blue-400/50",
    to: "/courses/practical",
  },
  {
    icon: Rocket,
    title: "AI 차세대리더과정",
    description: "미래 리더를 위한 AI 기획·관리 역량과 혁신 마인드셋 교육",
    color: "from-violet-500/20 to-purple-500/10",
    borderColor: "hover:border-violet-400/50",
    to: "/courses/leader",
  },
  {
    icon: Building2,
    title: "기업 맞춤 AI교육",
    description: "기업별 니즈에 맞춘 커스텀 AI 교육 프로그램 설계 및 운영",
    color: "from-emerald-500/20 to-teal-500/10",
    borderColor: "hover:border-emerald-400/50",
    to: "/contact",
  },
];

export const CourseCardsSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container-kaec">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            교육 과정 안내
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            수준과 목적에 맞는 AI 교육을 선택하세요
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <Link
                key={course.title}
                to={course.to}
                className={`group relative flex flex-col p-6 md:p-8 rounded-2xl border border-border bg-gradient-to-br ${course.color} ${course.borderColor} transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
              >
                <div className="w-14 h-14 rounded-xl bg-background/80 border border-border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-foreground" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {course.description}
                </p>
                <div className="flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-gold transition-colors">
                  자세히 보기
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
