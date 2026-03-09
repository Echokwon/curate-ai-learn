

## 구현 계획: AI 뉴스 월별 아카이브 + 영상 즐겨찾기/나중에 보기

### 1. AI 뉴스 카테고리별 아카이브 (월별 모아보기)

**News 페이지에 "아카이브" 탭 추가:**
- 기존 4개 탭(오늘의 핵심, 주간 정리, 툴/업데이트, CEO 칼럼) 옆에 "아카이브" 탭 추가
- 아카이브 탭 선택 시: 월별 셀렉터(YYYY년 MM월) + 주제 필터로 뉴스를 그룹핑
- `news` 테이블의 `published_at`과 `topic` 컬럼을 활용하여 월별/카테고리별 필터링
- DB 변경 없음 — 기존 스키마로 충분

**변경 파일:**
- `src/data/dummyNews.ts` — `NewsTab` 타입에 `'archive'` 추가
- `src/pages/News.tsx` — 아카이브 탭 UI, 월별 셀렉터, 카테고리별 그룹 렌더링
- `src/components/news/NewsFilters.tsx` — 아카이브 모드일 때 월 선택 드롭다운 추가

---

### 2. 영상 "나중에 보기" / "즐겨찾기" 기능

**DB:** `user_video_saves` 테이블 이미 존재 (user_id, video_id, save_type with 'watch_later'/'favorite', RLS 설정 완료)

**새 파일:**
- `src/hooks/useSavedVideos.ts` — 저장 상태 조회, 토글(추가/삭제) 뮤테이션 훅

**영상 카드/상세에 버튼 추가:**
- `src/components/video/VideoCard.tsx` — 호버 시 북마크/하트 아이콘 오버레이
- `src/pages/VideoDetail.tsx` — 제목 아래에 "나중에 보기" / "즐겨찾기" 토글 버튼
- 비로그인 시 클릭하면 로그인 페이지로 이동

---

### 3. 마이페이지에 저장 영상 탭 추가

**변경 파일:**
- `src/pages/MyPage.tsx` — 기존 프로필/학습설정 카드 아래에 탭 2개 추가:
  - "즐겨찾기" 탭: `save_type='favorite'`인 영상 목록
  - "나중에 보기" 탭: `save_type='watch_later'`인 영상 목록
- 각 탭에서 `useSavedVideos` 훅으로 영상 목록 fetch → `VideoCard`로 그리드 렌더링
- 저장된 영상이 없을 때 빈 상태 안내 메시지

---

### 구현 순서
1. `useSavedVideos` 훅 생성
2. 영상 카드/상세 페이지에 저장 버튼 추가
3. 마이페이지에 저장 영상 섹션 추가
4. 뉴스 아카이브 탭 구현

