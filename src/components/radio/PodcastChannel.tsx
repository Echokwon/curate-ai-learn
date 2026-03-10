import { useQuery } from "@tanstack/react-query";
import { Play, Pause, Calendar, Loader2, ExternalLink } from "lucide-react";
import { useRadioPlayer } from "@/contexts/RadioPlayerContext";
import type { ChannelId } from "./RadioChannelTabs";

interface Episode {
  guid: string;
  title: string;
  pubDate: string;
  enclosure?: { link: string };
  thumbnail: string;
  description: string;
  link: string;
}

const rssFeeds: Record<string, { url: string; name: string }[]> = {
  "edu-talk": [
    { url: "https://feeds.transistor.fm/studyhack", name: "StudyHack 공부법" },
  ],
  "ai-life": [
    { url: "https://podcasts.files.bbci.co.uk/p02nrss1.rss", name: "BBC Tech Tent" },
  ],
};

// Korean podcast recommendations when RSS fails
const fallbackPodcasts: Record<string, { title: string; description: string; link: string }[]> = {
  "edu-talk": [
    { title: "조코딩의 팟캐스트", description: "IT 업계 뉴스 및 AI, 개발자, 테크 업계 등을 주제로 콘텐츠를 제공합니다.", link: "https://podcasts.apple.com/podcast/id1744878277" },
    { title: "공부머리 연구소", description: "효과적인 공부법과 학습 전략을 연구합니다.", link: "https://www.podbbang.com/channels/1778019" },
  ],
  "ai-life": [
    { title: "조코딩의 팟캐스트 – AI 뉴스", description: "매주 최신 AI 뉴스를 전달합니다.", link: "https://podcasts.apple.com/podcast/id1744878277" },
    { title: "BBC Tech Tent", description: "글로벌 테크 뉴스와 AI 최신 소식을 다루는 팟캐스트.", link: "https://www.bbc.co.uk/programmes/p02nrss1" },
  ],
};

const fetchRss = async (rssUrl: string) => {
  const res = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`
  );
  if (!res.ok) throw new Error("RSS fetch failed");
  const data = await res.json();
  if (data.status !== "ok") throw new Error("RSS parse failed");
  return (data.items || []) as Episode[];
};

interface Props {
  channelId: ChannelId;
}

export const PodcastChannel = ({ channelId }: Props) => {
  const feeds = rssFeeds[channelId] || [];
  const { play, pause, current, isPlaying } = useRadioPlayer();

  const { data: episodes, isLoading, error } = useQuery({
    queryKey: ["podcast", channelId],
    queryFn: async () => {
      const results = await Promise.allSettled(feeds.map((f) => fetchRss(f.url)));
      const successful = results
        .filter((r): r is PromiseFulfilledResult<Episode[]> => r.status === "fulfilled")
        .flatMap((r) => r.value);
      if (successful.length === 0) throw new Error("All feeds failed");
      return successful.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
    },
    staleTime: 1000 * 60 * 10,
    retry: 1,
  });

  const handlePlay = (ep: Episode) => {
    const audioUrl = ep.enclosure?.link || ep.link;
    if (current?.id === ep.guid && isPlaying) {
      pause();
      return;
    }
    play({
      id: ep.guid,
      title: ep.title,
      type: "podcast",
      audioUrl,
      thumbnail: ep.thumbnail,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    );
  }

  // Show fallback recommendations if RSS fails
  if (error || !episodes?.length) {
    const fallbacks = fallbackPodcasts[channelId] || [];
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <p className="text-gray-400 text-sm">RSS 피드를 불러오는 중 문제가 발생했습니다.</p>
          <p className="text-gray-500 text-xs mt-1">아래 추천 팟캐스트를 직접 방문해보세요.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fallbacks.map((podcast, idx) => (
            <a
              key={idx}
              href={podcast.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/[0.08] transition-all group"
            >
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-violet-600 to-blue-500 flex-shrink-0 flex items-center justify-center">
                <Play className="h-6 w-6 text-white fill-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-100 group-hover:text-white">{podcast.title}</p>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">{podcast.description}</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-violet-400">
                  <ExternalLink className="h-3 w-3" />
                  <span>팟캐스트 열기</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {episodes.slice(0, 12).map((ep) => {
        const isActive = current?.id === ep.guid;
        const isCurrentPlaying = isActive && isPlaying;
        return (
          <div
            key={ep.guid}
            className={`flex gap-4 p-4 rounded-xl border transition-all ${
              isActive
                ? "border-violet-500 bg-violet-500/10"
                : "border-white/10 bg-white/5 hover:bg-white/[0.08]"
            }`}
          >
            {ep.thumbnail ? (
              <img
                src={ep.thumbnail}
                alt={ep.title}
                className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                loading="lazy"
              />
            ) : (
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-violet-600 to-blue-500 flex-shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-100 line-clamp-2">{ep.title}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                <Calendar className="h-3 w-3" />
                {new Date(ep.pubDate).toLocaleDateString("ko-KR")}
              </div>
            </div>
            <button
              onClick={() => handlePlay(ep)}
              className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-600 hover:bg-violet-500 flex items-center justify-center self-center transition-colors"
            >
              {isCurrentPlaying ? (
                <Pause className="h-4 w-4 text-white fill-white" />
              ) : (
                <Play className="h-4 w-4 text-white fill-white" />
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
};
