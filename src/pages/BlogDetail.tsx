import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, BookOpen } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useBlogPost } from "@/hooks/useBlog";
import { Helmet } from "react-helmet-async";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: post, isLoading, error } = useBlogPost(id);

  if (isLoading) {
    return (
      <Layout>
        <div className="container-kaec py-8 max-w-4xl">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-4 w-40 mb-8" />
          <Skeleton className="h-64 w-full mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="container-kaec py-16 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">글을 찾을 수 없습니다</h2>
          <p className="text-muted-foreground mb-6">
            요청하신 글이 존재하지 않거나 삭제되었습니다.
          </p>
          <Button onClick={() => navigate('/blog')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            목록으로 돌아가기
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>{post.title} | AI 도구 가이드 | KAEC</title>
        <meta name="description" content={post.summary} />
      </Helmet>

      <article className="min-h-screen">
        {/* Hero Image */}
        {post.thumbnail_url && (
          <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden bg-muted">
            <img
              src={post.thumbnail_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        )}

        <div className="container-kaec py-8 max-w-4xl">
          {/* Back Button */}
          <Link to="/blog">
            <Button variant="ghost" size="sm" className="mb-6 -ml-2">
              <ArrowLeft className="h-4 w-4 mr-2" />
              목록으로
            </Button>
          </Link>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <time>
                  {new Date(post.published_at || post.created_at).toLocaleDateString('ko-KR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
            </div>
          </header>

          {/* Summary */}
          <div className="bg-muted/50 rounded-lg p-4 mb-8 border-l-4 border-primary">
            <p className="text-muted-foreground leading-relaxed">{post.summary}</p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
            {/* Render content - supports basic formatting with line breaks */}
            {post.content.split('\n').map((paragraph, index) => {
              if (!paragraph.trim()) return <br key={index} />;
              
              // Check for headers (lines starting with #)
              if (paragraph.startsWith('### ')) {
                return <h3 key={index}>{paragraph.replace('### ', '')}</h3>;
              }
              if (paragraph.startsWith('## ')) {
                return <h2 key={index}>{paragraph.replace('## ', '')}</h2>;
              }
              if (paragraph.startsWith('# ')) {
                return <h1 key={index}>{paragraph.replace('# ', '')}</h1>;
              }
              
              // Check for list items
              if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                return (
                  <li key={index} className="ml-4 list-disc">
                    {paragraph.replace(/^[-*]\s/, '')}
                  </li>
                );
              }
              
              // Regular paragraph
              return <p key={index}>{paragraph}</p>;
            })}
          </div>

          {/* Footer Navigation */}
          <div className="mt-12 pt-8 border-t">
            <Link to="/blog">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                다른 글 보기
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </Layout>
  );
}
