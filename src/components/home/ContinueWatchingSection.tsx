import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useSavedVideos } from "@/hooks/useSavedVideos";

export const ContinueWatchingSection = () => {
  const { user } = useAuth();
  const { data: savedVideos = [] } = useSavedVideos("watch_later");

  if (!user || savedVideos.length === 0) return null;

  const lastVideo = savedVideos[0];

  return (
    <section className="py-8 md:py-10">
      <div className="container-kaec">
        <h2 className="text-lg md:text-xl font-bold text-foreground mb-4">
          최근 저장한 영상 이어보기
        </h2>
        <Link
          to={`/video/${lastVideo.id}`}
          className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all group"
        >
          <div className="relative w-32 md:w-40 aspect-video rounded-lg overflow-hidden bg-muted flex-shrink-0">
            <img
              src={lastVideo.thumbnailUrl}
              alt={lastVideo.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
              <div className="w-8 h-8 rounded-full bg-background/90 flex items-center justify-center">
                <Play className="w-4 h-4 ml-0.5 text-foreground" fill="currentColor" />
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {lastVideo.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">{lastVideo.channelName}</p>
            <span className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-primary">
              이어보기 →
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
};
