import { Layout } from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import {
  Video, Newspaper, BookOpen, Compass, Radio, Brain,
  MessageSquare, Megaphone, Lightbulb, Grid3X3, Bookmark,
  PenTool, GraduationCap, Users, Phone, HelpCircle, Shield
} from 'lucide-react';

const sections = [
  {
    title: "AI 학습",
    items: [
      { name: "영상 콘텐츠", desc: "AI 학습 영상 라이브러리", href: "/categories", icon: Video },
      { name: "AI 로드맵", desc: "단계별 학습 경로", href: "/roadmap", icon: Compass },
      { name: "AI 추천", desc: "맞춤형 콘텐츠 추천", href: "/ai-recommendations", icon: Brain },
      { name: "저장한 영상", desc: "북마크한 영상 모아보기", href: "/saved-videos", icon: Bookmark },
    ],
  },
  {
    title: "AI 도구 & 체험",
    items: [
      { name: "AI 체험관", desc: "AI 데모 직접 체험", href: "/ai-playground", icon: Lightbulb },
      { name: "AI 도구 가이드", desc: "AI 도구 소개 및 비교", href: "/ai-tools-guide", icon: Grid3X3 },
      { name: "AI 도구 추천", desc: "목적별 AI 도구 추천", href: "/ai-tools-recommend", icon: Megaphone },
      { name: "프롬프트 라이브러리", desc: "프롬프트 템플릿 모음", href: "/prompt-library", icon: PenTool },
    ],
  },
  {
    title: "콘텐츠",
    items: [
      { name: "AI 뉴스", desc: "최신 AI 트렌드와 소식", href: "/news", icon: Newspaper },
      { name: "블로그", desc: "심층 분석 및 칼럼", href: "/blog", icon: BookOpen },
      { name: "AI 라디오", desc: "AI 관련 팟캐스트", href: "/radio", icon: Radio },
    ],
  },
  {
    title: "서비스",
    items: [
      { name: "AI 마케팅", desc: "AI 기반 마케팅 도구", href: "/ai-marketing", icon: Megaphone },
      { name: "컨설팅", desc: "기업 AI 도입 컨설팅", href: "/consulting", icon: MessageSquare },
      { name: "스타트업 채용", desc: "AI 스타트업 채용 정보", href: "/startup-career", icon: Users },
    ],
  },
  {
    title: "안내",
    items: [
      { name: "기관 소개", desc: "한국AI에듀센터 소개", href: "/about", icon: GraduationCap },
      { name: "문의하기", desc: "교육 문의 및 상담", href: "/contact", icon: Phone },
      { name: "문의 게시판", desc: "질문 및 답변", href: "/inquiry-board", icon: HelpCircle },
      { name: "개인정보처리방침", desc: "개인정보 보호 안내", href: "/privacy", icon: Shield },
    ],
  },
];

const ServicesHub = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="gradient-navy py-12">
          <div className="container-kaec">
            <h1 className="text-3xl font-bold text-white mb-2">전체 서비스</h1>
            <p className="text-white/70">한국AI에듀센터의 모든 기능을 한눈에 확인하세요.</p>
          </div>
        </div>

        <div className="container-kaec py-10 space-y-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-bold text-foreground mb-4 border-l-4 border-gold pl-3">
                {section.title}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {section.items.map((item) => (
                  <Link key={item.href} to={item.href}>
                    <Card className="h-full hover:shadow-lg hover:border-gold/50 transition-all group cursor-pointer">
                      <CardContent className="p-5 flex flex-col items-start gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                          <item.icon className="h-5 w-5 text-primary group-hover:text-gold transition-colors" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground text-sm">{item.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ServicesHub;
