export const institute = {
  name: "바른질문연구소",
  en: "Institute for Right Questions",
  mark: "問",
  description:
    "바른질문연구소는 비판적 사고와 시민교육을 연구하고, 학교·공공·조직이 AI 시대에도 스스로 판단하도록 질문의 자리를 설계합니다.",
};

export const audienceFilters = [
  { id: "all", label: "전체" },
  { id: "school", label: "학교·대학" },
  { id: "public", label: "공공·시민" },
  { id: "org", label: "조직" },
  { id: "content", label: "콘텐츠" },
] as const;

export type AudienceId = (typeof audienceFilters)[number]["id"];

export const topics = [
  { id: "civic", label: "시민·민주 교육" },
  { id: "ai", label: "AI 시대의 판단력" },
  { id: "public", label: "지역·공공 질문 설계" },
  { id: "org", label: "조직의 질문 습관" },
  { id: "content", label: "강의·콘텐츠 설계" },
  { id: "other", label: "아직 정하지 못함" },
] as const;

export type TopicId = (typeof topics)[number]["id"];

export type Program = {
  id: Exclude<TopicId, "other">;
  title: string;
  kicker: string;
  audiences: Exclude<AudienceId, "all">[];
  summary: string;
  detail: string;
  fits: string[];
  includes: string[];
  format: string;
};

export const programs: Program[] = [
  {
    id: "civic",
    title: "시민·민주 교육",
    kicker: "학교 · 공공",
    audiences: ["school", "public"],
    summary: "갈등이 교실과 지역에 들어올 때, 편을 나누기 전에 질문을 세웁니다.",
    detail:
      "사회 갈등, 디지털 여론, 기후와 불평등처럼 정답이 하나로 닫히지 않는 주제를 공적으로 묻는 수업과 워크숍입니다. 의견을 소비하는 데서 멈추지 않고, 근거와 반례와 함께 살 책임을 따져 보게 합니다.",
    fits: ["사회 교과와 창의적 체험활동", "대학 교양·비교과", "교육청 민주시민 연수", "시민단체 토론"],
    includes: ["토론 수업 설계", "쟁점 질문지", "진행 대본", "교원 연수"],
    format: "90분 특강, 3–6시간 연수, 학기 단위 설계",
  },
  {
    id: "ai",
    title: "AI 시대의 판단력",
    kicker: "학교 · 조직",
    audiences: ["school", "org"],
    summary: "AI가 답을 내놓은 뒤, 사람이 무엇을 다시 묻는지 연습합니다.",
    detail:
      "생성형 AI를 금지하거나 그대로 베끼게 두지 않습니다. 프롬프트 기술보다 앞서는 것은 출처, 생략, 이해관계, 그리고 이 문장을 내 판단으로 받아도 되는가입니다. 생각을 외주하지 않는 습관을 수업과 직무 교육에 넣습니다.",
    fits: ["AI 리터러시 수업", "대학 글쓰기·교양", "교직원 연수", "실무 워크숍"],
    includes: ["검증 질문 세트", "사례 토론", "과제 설계 원칙", "사용의 윤리 기준"],
    format: "2시간 워크숍, 하루 연수, 교과 연계 설계",
  },
  {
    id: "public",
    title: "지역·공공 질문 설계",
    kicker: "공공 · 시민",
    audiences: ["public"],
    summary: "설명회를 공론으로 바꾸려면, 먼저 질문의 순서가 필요합니다.",
    detail:
      "정책은 종종 이미 정해진 답을 설명하는 자리로 흘러갑니다. 연구소는 지역 이슈와 교육 정책을 다루기 전에, 누가 빠져 있는지, 무엇을 비교하지 않는지, 어떤 질문이 막혀 있는지를 드러내는 구조를 함께 만듭니다.",
    fits: ["주민 참여 프로그램", "교육 정책 간담회", "공공기관 내부 학습", "공론장 사전 설계"],
    includes: ["쟁점 지도", "질문 순서", "진행 원칙", "기록 양식"],
    format: "사전 설계 회의와 현장 진행",
  },
  {
    id: "org",
    title: "조직의 질문 습관",
    kicker: "기업 · 조직",
    audiences: ["org"],
    summary: "보고가 결정을 대신할 때, 회의에서 묻는 순서를 다시 짭니다.",
    detail:
      "빠른 실행이 미덕인 곳일수록 질문은 늦거나 무례한 것이 되기 쉽습니다. 결정을 내리기 전에 사실, 해석, 이해관계, 되돌릴 수 없는 비용을 구분하도록 돕는 짧은 훈련입니다.",
    fits: ["리더십 교육", "신임 관리자", "전략 회의", "교육 담당 역량"],
    includes: ["의사결정 질문", "회의 진행안", "사례 토론", "팀 적용 과제"],
    format: "반나절 워크숍, 리더 소그룹",
  },
  {
    id: "content",
    title: "강의·콘텐츠 설계",
    kicker: "콘텐츠",
    audiences: ["content", "school"],
    summary: "연구가 현장의 말로 남도록 강의안, 질문지, 칼럼, 영상을 설계합니다.",
    detail:
      "좋은 문제의식이 원고 안에만 머물면 교실과 회의에 도착하지 못합니다. 전달의 기교보다, 듣는 사람이 스스로 묻게 되는 구조를 우선합니다.",
    fits: ["강의안이 필요한 교수·강사", "기관 교육 콘텐츠", "토론 자료집", "영상 구성"],
    includes: ["강의 스크립트", "토론 질문 세트", "읽기 자료 편집", "영상 씬 구성"],
    format: "원고 단위 협업, 시리즈 설계",
  },
];

