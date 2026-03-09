import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { RecommendationTabs } from "@/components/home/RecommendationTabs";
import { DifficultySection } from "@/components/home/DifficultySection";
import { SponsoredHomeSection } from "@/components/home/SponsoredHomeSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ConsultingBanner } from "@/components/home/ConsultingBanner";
import { StatsCounter } from "@/components/home/StatsCounter";
import { PartnerLogosSection } from "@/components/home/PartnerLogosSection";
import { WeeklyRankingSection } from "@/components/home/WeeklyRankingSection";
import { usePageTracking } from "@/hooks/useAnalytics";

const Index = () => {
  usePageTracking();

  return (
    <Layout>
      <HeroSection />
      <RecommendationTabs />
      <WeeklyRankingSection />
      <DifficultySection />
      <StatsCounter />
      <SponsoredHomeSection />
      <PartnerLogosSection />
      <NewsletterSection />
      <ConsultingBanner />
    </Layout>
  );
};

export default Index;
