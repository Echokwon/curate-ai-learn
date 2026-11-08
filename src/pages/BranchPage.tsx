import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Plus,
} from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { useVisibleEducationRecords } from "@/hooks/useRecords";
import { useVisibleInfographics } from "@/hooks/useInfographics";
import { supabase } from "@/integrations/supabase/client";
import type { NewsItem } from "@/data/dummyNews";
import "@/styles/kaec-home.css";

const programs = [
  {
    title: "AI CEO 최고위과정",
    en: "AI LEADERSHIP",
    slug: "ai-ceo",
    audience: "경영자 · 리더",
    description: "기술의 변화를 읽고, 비즈니스의 다음 방향을 설계합니다.",
    points: [
      "AI 시대의 경영 전략",
      "비즈니스에 적용하는 AI 인사이트",
      "리더를 위한 AI 활용 역량",
    ],
    word: "Lead.",
  },
  {
    title: "AI 실무 활용과정",
    en: "AI AT WORK",
    slug: "ai-practical",
    audience: "직장인 · 실무자",
    description: "반복되는 업무는 가볍게, 중요한 일에는 더 깊이 집중하세요.",
    points: [
      "생성형 AI 도구 활용",
      "업무에 적용하는 프롬프트",
      "실무 중심의 AI 실습",
    ],
    word: "Create.",
  },
  {
    title: "AI 차세대리더과정",
    en: "NEXT GENERATION",
    slug: "next-leader",
    audience: "미래를 준비하는 학습자",
    description: "AI를 이해하는 힘에서, 새로운 가능성을 만드는 힘으로.",
    points: ["AI 리터러시와 활용", "창의적 문제 해결", "미래를 위한 핵심 역량"],
    word: "Grow.",
  },
  {
    title: "기업 맞춤 AI교육",
    en: "BUSINESS TRANSFORMATION",
    slug: "corporate",
    audience: "기업 · 공공기관 · 조직",
    description: "우리 조직의 과제에서 출발하는, 우리에게 꼭 맞는 AI 교육.",
    points: [
      "조직의 니즈에 맞춘 교육",
      "업무와 연결되는 활용 사례",
      "AI 도입을 위한 교육·컨설팅",
    ],
    word: "Transform.",
  },
];
const questions = [
  [
    "AI를 처음 배우는 사람도 참여할 수 있나요?",
    "네. AI를 처음 접하는 분부터 실무 활용을 원하는 분까지, 현재 경험과 학습 목적에 맞는 과정을 안내해 드립니다. 상담 시 AI 사용 경험과 배우고 싶은 내용을 알려주세요.",
  ],
  [
    "기업이나 공공기관을 위한 맞춤 교육도 가능한가요?",
    "가능합니다. 교육 대상, 인원, 업무 환경과 목표를 바탕으로 맞춤 교육을 상담할 수 있습니다. 희망 일정과 교육 주제를 전화 또는 이메일로 전달해 주세요.",
  ],
  [
    "교육 일정과 수강료는 어디에서 확인하나요?",
    "과정 상세 페이지에서 교육 내용을 살펴보신 뒤, 최신 개설 일정·교육 방식·수강료는 센터로 문의해 주세요.",
  ],
  [
    "교육 상담은 어떻게 신청하나요?",
    "010-3490-2721로 전화하거나 jjk2469@naver.com으로 이메일을 보내주세요. 온라인 상담 신청 기능은 현재 준비 중이며, 전화와 이메일을 통해 안내해 드립니다.",
  ],
];

