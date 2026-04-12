import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { CourseCardsSection } from "@/components/home/CourseCardsSection";
import { NewsSummarySection } from "@/components/home/NewsSummarySection";
import { EnrollmentSection } from "@/components/home/EnrollmentSection";
import { AlumniSection } from "@/components/home/AlumniSection";
import { PartnerLogosSection } from "@/components/home/PartnerLogosSection";
import { usePageTracking } from "@/hooks/useAnalytics";

const Index = () => {
  usePageTracking();

  return (
    <Layout>
      <HeroSection />
      <CourseCardsSection />
      <NewsSummarySection />
      <EnrollmentSection />
      <AlumniSection />
      <PartnerLogosSection />
    </Layout>
  );
};

export default Index;
