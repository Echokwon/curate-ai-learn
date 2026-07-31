import { Heart, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useSavedVideoIds, useToggleSave } from "@/hooks/useSavedVideos";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface VideoSaveButtonsProps {
  videoId: string;
  variant?: "icon" | "full";
  className?: string;
}

export const VideoSaveButtons = ({ videoId, variant = "full", className }: VideoSaveButtonsProps) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { data: favoriteIds = [] } = useSavedVideoIds("favorite");
  const { data: watchLaterIds = [] } = useSavedVideoIds("watch_later");
  const toggleSave = useToggleSave();

  const isFavorite = favoriteIds.includes(videoId);
  const isWatchLater = watchLaterIds.includes(videoId);

  const handleToggle = (e: React.MouseEvent, saveType: "favorite" | "watch_later", isSaved: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }
    toggleSave.mutate({ videoId, saveType, isSaved });
  };

  if (variant === "icon") {
    return (
      <div className={cn("flex gap-1", className)}>
        <button
          onClick={(e) => handleToggle(e, "favorite", isFavorite)}
          className={cn(
            "p-1.5 rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background",
            isFavorite && "text-red-500"
          )}
          title="즐겨찾기"
        >
          <Heart className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <button
          onClick={(e) => handleToggle(e, "watch_later", isWatchLater)}
          className={cn(
            "p-1.5 rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background",
            isWatchLater && "text-primary"
          )}
          title="나중에 보기"
        >
          <Clock className="h-4 w-4" fill={isWatchLater ? "currentColor" : "none"} />
        </button>
      </div>
    );
  }

  return (
    <div className={cn("flex gap-2", className)}>
      <Button
        variant={isFavorite ? "default" : "outline"}
        size="sm"
        onClick={(e) => handleToggle(e, "favorite", isFavorite)}
        disabled={toggleSave.isPending}
      >
        <Heart className="h-4 w-4 mr-1.5" fill={isFavorite ? "currentColor" : "none"} />
        {isFavorite ? "즐겨찾기 됨" : "즐겨찾기"}
      </Button>
      <Button
        variant={isWatchLater ? "default" : "outline"}
        size="sm"
        onClick={(e) => handleToggle(e, "watch_later", isWatchLater)}
        disabled={toggleSave.isPending}
      >
        <Clock className="h-4 w-4 mr-1.5" fill={isWatchLater ? "currentColor" : "none"} />
        {isWatchLater ? "나중에 보기 됨" : "나중에 보기"}
      </Button>
    </div>
  );
};
