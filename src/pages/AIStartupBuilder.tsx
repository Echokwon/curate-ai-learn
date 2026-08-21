import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCopy,
  FileText,
  Lightbulb,
  Loader2,
  Printer,
  RefreshCw,
  Rocket,
  Save,
  Sparkles,
  Target,
} from "lucide-react";

type FormData = {
  idea: string;
  problem: string;
  customer: string;
  industry: string;
  budget: string;
  team: string;
  channel: string;
  strengths: string;
};

type StartupPlan = {
  oneLine: string;
  problemDefinition: string;
  solution: string;
  coreCustomer: string;
  differentiator: string;
  revenueModel: string[];
  customerChannels: string[];
  mvpFeatures: string[];
  validationQuestions: string[];
  roadmap30: string[];
  roadmap60: string[];
  roadmap90: string[];
  immediateChecklist: string[];
  assumptions: string[];
  nameIdeas: { name: string; slogan: string }[];
  pitch: string;
};

const steps = [
  { title: "아이디어", description: "무엇을 만들지 알려주세요", icon: Lightbulb },
  { title: "고객·시장", description: "누구의 문제인지 정리해요", icon: Target },
  { title: "실행 조건", description: "현실적인 시작점을 잡아요", icon: Rocket },
  { title: "검토", description: "입력을 확인하고 생성해요", icon: Check },
];

const initialForm: FormData = {
  idea: "",
  problem: "",
  customer: "",
  industry: "",
  budget: "",
  team: "",
  channel: "",
  strengths: "",
};

const DRAFT_KEY = "kaec-startup-builder-draft-v1";
const RESULT_KEY = "kaec-startup-builder-result-v1";

const asLines = (title: string, values: string[]) =>
  `${title}\n${values.map((value, index) => `${index + 1}. ${value}`).join("\n")}`;

