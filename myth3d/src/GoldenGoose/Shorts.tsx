import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { GoldenGoose } from "./GoldenGoose";
import { VERTICAL, ViewCtx } from "./stage";
import { FONT, FPS, G, clamp01, pop, ramp } from "./theme";
import { L, LINES } from "./timing";
import { Thumb } from "./Thumbnails";

// Five vertical 9:16 shorts (YouTube Shorts / Reels / TikTok) from the film's best moments, each under 60 s.
// The film's sets are drawn natively for the tall frame (VERTICAL view), with a hook line over the sky,
// word-by-word captions low on the screen, a "full story" call to action, and the cover thumbnail for the last 0.2 s.
export interface ShortDef {
  readonly id: string;
  readonly hook: string;
  readonly sub: string;
  readonly segs: [number, number][]; // film time ranges, played back to back
  readonly thumb: number;
}

export const SHORTS: ShortDef[] = [
  { id: "Short-1-Real-Gold", thumb: 1, hook: "Is it REAL gold?! 🥚✨", sub: "Look what's in the nest…", segs: [[L(19, "NARRATOR").start - 0.3, L(31, "JACK").end + 0.3]] },
  { id: "Short-2-Are-You-Sure", thumb: 1, hook: "Are you SURE?! 😂", sub: "The goldsmith's answer…", segs: [[L(36, "NARRATOR").start - 0.3, L(47, "JACK").end + 0.3]] },
  { id: "Short-3-Count-The-Eggs", thumb: 2, hook: "Count the golden eggs! 🥚", sub: "1… 2… 3… 4… 5!", segs: [[L(56, "NARRATOR").start - 0.3, L(64, "JACK").end + 0.3]] },
  {
    id: "Short-4-Too-Greedy",
    thumb: 2,
    hook: "Don't be TOO greedy… 😢",
    sub: "Jack's big mistake",
    segs: [
      [L(124, "JACK").start - 0.3, L(130, "NARRATOR").end + 0.2],
      [L(134, "JACK").start - 0.2, L(134, "JACK").end + 0.5],
    ],
  },
  {
    id: "Short-5-Greatest-Treasure",
    thumb: 3,
    hook: "The greatest treasure 💛",
    sub: "It isn't gold…",
    segs: [
      [L(186, "NARRATOR").start - 0.3, L(193, "JACK").end + 0.3],
      [L(196, "NARRATOR").start - 0.2, L(196, "NARRATOR").end + 0.5],
    ],
  },
];

const segLen = (s: [number, number]) => s[1] - s[0];
export const THUMB_FRAMES = 6; // 0.2 s
const storyFrames = (d: ShortDef) => Math.round(d.segs.reduce((a, s) => a + segLen(s), 0) * FPS);
export const shortFrames = (d: ShortDef) => storyFrames(d) + THUMB_FRAMES;

const filmTime = (d: ShortDef, t: number) => {
  let acc = 0;
  for (const s of d.segs) {
    if (t < acc + segLen(s) || s === d.segs[d.segs.length - 1]) return s[0] + (t - acc);
    acc += segLen(s);
  }
  return 0;
};

