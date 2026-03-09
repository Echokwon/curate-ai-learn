

## 구현 계획: 7가지 기능 추가

### 1. FAQ 섹션 — 문의하기 페이지(ContactSelect) 내 추가
- `ContactSelect.tsx`에 아코디언 기반 FAQ 섹션 추가 (기존 카드 2개 아래)
- Radix Accordion 컴포넌트 활용, 하드코딩된 FAQ 데이터 (추후 CMS 연동 가능)
- 질문 예시: AI 교육 과정, 수료증, 비용, 문의 응답 시간 등

### 2. 파트너사/협력기관 로고 슬라이더
- `src/components/home/PartnerLogosSection.tsx` 생성
- CSS 애니메이션 기반 무한 스크롤 로고 슬라이더 (embla-carousel 또는 순수 CSS `@keyframes`)
- 하드코딩된 로고 데이터 (이름 + 로고 URL), Index 페이지에 배치
- 별도 라이브러리 없이 CSS `marquee` 스타일 애니메이션

### 3. 상단으로 돌아가기 버튼
- `src/components/layout/ScrollToTopButton.tsx` 생성
- `window.scrollY > 300` 이상일 때 표시, 클릭 시 `window.scrollTo({ top: 0, behavior: 'smooth' })`
- 우하단 고정 위치, BottomDock과 겹치지 않게 배치
- `Layout.tsx`에 추가

### 4. 공유 버튼 (카카오/SNS/링크복사)
- `src/components/shared/ShareButtons.tsx` 생성
- 트위터(X), 페이스북, 카카오톡(카카오 SDK 없이 `https://sharer.kakao.com` 또는 간단 링크 공유), 링크 복사
- `VideoDetail.tsx`, `NewsDetail.tsx`, `BlogDetail.tsx`에 공유 버튼 배치
- 링크 복사 시 `navigator.clipboard.writeText` + toast 알림

### 5. "이번 주 가장 많이 본 콘텐츠" 랭킹
- `src/components/home/WeeklyRankingSection.tsx` 생성
- `content_interactions` 테이블에서 최근 7일간 `interaction_type='view'`인 콘텐츠를 집계
- video/news 구분하여 상위 5~10개 표시, 순위 뱃지 포함
- Index 페이지 RecommendationTabs 아래에 배치
- DB 변경 없음 — 기존 `content_interactions` 활용

### 6. 카운터 애니메이션
- `src/components/home/StatsCounter.tsx` 생성
- Intersection Observer로 뷰포트 진입 시 0에서 목표 숫자까지 카운트업 애니메이션
- 항목: 교육 수료생 수, 누적 영상 수, 파트너 기관 수 등 (하드코딩 또는 DB에서 count)
- 영상 수는 `videos` 테이블 count 쿼리로 실시간 반영 가능
- Index 페이지 HeroSection 아래 또는 ConsultingBanner 위에 배치

### 7. 사이트 전체 통합 검색
- `src/components/layout/SearchDialog.tsx` 생성 — cmdk(Command) 다이얼로그 활용
- Header에 검색 아이콘 추가, 클릭 시 다이얼로그 오픈 (Ctrl+K 단축키)
- 검색 대상: videos (title, summary), news (title, summary), blog_posts (title, summary)
- 3개 테이블에 `ilike` 검색 후 카테고리별 그룹핑하여 결과 표시
- 결과 클릭 시 해당 상세 페이지로 이동

---

### 변경 파일 요약

| 작업 | 파일 |
|------|------|
| FAQ | `src/pages/ContactSelect.tsx` |
| 로고 슬라이더 | `src/components/home/PartnerLogosSection.tsx` (신규), `src/pages/Index.tsx` |
| 스크롤 버튼 | `src/components/layout/ScrollToTopButton.tsx` (신규), `src/components/layout/Layout.tsx` |
| 공유 버튼 | `src/components/shared/ShareButtons.tsx` (신규), `VideoDetail.tsx`, `NewsDetail.tsx`, `BlogDetail.tsx` |
| 주간 랭킹 | `src/components/home/WeeklyRankingSection.tsx` (신규), `src/pages/Index.tsx` |
| 카운터 | `src/components/home/StatsCounter.tsx` (신규), `src/pages/Index.tsx` |
| 통합 검색 | `src/components/layout/SearchDialog.tsx` (신규), `src/components/layout/Header.tsx` |

### 구현 순서
1. ScrollToTopButton (독립적, 간단)
2. FAQ 섹션 (ContactSelect 수정)
3. 공유 버튼 컴포넌트 + 각 상세 페이지 연동
4. 통합 검색 다이얼로그 + Header 연동
5. 카운터 애니메이션 섹션
6. 파트너 로고 슬라이더
7. 주간 랭킹 섹션

