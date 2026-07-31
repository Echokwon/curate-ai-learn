import { useState } from "react";
import { Copy, Check, Share2, Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Prompt, catLabel, catColors } from "@/data/promptLibraryData";

interface PromptCardProps {
  prompt: Prompt;
  onLike: (id: number) => void;
  style?: React.CSSProperties;
}

export function PromptCard({ prompt, onLike, style }: PromptCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const colors = catColors[prompt.cat] || catColors.other;

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(prompt.prompt);
    setCopied(true);
    toast.success("클립보드에 복사됨!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `[${prompt.title}]\n\n${prompt.prompt}`;
    if (navigator.share) {
      await navigator.share({ title: prompt.title, text });
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("프롬프트가 복사되었습니다!");
    }
  };

  return (
    <div
      className="bg-white p-6 flex flex-col gap-4 transition-colors hover:bg-secondary"
      style={style}
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <span
          className={cn(
            "font-mono text-[0.62rem] tracking-[0.2em] uppercase px-2 py-0.5 border",
            colors.text,
            colors.border
          )}
        >
          {catLabel[prompt.cat] || "기타"}
        </span>
        <button
          onClick={() => onLike(prompt.id)}
          className={cn(
            "flex items-center gap-1 font-mono text-[0.65rem] cursor-pointer transition-colors",
            prompt.userLiked ? "text-red-500" : "text-muted-foreground hover:text-red-500"
          )}
        >
          <Heart className="h-3 w-3" fill={prompt.userLiked ? "currentColor" : "none"} />
          {prompt.likes}
        </button>
      </div>

      {/* Title & Desc */}
      <div>
        <h3 className="text-[1.05rem] font-semibold leading-snug mb-1 text-foreground">
          {prompt.title}
        </h3>
        <p className="text-[0.82rem] text-muted-foreground leading-relaxed font-light">
          {prompt.desc}
        </p>
      </div>

      {/* Prompt Box */}
      <div
        onClick={() => setExpanded(!expanded)}
        className={cn(
          "bg-background border-l-2 border-primary px-4 py-3 font-mono text-[0.72rem] text-foreground leading-[1.7] whitespace-pre-wrap break-all cursor-pointer relative transition-all overflow-hidden rounded-r",
          expanded ? "max-h-[500px]" : "max-h-[100px]"
        )}
      >
        {prompt.prompt}
        {!expanded && (
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex gap-1.5 flex-wrap">
          {prompt.tags.map((tag) => (
            <span
              key={tag}
              className="bg-secondary text-muted-foreground text-[0.62rem] px-2 py-0.5 font-mono rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={handleCopy}
            className={cn(
              "w-8 h-8 flex items-center justify-center transition-colors rounded",
              copied
                ? "bg-primary text-white"
                : "bg-secondary text-muted-foreground hover:bg-primary hover:text-white"
            )}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={handleShare}
            className="w-8 h-8 flex items-center justify-center bg-secondary text-muted-foreground hover:bg-primary hover:text-white transition-colors rounded"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
