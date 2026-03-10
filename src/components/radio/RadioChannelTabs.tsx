import { Radio, BookOpen, Brain, Cpu, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChannelId = "ai-briefing" | "edu-talk" | "focus" | "ai-life" | "healing";

interface Channel {
  id: ChannelId;
  label: string;
  icon: React.ElementType;
}

const channels: Channel[] = [
  { id: "ai-briefing", label: "AI 브리핑", icon: Radio },
  { id: "edu-talk", label: "에듀 토크", icon: BookOpen },
  { id: "focus", label: "집중 모드", icon: Brain },
  { id: "ai-life", label: "AI 라이프", icon: Cpu },
  { id: "healing", label: "힐링 채널", icon: Heart },
];

interface Props {
  active: ChannelId;
  onChange: (id: ChannelId) => void;
}

export const RadioChannelTabs = ({ active, onChange }: Props) => (
  <div className="w-full overflow-x-auto scrollbar-hide">
    <div className="flex gap-2 min-w-max px-1 py-2">
      {channels.map((ch) => {
        const Icon = ch.icon;
        const isActive = active === ch.id;
        return (
          <button
            key={ch.id}
            onClick={() => onChange(ch.id)}
            className={cn(
              "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap",
              isActive
                ? "bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-lg shadow-violet-500/25"
                : "bg-white/10 text-gray-300 hover:bg-white/15 hover:text-white"
            )}
          >
            <Icon className="h-4 w-4" />
            {ch.label}
          </button>
        );
      })}
    </div>
  </div>
);
