import { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Play,
  Plus,
  Search,
  X,
} from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { useVisibleEducationRecords } from "@/hooks/useRecords";
import { useVisibleInfographics } from "@/hooks/useInfographics";
import { supabase } from "@/integrations/supabase/client";
import type { NewsItem } from "@/data/dummyNews";
import { allServices } from "@/data/services";
import { experiences } from "@/data/experiences";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { contentImage } from "@/lib/contentImages";
import lectureScene from "@/assets/optimized/education-ai-basics.webp";
import "@/styles/kaec-home.css";
import "@/styles/kaec-landing.css";

const programs = [
  {
    title: "AI CEO 최고위과정",
    en: "경영과 리더십",
    slug: "ai-ceo",
    audience: "경영자 · 리더",
    description: "기술의 변화를 읽고, 비즈니스의 다음 방향을 설계합니다.",
    points: [
      "AI 시대의 경영 전략",
      "비즈니스에 적용하는 AI 인사이트",
      "리더를 위한 AI 활용 역량",
    ],
    word: "AI 경영",
  },
  {
    title: "AI 실무 활용과정",
    en: "업무에 바로 쓰는 AI",
    slug: "ai-practical",
    audience: "직장인 · 실무자",
    description: "반복되는 업무는 가볍게, 중요한 일에는 더 깊이 집중하세요.",
    points: [
      "생성형 AI 도구 활용",
      "업무에 적용하는 프롬프트",
      "실무 중심의 AI 실습",
    ],
    word: "실무 활용",
  },
  {
    title: "AI 차세대리더과정",
    en: "미래 역량 교육",
    slug: "next-leader",
    audience: "미래를 준비하는 학습자",
    description: "AI 기초를 익히고, 스스로 문제를 해결하는 방법을 배웁니다.",
    points: ["AI 리터러시와 활용", "창의적 문제 해결", "미래를 위한 핵심 역량"],
    word: "미래 역량",
  },
  {
    title: "기업 맞춤 AI교육",
    en: "우리 조직에 맞춘 교육",
    slug: "corporate",
    audience: "기업 · 공공기관 · 조직",
    description: "우리 조직의 과제에서 출발하는, 우리에게 꼭 맞는 AI 교육.",
    points: [
      "조직의 니즈에 맞춘 교육",
      "업무와 연결되는 활용 사례",
      "AI 도입을 위한 교육·컨설팅",
    ],
    word: "맞춤 교육",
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


const audienceGuide = [
  { label: "경영자 · 리더", hint: "AI로 경영 방향을 고민해요", program: 0 },
  { label: "직장인 · 실무자", hint: "내 업무에 바로 쓰고 싶어요", program: 1 },
  { label: "학생 · 미래 준비", hint: "AI 기초부터 익히고 싶어요", program: 2 },
  { label: "기업 · 기관 담당자", hint: "우리 조직 교육이 필요해요", program: 3 },
];

/** The two views of the featured course, switched like kaiart's 원작/영상 viewer. */
const showcaseViews = [
  {
    key: "lecture",
    label: "강의 장면",
    src: lectureScene,
    alt: "대형 화면 앞에서 AI 활용법을 설명하는 강의 장면",
    caption: "화면 속 사례를 보며, 우리 회사에 맞는 활용법을 함께 찾습니다.",
  },
  {
    key: "material",
    label: "강의 자료",
    src: "/content-assets/record-images/consulting/1768960961783-9z3q9.jpg",
    alt: "여러 AI 마케팅 도구를 한 화면에서 비교하는 강의 자료",
    caption: "도구를 나란히 놓고 비교하며, 무엇을 먼저 도입할지 판단합니다.",
  },
];

const firstPrompt =
  "나는 ○○ 회사에서 ○○ 업무를 맡고 있어. 이번 주 회의 내용을 5줄로 정리하는 방법을 알려 줘.";

function useCopy() {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("error");
    }
  };
  return { state, copy };
}

