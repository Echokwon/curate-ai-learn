import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight, CheckCircle2, Sparkles, Building2, Users, FileText, Calendar, MapPin, GraduationCap, Wallet, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CountdownBar } from "@/components/b2b/CountdownBar";
import heroImg from "@/assets/b2b-hero.png";

const TAGS = ["#기업교육", "#임원과정", "#실무AI", "#보고서", "#기획서", "#마케팅"];

const INFO_ROWS: { icon: React.ElementType; label: string; value: string }[] = [
  { icon: Calendar, label: "강의 일정", value: "2026.06.20 (토) · 오전 10시 ~ 오후 5시 (총 6시간)" },
  { icon: MapPin, label: "강의 장소", value: "한국AI에듀센터 수지·울산 캠퍼스 / 출장 교육 가능" },
  { icon: Users, label: "교육 대상", value: "임원·중간관리자·실무자 (10인 이상 단체)" },
  { icon: GraduationCap, label: "정원", value: "회당 최대 30명 (기업 단독반 운영 가능)" },
  { icon: Wallet, label: "수강료", value: "1인 350,000원 → 단체 할인 별도 협의" },
];

const RECOMMEND = [
  { title: "AI 도입을 막 시작한 기업", desc: "어디서부터 손대야 할지 막막한 임원·HRD 담당자를 위한 실전 로드맵을 제공합니다." },
  { title: "보고서·기획서 업무가 많은 팀", desc: "AI를 활용해 문서 작성 시간을 50% 이상 단축하는 실무 프롬프트를 익힙니다." },
  { title: "조직 차원의 AI 역량 강화", desc: "임원-실무자 동반 교육으로 의사결정과 실행을 동시에 가속합니다." },
];

const CURRICULUM = [
  { title: "Module 01. AI 시대, 기업이 반드시 알아야 할 것", body: "생성형 AI의 핵심 흐름과 기업 도입 사례, 그리고 우리 조직에 맞는 활용 방향을 정의합니다." },
  { title: "Module 02. 보고서·기획서 업무를 위한 프롬프트 설계", body: "임원이 한 번에 승인하는 문서 구조와 ChatGPT/Gemini 활용 프롬프트 템플릿." },
  { title: "Module 03. 마케팅·세일즈 자동화", body: "광고 카피, 이메일, 영업 제안서까지 — 부서별 GPT 활용 워크플로우." },
  { title: "Module 04. 회사 데이터 기반 맞춤 GPT 만들기", body: "사내 자료를 활용한 커스텀 GPT 구축 실습 (보안 가이드 포함)." },
  { title: "Module 05. AI 거버넌스와 보안 체크리스트", body: "기업이 반드시 갖춰야 할 AI 사용 정책과 리스크 관리 프레임워크." },
  { title: "Module 06. 실전 워크샵 + Q&A", body: "각 팀별 실제 업무 케이스를 가지고 진행하는 1:1 컨설팅 세션." },
];

const FAQ = [
  { q: "단체로 신청할 수 있나요?", a: "네, 10인 이상 단체 신청 시 단체 할인과 기업 단독반 운영이 가능합니다." },
  { q: "출장 교육이 가능한가요?", a: "수도권·울산권은 무상 출장, 그 외 지역은 협의 후 진행합니다." },
  { q: "교육 후 사후 지원이 있나요?", a: "교육 종료 후 4주간 슬랙 채널을 통한 Q&A와 자료 업데이트를 제공합니다." },
  { q: "세금계산서 발행이 가능한가요?", a: "네, 모든 결제 건에 대해 전자세금계산서를 발행합니다." },
];

const dotGrid: React.CSSProperties = {
  backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)",
  backgroundSize: "28px 28px",
};

