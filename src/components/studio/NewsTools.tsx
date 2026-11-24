import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { NewsItem } from "@/data/dummyNews";
import { SubTabs } from "./shared";

function LatestNews() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["studio-latest-news"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("published_at", { ascending: false });
      if (error) throw error;
      return (data as NewsItem[]).filter((item) => item.display_tab !== "ceo_column").slice(0, 4);
    },
  });
  return (
    <section aria-labelledby="ks-news-title">
      <p className="ks-kicker">KAEC · 오늘의 AI 소식</p>
      <h2 id="ks-news-title" className="ks-h2">최근 AI 소식, 읽고 바로 해 보기</h2>
      <p className="ks-lead">
        새 소식을 읽은 뒤, 아래 '첫 행동' 한 가지만 내 일에 적용해 보세요.
      </p>
      {isLoading ? (
        <div className="kaec-loading-block" aria-label="소식 불러오는 중" />
      ) : isError ? (
        <p className="ks-note">소식을 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.</p>
      ) : data.length ? (
        <div className="ks-news-grid">
          {data.map((item, index) => (
            <article className="ks-card ks-news" key={item.id}>
              <span className="ks-news-no">{String(index + 1).padStart(2, "0")}</span>
              <time dateTime={item.published_at?.slice(0, 10)}>
                {item.published_at?.slice(0, 10).replace(/-/g, ".")}
              </time>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="ks-first-action">
                <strong>첫 행동</strong>
                <span>이 소식에서 내 일과 닿는 단어 하나를 골라, AI에게 "내 업무에 어떻게 쓸 수 있을까?"라고 물어보세요.</span>
              </div>
              <Link to={`/news/${item.id}`} className="ks-link">
                자세히 읽기 <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="ks-note">새로운 소식을 준비하고 있습니다.</p>
      )}
      <Link to="/news" className="ks-link ks-more-link">
        지난 AI 소식 전체 보기 <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </section>
  );
}

const tools = [
  { name: "ChatGPT", use: "글쓰기·요약·아이디어, 이미지 만들기", href: "https://chatgpt.com/" },
  { name: "Gemini", use: "구글 문서·메일과 함께 쓰기, 이미지 만들기", href: "https://gemini.google.com/" },
  { name: "Claude", use: "긴 문서 읽고 정리하기, 보고서 다듬기", href: "https://claude.ai/" },
  { name: "Perplexity", use: "출처가 붙은 검색과 자료 조사", href: "https://www.perplexity.ai/" },
  { name: "Canva", use: "포스터·카드뉴스·발표 자료 디자인", href: "https://www.canva.com/" },
  { name: "Suno", use: "가사와 분위기로 짧은 노래 만들기", href: "https://suno.com/" },
  { name: "CapCut", use: "사진·영상 짧게 편집하고 자막 넣기", href: "https://www.capcut.com/" },
  { name: "Gamma", use: "글 몇 줄로 발표 자료 초안 만들기", href: "https://gamma.app/" },
];

function ToolList() {
  return (
    <section aria-labelledby="ks-tools-title">
      <p className="ks-kicker">자주 쓰는 AI 도구</p>
      <h2 id="ks-tools-title" className="ks-h2">무엇을 하고 싶은지로 골라요</h2>
      <ul className="ks-tool-list">
        {tools.map((tool) => (
          <li key={tool.name}>
            <a href={tool.href} target="_blank" rel="noopener noreferrer">
              <strong>{tool.name}</strong>
              <span>{tool.use}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p className="ks-note">
        각 서비스의 요금·이용 조건은 수시로 바뀝니다. 회사 자료를 넣기 전에는 보안 정책을
        먼저 확인해 주세요.
      </p>
      <div className="ks-actions">
        <Link to="/ai-tools-guide" className="ks-btn ks-btn-primary">
          AI 도구 가이드 전체 보기 <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link to="/ai-tools-recommend" className="ks-btn">
          목적별 도구 추천 받기 <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function UsageGuide() {
  const items = [
    ["입력한 내용은 보내지 않아요", "이 페이지는 요청문을 만들어 주는 곳입니다. 입력한 글은 내 브라우저 안에서만 쓰이고 어디에도 저장·전송되지 않습니다."],
    ["결과물은 꼭 확인해요", "AI가 만든 글자·숫자·사실은 틀릴 수 있습니다. 특히 가게 이름, 날짜, 가격은 다시 확인해 주세요."],
    ["사람과 상표는 조심해요", "실제 인물 얼굴이나 다른 회사 로고는 허락 없이 넣지 않습니다."],
    ["회사 자료는 규칙대로", "고객 정보나 내부 문서는 회사 보안 규칙에서 허용한 AI에만 넣어 주세요."],
  ];
  return (
    <section aria-labelledby="ks-guide-title">
      <p className="ks-kicker">자료 이용 안내</p>
      <h2 id="ks-guide-title" className="ks-h2">안심하고 쓰기 위한 네 가지</h2>
      <div className="ks-tip-grid">
        {items.map(([title, desc]) => (
          <article className="ks-card ks-tip" key={title}>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

type NewsToolsItem = "news" | "tools" | "guide";
const subTabs = [
  { key: "news", label: "AI 소식" },
  { key: "tools", label: "자주 쓰는 도구" },
  { key: "guide", label: "이용 안내" },
] as const;

export function NewsTools({
  item,
  onItem,
}: {
  item: NewsToolsItem;
  onItem: (item: NewsToolsItem) => void;
}) {
  return (
    <div className="ks-panel">
      <SubTabs items={subTabs} value={item} onChange={onItem} label="소식·도구 고르기" />
      {item === "news" && <LatestNews />}
      {item === "tools" && <ToolList />}
      {item === "guide" && <UsageGuide />}
    </div>
  );
}

export type { NewsToolsItem };
