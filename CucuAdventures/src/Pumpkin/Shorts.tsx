import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import hooksVo from "../../Stories/5 the Little Pumpkin/shorts/voiceover.json";
import { HideCtx } from "../GoldenGoose/hide";
import { FilmAudio, ShotAt } from "./Film";
import { ViewCtx, camAt, type CamK } from "./kit";
import { TITLE_FONT, backOut, clamp01, ramp } from "./theme";
import { FPS, L, LINES, W, type Word } from "./timing";
import slots1 from "./caption-slots/short1.json";
import slots2 from "./caption-slots/short2.json";
import slots3 from "./caption-slots/short3.json";
import slots4 from "./caption-slots/short4.json";
import slots5 from "./caption-slots/short5.json";

// Vertical Shorts (1080×1920, rendered ×2 → 2160×3840), built to the new Shorts rules (Stories/5 the Little Pumpkin/shorts-plan.md):
// a NEW spoken hook from frame 0 over 1.6 s of the payoff, then the scene leading in (music only) until the hook ends,
// then the story span with the film's own sound; big on-screen text for the first 2 s, then word-by-word captions in
// the clearest slot (measured by tools/caption-slots.mjs); join-in bubbles; the last line loops back into the hook.

export interface ShortDef {
  readonly id: string;
  readonly hook: number; // line index in shorts/voiceover.json
  readonly teaser: number; // film time of the payoff shown under the start of the hook
  readonly segs: [number, number][]; // film time spans played back to back after the hook
  readonly onScreen: string; // big text for the first 2 s (different words from the spoken hook)
  readonly cam: CamK[]; // vertical camera keys over FILM time [t, x, y, zoom]
  readonly joinIn?: { at: number; until: number; text: string; col: string }[]; // big join-in bubbles (film time)
  readonly textTop?: number; // screen y of the on-screen text and join-in bubbles (default 230: the sky); set it where no one stands
}

const TEASE = 1.6; // seconds of payoff under the start of the hook

