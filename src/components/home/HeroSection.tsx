import { DifficultyButton } from "@/components/video/DifficultyButton";
import { Difficulty } from "@/data/dummyVideos";

const difficultyData: { difficulty: Difficulty; description: string }[] = [
  { difficulty: "입문", description: "AI가 뭔지 궁금해요" },
  { difficulty: "기초", description: "기본기를 다지고 싶어요" },
  { difficulty: "실전", description: "업무에 바로 적용할래요" },
  { difficulty: "심화", description: "전문가가 되고 싶어요" },
];

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-navy py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-kaec relative">
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm text-accent mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            AI 학습의 새로운 시작
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            AI 공부,
            <br className="md:hidden" />
            <span className="text-accent"> 뭐부터 해야지?</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            수많은 AI 영상 중 어디서 시작해야 할지 모르겠다면,
            <br className="hidden md:block" />
            <span className="font-semibold text-white">KAEC가 엄선한 로드맵</span>으로 시작하세요.
          </p>
        </div>

        {/* Difficulty Selection */}
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-white/60 text-sm mb-4">내 수준을 선택하세요</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {difficultyData.map((item) => (
              <DifficultyButton
                key={item.difficulty}
                difficulty={item.difficulty}
                description={item.description}
              />
            ))}
          </div>

          {/* AI Assessment Button */}
          <div className="mt-6 text-center">
            <a
              href="/ai-assessment.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-primary font-semibold text-sm hover:bg-accent/90 transition-all hover:scale-105 shadow-lg"
            >
              <span>🧠</span>
              AI 활용 능력 테스트
              <span className="text-xs opacity-70">→</span>
            </a>
            <p className="text-white/40 text-xs mt-2">나의 AI 활용 수준을 모르겠다면? <span className="text-white/60">나의 AI 활용 수준을 진단해보세요</span></p>
          </div>
        </div>
      </div>
    </section>
  );
};
