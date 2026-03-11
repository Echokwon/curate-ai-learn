

## 모바일 메뉴 AI 허브 / About 접기/펼치기 (Collapsible)

### 변경 내용

**`src/components/layout/Header.tsx`**

"AI 허브"와 "About" 섹션 헤더를 클릭하면 하위 항목들이 토글되도록 `Collapsible` 컴포넌트 적용:

1. `@radix-ui/react-collapsible`의 `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` import
2. `ChevronDown` 아이콘을 헤더 옆에 추가하여 열림/닫힘 상태 표시 (회전 애니메이션)
3. "AI 허브" 섹션: `Collapsible`로 감싸고, 헤더를 `CollapsibleTrigger`, 하위 링크들을 `CollapsibleContent`로 구성
4. "About" 섹션: 동일하게 적용
5. 기본 상태는 닫힘 (`defaultOpen={false}`)

```text
[ Home ]
[ 학습 로드맵 ]
[ 카테고리 ]
[ AI News ]
[ AI 허브 ▼ ]          ← 클릭하면 토글
    AI 가이드
    AI 관련 사이트
    ...
[ KAEC 라디오 ]
[ About ▼ ]            ← 클릭하면 토글
    교육·컨설팅
    창업·창직
    소개
```

