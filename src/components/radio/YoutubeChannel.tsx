import { useState } from "react";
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
    { id: "tcnWZQb-Q-o", title: "AI 빅딜! GPU 대전 – 삼프로TV", channel: "티타임즈TV" },
    { id: "f_yxK_Eopo0", title: "AI 트렌드 코리아 2026 – 회고부터 예고까지", channel: "티타임즈TV" },
    { id: "Rcg0L88rHq0", title: "생성형 AI가 창작을 하는 원리", channel: "AI채널" },
    { id: "2xL2sNUGK4o", title: "AI 에이전트 시대, 무엇이 달라지나?", channel: "티타임즈TV" },
    { id: "dQw4w9WgXcQ", title: "2026 AI 산업 전망과 투자 트렌드", channel: "AI채널" },
    { id: "L_Guz73e6fw", title: "AI가 바꾸는 미래 일자리 지도", channel: "티타임즈TV" },
  ],
  "ai-coding": [
    { id: "bTMs71I2vO8", title: "AI 바이브코딩 3대장 비교", channel: "조코딩" },
    { id: "jbTLGiRMOH0", title: "ChatGPT로 웹사이트 만들기 (완전 초보)", channel: "조코딩" },
    { id: "WFjaNnBl8NE", title: "Cursor AI 완벽 가이드 – 코딩의 미래", channel: "조코딩" },
    { id: "MIoszAMmzMk", title: "AI 코딩 에이전트 실전 비교", channel: "PCNAIS" },
    { id: "S3EYqal-0sI", title: "비전공자를 위한 AI 프로그래밍 입문", channel: "PCNAIS" },
    { id: "x2TgzJOROPc", title: "Claude AI로 앱 개발하기 A to Z", channel: "조코딩" },
  ],
  "ai-tips": [
    { id: "wtvLe8MaRbI", title: "ChatGPT 200% 활용법 – 실전 프롬프트", channel: "감자나라AI" },
    { id: "F6kSsgiLJbs", title: "AI로 유튜브 영상 자동 제작하기", channel: "감자나라AI" },
    { id: "rST4BkXMsZI", title: "업무 자동화, AI로 하루 3시간 벌기", channel: "감자나라AI" },
    { id: "QMjACYLBb10", title: "AI 이미지 생성 완벽 가이드", channel: "감자나라AI" },
    { id: "1wbKSn0fxOo", title: "Notion AI + ChatGPT 생산성 조합", channel: "감자나라AI" },
    { id: "pBjEB4pWBR0", title: "AI 번역 도구 비교 – 어떤 게 최고?", channel: "감자나라AI" },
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
  const [activeStream, setActiveStream] = useState<StreamItem | null>(null);

  // Derive the effective stream: use activeStream if it belongs to current channel, otherwise first stream
  const effectiveStream = streams.find((s) => s.id === effectiveStream?.id) ?? streams[0] ?? null;

  // Sync state when effective stream differs
  if (effectiveStream && effectiveStream.id !== effectiveStream?.id) {
    setActiveStream(effectiveStream);
  }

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
              onClick={() => setActiveStream(stream)}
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
