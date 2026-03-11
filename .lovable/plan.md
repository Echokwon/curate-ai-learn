

## 메인 화면 & 콘텐츠 탐색 구조 개선

7가지 피드백을 반영하여 기존 UI 톤앤매너를 유지하면서 정보 구조를 개선합니다.

---

### 1. HeroSection 개선 — 사이트 목적 명확화

**파일**: `src/components/home/HeroSection.tsx`

- 기존 "AI 공부, 뭐부터 해야지?" 헤드라인 위에 **한 줄 슬로건** 추가:
  `"AI를 배우고, 체험하고, 실무에 활용하는 교육 플랫폼"`
- 기존 서브헤딩을 슬로건과 중복되지 않게 간결하게 조정
- 난이도 선택 + AI 활용 능력 테스트 버튼은 그대로 유지 (핵심 기능 강조 역할)

---

### 2. 새 컴포넌트: ValueCardsSection — 사용자 혜택 카드

**파일**: `src/components/home/ValueCardsSection.tsx` (신규)

히어로 바로 아래에 3~4개의 가치 카드를 배치. 아이콘 + 제목 + 짧은 설명 구성.

| 아이콘 | 제목 | 설명 | 링크 |
|--------|------|------|------|
| 🧠 Brain | 내 AI 수준 진단 | AI 활용 능력을 테스트해보세요 | /ai-assessment.html |
| 📚 BookOpen | 맞춤 학습 로드맵 | 수준별 체계적 AI 학습 | /roadmap |
| 🛠 Wrench | AI 도구 가이드 | 실무에 바로 쓰는 AI 도구 | /ai-tools-guide |
| 🎮 Play | 직접 체험하기 | AI를 직접 써보는 플레이그라운드 | /ai-playground |

- 모바일: 2열 그리드, 데스크톱: 4열
- 기존 디자인 톤 유지 (카드 border, rounded-xl, 호버 효과)
- 각 카드 클릭 시 해당 페이지로 이동

---

### 3. 새 컴포넌트: TopicCategoriesSection — 주제별 탐색

**파일**: `src/components/home/TopicCategoriesSection.tsx` (신규)

RecommendationTabs 아래에 **주제별 빠른 탐색** 섹션 추가.

카테고리 칩/카드:
- AI 기초, 챗봇 활용, 이미지/영상 생성, 업무 활용, 교육 활용, 부모를 위한 AI

각 칩 클릭 시 `/categories` 페이지로 이동하면서 해당 태그가 필터로 적용되도록 query parameter 전달 (예: `/categories?tool=ChatGPT`).

- 아이콘 + 라벨의 가로 스크롤 또는 그리드 형태
- "부모를 위한 AI" 카테고리를 자연스럽게 포함 (피드백 #6 반영)

---

### 4. Categories 페이지 — 주제 카테고리 연동

**파일**: `src/pages/Categories.tsx`

- URL query parameter (`?topic=부모를위한AI`) 읽어서 초기 필터 상태에 반영
- 기존 purposeTags에 추가하거나 별도 topic 매핑으로 처리

**파일**: `src/components/category/TagFilter.tsx` / `src/data/dummyVideos.ts`

- purposeTags 또는 toolTags에 "부모/교육" 관련 태그 추가 고려 (DB 태그와 매칭 필요)

---

### 5. 검색 UX 개선

**파일**: `src/components/layout/SearchDialog.tsx`

- `CommandEmpty` 메시지 개선:
  - 결과 없을 때: "검색 결과가 없습니다. 다른 키워드로 검색해보세요." + "카테고리에서 직접 찾아보기 →" 링크 추가
  - 로딩 중: 스피너 아이콘 + "검색 중..." 텍스트
- 2글자 미만일 때 안내 문구를 더 친절하게 변경

---

### 6. Index 페이지 섹션 순서 재배치

**파일**: `src/pages/Index.tsx`

현재 → 변경 후:

```text
HeroSection (목적 명확화 + 난이도 선택 + AI 테스트)
ValueCardsSection (NEW - 가치 카드 4개)
RecommendationTabs (KAEC PICK / AI 추천)
TopicCategoriesSection (NEW - 주제별 탐색)
WeeklyRankingSection (인기 콘텐츠)
StatsCounter (성과)
ConsultingBanner (CTA)
SponsoredHomeSection
PartnerLogosSection
NewsletterSection
```

- DifficultySection 제거 (히어로의 난이도 버튼 + 로드맵 페이지와 역할 중복)
- 핵심 기능(테스트, 추천, 주제 탐색)이 상단에 집중되도록 배치

---

### 7. 전체 디자인 원칙

- 기존 gradient-navy, accent(mint), 카드 스타일 모두 유지
- 신규 컴포넌트도 동일한 container-kaec, 동일한 spacing 패턴 사용
- 모바일 반응형 (2열 그리드 → 4열) 일관 적용

---

### 수정 파일 요약

| 파일 | 작업 |
|------|------|
| `src/components/home/HeroSection.tsx` | 슬로건 추가, 서브헤딩 조정 |
| `src/components/home/ValueCardsSection.tsx` | 신규 — 가치 카드 4개 |
| `src/components/home/TopicCategoriesSection.tsx` | 신규 — 주제별 탐색 |
| `src/pages/Index.tsx` | 섹션 순서 재배치, DifficultySection 제거 |
| `src/components/layout/SearchDialog.tsx` | 검색 결과 없음 UX 개선 |
| `src/pages/Categories.tsx` | URL query parameter로 초기 필터 연동 |

