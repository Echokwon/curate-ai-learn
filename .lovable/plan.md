

## Multiplayer Neon Snake → AI 체험관 등록

### 문제

이 게임은 **서버 기반 멀티플레이어** 구조입니다 (Express + Socket.io + Three.js + SQLite). AI 체험관은 **iframe 내 단일 React 컴포넌트**만 실행할 수 있어서, 서버 코드를 그대로 넣을 수 없습니다.

### 해결 방법: 싱글플레이어 버전으로 변환

서버 로직(게임 루프, 충돌 판정, orb 생성)을 클라이언트 사이드로 옮기고, 다른 플레이어는 AI 봇으로 대체하는 **싱글플레이어 네온 스네이크 게임**을 만들어 등록합니다.

### 구현 내용

**1. 새 게임 컴포넌트 작성** — 단일 파일, Canvas 2D 기반

- 원본의 게임 상수 그대로 사용 (WORLD_SIZE, BASE_SPEED, BOOST_SPEED, TURN_SPEED 등)
- 플레이어 조작: 방향키(←→) 또는 A/D로 회전, Space로 부스트
- orb 수집 → 스네이크 길이 증가 + 점수
- AI 봇 3~4마리가 자동으로 orb를 추적하며 이동
- 네온 스타일 그래픽: 어두운 배경 + 발광 효과 (glow)
- 리더보드 표시
- 충돌 시 사망 → 재시작

**2. CMS에 등록**

- `ai_demos` 테이블에 title: "Multiplayer Neon Snake", description, content(게임 코드) 삽입
- 체험관 목록에서 바로 플레이 가능

### 기술 제약 준수

- Three.js 사용 불가 → **Canvas 2D**로 네온 효과 구현 (shadowBlur + 발광색)
- Socket.io 불가 → 로컬 AI 봇으로 대체
- 외부 라이브러리 없음, 단일 `export default function App()` 컴포넌트
- inline 스타일 사용

### 수정 파일

| 파일 | 작업 |
|------|------|
| `src/pages/AiPlaygroundWrite.tsx` | 변경 없음 (CMS로 직접 등록) |

게임 코드는 CMS의 콘텐츠 필드에 직접 입력하는 방식이 아닌, **코드에서 직접 `ai_demos` 테이블에 insert하는 시드 스크립트** 또는 **AiPlaygroundWrite 페이지에서 관리자가 붙여넣기**로 등록합니다. 구현 시 게임 코드를 완성한 뒤 체험관 write 페이지에서 등록하면 됩니다.

