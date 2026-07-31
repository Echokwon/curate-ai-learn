export interface Prompt {
  id: number;
  title: string;
  cat: string;
  desc: string;
  prompt: string;
  tags: string[];
  likes: number;
  userLiked?: boolean;
}

export const catLabel: Record<string, string> = {
  writing: '글쓰기',
  coding: '코딩',
  image: '이미지',
  business: '비즈니스',
  analysis: '분석',
  learning: '학습',
  other: '기타',
};

export const catColors: Record<string, { text: string; border: string }> = {
  writing: { text: 'text-purple-400', border: 'border-purple-400/30' },
  coding: { text: 'text-cyan-400', border: 'border-cyan-400/30' },
  image: { text: 'text-pink-400', border: 'border-pink-400/30' },
  business: { text: 'text-yellow-400', border: 'border-yellow-400/30' },
  analysis: { text: 'text-lime-400', border: 'border-lime-400/30' },
  learning: { text: 'text-emerald-400', border: 'border-emerald-400/30' },
  other: { text: 'text-gray-400', border: 'border-gray-500/30' },
};

export const defaultPrompts: Prompt[] = [
  {
    id: 1, title: '완벽한 코드 리뷰어', cat: 'coding',
    desc: '시니어 개발자처럼 코드를 분석하고 개선점을 제시합니다.',
    prompt: `당신은 10년 경력의 시니어 소프트웨어 엔지니어입니다. 아래 코드를 리뷰해주세요.

[코드 붙여넣기]

다음 항목을 검토해주세요:
1. 버그 및 잠재적 오류
2. 성능 최적화 포인트
3. 가독성 및 유지보수성
4. 보안 취약점
5. 구체적인 개선 코드 예시 제공`,
    tags: ['코드리뷰', '개발', '최적화'], likes: 47,
  },
  {
    id: 2, title: '블로그 포스트 작성기', cat: 'writing',
    desc: 'SEO에 최적화된 전문 블로그 글을 구조적으로 생성합니다.',
    prompt: `주제: [주제]
타겟 독자: [독자 설명]
글 길이: [원하는 글자 수]

위 조건으로 블로그 포스트를 작성해주세요:
- 클릭을 유도하는 H1 제목 3가지 제안
- 서론 (독자의 고민 공감 → 해결책 암시)
- 본문 (H2 섹션 4-5개, 각 섹션에 실용적 예시)
- 결론 + 행동 유도 CTA
- SEO 메타 디스크립션 (150자)`,
    tags: ['블로그', 'SEO', '콘텐츠'], likes: 63,
  },
  {
    id: 3, title: '데이터 분석 인사이트 추출', cat: 'analysis',
    desc: 'CSV/테이블 데이터에서 비즈니스 인사이트를 도출합니다.',
    prompt: `아래 데이터를 분석해주세요.

[데이터 붙여넣기]

분석 요청:
1. 핵심 수치 요약 (3-5가지)
2. 주목할 만한 트렌드와 패턴
3. 이상치 또는 특이점
4. 비즈니스 관점의 시사점
5. 다음 단계 추천 액션 3가지

결과는 경영진 보고용으로 명확하게 작성해주세요.`,
    tags: ['데이터', '분석', '보고서'], likes: 38,
  },
  {
    id: 4, title: 'Midjourney 프롬프트 생성기', cat: 'image',
    desc: '아이디어를 Midjourney 최적화 프롬프트로 변환합니다.',
    prompt: `나의 이미지 아이디어: [아이디어 설명]

이를 Midjourney v6에 최적화된 영어 프롬프트로 변환해주세요.

포함 요소:
- 주요 피사체와 구도
- 조명 (golden hour, studio light 등)
- 카메라 스타일 (35mm, cinematic 등)
- 아티스트/스타일 레퍼런스
- 품질 파라미터 (--ar, --style, --v 6)

프롬프트 3가지 버전 제공 (기본/상세/창의적)`,
    tags: ['Midjourney', '이미지생성', 'AI아트'], likes: 91,
  },
  {
    id: 5, title: '회의록 자동 요약', cat: 'business',
    desc: '긴 회의 내용을 액션 아이템 중심으로 정리합니다.',
    prompt: `아래는 회의 내용입니다:

[회의 내용/녹취록 붙여넣기]

다음 형식으로 요약해주세요:

📋 회의 개요
- 일시/참석자/목적

🎯 주요 결정사항
- (번호 목록)

✅ 액션 아이템
- 담당자 | 내용 | 기한

⚠️ 미결 사항 & 다음 논의 필요
- (목록)

💬 핵심 발언 인용 (최대 3개)`,
    tags: ['회의', '업무', '요약'], likes: 55,
  },
  {
    id: 6, title: '학습 커리큘럼 설계사', cat: 'learning',
    desc: '어떤 주제든 체계적인 학습 로드맵을 설계합니다.',
    prompt: `학습 목표: [배우고 싶은 것]
현재 수준: [완전 초보 / 기초 있음 / 중급]
가용 시간: [하루 _ 시간, _ 주 학습]

위 조건에 맞는 커리큘럼을 설계해주세요:

1. 단계별 학습 로드맵 (주차별)
2. 각 단계의 핵심 개념과 학습 목표
3. 추천 리소스 (무료/유료 구분)
4. 실습 프로젝트 아이디어
5. 진도 체크 방법
6. 흔한 실수 및 주의사항`,
    tags: ['학습', '커리큘럼', '성장'], likes: 42,
  },
  {
    id: 7, title: '영어 이메일 번역 + 다듬기', cat: 'writing',
    desc: '한국어 이메일을 상황에 맞는 영어로 번역합니다.',
    prompt: `아래 이메일을 영어로 번역해주세요.

원문:
[이메일 내용]

요구사항:
- 어조: [격식체/반격식체/친근함]
- 수신자: [직급/관계]
- 목적: [요청/감사/사과/안내 등]

번역 후:
1. 번역본
2. 더 자연스러운 표현 제안 (있을 경우)
3. 문화적 뉘앙스 주의사항`,
    tags: ['영어', '이메일', '번역'], likes: 78,
  },
  {
    id: 8, title: 'SQL 쿼리 최적화', cat: 'coding',
    desc: '느린 쿼리를 진단하고 성능을 개선합니다.',
    prompt: `아래 SQL 쿼리와 실행 계획을 분석해주세요.

쿼리:
[SQL 쿼리]

실행 계획 (있다면):
[EXPLAIN 결과]

테이블 정보:
- 행 수: [개수]
- 인덱스: [현재 인덱스 목록]

요청:
1. 성능 병목 원인 진단
2. 최적화된 쿼리 작성
3. 추가 인덱스 추천
4. 예상 성능 향상 수치`,
    tags: ['SQL', 'DB', '최적화'], likes: 33,
  },
  {
    id: 9, title: '경쟁사 분석 프레임워크', cat: 'business',
    desc: '체계적인 경쟁사 분석 보고서를 작성합니다.',
    prompt: `분석 대상: [회사명/서비스명]
우리 제품: [자사 서비스 설명]

아래 프레임워크로 경쟁사를 분석해주세요:

1. 포지셔닝 & 타겟 시장
2. 핵심 기능/서비스 비교표
3. 가격 전략 분석
4. 강점(S) & 약점(W) (SWOT)
5. 마케팅 채널 전략
6. 최근 주요 움직임 및 방향성
7. 우리의 차별화 포인트 도출`,
    tags: ['경쟁분석', '전략', '마케팅'], likes: 61,
  },
  {
    id: 10, title: '개념 설명 마스터', cat: 'learning',
    desc: '어떤 복잡한 개념도 5살에게 설명하듯 쉽게 풀어냅니다.',
    prompt: `개념: [설명받고 싶은 개념]
나의 배경: [관련 지식 수준]

다음 방식으로 설명해주세요:

1단계: 핵심 아이디어를 한 문장으로
2단계: 일상 속 비유로 설명 (3가지)
3단계: 단계별 상세 설명
4단계: 실제 적용 예시
5단계: 자주 하는 오해 바로잡기
6단계: 더 깊이 공부하려면?`,
    tags: ['개념학습', '설명', '교육'], likes: 49,
  },
  {
    id: 11, title: '제품 피드백 분석기', cat: 'analysis',
    desc: '사용자 리뷰와 피드백에서 패턴을 분석합니다.',
    prompt: `아래는 사용자 피드백 모음입니다:

[피드백 목록 붙여넣기]

분석해주세요:

1. 감성 분류 (긍정/부정/중립 비율)
2. 자주 언급된 키워드 Top 10
3. 불만 사항 카테고리별 분류
4. 칭찬 받는 주요 포인트
5. 개선 우선순위 매트릭스 (중요도 × 빈도)
6. 즉시 실행 가능한 개선안 5가지`,
    tags: ['UX', '리뷰분석', '제품'], likes: 27,
  },
  {
    id: 12, title: '디버깅 파트너', cat: 'coding',
    desc: '에러 메시지와 코드를 보고 원인과 해결책을 제시합니다.',
    prompt: `에러 상황:

에러 메시지:
[에러 전체 복사]

관련 코드:
[코드 붙여넣기]

환경:
- 언어/프레임워크: [예: Python 3.11 / FastAPI]
- OS: [예: Ubuntu 22.04]

요청:
1. 에러 원인 정확히 설명
2. 즉시 적용 가능한 수정 코드
3. 이 에러가 발생하는 다른 케이스
4. 재발 방지를 위한 코드 개선`,
    tags: ['디버깅', '에러', '개발'], likes: 84,
  },
];
