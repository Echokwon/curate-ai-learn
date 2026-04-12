import { useParams, useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAiDemo } from "@/hooks/useAiDemos";
import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft, Edit, Maximize2, Minimize2 } from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";
import { IFRAME_ICON_DEFINITIONS } from "@/components/playground/iframeIcons";

const AiPlaygroundPlay = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: demo, isLoading, error } = useAiDemo(id || "");
  const { isAdmin } = useAuth();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Transform code to work in browser environment
  const transformCodeForBrowser = (code: string): string => {
    let transformed = code;
    // Remove import statements
    transformed = transformed.replace(/^import\s+.*?['"];?\s*$/gm, '');
    // Convert "export default function/class Name" to plain declaration
    transformed = transformed.replace(/export\s+default\s+function\s+/g, 'function ');
    transformed = transformed.replace(/export\s+default\s+class\s+/g, 'class ');
    // Remove standalone "export default Name;"
    transformed = transformed.replace(/export\s+default\s+(\w+)\s*;?\s*$/gm, '// Default export: $1');
    // Convert "export const/let/var/function/class" to plain
    transformed = transformed.replace(/export\s+(const|let|var)\s+/g, '$1 ');
    transformed = transformed.replace(/export\s+function\s+/g, 'function ');
    transformed = transformed.replace(/export\s+class\s+/g, 'class ');
    return transformed;
  };

  // Extract the default export component name from original code
  const getDefaultExportName = (code: string): string | null => {
    // "export default function ComponentName"
    const funcMatch = code.match(/export\s+default\s+function\s+(\w+)/);
    if (funcMatch) return funcMatch[1];
    // "export default class ComponentName"
    const classMatch = code.match(/export\s+default\s+class\s+(\w+)/);
    if (classMatch) return classMatch[1];
    // "export default ComponentName" (standalone)
    const nameMatch = code.match(/export\s+default\s+(\w+)\s*;?\s*$/m);
    if (nameMatch) return nameMatch[1];
    return null;
  };

  // Generate iframe content from React component code
  const iframeContent = useMemo(() => {
    if (!demo?.content) return "";

    const defaultExport = getDefaultExportName(demo.content);
    const transformedCode = transformCodeForBrowser(demo.content);

    // Build dynamic component detection: try default export first, then common names
    const fallbackNames = ['App', 'Game', 'Main', 'Component'];
    const candidateList = defaultExport 
      ? [defaultExport, ...fallbackNames.filter(n => n !== defaultExport)]
      : fallbackNames;
    
    const candidateChecks = candidateList
      .map(name => `typeof ${name} !== 'undefined' ? ${name} : null`)
      .join(',\n        ');

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"><\/script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"><\/script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"><\/script>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: auto; background: #1a1a2e; }
    #root { width: 100%; min-height: 100%; }
    .loading { color: white; font-family: sans-serif; text-align: center; padding: 20px; }
  </style>
</head>
<body>
  <div id="root"><p class="loading">로딩 중...</p></div>
  <script type="text/babel" data-presets="react">
    const { useState, useEffect, useCallback, useRef, useMemo, useReducer, useContext, createContext, Fragment } = React;

    ${IFRAME_ICON_DEFINITIONS}

    try {
      ${transformedCode}

      const componentCandidates = [
        ${candidateChecks}
      ].filter(Boolean);

      const MainComponent = componentCandidates[0];
      
      if (MainComponent) {
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(React.createElement(MainComponent));
      } else {
        document.getElementById('root').innerHTML = '<div style="color: #ff6b6b; padding: 20px; font-family: sans-serif; text-align: center;"><h3>컴포넌트를 찾을 수 없습니다</h3><p style="margin-top: 10px; color: #aaa;">컴포넌트를 export default로 내보내주세요.</p></div>';
      }
    } catch (err) {
      document.getElementById('root').innerHTML = '<div style="color: #ff6b6b; padding: 20px; font-family: sans-serif; text-align: center;"><h3>실행 오류</h3><p style="margin-top: 10px; color: #aaa;">' + err.message + '</p></div>';
      console.error('Component Error:', err);
    }
  <\/script>
</body>
</html>`;
    return html;
  }, [demo?.content]);

  const toggleFullscreen = () => {
    if (!iframeRef.current) return;
    if (!isFullscreen) {
      iframeRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  if (error) {
    navigate("/ai-playground");
    return null;
  }

  return (
    <Layout>
      <Helmet>
        <title>{demo?.title || "AI 체험"} - 한국AI에듀센터 AI 체험관</title>
        <meta name="description" content={demo?.description || "AI로 만든 콘텐츠 체험"} />
      </Helmet>

      <div className="container-kaec py-6">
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
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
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

        {demo?.description && (
          <p className="text-muted-foreground mb-4">{demo.description}</p>
        )}

        {isLoading ? (
          <Skeleton className="w-full aspect-video rounded-lg" />
        ) : (
          <div className="w-full bg-muted rounded-lg overflow-hidden border" style={{ height: 'calc(100vh - 200px)', minHeight: '400px' }}>
            <iframe
              ref={iframeRef}
              srcDoc={iframeContent}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin"
              title={demo?.title || "AI Demo"}
              style={{ display: 'block' }}
            />
          </div>
        )}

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
