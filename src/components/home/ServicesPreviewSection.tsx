import { Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowRight, LayoutGrid,
} from "lucide-react";
import { allServices } from "@/data/services";
import { trackServiceClick } from "@/hooks/useAnalytics";

// Curate 12 highlight items for branch pages
const HIGHLIGHT_HREFS = [
  "/categories", "/roadmap", "/ai-recommendations",
  "/ai-playground", "/ai-tools-guide", "/prompt-library",
  "/news", "/blog", "/radio",
  "/ai-marketing", "/consulting", "/startup",
];
const items = HIGHLIGHT_HREFS
  .map((href) => allServices.find((s) => s.href === href)!)
  .filter(Boolean);

export const ServicesPreviewSection = () => {
  const [_expanded] = useState(false);

  const handleClick = (href: string, name: string) => {
    trackServiceClick(href, name);
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container-kaec">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <LayoutGrid className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary tracking-wider uppercase">All Services</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">전체 서비스</h2>
            <p className="text-muted-foreground mt-2 text-sm md:text-base">
              한국AI에듀센터의 모든 기능을 한눈에 확인하세요.
            </p>
          </div>
          <Link
            to="/services"
            onClick={() => handleClick("/services", "전체 서비스")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
          >
            전체 보기
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile: horizontal snap carousel */}
        <div className="sm:hidden -mx-4 px-4">
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => handleClick(item.href, item.name)}
                className="snap-start shrink-0 w-[28%] min-w-[104px] flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-3 aspect-square hover:border-primary/40 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-medium text-foreground text-center leading-tight line-clamp-2">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
          <p className="text-center text-[11px] text-muted-foreground -mt-2">← 좌우로 스와이프 →</p>
        </div>

        {/* Tablet/Desktop: grid */}
        <div className="hidden sm:block">
          <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
            {items.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => handleClick(item.href, item.name)}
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
      </div>
    </section>
  );
};