export const SHORTS: ShortDef[] = [
  {
    id: "Short-1-Magic-Words",
    hook: 0,
    teaser: L(98).start + 1.2,
    segs: [[L(96).start - 0.15, L(99).end + 0.35]],
    onScreen: "SAY IT WITH ME! ✨",
    // Toby (x 985) with Goldie (805) and Flicker (1135) above him and Hiccup (1150) beside him; Mama hedgehog (from x 1359) stays out
    // zoom 2.05 → the frame shows world x ≈ 722–1248: Goldie (750–860) and Hiccup's spines (to ≈ 1215) inside with a margin
    cam: [
      [600, 985, 880, 2.05],
      [L(98).start, 985, 880, 2.05],
      [L(98).start + 0.6, 985, 875, 2.08],
    ],
    joinIn: [
      { at: W(97, "Glow", 0) - 0.1, until: W(97, "Glow", 2) - 0.15, text: "GLOW, TOBY, GLOW!", col: "#ff8a1f" },
      { at: W(97, "Glow", 2) - 0.1, until: L(97).end + 0.4, text: "GLOW, TOBY, GLOW!", col: "#8f4fe0" },
    ],
  },
  {
    id: "Short-2-Count-To-3",
    hook: 1,
    teaser: W(18, "tongue") + 0.3,
    segs: [[L(17).start - 0.15, L(20).end + 0.4]],
    onScreen: "1… 2… 3… GLOW? 🎃",
    // Toby's corner (x 1750, ±92) at zoom 2.2: frame x ≈ 1505–1995, so the class pumpkin at 1440 (to ≈1490) stays out
    cam: [
      [100, 1750, 900, 2.2],
      [L(19).start, 1750, 890, 2.2],
    ],
    joinIn: [
      { at: W(17, "One"), until: W(17, "two"), text: "1", col: "#ff8a1f" },
      { at: W(17, "two"), until: W(17, "three"), text: "1 · 2", col: "#8f4fe0" },
      { at: W(17, "three"), until: W(17, "GLOW"), text: "1 · 2 · 3", col: "#3ec98a" },
      { at: W(17, "GLOW"), until: W(17, "GLOW") + 1.6, text: "GLOW!", col: "#ff8a1f" },
      { at: W(18, "nothing", 0) - 0.1, until: W(18, "nothing", 0) + 2.2, text: "…", col: "#8f4fe0" },
    ],
  },
  {
    id: "Short-3-Tickle-Sneeze",
    hook: 2,
    teaser: W(52, "achoo") + 0.15,
    segs: [[L(51).start - 0.15, L(53).end + 0.4]],
    onScreen: "DON'T SNEEZE! 🍂",
    // two-shot: Toby (x 1158–1342) and all of Tickles (crown x 1397–1803, top y ≈ 499) at zoom 1.45 → frame x ≈ 1108–1852
    // (~50 px margins); when Toby rolls back into the moss the camera follows him (x ≈ 628–1372) and Tickles is fully out
    cam: [
      [300, 1480, 860, 1.45],
      [W(52, "rolled"), 1480, 860, 1.45],
      [W(52, "plop") + 0.6, 1000, 860, 1.45],
    ],
    joinIn: [
      { at: W(52, "achoo") - 1.4, until: W(52, "achoo"), text: "AH… AH…", col: "#8f4fe0" },
      { at: W(52, "achoo"), until: W(52, "achoo") + 1.5, text: "ACHOO! 🍂", col: "#ff8a1f" },
    ],
  },
  {
    id: "Short-4-Bell-Trick",
    hook: 3,
    teaser: W(80, "ding") + 0.25,
    segs: [[L(78).start - 0.15, L(81).end + 0.4]],
    onScreen: "CAN YOU GUESS? 🔔",
    // Toby (x 460–620) and the bell (703–937) at zoom 1.8 (frame x 420–1020) → along the rope to the windmill (blades 1385–1895, top 322) → the nudge with Toby
    // at 1840 (frame 1360–1960 at zoom 1.8) → the bell tipping over and Goldie bouncing out (frame 700–1300)
    cam: [
      [400, 720, 760, 1.8],
      [W(78, "rope") - 0.2, 720, 760, 1.8],
      [W(78, "wheel") + 0.3, 1640, 760, 1.9],
      [L(79).start + 0.2, 720, 760, 1.8],
      [W(80, "rolled"), 720, 760, 1.8],
      [W(80, "nudge") - 0.1, 1660, 760, 1.8],
      [W(80, "pulled") - 0.3, 1660, 760, 1.8],
      [W(80, "tipped") + 0.2, 1000, 760, 1.8],
    ],
    joinIn: [
      { at: W(80, "whoosh"), until: W(80, "whoosh") + 1.5, text: "WHOOSH! 💨", col: "#3ec98a" },
      { at: W(80, "ding"), until: W(80, "ding") + 1.5, text: "DING! 🔔", col: "#ff8a1f" },
    ],
  },
  {
    id: "Short-5-Two-Words",
    hook: 4,
    teaser: W(120, "Glow", 2) + 0.5,
    segs: [[L(117).start - 0.15, L(121).end + 0.4]],
    onScreen: "2 WORDS = MAGIC ✨",
    textTop: 790, // between the stage front (screen y ≈ 700) and the kids' heads (≈ 1040), clear of the Mayor
    // the middle of the square at zoom 2.08: frame x ≈ 700–1220 holds the Mayor on the stage and the four kids (715–1165);
    // Toby (from 1264) and the pumpkin rows (to 560 / from 1370) stay out. Centre y 800 puts the kids at screen y
    // ≈ 1040–1400, clear of the bottom caption band (1410–1670); Goldie (y 240) is above the frame, fully out.
    cam: [
      [700, 960, 800, 2.08],
      [L(121).end, 960, 800, 2.08],
    ],
    joinIn: [
      { at: W(117, "thank"), until: W(117, "thank") + 1.6, text: "THANK YOU! 💛", col: "#ff5c9a" },
      { at: W(120, "Glow", 0), until: W(120, "Hundreds"), text: "GLOW! GLOW! GLOW!", col: "#ff8a1f" },
    ],
  },
];

