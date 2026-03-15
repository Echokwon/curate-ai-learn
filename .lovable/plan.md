

## 메인 페이지 전면 재설계 + 학습 로드맵 개선

### 수정 파일 목록

| 파일 | 작업 |
|------|------|
| `src/pages/Index.tsx` | 섹션 순서 재배치, 새 컴포넌트 import |
| `src/components/home/HeroSection.tsx` | 전면 재작성 — 단일 CTA |
| `src/components/home/UserTypeSection.tsx` | **신규** — 2x2 유형 카드 |
| `src/components/home/TopicCategoriesSection.tsx` | 카드 순서/배지/링크 개선 |
| `src/components/home/TopVideosSection.tsx` | **신규** — 인기 영상 3개 |
| `src/components/home/NewsSummarySection.tsx` | **신규** — 뉴스 한 줄 요약 3개 |
| `src/components/home/ContinueWatchingSection.tsx` | **신규** — 최근 본 영상 이어보기 |
| `src/pages/Roadmap.tsx` | 탭 이름, 리스트형 레이아웃, 5개 제한+더보기, 진도 카드 |

### ① 메인 페이지 최종 구조

```text
<HeroSection />          — 헤드라인 + CTA 1개
<UserTypeSection />      — 2x2 유형 카드 (4개)
<TopicCategoriesSection /> — 3x2 주제 카드 (개선)
<TopVideosSection />     — 이번 주 인기 영상 3개
<NewsSummarySection />   — 뉴스 한 줄 요약 3개
<ContinueWatchingSection /> — 로그인 시만 표시
<StatsCounter />         — 유지
<PartnerLogosSection />  — 유지
<NewsletterSection />    — 유지
```

제거 대상 (Index에서만 제거, 파일은 보존):
- `ValueCardsSection`, `RecommendationTabs`, `WeeklyRankingSection`, `ConsultingBanner`, `SponsoredHomeSection`

### ② 각 컴포넌트 상세

**HeroSection** — gradient-navy 배경 유지
- 헤드라인: "AI, 어디서부터 시작해야 할지 모르겠다면?"
- 서브: "내 수준에 맞는 학습 경로를 딱 하나만 골라보세요"
- CTA: `Link to="/roadmap?level=입문"` → "내 수준 확인하고 시작하기 →"
- 기존 난이도 4버튼, AI Assessment/Explainer 링크 모두 제거

**UserTypeSection** — 2x2 그리드
- 🌱 "AI가 뭔지 잘 몰라요" → `/roadmap?level=입문`
- 💬 "ChatGPT는 써봤어요" → `/roadmap?level=기초`
- 👶 "아이 교육에 AI 활용하고 싶어요" → `/categories?purpose=학습&job=학생`
- 💼 "업무에 AI를 활용하고 싶어요" → `/roadmap?level=실전`

**TopicCategoriesSection** — 기존 컴포넌트 수정
- 카드 순서: AI 기초 / 챗봇 활용 / **부모를 위한 AI**(NEW 배지+강조 테두리) / 이미지 생성 / 업무 활용 / 교육 활용
- 섹션 헤더 우측에 "전체 보기 →" 링크 → `/categories`

**TopVideosSection** — `useWeeklyPicks()` 사용, 3개 slice
- 헤더: "이번 주 가장 많이 본 영상" + "더 보기 →"
- `VideoCard` 재사용, 3열 그리드 (모바일 1열)

**NewsSummarySection** — `useNews()` 최신 3개
- 각 항목: 제목 한 줄 + "KAEC 관점" 배지
- "전체 보기 →" → `/news`

**ContinueWatchingSection** — `useSavedVideos("watch_later")` 또는 content_interactions에서 최근 1개
- 로그인 유저만 표시, 비로그인 시 `null` 반환
- 영상 1개 카드 + "이어보기 →" 버튼

### ③ 학습 로드맵 변경

**탭 이름**: "1단계 · 입문" / "2단계 · 기초" / "3단계 · 실전" / "4단계 · 심화"

**단계 소개 카드** (영상 목록 위):
- 단계 이름 + 설명
- 추천 영상 N개 / 예상 소요 시간 (영상 수 × 평균 10분 기준)
- 진도: 로그인 시 `user_video_saves`에서 해당 난이도 완료 수 표시, 비로그인 시 숨김

**영상 목록**: 그리드 → 리스트형
- 왼쪽 순서 번호(1, 2, 3...)
- 초기 5개만 표시 + "더 보기" 버튼으로 펼치기

**다음 단계 버튼**: 기존 로직 유지, 심화 마지막에는 `/categories`로 연결

### ④ 데이터 소스

- 인기 영상: `useWeeklyPicks()` (is_weekly_pick=true) — 이미 존재
- 뉴스: `useNews()` limit 3
- 최근 본 영상: `content_interactions` 테이블에서 user_id로 최근 video 조회 (새 hook 추가)
- 진도: `user_video_saves` favorite 수 vs 해당 난이도 전체 영상 수