const AIStartupBuilder = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initialForm);
  const [plan, setPlan] = useState<StartupPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_KEY);
      const savedResult = localStorage.getItem(RESULT_KEY);
      if (savedDraft) setForm(JSON.parse(savedDraft));
      if (savedResult) setPlan(JSON.parse(savedResult));
    } catch {
      localStorage.removeItem(DRAFT_KEY);
      localStorage.removeItem(RESULT_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
  }, [form]);

  const progress = plan ? 100 : ((step + 1) / steps.length) * 100;
  const canContinue = useMemo(() => {
    if (step === 0) return form.idea.trim().length >= 10 && form.problem.trim().length >= 10;
    if (step === 1) return form.customer.trim().length >= 3 && form.industry.trim().length >= 2;
    if (step === 2) return form.budget.trim() && form.team.trim() && form.channel.trim();
    return true;
  }, [form, step]);

  const updateField = (field: keyof FormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const generatePlan = async () => {
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-startup-plan", {
        body: form,
      });
      if (error) throw error;
      if (!data?.success || !data?.plan) throw new Error(data?.error || "결과를 만들지 못했습니다.");
      setPlan(data.plan as StartupPlan);
      localStorage.setItem(RESULT_KEY, JSON.stringify(data.plan));
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast.success("AI 창업 계획이 완성되었습니다.");
    } catch (error) {
      console.error(error);
      toast.error("계획 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsGenerating(false);
    }
  };

  const resetAll = () => {
    setForm(initialForm);
    setPlan(null);
    setStep(0);
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(RESULT_KEY);
  };

  const copyPlan = async () => {
    if (!plan) return;
    const text = [
      "KAEC AI 스타트업 빌더 결과",
      "",
      `[한 줄 소개]\n${plan.oneLine}`,
      `[문제 정의]\n${plan.problemDefinition}`,
      `[해결 방법]\n${plan.solution}`,
      `[핵심 고객]\n${plan.coreCustomer}`,
      `[차별점]\n${plan.differentiator}`,
      asLines("[수익 모델]", plan.revenueModel),
      asLines("[고객 접점]", plan.customerChannels),
      asLines("[MVP 핵심 기능]", plan.mvpFeatures),
      asLines("[시장 검증 질문]", plan.validationQuestions),
      asLines("[30일 계획]", plan.roadmap30),
      asLines("[60일 계획]", plan.roadmap60),
      asLines("[90일 계획]", plan.roadmap90),
      asLines("[오늘 할 일]", plan.immediateChecklist),
      asLines("[확인해야 할 가정]", plan.assumptions),
      `[1분 소개]\n${plan.pitch}`,
    ].join("\n\n");
    await navigator.clipboard.writeText(text);
    toast.success("창업 계획을 복사했습니다.");
  };

  if (plan) {
    return (
      <Layout>
        <main className="min-h-screen bg-secondary/30 print:bg-white">
          <section className="gradient-navy py-14 print:bg-white print:py-6">
            <div className="container-kaec">
              <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 print:text-black">
                AI STARTUP BUILDER
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-white print:text-black">나의 AI 창업 계획서</h1>
              <p className="mt-3 text-white/75 print:text-gray-600">AI가 제안한 초안입니다. 실제 고객 인터뷰와 시장 조사로 반드시 검증하세요.</p>
              <div className="mt-6 flex flex-wrap gap-2 print:hidden">
                <Button onClick={copyPlan} variant="secondary"><ClipboardCopy className="mr-2 h-4 w-4" />전체 복사</Button>
                <Button onClick={() => window.print()} variant="secondary"><Printer className="mr-2 h-4 w-4" />인쇄·PDF</Button>
                <Button onClick={() => setPlan(null)} variant="outline"><ArrowLeft className="mr-2 h-4 w-4" />입력 수정</Button>
                <Button onClick={resetAll} variant="outline"><RefreshCw className="mr-2 h-4 w-4" />새로 시작</Button>
              </div>
            </div>
          </section>

          <div className="container-kaec py-10 space-y-6 print:py-4">
            <Card className="border-primary/30">
              <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" />사업 아이디어 요약</CardTitle></CardHeader>
              <CardContent className="grid gap-5 md:grid-cols-2">
                <ResultBlock title="한 줄 소개" value={plan.oneLine} />
                <ResultBlock title="핵심 고객" value={plan.coreCustomer} />
                <ResultBlock title="문제 정의" value={plan.problemDefinition} />
                <ResultBlock title="해결 방법" value={plan.solution} />
                <div className="md:col-span-2"><ResultBlock title="차별점" value={plan.differentiator} /></div>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              <ResultListCard title="수익 모델" items={plan.revenueModel} />
              <ResultListCard title="고객 접점" items={plan.customerChannels} />
              <ResultListCard title="MVP 핵심 기능" items={plan.mvpFeatures} />
              <ResultListCard title="시장 검증 질문" items={plan.validationQuestions} />
            </div>

            <Card>
              <CardHeader><CardTitle>30·60·90일 실행 로드맵</CardTitle></CardHeader>
              <CardContent className="grid gap-5 md:grid-cols-3">
                <TimelineBlock label="30일" items={plan.roadmap30} />
                <TimelineBlock label="60일" items={plan.roadmap60} />
                <TimelineBlock label="90일" items={plan.roadmap90} />
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              <ResultListCard title="오늘 바로 할 일" items={plan.immediateChecklist} emphasize />
              <ResultListCard title="확인해야 할 가정" items={plan.assumptions} warning />
            </div>

            <Card>
              <CardHeader><CardTitle>서비스 이름과 슬로건 제안</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                {plan.nameIdeas.map((item) => (
                  <div key={`${item.name}-${item.slogan}`} className="rounded-xl border bg-card p-4">
                    <p className="font-bold text-primary">{item.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.slogan}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardHeader><CardTitle>1분 소개문</CardTitle></CardHeader>
              <CardContent><p className="leading-7 whitespace-pre-line">{plan.pitch}</p></CardContent>
            </Card>
          </div>
        </main>
      </Layout>
    );
  }

  const activeStep = steps[step];
  const ActiveIcon = activeStep.icon;

  return (
    <Layout>
      <main className="min-h-screen bg-secondary/30">
        <section className="gradient-navy py-14 md:py-20">
          <div className="container-kaec max-w-4xl text-center">
            <Badge className="mb-5 bg-accent/20 text-accent border-accent/30">AI STARTUP BUILDER</Badge>
            <h1 className="text-3xl md:text-5xl font-bold text-white">아이디어를 실행 가능한<br className="hidden sm:block" /> 창업 계획으로 바꿔보세요</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-white/75">어려운 용어 없이 질문에 답하면 AI가 사업계획서 초안과 MVP, 검증 질문, 90일 로드맵을 만들어 드립니다.</p>
          </div>
        </section>

        <div className="container-kaec max-w-4xl py-10 md:py-14">
          <div className="mb-8">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="font-medium">{step + 1} / {steps.length} 단계</span>
              <span className="text-muted-foreground">입력 내용은 이 브라우저에 자동 저장됩니다</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="mb-8 hidden grid-cols-4 gap-3 sm:grid">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`rounded-xl border p-3 ${index === step ? "border-primary bg-primary/5" : index < step ? "border-primary/30 bg-card" : "bg-card opacity-60"}`}>
                  <Icon className={`mb-2 h-5 w-5 ${index <= step ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="text-sm font-semibold">{item.title}</p>
                </div>
              );
            })}
          </div>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10"><ActiveIcon className="h-5 w-5 text-primary" /></span>{activeStep.title}</CardTitle>
              <p className="text-muted-foreground">{activeStep.description}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {step === 0 && (
                <>
                  <Field label="만들고 싶은 제품이나 서비스" required hint="10자 이상 구체적으로 작성해 주세요.">
                    <Textarea value={form.idea} onChange={(e) => updateField("idea", e.target.value)} placeholder="예: 동네 소상공인이 사진 한 장으로 홍보 콘텐츠를 만드는 AI 서비스" rows={4} maxLength={1000} />
                  </Field>
                  <Field label="어떤 문제를 해결하나요?" required>
                    <Textarea value={form.problem} onChange={(e) => updateField("problem", e.target.value)} placeholder="예: 소상공인은 홍보 콘텐츠를 만들 시간과 디자인 인력이 부족합니다." rows={4} maxLength={1000} />
                  </Field>
                </>
              )}

              {step === 1 && (
                <>
                  <Field label="가장 먼저 사용할 고객" required>
                    <Input value={form.customer} onChange={(e) => updateField("customer", e.target.value)} placeholder="예: 직원 5명 이하의 동네 카페 사장님" maxLength={300} />
                  </Field>
                  <Field label="사업 분야" required>
                    <Input value={form.industry} onChange={(e) => updateField("industry", e.target.value)} placeholder="예: 소상공인 마케팅, 교육, 헬스케어" maxLength={200} />
                  </Field>
                  <Field label="내가 가진 경험이나 강점" hint="없다면 '아직 없음'이라고 적어도 됩니다.">
                    <Textarea value={form.strengths} onChange={(e) => updateField("strengths", e.target.value)} placeholder="예: 10년간 카페를 운영했고 지역 상인회 네트워크가 있습니다." rows={3} maxLength={700} />
                  </Field>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="시작 예산" required><Input value={form.budget} onChange={(e) => updateField("budget", e.target.value)} placeholder="예: 300만원" maxLength={100} /></Field>
                    <Field label="함께할 인원" required><Input value={form.team} onChange={(e) => updateField("team", e.target.value)} placeholder="예: 혼자 시작, 2명 팀" maxLength={100} /></Field>
                  </div>
                  <Field label="고객을 처음 만날 방법" required>
                    <Input value={form.channel} onChange={(e) => updateField("channel", e.target.value)} placeholder="예: 지역 상인회, 인스타그램, 기존 수강생" maxLength={300} />
                  </Field>
                </>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <ReviewRow label="아이디어" value={form.idea} />
                  <ReviewRow label="해결할 문제" value={form.problem} />
                  <ReviewRow label="핵심 고객" value={form.customer} />
                  <ReviewRow label="사업 분야" value={form.industry} />
                  <ReviewRow label="예산·팀" value={`${form.budget} · ${form.team}`} />
                  <ReviewRow label="첫 고객 접점" value={form.channel} />
                  <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900 border border-amber-200">AI 결과는 창업 초안이며 성공이나 수익을 보장하지 않습니다. 시장 규모, 비용, 법률·세무 사항은 전문가와 별도로 확인해 주세요.</div>
                </div>
              )}

              <div className="flex items-center justify-between border-t pt-6">
                <Button variant="outline" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0 || isGenerating}><ArrowLeft className="mr-2 h-4 w-4" />이전</Button>
                {step < steps.length - 1 ? (
                  <Button onClick={() => setStep((current) => current + 1)} disabled={!canContinue}>다음<ArrowRight className="ml-2 h-4 w-4" /></Button>
                ) : (
                  <Button onClick={generatePlan} disabled={isGenerating} className="min-w-40 bg-accent text-accent-foreground hover:bg-accent/90">
                    {isGenerating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />AI가 분석 중...</> : <><Sparkles className="mr-2 h-4 w-4" />계획 생성하기</>}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground"><Save className="h-4 w-4" />로그인 없이 사용할 수 있으며 입력 내용은 서버에 저장하지 않습니다.</div>
        </div>
      </main>
    </Layout>
  );
};

const Field = ({ label, hint, required, children }: { label: string; hint?: string; required?: boolean; children: ReactNode }) => (
  <div className="space-y-2">
    <Label className="text-base">{label}{required && <span className="ml-1 text-destructive">*</span>}</Label>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

const ReviewRow = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-xl border bg-background p-4"><p className="text-xs font-semibold text-primary">{label}</p><p className="mt-1 whitespace-pre-line text-sm leading-6">{value || "입력 없음"}</p></div>
);

const ResultBlock = ({ title, value }: { title: string; value: string }) => (
  <div><p className="text-sm font-semibold text-primary">{title}</p><p className="mt-1 leading-7 text-foreground">{value}</p></div>
);

const ResultListCard = ({ title, items, emphasize, warning }: { title: string; items: string[]; emphasize?: boolean; warning?: boolean }) => (
  <Card className={emphasize ? "border-primary/30" : warning ? "border-amber-300" : ""}>
    <CardHeader><CardTitle className="text-xl">{title}</CardTitle></CardHeader>
    <CardContent><ol className="space-y-3">{items.map((item, index) => <li key={`${title}-${index}`} className="flex gap-3 text-sm leading-6"><span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${warning ? "bg-amber-100 text-amber-800" : "bg-primary/10 text-primary"}`}>{index + 1}</span><span>{item}</span></li>)}</ol></CardContent>
  </Card>
);

const TimelineBlock = ({ label, items }: { label: string; items: string[] }) => (
  <div className="rounded-xl border p-4"><Badge className="mb-3">{label}</Badge><ul className="space-y-2">{items.map((item, index) => <li key={`${label}-${index}`} className="flex gap-2 text-sm leading-6"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" />{item}</li>)}</ul></div>
);

export default AIStartupBuilder;
