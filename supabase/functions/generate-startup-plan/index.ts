// KAEC AI 스타트업 계획 생성 API
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const jsonHeaders = { ...corsHeaders, "Content-Type": "application/json" };

type StartupInput = {
  idea: string;
  problem: string;
  customer: string;
  industry: string;
  budget: string;
  team: string;
  channel: string;
  strengths?: string;
};

const limits: Record<keyof StartupInput, number> = {
  idea: 1000,
  problem: 1000,
  customer: 300,
  industry: 200,
  budget: 100,
  team: 100,
  channel: 300,
  strengths: 700,
};

const requestLog = new Map<string, number[]>();

const isRateLimited = (req: Request) => {
  const key = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (requestLog.get(key) || []).filter((time) => now - time < 60 * 60 * 1000);
  if (recent.length >= 5) return true;
  recent.push(now);
  requestLog.set(key, recent);
  return false;
};

const cleanJson = (content: string) => {
  const match = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  return JSON.parse((match?.[1] || content).trim());
};

const normalizePlan = (value: Record<string, unknown>) => {
  const text = (key: string) => {
    const item = value[key];
    if (typeof item !== "string" || !item.trim()) throw new Error(`Invalid AI field: ${key}`);
    return item.trim();
  };
  const list = (key: string) => {
    const item = value[key];
    if (!Array.isArray(item)) throw new Error(`Invalid AI field: ${key}`);
    const items = item.filter((entry): entry is string => typeof entry === "string" && entry.trim().length > 0).map((entry) => entry.trim());
    if (!items.length) throw new Error(`Invalid AI field: ${key}`);
    return items.slice(0, 8);
  };
  const names = Array.isArray(value.nameIdeas)
    ? value.nameIdeas
        .filter((entry): entry is { name: string; slogan: string } => {
          if (!entry || typeof entry !== "object") return false;
          const record = entry as Record<string, unknown>;
          return typeof record.name === "string" && typeof record.slogan === "string";
        })
        .map((entry) => ({ name: entry.name.trim(), slogan: entry.slogan.trim() }))
        .filter((entry) => entry.name && entry.slogan)
        .slice(0, 3)
    : [];
  if (!names.length) throw new Error("Invalid AI field: nameIdeas");

  return {
    oneLine: text("oneLine"),
    problemDefinition: text("problemDefinition"),
    solution: text("solution"),
    coreCustomer: text("coreCustomer"),
    differentiator: text("differentiator"),
    revenueModel: list("revenueModel"),
    customerChannels: list("customerChannels"),
    mvpFeatures: list("mvpFeatures"),
    validationQuestions: list("validationQuestions"),
    roadmap30: list("roadmap30"),
    roadmap60: list("roadmap60"),
    roadmap90: list("roadmap90"),
    immediateChecklist: list("immediateChecklist"),
    assumptions: list("assumptions"),
    nameIdeas: names,
    pitch: text("pitch"),
  };
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ success: false, error: "POST 요청만 허용됩니다." }), { status: 405, headers: jsonHeaders });
  if (isRateLimited(req)) return new Response(JSON.stringify({ success: false, error: "시간당 생성 한도를 초과했습니다. 잠시 후 다시 시도해 주세요." }), { status: 429, headers: jsonHeaders });

  try {
    const input = await req.json() as StartupInput;
    const required: (keyof StartupInput)[] = ["idea", "problem", "customer", "industry", "budget", "team", "channel"];

    for (const field of Object.keys(limits) as (keyof StartupInput)[]) {
      const value = input[field];
      if (required.includes(field) && (typeof value !== "string" || !value.trim())) {
        return new Response(JSON.stringify({ success: false, error: `${field} 입력이 필요합니다.` }), { status: 400, headers: jsonHeaders });
      }
      if (value != null && (typeof value !== "string" || value.length > limits[field])) {
        return new Response(JSON.stringify({ success: false, error: `${field} 입력이 너무 깁니다.` }), { status: 400, headers: jsonHeaders });
      }
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) throw new Error("AI 서비스 설정을 확인해 주세요.");

    const systemPrompt = `당신은 한국의 예비창업자를 돕는 KAEC 창업 코치입니다. 사용자가 제공한 사실과 가정을 명확히 구분하고, 거창한 시장 수치나 법률·세무 판단을 만들어내지 마세요. 초보자도 이해할 수 있는 구체적인 한국어로 답하세요. 예산과 인원에 맞는 작은 MVP와 실제 고객 인터뷰를 우선하세요.

아래 JSON 구조로만 응답하세요. 모든 문자열은 한국어로 쓰고 빈 배열이나 빈 문자열을 만들지 마세요.
{
  "oneLine": "한 줄 사업 소개",
  "problemDefinition": "고객 문제 정의",
  "solution": "해결 방법",
  "coreCustomer": "가장 먼저 공략할 구체적 고객",
  "differentiator": "현실적인 차별점",
  "revenueModel": ["수익 모델 1", "수익 모델 2", "수익 모델 3"],
  "customerChannels": ["고객 접점 1", "고객 접점 2", "고객 접점 3"],
  "mvpFeatures": ["필수 기능 1", "필수 기능 2", "필수 기능 3", "필수 기능 4"],
  "validationQuestions": ["인터뷰 질문 1", "인터뷰 질문 2", "인터뷰 질문 3", "인터뷰 질문 4", "인터뷰 질문 5"],
  "roadmap30": ["30일 행동 1", "30일 행동 2", "30일 행동 3"],
  "roadmap60": ["60일 행동 1", "60일 행동 2", "60일 행동 3"],
  "roadmap90": ["90일 행동 1", "90일 행동 2", "90일 행동 3"],
  "immediateChecklist": ["오늘 할 일 1", "오늘 할 일 2", "오늘 할 일 3", "오늘 할 일 4"],
  "assumptions": ["검증되지 않은 가정 1", "검증되지 않은 가정 2", "검증되지 않은 가정 3"],
  "nameIdeas": [{"name": "이름1", "slogan": "슬로건1"}, {"name": "이름2", "slogan": "슬로건2"}, {"name": "이름3", "slogan": "슬로건3"}],
  "pitch": "약 250자 이내의 1분 소개문"
}`;

    const userPrompt = `창업 아이디어: ${input.idea.trim()}
해결하려는 문제: ${input.problem.trim()}
첫 고객: ${input.customer.trim()}
사업 분야: ${input.industry.trim()}
시작 예산: ${input.budget.trim()}
팀 구성: ${input.team.trim()}
첫 고객 접점: ${input.channel.trim()}
경험과 강점: ${input.strengths?.trim() || "제공하지 않음"}`;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!aiResponse.ok) {
      console.error("Lovable AI error", aiResponse.status, await aiResponse.text());
      const status = aiResponse.status === 429 ? 429 : 502;
      const message = status === 429 ? "AI 요청이 많습니다. 잠시 후 다시 시도해 주세요." : "AI 결과를 생성하지 못했습니다.";
      return new Response(JSON.stringify({ success: false, error: message }), { status, headers: jsonHeaders });
    }

    const aiData = await aiResponse.json();
    const content = aiData.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) throw new Error("AI 응답이 비어 있습니다.");
    const plan = normalizePlan(cleanJson(content));

    return new Response(JSON.stringify({ success: true, plan }), { headers: jsonHeaders });
  } catch (error) {
    console.error("generate-startup-plan error", error);
    return new Response(JSON.stringify({ success: false, error: "창업 계획 생성 중 오류가 발생했습니다." }), { status: 500, headers: jsonHeaders });
  }
});
