import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Experience } from "@/data/experiences";

/**
 * Picture card for one hands-on page (kaiart.or.kr 창작·체험 style).
 * The thumbnail is an illustrated tile until real photos are added.
 */
export function ExperienceCard({
  item,
  compact = false,
}: {
  item: Experience;
  compact?: boolean;
}) {
  const Icon = item.icon;
  const inner = (
    <>
      <span className={`kx-thumb kx-tone-${item.tone}`} aria-hidden="true">
        <Icon size={compact ? 46 : 52} strokeWidth={1.4} />
        <span className="kx-kind">{item.kind}</span>
      </span>
      <span className="kx-body">
        <strong>{item.title}</strong>
        {!compact && <span className="kx-desc">{item.desc}</span>}
        <span className="kx-open">
          {compact ? "" : "열어보기"}
          <ArrowRight size={17} aria-hidden="true" />
        </span>
      </span>
    </>
  );
  const className = compact ? "kx-card kx-card-compact" : "kx-card";
  return item.external ? (
    <a href={item.href} className={className}>
      {inner}
    </a>
  ) : (
    <Link to={item.href} className={className}>
      {inner}
    </Link>
  );
}
