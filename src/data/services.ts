import {
  Video, Newspaper, BookOpen, Compass, Radio, Brain,
  MessageSquare, Megaphone, Lightbulb, Grid3X3, Bookmark,
  PenTool, GraduationCap, Users, Phone, HelpCircle, Shield, Rocket,
  type LucideIcon,
} from "lucide-react";

export interface ServiceItem {
  name: string;
  desc: string;
  href: string;
  icon: LucideIcon;
  category: string;
  keywords?: string[];
}

export interface ServiceSection {
  title: string;
  items: ServiceItem[];
}

export const serviceSections: ServiceSection[] = [
  {
    title: "AI 학습",
    items: [
      { name: "영상 콘텐츠", desc: "AI 학습 영상 라이브러리", href: "/categories", icon: Video, category: "AI 학습", keywords: ["video", "강의", "영상"] },
      { name: "AI 로드맵", desc: "단계별 학습 경로", href: "/roadmap", icon: Compass, category: "AI 학습", keywords: ["roadmap", "학습경로", "커리큘럼"] },
      { name: "AI 추천", desc: "맞춤형 콘텐츠 추천", href: "/ai-recommendations", icon: Brain, category: "AI 학습", keywords: ["추천", "personalize"] },
      { name: "저장한 영상", desc: "북마크한 영상 모아보기", href: "/saved-videos", icon: Bookmark, category: "AI 학습", keywords: ["북마크", "saved"] },
    ],
  },
  {
    title: "AI 도구 & 체험",
    items: [
      { name: "AI 체험관", desc: "AI 데모 직접 체험", href: "/ai-playground", icon: Lightbulb, category: "AI 도구 & 체험", keywords: ["playground", "데모"] },
      { name: "AI 도구 가이드", desc: "AI 도구 소개 및 비교", href: "/ai-tools-guide", icon: Grid3X3, category: "AI 도구 & 체험", keywords: ["tools", "도구"] },
      { name: "AI 도구 추천", desc: "목적별 AI 도구 추천", href: "/ai-tools-recommend", icon: Megaphone, category: "AI 도구 & 체험", keywords: ["recommend", "추천"] },
      { name: "프롬프트 라이브러리", desc: "프롬프트 템플릿 모음", href: "/prompt-library", icon: PenTool, category: "AI 도구 & 체험", keywords: ["prompt", "템플릿"] },
    ],
  },
  {
    title: "콘텐츠",
    items: [
      { name: "AI 뉴스", desc: "최신 AI 트렌드와 소식", href: "/news", icon: Newspaper, category: "콘텐츠", keywords: ["news", "뉴스"] },
      { name: "블로그", desc: "심층 분석 및 칼럼", href: "/blog", icon: BookOpen, category: "콘텐츠", keywords: ["blog", "칼럼"] },
      { name: "AI 라디오", desc: "AI 관련 팟캐스트", href: "/radio", icon: Radio, category: "콘텐츠", keywords: ["radio", "팟캐스트", "podcast"] },
    ],
  },
  {
    title: "서비스",
    items: [
      { name: "AI 스타트업 빌더", desc: "아이디어를 창업 계획으로 설계", href: "/startup", icon: Rocket, category: "서비스", keywords: ["startup", "창업", "사업계획서", "MVP"] },
      { name: "AI 마케팅", desc: "AI 기반 마케팅 도구", href: "/ai-marketing", icon: Megaphone, category: "서비스", keywords: ["marketing", "마케팅"] },
      { name: "컨설팅", desc: "기업 AI 도입 컨설팅", href: "/consulting", icon: MessageSquare, category: "서비스", keywords: ["consulting", "컨설팅"] },
      { name: "스타트업 채용", desc: "AI 스타트업 채용 정보", href: "/startup-career", icon: Users, category: "서비스", keywords: ["jobs", "채용", "career"] },
    ],
  },
  {
    title: "안내",
    items: [
      { name: "기관 소개", desc: "한국AI에듀센터 소개", href: "/about", icon: GraduationCap, category: "안내", keywords: ["about", "소개"] },
      { name: "문의하기", desc: "교육 문의 및 상담", href: "/contact", icon: Phone, category: "안내", keywords: ["contact", "문의"] },
      { name: "문의 게시판", desc: "질문 및 답변", href: "/inquiry-board", icon: HelpCircle, category: "안내", keywords: ["board", "Q&A", "게시판"] },
      { name: "개인정보처리방침", desc: "개인정보 보호 안내", href: "/privacy", icon: Shield, category: "안내", keywords: ["privacy", "개인정보"] },
    ],
  },
];

export const allServices: ServiceItem[] = serviceSections.flatMap((s) => s.items);
export const serviceCategories = serviceSections.map((s) => s.title);
