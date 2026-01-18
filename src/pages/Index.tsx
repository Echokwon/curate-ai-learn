import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { RecommendationTabs } from "@/components/home/RecommendationTabs";
import { DifficultySection } from "@/components/home/DifficultySection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ConsultingBanner } from "@/components/home/ConsultingBanner";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <RecommendationTabs />
      <DifficultySection />
      <NewsletterSection />
      <ConsultingBanner />
    </Layout>
  );
};

export default Index;
