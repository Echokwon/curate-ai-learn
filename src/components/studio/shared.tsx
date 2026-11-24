import { useState, type ReactNode } from "react";
import { useCopy } from "./useCopy";
import { ArrowUpRight, Check, Copy } from "lucide-react";

export function CopyButton({
  text,
  label,
  primary = false,
}: {
  text: string;
  label: string;
  primary?: boolean;
}) {
  const { state, copy } = useCopy();
  return (
    <>
      <button
        type="button"
        className={primary ? "ks-btn ks-btn-primary" : "ks-btn"}
        onClick={() => copy(text)}
      >
        {state === "done" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {state === "done" ? "복사했어요" : label}
      </button>
      {state === "error" && (
        <span className="ks-error" role="status">
          복사하지 못했습니다. 아래 요청문을 직접 선택해 복사해 주세요.
        </span>
      )}
    </>
  );
}

export function AiLinks() {
  return (
    <>
      <a className="ks-btn" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">
        ChatGPT <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <a className="ks-btn" href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">
        Gemini <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </>
  );
}

/** Copy + AI links + an editable "see the prompt" drawer, like kaiart's 요청문 보기. */
export function PromptBox({
  prompt,
  copyLabel = "요청문 복사",
  summary = "어떤 요청문인지 보기 · 직접 수정 가능",
}: {
  prompt: string;
  copyLabel?: string;
  summary?: string;
}) {
  const [edited, setEdited] = useState<string | null>(null);
  const [base, setBase] = useState(prompt);
  // A new choice upstream replaces any manual edit.
  if (base !== prompt) {
    setBase(prompt);
    setEdited(null);
  }
  const text = edited ?? prompt;
  return (
    <div className="ks-prompt-box">
      <div className="ks-actions">
        <CopyButton text={text} label={copyLabel} primary />
        <AiLinks />
      </div>
      <details className="ks-prompt-details">
        <summary>{summary}</summary>
        <textarea
          value={text}
          onChange={(event) => setEdited(event.target.value)}
          rows={8}
          aria-label="요청문 직접 수정"
        />
      </details>
    </div>
  );
}

export function SubTabs<T extends string>({
  items,
  value,
  onChange,
  label,
}: {
  items: readonly { key: NoInfer<T>; label: string }[];
  value: T;
  onChange: (key: NoInfer<T>) => void;
  label: string;
}) {
  return (
    <div className="ks-subtabs" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          type="button"
          key={item.key}
          aria-pressed={value === item.key}
          onClick={() => onChange(item.key)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Chips<T extends string>({
  items,
  value,
  onChange,
  label,
}: {
  items: readonly { key: NoInfer<T>; label: ReactNode }[];
  value: T;
  onChange: (key: NoInfer<T>) => void;
  label: string;
}) {
  return (
    <div className="ks-chips" role="radiogroup" aria-label={label}>
      {items.map((item) => (
        <button
          type="button"
          role="radio"
          key={item.key}
          aria-checked={value === item.key}
          onClick={() => onChange(item.key)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="ks-steps">
      {items.map((item, index) => (
        <li key={item}>
          <span>{index + 1}</span>
          {item}
        </li>
      ))}
    </ol>
  );
}
