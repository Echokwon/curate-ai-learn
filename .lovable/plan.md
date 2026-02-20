
# 메인 홈페이지에 회사 홍보 영상 추가

## 개요
메인 홈페이지의 히어로 섹션과 추천영상 탭 사이에 KAEC 홍보 영상 섹션을 새로 추가합니다.

## 배치 위치

```text
+---------------------+
|    HeroSection      |
+---------------------+
|  CompanyVideoSection |  <-- 새로 추가
+---------------------+
|  RecommendationTabs  |
+---------------------+
|       ...           |
+---------------------+
```

## 구현 내용

### 1. 영상 파일 복사
- 업로드된 MP4 파일을 `public/videos/kaec-intro.mp4`로 복사하여 정적 파일로 제공

### 2. 새 컴포넌트 생성: `CompanyVideoSection`
- 파일: `src/components/home/CompanyVideoSection.tsx`
- 깔끔한 섹션 레이아웃 (배경: 밝은 톤)
- 섹션 제목: "KAEC를 소개합니다" 또는 유사 문구
- HTML5 `<video>` 태그로 영상 재생
  - controls 속성 포함 (재생/일시정지/볼륨 등)
  - poster 이미지 (선택사항)
  - 자동재생 안 함 (사용자가 직접 재생)
  - 최대 너비 제한으로 깔끔한 비율 유지
- 반응형: 모바일에서도 영상이 화면 너비에 맞게 조정

### 3. Index 페이지 수정
- `src/pages/Index.tsx`에서 `HeroSection` 바로 아래에 `CompanyVideoSection` 추가

## 기술 세부사항

- 영상은 `public/` 폴더에 두어 빌드 최적화 없이 직접 서빙 (MP4 파일은 번들링 불필요)
- `<video>` 태그 사용으로 외부 의존성 없이 구현
- 둥근 모서리, 그림자 등 기존 디자인 시스템과 일관된 스타일 적용
