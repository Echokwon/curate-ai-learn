import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Difficulty, getDifficultyColor } from "@/data/dummyVideos";

interface DifficultyButtonProps {
  difficulty: Difficulty;
  description: string;
}

export const DifficultyButton = ({ difficulty, description }: DifficultyButtonProps) => {
  const colorClass = getDifficultyColor(difficulty);

  return (
    <Link
      to={`/roadmap?level=${difficulty}`}
      className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all"
    >
      <div
        className={cn(
          "h-12 w-12 rounded-full flex items-center justify-center text-white font-bold text-lg transition-transform group-hover:scale-110",
          colorClass
        )}
      >
        {difficulty.charAt(0)}
      </div>
      <span className="font-semibold text-foreground">{difficulty}</span>
      <span className="text-xs text-muted-foreground text-center">{description}</span>
    </Link>
  );
};
