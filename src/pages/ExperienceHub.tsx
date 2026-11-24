import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import {
  experienceKinds,
  experiences,
  type ExperienceKind,
} from "@/data/experiences";
import "@/styles/kaec-home.css";
import "@/styles/kaec-landing.css";

/** 실습·체험 모음 — modelled on kaiart.or.kr's 원리·체험 hub. */
const ExperienceHub = () => {
  const [kind, setKind] = useState<ExperienceKind | "전체">("전체");
  const shown =
    kind === "전체" ? experiences : experiences.filter((item) => item.kind === kind);
  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>실습·체험 | 한국AI에듀센터</title>
        <meta
          name="description"
          content="AI 체험관, 프롬프트 라이브러리, AI 도구 가이드 등 한국AI에듀센터의 실습·체험을 한곳에서 골라 보세요."
        />
      </Helmet>
      <div className="kaec-renewal kh-home">
        <div className="kaec-wrap kh-inner">
          <nav className="kh-breadcrumb" aria-label="현재 위치">
            <Link to="/">홈</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">실습·체험</span>
          </nav>
          <header className="kx-hero">
            <p className="kaec-eyebrow">보고 · 이해하고 · 직접 해보기</p>
            <h1>AI를 직접 써 보며 익혀요.</h1>
            <p>
              궁금한 원리를 살펴보거나, 내 일에 맞는 도구를 골라 바로 실습해 보세요.
            </p>
          </header>
          <div className="kx-filter" role="group" aria-label="체험 종류 고르기">
            {(["전체", ...experienceKinds] as const).map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={kind === item}
                onClick={() => setKind(item)}
              >
                {item}
                <span>
                  {item === "전체"
                    ? experiences.length
                    : experiences.filter((exp) => exp.kind === item).length}
                </span>
              </button>
            ))}
          </div>
          <div className="kx-grid" aria-live="polite">
            {shown.map((item) => (
              <ExperienceCard key={item.href} item={item} />
            ))}
          </div>
          <section className="kx-more" aria-label="더 둘러보기">
            <p>실습을 수업으로 이어가고 싶다면</p>
            <div className="kh-related">
              <Link to="/#courses">교육 과정 보기 <ArrowUpRight size={15} aria-hidden="true" /></Link>
              <Link to="/services">전체 서비스 <ArrowUpRight size={15} aria-hidden="true" /></Link>
              <Link to="/#enrollment">교육 상담 <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </section>
        </div>
      </div>
    </BranchLayout>
  );
};

export default ExperienceHub;
