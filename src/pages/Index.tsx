import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { TodaysPicksSection } from "@/components/home/TodaysPicksSection";
import { DifficultySection } from "@/components/home/DifficultySection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ConsultingBanner } from "@/components/home/ConsultingBanner";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <TodaysPicksSection />
      <DifficultySection />
      <NewsletterSection />
      <ConsultingBanner />
    </Layout>
  );
};

export default Index;
