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

  // Transform code to work in browser environment
  const transformCodeForBrowser = (code: string): string => {
    // Remove import statements
    let transformed = code.replace(/^import\s+.*?['"];?\s*$/gm, '');
    
    // Remove export default statements and capture component name
    transformed = transformed.replace(/export\s+default\s+(\w+)\s*;?\s*$/gm, '// Default export: $1');
    
    // Convert "export default function Name" to "function Name"
    transformed = transformed.replace(/export\s+default\s+function\s+/g, 'function ');
    
    // Convert "export default class Name" to "class Name"  
    transformed = transformed.replace(/export\s+default\s+class\s+/g, 'class ');
    
    // Convert "export const/let/var" to just "const/let/var"
    transformed = transformed.replace(/export\s+(const|let|var)\s+/g, '$1 ');
    
    // Convert "export function" to just "function"
    transformed = transformed.replace(/export\s+function\s+/g, 'function ');
    
    // Convert "export class" to just "class"
    transformed = transformed.replace(/export\s+class\s+/g, 'class ');
    
    return transformed;
  };

  // Generate iframe content from React component code
  const iframeContent = useMemo(() => {
    if (!demo?.content) return "";

    const transformedCode = transformCodeForBrowser(demo.content);

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: hidden; background: #1a1a2e; }
    #root { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
    .loading { color: white; font-family: sans-serif; }
  </style>
</head>
<body>
  <div id="root"><p class="loading">로딩 중...</p></div>
  <script type="text/babel" data-presets="react">
    // Provide React hooks as globals
    const { useState, useEffect, useCallback, useRef, useMemo, useReducer, useContext, createContext, Fragment } = React;

    // Simple SVG Icon components (commonly used in games)
    const Star = ({ className = "", size = 24, fill = "currentColor", ...props }) => 
      React.createElement('svg', { 
        xmlns: "http://www.w3.org/2000/svg", 
        width: size, 
        height: size, 
        viewBox: "0 0 24 24", 
        fill: fill === "currentColor" ? "none" : fill, 
        stroke: "currentColor", 
        strokeWidth: 2, 
        className,
        ...props 
      }, React.createElement('polygon', { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }));
    
    const Heart = ({ className = "", size = 24, fill = "currentColor", ...props }) =>
      React.createElement('svg', { 
        xmlns: "http://www.w3.org/2000/svg", 
        width: size, 
        height: size, 
        viewBox: "0 0 24 24", 
        fill: fill === "currentColor" ? "none" : fill, 
        stroke: "currentColor", 
        strokeWidth: 2, 
        className,
        ...props 
      }, React.createElement('path', { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" }));
    
    const Trophy = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { 
        xmlns: "http://www.w3.org/2000/svg", 
        width: size, 
        height: size, 
        viewBox: "0 0 24 24", 
        fill: "none", 
        stroke: "currentColor", 
        strokeWidth: 2, 
        className,
        ...props 
      }, 
        React.createElement('path', { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" }),
        React.createElement('path', { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" }),
        React.createElement('path', { d: "M4 22h16" }),
        React.createElement('path', { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" }),
        React.createElement('path', { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" }),
        React.createElement('path', { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" })
      );

    const Coins = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { 
        xmlns: "http://www.w3.org/2000/svg", 
        width: size, 
        height: size, 
        viewBox: "0 0 24 24", 
        fill: "none", 
        stroke: "currentColor", 
        strokeWidth: 2, 
        className,
        ...props 
      }, 
        React.createElement('circle', { cx: 8, cy: 8, r: 6 }),
        React.createElement('path', { d: "M18.09 10.37A6 6 0 1 1 10.34 18" }),
        React.createElement('path', { d: "M7 6h1v4" }),
        React.createElement('path', { d: "m16.71 13.88.7.71-2.82 2.82" })
      );

    const Feather = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { 
        xmlns: "http://www.w3.org/2000/svg", 
        width: size, 
        height: size, 
        viewBox: "0 0 24 24", 
        fill: "none", 
        stroke: "currentColor", 
        strokeWidth: 2, 
        className,
        ...props 
      }, 
        React.createElement('path', { d: "M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" }),
        React.createElement('line', { x1: 16, y1: 8, x2: 2, y2: 22 }),
        React.createElement('line', { x1: 17.5, y1: 15, x2: 9, y2: 15 })
      );

    const ArrowUp = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('line', { x1: 12, y1: 19, x2: 12, y2: 5 }),
        React.createElement('polyline', { points: "5 12 12 5 19 12" })
      );

    const ArrowDown = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('line', { x1: 12, y1: 5, x2: 12, y2: 19 }),
        React.createElement('polyline', { points: "19 12 12 19 5 12" })
      );

    const ArrowLeft = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('line', { x1: 19, y1: 12, x2: 5, y2: 12 }),
        React.createElement('polyline', { points: "12 19 5 12 12 5" })
      );

    const ArrowRight = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('line', { x1: 5, y1: 12, x2: 19, y2: 12 }),
        React.createElement('polyline', { points: "12 5 19 12 12 19" })
      );

    const Play = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('polygon', { points: "5 3 19 12 5 21 5 3" })
      );

    const Pause = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('rect', { x: 6, y: 4, width: 4, height: 16 }),
        React.createElement('rect', { x: 14, y: 4, width: 4, height: 16 })
      );

    const RotateCcw = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('path', { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
        React.createElement('path', { d: "M3 3v5h5" })
      );

    const Volume2 = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('polygon', { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
        React.createElement('path', { d: "M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" })
      );

    const VolumeX = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('polygon', { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
        React.createElement('line', { x1: 23, y1: 9, x2: 17, y2: 15 }),
        React.createElement('line', { x1: 17, y1: 9, x2: 23, y2: 15 })
      );

    const X = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('line', { x1: 18, y1: 6, x2: 6, y2: 18 }),
        React.createElement('line', { x1: 6, y1: 6, x2: 18, y2: 18 })
      );

    const Check = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('polyline', { points: "20 6 9 17 4 12" })
      );

    const Settings = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('circle', { cx: 12, cy: 12, r: 3 }),
        React.createElement('path', { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" })
      );

    const Home = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('path', { d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
        React.createElement('polyline', { points: "9 22 9 12 15 12 15 22" })
      );

    const User = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('path', { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }),
        React.createElement('circle', { cx: 12, cy: 7, r: 4 })
      );

    const Zap = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('polygon', { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
      );

    const Target = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
        React.createElement('circle', { cx: 12, cy: 12, r: 6 }),
        React.createElement('circle', { cx: 12, cy: 12, r: 2 })
      );

    const Award = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('circle', { cx: 12, cy: 8, r: 6 }),
        React.createElement('path', { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" })
      );

    const Skull = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('circle', { cx: 9, cy: 12, r: 1 }),
        React.createElement('circle', { cx: 15, cy: 12, r: 1 }),
        React.createElement('path', { d: "M8 20v2h8v-2" }),
        React.createElement('path', { d: "m12.5 17-.5-1-.5 1h1z" }),
        React.createElement('path', { d: "M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20" })
      );

    const Gem = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('polygon', { points: "6 3 18 3 22 9 12 22 2 9" })
      );

    const Flag = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('path', { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" }),
        React.createElement('line', { x1: 4, y1: 22, x2: 4, y2: 15 })
      );

    const Eye = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('path', { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
        React.createElement('circle', { cx: 12, cy: 12, r: 3 })
      );

    const EyeOff = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('path', { d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" }),
        React.createElement('line', { x1: 1, y1: 1, x2: 23, y2: 23 })
      );

    const Circle = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('circle', { cx: 12, cy: 12, r: 10 })
      );

    const Square = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('rect', { x: 3, y: 3, width: 18, height: 18, rx: 2, ry: 2 })
      );

    const Triangle = ({ className = "", size = 24, ...props }) =>
      React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, className, ...props }, 
        React.createElement('path', { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" })
      );

    try {
      ${transformedCode}

      // Try to find the main component - check common naming patterns
      const componentCandidates = [
        typeof App !== 'undefined' ? App : null,
        typeof SlimeSoccer !== 'undefined' ? SlimeSoccer : null,
        typeof Game !== 'undefined' ? Game : null,
        typeof Main !== 'undefined' ? Main : null,
        typeof PlatformerGame !== 'undefined' ? PlatformerGame : null,
        typeof Platformer !== 'undefined' ? Platformer : null,
        typeof PianoPlayer !== 'undefined' ? PianoPlayer : null,
        typeof Piano !== 'undefined' ? Piano : null,
      ].filter(Boolean);

      const MainComponent = componentCandidates[0];
      
      if (MainComponent) {
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(React.createElement(MainComponent));
      } else {
        document.getElementById('root').innerHTML = '<div style="color: #ff6b6b; padding: 20px; font-family: sans-serif; text-align: center;"><h3>컴포넌트를 찾을 수 없습니다</h3><p style="margin-top: 10px; color: #aaa;">App, Game, Main, SlimeSoccer, PlatformerGame, PianoPlayer 중 하나의 이름으로 컴포넌트를 정의해주세요.</p></div>';
      }
    } catch (err) {
      document.getElementById('root').innerHTML = '<div style="color: #ff6b6b; padding: 20px; font-family: sans-serif; text-align: center;"><h3>실행 오류</h3><p style="margin-top: 10px; color: #aaa;">' + err.message + '</p></div>';
      console.error('Component Error:', err);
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
