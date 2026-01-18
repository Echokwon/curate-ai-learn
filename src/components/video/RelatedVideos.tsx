import { Link } from "react-router-dom";
import { useVideos, Video, getDifficultyColor } from "@/hooks/useVideos";
import { Badge } from "@/components/ui/badge";
import { Play, Clock } from "lucide-react";

interface RelatedVideosProps {
  videos: Video[];
  currentVideoId: string;
}

export const RelatedVideos = ({ videos, currentVideoId }: RelatedVideosProps) => {
  const { data: allVideos = [] } = useVideos();
  
  // Get additional videos if we don't have enough related ones
  const displayVideos = videos.length >= 6 
    ? videos.slice(0, 6) 
    : [
        ...videos,
        ...allVideos
          .filter(v => v.id !== currentVideoId && !videos.find(rv => rv.id === v.id))
          .slice(0, 6 - videos.length)
      ];

  return (
    <div className="sticky top-4">
      <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
        <Play className="w-5 h-5 text-primary" />
        관련 영상
      </h2>
      
      <div className="space-y-3">
        {displayVideos.map((video) => (
          <Link
            key={video.id}
            to={`/video/${video.id}`}
            className="flex gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors group"
          >
            {/* Thumbnail */}
            <div className="relative w-28 h-16 md:w-32 md:h-[72px] flex-shrink-0 rounded-lg overflow-hidden bg-muted">
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Duration Badge */}
              <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {video.duration}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0 py-0.5">
              <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                {video.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge 
                  variant="secondary" 
                  className={`${getDifficultyColor(video.difficulty)} text-white text-[10px] px-1.5 py-0`}
                >
                  {video.difficulty}
                </Badge>
                <span className="text-xs text-muted-foreground truncate">
                  {video.channelName}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
