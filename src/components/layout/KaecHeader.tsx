import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import kaecLogo from "@/assets/optimized/kaec-logo.webp";
import "./kaec-shell.css";

const navigation = [
  { title: "센터 소개", href: "/about" },
  { title: "교육 과정", href: "/#courses" },
  { title: "AI 소식", href: "/news" },
  { title: "교육 실적", href: "/#records" },
  { title: "전체 서비스", href: "/services" },
];

export const KaecHeader = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [relatedOpen, setRelatedOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const relatedRef = useRef<HTMLDivElement>(null);
  const relatedToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(
    () => {
      setMenuOpen(false);
      setRelatedOpen(false);
    },
    [location.pathname, location.hash, location.search],
  );

  useEffect(() => {
    if (!menuOpen && !relatedOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setRelatedOpen(false);
        (relatedOpen ? relatedToggleRef : toggleRef).current?.focus();
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [menuOpen, relatedOpen]);

  useEffect(() => {
    if (!relatedOpen) return;
    const onOutsideClick = (event: PointerEvent) => {
      if (!relatedRef.current?.contains(event.target as Node)) {
        setRelatedOpen(false);
      }
    };
    document.addEventListener("pointerdown", onOutsideClick);
    return () => document.removeEventListener("pointerdown", onOutsideClick);
  }, [relatedOpen]);

  const handleLink = (href: string) => {
    setMenuOpen(false);
    const anchor = href.split("#")[1];
    if (anchor && location.pathname === "/") {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      document
        .getElementById(anchor)
        ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    } else if (href === "/") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const isActive = (href: string) =>
    href === "/"
      ? location.pathname === "/" && !location.hash
      : href.includes("#")
      ? `${location.pathname}${location.hash}` === href
      : location.pathname === href || location.pathname.startsWith(`${href}/`);

  return (
    <>
    <header className="kaec-header">
      <a href="#kaec-main" className="kaec-skip-link">
        본문으로 건너뛰기
      </a>
      <div className="kaec-shell-container kaec-header-row">
        <Link
          to="/"
          className="kaec-brand"
          aria-label="한국AI에듀센터 홈"
          onClick={() => handleLink("/")}
        >
          <img
            src={kaecLogo}
            alt=""
            className="kaec-brand-image"
            width="58"
            height="58"
            decoding="async"
          />
          <span className="kaec-brand-copy">
            <strong>
              KAEC<span className="kaec-brand-dot">.</span>
            </strong>
            <span>한국AI에듀센터</span>
          </span>
        </Link>

        <div className="kaec-header-actions">
          <div
            className="kaec-related"
            ref={relatedRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setRelatedOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="kaec-related-toggle"
              ref={relatedToggleRef}
              aria-expanded={relatedOpen}
              aria-controls="kaec-related-navigation"
              onClick={() => setRelatedOpen((open) => !open)}
            >
              관련 사이트 <ChevronDown size={16} aria-hidden="true" />
            </button>
            <nav
              id="kaec-related-navigation"
              className="kaec-related-panel"
              aria-label="관련 사이트"
              hidden={!relatedOpen}
            >
              <a href="/rqi/">
                <span>
                  <strong>바른질문연구소</strong>
                  <small>비판적 사고와 시민교육</small>
                </span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </nav>
          </div>
          <Link
            to="/#enrollment"
            className="kaec-contact-link"
            onClick={() => handleLink("/#enrollment")}
          >
            상담하기 <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="kaec-menu-toggle"
            ref={toggleRef}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            aria-controls="kaec-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="kaec-mobile-navigation"
        className="kaec-mobile-nav"
        aria-label="모바일 주 메뉴"
        hidden={!menuOpen}
      >
        <div className="kaec-shell-container">
          {navigation.map(({ title, href }, index) => (
            <Link
              key={href}
              to={href}
              onClick={() => handleLink(href)}
              aria-current={isActive(href) ? "page" : undefined}
            >
              <span className="kaec-menu-number">0{index + 1}</span>
              <span>{title}</span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          ))}
          <div className="kaec-mobile-related">
            <p>관련 사이트</p>
            <a href="/rqi/">
              <span>
                <strong>바른질문연구소</strong>
                <small>비판적 사고와 시민교육</small>
              </span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </div>
          <p className="kaec-mobile-note">
            교육 과정이 궁금하시면 편하게 문의해 주세요.
          </p>
        </div>
      </nav>
    </header>
    {/* Menu tabs stay pinned while the logo row scrolls away (kaiart.or.kr style). */}
    <nav className="kaec-tab-nav" aria-label="주 메뉴">
      <div className="kaec-shell-container kaec-tab-row">
        {[{ title: "홈", href: "/" }, ...navigation].map(({ title, href }) => (
          <Link
            key={href}
            to={href}
            onClick={() => handleLink(href)}
            className={
              href === "/"
                ? `kaec-tab-link kaec-tab-home${isActive(href) ? " is-active" : ""}`
                : `kaec-tab-link${isActive(href) ? " is-active" : ""}`
            }
            aria-current={isActive(href) ? "page" : undefined}
          >
            {title}
          </Link>
        ))}
      </div>
    </nav>
    </>
  );
};
