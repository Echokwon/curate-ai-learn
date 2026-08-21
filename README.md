# AI Compass

프로젝트명: "AI 공부 뭐부터 해야지?" (KAEC 전면 브랜드)
슬로건: "AI 공부, 여기서부터 시작하세요"

목표:
- AI에 관심 있는 일반인이 "무엇부터 어떤 순서로" 유튜브 AI 콘텐츠를 봐야 하는지 안내하는 콘텐츠 큐레이션 웹사이트를 만든다.
- KAEC 브랜드를 전면에 노출하고, 교육/컨설팅 문의를 퍼널로 연결한다.
- 핵심 UX는 추천형이며, 보조로 간단 검색을 제공한다.
- 모바일 사용 비중 80% 이상이므로 모바일 퍼스트로 설계한다.

대상 사용자:
- AI 초보~중급 일반인(직장인 포함)
- 니즈: "AI 영상은 많은데 뭘 봐야 할지 모르겠다"
- 체류: 5~30분(헤비 유저는 1시간 이상)

핵심 큐레이션 전략:
- 1순위 분류: 난이도 중심(입문 → 기초 → 실전 → 심화)
- 보조 분류: 목적(업무/돈/학습/취미), 직업(직장인/자영업/교육자), 도구(ChatGPT/자동화/영상AI/이미지AI/업무툴)
- 콘텐츠 선정 기준: 초보자 친화성 + 실무 적용 가능성
- 각 영상에는 KAEC 해설(왜 봐야 하는지/배우는 결과/다음 추천)을 반드시 포함한다.

사이트 구조(필수 페이지):
1) Home (추천형 메인)
2) 난이도별 학습 로드맵 페이지 (입문/기초/실전/심화)
3) 카테고리 탐색 페이지 (목적/직업/도구 태그 필터)
4) 검색 페이지(간단 키워드 검색)
5) 영상 상세 페이지(유튜브 임베드 + KAEC 해설 + 다음 추천 + CTA)
6) 주간 추천(Weekly Picks) 페이지
7) 뉴스레터 구독 페이지(이메일 수집 폼)
8) 구독(유료) 소개 페이지(무료 vs 유료 혜택 비교)
9) KAEC 교육/컨설팅 안내 페이지(문의 폼 포함)
10) About KAEC(브랜드 소개/미션/신뢰 요소)
11) 관리자용: 콘텐츠 등록/편집 페이지(간단 CMS 형태)

Home(메인) 레이아웃 요구:
- 상단 히어로: 슬로건 + “내 수준 선택(입문/기초/실전/심화)” 버튼 4개
- 바로 아래: “오늘의 추천 6개” 카드(썸네일, 제목, 난이도, 태그, 재생시간, 한줄 해설)
- 그 아래: “난이도별 대표 콘텐츠” 섹션(각 난이도 3개씩)
- 그 아래: “주간 추천” 섹션 + 뉴스레터 구독 CTA
- 최하단: KAEC 교육/컨설팅 배너(‘무료 상담/교육 문의’ CTA)

영상 카드(리스트) 컴포넌트 요구:
- 썸네일, 제목, 채널명, 예상 시청시간(예: 8분), 난이도 배지, 태그 3개, KAEC 한줄 코멘트
- 클릭 시 영상 상세 페이지 이동

영상 상세 페이지 요구:
- 유튜브 영상 임베드(반응형)
- KAEC 해설 박스(3파트):
  1) 왜 이 영상을 지금 봐야 하나요?
  2) 이걸 보면 무엇을 할 수 있나요?
  3) 다음으로 추천하는 영상(3개)
- 관련 태그 기반 추천 목록(최소 6개)
- CTA:
  - “KAEC 추천 로드맵 받기(뉴스레터 구독)”
  - “교육/컨설팅 문의하기”
  - “유료 구독으로 전체 해설 보기”(구독 퍼널)

구독(유료) 모델 요구:
- 무료: 일부 추천/일부 해설/주간 추천
- 유료: 모든 해설 + 개인 맞춤 로드맵 + 주간 큐레이션 심화 + ‘AI 공부 순서표’ 제공
- 가격은 일단 비워두고, 나중에 쉽게 수정 가능하게 구성
- 유료 구독 CTA 버튼/혜택 비교 표 포함

관리(CMS) 요구:
- 관리자가 영상 콘텐츠를 등록할 수 있는 폼:
  - 제목, 유튜브 URL, 썸네일 URL(또는 자동 추출), 난이도, 목적 태그, 직업 태그, 도구 태그, 예상 시청시간, 한줄 요약, KAEC 해설(3파트 텍스트), 추천영상 링크(선택)
- 콘텐츠 목록/검색/수정/삭제

기술 요구(가능한 범위에서):
- 모바일 퍼스트 반응형 UI
- 태그 필터링(난이도/목적/직업/도구)
- 검색(제목/태그/채널명 기반)
- SEO: 각 페이지 메타 타이틀/설명 기본 세팅
- Analytics 이벤트 훅 자리 마련(예: video_click, subscribe_click, consult_click)

디자인 가이드(KAEC Type C):
- 톤: 신뢰감, 테크, 깔끔한 교육 플랫폼
- 컬러: 딥 네이비/블루 + 화이트 + 라이트그레이 + 포인트 민트 1개
- UI: 카드 기반, 라운드(12~16px), 여백 충분, 아이콘은 미니멀
- 폰트 느낌: 현대적, 가독성 중심
- CTA 버튼은 대비 강하게(블루/민트)

콘텐츠 예시(더미 데이터) 12개 정도 생성해서 화면에 미리 보이게 해줘:
- 난이도: 입문/기초/실전/심화 각각 최소 3개
- 태그 다양하게: 업무자동화/마케팅/영상AI/프롬프트/엑셀/노션/자영업 등
- 단, 실제 특정 유튜버 이름은 임의로 일반화된 이름으로 넣어도 됨(예: “AI튜토리얼채널”)

마지막으로:
- 사이트 전반에 KAEC 로고/브랜드 링크를 상단 네비게이션에 고정
- 네비게이션: Home / 로드맵 / 카테고리 / 주간추천 / 구독 / 교육·컨설팅 / About
- Footer: KAEC 소개 + 문의 링크 + 뉴스레터 구독 + 정책 링크(개인정보/이용약관)

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://kaec.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/de1be9b6-80ac-4ad1-92a6-fdac80dacc90).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