export const questions = [
  {
    no: "01",
    q: "이 답은 누구의 말인가",
    a: "교과서, 뉴스, 상사, 생성형 AI. 출처를 가리지 않으면 판단은 남의 것이 됩니다.",
  },
  {
    no: "02",
    q: "묻지 않은 채 받아들인 것은 무엇인가",
    a: "빠른 동의 뒤에 숨은 전제. 그 전제가 누구의 편의를 지키는지 봐야 합니다.",
  },
  {
    no: "03",
    q: "AI가 말한 뒤, 나는 무엇을 판단하는가",
    a: "도구가 문장을 대신할수록 사람에게 남는 일은 채택, 수정, 거절입니다.",
  },
  {
    no: "04",
    q: "이 질문은 함께 살 자리를 여는가",
    a: "나를 똑똑하게 보이게 하는 질문과, 공적 판단을 여는 질문은 다릅니다.",
  },
];

export const essays = [
  {
    no: "01",
    title: "생각을 외주하지 않는다",
    body: "AI가 문장을 대신 쓸수록 사람이 잃는 것은 속도가 아니라 판단의 습관입니다. 연구소는 AI를 금하지 않습니다. AI가 말한 뒤에 사람이 다시 묻게 하는 자리를 설계합니다.",
  },
  {
    no: "02",
    title: "시민은 질문으로 자란다",
    body: "학교에서 길러야 할 것은 정답의 양만이 아닙니다. 공익, 존엄, 다양, 지속 앞에서 함께 살 문제를 공적으로 물을 수 있는 힘입니다.",
  },
  {
    no: "03",
    title: "연구가 현장에 남아야 한다",
    body: "문제의식은 원고 안에만 머물면 교실과 회의에 도착하지 못합니다. 강의, 연수, 질문지, 칼럼, 영상. 말의 단위를 현장으로 바꿉니다.",
  },
];

export const principles = [
  { term: "공익", line: "사적인 편의를 넘어, 함께 감당할 질문을 묻습니다." },
  { term: "존엄", line: "사람의 자리를 기술의 편리보다 앞에 둡니다." },
  { term: "다양", line: "하나의 정답으로 방을 닫지 않습니다." },
  { term: "지속", line: "오늘의 속도가 내일의 비용을 가리지 않게 합니다." },
  { term: "판단", line: "정보를 모으는 데서 그치지 않고, 가려 봅니다." },
];

export const steps = [
  {
    no: "01",
    title: "듣기",
    body: "현장의 제약, 대상, 이미 돌고 있는 말을 먼저 듣습니다. 답을 들고 들어가지 않습니다.",
  },
  {
    no: "02",
    title: "설계",
    body: "한 시간의 질문 순서와, 이번엔 묻지 않을 것을 함께 정합니다.",
  },
  {
    no: "03",
    title: "진행",
    body: "강의, 토론, 연수를 현장에서 함께합니다. 질문은 종이 위에만 두지 않습니다.",
  },
  {
    no: "04",
    title: "남김",
    body: "질문지, 진행안, 성찰 메모가 다음 시간에도 쓰이도록 남깁니다.",
  },
];

export const places = [
  { term: "학교·대학", line: "수업, 비교과, 교원 연수. 학생과 교사가 함께 묻는 구조." },
  { term: "교육청·지자체", line: "정책 설명회를 질문의 순서가 있는 공론으로." },
  { term: "기업·조직", line: "회의와 리더십 교육에서 결정 전의 질문을 훈련." },
  { term: "콘텐츠", line: "강의안, 토론 질문, 칼럼, 영상 구성. 연구가 말로 남도록." },
];

export function parseAudience(value: unknown): AudienceId {
  if (
    value === "school" ||
    value === "public" ||
    value === "org" ||
    value === "content" ||
    value === "all"
  ) {
    return value;
  }
  return "all";
}

export function parseTopic(value: unknown): TopicId {
  if (
    value === "civic" ||
    value === "ai" ||
    value === "public" ||
    value === "org" ||
    value === "content" ||
    value === "other"
  ) {
    return value;
  }
  return "other";
}

export function topicLabel(id: string) {
  return topics.find((topic) => topic.id === id)?.label ?? id;
}
