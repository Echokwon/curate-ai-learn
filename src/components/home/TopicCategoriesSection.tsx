import { Link } from "react-router-dom";
import {
  Lightbulb,
  MessageSquare,
  Baby,
  ImageIcon,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const topics = [
  { icon: Lightbulb, label: "AI 기초", query: "purpose=학습", isNew: false, gradient: "from-amber-500 to-orange-500" },
  { icon: MessageSquare, label: "챗봇 활용", query: "tool=ChatGPT", isNew: false, gradient: "from-blue-500 to-indigo-500" },
  { icon: Baby, label: "부모를 위한 AI", query: "job=부모/아이", isNew: true, gradient: "from-pink-500 to-rose-500" },
  { icon: ImageIcon, label: "이미지/영상 생성", query: "tool=이미지AI&tool=영상AI", isNew: false, gradient: "from-purple-500 to-violet-500" },
  { icon: Briefcase, label: "업무 활용", query: "purpose=업무", isNew: false, gradient: "from-emerald-500 to-teal-500" },
  { icon: GraduationCap, label: "교육 활용", query: "job=교육자", isNew: false, gradient: "from-cyan-500 to-blue-500" },
];

export const TopicCategoriesSection = () => {
  return (
    <section className="relative py-12 md:py-16 bg-secondary/30">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="container-kaec">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
              주제별 콘텐츠 탐색
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              관심 있는 주제를 선택하면 관련 영상을 바로 확인할 수 있어요
            </p>
          </div>
          <Link
            to="/categories"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors whitespace-nowrap hidden md:block"
          >
            전체 보기 →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <Link
                key={topic.label}
                to={`/categories?${topic.query}`}
                className={`gradient-border-card group relative flex flex-col items-center gap-3 p-5 md:p-6 rounded-xl border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 ${
                  topic.isNew
                    ? "border-accent/50 shadow-sm"
                    : "border-border"
                }`}
              >
                {topic.isNew && (
                  <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] px-2 py-0.5 animate-pulse-glow">
                    NEW
                  </Badge>
                )}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${topic.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-foreground text-center">
                  {topic.label}
                </span>
              </Link>
            );
          })}
        </div>
        <div className="mt-4 text-center md:hidden">
          <Link
            to="/categories"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            전체 보기 →
          </Link>
        </div>
      </div>
    </section>
  );
};
