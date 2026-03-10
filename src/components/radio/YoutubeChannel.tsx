import { Play } from "lucide-react";
import { useRadioPlayer } from "@/contexts/RadioPlayerContext";
import type { ChannelId } from "./RadioChannelTabs";

interface VideoItem {
  id: string;
  title: string;
}

const channelVideos: Record<string, VideoItem[]> = {
  "ai-briefing": [
    { id: "jV-7c1gKxXk", title: "AI 뉴스 브리핑 - 최신 인공지능 트렌드" },
    { id: "aircAruvnKk", title: "GPT-5 출시와 AI 업계 변화" },
    { id: "2IK3DFHRFfw", title: "2025년 AI 기술 전망" },
    { id: "hdhZg5LCOBI", title: "AI가 바꾸는 일자리의 미래" },
    { id: "L_Guz73e6fw", title: "생성형 AI 비즈니스 활용법" },
    { id: "X7MiLhnOXzQ", title: "AI 스타트업 투자 트렌드" },
  ],
  focus: [
    { id: "jfKfPfyJRdk", title: "lofi hip hop radio - beats to relax/study to" },
    { id: "4xDzrJKXOOY", title: "Synthwave Radio - Beats to Chill/Game to" },
    { id: "rUxyKA_-grg", title: "Jazz Café Music for Focus" },
    { id: "7NOSDKb0HlU", title: "Deep Focus Music for Studying" },
    { id: "lTRiuFIWV54", title: "Classical Music for Brain Power" },
    { id: "n61ULFL0NjI", title: "Ambient Study Music" },
  ],
  healing: [
    { id: "lFcSrYw-ARY", title: "Relaxing Sleep Music & Rain Sounds" },
    { id: "hlWiI4xGXuY", title: "Beautiful Piano Music for Relaxation" },
    { id: "1ZYbU82GVz4", title: "Ocean Waves & Calm Music" },
    { id: "FeGEamD1Gdc", title: "Forest Sounds & Bird Song" },
    { id: "eKFTSSKCzWA", title: "Soft Jazz for Evening Relaxation" },
    { id: "77ZozI0rw7w", title: "Meditation Music for Inner Peace" },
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
            </div>
          </button>
        );
      })}
    </div>
  );
};
