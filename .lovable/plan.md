

## KAEC 라디오 페이지 구현 계획

### 개요
오디오/영상 콘텐츠 허브 페이지(`/radio`). 5개 채널 탭, 유튜브 embed + RSS 팟캐스트 연동, 전역 미니 플레이어.

### 새로 생성할 파일

**1. `src/pages/Radio.tsx`** — 메인 라디오 페이지
- 다크 테마 강제 적용 (배경 `#0f1117`, 보라/파란 그라디언트 포인트)
- 시간대별 추천 배너 (오전/오후/저녁)
- 5개 채널 탭 (가로 스크롤, 모바일 대응)
- 탭별 콘텐츠 렌더링

**2. `src/components/radio/RadioChannelTabs.tsx`** — 채널 탭 UI
- 가로 스크롤 가능한 탭 바, 아이콘 + 라벨
- 채널: AI 브리핑, 에듀 토크, 집중 모드, AI 라이프, 힐링 채널

**3. `src/components/radio/YoutubeChannel.tsx`** — 유튜브 embed 채널
- AI 브리핑 / 집중 모드 / 힐링 채널용
- 하드코딩된 유튜브 영상 ID 리스트를 카드 그리드로 표시
- 클릭 시 미니 플레이어에 영상 로드

**4. `src/components/radio/PodcastChannel.tsx`** — RSS 팟캐스트 채널
- 에듀 토크 / AI 라이프용
- `api.rss2json.com`으로 RSS 파싱, `@tanstack/react-query`로 캐싱
- 에피소드 카드: 썸네일, 제목, 날짜, 재생 버튼

**5. `src/components/radio/MiniPlayer.tsx`** — 하단 고정 미니 플레이어
- 현재 재생 콘텐츠 제목 + 재생/일시정지 버튼
- 유튜브: iframe(숨김) + YouTube IFrame API로 제어
- 팟캐스트: HTML5 `<audio>` 태그로 재생
- sticky bottom, BottomDock 위에 배치

**6. `src/contexts/RadioPlayerContext.tsx`** — 전역 플레이어 상태
- React Context로 현재 재생 콘텐츠, 재생 상태 관리
- `App.tsx`에서 Provider 감싸서 페이지 이동 시에도 유지

### 수정할 파일

| 파일 | 변경 내용 |
|------|-----------|
| `src/App.tsx` | RadioPlayerProvider 감싸기, `/radio` 라우트 추가 |
| `src/components/layout/Layout.tsx` | MiniPlayer 컴포넌트 추가 |
| `src/components/layout/Header.tsx` | 네비게이션에 "KAEC 라디오" 링크 추가 |

### 기술 상세

- **RSS 파싱**: `fetch("https://api.rss2json.com/v1/api.json?rss_url=...")` → useQuery로 캐싱
- **미니 플레이어 유지**: Context를 BrowserRouter 바깥(App 최상위)에 배치, Layout 내 MiniPlayer 렌더링
- **다크 테마**: 라디오 페이지만 인라인 스타일로 다크 배경 적용 (전역 테마 변경 없음)
- **모바일**: 탭 가로 스크롤 `overflow-x-auto`, 그리드 1열→2열 반응형

### 데이터 (하드코딩)
- 유튜브 채널별 대표 영상 ID 5~8개씩
- RSS URL 2~3개 (한국 AI/교육 관련 팟캐스트)
- DB 변경 없음

