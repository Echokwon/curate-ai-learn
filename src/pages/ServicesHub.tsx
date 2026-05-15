import { useEffect, useMemo, useRef, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, ArrowRight, ExternalLink } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { allServices, serviceCategories, type ServiceItem } from '@/data/services';
import {
  trackServiceClick,
  trackServiceSearch,
  trackServiceFilter,
} from '@/hooks/useAnalytics';

const ALL = '전체';
type SortKey = 'recommended' | 'latest' | 'name';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'recommended', label: '추천순' },
  { value: 'latest', label: '최신순' },
  { value: 'name', label: '이름순' },
];

const ServicesHub = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initial state from URL
  const initialQuery = searchParams.get('q') ?? '';
  const initialCat = searchParams.get('cat') ?? ALL;
  const initialSort = (searchParams.get('sort') as SortKey) ?? 'recommended';

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [previewItem, setPreviewItem] = useState<ServiceItem | null>(null);

  // Sync state -> URL
  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (activeCategory !== ALL) next.set('cat', activeCategory);
    if (sort !== 'recommended') next.set('sort', sort);
    setSearchParams(next, { replace: true });
  }, [query, activeCategory, sort, setSearchParams]);

  // Debounced search analytics
  const searchDebounceRef = useRef<number | null>(null);
  useEffect(() => {
    if (searchDebounceRef.current) window.clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = window.setTimeout(() => {
      if (query.trim().length >= 2) trackServiceSearch(query.trim());
    }, 800);
    return () => {
      if (searchDebounceRef.current) window.clearTimeout(searchDebounceRef.current);
    };
  }, [query]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    trackServiceFilter(cat, sort);
  };

  const handleSortChange = (value: SortKey) => {
    setSort(value);
    trackServiceFilter(activeCategory, value);
  };

  const filtered = useMemo<ServiceItem[]>(() => {
    const q = query.trim().toLowerCase();
    let list = allServices.filter((item) => {
      const inCategory = activeCategory === ALL || item.category === activeCategory;
      if (!inCategory) return false;
      if (!q) return true;
      const haystack = [item.name, item.desc, item.category, ...(item.keywords ?? [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sort === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    } else if (sort === 'latest') {
      // Treat later position in source data as more recently added
      list = [...list].reverse();
    }
    return list;
  }, [query, activeCategory, sort]);

  // Group filtered results by category, preserving category order
  const grouped = useMemo(() => {
    if (sort !== 'recommended') {
      // For latest/name sort, render as a single flat list
      return [['전체 결과', filtered] as [string, ServiceItem[]]].filter(([, items]) => items.length > 0);
    }
    const map = new Map<string, ServiceItem[]>();
    for (const cat of serviceCategories) map.set(cat, []);
    for (const item of filtered) map.get(item.category)?.push(item);
    return Array.from(map.entries()).filter(([, items]) => items.length > 0);
  }, [filtered, sort]);

  const handleCardClick = (e: React.MouseEvent, item: ServiceItem) => {
    e.preventDefault();
    setPreviewItem(item);
  };

  const handleConfirmNavigate = () => {
    if (!previewItem) return;
    trackServiceClick(previewItem.href, previewItem.name);
    // Allow modal close animation
    const href = previewItem.href;
    setPreviewItem(null);
    setTimeout(() => {
      window.location.href = href;
    }, 50);
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCategory(ALL);
    setSort('recommended');
  };

  const hasActiveFilters = query || activeCategory !== ALL || sort !== 'recommended';

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero / Controls */}
        <div className="bg-secondary/40 border-b border-border py-10 md:py-14">
          <div className="container-kaec">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">전체 서비스</h1>
            <p className="text-muted-foreground mb-6">
              한국AI에듀센터의 모든 기능을 한눈에 확인하세요.
            </p>

            {/* Search */}
            <div className="relative max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="서비스 이름이나 키워드로 검색 (예: 영상, 마케팅, prompt)"
                className="pl-9 pr-9 h-11 bg-background"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="검색어 지우기"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category pills + sort */}
            <div className="flex flex-wrap items-center gap-2 mt-4">
              {[ALL, ...serviceCategories].map((cat) => (
                <Button
                  key={cat}
                  size="sm"
                  variant={activeCategory === cat ? 'default' : 'outline'}
                  onClick={() => handleCategoryChange(cat)}
                  className={
                    activeCategory === cat
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : ''
                  }
                >
                  {cat}
                </Button>
              ))}

              <div className="ml-auto flex items-center gap-2">
                {hasActiveFilters && (
                  <Button size="sm" variant="ghost" onClick={resetFilters}>
                    초기화
                  </Button>
                )}
                <Select value={sort} onValueChange={(v) => handleSortChange(v as SortKey)}>
                  <SelectTrigger className="h-9 w-[120px] bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="container-kaec py-10 space-y-10">
          {grouped.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                {query
                  ? `"${query}"에 해당하는 서비스를 찾을 수 없습니다.`
                  : '해당 카테고리에 서비스가 없습니다.'}
              </p>
            </div>
          ) : (
            grouped.map(([category, items]) => (
              <div key={category}>
                <h2 className="text-lg font-bold text-foreground mb-4 border-l-4 border-primary pl-3">
                  {category}
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    ({items.length})
                  </span>
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {items.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={(e) => handleCardClick(e, item)}
                    >
                      <Card className="h-full hover:shadow-lg hover:border-primary/50 transition-all group cursor-pointer">
                        <CardContent className="p-5 flex flex-col items-start gap-3">
                          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <item.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground text-sm">{item.name}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Preview Modal */}
      <Dialog open={!!previewItem} onOpenChange={(open) => !open && setPreviewItem(null)}>
        <DialogContent className="sm:max-w-md">
          {previewItem && (
            <>
              <DialogHeader>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <previewItem.icon className="w-7 h-7 text-primary" />
                </div>
                <DialogTitle className="text-xl">{previewItem.name}</DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-secondary text-foreground text-xs font-medium mr-2">
                    {previewItem.category}
                  </span>
                  {previewItem.desc}
                </DialogDescription>
              </DialogHeader>
              {previewItem.keywords && previewItem.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {previewItem.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              )}
              <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setPreviewItem(null)}>
                  닫기
                </Button>
                <Button
                  onClick={handleConfirmNavigate}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  바로가기
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <a
                  href={previewItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackServiceClick(previewItem.href, previewItem.name)}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-primary px-3 py-2"
                >
                  새 탭에서 열기
                  <ExternalLink className="w-3 h-3" />
                </a>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default ServicesHub;
