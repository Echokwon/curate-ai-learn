

## KAEC 라디오 페이지 리뉴얼 — 팟캐스트 스타일로 재구성

### 채널 분석

제공된 5개 유튜브 채널 기반으로 새 카테고리를 구성합니다:

| 채널 | 콘텐츠 성격 |
|------|------------|
| 티타임즈TV (@TTimesTV) | AI/테크 뉴스, 트렌드 분석 |
| 조코딩 (@jocoding) | AI 코딩 튜토리얼, 바이브코딩 |
| PCNAIS (@PCNAIS) | AI 교육, 실습 콘텐츠 |
| AI채널 (@AI-io3ik) | AI 뉴스, 리뷰 |
| 감자나라AI (@감자나라ai) | AI 활용 팁, 실전 가이드 |

### 새 채널 구성 (5개)

```text
기존: AI 브리핑 | 에듀 토크 | 집중 모드 | AI 라이프 | 힐링 채널
변경: AI 트렌드 | AI 코딩   | AI 활용팁 | 집중 모드 | 힐링 채널
```

1. **AI 트렌드** — 티타임즈TV, AI채널 (뉴스/트렌드 분석)
2. **AI 코딩** — 조코딩, PCNAIS (코딩/개발 튜토리얼)
3. **AI 활용팁** — 감자나라AI (실전 AI 활용)
4. **집중 모드** — 기존 유지 (로파이, 재즈 등)
5. **힐링 채널** — 기존 유지 (자연소리, 명상)

### 수정 파일

| 파일 | 작업 |
|------|------|
| `src/components/radio/RadioChannelTabs.tsx` | ChannelId 타입 변경, 탭 라벨/아이콘 업데이트 |
| `src/components/radio/YoutubeChannel.tsx` | ai-briefing 제거, 새 3개 채널(ai-trend, ai-coding, ai-tips) 영상 데이터 추가 |
| `src/pages/Radio.tsx` | PodcastChannel 제거, 모든 채널을 YoutubeChannel로 통일, 시간 배너 텍스트 업데이트 |
| `src/components/radio/PodcastChannel.tsx` | 더 이상 사용하지 않으므로 삭제 가능 (또는 유지) |

### 주요 변경 사항

- **ChannelId 타입**: `"ai-trend" | "ai-coding" | "ai-tips" | "focus" | "healing"`
- **모든 채널이 YouTube 임베드 방식** — RSS 팟캐스트 채널 제거, 통일된 팟캐스트 스타일 UI
- **각 채널별 6개 대표 영상** 하드코딩 (해당 유튜브 채널의 인기/대표 영상 ID 사용)
- 시간대별 배너도 새 채널명에 맞게 업데이트

