

## 메인페이지 프리미엄 디자인 리뉴얼 계획

현재 메인페이지는 기능적으로는 충분하지만, 섹션 간 시각적 차별화가 부족하고 전체적으로 단조로운 느낌입니다. 다음과 같이 고급스러운 디자인으로 업그레이드하겠습니다.

---

### 1. Hero Section — 글래스모피즘 + 애니메이션 배경

- 현재의 단순 SVG 패턴 대신 **animated gradient orbs** (부드럽게 움직이는 그라데이션 원)을 배경에 추가
- 레벨 선택 카드에 **glassmorphism** 효과 적용 (backdrop-blur, 반투명 배경, 미세한 border)
- 타이틀에 **gradient text** 효과 (amber → mint 그라데이션)
- CTA 버튼에 **glow 효과** 추가

### 2. ValueCardsSection — 아이콘 카드 고급화

- 카드에 hover 시 **gradient border** 애니메이션 적용
- 아이콘 배경을 **gradient circle**로 변경
- 전체 섹션에 미세한 **dot grid 패턴** 배경 추가

### 3. UserTypeSection — 인터랙티브 카드

- 카드에 **좌측 컬러 액센트 바** 추가
- hover 시 카드가 살짝 기울어지는 **subtle tilt** 효과
- 아이콘에 **pulse 애니메이션** 추가

### 4. TopicCategoriesSection — 모던 그리드

- 카드에 **gradient overlay on hover** 적용
- NEW 뱃지에 **pulse glow** 애니메이션 추가

### 5. StatsCounter — 다크 글래스모피즘

- 현재 단색 배경 대신 **gradient + blur** 배경
- 각 수치에 **ring/circle progress** 느낌의 장식 추가
- 숫자에 **gradient color** 적용

### 6. PartnerLogosSection — 세련된 스크롤

- 현재 텍스트 박스 대신 **frosted glass 카드** 스타일
- 양쪽에 **fade-out gradient mask** 추가로 자연스러운 무한 스크롤

### 7. NewsletterSection — CTA 강조

- **gradient border card** 로 감싸기
- 배경에 미세한 **radial gradient glow** 추가

### 8. 공통 추가 사항

- 새로운 CSS keyframes: `float`, `pulse-glow`, `gradient-shift` 애니메이션
- 섹션 간 **subtle divider** (gradient line 또는 wave SVG)
- 전체적으로 **더 넉넉한 패딩**과 여백

---

### 변경 파일

| 파일 | 변경 내용 |
|------|-----------|
| `src/index.css` | 새 애니메이션 keyframes, 글래스모피즘 유틸리티 클래스 추가 |
| `src/components/home/HeroSection.tsx` | animated orbs 배경, glassmorphism 카드, gradient text |
| `src/components/home/ValueCardsSection.tsx` | gradient border 카드, 개선된 아이콘 스타일 |
| `src/components/home/UserTypeSection.tsx` | 액센트 바, 개선된 hover 효과 |
| `src/components/home/TopicCategoriesSection.tsx` | hover gradient, NEW 뱃지 애니메이션 |
| `src/components/home/StatsCounter.tsx` | gradient 배경, 장식 요소 |
| `src/components/home/PartnerLogosSection.tsx` | frosted glass 카드, fade mask |
| `src/components/home/NewsletterSection.tsx` | gradient border card, glow 배경 |
| `tailwind.config.ts` | 새 애니메이션 등록 |

