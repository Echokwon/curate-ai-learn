import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { RadioChannelTabs, type ChannelId } from "@/components/radio/RadioChannelTabs";
import { YoutubeChannel } from "@/components/radio/YoutubeChannel";
import { PodcastChannel } from "@/components/radio/PodcastChannel";
import { Radio, Sparkles } from "lucide-react";

const youtubeChannels: ChannelId[] = ["ai-briefing", "focus", "healing"];
const podcastChannels: ChannelId[] = ["edu-talk", "ai-life"];

const getTimeBanner = () => {
  const h = new Date().getHours();
  if (h >= 6 && h < 12)
    return { text: "AI 브리핑으로 하루를 시작하세요 ☀️", channel: "ai-briefing" as ChannelId };
  if (h >= 12 && h < 18)
    return { text: "집중 모드로 생산성을 높여보세요 🎯", channel: "focus" as ChannelId };
  return { text: "힐링 채널로 하루를 마무리하세요 🌙", channel: "healing" as ChannelId };
};

const Radio_Page = () => {
  const banner = useMemo(getTimeBanner, []);
  const [activeChannel, setActiveChannel] = useState<ChannelId>(banner.channel);

  return (
    <Layout>
      <Helmet>
        <title>KAEC 라디오 - AI 오디오 콘텐츠 허브 | 한국AI에듀센터</title>
        <meta name="description" content="AI 브리핑, 교육 팟캐스트, 집중 음악, 힐링 사운드를 한곳에서. KAEC 라디오로 AI 학습을 더 풍요롭게." />
      </Helmet>

      <div className="min-h-screen" style={{ background: "#0f1117" }}>
        {/* Hero */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-blue-600/20" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />

          <div className="container-kaec relative pt-10 pb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center">
                <Radio className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">KAEC 라디오</h1>
            </div>
            <p className="text-gray-400 text-sm md:text-base">AI 학습과 함께하는 오디오 콘텐츠 허브</p>

            {/* Time-based banner */}
            <button
              onClick={() => setActiveChannel(banner.channel)}
              className="mt-6 w-full md:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600/30 to-blue-500/30 border border-violet-500/30 backdrop-blur-sm flex items-center gap-3 hover:from-violet-600/40 hover:to-blue-500/40 transition-all group"
            >
              <Sparkles className="h-5 w-5 text-violet-400 group-hover:text-violet-300" />
              <span className="text-sm md:text-base text-gray-200 group-hover:text-white">{banner.text}</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="container-kaec py-4">
          <RadioChannelTabs active={activeChannel} onChange={setActiveChannel} />
        </div>

        {/* Content */}
        <div className="container-kaec pb-24">
          {youtubeChannels.includes(activeChannel) && (
            <YoutubeChannel channelId={activeChannel} />
          )}
          {podcastChannels.includes(activeChannel) && (
            <PodcastChannel channelId={activeChannel} />
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Radio_Page;
