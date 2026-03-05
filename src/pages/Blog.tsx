import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
 import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
 import { Calendar, BookOpen, PenSquare, Library, Wrench } from "lucide-react";
 import { Link, useNavigate } from "react-router-dom";
import { usePublishedBlogPosts } from "@/hooks/useBlog";
 import { useAuth } from "@/hooks/useAuth";
import { Helmet } from "react-helmet-async";

export default function Blog() {
  const { data: posts = [], isLoading } = usePublishedBlogPosts();
   const { isAdmin } = useAuth();
   const navigate = useNavigate();

  return (
    <Layout>
      <Helmet>
        <title>AI 도구 가이드 | KAEC</title>
        <meta name="description" content="AI 도구 활용 가이드와 실무 팁을 제공합니다." />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-kaec text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-4">
            <BookOpen className="h-4 w-4 text-accent" />
            <span className="text-white/90 text-sm">AI Guide</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            AI 도구 가이드
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            AI 도구의 활용법과 실무 적용 팁을 알기 쉽게 설명합니다.
            <br />
            초보자부터 전문가까지 모두를 위한 가이드입니다.
          </p>
           <div className="flex gap-3 mt-6 justify-center flex-wrap">
              <Button
                onClick={() => navigate('/prompt-library')}
                variant="outline"
                size="lg"
                className="gap-2 border-white/30 text-white bg-white/10 hover:bg-white/20"
              >
                <Library className="h-5 w-5" />
                프롬프트 라이브러리
              </Button>
              <Button
                onClick={() => navigate('/ai-tools-guide')}
                variant="outline"
                size="lg"
                className="gap-2 border-white/30 text-white bg-white/10 hover:bg-white/20"
              >
                <Wrench className="h-5 w-5" />
                AI 도구 가이드
              </Button>
              {isAdmin && (
                <Button
                  onClick={() => navigate('/blog/write')}
                  size="lg"
                  className="gap-2"
                >
                  <PenSquare className="h-5 w-5" />
                  글쓰기
                </Button>
              )}
            </div>
        </div>
      </section>

      {/* Blog List */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container-kaec">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full" />
                  <CardContent className="p-5">
                    <Skeleton className="h-6 w-3/4 mb-3" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground">
                아직 게시된 글이 없습니다.
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                곧 유용한 AI 가이드가 업로드됩니다.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.id} to={`/blog/${post.id}`}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 h-full">
                    {/* Thumbnail */}
                    <div className="relative h-48 overflow-hidden bg-muted">
                      {post.thumbnail_url ? (
                        <img
                          src={post.thumbnail_url}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                          <BookOpen className="h-12 w-12 text-primary/40" />
                        </div>
                      )}
                    </div>

                    <CardContent className="p-5">
                      {/* Title */}
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                        {post.title}
                      </h3>

                      {/* Summary */}
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                         {post.summary || ""}
                      </p>

                      {/* Date */}
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {new Date(post.published_at || post.created_at).toLocaleDateString('ko-KR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