// ---------- timeline ----------
const hookLine = (d: ShortDef) => hooksVo.lines[d.hook];
const hookLen = (d: ShortDef) => hookLine(d).end - hookLine(d).start + 0.3;
const segLen = (s: [number, number]) => s[1] - s[0];
export const shortFrames = (d: ShortDef) => Math.round((hookLen(d) + d.segs.reduce((a, s) => a + segLen(s), 0)) * FPS);
// film time shown at short time t: the teaser, the lead-in before the first span, then the spans
const filmTime = (d: ShortDef, t: number) => {
  const h = hookLen(d);
  if (t < TEASE) return d.teaser + t;
  if (t < h) return d.segs[0][0] - (h - t);
  let acc = h;
  for (const s of d.segs) {
    if (t < acc + segLen(s) || s === d.segs[d.segs.length - 1]) return s[0] + (t - acc);
    acc += segLen(s);
  }
  return 0;
};

// ---------- captions ----------
export const CAPTION_SLOTS = [1540, 1250, 760, 450];
const SLOT_BIAS = [0, 0.02, 0.04, 0.05];
const SLOT_DATA: { occ: number[][] }[] = [slots1, slots2, slots3, slots4, slots5];

const chunksOf = (words: Word[]) => {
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
  return chunks;
};

// The words being spoken at short time t (the hook line, or the film line at film time tf), with their time base
const spokenAt = (d: ShortDef, t: number, tf: number): { words: Word[]; now: number } | null => {
  const hl = hookLine(d);
  if (t < hookLen(d)) {
    const now = hl.start - 0.05 + t;
    return now <= hl.end + 0.25 ? { words: hl.words as Word[], now } : null;
  }
  const line = LINES.find((l) => tf >= l.start - 0.05 && tf <= l.end + 0.25);
  return line && line.words.length ? { words: line.words, now: tf } : null;
};

const slotFor = (n: number, t: number, d: ShortDef, tf: number) => {
  const occ = SLOT_DATA[n]?.occ ?? [];
  const sp = spokenAt(d, t, tf);
  if (!sp || !occ.length) return 0;
  const { words, now } = sp;
  let wi = words.findIndex((w) => now < w.e + 0.05);
  if (wi < 0) wi = words.length - 1;
  const chunks = chunksOf(words);
  const k = Math.max(0, chunks.findIndex((c) => c.includes(wi)));
  const c0 = words[chunks[k][0]].s - 0.05;
  const c1 = k < chunks.length - 1 ? words[chunks[k + 1][0]].s : words[words.length - 1].e + 0.25;
  const a = Math.max(0, Math.floor((t + (c0 - now)) * FPS));
  const b = Math.min(occ.length - 1, Math.ceil((t + (c1 - now)) * FPS));
  if (b < a) return 0;
  let best = 0;
  let bestScore = Infinity;
  CAPTION_SLOTS.forEach((_, s) => {
    let sum = 0;
    for (let f = a; f <= b; f++) sum += occ[f]?.[s] ?? 0;
    const score = sum / (b - a + 1) + SLOT_BIAS[s];
    if (score < bestScore) {
      bestScore = score;
      best = s;
    }
  });
  return best;
};

