

## 울산AI에듀센터 리브랜딩 + 메인 페이지 재구성

### 변경 범위

이 작업은 사이트 전체의 브랜드명 교체와 메인 페이지 구조를 완전히 새로 만드는 대규모 리브랜딩입니다.

---

### 1. 브랜드 텍스트 일괄 교체 (전체 파일)

65개+ 파일에서 다음을 교체:
- "KAEC" → "울산AI에듀센터" (또는 문맥에 맞게 축약)
- "한국AI에듀센터" → "울산AI에듀센터"
- "kaec" CSS 클래스명(`container-kaec`, `kaec_session_id` 등)은 기능 코드이므로 유지
- `index.html` OG 태그, title, description 업데이트
- Footer 슬로건: "울산에서 시작하는 AI 혁신"

### 2. 메인 페이지 재구성 (`src/pages/Index.tsx`)

기존 섹션 대부분 제거하고 새 구조로 교체:

```text
[Hero] 풀스크린 다크 네이비 + 골드 액센트
  - "울산AI에듀센터"
  - "울산에서 시작하는 AI 혁신"
  - CTA: "과정 살펴보기" / "입학 상담"

[과정 카드 섹션] 2x2 그리드
  - AI CEO 최고위과정
  - AI 실무 활용과정
  - AI 차세대리더과정
  - 기업 맞춤 AI교육
  각 카드: 아이콘 + 제목 + 간단 설명 + "자세히 보기"

[AI 뉴스 섹션] 기존 NewsSummarySection 재활용
  - 최신 뉴스 날짜별 리스트

[수강 신청 / 문의 섹션]
  - 연락처 정보 + 간단한 입학 상담 폼
  - 이름, 연락처, 관심 과정, 메시지

[원우회/수강생 커뮤니티 섹션]
  - 졸업생 네트워크 소개 텍스트 + 아이콘
```

### 3. 네비게이션 변경 (`Header.tsx`)

데스크톱/모바일 메뉴를 다음으로 교체:
- 홈 / 과정소개 / AI뉴스 / 원우회 / 입학신청

기존 AI 허브, 라디오, 카테고리 등 드롭다운 제거.

### 4. Footer 업데이트

- 로고 alt 텍스트 + 슬로건 변경
- 빠른 링크를 새 메뉴 구조에 맞게 변경
- 기관 연락처 정보 업데이트

### 5. 디자인 스타일 강화

- `src/index.css`에 골드 액센트 변수 추가 (`--gold: 45 93% 58%`)
- Hero 배경을 더 진한 네이비 그라디언트로 강화
- 과정 카드에 골드 보더/호버 효과

### 6. 제거 항목

- `UserTypeSection` (타겟 세분화 섹션)
- `ValueCardsSection` (기존 가치 카드)
- `TopicCategoriesSection` (주제별 탐색)
- `ContinueWatchingSection` (이어보기)
- `TopVideosSection` (인기 영상)

### 수정 파일 목록

| 파일 | 작업 |
|------|------|
| `index.html` | title, OG 태그 변경 |
| `src/pages/Index.tsx` | 메인 페이지 완전 재구성 |
| `src/components/home/HeroSection.tsx` | 새 Hero 디자인 |
| `src/components/home/CourseCardsSection.tsx` | 신규 - 과정 카드 |
| `src/components/home/EnrollmentSection.tsx` | 신규 - 수강 신청 폼 |
| `src/components/home/AlumniSection.tsx` | 신규 - 원우회 섹션 |
| `src/components/layout/Header.tsx` | 네비게이션 메뉴 변경 |
| `src/components/layout/Footer.tsx` | 브랜드 + 링크 변경 |
| `src/index.css` | 골드 액센트 색상 추가 |
| 기타 60+ 파일 | "KAEC/한국AI에듀센터" 텍스트 교체 |

