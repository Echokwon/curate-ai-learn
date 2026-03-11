

## 모바일 카테고리 필터 태그 개선

### 문제
모바일에서 카테고리 페이지의 필터 태그들(목적 4개, 직업 5개, 도구 8개 등)이 `flex-wrap`으로 표시되어 화면을 꽉 채우고 스크롤이 길어짐.

### 해결 방안: 모바일 최적화 태그 UI

**1. TagFilter 컴포넌트 개선**
- 모바일에서 태그 버튼 크기 축소: `text-xs`, `px-2 py-1`, `gap-1.5`
- 모바일에서 가로 스크롤 적용: `flex-nowrap overflow-x-auto` (대신 `flex-wrap`)
- 데스크톱에서는 기존 `flex-wrap` 유지

**2. Categories 페이지 개선**
- 모바일 필터 사이드바 최대 높이 제한 및 내부 스크롤 적용
- 각 필터 섹션 간격 축소

### 기술 상세

**수정 파일**: `src/components/category/TagFilter.tsx`
- `useIsMobile` 훅 사용하여 모바일/데스크톱 구분
- 모바일: `flex-nowrap overflow-x-auto pb-2` (가로 스크롤)
- 데스크톱: `flex-wrap` (기존 동작 유지)
- 모바일에서만 태그 크기 축소 (text-xs)

**수정 파일**: `src/pages/Categories.tsx`
- 필터 사이드바에 모바일에서 `max-h-[60vh] overflow-y-auto` 적용
- 필터 섹션 간격 축소 (space-y-6 → space-y-4 on mobile)

