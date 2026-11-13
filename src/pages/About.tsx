import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import missionVisionImage from "@/assets/optimized/kaec-mission-vision.webp";
import ceoPhoto from "@/assets/optimized/ceo-photo.webp";
import organizationChart from "@/assets/optimized/organization-chart.webp";

const About = () => {
  const [isEnglish, setIsEnglish] = useState(false);
  return (
    <Layout>
      {/* Section 0: Hero */}
      <section className="bg-background py-16 lg:py-20">
        <div className="container-kaec">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-accent font-medium mb-3 tracking-wide uppercase text-sm">
              Korea AI Education Center
            </p>
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              About 한국AI에듀센터
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AI로 배우고, 일하고, 새로운 직업을 만드는 사람들의 출발점
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Mission · Vision · Core Value */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="container-kaec">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-card">
              <img
                src={missionVisionImage}
                width={1920}
                height={1080}
                decoding="async"
                alt="울산AI Mission, Vision, Core Values"
                className="w-full h-auto object-contain"
              />
            </div>
            <p className="text-center text-muted-foreground mt-8 text-lg leading-relaxed max-w-2xl mx-auto">
              한국AI에듀센터는 생성형 AI 교육을 통해<br className="hidden sm:inline" />
              더 많은 사람들이 기술을 이해하고<br className="hidden sm:inline" />
              삶과 일에 활용하도록 돕습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: CEO Message */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container-kaec">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
              <div className="text-center sm:text-left">
                <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                  CEO Message
                </span>
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground mt-3">
                  {isEnglish ? "CEO's Message" : "CEO 인사말"}
                </h2>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={!isEnglish ? "default" : "outline"}
                  size="sm"
                  onClick={() => setIsEnglish(false)}
                  className="min-w-[60px]"
                >
                  한글
                </Button>
                <Button
                  variant={isEnglish ? "default" : "outline"}
                  size="sm"
                  onClick={() => setIsEnglish(true)}
                  className="min-w-[60px]"
                >
                  ENG
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
              {/* CEO Photo */}
              <div className="lg:col-span-1">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-card max-w-[280px] mx-auto lg:mx-0">
                  <img
                    src={ceoPhoto}
                    width={640}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    alt="대표이사 권재진"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="text-center lg:text-left max-w-[280px] mx-auto lg:mx-0 mt-4">
                  <p className="text-lg font-bold text-foreground">
                    {isEnglish ? "Jaejin (Jake) Kwon" : "권재진"}
                  </p>
                  <p className="text-muted-foreground">
                    {isEnglish ? "CEO, Korea AI Education Center" : "대표이사 / CEO"}
                  </p>
                </div>
              </div>

              {/* CEO Message Text */}
              <div className="lg:col-span-2 space-y-5">
                {isEnglish ? (
                  <>
                    <p className="text-muted-foreground leading-relaxed">
                      Hello, My name is Jaejin Kwon, and I am the CEO of the Korea AI Education Center (KAEC).
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Artificial Intelligence is no longer a technology only for experts or developers. AI is already changing our daily lives, our work, and many industries very quickly. However, many people still feel that AI is difficult and unfamiliar. Some people want to use AI right away, but they do not know where to start or what to learn first. KAEC was created to help people at that exact starting point.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      KAEC is not just an institute that teaches AI technology. We are an education platform that helps people understand AI correctly and use it by themselves. Our goal is not only to explain tools or functions, but to help individuals expand their abilities and create new opportunities with AI. AI should not be seen as something that takes jobs away. When used properly, AI can become a powerful partner that greatly increases one person's ability.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      KAEC believes that the most important skill in the generative AI era is not simply solving problems, but finding and defining the right problems. The time of quickly finding fixed answers has already passed. Today, what matters most is knowing what questions to ask and how to use AI in the right direction. All KAEC education programs, content curation, and consulting services are designed based on this philosophy.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      We also believe that AI should not belong to a small group of people. AI should be a tool that everyone can learn and use. KAEC aims to support office workers, business owners, educators, creators, and all individuals who are interested in AI, so they can use AI in real and practical ways in their own lives and work.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      KAEC will continue to build an AI education ecosystem that includes learning programs, content curation, job creation, entrepreneurship, and consulting. We sincerely hope that our message, "Start your AI learning here," becomes a real starting point for many people.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      KAEC will grow together with everyone who wants to learn, use, and design the future with AI.
                    </p>
                    <p className="text-foreground font-medium mt-6">
                      Thank you.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-muted-foreground leading-relaxed">
                      안녕하십니까. 한국AI에듀센터(Korea AI Education Center, KAEC) 대표 권재진입니다.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      인공지능은 이제 일부 전문가나 개발자만의 영역이 아닙니다. AI는 이미 우리의 일상과 업무, 산업 전반에 깊숙이 스며들어 있으며, 삶의 방식 자체를 빠르게 변화시키고 있습니다. 그러나 많은 분들께서는 여전히 AI를 어렵고 낯선 기술로 느끼시거나, 어디서부터 어떻게 시작해야 할지 몰라 막연한 불안 속에 머물러 계십니다. 한국AI에듀센터는 바로 그 지점에서 출발하였습니다.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      한국AI에듀센터는 단순히 AI 기술을 전달하는 교육기관이 아니라, AI를 올바르게 이해하고 스스로 활용할 수 있도록 돕는 교육 플랫폼을 지향하고 있습니다. 도구 사용법이나 기능 설명에 그치지 않고, AI를 통해 개인의 역량을 확장하고 새로운 기회를 만들어갈 수 있도록 안내하는 것이 한국AI에듀센터의 역할이라고 생각합니다. AI는 누군가의 일자리를 위협하는 존재가 아니라, 제대로 활용할 수 있다면 한 사람의 능력을 수십 배, 수백 배로 확장시켜 주는 강력한 파트너가 될 수 있습니다.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      특히 한국AI에듀센터는 생성형 AI 시대에 필요한 핵심 역량을 '문제를 푸는 능력'이 아니라, 문제를 발견하고 정의하는 능력에서 찾고 있습니다. 정해진 답을 빠르게 찾는 시대는 이미 지나갔습니다. 이제는 무엇을 질문할 것인지, 어떤 방향으로 AI를 활용할 것인지를 스스로 판단할 수 있는 힘이 중요합니다. 한국AI에듀센터의 모든 교육 과정과 콘텐츠 큐레이션, 그리고 컨설팅 서비스는 이러한 철학을 바탕으로 설계되고 있습니다.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      또한 한국AI에듀센터는 AI를 특정 계층의 전유물이 아닌, 모든 사람이 배우고 활용할 수 있는 보편적인 도구로 확산시키고자 합니다. 직장인, 자영업자, 교육자, 창작자 등 AI에 관심 있는 모든 분들께서 각자의 삶과 현장에서 AI를 실질적으로 활용하실 수 있도록 돕는 것이 한국AI에듀센터의 사명입니다.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      한국AI에듀센터는 앞으로도 교육, 콘텐츠 큐레이션, 창직·창업, 컨설팅을 아우르는 AI 교육 생태계를 지속적으로 구축해 나가겠습니다. "AI 공부, 여기서부터 시작하세요"라는 한국AI에듀센터의 메시지가 많은 분들의 실제 출발점이 되기를 진심으로 바랍니다.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      AI와 함께 성장하고, AI로 새로운 미래를 설계하고자 하는 모든 분들과 한국AI에듀센터가 함께하겠습니다.
                    </p>
                    <p className="text-foreground font-medium mt-6">
                      감사합니다.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Organization */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="container-kaec">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                Organization
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mt-3">
                조직도
              </h2>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-card">
              <img
                src={organizationChart}
                width={1920}
                height={1071}
                loading="lazy"
                decoding="async"
                alt="울산AI 조직도"
                className="w-full h-auto object-contain"
              />
            </div>
            <p className="text-center text-muted-foreground mt-8 text-lg leading-relaxed max-w-2xl mx-auto">
              한국AI에듀센터는 교육·연구·컨설팅이<br className="hidden sm:inline" />
              유기적으로 연결된 구조로 운영됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 gradient-navy">
        <div className="container-kaec text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            한국AI에듀센터와 함께 AI 여정을 시작하세요
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            교육, 컨설팅, 창업·창직까지 — 당신의 목표에 맞는 프로그램을 찾아보세요.
          </p>
          <a
            href="/contact-select"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-colors"
          >
            문의하기
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default About;
