import { useState } from "react";
import { Play, Pause, X, Volume2, VolumeX } from "lucide-react";
import { useRadioPlayerSafe } from "@/contexts/RadioPlayerContext";
import { Slider } from "@/components/ui/slider";

export const MiniPlayer = () => {
  const ctx = useRadioPlayerSafe();
  const [showVolume, setShowVolume] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.7);

  // Only show mini player for podcast (YouTube now plays inline)
  if (!ctx || !ctx.current || ctx.current.type !== "podcast") return null;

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
    <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50 bg-card/95 border-t border-border backdrop-blur-xl">
      <div className="container-kaec flex items-center gap-3 py-2 px-4">
        {current.thumbnail ? (
          <img src={current.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
        ) : (
          <div className="w-10 h-10 rounded-lg bg-primary flex-shrink-0" />
        )}

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{current.title}</p>
          <p className="text-xs text-muted-foreground">팟캐스트</p>
        </div>

        <div className="hidden sm:flex items-center gap-2 relative">
          <button
            onClick={toggleMute}
            onMouseEnter={() => setShowVolume(true)}
            className="w-8 h-8 rounded-full bg-secondary hover:bg-secondary/80 flex items-center justify-center transition-colors"
          >
            {volume === 0 ? (
              <VolumeX className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Volume2 className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
          {showVolume && (
            <div className="flex items-center gap-2" onMouseLeave={() => setShowVolume(false)}>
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

        <div className="flex items-center gap-2">
          <button
            onClick={isPlaying ? pause : resume}
            className="w-9 h-9 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center transition-colors"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 text-primary-foreground fill-current" />
            ) : (
              <Play className="h-4 w-4 text-primary-foreground fill-current" />
            )}
          </button>
          <button
            onClick={stop}
            className="w-8 h-8 rounded-full bg-secondary hover:bg-secondary/80 flex items-center justify-center transition-colors"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};
