import { Play } from "lucide-react";

export const CompanyVideoSection = () => {
  return (
    <section className="py-12 md:py-16 bg-secondary">
      <div className="container-kaec">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            KAEC를 소개합니다
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            AI 교육의 새로운 기준, KAEC가 걸어온 길을 확인하세요.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="rounded-xl overflow-hidden shadow-lg bg-card">
            <video
              className="w-full aspect-video"
              controls
              preload="metadata"
              playsInline
            >
              <source src="/videos/kaec-intro.mp4" type="video/mp4" />
              브라우저가 영상 재생을 지원하지 않습니다.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};
