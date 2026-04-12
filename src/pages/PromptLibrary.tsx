import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PromptCard } from "@/components/prompt/PromptCard";
import { PromptAddModal } from "@/components/prompt/PromptAddModal";
import { defaultPrompts, catLabel, type Prompt } from "@/data/promptLibraryData";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const categories = ["all", "writing", "coding", "business", "analysis", "image", "learning"] as const;
const catFilterLabel: Record<string, string> = { all: "전체", ...catLabel };

export default function PromptLibrary() {
  const { isAdmin } = useAuth();
  const [prompts, setPrompts] = useState<Prompt[]>(defaultPrompts);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [copyCount, setCopyCount] = useState(0);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return prompts.filter((p) => {
      const matchCat = filter === "all" || p.cat === filter;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [prompts, filter, search]);

  const handleLike = (id: number) => {
    setPrompts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, userLiked: !p.userLiked, likes: p.likes + (p.userLiked ? -1 : 1) }
          : p
      )
    );
  };

  const handleAdd = (newPrompt: Prompt) => {
    setPrompts((prev) => [newPrompt, ...prev]);
  };

  return (
    <Layout>
      <Helmet>
        <title>프롬프트 라이브러리 | 울산AI에듀센터</title>
        <meta name="description" content="실무에서 검증된 AI 프롬프트를 모아놓은 라이브러리입니다. 복사 한 번으로 바로 사용하세요." />
      </Helmet>

      <div className="bg-[#0b0c0e] min-h-screen text-[#f0f0ee]">
        {/* Hero */}
        <section className="max-w-[1200px] mx-auto px-6 pt-20 pb-14 relative">
          <p className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#6b7280] mb-6">
            // 실전 프롬프트 아카이브
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
            검증된 프롬프트,
            <br />
            <em className="italic font-light text-[#e8ff47]">즉시 사용 가능.</em>
          </h1>
          <p className="text-[#6b7280] text-base font-light max-w-md leading-relaxed">
            실무에서 실제로 쓰이는 프롬프트만 모았습니다. 복사 한 번으로 AI를 제대로 다루세요.
          </p>

          <div className="flex gap-12 mt-12 pt-8 border-t border-[#252830]">
            <div>
              <div className="font-mono text-3xl font-bold text-[#e8ff47] leading-none">{prompts.length}</div>
              <div className="font-mono text-[0.72rem] text-[#6b7280] mt-1 uppercase tracking-[0.12em]">총 프롬프트</div>
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-[#e8ff47] leading-none">6</div>
              <div className="font-mono text-[0.72rem] text-[#6b7280] mt-1 uppercase tracking-[0.12em]">카테고리</div>
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-[#e8ff47] leading-none">{copyCount}</div>
              <div className="font-mono text-[0.72rem] text-[#6b7280] mt-1 uppercase tracking-[0.12em]">오늘 복사 수</div>
            </div>
          </div>

          {isAdmin && (
            <Button
              onClick={() => setModalOpen(true)}
              className="absolute top-20 right-6 bg-[#e8ff47] text-[#0b0c0e] hover:bg-[#f5ff6e] font-mono text-xs font-bold tracking-wider uppercase gap-1"
            >
              <Plus className="h-3.5 w-3.5" />
              추가하기
            </Button>
          )}

          <div className="absolute right-6 top-20 font-mono text-[0.65rem] text-[#3d424d] writing-mode-vertical hidden md:block"
            style={{ writingMode: "vertical-rl" }}
          >
            PROMPT LIBRARY v2025
          </div>
        </section>

        {/* Toolbar */}
        <div className="max-w-[1200px] mx-auto px-6 pb-10">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6b7280]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="프롬프트 검색... (예: 이메일, 코드 리뷰, 번역)"
              className="w-full bg-[#111316] border border-[#252830] text-[#f0f0ee] pl-12 pr-4 py-3 text-sm outline-none focus:border-[#e8ff47] transition-colors placeholder:text-[#6b7280]"
            />
          </div>
          <div className="flex gap-2 flex-wrap items-center">
            <span className="font-mono text-[0.65rem] text-[#3d424d] uppercase tracking-[0.2em] mr-2">
              카테고리
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-3 py-1.5 font-mono text-[0.68rem] tracking-wider border transition-all",
                  filter === cat
                    ? "bg-[#e8ff47] border-[#e8ff47] text-[#0b0c0e]"
                    : "bg-[#111316] border-[#252830] text-[#6b7280] hover:border-[#6b7280] hover:text-[#f0f0ee]"
                )}
              >
                {catFilterLabel[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-[1200px] mx-auto px-6 pb-24">
          {filtered.length === 0 ? (
            <div className="text-center py-20 font-mono text-sm text-[#3d424d] tracking-wider">
              // 검색 결과가 없습니다
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#252830]">
              {filtered.map((p, i) => (
                <PromptCard
                  key={p.id}
                  prompt={p}
                  onLike={handleLike}
                  style={{ animationDelay: `${i * 0.04}s` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <PromptAddModal open={modalOpen} onOpenChange={setModalOpen} onAdd={handleAdd} />
    </Layout>
  );
}
