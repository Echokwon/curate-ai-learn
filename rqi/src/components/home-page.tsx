import { Link } from "@/lib/navigation";
import { ArrowUpRight } from "lucide-react";
import { QuestionSheet } from "@/components/question-sheet";
import { Container, SiteShell } from "@/components/site-shell";
import { btnGhost, btnPrimary } from "@/lib/classes";
import { essays, places, principles, programs, steps } from "@/lib/content";

export function HomePage() {
  return (
    <SiteShell>
      <section className="border-b border-line">
        <Container>
          <div className="rqi-intro-labels flex items-end justify-between gap-4 border-b border-line py-4">
            <p className="text-xs font-medium tracking-wide text-muted">비판적 사고 · 시민교육 · AI 리터러시</p>
            <p className="text-xs text-muted">연구소 안내</p>
          </div>
          <div className="grid items-start gap-10 py-12 md:grid-cols-12 md:py-16">
            <div className="md:col-span-7">
              <p className="font-serif text-seal">問 · 바른질문연구소</p>
              <h1 className="rqi-hero-title mt-5 max-w-xl font-serif font-semibold">
                <span>바른 질문이</span>{" "}
                <span>판단의 자리를 연다</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                답을 더 빨리 공급하지 않습니다. 학교, 공공, 조직이 AI 시대에도 스스로 판단할 수 있도록
                질문의 순서와 자리를 설계합니다.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/inquiry" search={{ topic: "other" }} className={btnPrimary}>
                  사업 문의
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <a href="#stance" className={btnGhost}>
                  관점 읽기
                </a>
              </div>
            </div>
            <div className="md:col-span-5">
              <QuestionSheet />
            </div>
          </div>
        </Container>
      </section>

      <nav aria-label="본문 차례" className="border-b border-line">
        <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 md:grid-cols-4">
          {[
            { href: "#about", no: "01", label: "연구소" },
            { href: "#stance", no: "02", label: "관점" },
            { href: "#work", no: "03", label: "사업" },
            { href: "#method", no: "04", label: "방식" },
          ].map((item) => (
            <li key={item.href} className="border-t border-line md:border-t-0 md:border-l md:first:border-l-0">
              <a href={item.href} className="flex min-h-16 flex-col justify-center px-5 py-4 hover:bg-cream">
                <span className="font-serif text-sm text-seal tabular-nums">{item.no}</span>
                <span className="mt-1 font-medium">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="about" className="scroll-mt-20 border-b border-line py-16 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-serif text-sm text-seal">01 · 연구소</p>
              <h2 className="mt-3 font-serif text-3xl leading-snug font-semibold md:text-4xl">
                정답을 재촉하지 않는 연구소
              </h2>
            </div>
            <div className="max-w-xl space-y-5 text-base leading-relaxed md:col-span-7 md:col-start-6">
              <p>
                바른질문. 정답을 빨리 말하라는 뜻이 아닙니다. 물을 자격이 있는 질문을, 물을 자리에서, 물을
                책임과 함께 세우자는 뜻입니다.
              </p>
              <p>
                <span className="font-medium text-ink">바른</span>
                <span className="text-muted">
                  {" "}
                  — 자극이나 선동이 아니라, 근거와 반례와 책임을 견디는 질문.
                </span>
              </p>
              <p>
                <span className="font-medium">질문</span>
                <span className="text-muted"> — 아는 척을 멈추고, 아직 묻지 않은 전제를 꺼내는 일.</span>
              </p>
              <p>
                <span className="font-medium">연구소</span>
                <span className="text-muted">
                  {" "}
                  — 일회성 구호가 아니라, 수업과 회의와 원고에 남는 연구.
                </span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="stance" className="scroll-mt-20 border-b border-line bg-cream py-16 md:py-24">
        <Container>
          <p className="font-serif text-sm text-seal">02 · 관점</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-snug font-semibold md:text-4xl">
            AI가 답을 대신할수록, 사람이 물을 줄 알아야 합니다
          </h2>
          <ol className="mt-12 divide-y divide-line border-y border-line">
            {essays.map((essay) => (
              <li key={essay.no} className="grid gap-3 py-8 md:grid-cols-12 md:gap-6">
                <p className="font-serif text-sm text-seal tabular-nums md:col-span-2">{essay.no}</p>
                <div className="md:col-span-10">
                  <h3 className="font-serif text-2xl font-semibold">{essay.title}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{essay.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
            {principles.map((item) => (
              <div key={item.term} className="bg-cream px-4 py-5">
                <dt className="font-serif text-lg font-semibold">{item.term}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{item.line}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="work" className="scroll-mt-20 border-b border-line py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-serif text-sm text-seal">03 · 사업</p>
              <h2 className="mt-3 font-serif text-3xl leading-snug font-semibold md:text-4xl">
                현장으로 옮기는 다섯 가지
              </h2>
            </div>
            <Link to="/programs" search={{ aud: "all" }} className="text-sm font-medium text-seal hover:underline">
              사업 전체 보기
            </Link>
          </div>
          <ul className="mt-10 border-t border-line">
            {programs.map((program) => (
              <li key={program.id} className="border-b border-line">
                <Link
                  to="/programs"
                  hash={program.id}
                  search={{ aud: "all" }}
                  className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <span className="text-xs font-medium tracking-wide text-seal md:col-span-3">{program.kicker}</span>
                  <span className="font-serif text-2xl font-semibold md:col-span-4">{program.title}</span>
                  <span className="leading-relaxed text-muted md:col-span-5">{program.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="method" className="scroll-mt-20 border-b border-line bg-cream py-16 md:py-24">
        <Container>
          <p className="font-serif text-sm text-seal">04 · 방식</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug font-semibold md:text-4xl">
            답을 들고 들어가지 않습니다
          </h2>
          <ol className="mt-10 grid gap-px bg-line md:grid-cols-4">
            {steps.map((step) => (
              <li key={step.no} className="bg-cream p-5">
                <p className="font-serif text-3xl text-seal tabular-nums">{step.no}</p>
                <h3 className="mt-6 font-serif text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-line py-16 md:py-24">
        <Container>
          <p className="font-serif text-sm text-seal">자리</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug font-semibold md:text-4xl">누구에게 맞습니까</h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {places.map((place) => (
              <div key={place.term} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6">
                <dt className="font-medium md:col-span-3">{place.term}</dt>
                <dd className="text-muted md:col-span-9">{place.line}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-ink text-paper">
        <Container className="py-16 md:py-24">
          <p className="font-serif text-sm text-seal-soft">다음 자리</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-snug font-semibold md:text-5xl">
            다음 수업과 다음 회의를 질문에서 시작하십시오
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-cream">
            특강, 연수, 학기 설계, 원고 협업. 누구와 얼마나의 시간인지 들으면, 질문 구조로 제안합니다. 정가표
            대신 제안서를 드립니다.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/inquiry" search={{ topic: "other" }} className={btnPrimary}>
              문의 남기기
            </Link>
            <Link
              to="/programs"
              search={{ aud: "all" }}
              className="inline-flex h-12 items-center justify-center border border-cream px-5 text-sm font-medium text-paper transition duration-150 ease-out hover:bg-paper hover:text-ink active:scale-[0.96]"
            >
              사업 살펴보기
            </Link>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