function LearningSculpture() {
  const art = useRef<HTMLDivElement>(null);
  return (
    <div
      className="kaec-sculpture"
      ref={art}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const rect = event.currentTarget.getBoundingClientRect();
        art.current?.style.setProperty(
          "--sculpture-x",
          `${(event.clientX - rect.left - rect.width / 2) / 35}px`,
        );
        art.current?.style.setProperty(
          "--sculpture-y",
          `${(event.clientY - rect.top - rect.height / 2) / 35}px`,
        );
      }}
      onPointerLeave={() => {
        art.current?.style.setProperty("--sculpture-x", "0px");
        art.current?.style.setProperty("--sculpture-y", "0px");
      }}
    >
      <div className="kaec-art-top">
        <span>
          HUMAN POTENTIAL,
          <br />
          AMPLIFIED.
        </span>
        <span className="kaec-art-cross">+</span>
      </div>
      <svg
        className="kaec-orbit-art"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="kaec-orbit-gradient"
            x1="100"
            y1="70"
            x2="470"
            y2="530"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#fcffe8" />
            <stop offset=".45" stopColor="#d8ee84" />
            <stop offset="1" stopColor="#62886c" />
          </linearGradient>
          <radialGradient id="kaec-art-halo">
            <stop stopColor="#a7ca6e" stopOpacity=".15" />
            <stop offset="1" stopColor="#a7ca6e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="270" fill="url(#kaec-art-halo)" />
        <g
          className="kaec-orbit-lines"
          stroke="url(#kaec-orbit-gradient)"
          strokeWidth="1.15"
        >
          {Array.from({ length: 68 }, (_, index) => (
            <ellipse
              key={index}
              cx="300"
              cy="300"
              rx={118 + index * 1.25}
              ry="228"
              transform={`rotate(${index * 2.65 - 88} 300 300)`}
              opacity={0.48 + index / 145}
            />
          ))}
        </g>
        <circle
          cx="300"
          cy="300"
          r="265"
          stroke="#d8ee84"
          strokeOpacity=".16"
          strokeDasharray="2 9"
        />
        <path
          d="M35 300h22m486 0h22M300 35v22m0 486v22"
          stroke="#d8ee84"
          strokeOpacity=".5"
        />
        <circle cx="489" cy="113" r="6" fill="#d8ee84" />
      </svg>
      <div className="kaec-art-bottom">
        <span>LEARN → APPLY → TRANSFORM</span>
        <span>KAEC / 01</span>
      </div>
    </div>
  );
}

