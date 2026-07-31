import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { MessageSquare, List } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  { q: "AI 교육 과정은 어떤 것이 있나요?", a: "입문부터 심화까지 단계별 AI 활용 교육 과정을 운영하고 있습니다. 생성형 AI, 업무 자동화, 프롬프트 엔지니어링 등 다양한 주제를 다룹니다." },
  { q: "교육 수료증을 발급받을 수 있나요?", a: "네, 과정별 수료 기준을 충족하시면 한국AI에듀센터 공식 수료증을 발급해 드립니다." },
  { q: "교육 비용은 어떻게 되나요?", a: "과정에 따라 상이하며, 기업/기관 대상 맞춤 교육은 별도 문의 부탁드립니다. 일부 무료 공개 세미나도 운영합니다." },
  { q: "컨설팅은 어떤 방식으로 진행되나요?", a: "초기 상담 → 현황 분석 → 맞춤 솔루션 제안 → 실행 지원 순서로 진행됩니다. 온라인/오프라인 모두 가능합니다." },
  { q: "문의 후 답변은 얼마나 걸리나요?", a: "1:1 문의는 영업일 기준 1~2일 내에 이메일로 답변드립니다. 긴급한 경우 전화 문의를 이용해주세요." },
  { q: "단체/기업 교육도 가능한가요?", a: "네, 10인 이상 단체 교육 및 기업 맞춤 교육을 진행하고 있습니다. 교육 대상과 목표에 맞춰 커리큘럼을 설계해 드립니다." },
];

const ContactSelect = () => {
  return (
    <Layout>
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              문의하기
            </h1>
            <p className="text-xl text-muted-foreground">
              원하시는 문의 방식을 선택해주세요.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* 1:1 문의 */}
            <Link
              to="/contact"
              className="group bg-card rounded-2xl border border-border p-8 hover:border-primary/50 hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">
                1:1 문의
              </h2>
              <p className="text-muted-foreground mb-4">
                비공개로 개인 문의를 남기실 수 있습니다.
                <br />
                담당자가 이메일로 답변드립니다.
              </p>
              <span className="text-primary font-medium group-hover:underline">
                1:1 문의하기 →
              </span>
            </Link>

            {/* 게시판 문의 */}
            <Link
              to="/inquiry-board"
              className="group bg-card rounded-2xl border border-border p-8 hover:border-primary/50 hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <List className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">
                문의 게시판
              </h2>
              <p className="text-muted-foreground mb-4">
                공개 게시판에 질문을 남기실 수 있습니다.
                <br />
                다른 사용자들의 Q&A도 확인할 수 있습니다.
              </p>
              <span className="text-accent font-medium group-hover:underline">
                게시판으로 이동 →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">
              자주 묻는 질문 (FAQ)
            </h2>
            <Accordion type="single" collapsible className="space-y-2">
              {faqData.map((item, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="bg-card rounded-lg border border-border px-6"
                >
                  <AccordionTrigger className="text-left text-foreground hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactSelect;