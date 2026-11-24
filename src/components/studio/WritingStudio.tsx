import { useState } from "react";
import { Download } from "lucide-react";
import { Chips, CopyButton, PromptBox, SubTabs } from "./shared";
import { externalNote } from "./useCopy";

const feelings = [
  { key: "thanks", label: "고마워요", icon: "♡", color: "#e6ecd6", accent: "#4f6635" },
  { key: "cheer", label: "응원해요", icon: "☀", color: "#f6ecc9", accent: "#8a6414" },
  { key: "congrats", label: "축하해요", icon: "✦", color: "#dcebe4", accent: "#2f6b56" },
] as const;
type Feeling = (typeof feelings)[number]["key"];

const tones = [
  { key: "warm", label: "다정하게" },
  { key: "short", label: "짧게" },
  { key: "polite", label: "정중하게" },
] as const;
type Tone = (typeof tones)[number]["key"];

const sentences: Record<Feeling, Record<Tone, string>> = {
  thanks: {
    warm: "바쁜 와중에도 먼저 손 내밀어 줘서 고마워요. 덕분에 오늘 일이 한결 가벼워졌어요.",
    short: "덕분에 잘 끝났어요. 정말 고마워요!",
    polite: "늘 세심하게 챙겨 주셔서 진심으로 감사드립니다. 덕분에 일을 잘 마칠 수 있었습니다.",
  },
  cheer: {
    warm: "처음은 누구에게나 어려워요. 지금처럼 한 걸음씩이면 충분해요. 늘 응원할게요.",
    short: "잘하고 있어요. 끝까지 응원해요!",
    polite: "새로운 도전을 시작하신 것을 응원합니다. 좋은 결과가 함께하기를 바랍니다.",
  },
  congrats: {
    warm: "그동안 애쓴 시간이 이렇게 빛나네요. 내 일처럼 기뻐요. 정말 축하해요!",
    short: "축하해요! 오늘은 마음껏 기뻐해요.",
    polite: "뜻깊은 성과를 진심으로 축하드립니다. 앞으로의 걸음도 늘 응원하겠습니다.",
  },
};

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const char of text) {
    const next = line + char;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = char.trimStart();
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function saveCard(feelingKey: Feeling, message: string, name: string) {
  const feeling = feelings.find((item) => item.key === feelingKey)!;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const font = getComputedStyle(document.body).fontFamily;
  ctx.fillStyle = "#fbfaf4";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = feeling.color;
  ctx.beginPath();
  ctx.roundRect(70, 70, 940, 1210, 48);
  ctx.fill();
  ctx.fillStyle = feeling.accent;
  ctx.textAlign = "center";
  ctx.font = `120px ${font}`;
  ctx.fillText(feeling.icon, 540, 330);
  ctx.font = `700 76px ${font}`;
  ctx.fillText(feeling.label, 540, 470);
  ctx.fillStyle = "#18201d";
  ctx.font = `500 50px ${font}`;
  const body = name.trim() ? `${name.trim()}님, ${message}` : message;
  wrapText(ctx, body, 780).forEach((line, index) => {
    ctx.fillText(line, 540, 640 + index * 80);
  });
  ctx.fillStyle = feeling.accent;
  ctx.font = `600 32px ${font}`;
  ctx.fillText("KAEC · 마음을 전하는 한 장", 540, 1200);
  const link = document.createElement("a");
  link.download = `마음카드-${feeling.label}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function HeartCard() {
  const [feeling, setFeeling] = useState<Feeling>("thanks");
  const [tone, setTone] = useState<Tone>("warm");
  const [name, setName] = useState("");
  const current = feelings.find((item) => item.key === feeling)!;
  const message = sentences[feeling][tone];
  const full = name.trim() ? `${name.trim()}님, ${message}` : message;
  return (
    <section className="ks-card ks-card-soft ks-heart" aria-labelledby="ks-heart-title">
      <div className="ks-heart-controls">
        <p className="ks-kicker">입력 없이, 한 번 눌러 보세요</p>
        <h2 id="ks-heart-title">오늘 전하고 싶은 마음은?</h2>
        <div className="ks-field">
          <span className="ks-label">마음</span>
          <Chips
            items={feelings.map((f) => ({
              key: f.key,
              label: (
                <>
                  <span aria-hidden="true">{f.icon}</span> {f.label}
                </>
              ),
            }))}
            value={feeling}
            onChange={setFeeling}
            label="전하고 싶은 마음"
          />
        </div>
        <div className="ks-field">
          <span className="ks-label">같은 마음, 다른 말투</span>
          <Chips items={tones} value={tone} onChange={setTone} label="말투" />
        </div>
        <label className="ks-field">
          <span className="ks-label">이름을 넣고 싶다면 · 선택</span>
          <input
            className="ks-input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="예: 김민지"
            maxLength={12}
          />
        </label>
        <p className="ks-note">마음과 말투만 고르면 문장이 바뀌어요.</p>
        <div className="ks-actions">
          <CopyButton text={full} label="문장 복사" primary />
          <button type="button" className="ks-btn" onClick={() => saveCard(feeling, message, name)}>
            <Download size={16} aria-hidden="true" />
            카드 그림 저장
          </button>
        </div>
      </div>
      <figure
        className="ks-heart-card"
        style={{ background: current.color, color: current.accent }}
        aria-live="polite"
      >
        <span className="ks-heart-icon" aria-hidden="true">{current.icon}</span>
        <strong>{current.label}</strong>
        <p>{full}</p>
        <figcaption>KAEC · 마음을 전하는 한 장</figcaption>
      </figure>
    </section>
  );
}

const workSituations = [
  {
    key: "meeting",
    label: "회의 일정 안내",
    text: "안녕하세요. 다음 주 화요일 오후 2시에 30분간 주간 회의를 진행합니다. 안건은 지난주 진행 상황 공유와 다음 일정 확인입니다. 참석이 어려우시면 월요일까지 알려 주세요.",
  },
  {
    key: "client",
    label: "거래처 감사 메일",
    text: "안녕하세요. 이번 프로젝트에 함께해 주셔서 감사합니다. 빠른 회신과 꼼꼼한 확인 덕분에 일정 안에 잘 마칠 수 있었습니다. 다음에도 좋은 기회로 다시 뵙기를 바랍니다.",
  },
  {
    key: "change",
    label: "일정 변경 사과",
    text: "안녕하세요. 내부 사정으로 약속드린 일정을 하루 늦추게 되어 죄송합니다. 변경된 일정은 목요일 오전이며, 불편을 드린 만큼 더 꼼꼼히 준비하겠습니다.",
  },
] as const;
type Situation = (typeof workSituations)[number]["key"];

function WorkSentences() {
  const [situation, setSituation] = useState<Situation>("meeting");
  const current = workSituations.find((item) => item.key === situation)!;
  const askPrompt = `아래 문장을 내 상황에 맞게 고쳐 주세요.

- 받는 사람: (예: 팀원 / 거래처 담당자)
- 바꿀 내용: (날짜·시간·이유 등)
- 말투: 정중하지만 딱딱하지 않게, 3~4문장

원래 문장:
${current.text}`;
  return (
    <section className="ks-card ks-card-soft" aria-labelledby="ks-work-title">
      <p className="ks-kicker">자주 쓰는 업무 문장</p>
      <h2 id="ks-work-title">상황을 고르면 바로 쓸 문장이 나와요</h2>
      <Chips items={workSituations} value={situation} onChange={setSituation} label="업무 상황" />
      <blockquote className="ks-quote">{current.text}</blockquote>
      <div className="ks-actions">
        <CopyButton text={current.text} label="문장 복사" primary />
      </div>
      <h3 className="ks-h3">내 상황에 맞게 AI에게 고쳐 달라고 하려면</h3>
      <PromptBox prompt={askPrompt} copyLabel="AI 요청문 복사" summary="요청문 보기 · 직접 수정 가능" />
    </section>
  );
}

const makeKinds = [
  { key: "email", label: "업무 메일" },
  { key: "thanks", label: "감사 문자" },
  { key: "notice", label: "모임 안내" },
  { key: "promo", label: "홍보 문구" },
] as const;
type MakeKind = (typeof makeKinds)[number]["key"];

function PromptMaker() {
  const [kind, setKind] = useState<MakeKind>("email");
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("");
  const [made, setMade] = useState<string | null>(null);
  const kindLabel = makeKinds.find((item) => item.key === kind)!.label;
  const build = () =>
    setMade(`${kindLabel}을(를) 써 주세요.

- 받는 사람: ${to.trim() || "(받는 사람)"}
- 꼭 들어갈 내용: ${message.trim() || "(전하고 싶은 말)"}
- 길이: 읽기 편하게 5문장 이내
- 말투: 받는 사람과의 관계에 맞게 자연스럽게
- 마지막에 고칠 만한 표현 2가지를 따로 제안해 주세요.`);
  return (
    <section className="ks-card ks-card-soft" aria-labelledby="ks-maker-title">
      <p className="ks-kicker">5분 실습 · 내가 하고 싶은 말로</p>
      <h2 id="ks-maker-title">AI에게 부탁할 말을 만들어 볼까요?</h2>
      <div className="ks-field">
        <span className="ks-label">무엇을 만들까요?</span>
        <Chips items={makeKinds} value={kind} onChange={setKind} label="만들 글" />
      </div>
      <label className="ks-field">
        <span className="ks-label">누구에게 전할까요?</span>
        <input
          className="ks-input"
          value={to}
          onChange={(event) => setTo(event.target.value)}
          placeholder="예: 우리 팀원들, 단골손님"
          maxLength={40}
        />
      </label>
      <label className="ks-field">
        <span className="ks-label">전하고 싶은 말</span>
        <textarea
          className="ks-input"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="예: 다음 달부터 영업시간이 오전 9시로 바뀐다"
          rows={3}
          maxLength={300}
        />
      </label>
      <div className="ks-actions">
        <button type="button" className="ks-btn ks-btn-primary" onClick={build}>
          요청문 만들기
        </button>
      </div>
      {made && <PromptBox prompt={made} summary="만든 요청문 보기 · 직접 수정 가능" />}
      <p className="ks-note">{externalNote}</p>
    </section>
  );
}

type WritingItem = "card" | "work" | "maker";
const subTabs = [
  { key: "card", label: "마음 카드" },
  { key: "work", label: "업무 문장" },
  { key: "maker", label: "요청문 만들기" },
] as const;

export function WritingStudio({
  item,
  onItem,
}: {
  item: WritingItem;
  onItem: (item: WritingItem) => void;
}) {
  return (
    <div className="ks-panel">
      <SubTabs items={subTabs} value={item} onChange={onItem} label="글 실습 고르기" />
      {item === "card" && <HeartCard />}
      {item === "work" && <WorkSentences />}
      {item === "maker" && <PromptMaker />}
    </div>
  );
}

export type { WritingItem };
