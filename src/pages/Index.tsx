import { BranchLayout } from "@/components/layout/BranchLayout";

const TermsOfService = () => {
  return (
    <BranchLayout branchName="">
      <main className="bg-background">
        <section className="border-b border-border bg-secondary/30 py-14 md:py-20">
          <div className="container-kaec max-w-4xl">
            <p className="mb-3 text-sm font-semibold text-primary">Terms of Service</p>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">이용약관</h1>
            <p className="mt-4 text-sm text-muted-foreground">시행일: 2026년 8월 4일</p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-kaec max-w-4xl space-y-10 text-sm leading-7 text-muted-foreground">
            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제1조 목적</h2>
              <p>
                이 약관은 한국AI에듀센터(이하 “센터”)가 운영하는 웹사이트와 이를 통해 제공하는 교육, 상담, 콘텐츠 및
                관련 서비스(이하 “서비스”)의 이용 조건과 센터 및 이용자의 권리·의무를 정하는 것을 목적으로 합니다.
              </p>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제2조 용어의 정의</h2>
              <ol className="list-decimal space-y-2 pl-5">
                <li>“이용자”란 이 약관에 따라 센터의 서비스를 이용하는 회원과 비회원을 말합니다.</li>
                <li>“회원”이란 계정을 등록하고 센터가 제공하는 회원 서비스를 이용하는 자를 말합니다.</li>
                <li>“교육과정”이란 센터가 온·오프라인으로 제공하는 강의, 실습, 컨설팅 및 부가 콘텐츠를 말합니다.</li>
                <li>“게시물”이란 이용자가 서비스에 게시하거나 제출한 글, 이미지, 후기, 문의 등의 정보를 말합니다.</li>
              </ol>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제3조 약관의 게시와 변경</h2>
              <ol className="list-decimal space-y-2 pl-5">
                <li>센터는 이용자가 쉽게 확인할 수 있도록 이 약관을 웹사이트에 게시합니다.</li>
                <li>
                  센터는 관계 법령을 위반하지 않는 범위에서 약관을 변경할 수 있으며, 중요한 변경은 적용일과 변경 사유를
                  적용일 7일 전부터 알립니다. 이용자에게 불리한 중대한 변경은 원칙적으로 30일 전에 알립니다.
                </li>
                <li>변경 약관에 동의하지 않는 이용자는 서비스 이용을 중단하거나 회원 탈퇴를 요청할 수 있습니다.</li>
              </ol>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제4조 서비스의 제공</h2>
              <p>
                센터는 교육과정 안내 및 신청, 교육 상담, AI 관련 콘텐츠, 회원 기능과 그 밖에 센터가 정하는 서비스를
                제공합니다. 서비스의 내용·일정·강사·장소는 운영상 필요한 경우 변경될 수 있으며, 중요한 변경은 신청자에게
                별도로 안내합니다.
              </p>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제5조 회원가입과 계정 관리</h2>
              <ol className="list-decimal space-y-2 pl-5">
                <li>이용자는 정확하고 최신의 정보를 제공해야 하며, 타인의 정보를 사용해서는 안 됩니다.</li>
                <li>
                  회원은 계정과 비밀번호를 안전하게 관리할 책임이 있습니다. 도용 또는 무단 사용을 발견하면 즉시 센터에
                  알려야 합니다.
                </li>
                <li>
                  센터는 허위 정보 제공, 타인 명의 사용, 서비스 방해 등 합리적인 사유가 있는 경우 가입을 거절하거나
                  이용을 제한할 수 있습니다.
                </li>
              </ol>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제6조 교육 신청과 계약 성립</h2>
              <ol className="list-decimal space-y-2 pl-5">
                <li>이용자는 각 교육과정에 안내된 방법으로 수강 또는 상담을 신청합니다.</li>
                <li>유료 교육의 이용계약은 센터가 신청을 확인하고 결제 또는 등록 완료를 통지한 때 성립합니다.</li>
                <li>
                  신청 내용에 오류가 있거나 정원이 마감된 경우, 또는 정상적인 교육 제공이 어려운 경우 센터는 신청을
                  취소하거나 변경을 요청할 수 있습니다.
                </li>
              </ol>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제7조 결제, 취소 및 환불</h2>
              <ol className="list-decimal space-y-2 pl-5">
                <li>교육비와 결제 방법은 각 교육과정의 안내 페이지 또는 별도 안내에 따릅니다.</li>
                <li>
                  청약철회, 수강 취소 및 환불은 「전자상거래 등에서의 소비자보호에 관한 법률」 등 관계 법령과
                  소비자분쟁해결기준에 따릅니다.
                </li>
                <li>
                  교육이 시작된 뒤에는 이미 제공된 수업·콘텐츠의 가치와 이용 기간 등을 반영하여 환불금이 산정될 수
                  있습니다.
                </li>
                <li>
                  센터의 사정으로 교육과정이 취소되는 경우 미제공 부분에 해당하는 교육비를 환불하거나 이용자와 협의하여
                  대체 일정을 제공합니다.
                </li>
                <li>
                  개별 과정의 취소·환불 안내가 이 약관보다 이용자에게 불리하거나 관계 법령과 충돌하는 경우 관계 법령이
                  우선합니다.
                </li>
              </ol>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제8조 이용자의 준수사항</h2>
              <p className="mb-2">이용자는 다음 행위를 해서는 안 됩니다.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>허위 정보 입력, 타인의 계정 또는 개인정보 도용</li>
                <li>서비스의 정상 운영을 방해하거나 시스템에 무단 접근하는 행위</li>
                <li>교육자료를 허가 없이 복제·배포·판매하거나 제3자에게 공유하는 행위</li>
                <li>타인의 권리, 명예 또는 개인정보를 침해하는 행위</li>
                <li>관계 법령 또는 공공질서에 위반되는 행위</li>
              </ul>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제9조 지식재산권</h2>
              <p>
                센터가 제공하는 강의, 교재, 영상, 디자인, 상표 및 기타 콘텐츠의 권리는 센터 또는 정당한 권리자에게
                있습니다. 이용자는 개인적인 학습 목적 범위에서만 이를 이용할 수 있으며, 사전 허락 없이 영리적으로
                이용하거나 복제·배포·전송해서는 안 됩니다. 이용자가 작성한 게시물의 권리는 원칙적으로 해당 이용자에게
                있습니다.
              </p>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제10조 서비스의 변경 및 중단</h2>
              <p>
                센터는 시스템 점검, 장애, 천재지변, 외부 서비스의 중단 또는 그 밖의 불가피한 사유가 있는 경우 서비스의
                전부 또는 일부를 일시 중단할 수 있습니다. 센터는 가능한 경우 사전에 알리고, 긴급한 경우에는 사후에
                알립니다. 센터의 고의 또는 과실로 이용자에게 손해가 발생한 경우 관계 법령에 따라 책임을 부담합니다.
              </p>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제11조 개인정보 보호</h2>
              <p>
                센터는 서비스 제공에 필요한 범위에서 개인정보를 처리하며, 구체적인 처리 목적과 보유기간 등은 별도의
                개인정보처리방침에 따릅니다.
              </p>
              <a href="/privacy" className="mt-3 inline-block font-semibold text-primary hover:underline">
                개인정보처리방침 보기 →
              </a>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">제12조 분쟁 해결 및 준거법</h2>
              <ol className="list-decimal space-y-2 pl-5">
                <li>센터와 이용자는 서비스 이용과 관련한 분쟁을 원만하게 해결하기 위해 성실히 협의합니다.</li>
                <li>
                  이 약관은 대한민국 법령을 준거법으로 하며, 소송이 필요한 경우 관할 법원은 민사소송법 등 관계 법령에
                  따릅니다.
                </li>
              </ol>
            </article>

            <article className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-3 text-xl font-bold text-foreground">문의처</h2>
              <p>한국AI에듀센터</p>
              <p>전화: 010-3490-2721</p>
              <p>이메일: jjk2469@naver.com</p>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold text-foreground">부칙</h2>
              <p>이 약관은 2026년 8월 4일부터 시행합니다.</p>
            </article>
          </div>
        </section>
      </main>
    </BranchLayout>
  );
};

export default TermsOfService;
