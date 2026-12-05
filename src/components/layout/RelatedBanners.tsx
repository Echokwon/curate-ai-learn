import { useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { relatedSites } from "@/data/relatedSites";

/** Fixed banners on the right edge of wide screens linking to the sister sites. */
export const RelatedBanners = () => {
  const { pathname } = useLocation();
  // Admin and form pages keep the edge clear.
  if (/^\/(inquiry|cms|news\/ceo-column\/write)/.test(pathname)) return null;
  return (
    <aside className="kaec-side-banners" aria-label="관련 사이트 바로가기">
      {relatedSites.map((site) => (
        <a key={site.href} href={site.href} className={`kaec-side-banner is-${site.tone}`}>
          <small>관련 사이트</small>
          <strong>{site.short}</strong>
          <span>{site.desc}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ))}
    </aside>
  );
};
