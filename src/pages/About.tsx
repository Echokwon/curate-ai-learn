import { Layout } from "@/components/layout/Layout";
import { Target, Eye, Heart, Lightbulb, Zap, Users, Shield } from "lucide-react";
import kaecVisionImage from "@/assets/kaec-vision.jpg";

const About = () => {
  const coreValues = [
    {
      icon: Lightbulb,
      titleEn: "Problem First",
      titleKr: "문제를 먼저 묻습니다",
      description: "We start every journey by understanding the real challenge you face.",
    },
    {
      icon: Zap,
      titleEn: "Action over Theory",
      titleKr: "실행이 먼저입니다",
      description: "We believe in learning by doing, not just studying concepts.",
    },
    {
      icon: Users,
      titleEn: "Human Amplification",
      titleKr: "인간을 확장합니다",
      description: "AI is a tool to enhance human potential, not replace it.",
    },
    {
      icon: Shield,
      titleEn: "Trusted Curation",
      titleKr: "신뢰를 큐레이션합니다",
      description: "We carefully select and verify every resource we recommend.",
    },
    {
      icon: Heart,
      titleEn: "Community & Compassion",
      titleKr: "함께 성장합니다",
      description: "We grow together, supporting each other on the AI journey.",
    },
  ];

  return (
    <Layout>
      {/* Hero Image Section */}
      <section className="relative bg-background">
        <div className="container-kaec py-12 lg:py-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-accent font-medium mb-4 tracking-wide uppercase">
                Korea AI Education Center
              </p>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                About KAEC
              </h1>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img
                src={kaecVisionImage}
                alt="KAEC Vision - AI로 개인의 가능성을 확장하는 교육"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-kaec">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                  Mission
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 leading-tight">
                Empower individuals to learn, work, and create with AI.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                AI를 통해 개인이 배우고, 일하고, 새로운 직업을 만들어갈 수 있도록 돕습니다.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-secondary to-mint-light rounded-3xl flex items-center justify-center">
                <Target className="w-32 h-32 text-accent/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-kaec">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-background to-mint-light rounded-3xl flex items-center justify-center">
                  <Eye className="w-32 h-32 text-accent/30" />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                  Vision
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 leading-tight">
                The trusted starting point for AI learning, job innovation, and action in Korea.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                대한민국에서 가장 신뢰받는 AI 학습·창직·실천의 출발점이 됩니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-kaec">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
            </div>
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Core Values
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              What We Believe
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              우리가 믿는 가치
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="group p-8 bg-card border border-border rounded-2xl hover:border-accent/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <value.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {value.titleEn}
                </h3>
                <p className="text-accent font-medium mb-4">
                  {value.titleKr}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 gradient-navy">
        <div className="container-kaec text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Start Your AI Journey Today
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            지금 바로 AI 학습을 시작하세요. KAEC가 함께합니다.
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
