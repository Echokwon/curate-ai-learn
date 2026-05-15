import { useEffect, useState } from "react";

interface CountdownBarProps {
  targetDate: Date;
  couponCode?: string;
}

function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { d, h, m, s };
}

export const CountdownBar = ({ targetDate, couponCode = "B2B_KAEC_30" }: CountdownBarProps) => {
  const [t, setT] = useState(() => diff(targetDate));

  useEffect(() => {
    const id = setInterval(() => setT(diff(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const Cell = ({ v, label }: { v: number; label: string }) => (
    <div className="flex items-center gap-1">
      <span className="inline-flex items-center justify-center min-w-[36px] h-9 px-2 rounded-md bg-background/25 font-bold tabular-nums text-primary-foreground text-base">
        {String(v).padStart(2, "0")}
      </span>
      <span className="text-xs text-primary-foreground/80">{label}</span>
    </div>
  );

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-gradient-to-r from-primary to-[hsl(40_60%_55%)]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <div className="flex items-center gap-2 text-primary-foreground text-sm">
          <span className="text-base">🔥</span>
          <span className="hidden sm:inline opacity-90">결제 시 쿠폰 코드</span>
          <code className="px-2 py-0.5 rounded bg-black/25 font-mono text-xs md:text-sm tracking-wider">{couponCode}</code>
          <span className="opacity-90 hidden md:inline">입력 시 30% 할인</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-primary-foreground/85 hidden sm:inline">혜택 종료까지</span>
          <div className="flex items-center gap-2">
            <Cell v={t.d} label="일" />
            <Cell v={t.h} label="시" />
            <Cell v={t.m} label="분" />
            <Cell v={t.s} label="초" />
          </div>
          <a
            href="#contact"
            className="ml-2 hidden sm:inline-flex items-center px-4 py-2 rounded-md bg-background text-primary font-bold text-sm hover:bg-background/90 transition"
          >
            문의하기
          </a>
        </div>
      </div>
    </div>
  );
};
