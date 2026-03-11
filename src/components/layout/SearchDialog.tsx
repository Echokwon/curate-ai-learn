import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Video, Newspaper, BookOpen } from "lucide-react";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { supabase } from "@/integrations/supabase/client";

interface SearchResult {
  id: string;
  title: string;
  summary: string;
  type: "video" | "news" | "blog";
}

export const SearchDialog = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const search = useCallback(async (q: string) => {
    if (q.length < 2) { setResults([]); return; }
    setLoading(true);
    const pattern = `%${q}%`;

    const [videos, news, blogs] = await Promise.all([
      supabase.from("videos").select("id, title, summary").or(`title.ilike.${pattern},summary.ilike.${pattern}`).limit(5),
      supabase.from("news").select("id, title, summary").or(`title.ilike.${pattern},summary.ilike.${pattern}`).limit(5),
      supabase.from("blog_posts").select("id, title, summary").eq("is_published", true).or(`title.ilike.${pattern},summary.ilike.${pattern}`).limit(5),
    ]);

    const mapped: SearchResult[] = [
      ...(videos.data || []).map((v) => ({ ...v, type: "video" as const })),
      ...(news.data || []).map((n) => ({ ...n, type: "news" as const })),
      ...(blogs.data || []).map((b) => ({ ...b, type: "blog" as const })),
    ];
    setResults(mapped);
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => search(query), 300);
    return () => clearTimeout(timer);
  }, [query, search]);

  // Ctrl+K shortcut
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const go = (r: SearchResult) => {
    onOpenChange(false);
    setQuery("");
    const paths = { video: `/video/${r.id}`, news: `/news/${r.id}`, blog: `/blog/${r.id}` };
    navigate(paths[r.type]);
  };

  const icons = { video: Video, news: Newspaper, blog: BookOpen };
  const labels = { video: "영상", news: "뉴스", blog: "블로그" };

  const grouped = (["video", "news", "blog"] as const).map((t) => ({
    type: t,
    items: results.filter((r) => r.type === t),
  })).filter((g) => g.items.length > 0);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} shouldFilter={false}>
      <CommandInput
        placeholder="영상, 뉴스, 블로그 통합 검색..."
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
              <span>검색 중...</span>
            </div>
          ) : query.length < 2 ? (
            <span>검색어를 2글자 이상 입력해주세요</span>
          ) : (
            <div className="space-y-2">
              <p>검색 결과가 없습니다. 다른 키워드로 검색해보세요.</p>
              <button
                className="text-sm text-accent hover:underline"
                onClick={() => { onOpenChange(false); setQuery(""); navigate("/categories"); }}
              >
                카테고리에서 직접 찾아보기 →
              </button>
            </div>
          )}
        </CommandEmpty>
        {grouped.map((g) => {
          const Icon = icons[g.type];
          return (
            <CommandGroup key={g.type} heading={labels[g.type]}>
              {g.items.map((item) => (
                <CommandItem key={item.id} onSelect={() => go(item)} className="cursor-pointer">
                  <Icon className="mr-2 h-4 w-4 flex-shrink-0" />
                  <div className="flex flex-col overflow-hidden">
                    <span className="truncate font-medium">{item.title}</span>
                    <span className="truncate text-xs text-muted-foreground">{item.summary}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          );
        })}
      </CommandList>
    </CommandDialog>
  );
};
