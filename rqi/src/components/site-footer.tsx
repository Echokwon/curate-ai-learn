import { Link } from "@/lib/navigation";
import { institute } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="rqi-footer-name font-serif text-xl font-semibold">
            <span className="mr-2 text-seal">{institute.mark}</span>
            {institute.name}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            비판적 사고와 시민교육을 연구하고, 학교·공공·조직의 질문 자리를 설계합니다.
          </p>
          <div className="rqi-footer-related">
            <span>관련 사이트</span>
            <a href="/">한국AI에듀센터 <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm md:col-span-6 md:justify-items-end" aria-label="바닥">
          <Link to="/" hash="about" className="flex min-h-11 items-center hover:text-seal md:min-h-0">
            소개
          </Link>
          <Link to="/" hash="stance" className="flex min-h-11 items-center hover:text-seal md:min-h-0">
            관점
          </Link>
          <Link to="/programs" search={{ aud: "all" }} className="flex min-h-11 items-center hover:text-seal md:min-h-0">
            사업
          </Link>
          <Link to="/inquiry" search={{ topic: "other" }} className="flex min-h-11 items-center hover:text-seal md:min-h-0">
            문의
          </Link>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-5 py-4 text-xs leading-relaxed text-muted">
          온라인 문의는 접수 완료 화면에서 접수번호를 확인해 주세요. 임시저장한 초안은 연구소로 전송되지 않습니다.
        </p>
      </div>
    </footer>
  );
}
