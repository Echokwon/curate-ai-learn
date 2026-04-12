import { Link } from "react-router-dom";
import { ArrowRight, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ConsultingBanner = () => {
  return (
    <section className="py-12 md:py-16 gradient-navy">
      <div className="container-kaec">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              더 체계적인 AI 교육이 필요하신가요?
            </h2>
            <p className="text-white/80 mb-6 max-w-xl">
              울산AI에듀센터는 기업 및 개인을 위한 맞춤형 AI 교육과 컨설팅을 제공합니다.
              <br className="hidden md:block" />
              실무에 바로 적용 가능한 커리큘럼으로 시작하세요.
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-6">
              <div className="flex items-center gap-2 text-white/90">
                <Users className="h-5 w-5 text-accent" />
                <span className="text-sm">기업 맞춤 교육</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <BookOpen className="h-5 w-5 text-accent" />
                <span className="text-sm">1:1 컨설팅</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link to="/contact-select">
                문의하기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/50 text-white bg-white/10 hover:bg-white/20"
              asChild
            >
              <Link to="/about">울산AI에듀센터 소개</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
