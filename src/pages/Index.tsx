import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ValueCardsSection } from "@/components/home/ValueCardsSection";
import { UserTypeSection } from "@/components/home/UserTypeSection";
import { TopicCategoriesSection } from "@/components/home/TopicCategoriesSection";
import { TopVideosSection } from "@/components/home/TopVideosSection";
import { NewsSummarySection } from "@/components/home/NewsSummarySection";
import { ContinueWatchingSection } from "@/components/home/ContinueWatchingSection";
import { StatsCounter } from "@/components/home/StatsCounter";
import { PartnerLogosSection } from "@/components/home/PartnerLogosSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { usePageTracking } from "@/hooks/useAnalytics";

const Index = () => {
  usePageTracking();

  return (
    <Layout>
      <HeroSection />
      <ValueCardsSection />
      <UserTypeSection />
      <TopicCategoriesSection />
      <TopVideosSection />
      <NewsSummarySection />
      <ContinueWatchingSection />
      <StatsCounter />
      <PartnerLogosSection />
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
