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
    { icon: Users, label: "교육 수료생", value: 1500, suffix: "명+" },
    { icon: Video, label: "큐레이션 영상", value: videoCount || 120, suffix: "개+" },
    { icon: Handshake, label: "파트너 기관", value: 25, suffix: "곳+" },
    { icon: BookOpen, label: "교육 과정", value: 40, suffix: "개+" },
  ];

  return (
    <section ref={ref} className="py-16 bg-primary text-primary-foreground">
      <div className="container-kaec">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">KAEC 성과</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
    <div className="text-center">
      <Icon className="h-8 w-8 mx-auto mb-3 opacity-80" />
      <div className="text-3xl md:text-4xl font-bold">
        {count.toLocaleString()}
        <span className="text-lg ml-1">{item.suffix}</span>
      </div>
      <p className="mt-1 text-sm opacity-80">{item.label}</p>
    </div>
  );
};
