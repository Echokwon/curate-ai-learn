

# 리치 텍스트 에디터 업그레이드

## 현재 상태
BlogRichEditor는 이미 TipTap 기반으로 다음 기능을 지원합니다:
- 굵게/기울임/밑줄/취소선
- 제목 (H1~H3)
- 텍스트 정렬 (좌/중/우)
- 목록 (순서/비순서)
- 인용구
- 링크/이미지 업로드
- 이미지 드래그 리사이즈
- Ctrl+V 이미지 붙여넣기

## 추가할 기능

### 1. 텍스트 색상 / 배경색
- TipTap `@tiptap/extension-color` + `@tiptap/extension-text-style` 설치
- TipTap `@tiptap/extension-highlight` 설치 (배경색)
- 툴바에 컬러 피커 드롭다운 추가 (프리셋 색상 팔레트)

### 2. 글자 크기 조절
- TipTap `@tiptap/extension-text-style` (위에서 이미 설치) 활용
- 커스텀 FontSize 확장 생성 (TipTap에 내장 fontSize 확장이 없으므로)
- 툴바에 글자 크기 셀렉트 드롭다운 추가 (12px ~ 36px)

### 3. 코드블록
- StarterKit에 이미 `codeBlock` 포함되어 있음
- 툴바에 코드블록 버튼 추가

### 4. 문단 간격 조절
- 커스텀 CSS로 문단 간격 옵션 제공 (좁게/보통/넓게)
- 또는 빈 줄 삽입 버튼

### 5. 이미지 정렬 (좌/우/중앙)
- 이미지 선택 시 정렬 옵션 (기존 TextAlign이 이미지에는 미적용)
- ImageResize 확장에 data-align 속성 활용 + CSS

## 구현 계획

### 파일 변경

**새 패키지 설치:**
- `@tiptap/extension-color`
- `@tiptap/extension-text-style`
- `@tiptap/extension-highlight`

**수정 파일:**
- `src/components/blog/BlogRichEditor.tsx` - 에디터 확장 추가 및 툴바 UI 확장

### 툴바 레이아웃 (2줄 구성)

```text
[실행취소][다시실행] | [H1][H2][H3] | [굵게][기울임][밑줄][취소선] | [왼쪽][가운데][오른쪽]
[글자크기 v] | [글자색 v][배경색 v] | [목록][번호][인용구][코드블록] | [링크][이미지]
```

### 기술 세부사항

1. **FontSize 커스텀 확장**: `@tiptap/extension-text-style`을 기반으로 `fontSize` 스타일 속성을 처리하는 커스텀 확장 생성
2. **컬러 피커**: Popover + 프리셋 컬러 그리드 (8~12색) 방식으로 구현, 외부 컬러 피커 라이브러리 없이 처리
3. **코드블록**: StarterKit에 내장된 codeBlock 활용, 버튼만 툴바에 추가
4. **문단 간격**: 에디터 prose 클래스에 spacing 변수 적용 + 툴바에 간격 토글 버튼
5. **이미지 정렬**: TextAlign types에 'image' 추가 시도, 또는 커스텀 CSS로 처리
6. **반응형**: 툴바가 모바일에서 줄바꿈되도록 `flex-wrap` 유지
7. **DB 변경 없음**: 기존 `content` 컬럼에 HTML로 저장하는 구조 유지

