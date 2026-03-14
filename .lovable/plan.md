

## 문제 분석

"동영상을 재생할 수 없음"은 YouTube에서 보내는 오류로, 하드코딩된 영상 ID가 실제로 존재하지 않거나 재생 불가능한 상태이기 때문에 발생합니다. 코드 로직 자체는 정상이며, **영상 ID 데이터를 실제 존재하는 영상으로 교체**하면 해결됩니다.

## 수정 파일

`src/components/radio/YoutubeChannel.tsx` — `channelStreams` 데이터의 영상 ID를 검증된 실제 영상 ID로 교체

### 교체할 영상 ID 목록

**AI 트렌드 (ai-trend)** — 티타임즈TV, AI채널:
| 기존 (가짜/불확실) | 교체 (검증된 실제 영상) |
|---|---|
| tcnWZQb-Q-o | ys6dWId6hgU — AI 때문에 개인생산성 높아졌는데 팀성과 줄어든 이유 |
| f_yxK_Eopo0 | pXYCzchfzBs — 생성AI 덕분에 새로운 비즈니스를 만드는 회사들 |
| Rcg0L88rHq0 | VaLt273-o2A — 진짜 AI검색이 몰려온다 |
| 2xL2sNUGK4o | JIPSIEzck3I — AI로 더 많이 자동화하는 방법 |
| dQw4w9WgXcQ | Fhbt93zqTho — 유니콘 성적표 공개 |
| L_Guz73e6fw | Vq0aYU6zCnc — AI로 광고영상 만들기 |

**AI 코딩 (ai-coding)** — 조코딩, PCNAIS:
| 기존 | 교체 |
|---|---|
| bTMs71I2vO8 | P3jFI-VpyLg — 바이브 코딩 1인 창업 3시간 통합본 |
| jbTLGiRMOH0 | ftQZo7XaTOA — 최신 파이썬 코딩 무료 강의 |
| WFjaNnBl8NE | 7ttbyGI5igA — AI 시대 파이썬을 배워야 하는 이유 |
| MIoszAMmzMk | mEeZoDGITGw — 파이썬 기초 1장 |
| S3EYqal-0sI | 6_dxWznoFps — 바이브코딩 입문 Vol.2 |
| x2TgzJOROPc | Gt40VneLdX4 — Cursor 모든 기능 완벽 정리 |

**AI 활용팁 (ai-tips)** — 감자나라AI:
| 기존 | 교체 |
|---|---|
| wtvLe8MaRbI | siNs7LMCfNk — 초보자를 위한 챗GPT 사용법 |
| F6kSsgiLJbs | YcpOWbMAnYs — GPT-4o 총정리 |
| rST4BkXMsZI | oXDSJ6lfoh4 — 무료 챗GPT도 맞춤 GPT 스토어 사용 |
| QMjACYLBb10 | j82peYjkin4 — 챗GPT에 물어보면 안되는 질문 4가지 |
| 1wbKSn0fxOo | PSWvBvJcwTc — 감자나라AI 최신 영상 |
| pBjEB4pWBR0 | NQcZweNJd5w — 챗GPT 실생활 활용법 |

**집중 모드, 힐링 채널** — 기존 ID 유지 (Lofi Girl 등 검증된 라이브 스트림)

