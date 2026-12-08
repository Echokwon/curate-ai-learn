/**
 * KAEC CEO AI 최고위과정 — page data.
 * Structure follows the reference course page; all wording is KAEC's own.
 * Faculty marked `recruiting` are placeholders until real instructors are confirmed.
 */

export interface Faculty {
  id: string;
  name: string;
  title: string;
  area: string;
  recruiting?: boolean;
  career: string[];
}

export const advisors: Faculty[] = [
  {
    id: "jaejin",
    name: "권재진",
    title: "한국AI에듀센터 대표 · 과정 총괄",
    area: "지도교수",
    career: [
      "(현) 한국AI에듀센터 대표 · 바른질문연구소 대표",
      "(전) 삼성SDS 책임컨설턴트",
      "(전) 한국생산성본부 선임연구원",
      "기업·공공기관 교육 및 AI 활용 컨설팅 다수",
    ],
  },
  {
    id: "mingu",
    name: "권민구",
    title: "한국AI에듀센터 전임 연구원",
    area: "실습 총괄 코치",
    career: ["AI 실습 과정 설계 및 운영", "바이브코딩·AI 에이전트 실습 지원"],
  },
];

const recruiting = (id: string, area: string, focus: string): Faculty => ({
  id,
  name: "섭외 중",
  title: area,
  area,
  recruiting: true,
  career: [focus, "확정되면 강사 이름과 경력을 이곳에 안내합니다."],
});

export const faculty: Faculty[] = [
  recruiting("f1", "AI 리더십 특강", "AI 시대 판단력과 결단을 주제로 한 개강 특강"),
  recruiting("f2", "AI 도입 전략", "기업 AI 프로젝트의 성공·실패 요인과 도입 전략"),
  recruiting("f3", "산업 AI · 피지컬 AI", "제조·산업 현장의 AI 적용과 경영 판단"),
  recruiting("f4", "그룹 AI 전환", "대기업·그룹의 AI 전환과 조직 전략 사례"),
  recruiting("f5", "AI 에이전트 사업화", "AI 에이전트 시장과 사업 모델"),
  recruiting("f6", "AI 재무 · 투자", "AX 도입 사례와 투자 효과 분석"),
  recruiting("f7", "AI 법 · 거버넌스", "AI 기본법, 이사회 책임과 컴플라이언스"),
  recruiting("f8", "바이브코딩 실습", "말로 만드는 업무 앱 실습"),
  recruiting("f9", "AI 에이전트 실습", "CEO 업무용 AI 에이전트 만들기"),
];

export interface Session {
  no: number;
  title: string;
  who: string;
  hours: string;
  tags?: string[];
  detail: string;
}
export interface Part {
  label: string;
  en: string;
  title: string;
  desc: string;
  sessions: Session[];
}

export const curriculum: Part[] = [
  {
    label: "1부",
    en: "SEEING AI",
    title: "AI 판도를 읽는 눈",
    desc: "글로벌 빅테크와 산업 현장, 국산 모델의 흐름을 살피고 AI 투자를 판단할 기준을 세웁니다.",
    sessions: [
      { no: 1, title: "AI 시대, 경영자의 판단력과 결단", who: "AI 리더십 특강 (섭외 중)", hours: "1시간", tags: ["오리엔테이션", "개강 특강"], detail: "과정 소개와 원우 인사, AI 시대에 경영자가 직접 내려야 할 판단이 무엇인지 함께 짚습니다." },
      { no: 2, title: "AI 프로젝트는 왜 실패하는가 — 성공하는 도입 전략", who: "AI 도입 전략 (섭외 중)", hours: "2시간", detail: "도입이 멈추는 대표적인 이유와, 첫 과제를 고르고 성과를 재는 방법을 사례로 살펴봅니다." },
      { no: 3, title: "산업 현장을 바꾸는 AI와 피지컬 AI", who: "산업 AI · 피지컬 AI (섭외 중)", hours: "2시간", detail: "생성형 모델부터 로봇·제조 AI까지, 현장에서 일어나는 변화와 경영자가 내릴 결정을 다룹니다." },
      { no: 4, title: "AI 시대, CEO가 챙겨야 할 경영 어젠다", who: "권재진 · 한국AI에듀센터 대표", hours: "2시간", detail: "조직·인재·데이터·투자 관점에서 올해 CEO가 직접 챙길 AI 어젠다를 정리합니다." },
    ],
  },
  {
    label: "2부",
    en: "DECIDING",
    title: "회사를 바꾸는 결정",
    desc: "AX 도입 사례와 AI 재무, 조직 전략, AI 기본법과 이사회 책임까지 결재의 근거를 갖춥니다.",
    sessions: [
      { no: 5, title: "그룹 AI 전환 사례로 보는 조직 전략", who: "그룹 AI 전환 (섭외 중)", hours: "2시간", detail: "AI 전담 조직, 사내 확산, 인재 재배치 등 대규모 전환의 실제 과정을 살펴봅니다." },
      { no: 6, title: "AI 에이전트 시장과 사업화 기회", who: "AI 에이전트 사업화 (섭외 중)", hours: "2시간", detail: "에이전트가 바꾸는 업무와 시장, 우리 회사 사업에 붙일 수 있는 기회를 찾습니다." },
      { no: 7, title: "AX 도입 사례와 CEO의 AI 재무", who: "AI 재무 · 투자 (섭외 중)", hours: "2시간", detail: "AI 투자 비용과 효과를 어떻게 계산하고 보고받을지, 재무 관점의 판단 기준을 세웁니다." },
      { no: 8, title: "AI 기본법 시대의 거버넌스와 이사회 책임", who: "AI 법 · 거버넌스 (섭외 중)", hours: "2시간", detail: "AI 기본법과 규제 흐름, 이사회와 경영진의 책임, 사내 AI 사용 원칙을 정리합니다." },
    ],
  },
  {
    label: "3부",
    en: "WORKING WITH AI",
    title: "AI로 직접 일하는 CEO",
    desc: "말로 앱을 만들고, 보고서를 검토하는 나만의 AI 에이전트를 직접 만듭니다.",
    sessions: [
      { no: 9, title: "바이브코딩 ① 말로 만드는 첫 업무 앱", who: "바이브코딩 실습 (섭외 중)", hours: "2시간", tags: ["실습"], detail: "코딩 없이 AI에게 한국어로 설명해 우리 회사 업무 앱의 첫 화면을 만듭니다." },
      { no: 10, title: "바이브코딩 ② 앱 완성하고 공유하기", who: "바이브코딩 실습 (섭외 중)", hours: "2시간", tags: ["실습"], detail: "앱을 다듬어 나만의 주소로 공개하고, 비밀번호·키 관리 등 보안 점검을 함께 합니다." },
      { no: 11, title: "보고서 검토부터 이사회 브리핑까지, CEO의 AI 에이전트", who: "AI 에이전트 실습 (섭외 중)", hours: "2시간", tags: ["실습"], detail: "품의·보고서를 검토하고 의사결정과 브리핑을 돕는 나만의 AI 에이전트를 만들어 저장합니다." },
      { no: 12, title: "우리 회사 AX 로드맵 발표와 수료", who: "권재진 · 한국AI에듀센터 대표", hours: "2시간", tags: ["수료식"], detail: "12주 동안 만든 결과물을 바탕으로 우리 회사 AX 로드맵을 발표하고 수료합니다." },
    ],
  },
];

