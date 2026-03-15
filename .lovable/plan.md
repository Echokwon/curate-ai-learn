

## 메인 페이지 전면 재설계

### 변경 요약

기존 10개 섹션 → 7개 섹션으로 단순화. 초보자가 3초 안에 시작점을 찾을 수 있도록 구조를 재편합니다.

```text
기존:                          새 구조:
─────────────────────          ─────────────────────
Hero (복잡, 4버튼+링크)        Hero (단순, CTA 1개)
ValueCards (4개)               UserTypeCards (2x2)
RecommendationTabs (6영상)     TopVideos (3개만)
TopicCategories (6개)          NewsSummary (2~3개)
WeeklyRanking (10개 목록)      StatsCounter (유지)
StatsCounter                   PartnerLogos (유지)
ConsultingBanner               Newsletter (유지)
SponsoredHome
PartnerLogos
Newsletter
```

### 수정 파일

| 파일 | 작업 |
|------|------|
| `src/components/home/HeroSection.tsx` | 전면 재작성 — 새 헤드라인, 서브텍스트, CTA 버튼 1개 |
| `src/components/home/UserTypeSection.tsx` | **새 파일** — 2x2 카드 그리드, 각 카드 클릭 시 로드맵 해당 탭으로 이동 |
| `src/components/home/TopVideosSection.tsx` | **새 파일** — 이번 주 인기 영상 3개만 썸네일 카드로, "더 보기" 링크 |
| `src/components/home/NewsSummarySection.tsx` | **새 파일** — 뉴스 2~3개 한 줄 요약 + KAEC 관점 배지 |
| `src/pages/Index.tsx` | 섹션 순서 재배치, 제거된 섹션 import 삭제 |

### 삭제되는 섹션 (컴포넌트 파일은 유지, Index에서만 제거)

- `ValueCardsSection` — UserTypeSection으로 대체
- `RecommendationTabs` — TopVideosSection으로 대체
- `TopicCategoriesSection` — 제거
- `WeeklyRankingSection` — TopVideosSection으로 대체
- `ConsultingBanner` — 제거
- `SponsoredHomeSection` — 제거

### 세부 구현

**1. HeroSection** — gradient-navy 배경 유지, 콘텐츠 단순화
- 헤드라인: "AI, 어디서부터 시작해야 할지 모르겠다면?"
- 서브텍스트: "내 수준에 맞는 학습 경로를 딱 하나만 골라보세요"
- CTA: `<Link to="/roadmap?level=입문">` 큰 버튼 "내 수준 확인하고 시작하기 →"
- 난이도 버튼 4개, AI Assessment/Explainer 링크 모두 제거

**2. UserTypeSection** — 2x2 그리드
- 각 카드: 아이콘 + 제목 + 설명 한 줄, 클릭 시 `/roadmap?level=X`로 이동
- 카드 데이터:
  - 🌱 "AI가 뭔지 잘 몰라요" → `?level=입문`
  - 💬 "ChatGPT는 써봤어요" → `?level=기초`
  - 💼 "업무에 AI를 활용하고 싶어요" → `?level=실전`
  - 🔬 "AI를 깊게 파고 싶어요" → `?level=심화`

**3. TopVideosSection** — 기존 `useWeeklyPicks` 또는 `useVideos`에서 3개만 가져옴
- 헤더: "이번 주 가장 많이 본 영상" + 우측 "더 보기 →" (`/categories`)
- `VideoCard` 컴포넌트 재사용, 그리드 3열
- 데이터 없으면 빈 상태 표시

**4. NewsSummarySection** — `useNews`에서 최신 3개
- 헤더: "오늘의 AI 소식 한 줄 요약" + 우측 "전체 보기 →" (`/news`)
- 각 항목: 제목(한 줄) + summary 첫 문장 + "KAEC 관점" 배지
- 썸네일 없이 텍스트 리스트 형태

**5. Index.tsx** — 최종 순서
```tsx
<Layout>
  <HeroSection />
  <UserTypeSection />
  <TopVideosSection />
  <NewsSummarySection />
  <StatsCounter />
  <PartnerLogosSection />
  <NewsletterSection />
</Layout>
```

### 디자인
- 기존 색상/폰트/컴포넌트 그대로 사용
- 모바일: UserTypeSection은 2x2 유지, TopVideosSection은 1열 스택
- 네비게이션, 푸터, 로드맵, 카테고리, 뉴스 페이지 변경 없음

