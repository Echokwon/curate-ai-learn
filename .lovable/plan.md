

## 한국AI에듀센터 전면 재구성 — 지점 선택 랜딩 + 수지점/울산점 분리

### 구조 개요

```text
/           → 지점 선택 랜딩 (수지점 | 울산점)
/suji       → 수지점 메인 페이지 (기존 콘텐츠 기반)
/ulsan      → 울산점 메인 페이지 (동일 구조, 텍스트만 변경)
/services   → 전체 서비스 허브 (유지)
```

---

### 1. 브랜드 일괄 변경

- "울산AI에듀센터" → "한국AI에듀센터" (모든 파일)
- 영문명: "Korea AI Education Center"
- `index.html` 메타 태그 업데이트
- Footer 슬로건·연락처를 본사 기준으로 변경

### 2. 새 메인 페이지 (`src/pages/Index.tsx`)

풀스크린 다크 네이비 배경의 지점 선택 랜딩:

- 상단 중앙: "한국AI에듀센터" 로고 + 슬로건
- 좌/우 50:50 분할 카드:
  - **수지점** → `/suji` 이동 (호버 시 골드 글로우)
  - **울산점** → `/ulsan` 이동
- 각 카드에 지점명 + 한 줄 소개
- 골드 포인트 `#C9A84C` 사용
- Layout(Header/Footer) 없이 독립 페이지

### 3. 지점 페이지 컴포넌트 (`src/pages/BranchPage.tsx`)

수지점/울산점 공용 컴포넌트. `branch` prop으로 분기:

| 섹션 | 구현 |
|------|------|
| Hero | "한국AI에듀센터 {지점명}" + 다크 네이비 배경 |
| 과정 카드 | 수지: CEO/실무/기업교육/강사양성, 울산: CEO/실무/차세대리더/기업교육 |
| AI 뉴스 | 기존 `NewsSummarySection` 재활용 |
| 교육 실적 | 기존 `useVisibleEducationRecords` 훅 활용 |
| 수강 신청 CTA | 기존 `EnrollmentSection` 재활용 |

### 4. 지점 전용 Header (`src/components/layout/BranchHeader.tsx`)

- 좌측: "← 지점 선택" 버튼 (/ 로 이동)
- 중앙: 로고 + 지점명
- 메뉴: 홈(/) / 과정소개 / AI뉴스 / 교육실적 / 문의하기
- 기존 인증·검색·테마 기능 유지

### 5. 지점 전용 Layout (`src/components/layout/BranchLayout.tsx`)

`BranchHeader` + `Footer`를 감싸는 레이아웃 컴포넌트.

### 6. 라우팅 (`src/App.tsx`)

```text
/        → Index (지점 선택 랜딩)
/suji    → BranchPage (branch="suji")
/ulsan   → BranchPage (branch="ulsan")
/services → ServicesHub (유지)
기존 라우트 전부 유지
```

### 7. Footer 업데이트

- 브랜드: "한국AI에듀센터"
- 양 지점 연락처 표시

### 수정 파일

| 파일 | 작업 |
|------|------|
| `index.html` | 메타 태그 "한국AI에듀센터"로 변경 |
| `src/pages/Index.tsx` | 지점 선택 랜딩 페이지로 교체 |
| `src/pages/BranchPage.tsx` | 신규 — 지점 공용 메인 페이지 |
| `src/components/layout/BranchHeader.tsx` | 신규 — 지점 전용 헤더 |
| `src/components/layout/BranchLayout.tsx` | 신규 — 지점 전용 레이아웃 |
| `src/components/layout/Header.tsx` | 브랜드명 변경 |
| `src/components/layout/Footer.tsx` | 브랜드명 + 지점 정보 변경 |
| `src/App.tsx` | `/suji`, `/ulsan` 라우트 추가 |
| 기타 60+ 파일 | "울산AI에듀센터" → "한국AI에듀센터" 텍스트 교체 |

