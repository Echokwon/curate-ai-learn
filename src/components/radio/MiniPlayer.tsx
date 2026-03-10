import { useState } from "react";
import { Play, Pause, X, Volume2, VolumeX, Maximize2, Minimize2 } from "lucide-react";
import { useRadioPlayerSafe } from "@/contexts/RadioPlayerContext";
import { Slider } from "@/components/ui/slider";

export const MiniPlayer = () => {
  const ctx = useRadioPlayerSafe();
  const [showVolume, setShowVolume] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.7);
  const [expanded, setExpanded] = useState(false);

  if (!ctx || !ctx.current) return null;

  const { current, isPlaying, volume, pause, resume, stop, setVolume } = ctx;

  const toggleMute = () => {
    if (volume > 0) {
      setPrevVolume(volume);
      setVolume(0);
    } else {
      setVolume(prevVolume);
    }
  };

  return (
    <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50 bg-[#1a1b26]/95 border-t border-white/10 backdrop-blur-xl">
      {/* Expanded YouTube player */}
      {current.type === "youtube" && expanded && (
        <div className="w-full aspect-video max-h-[40vh] bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${current.youtubeId}?autoplay=1&enablejsapi=1`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="w-full h-full"
            title="YouTube player"
          />
        </div>
      )}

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

        {/* Volume control */}
        <div className="hidden sm:flex items-center gap-2 relative">
          <button
            onClick={toggleMute}
            onMouseEnter={() => setShowVolume(true)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            {volume === 0 ? (
              <VolumeX className="h-4 w-4 text-gray-300" />
            ) : (
              <Volume2 className="h-4 w-4 text-gray-300" />
            )}
          </button>
          {showVolume && (
            <div
              className="flex items-center gap-2"
              onMouseLeave={() => setShowVolume(false)}
            >
              <Slider
                value={[volume * 100]}
                onValueChange={([v]) => setVolume(v / 100)}
                max={100}
                step={1}
                className="w-20"
              />
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Expand/collapse for YouTube */}
          {current.type === "youtube" && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              {expanded ? (
                <Minimize2 className="h-4 w-4 text-gray-300" />
              ) : (
                <Maximize2 className="h-4 w-4 text-gray-300" />
              )}
            </button>
          )}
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
            onClick={() => { stop(); setExpanded(false); }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="h-4 w-4 text-gray-300" />
          </button>
        </div>

        {/* Hidden YouTube iframe for audio-only when collapsed */}
        {current.type === "youtube" && isPlaying && !expanded && (
          <iframe
            src={`https://www.youtube.com/embed/${current.youtubeId}?autoplay=1&enablejsapi=1`}
            allow="autoplay; encrypted-media"
            className="absolute w-0 h-0 opacity-0 pointer-events-none"
            title="YouTube player"
          />
        )}
      </div>
    </div>
  );
};