function ProgramSelector() {
  const [selected, setSelected] = useState(0);
  const program = programs[selected];
  return (
    <div className="kaec-program-browser">
      <div
        className="kaec-program-options"
        role="tablist"
        aria-label="교육 과정 선택"
        aria-orientation="vertical"
      >
        {programs.map((item, index) => (
          <button
            type="button"
            key={item.slug}
            role="tab"
            id={`program-tab-${index}`}
            aria-selected={selected === index}
            aria-controls="program-panel"
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              let next = index;
              if (event.key === "ArrowDown" || event.key === "ArrowRight")
                next = (index + 1) % programs.length;
              else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
                next = (index + programs.length - 1) % programs.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = programs.length - 1;
              else return;
              event.preventDefault();
              setSelected(next);
              document.getElementById(`program-tab-${next}`)?.focus();
            }}
            className={`kaec-program-option ${selected === index ? "is-selected" : ""}`}
          >
            <span className="kaec-program-number">0{index + 1}</span>
            <span>
              <small>{item.en}</small>
              <strong>{item.title}</strong>
              <span className="kaec-program-audience">{item.audience}</span>
            </span>
            <ArrowUpRight size={25} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div
        className={`kaec-program-panel kaec-program-${selected}`}
        id="program-panel"
        role="tabpanel"
        aria-labelledby={`program-tab-${selected}`}
        tabIndex={0}
      >
        <div className="kaec-program-graphic" aria-hidden="true">
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>
        <span className="kaec-program-word" aria-hidden="true">
          {program.word}
        </span>
        <div className="kaec-program-details" key={program.slug}>
          <p>{program.description}</p>
          <ul>
            {program.points.map((point) => (
              <li key={point}>
                <Check size={15} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <Link
            to={`/course/${program.slug}`}
            className="kaec-button kaec-button-ink"
          >
            과정 자세히 보기
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
function DateLabel({ value }: { value: string }) {
  const clean = value?.slice(0, 10) || "";
  return <time dateTime={clean}>{clean.replace(/-/g, ".")}</time>;
}

const BranchPage = (_props: { branch: "yongin" | "ulsan" }) => {
  const {
    data: records = [],
    isLoading: recordsLoading,
    isError: recordsError,
  } = useVisibleEducationRecords();
  const { data: infographics = [] } = useVisibleInfographics();
  const {
    data: news = [],
    isLoading: newsLoading,
    isError: newsError,
  } = useQuery({
    queryKey: ["home-editorial-news"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("published_at", { ascending: false });
      if (error) throw error;
      return data as NewsItem[];
    },
  });
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const columns = news
    .filter((item) => item.display_tab === "ceo_column")
    .slice(0, 2);
  const latest = news
    .filter((item) => item.display_tab === "today")
    .slice(0, 3);
  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>
          한국AI에듀센터 KAEC — AI를 아는 것에서, AI로 해내는 것으로
        </title>
        <meta
          name="description"
          content="AI CEO 최고위과정부터 실무 활용, 기업 맞춤 교육까지. 한국AI에듀센터와 함께 배움을 실제 변화로 연결하세요."
        />
      </Helmet>
      <div className="kaec-renewal">
        <section
          className="kaec-hero kaec-wrap"
          aria-labelledby="kaec-home-title"
        >
          <div className="kaec-hero-copy">
            <p className="kaec-eyebrow">
              <span className="kaec-status-dot" />
              THE NEXT CHAPTER OF YOU
            </p>
            <h1 id="kaec-home-title">
              AI를 아는 것에서,
              <br />
              AI로 <span className="kaec-word-highlight">해내는</span> 것으로.
            </h1>
            <p className="kaec-hero-description">
              새로운 기술을, 나의 가능성으로.
              <br />
              배움이 일과 삶의 변화로 이어지는 곳.
              <br className="kaec-mobile-break" /> 한국AI에듀센터입니다.
            </p>
            <div className="kaec-hero-actions">
              <a href="#courses" className="kaec-button kaec-button-ink">
                나에게 맞는 교육 찾기
                <ArrowUpRight size={19} />
              </a>
              <a href="#enrollment" className="kaec-text-link">
                교육 상담하기
                <ArrowRight size={18} />
              </a>
            </div>
            <div className="kaec-hero-footnote">
              <span>FOR PEOPLE. FOR POSSIBILITY.</span>
              <a href="#courses" aria-label="교육 과정으로 내려가기">
                <ArrowDown size={17} />
                SCROLL TO EXPLORE
              </a>
            </div>
          </div>
          <LearningSculpture />
        </section>
        <div className="kaec-belief-strip">
          <div className="kaec-wrap">
            <span>기술의 중심에는, 언제나 사람이 있습니다.</span>
            <p>
              UNDERSTAND AI <span>↗</span> CREATE POSSIBILITY <span>↗</span>{" "}
              MAKE A DIFFERENCE
            </p>
          </div>
        </div>
        <section
          id="courses"
          className="kaec-section kaec-wrap"
          aria-labelledby="kaec-courses-title"
        >
          <div className="kaec-section-heading">
            <div>
              <p className="kaec-eyebrow">01 / OUR PROGRAMS</p>
              <h2 id="kaec-courses-title">
                당신의 다음을 위한,
                <br />네 가지 시작.
              </h2>
            </div>
            <p className="kaec-section-description">
              어디에서 시작하든 괜찮습니다.
              <br />
              지금의 나에게 필요한 AI 교육을 만나보세요.
            </p>
          </div>
          <ProgramSelector />
        </section>
        <section className="kaec-philosophy">
          <div className="kaec-wrap kaec-philosophy-grid">
            <p className="kaec-eyebrow">
              OUR APPROACH
              <br />
              <span>배움이 변화가 되는 방식</span>
            </p>
            <div>
              <h2>
                도구를 익히는 데서 멈추지 않고,
                <br />
                <span>스스로 해낼 수 있는 힘을.</span>
              </h2>
              <div className="kaec-approach-steps">
                <article>
                  <span>01 — UNDERSTAND</span>
                  <h3>쉽게 이해하고</h3>
                  <p>
                    낯선 AI를 나의 언어로.
                    <br />
                    원리부터 차근차근 알아갑니다.
                  </p>
                </article>
                <article>
                  <span>02 — EXPERIENCE</span>
                  <h3>직접 경험하고</h3>
                  <p>
                    듣는 교육에서 해보는 교육으로.
                    <br />내 손으로 결과물을 만듭니다.
                  </p>
                </article>
                <article>
                  <span>03 — APPLY</span>
                  <h3>현장에 적용합니다</h3>
                  <p>
                    배운 것을 실제 업무와 삶으로.
                    <br />
                    나만의 활용 방법을 발견합니다.
                  </p>
                </article>
              </div>
              <Link to="/instructor" className="kaec-text-link">
                함께하는 강사 만나기
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <section
          id="records"
          className="kaec-section kaec-wrap"
          aria-labelledby="kaec-records-title"
        >
          <div className="kaec-section-heading">
            <div>
              <p className="kaec-eyebrow">02 / LEARNING IN ACTION</p>
              <h2 id="kaec-records-title">
                변화는 이미,
                <br />
                현장에서 시작되고 있습니다.
              </h2>
            </div>
            <Link to="/about" className="kaec-text-link">
              한국AI에듀센터 소개
              <ArrowUpRight size={18} />
            </Link>
          </div>
          {recordsLoading ? (
            <div
              className="kaec-record-grid"
              aria-label="교육 실적 불러오는 중"
            >
              <div className="kaec-loading-block" />
              <div className="kaec-loading-block" />
            </div>
          ) : recordsError ? (
            <p className="kaec-empty">
              교육 실적을 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
            </p>
          ) : records.length ? (
            <div className="kaec-record-grid">
              {records.slice(0, 4).map((record, index) => (
                <article className="kaec-record" key={record.id}>
                  <div className="kaec-record-photo">
                    {record.thumbnail_url ? (
                      <img
                        src={record.thumbnail_url}
                        alt={record.title.trim()}
                        loading="lazy"
                      />
                    ) : (
                      <span>LEARNING IN ACTION</span>
                    )}
                    <span className="kaec-photo-label">
                      FIELD NOTE / {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="kaec-record-meta">
                    <span>교육 현장</span>
                    <DateLabel value={record.date} />
                  </div>
                  <h3>{record.title.trim()}</h3>
                  <p>{record.description}</p>
                  {record.tags?.length > 0 && (
                    <div className="kaec-record-tags">
                      {record.tags.map((tag) => (
                        <span key={tag}>
                          {tag.startsWith("#") ? tag : `#${tag}`}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="kaec-empty">교육 현장 소식을 준비하고 있습니다.</p>
          )}
        </section>
        <section id="insights" className="kaec-insights">
          <div className="kaec-wrap kaec-section">
            <div className="kaec-section-heading">
              <div>
                <p className="kaec-eyebrow">03 / IDEAS & INSIGHTS</p>
                <h2>
                  AI를 바라보는,
                  <br />
                  조금 더 넓은 시선.
                </h2>
              </div>
              <Link to="/news" className="kaec-text-link">
                인사이트 전체 보기
                <ArrowUpRight size={18} />
              </Link>
            </div>
            {newsLoading ? (
              <div
                className="kaec-loading-block"
                aria-label="인사이트 불러오는 중"
              />
            ) : newsError ? (
              <p className="kaec-empty">
                인사이트를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
              </p>
            ) : (
              <div className="kaec-editorial-grid">
                <div className="kaec-column-feature">
                  <div className="kaec-editorial-label">
                    <span>CEO COLUMN</span>
                    <Link to="/news?tab=ceo_column">
                      전체 보기
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                  <span className="kaec-editorial-quote" aria-hidden="true">
                    “
                  </span>
                  {columns.length ? (
                    <>
                      <Link
                        to={`/news/${columns[0].id}`}
                        className="kaec-feature-title"
                      >
                        {columns[0].title.replace(/^■\s*/, "")}
                      </Link>
                      <div className="kaec-feature-bottom">
                        <div>
                          <span>권재진의 CEO 칼럼</span>
                          <DateLabel value={columns[0].published_at} />
                        </div>
                        <Link
                          to={`/news/${columns[0].id}`}
                          className="kaec-circle-link"
                          aria-label="최신 CEO 칼럼 읽기"
                        >
                          <ArrowUpRight size={25} />
                        </Link>
                      </div>
                    </>
                  ) : (
                    <p>CEO 칼럼을 준비하고 있습니다.</p>
                  )}
                </div>
                <div className="kaec-news-list">
                  <div className="kaec-editorial-label">
                    <span>AI BRIEFING</span>
                    <Link to="/news">
                      오늘의 AI 소식
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                  {latest.length ? (
                    latest.map((item, index) => (
                      <Link
                        to={`/news/${item.id}`}
                        className="kaec-news-row"
                        key={item.id}
                      >
                        <span className="kaec-news-index">0{index + 1}</span>
                        <div>
                          <DateLabel value={item.published_at} />
                          <h3>{item.title}</h3>
                          <p>{item.summary}</p>
                        </div>
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </Link>
                    ))
                  ) : (
                    <p className="kaec-empty">
                      새로운 AI 소식을 준비하고 있습니다.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
        {infographics.length > 0 && (
          <section className="kaec-section kaec-wrap" id="infographics">
            <div className="kaec-section-heading">
              <div>
                <p className="kaec-eyebrow">VISUAL THINKING</p>
                <h2>한 장으로 만나는 AI.</h2>
              </div>
            </div>
            <div className="kaec-infographic-grid">
              {infographics.map((item) => (
                <a
                  href={item.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.id}
                >
                  <img src={item.image_url} alt={item.title} loading="lazy" />
                  <h3>
                    {item.title}
                    <ArrowUpRight size={18} />
                  </h3>
                </a>
              ))}
            </div>
          </section>
        )}
        <section className="kaec-explore kaec-wrap">
          <div>
            <p className="kaec-eyebrow">KEEP EXPLORING</p>
            <h2>
              배움의 다음 페이지를
              <br />
              펼쳐보세요.
            </h2>
          </div>
          <div className="kaec-explore-links">
            {[
              {
                title: "AI 도구 가이드",
                en: "TOOLS FOR YOUR IDEAS",
                to: "/ai-tools-guide",
              },
              {
                title: "프롬프트 라이브러리",
                en: "BETTER QUESTIONS, BETTER ANSWERS",
                to: "/prompt-library",
              },
              { title: "전체 서비스", en: "EXPLORE KAEC", to: "/services" },
            ].map((item) => (
              <Link key={item.to} to={item.to}>
                <span>
                  <small>{item.en}</small>
                  <strong>{item.title}</strong>
                </span>
                <ArrowUpRight size={28} />
              </Link>
            ))}
          </div>
        </section>
        <section className="kaec-faq kaec-wrap">
          <div>
            <p className="kaec-eyebrow">A FEW GOOD QUESTIONS</p>
            <h2>
              궁금한 점이
              <br />
              있으신가요?
            </h2>
          </div>
          <div className="kaec-faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={19} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="enrollment" className="kaec-contact">
          <div className="kaec-wrap">
            <div className="kaec-contact-top">
              <p className="kaec-eyebrow">LET’S TALK ABOUT YOUR NEXT.</p>
              <ArrowDownRight
                className="kaec-contact-arrow"
                aria-hidden="true"
              />
              <h2>
                당신의 다음 가능성,
                <br />
                함께 찾아볼까요?
              </h2>
              <p>
                개인의 첫 시작부터 조직의 새로운 도전까지.
                <br />
                지금 필요한 AI 교육을 함께 고민합니다.
              </p>
            </div>
            <div className="kaec-contact-channels">
              <a href="tel:01034902721">
                <span>전화로 편하게 이야기하기</span>
                <strong>010-3490-2721</strong>
                <ArrowUpRight size={25} />
              </a>
              <div>
                <a href="mailto:jjk2469@naver.com">
                  <span>이메일로 교육 문의하기</span>
                  <strong>jjk2469@naver.com</strong>
                </a>
                <button
                  type="button"
                  className="kaec-copy"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText("jjk2469@naver.com");
                      setCopied(true);
                      setCopyError(false);
                    } catch {
                      setCopyError(true);
                    }
                  }}
                  aria-label="상담 이메일 주소 복사"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "복사 완료" : "주소 복사"}
                </button>
              </div>
            </div>
            <p className="kaec-contact-note" role="status">
              {copyError
                ? "주소를 복사하지 못했습니다. jjk2469@naver.com을 직접 복사해 주세요."
                : "온라인 신청 기능은 준비 중입니다. 전화 또는 이메일로 문의해 주세요."}
            </p>
          </div>
        </section>
      </div>
    </BranchLayout>
  );
};
export default BranchPage;
