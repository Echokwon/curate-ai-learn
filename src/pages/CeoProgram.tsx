import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Award, ChevronDown, Loader2, Plus, X } from "lucide-react";
import { BranchLayout } from "@/components/layout/BranchLayout";
import { Turnstile } from "@/components/board/Turnstile";
import { inquiryApi } from "@/lib/inquiryApi";
import {
  advisors,
  benefits,
  curriculum,
  faculty,
  faqs,
  takeaways,
  type Faculty,
} from "@/data/ceoProgram";
import jaejinPhoto from "@/assets/optimized/instructor-kwon-jaejin.webp";
import minguPhoto from "@/assets/optimized/instructor-mingu.webp";
import "@/styles/kaec-ceo.css";

const photos: Record<string, string> = { jaejin: jaejinPhoto, mingu: minguPhoto };
const totalSessions = curriculum.reduce((n, part) => n + part.sessions.length, 0);
const practiceSessions = curriculum.flatMap((p) => p.sessions).filter((s) => s.tags?.includes("실습")).length;

function Person({ person, onOpen }: { person: Faculty; onOpen: (p: Faculty) => void }) {
  return (
    <button type="button" className={person.recruiting ? "kc-person is-recruiting" : "kc-person"} onClick={() => onOpen(person)}>
      <span className="kc-photo" aria-hidden="true">
        {photos[person.id] ? <img src={photos[person.id]} alt="" loading="lazy" /> : <span>{person.area.slice(0, 2)}</span>}
      </span>
      <strong>{person.name}</strong>
      <small>{person.recruiting ? person.area : person.title}</small>
    </button>
  );
}

