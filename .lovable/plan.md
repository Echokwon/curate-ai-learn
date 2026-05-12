# 사이트 전체 라이트 테마 전환 계획

기존 다크(#1A1F2E) 기반 UI를 **웜 아이보리(#F8F6F1) + 골드(#B8923A)** 라이트 톤으로 통일합니다. 컴포넌트마다 색을 갈아끼우는 대신, **디자인 토큰(`index.css`) 한 곳을 바꿔 전역에 반영**하는 방식이 안전하고 변경 최소화에 유리합니다.

---

## 1. 컬러 팔레트 (디자인 토큰)

`src/index.css`의 `:root` HSL 토큰을 새 라이트 팔레트로 재정의합니다.

| 역할 | 값 | 용도 |
|---|---|---|
| `--background` | `40 33% 96%` (#F8F6F1) | 전체 페이지 배경 (웜 아이보리) |
| `--foreground` | `222 28% 14%` (#1A1F2E) | 메인 텍스트 |
| `--card` | `0 0% 100%` (#FFFFFF) | 카드/서피스 |
| `--card-foreground` | `222 28% 14%` | 카드 텍스트 |
| `--primary` | `40 53% 47%` (#B8923A) | 골드 — 주요 CTA |
| `--primary-foreground` | `0 0% 100%` | 골드 위 텍스트 |
| `--secondary` | `42 28% 92%` (#F0EBDC) | 보조 면 |
| `--muted` | `42 25% 94%` | 약한 면 |
| `--muted-foreground` | `222 12% 42%` (#5A6478) | 서브 텍스트 |
| `--accent` | `40 53% 47%` (골드) | 강조 — 기존 mint 자리 |
| `--border` | `38 25% 86%` (#E8E2D2) | 보더 |
| `--input` | `38 25% 86%` | 폼 |
| `--ring` | `40 53% 47%` | 포커스 링 |
| `--gold` | `40 53% 47%` | 기존 gold 유틸 |
| `--navy` / `--navy-light` | 골드 톤으로 재매핑 (`gradient-navy` 호환) | 기존 그라디언트 자동 변환 |

추가:
- `--gradient-warm: linear-gradient(135deg, #F8F6F1 0%, #FFFFFF 100%)`
- `--shadow-warm: 0 10px 30px -10px hsl(40 53% 47% / 0.15)`

`.dark` 블록은 유지하되 사용 안 함(이미 라이트 모드 강제). 다만 토큰값을 라이트와 동일하게 맞춰 의도치 않은 다크 잔존을 방지.

## 2. 전역 유틸 클래스 정리 (`index.css`)

- `.gradient-navy` → 골드 톤 라이트 그라디언트로 재정의 (`linear-gradient(135deg, #FFFFFF, #F8F6F1)` + 골드 ambient). 히어로 등 다수 페이지가 이 클래스를 그대로 쓰므로 **클래스명은 유지하고 내용만 교체** → 컴포넌트 코드 변경 0건.
- `.gradient-mint` → 골드 그라디언트로 재정의.
- `.glass-dark` → 라이트 글래스(`hsla(0,0%,100%,0.7)` + blur 12px)로 재정의.
- 기존 `text-white`/`bg-white`/`bg-black` 등 하드코딩 색상 제거는 **이번 범위에서 제외** (전체 컴포넌트 리팩토링은 작업량 폭증). 대신 `.gradient-navy` 등 컨테이너 배경이 밝아지면서 텍스트 가독성 문제 발생 부분만 핀포인트 보정.

## 3. 핀포인트 컴포넌트 보정

토큰 교체로 90% 자동 반영되지만, **흰 배경 위에서 흰 텍스트가 깨지는 곳**만 수동 보정:

1. `src/components/home/HeroSection.tsx` — `text-white`, `text-white/60`, `border-white/20`을 `text-foreground`, `text-muted-foreground`, `border-border`로 교체
2. `src/pages/BranchPage.tsx` — 다크 배경 가정한 텍스트 클래스 보정
3. `src/components/layout/Header.tsx` / `BranchHeader.tsx` — 헤더 배경/텍스트가 다크 가정이면 라이트 보정
4. `src/components/layout/Footer.tsx` — 동일
5. `src/components/layout/BottomDock.tsx` — '다크 글래스모피즘' 메모 있음 → **유지 가능**(라이트 배경 위 다크 dock도 미관상 OK). 사용자 피드백 후 결정.
6. `src/pages/Index.tsx` — 이전 plan.md의 라이트 변환 사항 반영 (이미 일부 진행되었으면 토큰 교체로 통일)
7. `src/pages/PromptLibrary.tsx` — 메모상 'Dark theme grid' → 라이트로 전환 시 별도 작업. 이번 범위에 포함하되 카드 배경만 화이트, 강조는 골드.

## 4. 스코프에서 제외하는 것

- TipTap 에디터 내부 스타일, Blog prose 스타일은 이미 라이트 친화적 → 변경 없음
- AI Playground iframe 내부(독립 HTML) → 변경 없음
- CMS 대시보드 색상 → shadcn 토큰 사용 중이라 자동 반영
- 비즈니스 로직, 라우팅, 데이터 — 변경 없음

## 5. 검증 절차

토큰 교체 후 주요 화면을 빠르게 점검:
- `/` (랜딩)
- `/suji`, `/ulsan` (지점)
- `/courses`, `/news`, `/blog`, `/radio`
- `/auth`, `/mypage`
- `/cms` (관리자)

각 화면에서 ① 흰 배경 위 흰 텍스트, ② 골드 위 골드 텍스트, ③ 보더 사라짐 — 3가지만 체크하고 발견 시 즉시 보정.

## 6. 메모리 업데이트

작업 완료 후 `mem://index.md` Core 갱신:
- Palette: `#F8F6F1` (warm ivory) / `#B8923A` (gold) / `#1A1F2E` (text)
- 기존 'Dark Grey' 표기 제거

---

## 기술 메모 (개발자용)

```text
변경 파일 추정:
  src/index.css                              [핵심 - 토큰 + 유틸 재정의]
  tailwind.config.ts                         [필요 시 gold shade 추가]
  src/components/home/HeroSection.tsx        [text-white 보정]
  src/pages/BranchPage.tsx                   [텍스트 색 보정]
  src/components/layout/Header.tsx           [헤더 보정]
  src/components/layout/BranchHeader.tsx     [헤더 보정]
  src/components/layout/Footer.tsx           [푸터 보정]
  src/pages/PromptLibrary.tsx                [다크→라이트]
  (그 외는 토큰만으로 자동 반영, 검증 후 추가 보정)

원칙:
  - 토큰 우선, 컴포넌트 색 하드코딩 신규 추가 금지
  - HSL 형식 유지
  - .dark 블록은 라이트와 동일값으로 맞춰 충돌 방지
```

승인하시면 이 순서대로 진행합니다.