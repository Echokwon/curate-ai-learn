

## 모바일 메뉴 AI 허브 / About 그룹화

### 문제
모바일 메뉴에서 `allNavItems`가 모든 항목을 플랫하게 펼쳐서 보여주고 있음. 데스크톱처럼 "AI 허브", "About" 그룹으로 묶어야 함.

### 해결
모바일 메뉴에서 `allNavItems`를 단순 나열하는 대신, 섹션별로 구분하여 표시:

**`src/components/layout/Header.tsx` 모바일 메뉴 영역 수정**

1. `allNavItems.map()` 플랫 렌더링 제거
2. 대신 구조화된 렌더링:
   - `topNavItems` 개별 링크 (Home, 학습 로드맵, 카테고리, AI News)
   - **AI 허브** 섹션 헤더 + `aiHubItems` 하위 링크들 (들여쓰기)
   - KAEC 라디오 개별 링크
   - **About** 섹션 헤더 + `aboutItems` 하위 링크들 (들여쓰기)
   - 관리자 섹션 (기존 유지)

3. 그룹 헤더는 `text-xs font-semibold text-muted-foreground uppercase` 스타일, 하위 항목은 `pl-8`로 들여쓰기하여 시각적 계층 표현

