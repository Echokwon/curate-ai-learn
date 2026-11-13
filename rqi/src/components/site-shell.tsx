import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="rqi-site min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        본문으로
      </a>
      <div className="h-1 bg-seal" />
      <nav className="rqi-related-sites" aria-label="관련 사이트">
        <div className="rqi-related-inner">
          <span>관련 사이트</span>
          <span className="rqi-related-current" aria-current="page">바른질문연구소</span>
          <a href="/">한국AI에듀센터 <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-6xl px-5 ${className}`}>{children}</div>;
}
