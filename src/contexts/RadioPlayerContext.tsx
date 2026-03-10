import { createContext, useContext, useState, useRef, useCallback, ReactNode } from "react";

export type MediaType = "youtube" | "podcast";

export interface PlayingItem {
  id: string;
  title: string;
  type: MediaType;
  youtubeId?: string;
  audioUrl?: string;
  thumbnail?: string;
}

interface RadioPlayerState {
  current: PlayingItem | null;
  isPlaying: boolean;
  play: (item: PlayingItem) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

const RadioPlayerContext = createContext<RadioPlayerState | null>(null);

export const useRadioPlayer = () => {
  const ctx = useContext(RadioPlayerContext);
  if (!ctx) throw new Error("useRadioPlayer must be used within RadioPlayerProvider");
  return ctx;
};

export const RadioPlayerProvider = ({ children }: { children: ReactNode }) => {
  const [current, setCurrent] = useState<PlayingItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = useCallback((item: PlayingItem) => {
    if (item.type === "podcast" && audioRef.current) {
      audioRef.current.src = item.audioUrl || "";
      audioRef.current.play();
    }
    setCurrent(item);
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    if (current?.type === "podcast" && audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, [current]);

  const resume = useCallback(() => {
    if (current?.type === "podcast" && audioRef.current) {
      audioRef.current.play();
    }
    setIsPlaying(true);
  }, [current]);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }
    setCurrent(null);
    setIsPlaying(false);
  }, []);

  return (
    <RadioPlayerContext.Provider value={{ current, isPlaying, play, pause, resume, stop, audioRef }}>
      {children}
      <audio ref={audioRef} className="hidden" />
    </RadioPlayerContext.Provider>
  );
};
