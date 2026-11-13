import { InquiryForm } from "@/components/inquiry-form";
import { Container, SiteShell } from "@/components/site-shell";
import type { TopicId } from "@/lib/content";

export function InquiryPage({ topic }: { topic: TopicId }) {
  return (
    <SiteShell>
      <section className="border-b border-line">
        <Container className="py-12 md:py-16">
          <p className="font-serif text-sm text-seal">문의</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-snug font-semibold md:text-5xl">
            다음 자리를 질문으로 잡아 주십시오
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            강의, 연수, 공론 설계, 콘텐츠 협업. 함께하고 싶은 내용을 알려주세요.
            문의를 접수하면 연구소 담당자가 확인하고 이메일로 답변드립니다.
          </p>
        </Container>
      </section>
      <section className="py-12 md:py-16">
        <Container>
          <InquiryForm key={topic} initialTopic={topic} />
        </Container>
      </section>
    </SiteShell>
  );
}
