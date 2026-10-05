import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { LastDrop } from "./LastDrop";
import { VERTICAL, ViewCtx } from "./stage";
import { FONT, FPS, P, clamp01, pop, ramp } from "./theme";
import { L, LINES } from "./timing";
import { Thumb } from "./Thumbnails";
import { HideCtx } from "../GoldenGoose/hide";
import slots1 from "./caption-slots/Short-1-No-Water.json";
import slots2 from "./caption-slots/Short-2-Meet-Wally.json";
import slots3 from "./caption-slots/Short-3-Bath-Monster.json";
import slots4 from "./caption-slots/Short-4-Toothbrush-Race.json";
import slots5 from "./caption-slots/Short-5-Water-Challenge.json";

// Five vertical 9:16 shorts (YouTube Shorts / Reels / TikTok) from the film's best moments, each under 60 s.
// The film's sets are drawn natively for the tall frame (VERTICAL view), with a hook line over the sky (≈4 s),
// word-by-word captions low on the screen, a "full story" call to action, and the cover thumbnail for the last 0.2 s.
export interface ShortDef {
  readonly id: string;
  readonly hook: string;
  readonly sub: string;
  readonly segs: [number, number][]; // film time ranges, played back to back
  readonly thumb: number;
}

export const SHORTS: ShortDef[] = [
  { id: "Short-1-No-Water", thumb: 2, hook: "There's NO water?! 😱", sub: "Drip… drip… plop!", segs: [[L(28, "NARRATOR").start - 0.3, L(45, "EMMA").end + 0.4]] },
  { id: "Short-2-Meet-Wally", thumb: 1, hook: "A talking water drop! 💧", sub: "Meet Wally!", segs: [[L(79, "NARRATOR").start - 0.3, L(98, "WALLY").end + 0.4]] },
  {
    id: "Short-3-Bath-Monster",
    thumb: 3,
    hook: "The bathtub is OVERFLOWING! 🛁",
    sub: "Meet the Bath Monster",
    segs: [
      [L(173, "NARRATOR").start - 0.3, L(183, "MONSTER").end + 0.3],
      [L(188, "NARRATOR").start - 0.2, L(197, "NARRATOR").end + 0.4],
    ],
  },
  { id: "Short-4-Toothbrush-Race", thumb: 4, hook: "The Toothbrush Race! 🪥", sub: "Who will win?", segs: [[L(199, "WALLY").start - 0.3, L(221, "MAX").end + 0.4]] },
  { id: "Short-5-Water-Challenge", thumb: 5, hook: "Can YOU get 5 out of 5? 🏆", sub: "Shout the answer!", segs: [[L(246, "WALLY").start - 0.3, L(265, "NARRATOR").end + 0.4]] },
];

const segLen = (s: [number, number]) => s[1] - s[0];
export const THUMB_FRAMES = 6; // 0.2 s
// The hook pops in at the start, stays ~4 s, then pops away; the captions start only after it has gone
export const HOOK_OUT = 3.7; // seconds: the hook starts leaving
export const HOOK_END = 4.1; // seconds: the hook is gone, captions fade in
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

