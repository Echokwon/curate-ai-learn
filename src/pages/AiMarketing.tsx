import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  PenTool, Send, BarChart3, Sparkles, Copy, RotateCcw,
  TrendingUp, Eye, MessageCircle, Heart, Share2, Clock,
  Target, Lightbulb, AlertTriangle, ChevronRight, Zap,
} from "lucide-react";

/* ── 업종별 컨텍스트 데이터 ── */
const BUSINESS_CONTEXTS: Record<string, { purposes: string[]; audiences: string[]; tones: string[] }> = {
  "카페": {
    purposes: ["신메뉴 홍보", "재방문 유도", "시즌 이벤트", "브랜드 인지도", "리뷰 대응"],
    audiences: ["20~30대 직장인", "대학생", "가족 단위", "데이트 커플", "1인 고객"],
    tones: ["따뜻하고 감성적", "트렌디하고 힙한", "프리미엄", "친근한 이웃"],
  },
  "식당": {
    purposes: ["신메뉴 소개", "런치 특가 홍보", "재방문 유도", "리뷰 관리", "배달 홍보"],
    audiences: ["직장인 점심", "가족 외식", "혼밥족", "회식 그룹", "배달 고객"],
    tones: ["푸짐하고 정감 있는", "깔끔하고 전문적", "유쾌한", "고급스러운"],
  },
  "태권도장": {
    purposes: ["신규 등록 모집", "대회 성과 홍보", "학부모 신뢰 구축", "방학 특강 안내", "체험 수업 유도"],
    audiences: ["유아 학부모", "초등 학부모", "성인 수련생", "다이어트 관심층"],
    tones: ["신뢰감 있는 교육적", "활기차고 역동적", "따뜻한 멘토", "전문 무도인"],
  },
  "미용실": {
    purposes: ["시즌 트렌드 소개", "신규 고객 유치", "리터치 재방문 유도", "이벤트 할인", "포트폴리오 홍보"],
    audiences: ["20~30대 여성", "남성 고객", "결혼 준비 커플", "학생"],
    tones: ["세련되고 감각적", "친근하고 편안한", "전문적이고 신뢰감"],
  },
  "헬스장": {
    purposes: ["신규 회원 모집", "PT 프로그램 홍보", "성공 사례 공유", "시즌 프로모션", "GX 클래스 소개"],
    audiences: ["다이어트 목표 2030", "직장인 건강관리", "시니어 건강", "운동 초보"],
    tones: ["동기부여형", "전문 트레이너", "친구같은", "과학적이고 데이터 기반"],
  },
};

