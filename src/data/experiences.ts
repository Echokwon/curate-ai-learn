import {
  BookOpenText,
  Brain,
  ClipboardCheck,
  Compass,
  Gamepad2,
  Grid3X3,
  Lightbulb,
  Megaphone,
  Palette,
  PenTool,
  Radio,
  Rocket,
  Video,
  type LucideIcon,
} from "lucide-react";

export type ExperienceKind = "체험" | "도구" | "학습" | "업무·창업";

export interface Experience {
  title: string;
  desc: string;
  href: string;
  /** Static HTML pages in /public open with a plain anchor, not the router. */
  external?: boolean;
  kind: ExperienceKind;
  icon: LucideIcon;
  /** Card tint used for the illustrated thumbnail. */
  tone: "lime" | "sage" | "sand" | "mint";
}

/** KAEC's hands-on pages, grouped like kaiart.or.kr's 창작·체험 hub. */
export const experiences: Experience[] = [
  {
    title: "AI 실습실",
    desc: "홍보 포스터·마음 카드·7초 영상, 고르고 복사해 바로 만들어요.",
    href: "/ai-studio",
    kind: "체험",
    icon: Palette,
    tone: "mint",
  },
  {
    title: "AI 체험관",
    desc: "AI 데모를 직접 눌러 보며 어떻게 움직이는지 익혀요.",
    href: "/ai-playground",
    kind: "체험",
    icon: Gamepad2,
    tone: "lime",
  },
  {
    title: "프롬프트 라이브러리",
    desc: "업무별 질문 예시를 골라 복사하고 내 상황에 맞게 바꿔요.",
    href: "/prompt-library",
    kind: "도구",
    icon: PenTool,
    tone: "sage",
  },
  {
    title: "AI 도구 가이드",
    desc: "문서·이미지·영상, 목적에 맞는 AI 도구를 비교해요.",
    href: "/ai-tools-guide",
    kind: "도구",
    icon: Grid3X3,
    tone: "sand",
  },
  {
    title: "AI 스타트업 빌더",
    desc: "아이디어 한 줄을 창업 계획과 첫 실행안으로 정리해요.",
    href: "/startup",
    kind: "업무·창업",
    icon: Rocket,
    tone: "mint",
  },
  {
    title: "AI 활용 수준 자가진단",
    desc: "몇 가지 질문에 답하고 지금 나의 AI 활용 단계를 확인해요.",
    href: "/ai-assessment.html",
    external: true,
    kind: "체험",
    icon: ClipboardCheck,
    tone: "lime",
  },
  {
    title: "AI란 무엇인가?",
    desc: "그림과 예시로 인공지능의 기본 원리를 처음부터 살펴봐요.",
    href: "/ai-explainer.html",
    external: true,
    kind: "학습",
    icon: Lightbulb,
    tone: "sage",
  },
  {
    title: "AI 도구 추천",
    desc: "하고 싶은 일을 고르면 알맞은 AI 도구를 추천해 드려요.",
    href: "/ai-tools-recommend",
    kind: "도구",
    icon: Brain,
    tone: "sand",
  },
  {
    title: "AI 용어사전",
    desc: "자주 듣는 AI 용어를 쉬운 한국어로 풀어 정리했어요.",
    href: "/glossary",
    kind: "학습",
    icon: BookOpenText,
    tone: "mint",
  },
  {
    title: "AI 학습 로드맵",
    desc: "기초부터 실무까지, 단계별로 무엇을 배울지 확인해요.",
    href: "/roadmap",
    kind: "학습",
    icon: Compass,
    tone: "lime",
  },
  {
    title: "AI 학습 영상",
    desc: "주제별 AI 강의 영상을 골라 원하는 만큼 들어요.",
    href: "/categories",
    kind: "학습",
    icon: Video,
    tone: "sage",
  },
  {
    title: "AI 마케팅",
    desc: "홍보 문구와 콘텐츠 기획을 AI로 빠르게 만들어 봐요.",
    href: "/ai-marketing",
    kind: "업무·창업",
    icon: Megaphone,
    tone: "sand",
  },
  {
    title: "AI 라디오",
    desc: "이동하면서 듣는 AI 소식과 이야기를 모았어요.",
    href: "/radio",
    kind: "학습",
    icon: Radio,
    tone: "mint",
  },
];

export const experienceKinds: ExperienceKind[] = ["체험", "도구", "학습", "업무·창업"];
