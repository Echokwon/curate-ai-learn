import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Download, Pause, Play, RefreshCw } from "lucide-react";
import classroom from "@/assets/optimized/education-ai-career.webp";
import { Chips, SubTabs } from "./shared";

/* ───────── 소리 만들기 (Web Audio, 파일 없이 합성) ───────── */

const moods = [
  {
    key: "start",
    label: "설레는 시작",
    notes: [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 783.99, 1046.5],
    beat: 0.42,
    wave: "triangle" as OscillatorType,
  },
  {
    key: "linger",
    label: "잔잔한 여운",
    notes: [440, 523.25, 659.25, 587.33, 523.25, 440, 392, 440],
    beat: 0.82,
    wave: "sine" as OscillatorType,
  },
] as const;
type Mood = (typeof moods)[number]["key"];

const endings = [
  { key: "begin", label: "처음이 제일 어려워요. 이제 시작이에요." },
  { key: "tomorrow", label: "오늘 배운 한 가지, 내일 바로 써 봐요." },
] as const;
type Ending = (typeof endings)[number]["key"];

const DURATION = 7;

function tone(
  audio: AudioContext,
  out: AudioNode,
  freq: number,
  at: number,
  length: number,
  wave: OscillatorType,
  volume = 0.18,
) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = wave;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

function scheduleScore(audio: AudioContext, out: AudioNode, moodKey: Mood) {
  const mood = moods.find((m) => m.key === moodKey)!;
  const t0 = audio.currentTime + 0.05;
  // 첫 소리: 강의실 종처럼 맑은 '띵'
  tone(audio, out, 1760, t0, 1.4, "sine", 0.22);
  tone(audio, out, 2637, t0, 0.9, "sine", 0.08);
  let t = t0 + 0.9;
  let i = 0;
  while (t < t0 + DURATION - 0.6) {
    const freq = mood.notes[i % mood.notes.length];
    tone(audio, out, freq, t, mood.beat * 1.6, mood.wave);
    if (i % 4 === 0) tone(audio, out, freq / 2, t, mood.beat * 3.2, "sine", 0.1);
    t += mood.beat;
    i += 1;
  }
}

/* ───────── 장면 그리기 ───────── */

function drawFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  elapsed: number,
  caption: string,
) {
  const { width: w, height: h } = ctx.canvas;
  const progress = Math.min(elapsed / DURATION, 1);
  const zoom = 1 + progress * 0.12;
  const scale = Math.max(w / img.width, h / img.height) * zoom;
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2 - progress * 20, dw, dh);
  const shade = ctx.createLinearGradient(0, h * 0.45, 0, h);
  shade.addColorStop(0, "rgba(10,20,15,0)");
  shade.addColorStop(1, "rgba(10,20,15,0.78)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  const font = getComputedStyle(document.body).fontFamily;
  const fadeIn = Math.min(Math.max((elapsed - 3.8) / 0.8, 0), 1);
  if (fadeIn > 0) {
    ctx.globalAlpha = fadeIn;
    ctx.fillStyle = "#fbfaf4";
    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(w * 0.052)}px ${font}`;
    caption.split(/(?<=[.,])\s+/).forEach((line, index) => {
      ctx.fillText(line, w / 2, h * 0.78 + index * w * 0.075);
    });
    ctx.globalAlpha = 1;
  }
  if (elapsed > 5.6) {
    ctx.globalAlpha = Math.min((elapsed - 5.6) / 0.6, 1);
    ctx.fillStyle = "#d8ee84";
    ctx.font = `700 ${Math.round(w * 0.03)}px ${font}`;
    ctx.textAlign = "center";
    ctx.fillText("KAEC · 한국AI에듀센터", w / 2, h * 0.95);
    ctx.globalAlpha = 1;
  }
}

function pickRecorderType() {
  if (typeof MediaRecorder === "undefined") return null;
  const types = [
    "video/mp4;codecs=avc1,mp4a.40.2",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm",
  ];
  return types.find((type) => MediaRecorder.isTypeSupported(type)) ?? null;
}

function SceneVideo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const stopRef = useRef<() => void>(() => {});
  const [mood, setMood] = useState<Mood>("start");
  const [ending, setEnding] = useState<Ending>("begin");
  const [status, setStatus] = useState<"idle" | "playing" | "saving">("idle");
  const [saveError, setSaveError] = useState("");
  const caption = endings.find((e) => e.key === ending)!.label;
  const moodLabel = moods.find((m) => m.key === mood)!.label;

  useEffect(() => {
    const img = new Image();
    img.src = classroom;
    img.onload = () => {
      imgRef.current = img;
      const ctx = canvasRef.current?.getContext("2d");
      if (ctx) drawFrame(ctx, img, DURATION, caption);
    };
    return () => stopRef.current();
    // caption only matters for the first still frame
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status !== "idle") return;
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && imgRef.current) drawFrame(ctx, imgRef.current, DURATION, caption);
  }, [caption, status]);

  const run = (record: boolean) => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !img || !ctx) return;
    stopRef.current();
    setSaveError("");
    const audio = new AudioContext();
    const master = audio.createGain();
    master.connect(audio.destination);
    let recorder: MediaRecorder | null = null;
    const chunks: Blob[] = [];
    const type = record ? pickRecorderType() : null;
    if (record) {
      if (!type || !canvas.captureStream) {
        setSaveError("이 브라우저에서는 영상 저장이 어렵습니다. 크롬이나 엣지에서 다시 해 주세요.");
        audio.close();
        return;
      }
      const dest = audio.createMediaStreamDestination();
      master.connect(dest);
      const stream = new MediaStream([
        ...canvas.captureStream(30).getVideoTracks(),
        ...dest.stream.getAudioTracks(),
      ]);
      recorder = new MediaRecorder(stream, { mimeType: type });
      recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `KAEC-7초영상.${type.includes("mp4") ? "mp4" : "webm"}`;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(link.href), 4000);
      };
      recorder.start();
    }
    scheduleScore(audio, master, mood);
    const start = performance.now();
    let frame = 0;
    let stopped = false;
    const finish = () => {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(frame);
      if (recorder && recorder.state !== "inactive") recorder.stop();
      audio.close();
      setStatus("idle");
    };
    stopRef.current = finish;
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      drawFrame(ctx, img, elapsed, caption);
      if (elapsed < DURATION) frame = requestAnimationFrame(loop);
      else finish();
    };
    setStatus(record ? "saving" : "playing");
    frame = requestAnimationFrame(loop);
  };

  return (
    <section className="ks-card ks-card-soft ks-scene" aria-labelledby="ks-scene-title">
      <div className="ks-scene-copy">
        <p className="ks-kicker">처음 오는 분을 위한 한 장면 작업실</p>
        <h2 id="ks-scene-title">불 켜진 교실. 첫 수업일까요, 마지막 수업일까요?</h2>
        <p className="ks-lead">
          같은 사진, 같은 종소리로 시작해요. 음악 하나를 바꾸고 마지막 말을 골라 보세요.
          네 가지 장면 중 마음에 드는 7초 영상을 내 폰에 저장할 수 있어요.
        </p>
        <div className="ks-field">
          <span className="ks-label">어떤 기분이 들면 좋을까요?</span>
          <Chips items={moods} value={mood} onChange={setMood} label="음악 분위기" />
        </div>
        <div className="ks-field">
          <span className="ks-label">마지막에 무슨 말을 남길까요?</span>
          <Chips items={endings} value={ending} onChange={setEnding} label="마지막 한마디" />
        </div>
        <p className="ks-now">
          현재 장면 · {moodLabel} / {caption}
        </p>
        <div className="ks-actions">
          {status === "playing" ? (
            <button type="button" className="ks-btn ks-btn-primary" onClick={() => stopRef.current()}>
              <Pause size={16} aria-hidden="true" /> 멈추기
            </button>
          ) : (
            <button
              type="button"
              className="ks-btn ks-btn-primary"
              onClick={() => run(false)}
              disabled={status === "saving"}
            >
              <Play size={16} aria-hidden="true" /> 7초 장면 보기
            </button>
          )}
          <button
            type="button"
            className="ks-btn"
            onClick={() => run(true)}
            disabled={status !== "idle"}
          >
            <Download size={16} aria-hidden="true" />
            {status === "saving" ? "저장하는 중… (7초)" : "이 장면을 내 폰에 저장하기"}
          </button>
        </div>
        {saveError && (
          <p className="ks-error" role="status">
            {saveError}
          </p>
        )}
        <p className="ks-note">교육 현장 사진과 직접 합성한 소리로 해 보는 편집 체험입니다.</p>
      </div>
      <canvas
        ref={canvasRef}
        width={720}
        height={900}
        className="ks-scene-canvas"
        aria-label={`7초 장면 미리보기: ${caption}`}
        role="img"
      />
      <details className="ks-prompt-details ks-scene-more">
        <summary>다음엔 내 사진으로 해 보려면?</summary>
        <ol>
          <li>휴대폰으로 가게나 모임 사진 한 장을 고릅니다.</li>
          <li>CapCut 같은 편집 앱에서 사진을 7초 길이로 놓고, 천천히 확대 효과를 줍니다.</li>
          <li>무료 음악 하나를 고르고, 마지막 2초에 한 줄 문구를 얹습니다.</li>
          <li>문구가 떠오르지 않으면 'AI 실습실 › 글·카드 › 요청문 만들기'를 써 보세요.</li>
        </ol>
        <Link to="/#enrollment" className="ks-link">
          내 가게 안내 영상, 수업에서 함께 만들어 보기 →
        </Link>
      </details>
    </section>
  );
}

/* ───────── 멜로디 놀이 ───────── */

const scales = [
  { key: "bright", label: "밝게", notes: [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33], beat: 0.34 },
  { key: "calm", label: "차분하게", notes: [220, 261.63, 293.66, 329.63, 392, 440, 523.25], beat: 0.55 },
  { key: "fun", label: "신나게", notes: [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25], beat: 0.22 },
] as const;
type ScaleKey = (typeof scales)[number]["key"];

function newMelody(length = 8) {
  const steps: number[] = [Math.floor(Math.random() * 3) + 2];
  while (steps.length < length) {
    const prev = steps[steps.length - 1];
    const move = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
    steps.push(Math.min(6, Math.max(0, prev + move)));
  }
  steps[length - 1] = 0;
  return steps;
}

function MelodyPlay() {
  const [scaleKey, setScaleKey] = useState<ScaleKey>("bright");
  const [melody, setMelody] = useState<number[]>(() => newMelody());
  const [active, setActive] = useState(-1);
  const timers = useRef<number[]>([]);
  const scale = scales.find((s) => s.key === scaleKey)!;

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const play = () => {
    timers.current.forEach(window.clearTimeout);
    const audio = new AudioContext();
    const t0 = audio.currentTime + 0.05;
    melody.forEach((step, index) => {
      tone(audio, audio.destination, scale.notes[step], t0 + index * scale.beat, scale.beat * 1.5, "triangle", 0.2);
      timers.current.push(window.setTimeout(() => setActive(index), index * scale.beat * 1000));
    });
    timers.current.push(
      window.setTimeout(() => {
        setActive(-1);
        audio.close();
      }, (melody.length * scale.beat + 0.8) * 1000),
    );
  };

  return (
    <section className="ks-card ks-card-soft" aria-labelledby="ks-melody-title">
      <p className="ks-kicker">버튼만 눌러 보는 작곡</p>
      <h2 id="ks-melody-title">여덟 개의 음으로 짧은 멜로디 만들기</h2>
      <p className="ks-lead">
        분위기를 고르고 '다시 만들기'를 누르면 새 멜로디가 나와요. 마음에 드는 멜로디가
        나오면 막대를 눌러 한 음씩 바꿔 보세요.
      </p>
      <div className="ks-field">
        <span className="ks-label">어떤 분위기로 할까요?</span>
        <Chips items={scales} value={scaleKey} onChange={setScaleKey} label="멜로디 분위기" />
      </div>
      <div className="ks-melody" role="group" aria-label="멜로디 막대 (누르면 한 음 올라감)">
        {melody.map((step, index) => (
          <button
            type="button"
            key={index}
            className={active === index ? "is-active" : undefined}
            style={{ height: `${36 + step * 18}px` }}
            aria-label={`${index + 1}번째 음, 높이 ${step + 1}`}
            onClick={() =>
              setMelody((current) =>
                current.map((value, i) => (i === index ? (value + 1) % 7 : value)),
              )
            }
          />
        ))}
      </div>
      <div className="ks-actions">
        <button type="button" className="ks-btn ks-btn-primary" onClick={play}>
          <Play size={16} aria-hidden="true" /> 들어 보기
        </button>
        <button type="button" className="ks-btn" onClick={() => setMelody(newMelody())}>
          <RefreshCw size={16} aria-hidden="true" /> 다시 만들기
        </button>
      </div>
      <p className="ks-note">
        만든 멜로디를 노래로 키우고 싶다면, 분위기와 가사 한 줄을 정해 음악 AI(예: Suno)에
        부탁해 보세요.
      </p>
    </section>
  );
}

type SoundItem = "scene" | "melody";
const subTabs = [
  { key: "scene", label: "7초 영상 편집" },
  { key: "melody", label: "멜로디 놀이" },
] as const;

export function SoundStudio({
  item,
  onItem,
}: {
  item: SoundItem;
  onItem: (item: SoundItem) => void;
}) {
  return (
    <div className="ks-panel">
      <SubTabs items={subTabs} value={item} onChange={onItem} label="음악·영상 실습 고르기" />
      {item === "scene" && <SceneVideo />}
      {item === "melody" && <MelodyPlay />}
    </div>
  );
}

export type { SoundItem };
