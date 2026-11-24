import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { ImageStudio, type ImageItem } from "@/components/studio/ImageStudio";
import { WritingStudio, type WritingItem } from "@/components/studio/WritingStudio";
import { SoundStudio, type SoundItem } from "@/components/studio/SoundStudio";
import { NewsTools, type NewsToolsItem } from "@/components/studio/NewsTools";
import classroom from "@/assets/optimized/education-ai-career.webp";
import "@/styles/kaec-home.css";
import "@/styles/kaec-landing.css";
import "@/styles/kaec-studio.css";

/** AI 실습실 — modelled on kaiart.or.kr's AI 창작 studio, with KAEC content. */
const tabs = [
  { key: "start", label: "실습 홈" },
  { key: "image", label: "이미지·그림" },
  { key: "writing", label: "글·카드" },
  { key: "sound", label: "음악·영상" },
  { key: "news", label: "소식·도구" },
] as const;
type Tab = (typeof tabs)[number]["key"];

const defaults = { image: "poster", writing: "card", sound: "scene", news: "news" } as const;
const validItems: Record<Exclude<Tab, "start">, readonly string[]> = {
  image: ["poster", "recipes", "tips"],
  writing: ["card", "work", "maker"],
  sound: ["scene", "melody"],
  news: ["news", "tools", "guide"],
};

function StudioHome({ go }: { go: (tab: Tab, item?: string) => void }) {
  return (
    <div className="ks-panel">
      <div className="ks-home-links">
        <button type="button" onClick={() => go("news", "news")}>
          오늘의 AI 소식 읽기 <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go("news", "tools")}>
          자주 쓰는 AI 도구 <ArrowRight size={18} aria-hidden="true" />
        </button>
        <Link to="/#courses">
          교육 과정으로 이어가기 <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <h2 className="ks-h2 ks-home-title">만들고 싶은 결과물부터 골라요.</h2>
      <div className="ks-home-cards">
        <button type="button" className="ks-home-card" onClick={() => go("image", "poster")}>
          <span className="ks-thumb ks-thumb-poster" aria-hidden="true">
            <span className="ks-mini-poster">
              <b>햇살커피</b>
              <i />
              <small>오늘 한 잔, 천천히 쉬어 가세요</small>
            </span>
          </span>
          <strong>가게 소개가 홍보 포스터로</strong>
          <span>업종 하나, 가게 이름 하나로 시작해요.</span>
          <em>
            이미지 만들러 가기 <ArrowUpRight size={16} aria-hidden="true" />
          </em>
        </button>
        <button type="button" className="ks-home-card" onClick={() => go("writing", "card")}>
          <span className="ks-thumb ks-thumb-card" aria-hidden="true">
            <span className="ks-mini-card">
              <b>♡</b>
              <strong>고마워요</strong>
              <small>덕분에 오늘 일이 한결 가벼워졌어요.</small>
            </span>
          </span>
          <strong>고마운 마음이 한 장의 카드로</strong>
          <span>말투를 고르면 전할 말이 달라져요.</span>
          <em>
            마음 카드 만들기 <ArrowUpRight size={16} aria-hidden="true" />
          </em>
        </button>
        <button type="button" className="ks-home-card" onClick={() => go("sound", "scene")}>
          <span className="ks-thumb ks-thumb-video" aria-hidden="true">
            <img src={classroom} alt="" loading="lazy" decoding="async" />
            <span className="ks-mini-play">▶ 0:07</span>
          </span>
          <strong>사진 한 장이 짧은 영상으로</strong>
          <span>음악과 마지막 한마디를 바꿔 보세요.</span>
          <em>
            영상·음악 해 보기 <ArrowUpRight size={16} aria-hidden="true" />
          </em>
        </button>
      </div>
      <p className="ks-note">
        카드를 누르면 각 실습의 사용법을 볼 수 있어요. 결과물은 ChatGPT·Gemini 같은 AI에서
        만들어지며, 이 페이지는 입력한 내용을 어디에도 보내지 않습니다.
      </p>
    </div>
  );
}

const AiStudio = () => {
  const [params, setParams] = useSearchParams();
  const rawTab = params.get("tab");
  const tab: Tab = tabs.some((t) => t.key === rawTab) ? (rawTab as Tab) : "start";
  const rawItem = params.get("item") ?? "";
  const item =
    tab === "start"
      ? ""
      : validItems[tab].includes(rawItem)
        ? rawItem
        : defaults[tab];

  const go = (next: Tab, nextItem?: string) => {
    const query: Record<string, string> = next === "start" ? {} : { tab: next };
    if (next !== "start" && nextItem) query.item = nextItem;
    setParams(query);
    document.getElementById("ks-top")?.scrollIntoView({ block: "start" });
  };

  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>AI 실습실 | 한국AI에듀센터</title>
        <meta
          name="description"
          content="홍보 포스터, 마음 카드, 7초 영상까지. 한국AI에듀센터 AI 실습실에서 고르고 복사해 바로 만들어 보세요."
        />
      </Helmet>
      <div className="kaec-renewal kh-home ks-studio">
        <div className="kaec-wrap kh-inner" id="ks-top">
          <nav className="kh-breadcrumb" aria-label="현재 위치">
            <Link to="/">홈</Link>
            <span aria-hidden="true">›</span>
            <Link to="/experience">실습·체험</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">AI 실습실</span>
          </nav>
          <nav className="ks-tabs" aria-label="AI 실습실 메뉴">
            {tabs.map((t) => (
              <button
                type="button"
                key={t.key}
                aria-current={tab === t.key ? "page" : undefined}
                onClick={() => go(t.key)}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <header className="ks-hero">
            <p className="ks-eyebrow">KAEC · AI STUDIO</p>
            <h1>오늘은 무엇을 만들어 볼까요?</h1>
            <p>마음에 드는 결과물을 고르고, 내 일과 이야기로 바꿔 보세요.</p>
          </header>

          {tab === "start" && <StudioHome go={go} />}
          {tab === "image" && (
            <ImageStudio item={item as ImageItem} onItem={(next) => go("image", next)} />
          )}
          {tab === "writing" && (
            <WritingStudio item={item as WritingItem} onItem={(next) => go("writing", next)} />
          )}
          {tab === "sound" && (
            <SoundStudio item={item as SoundItem} onItem={(next) => go("sound", next)} />
          )}
          {tab === "news" && (
            <NewsTools item={item as NewsToolsItem} onItem={(next) => go("news", next)} />
          )}

          <aside className="ks-continue" aria-label="이어서 배우기">
            <p>
              <strong>혼자 해 보니 더 궁금해졌나요?</strong>
              <span>수업에서는 내 업무 자료로 같은 실습을 끝까지 해 봅니다.</span>
            </p>
            <div className="ks-actions">
              <Link to="/#courses" className="ks-btn ks-btn-primary">
                교육 과정 보기 <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/experience" className="ks-btn">
                다른 실습·체험 <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </BranchLayout>
  );
};

export default AiStudio;
