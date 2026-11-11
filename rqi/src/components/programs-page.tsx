import { useState } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import { Container, SiteShell } from "@/components/site-shell";
import { btnPrimary } from "@/lib/classes";
import { audienceFilters, programs, type AudienceId } from "@/lib/content";

export function ProgramsPage({ aud }: { aud: AudienceId }) {
  const navigate = useNavigate();
  const [openId, setOpenId] = useState<string | null>(null);
  const visible =
    aud === "all" ? programs : programs.filter((program) => program.audiences.includes(aud));

  return (
    <SiteShell>
      <section className="border-b border-line">
        <Container className="py-12 md:py-16">
          <p className="font-serif text-sm text-seal">사업</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-snug font-semibold md:text-5xl">
            강의가 되기 전에, 질문의 구조가 있습니다
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            일회 특강부터 학기 설계, 공공 공론, 조직 워크숍, 원고 협업까지. 규모를 듣고 제안서로 범위를
            정합니다.
          </p>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
              {audienceFilters.map((filter) => {
                const selected = filter.id === aud;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={selected}
                    className={`h-11 shrink-0 px-4 text-sm font-medium transition-colors duration-150 ${
                      selected ? "bg-ink text-paper" : "border border-line bg-card text-ink hover:border-ink"
                    }`}
                    onClick={() => {
                      void navigate({ to: "/programs", search: { aud: filter.id } });
                    }}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-muted tabular-nums">{visible.length}개의 사업</p>
          </div>
        </Container>
      </section>

      <section className="py-10 md:py-14">
        <Container>
          {visible.length === 0 ? (
            <p className="border border-line bg-card px-5 py-8 text-muted">
              이 구분에는 별도로 둔 사업이 없습니다. 전체에서 보시거나, 문의로 범위를 함께 정할 수 있습니다.
            </p>
          ) : (
            <ul className="border-t border-line">
              {visible.map((program) => {
                const open = openId === program.id;
                return (
                  <li key={program.id} id={program.id} className="scroll-mt-24 border-b border-line">
                    <article className="py-8">
                      <p className="text-xs font-medium tracking-wide text-seal">{program.kicker}</p>
                      <h2 className="mt-2 font-serif text-3xl font-semibold">{program.title}</h2>
                      <p className="mt-3 max-w-2xl text-lg leading-relaxed">{program.summary}</p>
                      <p className="mt-4 max-w-2xl leading-relaxed text-muted">{program.detail}</p>
                      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <button
                          type="button"
                          className="inline-flex h-11 items-center justify-center border border-ink px-4 text-sm font-medium"
                          aria-expanded={open}
                          aria-controls={`detail-${program.id}`}
                          onClick={() => setOpenId(open ? null : program.id)}
                        >
                          {open ? "구성 닫기" : "구성 보기"}
                        </button>
                        <Link to="/inquiry" search={{ topic: program.id }} className={btnPrimary}>
                          이 사업으로 문의
                        </Link>
                      </div>
                      {open ? (
                        <div id={`detail-${program.id}`} className="mt-6 grid gap-6 border border-line bg-card p-5 md:grid-cols-3">
                          <div>
                            <h3 className="text-sm font-medium">진행</h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted">{program.format}</p>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium">포함하는 것</h3>
                            <ul className="mt-2 space-y-1 text-sm text-muted">
                              {program.includes.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium">맞는 자리</h3>
                            <ul className="mt-2 space-y-1 text-sm text-muted">
                              {program.fits.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ) : null}
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </Container>
      </section>
    </SiteShell>
  );
}
