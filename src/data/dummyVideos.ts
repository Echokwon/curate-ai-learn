export type Difficulty = "입문" | "기초" | "실전" | "심화";

export type PurposeTag = "업무" | "돈벌기" | "학습" | "취미";
export type JobTag = "직장인" | "자영업" | "교육자" | "학생" | "프리랜서" | "부모/아이";
export type ToolTag = "ChatGPT" | "자동화" | "영상AI" | "이미지AI" | "업무툴" | "노션" | "엑셀" | "프롬프트";

export interface Video {
  id: string;
  title: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  channelName: string;
  duration: string; // e.g., "12분"
  difficulty: Difficulty;
  purposeTags: PurposeTag[];
  jobTags: JobTag[];
  toolTags: ToolTag[];
  summary: string; // KAEC 한줄 코멘트
  kaecCommentary: {
    whyWatch: string;
    whatYouLearn: string;
    nextSteps: string;
  };
  relatedVideoIds: string[];
  createdAt: string;
  isWeeklyPick?: boolean;
  isTodaysPick?: boolean;
}

export const dummyVideos: Video[] = [
  // 입문 (3개)
  {
    id: "1",
    title: "ChatGPT 완전 기초 - 처음 사용하는 분들을 위한 가이드",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop",
    channelName: "AI입문채널",
    duration: "15분",
    difficulty: "입문",
    purposeTags: ["학습"],
    jobTags: ["직장인", "학생"],
    toolTags: ["ChatGPT", "프롬프트"],
    summary: "AI를 처음 접하는 분들께 완벽한 시작점입니다.",
    kaecCommentary: {
      whyWatch: "ChatGPT가 무엇인지, 어떻게 가입하고 사용하는지 가장 기초부터 차근차근 알려드립니다. AI 공부의 첫 걸음으로 완벽한 영상입니다.",
      whatYouLearn: "ChatGPT 계정 만들기, 기본 대화 방법, 간단한 질문하는 법을 배웁니다. 이 영상을 보고 나면 ChatGPT를 직접 사용해볼 수 있습니다.",
      nextSteps: "다음으로 프롬프트 작성법을 배워보세요. 같은 질문도 어떻게 물어보느냐에 따라 답변의 질이 달라집니다.",
    },
    relatedVideoIds: ["2", "4", "5"],
    createdAt: "2024-01-15",
    isTodaysPick: true,
  },
  {
    id: "2",
    title: "AI 시대, 왜 지금 배워야 할까? - 초보자 필수 시청",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=225&fit=crop",
    channelName: "테크트렌드",
    duration: "10분",
    difficulty: "입문",
    purposeTags: ["학습", "업무"],
    jobTags: ["직장인", "자영업"],
    toolTags: ["ChatGPT"],
    summary: "AI가 왜 중요한지, 빠르게 이해하세요.",
    kaecCommentary: {
      whyWatch: "AI가 우리 일상과 업무를 어떻게 바꾸고 있는지 한눈에 보여주는 영상입니다. 동기부여가 필요할 때 보세요.",
      whatYouLearn: "AI 기술의 현재와 미래, 어떤 직업과 산업이 변화하고 있는지 파악할 수 있습니다.",
      nextSteps: "AI의 중요성을 알았다면, 이제 ChatGPT 기초 사용법을 배워보세요.",
    },
    relatedVideoIds: ["1", "3", "4"],
    createdAt: "2024-01-10",
    isWeeklyPick: true,
  },
  {
    id: "3",
    title: "무료 AI 도구 5가지 - 오늘 바로 써보세요",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=225&fit=crop",
    channelName: "실용AI채널",
    duration: "8분",
    difficulty: "입문",
    purposeTags: ["업무", "취미"],
    jobTags: ["직장인", "프리랜서"],
    toolTags: ["ChatGPT", "이미지AI"],
    summary: "돈 안 들이고 시작하는 AI 입문 필수 도구들.",
    kaecCommentary: {
      whyWatch: "비용 부담 없이 AI를 체험해볼 수 있는 무료 도구들을 소개합니다. 실습 위주로 바로 따라해볼 수 있어요.",
      whatYouLearn: "ChatGPT, Canva AI, 무료 이미지 생성기 등 5가지 도구의 기본 사용법을 익힙니다.",
      nextSteps: "각 도구에 익숙해졌다면, 업무에 적용하는 실전 활용법으로 넘어가세요.",
    },
    relatedVideoIds: ["1", "5", "6"],
    createdAt: "2024-01-20",
    isTodaysPick: true,
  },

  // 기초 (3개)
  {
    id: "4",
    title: "프롬프트 엔지니어링 기초 - 원하는 답변 얻는 법",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=225&fit=crop",
    channelName: "프롬프트마스터",
    duration: "20분",
    difficulty: "기초",
    purposeTags: ["업무", "학습"],
    jobTags: ["직장인", "교육자"],
    toolTags: ["ChatGPT", "프롬프트"],
    summary: "질문의 기술이 답변의 질을 결정합니다.",
    kaecCommentary: {
      whyWatch: "ChatGPT를 써봤는데 원하는 답이 안 나온다면, 질문 방법이 문제입니다. 이 영상에서 체계적인 프롬프트 작성법을 배워보세요.",
      whatYouLearn: "역할 부여, 맥락 제공, 출력 형식 지정 등 프롬프트의 핵심 구조를 익힙니다.",
      nextSteps: "기초를 익혔다면, 업무별 프롬프트 템플릿을 활용해보세요.",
    },
    relatedVideoIds: ["1", "5", "7"],
    createdAt: "2024-01-25",
    isTodaysPick: true,
  },
  {
    id: "5",
    title: "ChatGPT로 이메일 자동 작성하기",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=225&fit=crop",
    channelName: "업무효율채널",
    duration: "12분",
    difficulty: "기초",
    purposeTags: ["업무"],
    jobTags: ["직장인", "프리랜서"],
    toolTags: ["ChatGPT", "업무툴"],
    summary: "매일 쓰는 이메일, AI로 시간을 절약하세요.",
    kaecCommentary: {
      whyWatch: "업무 시간의 상당 부분을 차지하는 이메일 작성을 AI로 효율화하는 방법을 배웁니다.",
      whatYouLearn: "상황별 이메일 템플릿 프롬프트, 톤 조절법, 회신 자동 생성 방법을 익힙니다.",
      nextSteps: "이메일 외에 보고서, 기획서 작성에도 ChatGPT를 활용해보세요.",
    },
    relatedVideoIds: ["4", "6", "8"],
    createdAt: "2024-02-01",
    isWeeklyPick: true,
  },
  {
    id: "6",
    title: "노션 AI 완벽 활용 가이드",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=225&fit=crop",
    channelName: "생산성Lab",
    duration: "25분",
    difficulty: "기초",
    purposeTags: ["업무", "학습"],
    jobTags: ["직장인", "학생"],
    toolTags: ["노션", "업무툴"],
    summary: "노션에 내장된 AI 기능으로 문서 작성 속도 UP.",
    kaecCommentary: {
      whyWatch: "이미 노션을 쓰고 있다면, 내장 AI 기능을 활용해 생산성을 크게 높일 수 있습니다.",
      whatYouLearn: "노션 AI로 요약, 번역, 글 작성, 브레인스토밍하는 방법을 배웁니다.",
      nextSteps: "노션 AI에 익숙해졌다면, 자동화 기능과 연결하여 워크플로우를 구축해보세요.",
    },
    relatedVideoIds: ["5", "7", "9"],
    createdAt: "2024-02-05",
    isTodaysPick: true,
  },

  // 실전 (3개)
  {
    id: "7",
    title: "ChatGPT로 마케팅 콘텐츠 대량 생산하기",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
    channelName: "마케팅AI",
    duration: "30분",
    difficulty: "실전",
    purposeTags: ["업무", "돈벌기"],
    jobTags: ["자영업", "프리랜서"],
    toolTags: ["ChatGPT", "프롬프트", "자동화"],
    summary: "블로그, SNS 콘텐츠를 빠르게 만드는 실전 기법.",
    kaecCommentary: {
      whyWatch: "마케팅 담당자나 1인 사업자를 위한 실전 콘텐츠 제작 노하우입니다. 시간 대비 효율이 극대화됩니다.",
      whatYouLearn: "블로그 포스트, 인스타그램 캡션, 광고 문구를 빠르게 생성하는 시스템을 구축합니다.",
      nextSteps: "콘텐츠 생성을 자동화하는 노코드 도구도 배워보세요.",
    },
    relatedVideoIds: ["4", "8", "10"],
    createdAt: "2024-02-10",
    isWeeklyPick: true,
  },
  {
    id: "8",
    title: "엑셀 + ChatGPT 업무 자동화 실전",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop",
    channelName: "엑셀마스터",
    duration: "35분",
    difficulty: "실전",
    purposeTags: ["업무"],
    jobTags: ["직장인"],
    toolTags: ["ChatGPT", "엑셀", "자동화"],
    summary: "복잡한 엑셀 작업, AI가 대신 처리해드립니다.",
    kaecCommentary: {
      whyWatch: "엑셀 수식, 매크로 작성에 어려움을 느꼈다면 ChatGPT로 해결하세요. 실무 예제로 바로 적용 가능합니다.",
      whatYouLearn: "복잡한 수식 생성, VBA 코드 작성, 데이터 정제 자동화 방법을 배웁니다.",
      nextSteps: "엑셀 자동화를 넘어 파이썬 연동까지 도전해보세요.",
    },
    relatedVideoIds: ["5", "7", "11"],
    createdAt: "2024-02-15",
    isTodaysPick: true,
  },
  {
    id: "9",
    title: "Midjourney로 상업용 이미지 만들기",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=400&h=225&fit=crop",
    channelName: "AI아트채널",
    duration: "28분",
    difficulty: "실전",
    purposeTags: ["업무", "돈벌기", "취미"],
    jobTags: ["프리랜서", "자영업"],
    toolTags: ["이미지AI", "프롬프트"],
    summary: "돈 되는 AI 이미지 제작의 모든 것.",
    kaecCommentary: {
      whyWatch: "AI 이미지 생성을 수익화하고 싶다면 이 영상부터 보세요. 상업적 활용 시 주의점도 다룹니다.",
      whatYouLearn: "Midjourney 프롬프트 작성법, 스타일 일관성 유지법, 저작권 이슈 대응법을 배웁니다.",
      nextSteps: "이미지 생성에 익숙해졌다면, 영상 AI로 범위를 넓혀보세요.",
    },
    relatedVideoIds: ["3", "10", "12"],
    createdAt: "2024-02-20",
  },

  // 심화 (3개)
  {
    id: "10",
    title: "AI 자동화 워크플로우 구축하기 (Make + ChatGPT)",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=225&fit=crop",
    channelName: "자동화마스터",
    duration: "45분",
    difficulty: "심화",
    purposeTags: ["업무", "돈벌기"],
    jobTags: ["직장인", "프리랜서"],
    toolTags: ["자동화", "ChatGPT", "업무툴"],
    summary: "노코드로 완전 자동화 시스템 구축하기.",
    kaecCommentary: {
      whyWatch: "반복 업무를 완전히 자동화하고 싶다면 이 영상이 해답입니다. 실제 워크플로우 설계를 함께 합니다.",
      whatYouLearn: "Make(Integromat)와 ChatGPT API를 연동하여 자동화 시나리오를 구축합니다.",
      nextSteps: "기본 자동화에 익숙해졌다면, 조건 분기와 에러 핸들링으로 고도화해보세요.",
    },
    relatedVideoIds: ["7", "8", "11"],
    createdAt: "2024-02-25",
    isWeeklyPick: true,
  },
  {
    id: "11",
    title: "ChatGPT API로 나만의 AI 서비스 만들기",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=225&fit=crop",
    channelName: "개발자AI",
    duration: "50분",
    difficulty: "심화",
    purposeTags: ["돈벌기", "학습"],
    jobTags: ["프리랜서", "직장인"],
    toolTags: ["ChatGPT", "자동화"],
    summary: "API 연동으로 AI 서비스 창업까지.",
    kaecCommentary: {
      whyWatch: "ChatGPT를 활용한 나만의 서비스를 만들고 싶다면, API 연동은 필수입니다.",
      whatYouLearn: "OpenAI API 키 발급, 코드 연동, 간단한 챗봇 서비스 구축까지 배웁니다.",
      nextSteps: "기본 API 연동 후, RAG(검색 증강 생성) 기법도 배워보세요.",
    },
    relatedVideoIds: ["8", "10", "12"],
    createdAt: "2024-03-01",
    isTodaysPick: true,
  },
  {
    id: "12",
    title: "AI 영상 편집 풀 워크플로우 (Runway + Pika)",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=225&fit=crop",
    channelName: "영상AI채널",
    duration: "40분",
    difficulty: "심화",
    purposeTags: ["업무", "돈벌기", "취미"],
    jobTags: ["프리랜서", "교육자"],
    toolTags: ["영상AI", "자동화"],
    summary: "영상 제작의 미래를 미리 만나보세요.",
    kaecCommentary: {
      whyWatch: "텍스트만으로 영상을 만드는 시대가 왔습니다. 최신 AI 영상 도구들의 실전 활용법을 배워보세요.",
      whatYouLearn: "Runway Gen-2, Pika Labs 등 영상 생성 AI의 프롬프트 작성법과 편집 워크플로우를 익힙니다.",
      nextSteps: "영상 AI에 익숙해졌다면, 음악/음성 AI와 결합하여 완전한 콘텐츠를 제작해보세요.",
    },
    relatedVideoIds: ["9", "10", "11"],
    createdAt: "2024-03-05",
    isWeeklyPick: true,
  },
];

// Helper functions
export const getVideosByDifficulty = (difficulty: Difficulty): Video[] =>
  dummyVideos.filter((v) => v.difficulty === difficulty);

export const getTodaysPicks = (): Video[] =>
  dummyVideos.filter((v) => v.isTodaysPick);

export const getWeeklyPicks = (): Video[] =>
  dummyVideos.filter((v) => v.isWeeklyPick);

export const getVideoById = (id: string): Video | undefined =>
  dummyVideos.find((v) => v.id === id);

export const getRelatedVideos = (videoId: string): Video[] => {
  const video = getVideoById(videoId);
  if (!video) return [];
  return video.relatedVideoIds
    .map((id) => getVideoById(id))
    .filter((v): v is Video => v !== undefined);
};

export const difficultyOrder: Difficulty[] = ["입문", "기초", "실전", "심화"];

export const getDifficultyColor = (difficulty: Difficulty): string => {
  switch (difficulty) {
    case "입문":
      return "bg-difficulty-beginner";
    case "기초":
      return "bg-difficulty-basic";
    case "실전":
      return "bg-difficulty-practical";
    case "심화":
      return "bg-difficulty-advanced";
    default:
      return "bg-muted";
  }
};
