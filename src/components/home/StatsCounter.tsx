import { useEffect, useRef, useState } from "react";
import { Users, Video, Handshake, BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const useCountUp = (end: number, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, start]);
  return count;
};

interface StatItem {
  icon: React.ElementType;
  label: string;
  value: number;
  suffix: string;
  gradient: string;
}

export const StatsCounter = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [videoCount, setVideoCount] = useState(0);

  useEffect(() => {
    supabase.from("videos").select("id", { count: "exact", head: true }).then(({ count }) => {
      setVideoCount(count || 0);
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const stats: StatItem[] = [
    { icon: Users, label: "교육 수료생", value: 1500, suffix: "명+", gradient: "from-blue-400 to-cyan-400" },
    { icon: Video, label: "큐레이션 영상", value: videoCount || 120, suffix: "개+", gradient: "from-violet-400 to-purple-400" },
    { icon: Handshake, label: "파트너 기관", value: 25, suffix: "곳+", gradient: "from-amber-400 to-orange-400" },
    { icon: BookOpen, label: "교육 과정", value: 40, suffix: "개+", gradient: "from-emerald-400 to-teal-400" },
  ];

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 gradient-navy" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-accent/10 blur-[80px] animate-float" />
        <div className="absolute bottom-0 left-10 w-40 h-40 rounded-full bg-blue-500/10 blur-[60px] animate-float-delay" />
      </div>

      <div className="container-kaec relative">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-12">한국AI에듀센터 성과</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((s) => (
            <CounterCard key={s.label} item={s} animate={visible} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CounterCard = ({ item, animate }: { item: StatItem; animate: boolean }) => {
  const count = useCountUp(item.value, 2000, animate);
  const Icon = item.icon;
  return (
    <div className="glass-dark rounded-2xl p-6 text-center">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-white mb-1">
        {count.toLocaleString()}
        <span className="text-lg ml-1 text-white/60">{item.suffix}</span>
      </div>
      <p className="text-sm text-white/50">{item.label}</p>
    </div>
  );
};
