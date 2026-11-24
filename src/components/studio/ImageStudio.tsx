import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Chips, CopyButton, PromptBox, Steps, SubTabs } from "./shared";
import { externalNote } from "./useCopy";

const businesses = [
  {
    key: "cafe",
    label: "동네 카페",
    scene:
      "따뜻한 햇살이 드는 작은 동네 카페. 나무 카운터 위의 라테 한 잔과 갓 구운 쿠키, 창가 자리의 화분",
    copy: "오늘 한 잔, 천천히 쉬어 가세요",
  },
  {
    key: "flower",
    label: "꽃집",
    scene:
      "계절 꽃이 가득한 꽃집 앞. 양동이에 꽂힌 튤립과 프리지어, 종이로 포장된 작은 꽃다발",
    copy: "마음을 전하는 가장 쉬운 방법",
  },
  {
    key: "academy",
    label: "학원·교육",
    scene:
      "밝은 강의실. 화이트보드와 노트북, 함께 웃으며 실습하는 다양한 나이의 수강생들",
    copy: "처음 배우는 분도 괜찮아요",
  },
  {
    key: "workshop",
    label: "공방·클래스",
    scene:
      "도자기와 실, 나무 공예 도구가 놓인 아늑한 공방 작업대. 완성된 작품 몇 개가 선반에 진열됨",
    copy: "두 시간이면 나만의 작품 하나",
  },
] as const;
type BusinessKey = (typeof businesses)[number]["key"];

function posterPrompt(businessKey: BusinessKey, name: string) {
  const business = businesses.find((item) => item.key === businessKey)!;
  const title = name.trim() || `우리 ${business.label}`;
  return `업종: ${business.label}
가게 이름: ${title}

동네 소상공인 홍보 포스터 한 장을 만들어 주세요.

- 비율: 3:4 세로, 인쇄와 SNS에 모두 쓸 수 있는 깔끔한 구성
- 장면: ${business.scene}
- 분위기: 따뜻한 자연광, 부드러운 그림자, 과한 채도와 광택은 피하기
- 글자: 위쪽에 "${title}" 글자를 크고 읽기 쉽게, 아래쪽에 "${business.copy}" 한 줄
- 한글 글자는 맞춤법이 틀리지 않게, 다른 글자는 넣지 않기
- 실제 브랜드 로고나 유명인 얼굴은 넣지 않기

완성 후 글자가 정확한지 확인하고, 틀린 글자가 있으면 그 부분만 다시 고쳐 주세요.`;
}

const recipes = [
  {
    icon: "✦",
    title: "내 업무를 닮은 엉뚱한 사무용품",
    desc: "나는 어떤 사무용품 같을까요? 대화에서 드러난 일하는 습관을 웃긴 가상 상품 하나로 만들어 봐요.",
    need: "사진 없이 · 나와 대화를 나눈 AI",
    how: "요청문 복사 → 대화가 쌓인 ChatGPT에 붙여넣기 → 이미지 만들기",
    prompt: `지금까지 나와 나눈 대화를 바탕으로, 내가 일하는 방식을 닮은 가상의 사무용품 하나를 상상해 주세요.

- 제품 사진처럼 흰 배경 위에 한 개만 크게
- 제품 이름(한글, 재치 있게)과 특징 3가지를 작은 라벨로
- 놀리는 느낌이 아니라, 보고 웃을 수 있는 다정한 관찰로
- 실제 브랜드나 상표는 넣지 않기

어떤 대화를 근거로 했는지도 한 줄로 알려 주세요.`,
  },
  {
    icon: "✎",
    title: "우리 팀 소개 손그림 포스터",
    desc: "팀 사진은 조금 어설프고 친근한 캐릭터로, 각자 맡은 일은 짧은 메모로 정리해요.",
    need: "팀 사진 1장 · 팀원 이름과 맡은 일",
    how: "ChatGPT에 팀 사진 첨부 → 요청문 붙여넣기 → 이름과 역할 채우기",
    prompt: `첨부한 사진 속 사람들을 손으로 그린 듯한 친근한 캐릭터로 바꿔, 팀 소개 포스터 한 장을 만들어 주세요.

- 비율: 4:3 가로, 크림색 종이 질감
- 캐릭터마다 옆에 이름과 맡은 일을 손글씨 메모로 (아래 목록 사용)
- 얼굴은 닮되 과장하거나 놀리지 않기
- 위쪽 제목: "우리 팀을 소개합니다"

팀원 목록:
- 이름 / 맡은 일
- 이름 / 맡은 일`,
  },
  {
    icon: "〰",
    title: "낙서로 시작하는 발표 표지",
    desc: "동그라미와 선만 그려도 괜찮아요. 내가 정한 배치를 살려 발표 첫 장을 부탁해 봐요.",
    need: "종이에 그린 낙서 사진 또는 스케치 파일",
    how: "스케치 첨부 → 요청문 붙여넣기 → 원하는 부분만 수정",
    prompt: `첨부한 스케치의 배치와 구도를 그대로 살려 발표 자료 표지 한 장으로 다듬어 주세요.

- 비율: 16:9 가로
- 스케치에서 큰 도형은 주요 그림, 선은 글자 자리로 해석
- 깔끔한 일러스트 스타일, 색은 2~3가지만
- 제목 자리: "발표 제목을 여기에"
- 스케치에 없는 요소는 새로 추가하지 않기`,
  },
];

