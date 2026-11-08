import { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Search, X } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import {
  allServices,
  serviceCategories,
  type ServiceItem,
} from "@/data/services";
import {
  trackServiceClick,
  trackServiceSearch,
  trackServiceFilter,
} from "@/hooks/useAnalytics";
import "@/styles/kaec-directory.css";

const ALL = "전체";
type SortKey = "recommended" | "latest" | "name";
const sortOptions: { value: SortKey; label: string }[] = [
  { value: "recommended", label: "추천순" },
  { value: "latest", label: "최신순" },
  { value: "name", label: "이름순" },
];
const isPreparing = (href: string) =>
  /^\/(auth|cms|mypage|saved-videos|startup|contact|contact-select|inquiry-board|inquiry|live-class)(\/|$)/.test(
    href,
  );

export default function ServicesHub() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") ?? ALL;
  const initialSort = searchParams.get("sort") as SortKey;
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [activeCategory, setActiveCategory] = useState(
    serviceCategories.includes(initialCat) ? initialCat : ALL,
  );
  const [sort, setSort] = useState<SortKey>(
    sortOptions.some((item) => item.value === initialSort)
      ? initialSort
      : "recommended",
  );

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set("q", query.trim());
    if (activeCategory !== ALL) next.set("cat", activeCategory);
    if (sort !== "recommended") next.set("sort", sort);
    setSearchParams(next, { replace: true });
  }, [query, activeCategory, sort, setSearchParams]);

  const searchDebounceRef = useRef<number | null>(null);
  useEffect(() => {
    if (searchDebounceRef.current)
      window.clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = window.setTimeout(() => {
      if (query.trim().length >= 2) trackServiceSearch(query.trim());
    }, 800);
    return () => {
      if (searchDebounceRef.current)
        window.clearTimeout(searchDebounceRef.current);
    };
  }, [query]);

  const filtered = useMemo<ServiceItem[]>(() => {
    const q = query.trim().toLowerCase();
    const list = allServices.filter(
      (item) =>
        (activeCategory === ALL || item.category === activeCategory) &&
        (!q ||
          [item.name, item.desc, item.category, ...(item.keywords ?? [])]
            .join(" ")
            .toLowerCase()
            .includes(q)),
    );
    if (sort === "name")
      return [...list].sort((a, b) => a.name.localeCompare(b.name, "ko"));
    if (sort === "latest") return [...list].reverse();
    return list;
  }, [query, activeCategory, sort]);

  const grouped = useMemo<[string, ServiceItem[]][]>(() => {
    if (sort !== "recommended")
      return filtered.length ? [["전체 결과", filtered]] : [];
    return serviceCategories
      .map(
        (category) =>
          [category, filtered.filter((item) => item.category === category)] as [
            string,
            ServiceItem[],
          ],
      )
      .filter(([, items]) => items.length > 0);
  }, [filtered, sort]);

  const resetFilters = () => {
    setQuery("");
    setActiveCategory(ALL);
    setSort("recommended");
  };
  const hasActiveFilters =
    query || activeCategory !== ALL || sort !== "recommended";

  return (
    <Layout>
      <Helmet>
        <title>전체 서비스 | 한국AI에듀센터</title>
        <meta
          name="description"
          content="AI 학습부터 도구, 콘텐츠, 컨설팅까지. 한국AI에듀센터의 서비스를 한곳에서 만나보세요."
        />
      </Helmet>
      <div className="kaec-directory">
        <section className="kaec-directory-hero">
          <div className="container-kaec">
            <p className="kaec-directory-eyebrow">
              <span /> THE KAEC COLLECTION
            </p>
            <div className="kaec-directory-heading">
              <h1>
                배움에서 실행까지.
                <br />
                <span>필요한 모든 연결.</span>
              </h1>
              <div className="kaec-directory-intro">
                <p>
                  새로운 도구를 발견하고, 지식을 쌓고,
                  <br />
                  당신의 일에 AI를 더해보세요.
                </p>
                <a href="#service-collection">
                  전체 서비스 살펴보기 <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="service-collection"
          className="container-kaec kaec-directory-content"
          aria-label="서비스 검색 및 목록"
        >
          <div className="kaec-directory-search-row">
            <div className="kaec-directory-search">
              <Search size={21} aria-hidden="true" />
              <label className="sr-only" htmlFor="kaec-service-search">
                서비스 이름이나 키워드 검색
              </label>
              <input
                id="kaec-service-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="무엇을 배우고 싶으신가요?"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="검색어 지우기"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            <label className="kaec-directory-sort">
              정렬
              <select
                value={sort}
                onChange={(event) => {
                  const value = event.target.value as SortKey;
                  setSort(value);
                  trackServiceFilter(activeCategory, value);
                }}
              >
                {sortOptions.map((option) => (
                  <option value={option.value} key={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="kaec-directory-categories" aria-label="서비스 분류">
            {[ALL, ...serviceCategories].map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={category === activeCategory}
                onClick={() => {
                  setActiveCategory(category);
                  trackServiceFilter(category, sort);
                }}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="kaec-directory-results-meta" aria-live="polite">
            <span>{filtered.length}개의 서비스</span>
            {hasActiveFilters && (
              <button type="button" onClick={resetFilters}>
                검색 초기화 <X size={14} />
              </button>
            )}
          </div>

          {grouped.length === 0 ? (
            <div className="kaec-directory-empty">
              <Search size={32} />
              <h2>아직 찾지 못했어요.</h2>
              <p>다른 키워드로 검색하거나 전체 서비스를 확인해 보세요.</p>
              <button type="button" onClick={resetFilters}>
                전체 서비스 보기 <ArrowUpRight size={16} />
              </button>
            </div>
          ) : (
            grouped.map(([category, items], groupIndex) => (
              <section
                className="kaec-service-group"
                key={category}
                aria-labelledby={`service-group-${groupIndex}`}
              >
                <div className="kaec-service-group-heading">
                  <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                  <h2 id={`service-group-${groupIndex}`}>{category}</h2>
                </div>
                <div className="kaec-service-grid">
                  {items.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="kaec-service-card"
                      onClick={() => trackServiceClick(item.href, item.name)}
                    >
                      <div className="kaec-service-card-top">
                        <item.icon
                          size={27}
                          strokeWidth={1.4}
                          aria-hidden="true"
                        />
                        {isPreparing(item.href) ? (
                          <span className="kaec-service-status">준비중</span>
                        ) : (
                          <ArrowUpRight
                            size={21}
                            className="kaec-service-arrow"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
                      <span className="kaec-service-card-link">
                        {isPreparing(item.href) ? "안내 보기" : "살펴보기"}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))
          )}
          <aside className="kaec-directory-help">
            <div>
              <span>LET’S FIND YOUR NEXT STEP</span>
              <h2>어디서부터 시작할지 고민되시나요?</h2>
              <p>당신에게 맞는 교육 방향을 함께 찾아드립니다.</p>
            </div>
            <Link to="/#enrollment">
              교육 상담하기 <ArrowUpRight size={20} />
            </Link>
          </aside>
        </section>
      </div>
    </Layout>
  );
}
