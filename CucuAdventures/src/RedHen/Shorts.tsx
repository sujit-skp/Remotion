import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { LineStyle } from "./cast";
import { RedHen } from "./RedHen";
import { VERTICAL, ViewCtx } from "./stage";
import { FONT, FPS, OUT, clamp01, pop, ramp } from "./theme";
import { L, LINES } from "./timing";
import { ink } from "./scenes/sets";
import { Thumb } from "./Thumbnails";

// Vertical 9:16 shorts (YouTube Shorts / Reels / TikTok) from the film's moments.
// The scenes are drawn natively for a tall frame (stage.tsx VERTICAL view: camera pulled back, full bleed, no crop),
// with the hook line over the sky, word-by-word captions over the grass, and a "full story" call to action.
export interface ShortDef {
  readonly id: string;
  readonly hook: string;
  readonly sub: string;
  readonly segs: [number, number][]; // film time ranges, played back to back
  readonly thumb: number; // which thumbnail (Thumbnails.tsx) closes the short — platforms let you pick it as the cover frame
}

export const SHORTS: ShortDef[] = [
  {
    id: "Short-1-Nobody-Helps",
    thumb: 1,
    hook: "Nobody wants to help her! 😤",
    sub: "The golden seed…",
    segs: [
      [0.3, 18.5],
      [L(27, "BENNY").start - 0.25, L(33, "RUBY").end + 0.25],
    ],
  },
  {
    id: "Short-2-Its-Alive",
    thumb: 2,
    hook: "Will the golden seeds grow? 🌱",
    sub: "Day 1… Day 2… Day 3…",
    segs: [[L(34, "NARRATOR").start - 0.25, L(42, "POPPY").end + 0.5]],
  },
  {
    id: "Short-3-Big-Wind",
    thumb: 1,
    hook: "A HUGE gust of wind… 🌪️",
    sub: "Watch what happens to Benny 😂",
    segs: [[L(61, "NARRATOR").start - 0.2, L(67, "NARRATOR").end + 0.3]],
  },
  {
    id: "Short-4-Sneeze",
    thumb: 3,
    hook: "Wait for the sneeze… 🤧",
    sub: "Baking day goes wrong!",
    segs: [[L(91, "NARRATOR").start - 0.1, L(96, "BENNY").end + 0.2]],
  },
  {
    id: "Short-5-Share",
    thumb: 4,
    hook: "Should she share? 🍞",
    sub: "Tell us in the comments! 👇",
    segs: [[L(99, "RUBY").start - 0.4, L(108, "NARRATOR").end + 0.6]],
  },
];

const segLen = (s: [number, number]) => s[1] - s[0];
// The story part, then THUMB_FRAMES of the matching thumbnail at the very end (usable as the Short's cover frame)
export const THUMB_FRAMES = 6; // 0.2 s
const storyFrames = (d: ShortDef) => Math.round(d.segs.reduce((a, s) => a + segLen(s), 0) * FPS);
export const shortFrames = (d: ShortDef) => storyFrames(d) + THUMB_FRAMES;

// Which film moment a short frame shows
const filmTime = (d: ShortDef, t: number) => {
  let acc = 0;
  for (const s of d.segs) {
    if (t < acc + segLen(s) || s === d.segs[d.segs.length - 1]) return s[0] + (t - acc);
    acc += segLen(s);
  }
  return 0;
};

const SPEAKER_COL: Record<string, string> = {
  RUBY: "#ff6b5e",
  PIP: "#ffd23f",
  POPPY: "#ff9ec4",
  BENNY: "#ffb3c6",
  DAISY: "#ffffff",
  MILO: "#ffb066",
  OWL: "#e8cda0",
  ALL: "#7ed957",
  "PIP & POPPY": "#ffd23f",
};