export default function B2BLanding() {
  const targetDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    d.setHours(23, 59, 59, 0);
    return d;
  }, []);

  return (
    <div className="min-h-screen text-white" style={{ background: "#0B1F1D", fontFamily: "'Noto Sans KR', 'Inter', sans-serif" }}>
      <Helmet>
        <title>기업교육 문의 | 한국AI에듀센터 B2B</title>
        <meta name="description" content="임원·실무자 대상 맞춤형 AI 교육. 보고서·기획·마케팅까지 — 한국AI에듀센터의 기업 단독반 교육을 만나보세요." />
      </Helmet>

      {/* Top Nav */}
      <nav className="sticky top-0 z-40 backdrop-blur-md" style={{ background: "rgba(11,31,29,0.85)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="font-bold text-base text-white">한국AI에듀센터</span>
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: "rgba(61,220,151,0.15)", color: "#3DDC97" }}>BUSINESS</span>
          </a>
          <div className="hidden md:flex items-center gap-7 text-sm text-white/75">
            <a href="#about" className="hover:text-white">서비스 소개</a>
            <a href="#curriculum" className="hover:text-white">커리큘럼</a>
            <a href="#info" className="hover:text-white">교육 안내</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </div>
          <a href="#contact" className="px-4 py-2 rounded-md font-bold text-sm transition" style={{ background: "#3DDC97", color: "#0B1F1D" }}>
            기업교육 문의하기
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0F2E2A 0%, #0B1F1D 100%)" }}>
        <div className="absolute inset-0" style={dotGrid} />
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full blur-[140px]" style={{ background: "rgba(61,220,151,0.18)" }} />
        <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full blur-[160px]" style={{ background: "rgba(61,220,151,0.08)" }} />

        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {TAGS.map((t) => (
                <span key={t} className="text-xs px-3 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {t}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold mb-4 px-3 py-1 rounded-full" style={{ background: "rgba(255,107,91,0.15)", color: "#FF8B5B" }}>
              <Sparkles className="w-3.5 h-3.5" /> B2B 기업교육 신규 런칭
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5">
              기업의 AI 도입,<br />
              <span style={{ color: "#3DDC97" }}>한국AI에듀센터</span>가<br />
              함께합니다
            </h1>
            <p className="text-base md:text-lg text-white/70 mb-8 leading-relaxed">
              임원·실무자 대상 맞춤형 AI 교육 프로그램.<br />
              보고서·기획·마케팅을 한 번에 — 조직 전체의 생산성을 끌어올립니다.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-bold text-base transition hover:opacity-90" style={{ background: "#3DDC97", color: "#0B1F1D" }}>
                기업교육 문의하기
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#curriculum" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-bold text-base transition hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.2)", color: "white" }}>
                커리큘럼 보기
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl" style={{ background: "radial-gradient(circle at 50% 50%, rgba(61,220,151,0.15), transparent 70%)" }} />
            <img
              src={heroImg}
              alt="AI 기업교육 일러스트"
              width={1024}
              height={1024}
              className="relative w-full max-w-[480px] mx-auto animate-float"
            />
          </div>
        </div>
      </section>

      {/* Tag strip / divider */}
      <section className="py-6" style={{ background: "#0A1A18", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-x-8 gap-y-2 justify-center text-sm text-white/60">
          <span>✓ 누적 교육 1,200+ 명</span>
          <span>✓ 만족도 평균 4.8 / 5.0</span>
          <span>✓ 기업 단독반 운영</span>
          <span>✓ 출장 교육 가능</span>
          <span>✓ 4주 사후 Q&A 지원</span>
        </div>
      </section>

      {/* Info Table */}
      <section id="info" className="py-20 md:py-28" style={{ background: "#0B1F1D" }}>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">교육 안내</h2>
          <p className="text-center text-white/60 mb-12">아래 일정은 정기 공개과정 기준이며, 기업 단독반은 별도 일정으로 협의 가능합니다.</p>
          <div className="rounded-2xl overflow-hidden" style={{ background: "#13302C", border: "1px solid rgba(255,255,255,0.06)" }}>
            {INFO_ROWS.map((row, i) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  className="grid grid-cols-1 md:grid-cols-[220px_1fr] px-6 md:px-8 py-5 md:py-6"
                  style={{ borderTop: i === 0 ? "none" : "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div className="flex items-center gap-2.5 mb-2 md:mb-0" style={{ color: "#3DDC97" }}>
                    <Icon className="w-4 h-4" />
                    <span className="font-bold text-sm">{row.label}</span>
                  </div>
                  <div className="text-white/85 text-[15px] leading-relaxed">{row.value}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recommend */}
      <section id="about" className="py-20 md:py-28" style={{ background: "#0A1A18" }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">이런 분께 추천합니다</h2>
          <p className="text-center text-white/60 mb-12">한국AI에듀센터 B2B는 기업의 실제 업무 프로세스에 AI를 결합합니다.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {RECOMMEND.map((r, i) => (
              <div key={r.title} className="p-7 rounded-2xl transition hover:-translate-y-1" style={{ background: "#13302C", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5" style={{ background: "rgba(61,220,151,0.15)", color: "#3DDC97" }}>
                  {[<Building2 className="w-5 h-5" key="b" />, <FileText className="w-5 h-5" key="f" />, <Users className="w-5 h-5" key="u" />][i]}
                </div>
                <h3 className="text-lg font-bold mb-2.5">{r.title}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-20 md:py-28" style={{ background: "#0B1F1D" }}>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">커리큘럼</h2>
          <p className="text-center text-white/60 mb-12">총 6개 모듈, 약 6시간 — 임원/실무자 트랙으로 구성됩니다.</p>
          <Accordion type="single" collapsible className="space-y-3">
            {CURRICULUM.map((m, i) => (
              <AccordionItem
                key={m.title}
                value={`m${i}`}
                className="rounded-xl px-5 border-0"
                style={{ background: "#13302C", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <AccordionTrigger className="text-white hover:no-underline py-5">
                  <div className="flex items-center gap-3 text-left">
                    <span className="text-sm font-bold tabular-nums" style={{ color: "#3DDC97" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base font-semibold">{m.title.replace(/^Module \d+\. /, "")}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-white/70 text-sm leading-relaxed pb-5">
                  {m.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Outcome strip */}
      <section className="py-20 md:py-28" style={{ background: "#0A1A18" }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">교육 종료 후 이런 결과를 얻습니다</h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[
              "보고서·기획서 작성 시간 50% 이상 단축",
              "팀별 GPT 활용 워크플로우 1개 이상 정착",
              "사내 데이터를 안전하게 다루는 AI 가이드라인 확보",
              "임원-실무자 공통의 AI 언어와 의사결정 프레임 확립",
            ].map((line) => (
              <div key={line} className="flex items-start gap-3 p-5 rounded-xl" style={{ background: "#13302C", border: "1px solid rgba(255,255,255,0.06)" }}>
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#3DDC97" }} />
                <span className="text-white/85 text-[15px]">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-28" style={{ background: "#0B1F1D" }}>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">자주 묻는 질문</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQ.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`f${i}`}
                className="rounded-xl px-5 border-0"
                style={{ background: "#13302C", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <AccordionTrigger className="text-white hover:no-underline py-5 text-left text-base font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/70 text-sm leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0F3D36 0%, #0B1F1D 100%)" }}>
        <div className="absolute inset-0" style={dotGrid} />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">
            지금 바로<br />
            <span style={{ color: "#3DDC97" }}>기업교육 상담</span>을 신청하세요
          </h2>
          <p className="text-white/70 mb-10 text-base md:text-lg">
            영업일 기준 24시간 이내 담당자가 연락드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md font-bold text-base transition hover:opacity-90" style={{ background: "#3DDC97", color: "#0B1F1D" }}>
              온라인으로 문의하기
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="tel:031-000-0000" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md font-bold text-base transition hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.25)", color: "white" }}>
              <Phone className="w-4 h-4" /> 031-000-0000
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 pb-32 text-center text-xs text-white/40" style={{ background: "#070F0E" }}>
        © 2026 한국AI에듀센터 (Korea AI Education Center). All rights reserved.
      </footer>

      <CountdownBar targetDate={targetDate} couponCode="B2B_KAEC_30" />
    </div>
  );
}
