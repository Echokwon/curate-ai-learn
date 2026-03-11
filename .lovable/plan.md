

## AI 설명 페이지 배치 — 히어로 섹션에 버튼 추가

### 변경 내용

**1. `public/ai-explainer.html`** — 업로드된 HTML 파일을 public 폴더에 복사

**2. `src/components/home/HeroSection.tsx`** — AI 활용 능력 테스트 버튼 옆에 "AI란 무엇인가?" 버튼 추가

현재 구조:
```text
[🧠 AI 활용 능력 테스트 →]
```

변경 후:
```text
[🧠 AI 활용 능력 테스트 →]  [📖 AI란 무엇인가? →]
```

- 두 버튼을 `flex` + `gap`으로 가로 배열 (모바일에서는 세로 스택)
- 새 버튼은 기존 버튼과 동일한 스타일이되 `bg-accent3` 또는 ghost 스타일로 시각적 구분
- 클릭 시 `/ai-explainer.html`을 새 탭으로 열기 (ai-assessment.html과 동일 방식)
- 안내 문구도 적절히 조정: "AI가 처음이라면? AI의 기본 개념부터 알아보세요"

### 수정 파일

| 파일 | 작업 |
|------|------|
| `public/ai-explainer.html` | 업로드 파일 복사 |
| `src/components/home/HeroSection.tsx` | 버튼 추가 |

