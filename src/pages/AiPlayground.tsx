import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAiDemos } from "@/hooks/useAiDemos";
import { useAuth } from "@/hooks/useAuth";
import { Gamepad2, Plus, Sparkles } from "lucide-react";

const AiPlayground = () => {
  const { data: demos, isLoading } = useAiDemos(true);
  const { isAdmin } = useAuth();

  return (
    <Layout>
      <Helmet>
        <title>AI 체험관 - KAEC</title>
        <meta name="description" content="AI로 만든 게임과 도구들을 직접 체험해보세요." />
      </Helmet>

      <div className="container-kaec py-8 md:py-12">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">AI 체험관</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            AI로 만든 콘텐츠를 직접 체험해보세요
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Claude, GPT 등 AI 도구로 제작된 게임과 인터랙티브 콘텐츠를 브라우저에서 바로 즐겨보세요.
          </p>
        </div>

        {/* Admin Button */}
        {isAdmin && (
          <div className="flex justify-end mb-6">
            <Button asChild>
              <Link to="/ai-playground/write">
                <Plus className="w-4 h-4 mr-2" />
                새 콘텐츠 등록
              </Link>
            </Button>
          </div>
        )}

        {/* Demos Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <Skeleton className="h-48 rounded-t-lg" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full mt-2" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : demos && demos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demos.map((demo) => (
              <Link key={demo.id} to={`/ai-playground/${demo.id}`}>
                <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden h-full">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative overflow-hidden">
                    {demo.thumbnail_url ? (
                      <img
                        src={demo.thumbnail_url}
                        alt={demo.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <Gamepad2 className="w-16 h-16 text-muted-foreground/50 group-hover:scale-110 transition-transform" />
                    )}
                    <Badge className="absolute top-3 right-3 bg-primary/90">
                      체험하기
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {demo.title}
                    </CardTitle>
                    {demo.description && (
                      <CardDescription className="line-clamp-2">
                        {demo.description}
                      </CardDescription>
                    )}
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Gamepad2 className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
            <h2 className="text-xl font-semibold mb-2">아직 등록된 콘텐츠가 없습니다</h2>
            <p className="text-muted-foreground mb-4">
              AI로 만든 게임과 도구들이 곧 추가될 예정입니다.
            </p>
            {isAdmin && (
              <Button asChild>
                <Link to="/ai-playground/write">
                  <Plus className="w-4 h-4 mr-2" />
                  첫 콘텐츠 등록하기
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AiPlayground;
