import { useState } from "react";

export function useCopy() {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
      window.setTimeout(() => setState("idle"), 2200);
    } catch {
      setState("error");
    }
  };
  return { state, copy };
}

export const externalNote =
  "이곳에서는 요청문만 준비합니다. 입력한 내용은 어디에도 자동으로 보내지 않으며, 결과물은 선택한 AI 서비스에서 만들어집니다. 로그인·요금·이용 한도는 해당 서비스 기준입니다.";
