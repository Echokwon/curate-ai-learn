import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Sprout, MessageCircle, Briefcase, FlaskConical } from "lucide-react";

const userTypes = [
  {
    icon: Sprout,
    label: "AI가 뭔지 잘 몰라요",
    level: "입문",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    icon: MessageCircle,
    label: "ChatGPT는 써봤어요",
    level: "기초",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Briefcase,
    label: "업무에 AI를 활용하고 싶어요",
    level: "실전",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: FlaskConical,
    label: "AI를 깊게 파고 싶어요",
    level: "심화",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

export const UserTypeSection = () => {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-kaec max-w-3xl mx-auto">
        <h2 className="text-xl md:text-2xl font-bold text-center text-foreground mb-8">
          나는 어떤 유형인가요?
        </h2>

        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {userTypes.map((item) => (
            <Link key={item.level} to={`/roadmap?level=${item.level}`}>
              <Card className="p-5 md:p-6 h-full flex flex-col items-center text-center gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer border-border/50">
                <div className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <span className="font-semibold text-sm md:text-base text-foreground leading-snug">
                  {item.label}
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
