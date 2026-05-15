export type NewsTopic = 'generative_ai' | 'work_automation' | 'policy' | 'tools' | 'prompt' | 'video_ai' | 'education' | 'research';
export type NewsDbTab = 'today' | 'weekly' | 'tools' | 'ceo_column' | 'featured';
export type NewsTab = NewsDbTab | 'archive';
export type DifficultyLevel = '입문' | '기초' | '실전' | '심화';
export type NewsSourceType = 'kaec_pick' | 'ai_auto';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content?: string;
  content_points: string[];
  thumbnail_url?: string;
  topic: NewsTopic;
  difficulty: DifficultyLevel;
  published_at: string;
  read_time_minutes: number;
  source_name: string;
  source_url: string;
  kaec_comment_importance: string;
  kaec_comment_impact: string;
  kaec_comment_action: string;
  display_tab: NewsTab;
  source_type: NewsSourceType;
}

export const topicLabels: Record<NewsTopic, string> = {
  generative_ai: '생성형AI',
  work_automation: '업무자동화',
  policy: '정책',
  tools: '툴',
  prompt: '프롬프트',
  video_ai: '영상AI',
  education: '교육',
  research: '연구',
};

export const dummyNews: NewsItem[] = [
  {
    id: '1',
    title: 'GPT-5 발표 임박, 달라지는 AI 비서의 미래',
    summary: 'OpenAI가 차세대 언어모델 GPT-5 출시를 앞두고 있습니다. 더 강력한 추론과 멀티모달 기능이 예고됩니다.',
    content_points: [
      'GPT-5는 이전 버전 대비 추론 능력이 2배 이상 향상될 것으로 예상',
      '음성, 이미지, 비디오를 동시에 처리하는 진정한 멀티모달 지원',
      '기업용 API 가격은 소폭 인상 예정이나 효율성은 크게 개선'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
    topic: 'generative_ai',
    difficulty: '기초',
    published_at: '2026-01-19',
    read_time_minutes: 3,
    source_name: 'Tech News Desk',
    source_url: 'https://example.com/gpt5-announcement',
    kaec_comment_importance: 'AI 비서 성능의 질적 도약이 예상됩니다. 현재 ChatGPT를 사용 중이라면 업그레이드 준비가 필요합니다.',
    kaec_comment_impact: 'AI를 업무에 활용하는 모든 직장인, 특히 문서 작성/분석 업무가 많은 분들에게 직접적인 영향',
    kaec_comment_action: '현재 사용 중인 프롬프트와 워크플로우를 정리해두세요. GPT-5 출시 후 바로 테스트할 수 있습니다.',
    display_tab: 'today',
    source_type: 'kaec_pick',
  },
  {
    id: '2',
    title: 'Sora 정식 출시, 영상 제작의 새로운 시대',
    summary: 'OpenAI의 텍스트-투-비디오 모델 Sora가 드디어 일반 사용자에게 공개됩니다.',
    content_points: [
      '최대 60초 분량의 고품질 영상 생성 가능',
      '월 $20 플러스 구독자는 기본 이용 가능, 프로 플랜은 무제한',
      '상업적 이용 가능하나 딥페이크 관련 제한 있음'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400',
    topic: 'video_ai',
    difficulty: '입문',
    published_at: '2026-01-19',
    read_time_minutes: 4,
    source_name: 'AI Weekly Report',
    source_url: 'https://example.com/sora-launch',
    kaec_comment_importance: '영상 제작 비용과 시간이 획기적으로 줄어듭니다. 마케팅, 교육 콘텐츠 제작자에게 게임체인저.',
    kaec_comment_impact: '콘텐츠 크리에이터, 마케터, 교육자, 소규모 사업자',
    kaec_comment_action: 'ChatGPT Plus 구독을 확인하고, 간단한 프로모션 영상 아이디어를 준비해보세요.',
    display_tab: 'today',
    source_type: 'kaec_pick',
  },
  {
    id: '3',
    title: '2026년 AI 자동화 도입률 60% 돌파',
    summary: '글로벌 기업의 AI 업무 자동화 도입률이 처음으로 60%를 넘었습니다.',
    content_points: [
      '반복 업무 자동화가 가장 높은 도입률 (78%)',
      '고객 서비스 챗봇 다음으로 문서 자동 생성이 급증',
      '중소기업 도입률도 45%로 전년 대비 20% 증가'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400',
    topic: 'work_automation',
    difficulty: '기초',
    published_at: '2026-01-18',
    read_time_minutes: 3,
    source_name: 'Business Intelligence',
    source_url: 'https://example.com/automation-stats',
    kaec_comment_importance: 'AI 자동화는 더 이상 대기업만의 이야기가 아닙니다. 도입하지 않으면 경쟁력에서 뒤처질 수 있습니다.',
    kaec_comment_impact: '모든 규모의 기업 경영자, 운영 관리자, HR 담당자',
    kaec_comment_action: '우리 팀에서 반복되는 3가지 업무를 리스트업하고, 자동화 가능성을 검토해보세요.',
    display_tab: 'weekly',
    source_type: 'kaec_pick',
  },
  {
    id: '4',
    title: 'EU AI법 시행 1년, 기업들이 준비해야 할 것',
    summary: 'EU AI 규제법 시행 1년, 한국 기업들도 수출 시 준수해야 할 사항들이 늘어나고 있습니다.',
    content_points: [
      '고위험 AI 시스템 분류 기준 명확화',
      '한국 수출 기업도 EU 규정 준수 필요',
      '위반 시 매출의 최대 7% 과징금 부과 가능'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
    topic: 'policy',
    difficulty: '실전',
    published_at: '2026-01-18',
    read_time_minutes: 5,
    source_name: 'Policy Watch',
    source_url: 'https://example.com/eu-ai-act',
    kaec_comment_importance: 'EU 시장 진출 기업에게는 필수 지식입니다. 모르면 큰 과징금 리스크가 있습니다.',
    kaec_comment_impact: '해외 수출 기업, 글로벌 서비스 운영사, 법무/컴플라이언스 담당자',
    kaec_comment_action: '자사 AI 서비스가 EU AI법의 어떤 위험 등급에 해당하는지 확인하세요.',
    display_tab: 'weekly',
    source_type: 'ai_auto',
  },
  {
    id: '5',
    title: 'Claude 4 출시, 코딩 능력 GPT 추월',
    summary: 'Anthropic의 Claude 4가 벤치마크에서 코딩 및 분석 능력으로 GPT-4를 앞섰습니다.',
    content_points: [
      'HumanEval 코딩 벤치마크에서 95.2% 달성',
      '200K 토큰 컨텍스트 윈도우로 대용량 문서 분석에 강점',
      'API 가격은 GPT-4 대비 30% 저렴'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
    topic: 'tools',
    difficulty: '기초',
    published_at: '2026-01-17',
    read_time_minutes: 3,
    source_name: 'Developer Weekly',
    source_url: 'https://example.com/claude4-launch',
    kaec_comment_importance: 'AI 도구 선택의 폭이 넓어졌습니다. 용도에 따라 최적의 AI를 골라 쓰는 시대입니다.',
    kaec_comment_impact: '개발자, 데이터 분석가, AI 도구를 업무에 활용하는 모든 분',
    kaec_comment_action: 'Claude.ai에서 무료 체험을 해보고 기존 사용하던 AI와 비교해보세요.',
    display_tab: 'tools',
    source_type: 'kaec_pick',
  },
  {
    id: '6',
    title: '프롬프트 엔지니어링 2.0: 체인 오브 씽킹의 진화',
    summary: '단순 프롬프트를 넘어 구조화된 사고 체인이 AI 활용의 핵심으로 떠오르고 있습니다.',
    content_points: [
      '단계별 추론 유도가 정확도를 40% 이상 향상',
      '역할 부여 + 맥락 + 단계 분리의 3요소 조합이 핵심',
      '반복 사용 프롬프트는 템플릿화하여 관리'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
    topic: 'prompt',
    difficulty: '실전',
    published_at: '2026-01-17',
    read_time_minutes: 4,
    source_name: 'AI Craft Magazine',
    source_url: 'https://example.com/prompt-engineering-2',
    kaec_comment_importance: '같은 AI라도 프롬프트에 따라 결과가 천차만별. 프롬프트 스킬이 곧 생산성입니다.',
    kaec_comment_impact: 'AI를 일상 업무에 활용하는 모든 직장인',
    kaec_comment_action: '오늘 사용한 프롬프트 하나를 골라 "단계별로 생각해줘"를 추가해 비교해보세요.',
    display_tab: 'today',
    source_type: 'ai_auto',
  },
  {
    id: '7',
    title: 'Notion AI 2.0, 업무 자동화 기능 대폭 강화',
    summary: 'Notion이 AI 2.0 업데이트로 프로젝트 관리 자동화와 리포트 생성 기능을 추가했습니다.',
    content_points: [
      '프로젝트 상태 자동 업데이트 및 알림 기능',
      '주간/월간 리포트 AI 자동 생성',
      '팀 미팅 노트 요약 및 액션 아이템 추출'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400',
    topic: 'tools',
    difficulty: '입문',
    published_at: '2026-01-16',
    read_time_minutes: 3,
    source_name: 'Productivity Hub',
    source_url: 'https://example.com/notion-ai-2',
    kaec_comment_importance: '이미 Notion을 쓰고 있다면 바로 적용 가능. 회의록 정리 시간이 절반으로 줄어듭니다.',
    kaec_comment_impact: 'Notion 사용자, 프로젝트 매니저, 팀 리더',
    kaec_comment_action: 'Notion에서 AI 기능을 켜고, 지난 회의록 하나를 요약해보세요.',
    display_tab: 'tools',
    source_type: 'ai_auto',
  },
  {
    id: '8',
    title: '구글 Gemini, 한국어 성능 대폭 개선',
    summary: '구글 Gemini가 한국어 이해와 생성 능력을 크게 향상시킨 업데이트를 배포했습니다.',
    content_points: [
      '한국어 벤치마크에서 GPT-4 수준 달성',
      '구글 워크스페이스와의 연동 기능 강화',
      '무료 사용자도 기본 기능 이용 가능'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=400',
    topic: 'generative_ai',
    difficulty: '입문',
    published_at: '2026-01-16',
    read_time_minutes: 2,
    source_name: 'Tech Update Korea',
    source_url: 'https://example.com/gemini-korean',
    kaec_comment_importance: '구글 생태계 사용자에게 희소식. Gmail, Docs에서 바로 AI 활용이 가능해집니다.',
    kaec_comment_impact: 'G Suite/워크스페이스 사용자, 구글 서비스 중심 업무 환경',
    kaec_comment_action: 'Google Docs에서 "도움말 > Gemini 사용해보기"를 클릭해 테스트해보세요.',
    display_tab: 'weekly',
    source_type: 'kaec_pick',
  },
  {
    id: '9',
    title: 'AI 저작권 분쟁, 첫 대법원 판결 나온다',
    summary: 'AI 생성 콘텐츠의 저작권 귀속에 대한 첫 대법원 판결이 다음 달 예정되어 있습니다.',
    content_points: [
      'AI가 생성한 이미지의 저작권 소유자 논쟁',
      '프롬프트 작성자의 창작 기여도 인정 여부가 핵심',
      '판결에 따라 AI 콘텐츠 시장 전체에 영향 예상'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400',
    topic: 'policy',
    difficulty: '실전',
    published_at: '2026-01-15',
    read_time_minutes: 4,
    source_name: 'Legal AI Watch',
    source_url: 'https://example.com/ai-copyright-case',
    kaec_comment_importance: 'AI 생성 콘텐츠를 상업적으로 활용한다면 반드시 알아야 할 판례가 될 것입니다.',
    kaec_comment_impact: '콘텐츠 크리에이터, 마케터, 디자이너, 법무 담당자',
    kaec_comment_action: '현재 사용 중인 AI 도구의 이용약관에서 저작권 조항을 확인하세요.',
    display_tab: 'weekly',
    source_type: 'ai_auto',
  },
  {
    id: '10',
    title: 'Midjourney v7, 실사 수준 이미지 생성',
    summary: 'Midjourney 버전 7이 출시되어 사진과 구분이 어려운 수준의 이미지 생성이 가능해졌습니다.',
    content_points: [
      '인물 사진 생성 정확도 대폭 향상',
      '텍스트 렌더링 문제 거의 해결',
      '스타일 일관성 유지 기능 추가'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
    topic: 'tools',
    difficulty: '기초',
    published_at: '2026-01-15',
    read_time_minutes: 3,
    source_name: 'Creative AI Today',
    source_url: 'https://example.com/midjourney-v7',
    kaec_comment_importance: '마케팅 이미지, 상품 목업 제작 비용이 획기적으로 줄어듭니다.',
    kaec_comment_impact: '디자이너, 마케터, 콘텐츠 제작자, 이커머스 운영자',
    kaec_comment_action: 'Midjourney Discord에 가입하고 무료 체험으로 제품 이미지를 하나 만들어보세요.',
    display_tab: 'tools',
    source_type: 'kaec_pick',
  },
  {
    id: '11',
    title: 'AI 튜터 도입 학교 성적 20% 향상',
    summary: 'AI 개인화 튜터를 도입한 학교들에서 평균 성적이 20% 향상되었다는 연구 결과가 발표되었습니다.',
    content_points: [
      '개인별 학습 속도와 취약점에 맞춘 커리큘럼 제공',
      '수학, 과학 과목에서 특히 효과 두드러짐',
      '교사의 역할은 멘토링과 동기부여로 전환'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
    topic: 'education',
    difficulty: '입문',
    published_at: '2026-01-14',
    read_time_minutes: 3,
    source_name: 'EdTech Journal',
    source_url: 'https://example.com/ai-tutor-study',
    kaec_comment_importance: 'AI가 교육 현장을 바꾸고 있습니다. 자녀 교육이나 자기개발에 활용할 수 있습니다.',
    kaec_comment_impact: '학부모, 교육자, 자기개발에 관심 있는 모든 분',
    kaec_comment_action: 'Khan Academy나 Duolingo의 AI 기능을 체험해보세요.',
    display_tab: 'weekly',
    source_type: 'ai_auto',
  },
  {
    id: '12',
    title: 'AI 논문 연간 10만 편 돌파, 연구 트렌드 분석',
    summary: '2025년 한 해 동안 발표된 AI 관련 논문이 처음으로 10만 편을 넘었습니다.',
    content_points: [
      '멀티모달 AI와 소형 언어모델(SLM) 연구가 급증',
      'AI 안전성 및 정렬(Alignment) 연구 비중 확대',
      '한국 연구진 논문 비율도 전년 대비 30% 증가'
    ],
    thumbnail_url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400',
    topic: 'research',
    difficulty: '심화',
    published_at: '2026-01-14',
    read_time_minutes: 5,
    source_name: 'Research Digest',
    source_url: 'https://example.com/ai-research-trends',
    kaec_comment_importance: 'AI 기술의 방향성을 이해하는 데 중요한 지표입니다. 투자나 커리어 결정에 참고하세요.',
    kaec_comment_impact: 'AI 업계 종사자, 투자자, 연구자, 깊이 있는 학습을 원하는 분',
    kaec_comment_action: 'arXiv.org에서 관심 분야의 최신 논문 1개를 읽어보세요.',
    display_tab: 'weekly',
    source_type: 'kaec_pick',
  },
];