// Word-by-word captions: the 2–4 word chunk around the current word, current word in yellow
const Captions: React.FC<{ readonly tf: number }> = ({ tf }) => {
  const line = LINES.find((l) => tf >= l.start - 0.05 && tf <= l.end + 0.25);
  if (!line || !line.words.length) return null;
  const words = line.words;
  let wi = words.findIndex((w) => tf < w.e + 0.05);
  if (wi < 0) wi = words.length - 1;
  // chunks break after punctuation or every 4 words
  const chunks: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => {
    cur.push(i);
    if (/[.!?,…]$/.test(w.w) || cur.length >= 4) {
      chunks.push(cur);
      cur = [];
    }
  });
  if (cur.length) chunks.push(cur);
  const chunk = chunks.find((c) => c.includes(wi)) ?? chunks[0];
  const speaker = line.speaker === "NARRATOR" ? null : line.speaker;
  return (
    <div style={{ textAlign: "center", padding: "0 50px" }}>
      {speaker && (
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: SPEAKER_COL[speaker] ?? "#fff", ...ink(8), marginBottom: 6 }}>
          {speaker === "PIP & POPPY" ? "Pip & Poppy" : speaker[0] + speaker.slice(1).toLowerCase()}
        </div>
      )}
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 82, lineHeight: 1.12, color: "#fff", ...ink(14) }}>
        {chunk.map((i) => {
          const w = words[i];
          const on = i === wi && tf >= w.s - 0.05;
          const s = on ? 1 + 0.12 * (1 - ramp(tf, w.s, w.s + 0.18)) : 1;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 12px", color: on ? "#ffd23f" : "#fff", transform: `scale(${s})` }}>
              {w.w.replace(/^"|"$/g, "")}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const Short: React.FC<{ readonly n: number; readonly line?: LineStyle }> = ({ n, line = "self" }) => {
  const d = SHORTS[n];
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const total = storyFrames(d) / FPS;
  const tf = filmTime(d, t);
  const cta = ramp(t, total - 2.6, total - 2.3);
  let acc = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: OUT }}>
      {/* the story, drawn for the tall frame */}
      <ViewCtx.Provider value={VERTICAL}>
        {d.segs.map((s, i) => {
          const from = Math.round(acc * FPS);
          acc += segLen(s);
          return (
            <Sequence key={i} from={from} durationInFrames={Math.round(segLen(s) * FPS)}>
              <Sequence from={-Math.round(s[0] * FPS)}>
                <RedHen line={line} />
              </Sequence>
            </Sequence>
          );
        })}
      </ViewCtx.Provider>
      {/* a quick flash on each cut between moments */}
      {d.segs.slice(1).map((_, i) => {
        const at = d.segs.slice(0, i + 1).reduce((a, s) => a + segLen(s), 0);
        const o = 1 - clamp01(Math.abs(t - at) / 0.12);
        return o > 0 ? <AbsoluteFill key={i} style={{ backgroundColor: "#fffaf0", opacity: o }} /> : null;
      })}
      {/* hook, over the sky (starts below the Cucu watermark in the top-left corner) */}
      <div style={{ position: "absolute", top: 165, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 50px" }}>
        <div style={{ transform: `scale(${pop(t, 0.05, 0.45)}) rotate(${Math.sin(t * 2.2) * 1.5}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: "#fff", ...ink(16), textShadow: "0 10px 0 rgba(59,36,23,0.45)" }}>
          {d.hook}
        </div>
        <div
          style={{
            marginTop: 18,
            transform: `scale(${pop(t, 0.5, 0.4)})`,
            padding: "4px 32px 10px",
            borderRadius: 40,
            background: "#ffd23f",
            border: `6px solid ${OUT}`,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 46,
            color: OUT,
          }}
        >
          {d.sub}
        </div>
      </div>
      {/* captions, then the call to action, over the grass */}
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: 1 - cta, position: "absolute", width: "100%" }}>
          <Captions tf={tf} />
        </div>
        {cta > 0 && (
          <div
            style={{
              transform: `scale(${pop(t, total - 2.6, 0.45)})`,
              padding: "16px 44px 24px",
              borderRadius: 50,
              background: "#e8304f",
              border: `8px solid ${OUT}`,
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 62,
              color: "#fff",
              textAlign: "center",
              lineHeight: 1.05,
              boxShadow: "0 10px 0 rgba(59,36,23,0.4)",
            }}
          >
            ▶ Full story on our channel!
            <div style={{ fontSize: 40, color: "#ffe9b8" }}>The Little Red Hen 🐔</div>
          </div>
        )}
      </div>
      {/* the cover thumbnail, for the last 0.2 s */}
      <Sequence from={storyFrames(d)} durationInFrames={THUMB_FRAMES}>
        <Thumb n={d.thumb} />
      </Sequence>
    </AbsoluteFill>
  );
};
