import { useEffect, useState } from "react";
import { Radio, Wifi } from "lucide-react";
import type { ChannelId } from "./RadioChannelTabs";

interface StreamItem {
  id: string;
  title: string;
  channel: string;
  isLive?: boolean;
}

const channelStreams: Record<string, StreamItem[]> = {
  "ai-trend": [
    { id: "ys6dWId6hgU", title: "AI 때문에 개인생산성 높아졌는데 팀성과 줄어든 이유", channel: "티타임즈TV" },
    { id: "pXYCzchfzBs", title: "생성AI 덕분에 새로운 비즈니스를 만드는 회사들", channel: "티타임즈TV" },
    { id: "VaLt273-o2A", title: "진짜 AI검색이 몰려온다", channel: "티타임즈TV" },
    { id: "JIPSIEzck3I", title: "AI로 더 많이 자동화하는 방법", channel: "티타임즈TV" },
    { id: "Fhbt93zqTho", title: "유니콘 성적표 공개", channel: "티타임즈TV" },
    { id: "Vq0aYU6zCnc", title: "AI로 광고영상 만들기", channel: "티타임즈TV" },
  ],
  "ai-coding": [
    { id: "P3jFI-VpyLg", title: "바이브 코딩 1인 창업 3시간 통합본", channel: "조코딩" },
    { id: "ftQZo7XaTOA", title: "최신 파이썬 코딩 무료 강의", channel: "조코딩" },
    { id: "7ttbyGI5igA", title: "AI 시대 파이썬을 배워야 하는 이유", channel: "조코딩" },
    { id: "mEeZoDGITGw", title: "파이썬 기초 1장", channel: "조코딩" },
    { id: "6_dxWznoFps", title: "바이브코딩 입문 Vol.2", channel: "조코딩" },
    { id: "Gt40VneLdX4", title: "Cursor 모든 기능 완벽 정리", channel: "조코딩" },
  ],
  "ai-tips": [
    { id: "siNs7LMCfNk", title: "초보자를 위한 챗GPT 사용법", channel: "감자나라AI" },
    { id: "YcpOWbMAnYs", title: "GPT-4o 총정리", channel: "감자나라AI" },
    { id: "oXDSJ6lfoh4", title: "무료 챗GPT도 맞춤 GPT 스토어 사용", channel: "감자나라AI" },
    { id: "j82peYjkin4", title: "챗GPT에 물어보면 안되는 질문 4가지", channel: "감자나라AI" },
    { id: "PSWvBvJcwTc", title: "감자나라AI 최신 영상", channel: "감자나라AI" },
    { id: "NQcZweNJd5w", title: "챗GPT 실생활 활용법", channel: "감자나라AI" },
  ],
  focus: [
    { id: "jfKfPfyJRdk", title: "lofi hip hop radio – beats to relax/study to", channel: "Lofi Girl", isLive: true },
    { id: "7NOSDKb0HlU", title: "Chillhop Radio – jazzy & lofi hip hop beats", channel: "Chillhop Music", isLive: true },
    { id: "4xDzrJKXOOY", title: "Synthwave Radio – Beats to Chill/Game to", channel: "Lofi Girl", isLive: true },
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
  const streams = channelStreams[channelId] || [];
  const [activeStreamId, setActiveStreamId] = useState<string | null>(null);

  const effectiveStream = streams.find((s) => s.id === activeStreamId) ?? streams[0] ?? null;

  useEffect(() => {
    if (effectiveStream && effectiveStream.id !== activeStreamId) {
      setActiveStreamId(effectiveStream.id);
    }
  }, [effectiveStream, activeStreamId]);

  if (!effectiveStream) {
    return <div className="text-gray-400 text-center py-12">콘텐츠가 없습니다.</div>;
  }

  return (
    <div className="space-y-4">
      {/* Main player */}
      <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black">
        <div className="aspect-video">
          <iframe
            key={effectiveStream.id}
            src={`https://www.youtube.com/embed/${effectiveStream.id}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            className="w-full h-full"
            title={effectiveStream.title}
          />
        </div>
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {effectiveStream.isLive && (
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-xs font-semibold">
              <Wifi className="h-3 w-3" />
              LIVE
            </span>
          )}
        </div>
      </div>

      {/* Now playing info */}
      <div className="flex items-center gap-3 px-1">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center flex-shrink-0">
          <Radio className="h-4 w-4 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-white truncate">{effectiveStream.title}</p>
          <p className="text-xs text-gray-400">{effectiveStream.channel}</p>
        </div>
      </div>

      {/* Stream selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
        {streams.map((stream) => {
          const isActive = effectiveStream.id === stream.id;
          return (
            <button
              key={stream.id}
              onClick={() => setActiveStreamId(stream.id)}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                isActive
                  ? "border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/10"
                  : "border-white/10 bg-white/5 hover:bg-white/[0.08] hover:border-white/20"
              }`}
            >
              <img
                src={`https://img.youtube.com/vi/${stream.id}/default.jpg`}
                alt=""
                className="w-14 h-10 rounded-lg object-cover flex-shrink-0"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-100 line-clamp-1">{stream.title}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] text-gray-400">{stream.channel}</span>
                  {stream.isLive && (
                    <span className="flex items-center gap-0.5 text-[10px] text-red-400 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      LIVE
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
