import { Link } from "react-router-dom";
import { Clock, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Video, getDifficultyColor } from "@/hooks/useVideos";
import { VideoSaveButtons } from "@/components/video/VideoSaveButtons";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  video: Video;
  className?: string;
}

export const VideoCard = ({ video, className }: VideoCardProps) => {
  return (
    <Link to={`/video/${video.id}`}>
      <Card
        className={cn(
          "group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/50",
          className
        )}
      >
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          {/* Play overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors group-hover:bg-foreground/20">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100">
              <Play className="h-5 w-5 ml-0.5" fill="currentColor" />
            </div>
          </div>
          {/* Save buttons on hover */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <VideoSaveButtons videoId={video.id} variant="icon" />
          </div>
          {/* Duration */}
          <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-foreground/80 px-1.5 py-0.5 text-xs text-background">
            <Clock className="h-3 w-3" />
            {video.duration}
          </div>
          {/* Difficulty Badge */}
          <Badge
            className={cn(
              "absolute left-2 top-2 text-xs font-medium text-white border-0",
              getDifficultyColor(video.difficulty)
            )}
          >
            {video.difficulty}
          </Badge>
        </div>

        <CardContent className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-sm leading-snug line-clamp-2 mb-2 text-foreground group-hover:text-primary transition-colors">
            {video.title}
          </h3>

          {/* Channel */}
          <p className="text-xs text-muted-foreground mb-3">{video.channelName}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {video.toolTags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs px-2 py-0.5 font-normal">
                {tag}
              </Badge>
            ))}
          </div>

          {/* AI Reason or Summary */}
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {video.sourceType === "ai_auto" && video.aiReason ? (
              <>🤖 {video.aiReason}</>
            ) : (
              <>💡 {video.summary}</>
            )}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
};
