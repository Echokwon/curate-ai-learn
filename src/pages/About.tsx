import { Layout } from "@/components/layout/Layout";
import missionVisionImage from "@/assets/kaec-mission-vision.png";
import ceoPhoto from "@/assets/ceo-photo.jpg";
import organizationChart from "@/assets/organization-chart.png";

const About = () => {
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
              About KAEC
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
                alt="KAEC Mission, Vision, Core Values"
                className="w-full h-auto object-contain"
              />
            </div>
            <p className="text-center text-muted-foreground mt-8 text-lg leading-relaxed max-w-2xl mx-auto">
              KAEC는 생성형 AI 교육을 통해<br className="hidden sm:inline" />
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
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                CEO Message
              </span>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mt-3">
                대표 인사말
              </h2>
            </div>

            <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
              {/* CEO Photo */}
              <div className="lg:col-span-2">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-card">
                  <img
                    src={ceoPhoto}
                    alt="대표이사 권재진"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="text-center mt-4">
                  <p className="text-lg font-bold text-foreground">권재진</p>
                  <p className="text-muted-foreground">대표이사 / CEO</p>
                </div>
              </div>

              {/* CEO Message Text */}
              <div className="lg:col-span-3 space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  안녕하세요, 한국AI교육센터 대표 권재진입니다.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  우리는 생성형 AI가 일과 삶을 근본적으로 변화시키는 시대에 살고 있습니다. 
                  하지만 많은 분들이 이 기술을 어디서부터, 어떻게 시작해야 할지 막막함을 느끼고 계십니다. 
                  KAEC는 바로 그 출발점이 되고자 합니다.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  저희는 단순히 AI 도구를 가르치는 것이 아니라, 
                  여러분이 AI를 통해 스스로의 가능성을 발견하고, 
                  새로운 직업과 비즈니스를 만들어갈 수 있도록 돕고자 합니다. 
                  청년부터 중·장년까지, 누구나 AI 시대의 주인공이 될 수 있습니다.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  KAEC는 신뢰할 수 있는 교육, 실질적인 컨설팅, 
                  그리고 함께 성장하는 커뮤니티를 통해 여러분의 여정에 함께하겠습니다. 
                  AI로 더 나은 내일을 만들어가는 그 길에, KAEC가 든든한 동반자가 되겠습니다.
                </p>
                <p className="text-foreground font-medium mt-8">
                  감사합니다.
                </p>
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
                alt="KAEC 조직도"
                className="w-full h-auto object-contain"
              />
            </div>
            <p className="text-center text-muted-foreground mt-8 text-lg leading-relaxed max-w-2xl mx-auto">
              KAEC는 교육·연구·컨설팅이<br className="hidden sm:inline" />
              유기적으로 연결된 구조로 운영됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 gradient-navy">
        <div className="container-kaec text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            KAEC와 함께 AI 여정을 시작하세요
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
