

# AI 가이드 블로그 에디터 이미지 리사이즈 기능 추가

## 현재 문제
블로그 글 작성 시 이미지를 삽입하면 크기 조절이 불가능합니다. 기본 TipTap Image 확장만 사용 중이라 이미지가 고정 크기로 들어가고, 드래그로 크기를 바꾸거나 정렬을 변경할 수 없습니다.

## 해결 방안
`tiptap-extension-resize-image` 패키지를 설치하여 이미지 드래그 리사이즈 기능을 추가합니다. 이 패키지는 이미지 모서리를 드래그하여 자유롭게 크기를 조절할 수 있게 해줍니다.

## 변경 사항

### 1. 패키지 설치
- `tiptap-extension-resize-image` 추가

### 2. BlogRichEditor.tsx 수정
- 기존 `@tiptap/extension-image` 대신 `tiptap-extension-resize-image`의 `ImageResize`로 교체
- 이미지 삽입 시 자동으로 리사이즈 핸들이 표시됨

### 3. CSS 스타일 보완 (index.css)
- 에디터 내 이미지 리사이즈 핸들 스타일 추가
- 이미지 선택 시 테두리 표시
- 드래그 커서 스타일 적용

---

### 기술 상세

**BlogRichEditor.tsx 핵심 변경:**
```text
// 변경 전
import Image from '@tiptap/extension-image';
Image.configure({ HTMLAttributes: { class: 'blog-image' } })

// 변경 후
import ImageResize from 'tiptap-extension-resize-image';
ImageResize
```

**index.css 추가 스타일:**
- `.ProseMirror img` 에 cursor, transition 속성 추가
- 리사이즈 핸들 시각적 피드백 스타일

이 변경으로 이미지를 클릭하면 모서리에 리사이즈 핸들이 나타나고, 드래그하여 자유롭게 크기를 조절할 수 있게 됩니다.