const tips = [
  ["무엇을", "주인공 하나를 먼저 정해요.", "라테 한 잔, 화분 하나"],
  ["어떤 느낌", "그림체나 사진 느낌을 한 단어로.", "따뜻한 사진, 손그림, 수채화"],
  ["어디서·어떻게", "배경과 보는 각도를 알려 줘요.", "창가, 위에서 내려다본 구도"],
  ["색과 빛", "시간대와 색을 정하면 분위기가 바뀌어요.", "아침 햇살, 크림색과 초록"],
  ["글자", "넣을 글자는 따옴표로 정확하게.", '"오늘의 메뉴" 한 줄만'],
  ["비율", "어디에 쓸지에 맞춰 비율을 골라요.", "SNS 4:5, 발표 16:9"],
];

type ImageItem = "poster" | "recipes" | "tips";
const subTabs = [
  { key: "poster", label: "홍보 포스터" },
  { key: "recipes", label: "나만의 그림" },
  { key: "tips", label: "부탁하는 법" },
] as const;

export function ImageStudio({
  item,
  onItem,
}: {
  item: ImageItem;
  onItem: (item: ImageItem) => void;
}) {
  const [business, setBusiness] = useState<BusinessKey>("cafe");
  const [name, setName] = useState("");
  return (
    <div className="ks-panel">
      <SubTabs items={subTabs} value={item} onChange={onItem} label="이미지 실습 고르기" />

      {item === "poster" && (
        <section className="ks-card ks-card-soft" aria-labelledby="ks-poster-title">
          <p className="ks-kicker">업종 하나로 시작</p>
          <h2 id="ks-poster-title">우리 가게를 홍보 포스터로</h2>
          <p className="ks-lead">
            햇살 드는 가게 한 장면에 이름과 한 줄 문구를 얹은 홍보 포스터. 업종만 바꿔서
            이미지 AI에 부탁해 보세요.
          </p>
          <Steps items={["업종 선택", "요청문 복사", "이미지 AI에 붙여넣기"]} />
          <div className="ks-field">
            <span className="ks-label">어떤 가게를 알릴까요?</span>
            <Chips
              items={businesses.map((b) => ({ key: b.key, label: b.label }))}
              value={business}
              onChange={setBusiness}
              label="업종 선택"
            />
          </div>
          <label className="ks-field">
            <span className="ks-label">가게 이름 · 선택</span>
            <input
              className="ks-input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="예: 햇살커피"
              maxLength={20}
            />
          </label>
          <PromptBox prompt={posterPrompt(business, name)} copyLabel="포스터 요청문 복사" />
          <p className="ks-note">{externalNote} 완성 후 글자와 맞춤법을 꼭 확인해 주세요.</p>
        </section>
      )}

      {item === "recipes" && (
        <section aria-labelledby="ks-recipes-title">
          <p className="ks-kicker">설명부터 준비물까지, 한눈에</p>
          <h2 id="ks-recipes-title" className="ks-h2">이런 그림도 만들어 볼까요?</h2>
          <p className="ks-lead">
            마음에 드는 실습 하나만 골라 보세요. 요청문을 복사하고, 안내된 자료를 AI에 함께
            넣으면 됩니다.
          </p>
          <div className="ks-recipe-grid">
            {recipes.map((recipe) => (
              <article className="ks-card ks-recipe" key={recipe.title}>
                <span className="ks-recipe-icon" aria-hidden="true">{recipe.icon}</span>
                <h3>{recipe.title}</h3>
                <p>{recipe.desc}</p>
                <dl>
                  <dt>준비할 것</dt>
                  <dd>{recipe.need}</dd>
                  <dt>이렇게 해 보세요</dt>
                  <dd>{recipe.how}</dd>
                </dl>
                <div className="ks-actions">
                  <CopyButton text={recipe.prompt} label="요청문 복사" primary />
                  <a className="ks-btn" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">
                    ChatGPT 열기 <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
                <details className="ks-prompt-details">
                  <summary>요청문 보기</summary>
                  <pre>{recipe.prompt}</pre>
                </details>
              </article>
            ))}
          </div>
          <p className="ks-note">
            나에 대한 관찰은 그 AI가 실제로 볼 수 있는 대화를 바탕으로 합니다. 사진 첨부와
            이미지 생성은 선택한 외부 서비스에서 진행됩니다.
          </p>
        </section>
      )}

      {item === "tips" && (
        <section aria-labelledby="ks-tips-title">
          <p className="ks-kicker">그림을 부탁할 때</p>
          <h2 id="ks-tips-title" className="ks-h2">여섯 가지만 떠올려요</h2>
          <div className="ks-tip-grid">
            {tips.map(([title, desc, example], index) => (
              <article className="ks-card ks-tip" key={title}>
                <span className="ks-tip-no">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <p className="ks-tip-example">예: {example}</p>
              </article>
            ))}
          </div>
          <div className="ks-card ks-card-soft ks-tip-sample">
            <h3>여섯 가지를 모두 넣은 한 문장</h3>
            <p className="ks-sample-text">
              창가 나무 테이블 위 라테 한 잔을, 따뜻한 사진 느낌으로, 살짝 위에서 내려다본
              구도로, 아침 햇살과 크림색·초록 톤으로, "오늘의 메뉴" 글자 한 줄을 넣어 4:5
              비율로 만들어 주세요.
            </p>
            <div className="ks-actions">
              <CopyButton
                text={
                  '창가 나무 테이블 위 라테 한 잔을, 따뜻한 사진 느낌으로, 살짝 위에서 내려다본 구도로, 아침 햇살과 크림색·초록 톤으로, "오늘의 메뉴" 글자 한 줄을 넣어 4:5 비율로 만들어 주세요.'
                }
                label="예시 문장 복사"
                primary
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export type { ImageItem };
