import { useState, useRef, useEffect } from "react";
import { Compass, ExternalLink, X } from "lucide-react";

const links = [
  { name: "ChatGPT", url: "https://chat.openai.com" },
  { name: "Gemini", url: "https://gemini.google.com" },
  { name: "Claude", url: "https://claude.ai" },
  { name: "Perplexity", url: "https://www.perplexity.ai" },
  { name: "Grok", url: "https://grok.x.ai" },
  { name: "Microsoft Copilot", url: "https://copilot.microsoft.com" },
  { name: "Midjourney", url: "https://www.midjourney.com" },
  { name: "Leonardo AI", url: "https://leonardo.ai" },
  { name: "Stable Diffusion", url: "https://stability.ai" },
  { name: "Runway", url: "https://runwayml.com" },
  { name: "Sora", url: "https://openai.com/sora" },
  { name: "Suno AI", url: "https://suno.ai" },
  { name: "Udio", url: "https://udio.com" },
  { name: "Notion AI", url: "https://www.notion.so/product/ai" },
  { name: "Grammarly", url: "https://www.grammarly.com" },
  { name: "Futurepedia", url: "https://www.futurepedia.io" },
  { name: "AIxploria", url: "https://www.aixploria.com" },
];

export const BottomDock = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999]"
    >
      {/* Drawer Panel */}
      <div
        className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-[90vw] max-w-md rounded-2xl border border-white/10 bg-[rgba(15,20,35,0.92)] backdrop-blur-xl shadow-2xl transition-all duration-300 ease-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h3 className="text-sm font-semibold text-white/90">AI 바로가기</h3>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white/80"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Links Grid */}
        <div className="max-h-[60vh] overflow-y-auto px-3 pb-4">
          <div className="grid grid-cols-2 gap-1.5">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  const w = window.open(link.url, "_blank", "noopener,noreferrer");
                  if (!w) {
                    window.location.href = link.url;
                  }
                }}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/40" />
                <span className="truncate">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[rgba(15,20,35,0.85)] px-5 py-3 text-sm font-medium text-white/90 shadow-lg backdrop-blur-xl transition-all hover:bg-[rgba(15,20,35,0.95)] hover:shadow-xl active:scale-95"
      >
        <Compass className="h-4 w-4" />
        바로가기
      </button>
    </div>
  );
};
