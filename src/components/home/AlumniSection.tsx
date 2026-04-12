import { Users, Award, Handshake, MessageSquare } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "원우회 네트워크",
    description: "수료생 간 정기 교류 모임과 비즈니스 네트워킹",
  },
  {
    icon: Award,
    title: "수료 인증",
    description: "울산AI에듀센터 공식 수료증 발급 및 이력 관리",
  },
  {
    icon: Handshake,
    title: "기업 연계",
    description: "AI 도입 기업과의 프로젝트 매칭 및 협업 기회",
  },
  {
    icon: MessageSquare,
    title: "커뮤니티",
    description: "온라인 커뮤니티를 통한 지속적 학습과 정보 공유",
  },
];

export const AlumniSection = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container-kaec">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            원우회 · 수강생 커뮤니티
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            울산AI에듀센터 수료 후에도 이어지는 성장의 네트워크
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="text-center p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
