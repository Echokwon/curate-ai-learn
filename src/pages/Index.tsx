import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ValueCardsSection } from "@/components/home/ValueCardsSection";
import { RecommendationTabs } from "@/components/home/RecommendationTabs";
import { TopicCategoriesSection } from "@/components/home/TopicCategoriesSection";
import { WeeklyRankingSection } from "@/components/home/WeeklyRankingSection";
import { StatsCounter } from "@/components/home/StatsCounter";
import { SponsoredHomeSection } from "@/components/home/SponsoredHomeSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ConsultingBanner } from "@/components/home/ConsultingBanner";
import { PartnerLogosSection } from "@/components/home/PartnerLogosSection";
import { usePageTracking } from "@/hooks/useAnalytics";

const Index = () => {
  usePageTracking();

  return (
    <Layout>
      <HeroSection />
      <ValueCardsSection />
      <RecommendationTabs />
      <TopicCategoriesSection />
      <WeeklyRankingSection />
      <StatsCounter />
      <ConsultingBanner />
      <SponsoredHomeSection />
      <PartnerLogosSection />
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
