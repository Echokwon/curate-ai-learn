

# CMS 대시보드에 "유저 관리" 탭 추가

## 개요
기존 CMS 대시보드의 탭(영상/뉴스/가이드/실적/스폰서)에 "유저 관리" 탭을 추가하여 가입된 모든 유저 목록과 역할 관리 기능을 통합합니다. 이미 `UserManagement` 컴포넌트가 존재하므로 이를 활용합니다.

## 수정 파일

### `src/pages/CmsDashboard.tsx`
1. **mainTab 타입에 `"users"` 추가**: `"videos" | "news" | "records" | "sponsors" | "blog" | "users"`
2. **TabsList를 6열로 변경**: `grid-cols-5` → `grid-cols-6`
3. **새 TabsTrigger 추가**: `<Users />` 아이콘 + "유저 관리"
4. **새 TabsContent 추가**: `<UserManagement />` 컴포넌트 렌더링
5. **import 추가**: `Users` (lucide-react), `UserManagement` 컴포넌트
6. **통계 카드에 유저 수 카드 추가**: profiles 테이블에서 총 유저 수를 조회하여 표시

### `src/components/admin/UserManagement.tsx`
- 현재 컴포넌트는 이미 유저 목록 + 관리자 토글 기능을 갖추고 있어 그대로 활용
- 가입일(`created_at`) 표시를 추가하여 더 유용한 정보 제공
- 검색 기능 추가 (이름으로 유저 필터링)
- profiles 쿼리에 `created_at` 필드 추가

## 구현 상세

### CmsDashboard 변경사항
- `Users` 아이콘을 lucide-react에서 import
- `UserManagement`를 `@/components/admin/UserManagement`에서 import
- TabsList 6열 그리드, 마지막에 "유저 관리" 탭
- TabsContent에서 `<UserManagement />` 렌더

### UserManagement 개선사항
- 검색 Input 추가 (display_name 기준 필터)
- 각 유저 카드에 가입일 표시 (`created_at` from profiles)
- 전체 유저 수 / 관리자 수 상단 요약 표시

