import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  MessageSquare,
  Users,
  Lightbulb,
  Zap,
  Edit,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { NewsCard } from "@/components/news/NewsCard";
import { useNewsById, useRelatedNews } from "@/hooks/useNews";
import { useAuth } from "@/hooks/useAuth";
import { topicLabels } from "@/data/dummyNews";
import "@/styles/kaec-directory.css";

const facebookPostUrl = (source?: string) => {
  if (!source) return null;
  try {
    const url = new URL(source);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return [
      "facebook.com",
      "www.facebook.com",
      "m.facebook.com",
      "web.facebook.com",
    ].includes(url.hostname)
      ? url.href
      : null;
  } catch {
    return null;
  }
};

const difficultyColors: Record<string, string> = {
  입문: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  기초: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  실전: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  심화: "bg-red-500/10 text-red-600 border-red-500/20",
};

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: news, isLoading, error } = useNewsById(id || "");
  const { data: relatedNews } = useRelatedNews(
    id || "",
    news?.topic || "generative_ai",
  );
  const { isAdmin } = useAuth();
  const isCeoColumn = news?.display_tab === "ceo_column";
  const facebookUrl = isCeoColumn ? facebookPostUrl(news?.source_url) : null;

  if (isLoading) {
    return (
      <Layout>
        <div className="container-kaec py-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <Skeleton className="h-64 w-full" />
        </div>
      </Layout>
    );
  }

  if (error || !news) {
    return (
      <Layout>
        <div className="container-kaec py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">뉴스를 찾을 수 없습니다</h1>
          <Button asChild>
            <Link to="/news">뉴스 목록으로</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{news.title} - AI News | 한국AI에듀센터</title>
        <meta name="description" content={news.summary} />
      </Helmet>

      <Layout>
        <article className="kaec-directory kaec-news-detail">
          <div className="container-kaec max-w-4xl">
            {/* Back Link */}
            <div className="flex items-center justify-between mb-6">
              <Link
                to={isCeoColumn ? "/news?tab=ceo_column" : "/news"}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                {isCeoColumn ? "CEO 칼럼 목록으로" : "인사이트 목록으로"}
              </Link>
              {isCeoColumn && isAdmin && (
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/news/ceo-column/write/${id}`}>
                    <Edit className="h-4 w-4 mr-2" />
                    수정
                  </Link>
                </Button>
              )}
            </div>

            {/* Header */}
            <header className="kaec-news-detail-header">
              <p className="kaec-directory-eyebrow">
                <span />
                {isCeoColumn ? "CEO 칼럼" : "한국AI에듀센터 뉴스"}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="outline">{topicLabels[news.topic]}</Badge>
                <Badge
                  variant="outline"
                  className={difficultyColors[news.difficulty]}
                >
                  {news.difficulty}
                </Badge>
              </div>

              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                {news.title}
              </h1>

              <div className="kaec-news-detail-meta flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {new Date(news.published_at).toLocaleDateString("ko-KR")}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{news.read_time_minutes}분 읽기</span>
                </div>
                <span>출처: {news.source_name}</span>
                <ShareButtons title={news.title} />
              </div>
            </header>

            {/* Thumbnail - hide for CEO columns */}
            {!isCeoColumn && news.thumbnail_url && (
              <div className="rounded-xl overflow-hidden mb-8">
                <img
                  src={news.thumbnail_url}
                  alt={news.title}
                  className="w-full h-auto max-h-96 object-cover"
                />
              </div>
            )}

            {/* Summary */}
            <div className="bg-secondary/30 rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold mb-3">한눈에 읽기</h2>
              <p className="text-foreground leading-relaxed">{news.summary}</p>
            </div>

            {/* Render the official source, not a copied Facebook body. */}
            {facebookUrl ? (
              <section
                className="kaec-detail-facebook"
                aria-label="Facebook 원본 게시물"
              >
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kaec-detail-original"
                >
                  Facebook 원문에서 읽기 <ExternalLink size={15} />
                </a>
                <iframe
                  title={`Facebook 원문: ${news.title}`}
                  src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(facebookUrl)}&show_text=true&width=500`}
                  width="500"
                  height="800"
                  loading="lazy"
                  style={{ border: 0, width: "100%", maxWidth: 500 }}
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
                <p>
                  Facebook에서 제공하는 원본 게시물입니다. 표시되지 않거나 전체
                  글을 읽으려면 원문 링크를 이용해 주세요.
                </p>
              </section>
            ) : isCeoColumn && news.content ? (
              <div
                className="blog-content prose prose-lg max-w-none mb-8"
                dangerouslySetInnerHTML={{ __html: news.content }}
              />
            ) : (
              <>
                {/* Content Points */}
                <div className="mb-8">
                  <h2 className="text-lg font-semibold mb-4">핵심 포인트</h2>
                  <ul className="space-y-3">
                    {news.content_points.map((point, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center">
                          {index + 1}
                        </span>
                        <span className="text-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {/* KAEC Commentary - hide for CEO columns */}
            {!isCeoColumn && (
              <Card className="mb-8 border-primary/30 bg-primary/5">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    KAEC의 시선
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        왜 중요한가요?
                      </p>
                      <p className="text-foreground">
                        {news.kaec_comment_importance}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        누구에게 영향이 있나요?
                      </p>
                      <p className="text-foreground">
                        {news.kaec_comment_impact}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        지금 할 수 있는 행동
                      </p>
                      <p className="text-foreground">
                        {news.kaec_comment_action}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Source Link */}
            {news.source_url && (
              <div className="mb-8">
                <Button variant="outline" asChild>
                  <a
                    href={news.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {isCeoColumn ? "페이스북 원문 보기" : "원문 보기"}
                  </a>
                </Button>
              </div>
            )}

            {/* CTAs */}
            <div className="grid gap-3 sm:grid-cols-3 mb-12">
              <Button className="w-full" asChild>
                <Link to="/news">AI 인사이트 더 살펴보기</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/#enrollment">교육·컨설팅 문의하기</Link>
              </Button>
              <Button variant="secondary" className="w-full" asChild>
                <Link to="/news?tab=ceo_column">CEO 칼럼 전체 보기</Link>
              </Button>
            </div>

            {/* Related News */}
            {relatedNews && relatedNews.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-6">관련 뉴스</h2>
                <div className="space-y-4">
                  {relatedNews.slice(0, 6).map((item) => (
                    <NewsCard key={item.id} news={item} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </Layout>
    </>
  );
}
