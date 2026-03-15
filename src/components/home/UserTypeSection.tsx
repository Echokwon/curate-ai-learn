import { Link } from "react-router-dom";
import { Sprout, MessageCircle, Baby, Briefcase } from "lucide-react";

const userTypes = [
  {
    icon: Sprout,
    label: "AI가 뭔지 잘 몰라요",
    description: "기본 개념부터 차근차근 시작해요",
    to: "/roadmap?level=입문",
    color: "text-difficulty-beginner",
    bgColor: "bg-difficulty-beginner/10",
  },
  {
    icon: MessageCircle,
    label: "ChatGPT는 써봤어요",
    description: "기본기를 다지고 더 잘 활용해봐요",
    to: "/roadmap?level=기초",
    color: "text-difficulty-basic",
    bgColor: "bg-difficulty-basic/10",
  },
  {
    icon: Baby,
    label: "아이 교육에 AI 활용하고 싶어요",
    description: "부모와 아이를 위한 AI 콘텐츠",
    to: "/categories?purpose=학습&job=학생",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
  {
    icon: Briefcase,
    label: "업무에 AI를 활용하고 싶어요",
    description: "실무에 바로 적용하는 AI 활용법",
    to: "/roadmap?level=실전",
    color: "text-difficulty-practical",
    bgColor: "bg-difficulty-practical/10",
  },
];

export const UserTypeSection = () => {
  return (
    <section className="py-10 md:py-14">
      <div className="container-kaec">
        <h2 className="text-xl md:text-2xl font-bold text-foreground text-center mb-2">
          나는 어떤 유형인가요?
        </h2>
        <p className="text-muted-foreground text-sm md:text-base text-center mb-8">
          가장 가까운 항목을 선택하면 맞춤 학습이 시작됩니다
        </p>
        <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-2xl mx-auto">
          {userTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Link
                key={type.label}
                to={type.to}
                className="group flex flex-col items-center gap-3 p-5 md:p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-200"
              >
                <div className={`w-12 h-12 rounded-full ${type.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${type.color}`} />
                </div>
                <div className="text-center">
                  <span className="text-sm md:text-base font-semibold text-foreground block mb-1">
                    {type.label}
                  </span>
                  <span className="text-xs text-muted-foreground hidden md:block">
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
