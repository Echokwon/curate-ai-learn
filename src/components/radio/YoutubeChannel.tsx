import { Play } from "lucide-react";
import { useRadioPlayer } from "@/contexts/RadioPlayerContext";
import type { ChannelId } from "./RadioChannelTabs";

interface VideoItem {
  id: string;
  title: string;
  channel?: string;
}

const channelVideos: Record<string, VideoItem[]> = {
  "ai-briefing": [
    { id: "ysA5Wd_o4_Q", title: "클로드코드로 고퀄리티 상세페이지 자동으로 만드는 방법", channel: "조코딩 JoCoding" },
    { id: "3rJDecdueuk", title: "AI 뉴스 브리핑 – 최신 인공지능 트렌드 총정리", channel: "조코딩 JoCoding" },
    { id: "cu8UdUrS1TI", title: "AI 시대 생존 전략과 활용법", channel: "조코딩 JoCoding" },
    { id: "nJPsvCHM0dQ", title: "커서로 생산성 2배 뽑는 꿀팁", channel: "노마드 코더" },
    { id: "bTMs71I2vO8", title: "AI 바이브코딩 3대장 비교: 클로드 vs 커서 vs Gemini", channel: "노마드 코더" },
    { id: "Rcg0L88rHq0", title: "생성형 AI가 창작을 하는 원리 – AI의 현재와 미래", channel: "안될과학" },
    { id: "PhnSuHsqF54", title: "생성형 AI 혁명과 비밀! 왜 하필 지금인가", channel: "안될과학" },
    { id: "f_yxK_Eopo0", title: "AI 트렌드 코리아 2026 – 회고부터 예고까지", channel: "윤자동" },
  ],
  focus: [
    { id: "jfKfPfyJRdk", title: "lofi hip hop radio – beats to relax/study to", channel: "Lofi Girl" },
    { id: "7NOSDKb0HlU", title: "Chillhop Radio – jazzy & lofi hip hop beats", channel: "Chillhop Music" },
    { id: "4xDzrJKXOOY", title: "Synthwave Radio – Beats to Chill/Game to", channel: "Lofi Girl" },
    { id: "rUxyKA_-grg", title: "Jazz Café Music for Deep Focus", channel: "Cafe Music BGM" },
    { id: "lTRiuFIWV54", title: "Classical Music for Brain Power", channel: "HALIDONMUSIC" },
    { id: "n61ULFL0NjI", title: "Ambient Study Music – Deep Concentration", channel: "Greenred Productions" },
  ],
  healing: [
    { id: "1ZYbU82GVz4", title: "빗소리 8시간 – 수면과 휴식을 위한 자연소리", channel: "Relaxing White Noise" },
    { id: "lFcSrYw-ARY", title: "Relaxing Sleep Music & Rain Sounds", channel: "Soothing Relaxation" },
    { id: "hlWiI4xGXuY", title: "Beautiful Piano Music for Relaxation", channel: "Soothing Relaxation" },
    { id: "FeGEamD1Gdc", title: "Forest Sounds & Bird Song – Nature Ambience", channel: "Nature Soundscapes" },
    { id: "eKFTSSKCzWA", title: "Soft Jazz for Evening Relaxation", channel: "Cafe Music BGM" },
    { id: "77ZozI0rw7w", title: "Meditation Music for Inner Peace", channel: "Yellow Brick Cinema" },
  ],
};

interface Props {
  channelId: ChannelId;
}

export const YoutubeChannel = ({ channelId }: Props) => {
  const { play, current } = useRadioPlayer();
  const videos = channelVideos[channelId] || [];

  const handlePlay = (video: VideoItem) => {
    play({
      id: video.id,
      title: video.title,
      type: "youtube",
      youtubeId: video.id,
      thumbnail: `https://img.youtube.com/vi/${video.id}/mqdefault.jpg`,
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {videos.map((video) => {
        const isActive = current?.id === video.id;
        return (
          <button
            key={video.id}
            onClick={() => handlePlay(video)}
            className={`group relative rounded-xl overflow-hidden border transition-all text-left ${
              isActive
                ? "border-violet-500 shadow-lg shadow-violet-500/20"
                : "border-white/10 hover:border-white/25"
            }`}
          >
            <div className="relative aspect-video">
              <img
                src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-violet-600 flex items-center justify-center">
                  <Play className="h-5 w-5 text-white fill-white" />
                </div>
              </div>
              {isActive && (
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-violet-600 text-white text-xs font-medium">
                  재생 중
                </div>
              )}
            </div>
            <div className="p-3 bg-white/5">
              <p className="text-sm font-medium text-gray-100 line-clamp-2">{video.title}</p>
              {video.channel && (
                <p className="text-xs text-gray-400 mt-1">{video.channel}</p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};
