import { Link } from "react-router-dom";
import { Sprout, MessageCircle, Baby, Briefcase } from "lucide-react";

const userTypes = [
  {
    icon: Sprout,
    label: "AI가 뭔지 잘 몰라요",
    description: "기본 개념부터 차근차근 시작해요",
    to: "/roadmap?level=입문",
    accentColor: "hsl(var(--difficulty-beginner))",
    gradient: "from-emerald-500/10 to-teal-500/5",
  },
  {
    icon: MessageCircle,
    label: "ChatGPT는 써봤어요",
    description: "기본기를 다지고 더 잘 활용해봐요",
    to: "/roadmap?level=기초",
    accentColor: "hsl(var(--difficulty-basic))",
    gradient: "from-blue-500/10 to-cyan-500/5",
  },
  {
    icon: Baby,
    label: "아이 교육에 AI 활용하고 싶어요",
    description: "부모와 아이를 위한 AI 콘텐츠",
    to: "/categories?job=부모/아이",
    accentColor: "hsl(168, 76%, 42%)",
    gradient: "from-pink-500/10 to-rose-500/5",
  },
  {
    icon: Briefcase,
    label: "업무에 AI를 활용하고 싶어요",
    description: "실무에 바로 적용하는 AI 활용법",
    to: "/roadmap?level=실전",
    accentColor: "hsl(var(--difficulty-practical))",
    gradient: "from-violet-500/10 to-purple-500/5",
  },
];

export const UserTypeSection = () => {
  return (
    <section className="relative py-12 md:py-16">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="container-kaec">
        <h2 className="text-xl md:text-2xl font-bold text-foreground text-center mb-2">
          나는 어떤 유형인가요?
        </h2>
        <p className="text-muted-foreground text-sm md:text-base text-center mb-10">
          가장 가까운 항목을 선택하면 맞춤 학습이 시작됩니다
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {userTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Link
                key={type.label}
                to={type.to}
                className={`group relative flex items-center gap-4 p-5 md:p-6 rounded-xl border border-border bg-gradient-to-r ${type.gradient} hover:shadow-lg transition-all duration-300 overflow-hidden hover:-translate-y-0.5`}
              >
                {/* Left accent bar */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl transition-all duration-300 group-hover:w-1.5"
                  style={{ backgroundColor: type.accentColor }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${type.accentColor}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: type.accentColor }} />
                </div>
                <div>
                  <span className="text-sm md:text-base font-semibold text-foreground block mb-0.5">
                    {type.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {type.description}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
