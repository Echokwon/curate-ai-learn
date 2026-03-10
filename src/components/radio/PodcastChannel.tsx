import { useQuery } from "@tanstack/react-query";
import { Play, Pause, Calendar, Loader2 } from "lucide-react";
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

const fetchRss = async (rssUrl: string) => {
  const res = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`
  );
  if (!res.ok) throw new Error("RSS fetch failed");
  const data = await res.json();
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
      const all = await Promise.all(feeds.map((f) => fetchRss(f.url)));
      return all.flat().sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
    },
    staleTime: 1000 * 60 * 10,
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

  if (error || !episodes?.length) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400">에피소드를 불러올 수 없습니다.</p>
        <p className="text-gray-500 text-sm mt-1">RSS 피드를 확인해주세요.</p>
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
