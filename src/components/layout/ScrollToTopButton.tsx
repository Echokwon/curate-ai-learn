import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, MessageCircle } from "lucide-react";

/**
 * Floating 상담하기 + 맨 위로 buttons (kaiart.or.kr style). The logo row with the
 * header's 상담하기 scrolls away, so the consult button takes over once it does.
 */
export const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Board and admin pages have their own buttons near the bottom; floating ones would cover them.
  const formPage = /^\/(inquiry|cms|ceo-program|news\/ceo-column\/write)/.test(pathname);
  if (!visible || formPage) return null;

  const goToConsult = () => {
    if (pathname !== "/") return;
    document.getElementById("enrollment")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="kaec-floating">
      <Link to="/#enrollment" className="kaec-floating-consult" onClick={goToConsult}>
        <MessageCircle size={18} aria-hidden="true" />
        상담하기
      </Link>
      <button
        type="button"
        className="kaec-floating-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="맨 위로 이동"
      >
        <ArrowUp size={18} aria-hidden="true" />
        <span>맨 위로</span>
      </button>
    </div>
  );
};
