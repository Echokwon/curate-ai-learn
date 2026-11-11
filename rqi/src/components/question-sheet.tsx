import { useState } from "react";
import { questions } from "@/lib/content";

export function QuestionSheet() {
  const [current, setCurrent] = useState(0);
  const active = questions[current] ?? questions[0];

  return (
    <div className="border border-line bg-card">
      <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3">
        <p className="font-serif text-sm text-seal">이번의 질문</p>
        <p className="text-xs text-muted">눌러 읽어 보십시오</p>
      </div>
      <ol>
        {questions.map((item, index) => {
          const selected = index === current;
          return (
            <li key={item.no} className="border-b border-line last:border-b-0">
              <button
                type="button"
                className={`flex w-full items-start gap-4 px-4 py-4 text-left transition-colors duration-150 ${
                  selected ? "bg-seal-soft" : "hover:bg-cream"
                }`}
                aria-expanded={selected}
                aria-controls={`note-${item.no}`}
                onClick={() => setCurrent(index)}
              >
                <span className="w-8 shrink-0 font-serif text-sm text-seal tabular-nums">{item.no}</span>
                <span className="font-serif text-lg leading-snug font-medium">{item.q}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p id={`note-${active.no}`} className="border-t border-line px-4 py-4 text-sm leading-relaxed text-muted">
        <span className="mr-2 font-serif text-seal tabular-nums">{active.no}</span>
        {active.a}
      </p>
    </div>
  );
}