function Showcase() {
  const [view, setView] = useState(0);
  const current = showcaseViews[view];
  return (
    <section className="kh-showcase" aria-labelledby="kh-showcase-title">
      <div className="kh-work-intro">
        <h1 id="kh-showcase-title">
          <span className="kh-work-title">AI CEO</span>
          <span className="kh-work-sub">최고위과정</span>
        </h1>
      </div>
      <fieldset className="kh-viewer">
        <legend className="kh-visually-hidden">강의 장면과 강의 자료 비교</legend>
        <figure className="kh-art">
          <img
            key={current.key}
            src={current.src}
            alt={current.alt}
            width="960"
            height="540"
            decoding="async"
          />
          <figcaption>{current.caption}</figcaption>
        </figure>
        <div className="kh-work-footer">
          <div className="kh-toggle" role="group" aria-label="보기 선택">
            {showcaseViews.map((item, index) => (
              <button
                type="button"
                key={item.key}
                aria-pressed={view === index}
                onClick={() => setView(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="kh-credit">사진·자료 제공 한국AI에듀센터</span>
        </div>
      </fieldset>
      <div className="kh-work-tail">
        <p className="kh-work-question">AI 시대, 우리 회사는 무엇을 바꿔야 할까요?</p>
        <p className="kh-work-byline">
          경영자와 리더가 AI의 흐름을 읽고, 내 회사에 맞는 다음 걸음을 설계합니다.
        </p>
        <Link to="/course/ai-ceo" className="kh-work-record">
          AI CEO 최고위과정 자세히 보기 <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function IntroVideo({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="kh-video-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="센터 소개 영상"
      onClick={onClose}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
    >
      <div className="kh-video-box" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="kh-video-close"
          onClick={onClose}
          aria-label="영상 닫기"
          autoFocus
        >
          <X size={22} aria-hidden="true" />
        </button>
        <video controls autoPlay playsInline preload="metadata">
          <source src="/videos/kaec-intro.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

function FirstSteps() {
  const { state, copy } = useCopy();
  return (
    <div className="kh-entry">
      <details className="kh-welcome" id="ai-first">
        <summary>
          <span>
            <strong>AI 처음 시작하기</strong>
            <small>챗GPT에게 첫 질문을 해 보는 3단계</small>
          </span>
          <ChevronDown size={22} aria-hidden="true" />
        </summary>
        <ol className="kh-steps">
          <li>
            <span className="kh-step-no">1</span>
            <h3>AI 열기</h3>
            <p>무료로 쓸 수 있는 AI 중 하나를 엽니다.</p>
            <div className="kh-step-links">
              <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">
                ChatGPT <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">
                Gemini <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </li>
          <li>
            <span className="kh-step-no">2</span>
            <h3>첫 질문 붙여 넣기</h3>
            <p className="kh-prompt">{firstPrompt}</p>
            <button
              type="button"
              className="kh-copy"
              onClick={() => copy(firstPrompt)}
            >
              {state === "done" ? <Check size={15} /> : <Copy size={15} />}
              {state === "done" ? "복사했어요" : "질문 복사하기"}
            </button>
            {state === "error" && (
              <p className="kh-copy-error" role="status">
                복사하지 못했습니다. 위 문장을 직접 선택해 복사해 주세요.
              </p>
            )}
          </li>
          <li>
            <span className="kh-step-no">3</span>
            <h3>내 일에 맞게 바꾸기</h3>
            <p>○○ 자리에 내 회사와 업무를 넣고, 답을 보며 한 번 더 물어보세요.</p>
            <div className="kh-step-links">
              <Link to="/prompt-library">
                질문 예시 더 보기 <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href="/ai-assessment.html">
                내 AI 활용 수준 진단 <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </li>
        </ol>
      </details>
      <nav className="kh-doorways" aria-label="처음 오신 분을 위한 안내">
        <a href="/ai-explainer.html">AI란 무엇인가?</a>
        <Link to="/glossary">AI 용어사전</Link>
        <Link to="/inquiry-board">교육 문의 게시판</Link>
      </nav>
    </div>
  );
}

type SearchEntry = { title: string; hint: string; to: string; external?: boolean };

function HomeSearch({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? entries
        .filter((entry) =>
          `${entry.title} ${entry.hint}`.toLowerCase().includes(trimmed),
        )
        .slice(0, 8)
    : [];
  return (
    <div className="kh-search-box">
      <h2 id="kh-search-title">무엇을 찾으세요?</h2>
      <form
        className="kh-search"
        role="search"
        aria-labelledby="kh-search-title"
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor="kh-search-input">교육·소식·체험 검색</label>
        <div className="kh-search-row">
          <input
            id="kh-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="CEO 과정, 프롬프트, 상담…"
            autoComplete="off"
          />
          <button type="submit">
            <Search size={18} aria-hidden="true" />
            검색
          </button>
        </div>
      </form>
      {trimmed && (
        <ul className="kh-search-results" aria-live="polite">
          {results.length ? (
            results.map((entry) => (
              <li key={`${entry.to}-${entry.title}`}>
                {entry.external || entry.to.startsWith("#") ? (
                  <a href={entry.to}>
                    <strong>{entry.title}</strong>
                    <span>{entry.hint}</span>
                  </a>
                ) : (
                  <Link to={entry.to}>
                    <strong>{entry.title}</strong>
                    <span>{entry.hint}</span>
                  </Link>
                )}
              </li>
            ))
          ) : (
            <li className="kh-search-empty">
              찾는 내용이 없습니다. 상담으로 문의해 주시면 안내해 드립니다.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

function ProgramSelector({
  selected,
  setSelected,
}: {
  selected: number;
  setSelected: (index: number) => void;
}) {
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
  const email = useCopy();
  const [videoOpen, setVideoOpen] = useState(false);
  const videoButton = useRef<HTMLButtonElement>(null);
  const [selectedProgram, setSelectedProgram] = useState(0);
  const scrollTo = (id: string) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };
  const chooseProgram = (index: number) => {
    setSelectedProgram(index);
    scrollTo("courses");
    document
      .getElementById(`program-tab-${index}`)
      ?.focus({ preventScroll: true });
  };
  const openFirstSteps = () => {
    const details = document.getElementById("ai-first") as HTMLDetailsElement | null;
    if (details) details.open = true;
    scrollTo("ai-first");
  };
  const closeVideo = () => {
    setVideoOpen(false);
    videoButton.current?.focus();
  };

  // One dated list, newest first, like kaiart's 협회·회원 소식. Up to two items per
  // kind keep CEO columns, AI news and field records mixed.
  const updates = [
    ...news.filter((item) => item.display_tab === "ceo_column").slice(0, 2),
    ...news.filter((item) => item.display_tab !== "ceo_column").slice(0, 2),
  ]
    .map((item) => ({
      key: `news-${item.id}`,
      kind: item.display_tab === "ceo_column" ? "CEO 칼럼" : "AI 소식",
      title: item.title.replace(/^■\s*/, ""),
      date: item.published_at?.slice(0, 10) || "",
      to: `/news/${item.id}`,
    }))
    .concat(
      records.slice(0, 2).map((record) => ({
        key: `record-${record.id}`,
        kind: "교육 현장",
        title: record.title.trim(),
        date: record.date?.slice(0, 10) || "",
        to: "#records",
      })),
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const searchEntries = useMemo<SearchEntry[]>(
    () => [
      ...programs.map((program) => ({
        title: program.title,
        hint: `교육 과정 · ${program.audience}`,
        to: `/course/${program.slug}`,
      })),
      ...experiences.map((item) => ({
        title: item.title,
        hint: `실습·체험 · ${item.desc}`,
        to: item.href,
        external: item.external,
      })),
      ...allServices.map((item) => ({
        title: item.name,
        hint: `${item.category} · ${item.desc}`,
        to: item.href,
      })),
      { title: "교육 상담 신청", hint: "전화·이메일 상담 안내", to: "#enrollment" },
      { title: "강사 소개", hint: "함께하는 강사", to: "/instructor" },
      ...news.map((item) => ({
        title: item.title.replace(/^■\s*/, ""),
        hint: item.display_tab === "ceo_column" ? "CEO 칼럼" : "AI 소식",
        to: `/news/${item.id}`,
      })),
    ],
    [news],
  );
  const latestRecord = records[0];

  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>
          한국AI에듀센터 KAEC — AI 교육·기업 맞춤 컨설팅
        </title>
        <meta
          name="description"
          content="AI CEO 최고위과정부터 실무 활용, 기업 맞춤 교육까지. 한국AI에듀센터와 함께 배움을 실제 변화로 연결하세요."
        />
      </Helmet>
      <div className="kaec-renewal kh-home">
        <div className="kaec-wrap kh-inner">
          {/* 1. 한 줄 소개와 첫 행동 */}
          <div className="kh-identity">
            <div className="kh-lead">
              <p>
                한국AI에듀센터는 AI를 처음 배우는 분부터 경영자까지,
                일에 바로 쓰는 AI를 함께 배우는 곳입니다.
              </p>
              <a href="#enrollment" className="kh-primary">
                교육 상담 신청
              </a>
            </div>
            <nav className="kh-actions" aria-label="센터 바로가기">
              <Link to="/about">센터 소개</Link>
              <Link to="/instructor">강사 보기</Link>
              <button type="button" className="kh-outline kh-outline-soft" onClick={openFirstSteps}>
                AI 처음 시작하기
              </button>
              <button
                type="button"
                className="kh-outline"
                ref={videoButton}
                onClick={() => setVideoOpen(true)}
              >
                <Play size={14} fill="currentColor" aria-hidden="true" />
                센터 소개 영상
              </button>
            </nav>
          </div>

          {/* 2. 대표 과정 */}
          <Showcase />

          {/* 3. 처음 오신 분 */}
          <aside className="kh-first-bar" aria-label="처음 오신 분 안내">
            <a href="#start-guide" className="kh-first-cta">
              처음 오셨나요? 나에게 맞는 과정 찾기
            </a>
            <a href="#courses" className="kh-first-link">
              교육 과정 4가지 · 듣고 싶은 강의 고르기 <ArrowRight size={15} aria-hidden="true" />
            </a>
          </aside>

          {/* 4. AI 처음 시작하기 */}
          <FirstSteps />

          {/* 5. 검색 + 최근 현장 사진 */}
          <section className="kh-tools" aria-label="검색">
            <HomeSearch entries={searchEntries} />
            {latestRecord?.thumbnail_url && (
              <a href="#records" className="kh-photo">
                <img
                  src={contentImage(latestRecord.thumbnail_url)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span>
                  {latestRecord.title.trim()} ·{" "}
                  {latestRecord.date?.slice(0, 4)}년{" "}
                  {Number(latestRecord.date?.slice(5, 7))}월 <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            )}
          </section>

          {/* 6. 바로가기 */}
          <nav className="kh-quick" aria-label="자주 찾는 메뉴">
            <a href="#courses">교육 과정 <ArrowRight size={17} aria-hidden="true" /></a>
            <a href="#records">교육 실적 <ArrowRight size={17} aria-hidden="true" /></a>
            <Link to="/news">AI 소식 <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link to="/inquiry-board">질문·답변 <ArrowRight size={17} aria-hidden="true" /></Link>
          </nav>

          {/* 7. 센터 소식 */}
          <section className="kh-section" id="insights" aria-labelledby="kh-news-title">
            <div className="kh-heading">
              <h2 id="kh-news-title">센터 소식</h2>
              <Link to="/news">
                소식 전체 보기 <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            {newsLoading ? (
              <div className="kaec-loading-block" aria-label="소식 불러오는 중" />
            ) : newsError ? (
              <p className="kaec-empty">
                소식을 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
              </p>
            ) : updates.length ? (
              <ul className="kh-news">
                {updates.map((item) => {
                  const body = (
                    <>
                      <span className="kh-news-kind">{item.kind}</span>
                      <span className="kh-news-title">{item.title}</span>
                      <DateLabel value={item.date} />
                    </>
                  );
                  return (
                    <li key={item.key}>
                      {item.to.startsWith("#") ? (
                        <a href={item.to}>{body}</a>
                      ) : (
                        <Link to={item.to}>{body}</Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="kaec-empty">새로운 소식을 준비하고 있습니다.</p>
            )}
            <div className="kh-related">
              <Link to="/news?tab=ceo_column">CEO 칼럼 <ArrowRight size={15} aria-hidden="true" /></Link>
              <Link to="/blog">블로그 <ArrowRight size={15} aria-hidden="true" /></Link>
              <Link to="/inquiry-board">교육 문의 게시판 <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </section>

          {/* 8. 교육 과정 */}
          <section className="kh-section" id="courses" aria-labelledby="kh-courses-title">
            <div className="kh-heading">
              <h2 id="kh-courses-title">교육 과정</h2>
              <Link to="/instructor">
                강사 만나기 <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="kaec-start-guide" id="start-guide">
              <div className="kaec-start-copy">
                <p className="kaec-eyebrow">처음 오셨나요?</p>
                <h3 className="kh-start-title">어떤 분이신가요?</h3>
                <p>고르시면 맞는 교육 과정을 바로 보여 드립니다.</p>
              </div>
              <div className="kaec-start-options">
                {audienceGuide.map((item) => (
                  <button
                    type="button"
                    key={item.label}
                    onClick={() => chooseProgram(item.program)}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.hint}</span>
                    <ArrowDownRight size={20} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
            <div className="kh-program-wrap">
              <ProgramSelector
                selected={selectedProgram}
                setSelected={setSelectedProgram}
              />
            </div>
          </section>

          {/* 9. 교육 실적 */}
          <section className="kh-section" id="records" aria-labelledby="kh-records-title">
            <div className="kh-heading">
              <h2 id="kh-records-title">교육 실적</h2>
              <Link to="/about">
                센터 소개 <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            {recordsLoading ? (
              <div className="kh-cards" aria-label="교육 실적 불러오는 중">
                <div className="kaec-loading-block" />
                <div className="kaec-loading-block" />
              </div>
            ) : recordsError ? (
              <p className="kaec-empty">
                교육 실적을 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
              </p>
            ) : records.length ? (
              <div className="kh-cards kh-record-cards">
                {records.slice(0, 4).map((record) => (
                  <article className="kh-record" key={record.id}>
                    <div className="kh-record-photo">
                      {record.thumbnail_url ? (
                        <img
                          src={contentImage(record.thumbnail_url)}
                          alt={record.title.trim()}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <span>한국AI에듀센터 교육 현장</span>
                      )}
                    </div>
                    <div className="kh-record-body">
                      <DateLabel value={record.date} />
                      <h3>{record.title.trim()}</h3>
                      <p>{record.description}</p>
                      {record.tags?.length > 0 && (
                        <div className="kh-record-tags">
                          {record.tags.map((tag) => (
                            <span key={tag}>
                              {tag.startsWith("#") ? tag : `#${tag}`}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="kaec-empty">교육 현장 소식을 준비하고 있습니다.</p>
            )}
          </section>

          {/* 10. 실습·체험 (kaiart 창작·체험) */}
          <section className="kh-section" id="experience" aria-labelledby="kh-exp-title">
            <div className="kh-heading">
              <h2 id="kh-exp-title">실습·체험</h2>
              <Link to="/experience">
                전체 둘러보기 <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="kh-cards">
              {experiences.slice(0, 4).map((item) => (
                <ExperienceCard key={item.href} item={item} compact />
              ))}
            </div>
            <div className="kh-related">
              {experiences.slice(4, 7).map((item) =>
                item.external ? (
                  <a key={item.href} href={item.href}>
                    {item.title} <ArrowRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <Link key={item.href} to={item.href}>
                    {item.title} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                ),
              )}
              <Link to="/experience">
                실습·체험 전체 둘러보기 <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          {infographics.length > 0 && (
            <section className="kh-section" id="infographics" aria-labelledby="kh-info-title">
              <div className="kh-heading">
                <h2 id="kh-info-title">한 장으로 만나는 AI</h2>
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

          {/* 11. 자주 묻는 질문 */}
          <section className="kh-section" aria-labelledby="kh-faq-title">
            <div className="kh-heading">
              <h2 id="kh-faq-title">자주 묻는 질문</h2>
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
        </div>

        {/* 12. 상담 */}
        <section id="enrollment" className="kaec-contact">
          <div className="kaec-wrap">
            <div className="kaec-contact-top">
              <p className="kaec-eyebrow">교육 상담 · 문의</p>
              <ArrowDownRight
                className="kaec-contact-arrow"
                aria-hidden="true"
              />
              <h2>
                어떤 교육이 필요하신가요?
                <br />편하게 문의해 주세요.
              </h2>
              <p>
                교육 대상과 배우고 싶은 내용을 알려주세요.
                <br />일정과 목적에 맞는 과정을 안내해 드립니다.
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
                  onClick={() => email.copy("jjk2469@naver.com")}
                  aria-label="상담 이메일 주소 복사"
                >
                  {email.state === "done" ? <Check size={15} /> : <Copy size={15} />}
                  {email.state === "done" ? "복사 완료" : "주소 복사"}
                </button>
              </div>
            </div>
            <p className="kaec-contact-note" role="status">
              {email.state === "error"
                ? "주소를 복사하지 못했습니다. jjk2469@naver.com을 직접 복사해 주세요."
                : "온라인 신청 기능은 준비 중입니다. 전화 또는 이메일로 문의해 주세요."}
            </p>
          </div>
        </section>
      </div>
      {videoOpen && <IntroVideo onClose={closeVideo} />}
    </BranchLayout>
  );
};
export default BranchPage;