const outline = (w: number, c: string): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${c}`, paintOrder: "stroke fill" });

const Captions: React.FC<{ words: Word[]; now: number }> = ({ words, now }) => {
  let wi = words.findIndex((w) => now < w.e + 0.05);
  if (wi < 0) wi = words.length - 1;
  const chunk = chunksOf(words).find((c) => c.includes(wi)) ?? [];
  return (
    <div style={{ textAlign: "center", padding: "0 60px" }}>
      <div style={{ fontFamily: TITLE_FONT, fontWeight: 800, fontSize: 86, lineHeight: 1.12, color: "#fff", ...outline(11, "#3a1f5c"), textShadow: "0 6px 12px rgba(30,10,60,0.4)" }}>
        {chunk.map((i) => {
          const w = words[i];
          const on = i === wi && now >= w.s - 0.05;
          const s = on ? 1 + 0.12 * (1 - ramp(now, w.s, w.s + 0.18)) : 1;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 12px", color: on ? "#ffd21f" : "#fff", transform: `scale(${s})` }}>
              {w.w.replace(/^"|"$/g, "")}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- the Short ----------
// mode: "final" · "plain" (picture only, for caption-slots.mjs) · "masked" (picture with the characters hidden)
export const PumpkinShort: React.FC<{ n: number; mode?: "final" | "plain" | "masked" }> = ({ n, mode = "final" }) => {
  const d = SHORTS[n];
  const t = useCurrentFrame() / FPS;
  const tf = filmTime(d, t);
  const cam = camAt(tf, d.cam);
  const picture = (
    <ViewCtx.Provider value={{ w: 1080, h: 1920, cam, hideScreen: true }}>
      <ShotAt t={tf} />
    </ViewCtx.Provider>
  );
  if (mode !== "final")
    return (
      <AbsoluteFill style={{ backgroundColor: "#2a1a4a" }}>
        <HideCtx.Provider value={mode === "masked"}>{picture}</HideCtx.Provider>
      </AbsoluteFill>
    );

  const h = hookLen(d);
  const hl = hookLine(d);
  const sp = spokenAt(d, t, tf);
  const slotY = CAPTION_SLOTS[slotFor(n, t, d, tf)];
  const big = clamp01(t / 0.25) * (1 - ramp(t, 1.85, 2.1));
  const capsOn = t > 2.05;
  let acc = h;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a1a4a" }}>
      {picture}
      {/* a quick flash where the teaser cuts into the lead-in, and between spans */}
      {[TEASE, ...d.segs.slice(1).map((_, i) => h + d.segs.slice(0, i + 1).reduce((a, s) => a + segLen(s), 0))].map((at, i) => {
        const o = 1 - clamp01(Math.abs(t - at) / 0.1);
        return o > 0 ? <AbsoluteFill key={i} style={{ backgroundColor: "#fff6e8", opacity: o * 0.8 }} /> : null;
      })}
      {/* big on-screen text, first 2 s */}
      {big > 0 && (
        <div style={{ position: "absolute", top: d.textTop ?? 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `scale(${0.92 * backOut(clamp01(t / 0.3))}) rotate(${Math.sin(t * 6) * 2}deg)`, opacity: big, maxWidth: 900, padding: "16px 40px 24px", borderRadius: 44, background: "#ffffff", border: "8px solid #ff8a1f", fontFamily: TITLE_FONT, fontWeight: 800, fontSize: 84, lineHeight: 1, color: "#8f4fe0", textAlign: "center", boxShadow: "0 12px 0 rgba(60,20,100,0.35)" }}>
            {d.onScreen}
          </div>
        </div>
      )}
      {/* join-in bubbles */}
      {(d.joinIn ?? []).map((j, i) => {
        const o = t > h && tf > j.at && tf < j.until ? 1 : 0;
        if (!o) return null;
        const s = backOut(clamp01((tf - j.at) / 0.3));
        return (
          <div key={i} style={{ position: "absolute", top: (d.textTop ?? 230) + 20, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ transform: `scale(${0.92 * s})`, maxWidth: 900, padding: "14px 36px 22px", borderRadius: 44, background: "#fff", border: `8px solid ${j.col}`, fontFamily: TITLE_FONT, fontWeight: 800, fontSize: 80, color: j.col, boxShadow: "0 10px 0 rgba(60,20,100,0.3)" }}>{j.text}</div>
          </div>
        );
      })}
      {/* captions, in the clearest slot */}
      {capsOn && sp && (
        <div style={{ position: "absolute", top: slotY - 150, left: 0, right: 0, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Captions words={sp.words} now={sp.now} />
        </div>
      )}
      {/* sound: the hook line + music under it, then the film's own sound for each span */}
      <Sequence durationInFrames={Math.round(h * FPS)} layout="none">
        <Sequence from={-Math.round((hl.start - 0.05) * FPS)} layout="none">
          <Html5Audio src={staticFile("pumpkin/shorts-hooks.wav")} volume={(f) => (f / FPS <= hl.end - hl.start + 0.3 ? 1 : 0)} />
        </Sequence>
        <FilmAudio from={d.segs[0][0] - h} dur={h} voice={false} sfx={false} />
      </Sequence>
      {d.segs.map((s, i) => {
        const from = Math.round(acc * FPS);
        acc += segLen(s);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.round(segLen(s) * FPS)} layout="none">
            <FilmAudio from={s[0]} dur={segLen(s)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

