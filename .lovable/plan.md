

# 하단 고정 바로가기 버튼 + 드로어 구현

## 개요
화면 하단에 고정된 "바로가기" 플로팅 버튼을 추가하고, 클릭 시 위로 펼쳐지는 드로어 패널에 AI 챗봇/도구 바로가기 링크를 2열 그리드로 표시합니다. 첨부 파일의 다크 테마 톤을 따릅니다.

## 새 파일

### `src/components/layout/BottomDock.tsx`
- `position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%)` 고정 버튼
- 다크 글래스모피즘 스타일 (반투명 배경 + backdrop-blur + border)
- "바로가기" 토글 버튼 (Compass 또는 ExternalLink 아이콘 + 텍스트)
- 클릭 시 위에 absolute 드로어 패널 표시/숨김 (useState 토글)
- 패널 외부 클릭 닫기 (useEffect + ref 기반 클릭 감지)

### 드로어 패널 내용
**챗봇 섹션** (17개 링크):
- ChatGPT, Gemini, Claude, Perplexity, Grok, Microsoft Copilot, Midjourney, Leonardo AI, Stable Diffusion, Runway, Sora, Suno AI, Udio, Notion AI, Grammarly, Futurepedia, AIxploria

**구성**: 
- 2열 그리드 (`grid-cols-2`)
- 각 항목: 아이콘(lucide ExternalLink 또는 Globe) + 서비스명
- `target="_blank"` 외부 링크
- max-height + 스크롤 (링크가 많으므로)

### 애니메이션
- 기본: `opacity-0 translate-y-4 pointer-events-none`
- 오픈: `opacity-100 translate-y-0 pointer-events-auto`
- `transition-all duration-300 ease-out`

### 반응형
- 모바일: 버튼/패널 폭 조정, 2열 유지, 패딩 축소
- 패널 `max-w-sm` 또는 `w-[90vw] max-w-md`

## 수정 파일

### `src/components/layout/Layout.tsx`
- `<BottomDock />` 컴포넌트를 Layout에 추가 (Footer 뒤)

## 스타일 상세
- 버튼: `bg-[rgba(15,20,35,0.85)] backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg`
- 패널: 동일 다크 글래스 톤, `rounded-2xl`, 내부 스크롤
- 링크 hover: `bg-white/10` 배경 변화
- z-index: 9999 (헤더보다 위)