function ApplyForm() {
  const { data: config } = useQuery({ queryKey: ["inquiry-config"], queryFn: inquiryApi.config, staleTime: 300_000 });
  const siteKey = config?.turnstileSiteKey ?? null;
  const [form, setForm] = useState({ name: "", phone: "", company: "", position: "", email: "", mode: "현장 수강", source: "", note: "", agree: false });
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const set = (key: keyof typeof form, value: string | boolean) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.agree) return setError("개인정보 수집·이용에 동의해 주세요.");
    if (siteKey && !token) return setError("'사람인지 확인'을 마친 뒤 제출해 주세요.");
    setBusy(true);
    setError("");
    // Saved as a secret post on the 교육 문의 게시판, so admins see it under /cms › 문의 게시판.
    const password = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
    const content = [
      "[AI CEO 최고위과정 1기 수강 신청]",
      `성함: ${form.name}`,
      `휴대전화: ${form.phone}`,
      `이메일: ${form.email}`,
      `회사: ${form.company}`,
      `직함: ${form.position}`,
      `수강 방식: ${form.mode}`,
      `알게 된 경로: ${form.source || "-"}`,
      `함께 신청하는 분·문의: ${form.note || "-"}`,
    ].join("\n");
    try {
      await inquiryApi.create({
        author_name: form.name,
        password,
        title: `[CEO 과정 신청] ${form.company} ${form.name}`.slice(0, 100),
        content,
        is_secret: true,
        turnstile_token: token,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "신청서를 보내지 못했습니다.");
      setReset((v) => v + 1);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="kc-form kc-done" role="status">
        <Award size={30} aria-hidden="true" />
        <h3>신청서가 접수되었습니다</h3>
        <p>담당자가 확인 후 남겨 주신 연락처로 등록 절차를 안내해 드립니다.</p>
      </div>
    );
  }

  return (
    <form className="kc-form" onSubmit={submit}>
      <div className="kc-grid2">
        <label>성함 *<input required maxLength={20} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
        <label>휴대전화 *<input required maxLength={20} inputMode="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label>
        <label>회사 *<input required maxLength={40} value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" /></label>
        <label>직함 *<input required maxLength={30} value={form.position} onChange={(e) => set("position", e.target.value)} autoComplete="organization-title" /></label>
      </div>
      <label>이메일 *<input required type="email" maxLength={80} value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
      <fieldset className="kc-radio">
        <legend>수강 방식</legend>
        {["현장 수강", "자료·녹화 보충 희망"].map((m) => (
          <label key={m}><input type="radio" name="mode" checked={form.mode === m} onChange={() => set("mode", m)} />{m}</label>
        ))}
      </fieldset>
      <label>이 과정을 어디서 알게 되셨나요?
        <select value={form.source} onChange={(e) => set("source", e.target.value)}>
          <option value="">선택해 주세요</option>
          {["한국AI에듀센터 홈페이지", "지인·회사 추천", "강의·세미나", "네이버 검색", "구글 검색", "SNS", "AI 비서 (ChatGPT·Claude 등)", "기타"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>함께 신청하는 분 · 문의 사항 (선택)<textarea rows={3} maxLength={600} value={form.note} onChange={(e) => set("note", e.target.value)} /></label>
      <label className="kc-agree">
        <input type="checkbox" checked={form.agree} onChange={(e) => set("agree", e.target.checked)} />
        <span>[필수] 개인정보 수집·이용에 동의합니다. 수집 항목: 성함·연락처·이메일·회사·직함 / 목적: 수강 상담 및 등록 안내 / 보유 기간: 상담 종료 후 1년</span>
      </label>
      <Turnstile siteKey={siteKey} onToken={setToken} resetSignal={reset} />
      {error && <p className="kc-error" role="alert">{error}</p>}
      <button type="submit" className="kc-btn kc-btn-gold" disabled={busy}>
        {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}신청서 제출하기
      </button>
      <p className="kc-small">전화 <a href="tel:01034902721">010-3490-2721</a> · 이메일 <a href="mailto:jjk2469@naver.com">jjk2469@naver.com</a>으로도 신청할 수 있습니다.</p>
    </form>
  );
}

const CeoProgram = () => {
  const [person, setPerson] = useState<Faculty | null>(null);
  const [open, setOpen] = useState<number | null>(1);

  return (
    <BranchLayout branchName="">
      <Helmet>
        <title>AI CEO 최고위과정 | 한국AI에듀센터</title>
        <meta name="description" content="AI를 지휘하는 경영자를 위한 12주 과정. AI 판도 읽기부터 결재의 기준, 직접 만드는 앱과 AI 에이전트까지 — 한국AI에듀센터 AI CEO 최고위과정." />
      </Helmet>
      <div className="kc-page">
        <section className="kc-slogan" aria-label="핵심 메시지">
          <p>AI에 맡겨 두는 경영자와</p>
          <p><em>AI를 이끄는 경영자</em>의 차이는 1년 안에 드러납니다.</p>
        </section>

        <section className="kc-hero">
          <div className="kc-wrap">
            <span className="kc-badge">1기 모집 예정 · 개강일 추후 안내</span>
            <p className="kc-kicker">2027 <b>CEO</b> AX 리더십</p>
            <h1>KAEC <b>AI</b> CEO 최고위과정</h1>
            <ul className="kc-stats">
              <li><b>12주</b><span>주 1회 저녁 2시간</span></li>
              <li><b>{advisors.length + faculty.length}인</b><span>지도교수 · 분야별 강사</span></li>
              <li><b>{practiceSessions}회</b><span>직접 만드는 실습</span></li>
            </ul>
            <div className="kc-actions">
              <a href="#apply" className="kc-btn kc-btn-gold">1기 수강 신청 <ArrowRight size={16} aria-hidden="true" /></a>
              <a href="#curriculum" className="kc-btn kc-btn-line">커리큘럼 보기</a>
            </div>
          </div>
        </section>

        <section className="kc-section kc-dark" aria-labelledby="kc-adv">
          <div className="kc-wrap">
            <p className="kc-en">ADVISORS</p>
            <h2 id="kc-adv">지도교수</h2>
            <div className="kc-advisors">
              {advisors.map((a) => (
                <article key={a.id} className="kc-advisor">
                  <img src={photos[a.id]} alt={`${a.name} ${a.area}`} loading="lazy" />
                  <div>
                    <small>{a.area}</small>
                    <h3>{a.name}</h3>
                    <p className="kc-gold">{a.title}</p>
                    <ul>{a.career.map((c) => <li key={c}>{c}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="kc-section" aria-labelledby="kc-fac">
          <div className="kc-wrap">
            <p className="kc-en">FACULTY</p>
            <h2 id="kc-fac">강사진</h2>
            <p className="kc-lead">분야별 강사를 섭외하고 있습니다. 카드를 누르면 강의 분야를 볼 수 있습니다.</p>
            <div className="kc-people">
              {faculty.map((f) => <Person key={f.id} person={f} onOpen={setPerson} />)}
            </div>
          </div>
        </section>

        <section className="kc-section kc-dark" id="curriculum" aria-labelledby="kc-cur">
          <div className="kc-wrap">
            <p className="kc-en">CURRICULUM</p>
            <h2 id="kc-cur">커리큘럼</h2>
            <p className="kc-lead">주 1회 저녁 2시간 · 총 {totalSessions}회 · 회차를 누르면 세부 내용이 열립니다.</p>
            {curriculum.map((part) => (
              <div key={part.label} className="kc-part">
                <div className="kc-part-head">
                  <span className="kc-part-no">{part.label}</span>
                  <div>
                    <h3>{part.title}</h3>
                    <p>{part.desc}</p>
                  </div>
                  <span className="kc-en kc-part-en">{part.en}</span>
                </div>
                <ol className="kc-sessions">
                  {part.sessions.map((s) => (
                    <li key={s.no}>
                      <button type="button" aria-expanded={open === s.no} onClick={() => setOpen(open === s.no ? null : s.no)}>
                        <span className="kc-no">{String(s.no).padStart(2, "0")}회</span>
                        <span className="kc-stitle">
                          {s.title}
                          <small>{s.who}</small>
                        </span>
                        <span className="kc-tags">
                          <i>{s.hours}</i>
                          {s.tags?.map((t) => <i key={t} className="is-tag">{t}</i>)}
                        </span>
                        <ChevronDown size={18} aria-hidden="true" />
                      </button>
                      {open === s.no && <p className="kc-detail">{s.detail}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            <p className="kc-small">* 사정에 따라 강사와 강의 일정이 바뀔 수 있습니다.</p>
          </div>
        </section>

        <section className="kc-section" aria-labelledby="kc-take">
          <div className="kc-wrap">
            <p className="kc-en">WHAT YOU TAKE HOME</p>
            <h2 id="kc-take">12주 뒤, 경영자의 손에<br />남는 네 가지</h2>
            <p className="kc-lead">듣고 끝나는 강의가 아니라, 회사로 가져가는 결과물을 만듭니다.</p>
            <div className="kc-cards4">
              {takeaways.map((t, i) => (
                <article key={t.title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="kc-section kc-dark" aria-labelledby="kc-cert">
          <div className="kc-wrap kc-cert">
            <div>
              <p className="kc-en">CERTIFICATE</p>
              <h2 id="kc-cert">AI CEO 리더십 수료증</h2>
              <p className="kc-lead">전 과정을 마치면 한국AI에듀센터 「AI CEO 최고위과정」 수료증이 발급됩니다. AI 시대 경영 리더로서의 학습 이력을 증명합니다.</p>
            </div>
            <figure className="kc-certificate" aria-label="수료증 예시">
              <span className="kc-cf-corner is-tr" aria-hidden="true" />
              <span className="kc-cf-corner is-bl" aria-hidden="true" />
              <span className="kc-cf-ribbon" aria-hidden="true">
                <span className="kc-cf-medal">
                  <b>AI CEO</b>
                  <small>LEADERSHIP</small>
                </span>
              </span>
              <div className="kc-cf-paper">
                <p className="kc-cf-no">제 2027-0001호</p>
                <p className="kc-cf-org">한국AI에듀센터 인증 과정</p>
                <h3 className="kc-cf-title">
                  <span>AI CEO</span> 리더십 수료증
                </h3>
                <p className="kc-cf-en">CERTIFICATE OF COMPLETION</p>
                <p className="kc-cf-name">
                  홍 길 동 <small>님</small>
                </p>
                <p className="kc-cf-body">
                  위 사람은 한국AI에듀센터가 주관한
                  <br />
                  <b>『AI CEO 최고위과정』</b>
                  <br />전 과정을 성실히 수료하였기에 이 수료증을 수여합니다.
                </p>
                <p className="kc-cf-date">2027년 5월 12일</p>
                <div className="kc-cf-sign">
                  <div>
                    <strong>한국AI에듀센터</strong>
                    <span>
                      대표 <b>권 재 진</b>
                    </span>
                  </div>
                  <span className="kc-cf-seal">한국AI<br />에듀센터<br />대표인</span>
                </div>
              </div>
              <figcaption>※ 수료증 예시 이미지입니다. 성함·번호·날짜는 수료 시 기재됩니다.</figcaption>
            </figure>
          </div>
        </section>

        <section className="kc-section" aria-labelledby="kc-ben">
          <div className="kc-wrap">
            <p className="kc-en">BENEFITS</p>
            <h2 id="kc-ben">수료 특전</h2>
            <div className="kc-cards4">
              {benefits.map((b) => (
                <article key={b.title}>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="kc-section kc-dark" aria-labelledby="kc-info">
          <div className="kc-wrap">
            <p className="kc-en">INFORMATION</p>
            <h2 id="kc-info">교육 안내</h2>
            <dl className="kc-info">
              <div><dt>교육 일정</dt><dd>12주 · 주 1회 저녁 2시간 (총 {totalSessions}회)<br />1기 개강일은 추후 안내</dd></div>
              <div><dt>교육 장소</dt><dd>울산 (세부 장소는 신청자께 안내)</dd></div>
              <div><dt>교육 대상</dt><dd>오너 경영자 · CEO<br />핵심 임원</dd></div>
              <div><dt>수강료</dt><dd>상담 시 안내</dd></div>
              <div><dt>과정 소개</dt><dd><Link to="/course/ai-ceo">AI CEO 최고위과정 상세 보기 →</Link></dd></div>
              <div><dt>문의</dt><dd><a href="tel:01034902721">010-3490-2721</a><br /><a href="mailto:jjk2469@naver.com">jjk2469@naver.com</a><br />한국AI에듀센터</dd></div>
            </dl>
          </div>
        </section>

        <section className="kc-section" aria-labelledby="kc-faq">
          <div className="kc-wrap kc-faq">
            <div>
              <p className="kc-en">FAQ</p>
              <h2 id="kc-faq">신청 전에<br />많이 묻는 질문</h2>
              <p className="kc-lead">더 궁금한 점은 <a href="tel:01034902721">010-3490-2721</a>로 연락 주세요.</p>
            </div>
            <div>
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}<Plus size={18} aria-hidden="true" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="kc-section kc-dark" id="apply" aria-labelledby="kc-apply">
          <div className="kc-wrap kc-apply">
            <div>
              <p className="kc-en">APPLY · 1기</p>
              <h2 id="kc-apply">수강 신청</h2>
              <p className="kc-lead">신청서를 남겨 주시면 담당자가 확인 후 연락드려 등록 절차를 안내합니다.</p>
              <div className="kc-price"><small>수강료 · 1인</small><strong>상담 시 안내</strong></div>
            </div>
            <ApplyForm />
          </div>
        </section>
      </div>

      {person && (
        <div className="kc-modal" role="dialog" aria-modal="true" aria-label={`${person.area} 강사 정보`} onClick={() => setPerson(null)}>
          <div className="kc-modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="kc-close" onClick={() => setPerson(null)} aria-label="닫기" autoFocus><X size={20} /></button>
            <small className="kc-gold">{person.area}</small>
            <h3>{person.name}</h3>
            <ul>{person.career.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      )}
    </BranchLayout>
  );
};

export default CeoProgram;
