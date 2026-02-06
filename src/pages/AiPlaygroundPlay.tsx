import { useParams, useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAiDemo } from "@/hooks/useAiDemos";
import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft, Edit, Maximize2, Minimize2 } from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";

const AiPlaygroundPlay = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: demo, isLoading, error } = useAiDemo(id || "");
  const { isAdmin } = useAuth();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Generate iframe content from React component code
  const iframeContent = useMemo(() => {
    if (!demo?.content) return "";

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: hidden; }
    #root { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${demo.content}

    // Try to find the default export or main component
    const components = [
      typeof App !== 'undefined' ? App : null,
      typeof SlimeSoccer !== 'undefined' ? SlimeSoccer : null,
      typeof Game !== 'undefined' ? Game : null,
      typeof Main !== 'undefined' ? Main : null,
    ].filter(Boolean);

    const MainComponent = components[0];
    
    if (MainComponent) {
      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(<MainComponent />);
    } else {
      document.getElementById('root').innerHTML = '<div style="color: red; padding: 20px;">컴포넌트를 찾을 수 없습니다.</div>';
    }
  </script>
</body>
</html>`;
    return html;
  }, [demo?.content]);

  const toggleFullscreen = () => {
    if (!iframeRef.current) return;
    
    if (!isFullscreen) {
      if (iframeRef.current.requestFullscreen) {
        iframeRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  if (error) {
    navigate("/ai-playground");
    return null;
  }

  return (
    <Layout>
      <Helmet>
        <title>{demo?.title || "AI 체험"} - KAEC AI 체험관</title>
        <meta name="description" content={demo?.description || "AI로 만든 콘텐츠 체험"} />
      </Helmet>

      <div className="container-kaec py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/ai-playground")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              목록으로
            </Button>
            {isLoading ? (
              <Skeleton className="h-8 w-48" />
            ) : (
              <h1 className="text-xl md:text-2xl font-bold">{demo?.title}</h1>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={toggleFullscreen}>
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </Button>
            {isAdmin && id && (
              <Button variant="outline" size="sm" asChild>
                <Link to={`/ai-playground/write/${id}`}>
                  <Edit className="w-4 h-4 mr-2" />
                  수정
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Description */}
        {demo?.description && (
          <p className="text-muted-foreground mb-4">{demo.description}</p>
        )}

        {/* Game Container */}
        {isLoading ? (
          <Skeleton className="w-full aspect-video rounded-lg" />
        ) : (
          <div className="w-full bg-muted rounded-lg overflow-hidden border">
            <iframe
              ref={iframeRef}
              srcDoc={iframeContent}
              className="w-full aspect-video"
              sandbox="allow-scripts allow-same-origin"
              title={demo?.title || "AI Demo"}
            />
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h3 className="font-semibold mb-2">안내</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• 전체화면 버튼을 눌러 더 큰 화면으로 즐길 수 있습니다.</li>
            <li>• 게임마다 조작법이 다를 수 있으니 화면 안내를 참고해주세요.</li>
            <li>• 일부 콘텐츠는 모바일에서 정상 작동하지 않을 수 있습니다.</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default AiPlaygroundPlay;
