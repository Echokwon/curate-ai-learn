import { DifficultyButton } from "@/components/video/DifficultyButton";
import { Difficulty } from "@/data/dummyVideos";

const difficultyData: {difficulty: Difficulty;description: string;}[] = [
{ difficulty: "입문", description: "AI가 뭔지 궁금해요" },
{ difficulty: "기초", description: "기본기를 다지고 싶어요" },
{ difficulty: "실전", description: "업무에 바로 적용할래요" },
{ difficulty: "심화", description: "전문가가 되고 싶어요" }];


export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-navy py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container-kaec relative">
        <div className="text-center mb-12">
          {/* Platform Slogan */}
          <p className="text-sm md:text-base tracking-widest uppercase text-accent font-semibold mb-4">
            AI 교육 · 체험 · 도구 가이드 · 실무 활용 · 컨설팅
          </p>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            AI를 배우고, 체험하고,
            <br />
            <span className="text-amber-300">실무에 활용하는 공간</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            초보자부터 실무자까지, 내 수준에 맞는 AI 학습을 시작하세요.
          </p>
        </div>

        {/* Difficulty Selection */}
        <div className="max-w-3xl mx-auto">
          <p className="text-center mb-4 text-xl font-bold text-amber-400">내 수준을 선택하세요</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {difficultyData.map((item) =>
            <DifficultyButton
              key={item.difficulty}
              difficulty={item.difficulty}
              description={item.description} />

            )}
          </div>

          {/* AI Assessment & Explainer Buttons */}
          <div className="mt-6 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="/ai-assessment.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent font-semibold text-sm hover:bg-accent/90 transition-all hover:scale-105 shadow-lg text-primary-foreground">
                <span>🧠</span>
                AI 활용 능력 테스트
                <span className="text-xs opacity-70">→</span>
              </a>
              <a
                href="/ai-explainer.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 bg-white/10 font-semibold text-sm text-white hover:bg-white/20 transition-all hover:scale-105 shadow-lg backdrop-blur-sm">
                <span>📖</span>
                AI란 무엇인가?
                <span className="text-xs opacity-70">→</span>
              </a>
            </div>
            <p className="text-white/40 text-xs mt-2">AI가 처음이라면? AI의 기본 개념부터 알아보세요</p>
          </div>
        </div>
      </div>
    </section>);

};