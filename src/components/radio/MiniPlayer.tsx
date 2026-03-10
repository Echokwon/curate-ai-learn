import { Play, Pause, X } from "lucide-react";
import { useRadioPlayer } from "@/contexts/RadioPlayerContext";

export const MiniPlayer = () => {
  const { current, isPlaying, pause, resume, stop } = useRadioPlayer();

  if (!current) return null;

  return (
    <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50 bg-[#1a1b26] border-t border-white/10 backdrop-blur-xl">
      <div className="container-kaec flex items-center gap-3 py-2 px-4">
        {/* Thumbnail */}
        {current.thumbnail ? (
          <img src={current.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
        ) : (
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600 to-blue-500 flex-shrink-0" />
        )}

        {/* Title */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">{current.title}</p>
          <p className="text-xs text-gray-400">
            {current.type === "youtube" ? "YouTube" : "팟캐스트"}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={isPlaying ? pause : resume}
            className="w-9 h-9 rounded-full bg-violet-600 hover:bg-violet-500 flex items-center justify-center transition-colors"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 text-white fill-white" />
            ) : (
              <Play className="h-4 w-4 text-white fill-white" />
            )}
          </button>
          <button
            onClick={stop}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="h-4 w-4 text-gray-300" />
          </button>
        </div>

        {/* Hidden YouTube iframe for audio playback */}
        {current.type === "youtube" && isPlaying && (
          <iframe
            src={`https://www.youtube.com/embed/${current.youtubeId}?autoplay=1&enablejsapi=1`}
            allow="autoplay"
            className="absolute w-0 h-0 opacity-0 pointer-events-none"
            title="YouTube player"
          />
        )}
      </div>
    </div>
  );
};
