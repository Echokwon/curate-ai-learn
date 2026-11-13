import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import { HomePage } from "@/components/home-page";
import { ProgramsPage } from "@/components/programs-page";
import { InquiryPage } from "@/components/inquiry-page";
import { institute, parseAudience, parseTopic } from "@/lib/content";
import "./design.css";
import "./layout.css";

function PageMetadataAndScroll() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = pathname === "/programs"
      ? `사업 — ${institute.name}`
      : pathname === "/inquiry"
        ? `문의 — ${institute.name}`
        : `${institute.name} — 비판적 사고와 시민교육`;
    document.querySelector('link[rel="canonical"]')?.setAttribute(
      "href", `https://kaec.kr/rqi${pathname === "/" ? "/" : pathname}`,
    );
    if (hash) {
      try {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      } catch {
        // Ignore a malformed fragment without preventing the page from rendering.
      }
    } else if (previousPath.current !== pathname) {
      window.scrollTo(0, 0);
    }
    previousPath.current = pathname;
  }, [pathname, hash]);
  return null;
}

function ProgramsRoute() {
  const [search] = useSearchParams();
  return <ProgramsPage aud={parseAudience(search.get("aud"))} />;
}

function InquiryRoute() {
  const [search] = useSearchParams();
  return <InquiryPage topic={parseTopic(search.get("topic"))} />;
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename="/rqi">
      <PageMetadataAndScroll />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/programs" element={<ProgramsRoute />} />
        <Route path="/inquiry" element={<InquiryRoute />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
