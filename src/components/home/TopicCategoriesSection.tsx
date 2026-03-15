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
  { icon: Lightbulb, label: "AI 기초", query: "purpose=학습", isNew: false },
  { icon: MessageSquare, label: "챗봇 활용", query: "tool=ChatGPT", isNew: false },
  { icon: Baby, label: "부모를 위한 AI", query: "purpose=학습&job=학생", isNew: true },
  { icon: ImageIcon, label: "이미지/영상 생성", query: "tool=이미지AI&tool=영상AI", isNew: false },
  { icon: Briefcase, label: "업무 활용", query: "purpose=업무", isNew: false },
  { icon: GraduationCap, label: "교육 활용", query: "job=교육자", isNew: false },
];

export const TopicCategoriesSection = () => {
  return (
    <section className="py-10 md:py-14 bg-secondary/30">
      <div className="container-kaec">
        <div className="flex items-end justify-between mb-8">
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
                className={`group relative flex flex-col items-center gap-2 p-4 md:p-5 rounded-xl border bg-card hover:shadow-md transition-all duration-200 ${
                  topic.isNew
                    ? "border-accent shadow-sm hover:border-accent/70"
                    : "border-border hover:border-accent/50"
                }`}
              >
                {topic.isNew && (
                  <Badge className="absolute -top-2 -right-2 bg-accent text-primary-foreground text-[10px] px-1.5 py-0.5">
                    NEW
                  </Badge>
                )}
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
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
