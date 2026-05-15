import { Link } from "react-router-dom";
import {
  Video, Newspaper, BookOpen, Compass, Radio, Brain,
  Lightbulb, Grid3X3, PenTool, Megaphone, MessageSquare,
  ArrowRight, LayoutGrid,
} from "lucide-react";

const items = [
  { name: "영상 콘텐츠", href: "/categories", icon: Video },
  { name: "AI 로드맵", href: "/roadmap", icon: Compass },
  { name: "AI 추천", href: "/ai-recommendations", icon: Brain },
  { name: "AI 체험관", href: "/ai-playground", icon: Lightbulb },
  { name: "AI 도구 가이드", href: "/ai-tools-guide", icon: Grid3X3 },
  { name: "프롬프트 라이브러리", href: "/prompt-library", icon: PenTool },
  { name: "AI 뉴스", href: "/news", icon: Newspaper },
  { name: "블로그", href: "/blog", icon: BookOpen },
  { name: "AI 라디오", href: "/radio", icon: Radio },
  { name: "AI 마케팅", href: "/ai-marketing", icon: Megaphone },
  { name: "컨설팅", href: "/consulting", icon: MessageSquare },
  { name: "전체 서비스", href: "/services", icon: LayoutGrid },
];

export const ServicesPreviewSection = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container-kaec">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <LayoutGrid className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary tracking-wider uppercase">All Services</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">전체 서비스</h2>
            <p className="text-muted-foreground mt-2">
              한국AI에듀센터의 모든 기능을 한눈에 확인하세요.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
          >
            전체 보기
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {items.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-4 aspect-square hover:border-primary/40 hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs md:text-sm font-medium text-foreground text-center leading-tight line-clamp-2">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