const SPEAKER_COL: Record<string, string> = { JACK: "#ffc93c", GOLDIE: "#ffffff", HENRY: "#d9e6c0", GOLDSMITH: "#c9b8ff", EMMA: "#ff9fb8", NOAH: "#8fd0ff", LILY: "#d2c2ff", KIDS: "#a6e8b0" };
const stroke = (w: number, c = "#5a3a22"): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${c}`, paintOrder: "stroke fill" });

// Word-by-word captions: the 2–4 word chunk around the current word, the current word in gold
const Captions: React.FC<{ readonly tf: number }> = ({ tf }) => {
  const line = LINES.find((l) => tf >= l.start - 0.05 && tf <= l.end + 0.25);
  if (!line || !line.words.length) return null;
  const words = line.words;
  let wi = words.findIndex((w) => tf < w.e + 0.05);
  if (wi < 0) wi = words.length - 1;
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
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 42, color: SPEAKER_COL[speaker] ?? "#fff", ...stroke(6), marginBottom: 6 }}>
          {speaker === "KIDS" ? "Emma, Noah & Lily" : speaker[0] + speaker.slice(1).toLowerCase()}
        </div>
      )}
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 84, lineHeight: 1.12, color: "#fff", ...stroke(10), textShadow: "0 6px 12px rgba(59,36,23,0.35)" }}>
        {chunk.map((i) => {
          const w = words[i];
          const on = i === wi && tf >= w.s - 0.05;
          const s = on ? 1 + 0.12 * (1 - ramp(tf, w.s, w.s + 0.18)) : 1;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 12px", color: on ? G.gold : "#fff", transform: `scale(${s})` }}>
              {w.w.replace(/^"|"$/g, "")}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const GooseShort: React.FC<{ readonly n: number }> = ({ n }) => {
  const d = SHORTS[n];
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const total = storyFrames(d) / FPS;
  const tf = filmTime(d, t);
  const cta = ramp(t, total - 2.6, total - 2.3);
  let acc = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#3b2417" }}>
      <ViewCtx.Provider value={VERTICAL}>
        {d.segs.map((s, i) => {
          const from = Math.round(acc * FPS);
          acc += segLen(s);
          return (
            <Sequence key={i} from={from} durationInFrames={Math.round(segLen(s) * FPS)}>
              <Sequence from={-Math.round(s[0] * FPS)}>
                <GoldenGoose />
              </Sequence>
            </Sequence>
          );
        })}
      </ViewCtx.Provider>
      {d.segs.slice(1).map((_, i) => {
        const at = d.segs.slice(0, i + 1).reduce((a, s) => a + segLen(s), 0);
        const o = 1 - clamp01(Math.abs(t - at) / 0.12);
        return o > 0 ? <AbsoluteFill key={i} style={{ backgroundColor: "#fffaf0", opacity: o }} /> : null;
      })}
      {/* hook, below the watermark */}
      <div style={{ position: "absolute", top: 165, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 50px" }}>
        <div style={{ transform: `scale(${pop(t, 0.05, 0.45)}) rotate(${Math.sin(t * 2.2) * 1.5}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: "#fff8e6", ...stroke(8, G.goldDark), textShadow: "0 8px 0 #b8741e, 0 14px 24px rgba(59,36,23,0.35)" }}>
          {d.hook}
        </div>
        <div style={{ marginTop: 18, transform: `scale(${pop(t, 0.5, 0.4)})`, padding: "4px 32px 10px", borderRadius: 26, background: G.gold, border: `5px solid ${G.goldDark}`, fontFamily: FONT, fontWeight: 800, fontSize: 46, color: "#6b4316" }}>{d.sub}</div>
      </div>
      {/* captions, then the call to action */}
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: 1 - cta, position: "absolute", width: "100%" }}>
          <Captions tf={tf} />
        </div>
        {cta > 0 && (
          <div
            style={{
              transform: `scale(${pop(t, total - 2.6, 0.45)})`,
              padding: "16px 44px 24px",
              borderRadius: 34,
              background: "#e8634a",
              border: "5px solid #b8432e",
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 62,
              color: "#fff",
              textAlign: "center",
              lineHeight: 1.05,
              boxShadow: "0 10px 0 rgba(120,50,30,0.4)",
            }}
          >
            ▶ Full story on our channel!
            <div style={{ fontSize: 40, color: "#ffe9b8" }}>The Goose with the Golden Eggs 🪿</div>
          </div>
        )}
      </div>
      <Sequence from={storyFrames(d)} durationInFrames={THUMB_FRAMES}>
        <Thumb n={d.thumb} />
      </Sequence>
    </AbsoluteFill>
  );
};
