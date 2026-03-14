import { TrendingUp, Code, Lightbulb, Brain, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChannelId = "ai-trend" | "ai-coding" | "ai-tips" | "focus" | "healing";

interface Channel {
  id: ChannelId;
  label: string;
  icon: React.ElementType;
}

const channels: Channel[] = [
  { id: "ai-trend", label: "AI 트렌드", icon: TrendingUp },
  { id: "ai-coding", label: "AI 코딩", icon: Code },
  { id: "ai-tips", label: "AI 활용팁", icon: Lightbulb },
  { id: "focus", label: "집중 모드", icon: Brain },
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
