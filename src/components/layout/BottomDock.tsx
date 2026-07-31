import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Compass, X } from "lucide-react";

const categories = [
  {
    label: "AI 챗봇",
    items: [
      { name: "ChatGPT", url: "https://chat.openai.com", icon: "https://www.google.com/s2/favicons?domain=chat.openai.com&sz=64" },
      { name: "Gemini", url: "https://gemini.google.com", icon: "https://www.google.com/s2/favicons?domain=gemini.google.com&sz=64" },
      { name: "Claude", url: "https://claude.ai", icon: "https://www.google.com/s2/favicons?domain=claude.ai&sz=64" },
      { name: "Grok", url: "https://grok.x.ai", icon: "https://www.google.com/s2/favicons?domain=grok.x.ai&sz=64" },
    ],
  },
  {
    label: "AI 콘텐츠 생성",
    items: [
      { name: "Suno", url: "https://suno.ai", icon: "https://www.google.com/s2/favicons?domain=suno.ai&sz=64" },
      { name: "Udio", url: "https://udio.com", icon: "https://www.google.com/s2/favicons?domain=udio.com&sz=64" },
      { name: "Midjourney", url: "https://www.midjourney.com", icon: "https://www.google.com/s2/favicons?domain=midjourney.com&sz=64" },
    ],
  },
];

export const BottomDock = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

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
        className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-[90vw] max-w-sm rounded-2xl border border-white/10 bg-[rgba(15,20,35,0.95)] backdrop-blur-xl shadow-2xl transition-all duration-300 ease-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-1">
          <h3 className="text-sm font-semibold text-white/90">AI 바로가기</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsOpen(false);
                navigate("/ai-tools-guide");
                window.scrollTo(0, 0);
              }}
              className="text-[11px] text-white/50 hover:text-white/80 transition-colors"
            >
              더보기 →
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white/80"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="px-5 pb-5 pt-2 space-y-4">
          {categories.map((cat) => (
            <div key={cat.label}>
              <p className="text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-2.5">
                {cat.label}
              </p>
              <div className="grid grid-cols-4 gap-3">
                {cat.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center transition-colors group-hover:bg-white/20">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="h-7 w-7 rounded-md object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                    <span className="text-[11px] text-white/70 group-hover:text-white/90 transition-colors truncate max-w-full">
                      {item.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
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
