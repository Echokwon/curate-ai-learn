import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useLiveSettings } from "@/hooks/useLiveSettings";
import { Radio, PlayCircle, Calendar } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const trackLiveView = async () => {
  try {
    const sessionKey = "kaec_session_id";
    const sessionId =
      localStorage.getItem(sessionKey) ||
      `anon_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(sessionKey, sessionId);
    await supabase.from("page_views").insert({
      session_id: sessionId,
      page_path: "/_event/live_view",
      page_title: "live_view",
      referrer: window.location.pathname,
    });
  } catch {
    // ignore
  }
};

const LiveClass = () => {
  const { data: live, isLoading } = useLiveSettings();

  useEffect(() => {
    trackLiveView();
  }, []);

  return (
    <Layout>
      <Helmet>
        <title>라이브 강의 | 한국AI에듀센터</title>
        <meta name="description" content="회원 전용 라이브 강의를 시청하세요." />
      </Helmet>

      <div className="container-kaec py-10 max-w-5xl">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground flex items-center gap-2">
            <Radio className="w-7 h-7 text-primary" />
            라이브 강의
          </h1>
          <p className="text-muted-foreground mt-2">회원 전용 실시간 강의를 시청하실 수 있습니다.</p>
        </div>

        {isLoading ? (
          <Skeleton className="h-96 w-full" />
        ) : live?.is_live && live.embed_url ? (
          <Card className="overflow-hidden">
            <div className="bg-red-500 text-white px-4 py-2 flex items-center gap-2 text-sm font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
              </span>
              LIVE 진행 중
            </div>
            <CardContent className="p-0">
              <AspectRatio ratio={16 / 9}>
                <iframe
                  src={live.embed_url}
                  title={live.title || "라이브 강의"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </AspectRatio>
              <div className="p-5 space-y-3">
                <h2 className="text-xl font-bold text-foreground">{live.title || "라이브 강의"}</h2>
                {live.notice && (
                  <div className="bg-muted/50 border border-border rounded-md p-3 text-sm text-foreground whitespace-pre-line">
                    {live.notice}
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  ※ 본 라이브는 회원 전용 콘텐츠입니다. 외부 공유 및 무단 녹화를 금지합니다.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : live?.vod_video_id || live?.vod_url ? (
          <Card>
            <CardContent className="p-8 text-center space-y-4">
              <PlayCircle className="w-12 h-12 text-primary mx-auto" />
              <h2 className="text-xl font-bold">라이브가 종료되었습니다</h2>
              <p className="text-muted-foreground">다시보기를 통해 강의를 시청하실 수 있습니다.</p>
              {live.vod_video_id ? (
                <Button asChild>
                  <Link to={`/video/${live.vod_video_id}`}>다시보기 시청</Link>
                </Button>
              ) : (
                <Button asChild>
                  <a href={live.vod_url!} target="_blank" rel="noopener noreferrer">
                    다시보기 시청
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-12 text-center space-y-3">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto" />
              <h2 className="text-xl font-bold">예정된 라이브가 없습니다</h2>
              <p className="text-muted-foreground">
                새로운 라이브 강의가 시작되면 알림으로 알려드릴게요.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default LiveClass;