export const takeaways = [
  { title: "AI 경영 원칙", desc: "무엇을 AI에 맡기고 무엇을 사람이 지킬지, 유행에 흔들리지 않는 나만의 판단 기준을 세웁니다." },
  { title: "직접 만든 업무 앱", desc: "바이브코딩으로 만든 우리 회사 앱을 나만의 주소와 QR 코드로 바로 보여 줄 수 있습니다." },
  { title: "나만의 AI 에이전트", desc: "보고서 검토·의사결정·브리핑을 돕는 AI 에이전트를 내 계정에 저장해 갑니다." },
  { title: "우리 회사 AX 로드맵", desc: "우리 회사에 맞춘 AX 과제와 실행 순서를 담은 로드맵을 완성합니다." },
];

export const benefits = [
  { title: "한국AI에듀센터 수료증", desc: "전 과정을 마치면 「KAEC AI CEO 최고위과정」 수료증을 드립니다." },
  { title: "수료 후 AX 코칭", desc: "수료 후 우리 회사 AX 과제에 대한 1:1 코칭을 1회 지원합니다." },
  { title: "수료생 원우회", desc: "분기마다 모여 서로의 AX 사례와 시행착오를 나눕니다." },
  { title: "교육 자료 제공", desc: "강의 자료와 실습 템플릿, 프롬프트 모음을 수료 후에도 활용할 수 있습니다." },
];

export const faqs: [string, string][] = [
  ["코딩을 전혀 몰라도 실습을 따라갈 수 있나요?", "네. 바이브코딩은 AI에게 한국어로 설명해 만드는 방식이라 코딩 지식이 필요 없습니다. 실습 시간에는 코치가 옆에서 함께하고, 노트북과 AI 계정 준비도 미리 도와 드립니다."],
  ["현장에 참석하기 어려운 회차가 있습니다.", "참석이 어려운 회차는 강의 자료와 녹화 영상으로 보충할 수 있도록 안내해 드립니다. 자세한 방식은 상담 시 알려 드립니다."],
  ["실습에 회사 자료를 써도 되나요?", "실습은 회사 기밀이나 개인정보 대신 가상 데이터로 진행합니다. 사내에 적용하기 전 확인할 보안 점검 항목도 함께 다룹니다."],
  ["우리 회사 임원 여러 명이 함께 들을 수 있나요?", "가능합니다. 신청서의 '함께 신청하는 분' 칸에 적어 주시면 함께 안내해 드립니다. 기업 단독 과정도 상담할 수 있습니다."],
  ["수강료와 개강 일정은 어떻게 되나요?", "1기 일정과 수강료는 확정되는 대로 이 페이지와 상담을 통해 안내해 드립니다. 신청서를 남겨 주시면 가장 먼저 연락드립니다."],
  ["등록 후 취소하면 환불되나요?", "개강 전에는 전액 환불합니다. 개강 후에는 남은 회차 비율만큼 돌려드립니다."],
];