const stroke = (w: number, c = "#123f73"): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${c}`, paintOrder: "stroke fill" });

// ---------------------------------------------------------------- caption placement
// Four places a caption can sit (centre y in the 1080×1920 frame). For each caption chunk the one with the least
// character/prop coverage wins (measured per frame by tools/caption-slots.mjs into caption-slots/<id>.json);
// the bottom is preferred when it's clear. Without measurements the caption stays at the bottom.
export const CAPTION_SLOTS = [1540, 1250, 760, 450];
const SLOT_BIAS = [0, 0.02, 0.04, 0.05];
const SLOT_DATA: { occ: number[][] }[] = [slots1, slots2, slots3, slots4, slots5];

// The 2–4 word chunk being spoken at film time tf, and when it starts and ends (film time)
const chunkAt = (tf: number) => {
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
  const k = Math.max(0, chunks.findIndex((c) => c.includes(wi)));
  const t0 = k === 0 ? line.start - 0.05 : words[chunks[k][0]].s;
  const t1 = k < chunks.length - 1 ? words[chunks[k + 1][0]].s : line.end + 0.25;
  return { t0, t1 };
};

// Best slot for the chunk at short time t (tf = the matching film time)
const slotFor = (n: number, t: number, tf: number) => {
  const occ = SLOT_DATA[n]?.occ ?? [];
  const ch = chunkAt(tf);
  if (!ch || !occ.length) return 0;
  const a = Math.max(0, Math.floor((ch.t0 + t - tf) * FPS));
  const b = Math.min(occ.length - 1, Math.ceil((ch.t1 + t - tf) * FPS));
  if (b < a) return 0;
  let best = 0;
  let bestScore = Infinity;
  CAPTION_SLOTS.forEach((_, k) => {
    let sum = 0;
    for (let f = a; f <= b; f++) sum += occ[f]?.[k] ?? 0;
    const score = sum / (b - a + 1) + SLOT_BIAS[k];
    if (score < bestScore) {
      bestScore = score;
      best = k;
    }
  });
  return best;
};

// Word-by-word captions: the 2–4 word chunk around the current word, the current word in gold (no speaker names)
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
  return (
    <div style={{ textAlign: "center", padding: "0 50px" }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 84, lineHeight: 1.12, color: "#fff", ...stroke(10), textShadow: "0 6px 12px rgba(18,63,115,0.35)" }}>
        {chunk.map((i) => {
          const w = words[i];
          const on = i === wi && tf >= w.s - 0.05;
          const s = on ? 1 + 0.12 * (1 - ramp(tf, w.s, w.s + 0.18)) : 1;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 12px", color: on ? "#ffe23f" : "#fff", transform: `scale(${s})` }}>
              {w.w.replace(/^"|"$/g, "")}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// mode: "final" (the Short) · "plain" (film only, for measuring) · "masked" (film only, characters + key props hidden)
export const LastDropShort: React.FC<{ readonly n: number; readonly mode?: "final" | "plain" | "masked" }> = ({ n, mode = "final" }) => {
  const d = SHORTS[n];
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const total = storyFrames(d) / FPS;
  const tf = filmTime(d, t);
  const cta = ramp(t, total - 2.6, total - 2.3);
  let acc = 0;
  const film = (
    <ViewCtx.Provider value={VERTICAL}>
      {d.segs.map((s, i) => {
        const from = Math.round(acc * FPS);
        acc += segLen(s);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.round(segLen(s) * FPS)}>
            <Sequence from={-Math.round(s[0] * FPS)}>
              <LastDrop pops={false} />
            </Sequence>
          </Sequence>
        );
      })}
    </ViewCtx.Provider>
  );
  if (mode !== "final") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#123f73" }}>
        <HideCtx.Provider value={mode === "masked"}>{film}</HideCtx.Provider>
      </AbsoluteFill>
    );
  }
  acc = 0;
  const slotY = CAPTION_SLOTS[slotFor(n, t, tf)];
  return (
    <AbsoluteFill style={{ backgroundColor: "#123f73" }}>
      <ViewCtx.Provider value={VERTICAL}>
        {d.segs.map((s, i) => {
          const from = Math.round(acc * FPS);
          acc += segLen(s);
          return (
            <Sequence key={i} from={from} durationInFrames={Math.round(segLen(s) * FPS)}>
              <Sequence from={-Math.round(s[0] * FPS)}>
                <LastDrop pops={false} />
              </Sequence>
            </Sequence>
          );
        })}
      </ViewCtx.Provider>
      {d.segs.slice(1).map((_, i) => {
        const at = d.segs.slice(0, i + 1).reduce((a, s) => a + segLen(s), 0);
        const o = 1 - clamp01(Math.abs(t - at) / 0.12);
        return o > 0 ? <AbsoluteFill key={i} style={{ backgroundColor: "#f4fbff", opacity: o }} /> : null;
      })}
      {/* hook, below the watermark: only for the first ~4 s */}
      {t < HOOK_END && (
      <div style={{ position: "absolute", top: 165, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 50px", opacity: 1 - ramp(t, HOOK_OUT + 0.15, HOOK_END), transform: `scale(${1 - 0.25 * ramp(t, HOOK_OUT, HOOK_END)})` }}>
        <div style={{ transform: `scale(${pop(t, 0.05, 0.45)}) rotate(${Math.sin(t * 2.2) * 1.5}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: "#ffffff", ...stroke(8, P.waterDeep), textShadow: "0 8px 0 #1660b0, 0 14px 24px rgba(18,63,115,0.35)" }}>
          {d.hook}
        </div>
        <div style={{ marginTop: 18, transform: `scale(${pop(t, 0.5, 0.4)})`, padding: "4px 32px 10px", borderRadius: 26, background: P.sun, border: "5px solid #e0a800", fontFamily: FONT, fontWeight: 800, fontSize: 46, color: "#7a4a00" }}>{d.sub}</div>
      </div>
      )}
      {/* captions: placed per chunk where no character or key prop is */}
      <div style={{ position: "absolute", top: slotY - 150, left: 0, right: 0, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: ramp(t, HOOK_END, HOOK_END + 0.3) * (1 - cta), position: "absolute", width: "100%" }}>
          <Captions tf={tf} />
        </div>
      </div>
      {/* the call to action, at the bottom */}
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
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
            <div style={{ fontSize: 40, color: "#ffe9b8" }}>The Last Drop 💧</div>
          </div>
        )}
      </div>
      <Sequence from={storyFrames(d)} durationInFrames={THUMB_FRAMES}>
        <Thumb n={d.thumb} />
      </Sequence>
    </AbsoluteFill>
  );
};
