import { useMemo, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { allServices, serviceCategories, type ServiceItem } from '@/data/services';
import { trackServiceClick } from '@/hooks/useAnalytics';

const ALL = '전체';

const ServicesHub = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>(ALL);

  const filtered = useMemo<ServiceItem[]>(() => {
    const q = query.trim().toLowerCase();
    return allServices.filter((item) => {
      const inCategory = activeCategory === ALL || item.category === activeCategory;
      if (!inCategory) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.desc,
        item.category,
        ...(item.keywords ?? []),
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [query, activeCategory]);

  // Group filtered results by category, preserving category order
  const grouped = useMemo(() => {
    const map = new Map<string, ServiceItem[]>();
    for (const cat of serviceCategories) map.set(cat, []);
    for (const item of filtered) {
      map.get(item.category)?.push(item);
    }
    return Array.from(map.entries()).filter(([, items]) => items.length > 0);
  }, [filtered]);

  const handleClick = (item: ServiceItem) => {
    trackServiceClick(item.href, item.name);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero */}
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

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[ALL, ...serviceCategories].map((cat) => (
                <Button
                  key={cat}
                  size="sm"
                  variant={activeCategory === cat ? 'default' : 'outline'}
                  onClick={() => setActiveCategory(cat)}
                  className={
                    activeCategory === cat
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : ''
                  }
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="container-kaec py-10 space-y-10">
          {grouped.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                "{query}"에 해당하는 서비스를 찾을 수 없습니다.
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
                    <Link key={item.href} to={item.href} onClick={() => handleClick(item)}>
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
    </Layout>
  );
};

export default ServicesHub;
