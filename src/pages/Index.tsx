import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyVideoSection } from "@/components/home/CompanyVideoSection";
import { RecommendationTabs } from "@/components/home/RecommendationTabs";
import { DifficultySection } from "@/components/home/DifficultySection";
import { SponsoredHomeSection } from "@/components/home/SponsoredHomeSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ConsultingBanner } from "@/components/home/ConsultingBanner";
import { usePageTracking } from "@/hooks/useAnalytics";

const Index = () => {
  // Track page view
  usePageTracking();

  return (
    <Layout>
      <HeroSection />
      <CompanyVideoSection />
      <RecommendationTabs />
      <DifficultySection />
      <SponsoredHomeSection />
      <NewsletterSection />
      <ConsultingBanner />
    </Layout>
  );
};

export default Index;