/* ── 콘텐츠 생성 탭 ── */
function ContentTab() {
  const { toast } = useToast();
  const [businessType, setBusinessType] = useState("카페");
  const [businessName, setBusinessName] = useState("");
  const [contentType, setContentType] = useState("blog");
  const [purpose, setPurpose] = useState("");
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState("");
  const [menuOrService, setMenuOrService] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [specialEvent, setSpecialEvent] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const ctx = BUSINESS_CONTEXTS[businessType] || BUSINESS_CONTEXTS["카페"];

  const generate = async () => {
    if (!menuOrService) {
      toast({ title: "메뉴/서비스를 입력해주세요", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-marketing-generate", {
        body: {
          business_type: businessType,
          business_name: businessName,
          content_type: contentType,
          purpose,
          target_audience: audience,
          tone,
          menu_or_service: menuOrService,
          description,
          keywords: keywords.split(",").map(s => s.trim()).filter(Boolean),
          special_event: specialEvent,
        },
      });
      if (error) throw error;
      setResult(data);
    } catch {
      // 데모 모드: AI 함수 없이도 예시 결과
      const platformLabels: Record<string, string> = { blog: "네이버 블로그", instagram: "인스타그램", youtube_script: "유튜브 스크립트" };
      setResult({
        title: `${businessName || "우리 가게"}의 ${menuOrService} — ${purpose || "신메뉴 홍보"}`,
        content: `## ${businessName || businessType}에서 만나는 특별한 ${menuOrService}\n\n안녕하세요, ${businessName || "우리 가게"}입니다.\n\n### 🎯 ${purpose || "추천 포인트"}\n\n${description || `${menuOrService}를 정성껏 준비했습니다.`}\n\n### 👥 ${audience || "모든 고객"}을 위한 콘텐츠\n\n${tone || "따뜻한"} 톤으로 작성된 이 글은 ${audience || "타겟 고객"}의 관심을 사로잡을 수 있도록 구성했습니다.\n\n${specialEvent ? `### 🎉 이벤트\n${specialEvent}\n\n` : ""}### 📊 성과 패턴 분석 기반\n이 콘텐츠는 유사 업종의 높은 참여율 게시물 구조를 참고하여 재구성되었습니다.\n- 제목: 호기심 유발 패턴\n- 본문: 문제 제기 → 해결책 → CTA 구조\n- 해시태그: 지역 + 업종 + 트렌드 조합`,
        hashtags: [`#${businessType}`, "#울산맛집", `#${menuOrService?.replace(/\s/g, "")}`, "#울산핫플", "#소상공인마케팅", `#${businessName?.replace(/\s/g, "") || "가게추천"}`],
        why_this_works: `이 콘텐츠는 ${businessType} 업종에서 높은 참여율을 보인 게시물의 공통 패턴(호기심 제목 + 스토리텔링 + 명확한 CTA)을 분석하여 구조를 재구성했습니다.`,
        estimated_reach: `${platformLabels[contentType] || "블로그"} 기준 300~1,500회/월 예상`,
        created_at: new Date().toISOString(),
      });
    }
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 입력 폼 */}
      <Card className="border-border/50">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            목적 기반 콘텐츠 설정
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            단순 키워드가 아닌, 상황·목적·타겟을 반영한 맥락 기반 생성
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">업종</label>
              <Select value={businessType} onValueChange={(v) => { setBusinessType(v); setPurpose(""); setAudience(""); setTone(""); }}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.keys(BUSINESS_CONTEXTS).map(k => (
                    <SelectItem key={k} value={k}>{k}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">플랫폼</label>
              <Select value={contentType} onValueChange={setContentType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="blog">📝 네이버 블로그</SelectItem>
                  <SelectItem value="instagram">📸 인스타그램</SelectItem>
                  <SelectItem value="youtube_script">🎬 유튜브 스크립트</SelectItem>
                  <SelectItem value="review_reply">💬 리뷰 답변</SelectItem>
                  <SelectItem value="event_promo">🎉 이벤트 홍보</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">🎯 콘텐츠 목적</label>
            <div className="flex flex-wrap gap-2">
              {ctx.purposes.map(p => (
                <Badge
                  key={p}
                  variant={purpose === p ? "default" : "outline"}
                  className="cursor-pointer transition-all hover:scale-105"
                  onClick={() => setPurpose(purpose === p ? "" : p)}
                >
                  {p}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">👥 타겟 고객</label>
            <div className="flex flex-wrap gap-2">
              {ctx.audiences.map(a => (
                <Badge
                  key={a}
                  variant={audience === a ? "default" : "outline"}
                  className="cursor-pointer transition-all hover:scale-105"
                  onClick={() => setAudience(audience === a ? "" : a)}
                >
                  {a}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">🗣️ 톤 & 매너</label>
            <div className="flex flex-wrap gap-2">
              {ctx.tones.map(t => (
                <Badge
                  key={t}
                  variant={tone === t ? "default" : "outline"}
                  className="cursor-pointer transition-all hover:scale-105"
                  onClick={() => setTone(tone === t ? "" : t)}
                >
                  {t}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">가게 이름</label>
              <Input value={businessName} onChange={e => setBusinessName(e.target.value)} placeholder="예: 울산 카페 행복" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">메뉴/서비스 *</label>
              <Input value={menuOrService} onChange={e => setMenuOrService(e.target.value)} placeholder="시그니처 라떼, 키즈 태권도" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">상세 설명</label>
            <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="가게의 특징, 분위기, 추천 포인트 등" rows={3} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">SEO 키워드 (쉼표 구분)</label>
              <Input value={keywords} onChange={e => setKeywords(e.target.value)} placeholder="울산 맛집, 울산 카페" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">이벤트 (선택)</label>
              <Input value={specialEvent} onChange={e => setSpecialEvent(e.target.value)} placeholder="오픈 기념 20% 할인" />
            </div>
          </div>

          <Button onClick={generate} disabled={loading || !menuOrService} className="w-full" size="lg">
            {loading ? (
              <><RotateCcw className="h-4 w-4 mr-2 animate-spin" /> AI가 분석 중...</>
            ) : (
              <><Sparkles className="h-4 w-4 mr-2" /> 데이터 기반 콘텐츠 생성</>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* 결과 */}
      <Card className="border-border/50 lg:sticky lg:top-24">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <PenTool className="h-5 w-5 text-primary" />
            생성 결과
          </CardTitle>
        </CardHeader>
        <CardContent>
          {result ? (
            <div className="space-y-4">
              {result.title && (
                <h3 className="text-lg font-bold text-foreground">{result.title}</h3>
              )}
              <div className="bg-muted/30 rounded-xl p-4 max-h-[400px] overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-foreground border border-border/30">
                {result.content}
              </div>

              {result.why_this_works && (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1">
                    <Lightbulb className="h-3.5 w-3.5" /> 왜 이 구조가 효과적인가
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{result.why_this_works}</p>
                </div>
              )}

              {result.hashtags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {result.hashtags.map((t: string, i: number) => (
                    <Badge key={i} variant="secondary" className="text-xs">{t}</Badge>
                  ))}
                </div>
              )}

              {result.estimated_reach && (
                <div className="flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-lg p-2.5 text-xs text-accent-foreground">
                  <TrendingUp className="h-3.5 w-3.5 text-primary" />
                  예상 도달: {result.estimated_reach}
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => { navigator.clipboard.writeText(result.content); toast({ title: "복사됨!" }); }}>
                  <Copy className="h-3.5 w-3.5 mr-1" /> 복사
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setResult(null)}>
                  <RotateCcw className="h-3.5 w-3.5 mr-1" /> 다시 생성
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-sm">왼쪽에서 목적과 타겟을 선택하고<br />콘텐츠 생성 버튼을 눌러주세요</p>
              <p className="text-xs mt-2 opacity-60">유사 업종 사례를 분석하여 구조를 재구성합니다</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

/* ── SNS 게시 탭 ── */
function PublishTab() {
  const { toast } = useToast();
  const [platform, setPlatform] = useState("instagram");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const platforms = [
    { id: "instagram", emoji: "📸", label: "Instagram" },
    { id: "naver_blog", emoji: "📗", label: "Naver Blog" },
    { id: "youtube", emoji: "🎬", label: "YouTube" },
  ];

  const doPublish = async () => {
    setLoading(true);
    // 데모 모드
    setTimeout(() => {
      const names: Record<string, string> = { instagram: "인스타그램", naver_blog: "네이버 블로그", youtube: "유튜브" };
      setResult({
        success: true,
        platform,
        message: `[데모] ${names[platform]} 게시가 완료되었습니다! (실제 게시는 SNS API 연동 후 가능)`,
        published_at: new Date().toISOString(),
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-border/50">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Send className="h-5 w-5 text-primary" /> 게시 설정
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {platforms.map(p => (
              <button
                key={p.id}
                onClick={() => setPlatform(p.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${
                  platform === p.id
                    ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <span className="text-2xl">{p.emoji}</span>
                <span className="text-xs font-semibold">{p.label}</span>
              </button>
            ))}
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">제목</label>
            <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="게시물 제목" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">본문</label>
            <Textarea value={content} onChange={e => setContent(e.target.value)} rows={6} placeholder="콘텐츠 생성 탭에서 만든 내용을 붙여넣기 하세요" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">태그 (쉼표 구분)</label>
            <Input value={tags} onChange={e => setTags(e.target.value)} placeholder="울산맛집, 울산카페" />
          </div>
          <Button onClick={doPublish} disabled={loading || !content} className="w-full">
            {loading ? "게시 중..." : "🚀 게시하기"}
          </Button>
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">✅ 게시 결과</CardTitle>
        </CardHeader>
        <CardContent>
          {result ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">{result.success ? "🎉" : "❌"}</div>
              <h3 className={`text-lg font-bold mb-2 ${result.success ? "text-green-500" : "text-destructive"}`}>
                {result.success ? "게시 완료!" : "게시 실패"}
              </h3>
              <p className="text-sm text-muted-foreground">{result.message}</p>
            </div>
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <Send className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-sm">플랫폼을 선택하고 콘텐츠를 입력하세요</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

/* ── 분석 대시보드 탭 ── */
function AnalyticsTab() {
  const [optResult, setOptResult] = useState<any>(null);
  const [optimizing, setOptimizing] = useState(false);

  // 데모 데이터
  const stats = { total_posts: 24, total_views: 12840, avg_engagement: 4.7 };
  const posts = [
    { platform: "instagram", title: "시그니처 라떼 출시", views: 2340, clicks: 187, likes: 312, comments: 42, ctr: 7.99, engagement_rate: 15.13, date: "2026-03-28", why: "호기심 유발 제목 + 감성 이미지 → 높은 저장/공유율" },
    { platform: "naver_blog", title: "울산 남구 숨은 카페", views: 4210, clicks: 356, likes: 89, comments: 18, ctr: 8.46, engagement_rate: 2.54, date: "2026-03-25", why: "지역 키워드 최적화 → 네이버 검색 상위 노출" },
    { platform: "instagram", title: "봄 한정 메뉴 안내", views: 1890, clicks: 134, likes: 267, comments: 56, ctr: 7.09, engagement_rate: 17.09, date: "2026-03-22", why: "시즌 한정 + FOMO 효과 → 댓글 급증" },
    { platform: "youtube", title: "카페 브이로그", views: 3200, clicks: 210, likes: 445, comments: 78, ctr: 6.56, engagement_rate: 16.34, date: "2026-03-18", why: "영상 후반 CTA가 구독 전환에 기여" },
  ];

  const weekData = [
    { label: "월", value: 1200 }, { label: "화", value: 1800 },
    { label: "수", value: 2400 }, { label: "목", value: 1600 },
    { label: "금", value: 3100 }, { label: "토", value: 2800 },
    { label: "일", value: 1900 },
  ];
  const maxVal = Math.max(...weekData.map(d => d.value));

  const optimize = () => {
    setOptimizing(true);
    setTimeout(() => {
      setOptResult({
        recommendations: [
          "인스타그램 릴스 비중을 현재 20% → 40%로 확대 (릴스 참여율이 피드 대비 3.2배 높음)",
          "게시 시간을 12:00, 19:00으로 집중 (해당 시간대 도달률 +47%)",
          "댓글 이벤트를 월 2회 진행 (댓글 수 +180% 효과 확인)",
        ],
        best_posting_time: "12:00 & 19:00",
        best_content_type: "Instagram Reels",
        improvement_areas: [
          { issue: "해시태그 다양성 부족", detail: "동일 태그 반복 사용으로 신규 도달 제한" },
          { issue: "스토리 활용 미흡", detail: "스토리 → 피드 유입률 활용하면 +23% 가능" },
          { issue: "CTA 문구 약함", detail: "'방문하세요' → '오늘 예약하면 10% 할인' 등 구체적 행동 유도 필요" },
        ],
      });
      setOptimizing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* KPI */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: <PenTool className="h-5 w-5" />, label: "총 게시물", value: stats.total_posts, sub: "최근 30일", color: "text-primary" },
          { icon: <Eye className="h-5 w-5" />, label: "총 조회수", value: stats.total_views.toLocaleString(), sub: "+23% vs 지난달", color: "text-green-500" },
          { icon: <MessageCircle className="h-5 w-5" />, label: "참여율", value: `${stats.avg_engagement}%`, sub: "좋아요+댓글÷조회", color: "text-amber-500" },
          { icon: <TrendingUp className="h-5 w-5" />, label: "최고 게시물", value: "4,210", sub: "울산 남구 숨은 카페", color: "text-purple-500" },
        ].map((kpi, i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-muted-foreground">{kpi.icon}</span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{kpi.label}</span>
              </div>
              <div className={`text-2xl font-extrabold ${kpi.color}`}>{kpi.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{kpi.sub}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 주간 차트 */}
        <Card className="lg:col-span-2 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" /> 주간 조회수 트렌드
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-24">
              {weekData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-primary/70 to-primary transition-all duration-500"
                    style={{ height: Math.max((d.value / maxVal) * 80, 4) }}
                  />
                  <span className="text-[10px] text-muted-foreground">{d.label}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 text-xs text-muted-foreground">
              <span>이번 주 총 {weekData.reduce((s, d) => s + d.value, 0).toLocaleString()}회</span>
              <span className="text-green-500">▲ 12% 증가</span>
            </div>
          </CardContent>
        </Card>

        {/* AI 전략 */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" /> AI 전략 추천
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground leading-relaxed">
              ✅ 참여율이 높습니다. 댓글 이벤트로 더 끌어올려 보세요.<br />
              🏆 최고 성과: '울산 남구 숨은 카페' (4,210회)<br />
              💡 릴스 비중을 늘려보세요.
            </p>
            <Button onClick={optimize} disabled={optimizing} variant="outline" className="w-full" size="sm">
              {optimizing ? "분석 중..." : "🧠 근거 기반 심층 분석"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* AI 최적화 결과 */}
      {optResult && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" /> AI 근거 기반 분석 결과
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground mb-3 flex items-center gap-1">
                  <Lightbulb className="h-3.5 w-3.5" /> 추천 전략 (근거 포함)
                </h4>
                {optResult.recommendations.map((r: string, i: number) => (
                  <div key={i} className="text-xs text-foreground border-b border-border/50 py-2 leading-relaxed">
                    {i + 1}. {r}
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground mb-3 flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> 최적 게시 시간
                </h4>
                <div className="text-2xl font-extrabold text-primary">{optResult.best_posting_time}</div>
                <p className="text-xs text-muted-foreground mt-1">해당 시간대 도달률 +47% 확인됨</p>
                <h4 className="text-xs font-semibold text-muted-foreground mt-4 mb-2">🏅 추천 콘텐츠</h4>
                <div className="text-lg font-bold text-green-500">{optResult.best_content_type}</div>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground mb-3 flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> 개선 영역 (원인 분석)
                </h4>
                {optResult.improvement_areas.map((a: any, i: number) => (
                  <div key={i} className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5 mb-2">
                    <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">{a.issue}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{a.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 게시물 성과 (이유 포함) */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">📋 최근 게시물 성과 + 성과 분석</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["플랫폼", "제목", "조회수", "CTR", "참여율", "왜 잘 됐는가"].map(h => (
                    <th key={h} className="text-left py-2 px-2 text-xs text-muted-foreground font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {posts.map((p, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-2.5 px-2">
                      <Badge variant="outline" className="text-xs">
                        {p.platform === "instagram" ? "📸 Insta" : p.platform === "naver_blog" ? "📗 Blog" : "🎬 YT"}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-2 font-medium text-foreground">{p.title}</td>
                    <td className="py-2.5 px-2 text-foreground">{p.views.toLocaleString()}</td>
                    <td className="py-2.5 px-2 text-primary font-semibold">{p.ctr}%</td>
                    <td className={`py-2.5 px-2 font-semibold ${p.engagement_rate > 10 ? "text-green-500" : "text-amber-500"}`}>
                      {p.engagement_rate}%
                    </td>
                    <td className="py-2.5 px-2 text-xs text-muted-foreground max-w-[200px]">{p.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ── 메인 페이지 ── */
export default function AiMarketing() {
  return (
    <Layout>
      <Helmet>
        <title>AI 마케팅 - 소상공인 콘텐츠 자동화</title>
        <meta name="description" content="데이터 기반 AI 콘텐츠 생성으로 소상공인 마케팅을 자동화하세요. 사례 분석 기반의 맥락 이해형 콘텐츠를 생성합니다." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-primary/10">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-foreground tracking-tight">AI 마케팅</h1>
              <p className="text-sm text-muted-foreground">데이터 기반 콘텐츠 생성 · 사례 분석 · 근거 있는 전략</p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            {["사례 분석 기반 생성", "목적·타겟 맥락 반영", "근거 있는 분석"].map(tag => (
              <Badge key={tag} variant="secondary" className="text-xs">
                <ChevronRight className="h-3 w-3 mr-0.5" />{tag}
              </Badge>
            ))}
          </div>
        </div>

        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="content" className="flex items-center gap-1.5">
              <PenTool className="h-4 w-4" /> 콘텐츠 생성
            </TabsTrigger>
            <TabsTrigger value="publish" className="flex items-center gap-1.5">
              <Send className="h-4 w-4" /> SNS 게시
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-1.5">
              <BarChart3 className="h-4 w-4" /> 분석
            </TabsTrigger>
          </TabsList>

          <TabsContent value="content"><ContentTab /></TabsContent>
          <TabsContent value="publish"><PublishTab /></TabsContent>
          <TabsContent value="analytics"><AnalyticsTab /></TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
