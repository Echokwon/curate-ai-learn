import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { UserTypeSection } from "@/components/home/UserTypeSection";
import { TopVideosSection } from "@/components/home/TopVideosSection";
import { NewsSummarySection } from "@/components/home/NewsSummarySection";
import { StatsCounter } from "@/components/home/StatsCounter";
import { PartnerLogosSection } from "@/components/home/PartnerLogosSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { usePageTracking } from "@/hooks/useAnalytics";

const Index = () => {
  usePageTracking();

  return (
    <Layout>
      <HeroSection />
      <UserTypeSection />
      <TopVideosSection />
      <NewsSummarySection />
      <StatsCounter />
      <PartnerLogosSection />
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
