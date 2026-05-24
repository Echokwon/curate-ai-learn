
# 라이브 강의 기능 구현 계획 (YouTube Live 기반)

## 1. 데이터베이스 (Supabase)

`live_settings` 테이블 신규 생성 (단일 행 운영)
- `is_live` (boolean) — 라이브 ON/OFF
- `title` (text) — 라이브 제목
- `embed_url` (text) — YouTube Live 임베드 URL
- `notice` (text) — 공지 문구
- `started_at`, `ended_at` (timestamptz)
- `vod_video_id` (uuid, nullable) — 종료 후 기존 `videos` 레코드 연결

**RLS 정책**:
- SELECT: 로그인 회원(`auth.uid() IS NOT NULL`)
- INSERT/UPDATE/DELETE: admin만

## 2. 인증 가드

`src/components/auth/RequireAuth.tsx` 신규 (RequireAdmin 패턴 차용)
- 비로그인 시 `/auth`로 리다이렉트
- 로딩 중 스켈레톤 표시

## 3. `/live-class` 페이지

`src/pages/LiveClass.tsx`
- **라이브 ON**: 빨간 LIVE 배너 + 제목 + 공지 + 16:9 iframe + 회원 전용 안내
- **라이브 OFF + VOD 있음**: VOD 카드 노출 (또는 `/video/:id` 자동 이동 옵션)
- **라이브 OFF + VOD 없음**: "예정된 라이브가 없습니다" 안내

App.tsx에 `<Route path="/live-class" element={<RequireAuth><LiveClass /></RequireAuth>} />` 추가

## 4. 관리자 CMS

`src/components/cms/LiveManager.tsx` 신규
- ON/OFF 스위치
- 제목, YouTube URL, 공지 입력
- "VOD로 전환" — 기존 videos 선택 모달
- `CmsDashboard.tsx`에 "라이브 강의" 탭 추가

## 5. 전역 라이브 알림 팝업

`src/components/live/LiveNotificationDialog.tsx`
- `useAuth`로 로그인 회원만 표시
- `useLiveSettings` 훅 + Supabase Realtime 구독
- "시청하기" → `/live-class` 이동
- "오늘 그만 보기" → localStorage `live-dismissed-{YYYY-MM-DD}` 저장
- `Layout.tsx` + `BranchLayout.tsx`에 마운트

## 6. 네비게이션 메뉴 추가

- `Header.tsx`, `BranchHeader.tsx`, `BottomDock.tsx`에 "라이브 강의" 메뉴 추가
- `is_live=true`일 때 빨간 점 뱃지 표시

## 7. 분석 트래킹

`useAnalytics`에 `trackLiveView()` 추가 — `/live-class` 진입 시 기록

## 작업 순서

1. `live_settings` 마이그레이션 (RLS 포함)
2. `RequireAuth` 가드 + `useLiveSettings` 훅
3. `/live-class` 페이지
4. CMS LiveManager + 탭 등록
5. LiveNotificationDialog + Layout 마운트
6. 헤더/도크 메뉴 + LIVE 뱃지

## 운영 가이드 (참고)

- YouTube Studio에서 라이브 시작 → "일부 공개"로 설정
- 임베드 URL 형식: `https://www.youtube.com/embed/{VIDEO_ID}`
- 라이브 종료 후 동일 영상이 자동 VOD화 → 기존 영상 등록 플로우로 추가하여 `vod_video_id` 연결
- 추후 보안 강화 필요 시 `embed_url`만 Cloudflare Stream/Mux URL로 교체

승인 후 구현 시작합니다.
