import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import hooksVo from "../../Stories/6 TheLittleGhost/shorts/voiceover.json";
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

// Vertical Shorts for "Boo, the Little Ghost Who Was Afraid of the Dark" (1080×1920, rendered ×2 → 2160×3840), built to the
// house Shorts rules (Stories/6 TheLittleGhost/shorts-plan.md, same machinery as src/Pumpkin/Shorts.tsx): a NEW spoken hook from
// frame 0 over 1.6 s of the payoff, then the scene leading in (music only) until the hook ends, then the film's own lines;
// big on-screen text for the first 2 s, then word-by-word captions in the clearest slot (tools/caption-slots.mjs);
// join-in bubbles; the last line loops back into the hook. Moments, on-screen words and covers from TheLittleGhost.md part 3.

export interface ShortDef {
  readonly id: string;
  readonly hook: number; // line index in shorts/voiceover.json
  readonly teaser: number; // film time of the payoff shown under the start of the hook
  readonly segs: [number, number][]; // film time spans played back to back after the hook
  readonly onScreen: string; // big text for the first 2 s (different words from the spoken hook)
  readonly cam: CamK[]; // vertical camera keys over FILM time [t, x, y, zoom]
  readonly joinIn?: { at: number; until: number; text: string; col: string }[]; // big join-in bubbles (film time)
  readonly textTop?: number; // screen y of the on-screen text and join-in bubbles (default 230: the sky)
}

const TEASE = 1.6;

export const SHORTS: ShortDef[] = [
  {
    id: "Short-1-Ghost-Nightlight",
    hook: 0,
    teaser: L(20).start + 0.25,
    segs: [[L(18).start - 0.15, L(22).end + 0.35]],
    onScreen: "A GHOST WITH A NIGHTLIGHT?! 👻",
    // the evening patch: Boo (x ≈ 870–1050) floats up beside Toby (≈ 1080–1260); Bella (to x ≈ 570) and Roundy (from ≈ 1475)
    // stay out at zoom 2.2 (frame x ≈ 790–1280); the frame's y ≈ 384–1257 holds Flicker above and the ground below
    cam: [[100, 1010, 860, 2.2]],
    joinIn: [
      { at: W(18, "One"), until: W(18, "two"), text: "1", col: "#ff8a1f" },
      { at: W(18, "two"), until: W(18, "three"), text: "1 · 2", col: "#8b4ff0" },
      { at: W(18, "three"), until: L(20).start, text: "1 · 2 · 3…", col: "#3ec9b8" },
      { at: L(20).start, until: L(20).start + 1.6, text: "meep! 😳", col: "#ff4f98" },
    ],
  },
  {
    id: "Short-2-Shadow-Monster-Game",
    hook: 1,
    teaser: W(53, "Shine", 1) + 0.7,
    segs: [
      [L(53).start - 0.15, L(54).end + 0.3],
      [L(56).start - 0.15, L(56).end + 0.35],
    ],
    onScreen: "MONSTER OR FRIEND? 🔦",
    // the shadow / Tickles (x ≈ 210–730, top ≈ 410) and the path to the right: zoom 1.22 → x ≈ 197–1083, y ≈ -97–1477
    // (the world's ground ends at y 1480); Toby enters from the right (out at x 1250, in at 930) with Boo behind him
    // before the light: the whole shadow, fingers and cape (x ≈ 170–770) at zoom 1.4 (frame x ≈ 85–856);
    // as Toby rolls in, Tickles (crown 250–690), Toby (856–1004) and Boo at zoom 1.26 (frame x ≈ 198–1056)
    cam: [
      [300, 470, 760, 1.3],
      [W(54, "rolled") - 0.2, 470, 760, 1.3],
      [W(54, "bright") + 0.4, 627, 700, 1.26],
    ],
    joinIn: [
      { at: W(53, "One"), until: W(53, "two"), text: "1", col: "#ff8a1f" },
      { at: W(53, "two"), until: W(53, "three", 1), text: "1 · 2", col: "#8b4ff0" },
      { at: W(53, "three", 1), until: W(53, "Shine", 1) - 0.05, text: "1 · 2 · 3…", col: "#3ec9b8" },
      { at: W(53, "Shine", 1) - 0.05, until: W(53, "Shine", 1) + 1.8, text: "SHINE THE LIGHT! 🔦", col: "#ff8a1f" },
    ],
  },
  {
    id: "Short-3-Pirate-Hiccup",
    hook: 2,
    teaser: W(77, "lifted") + 0.4,
    segs: [[L(72).start - 0.15, L(74).end + 0.35]],
    onScreen: "WHO IS UNDER THE HAT? 🦔",
    // the bridge: the hat on the deck (x ≈ 590–810) and Toby + Boo on the right bank (≈ 1070–1404): zoom 1.3 → x ≈ 585–1415
    cam: [[500, 945, 600, 1.1]],
    joinIn: [
      { at: W(73, "One"), until: W(73, "two"), text: "1", col: "#ff8a1f" },
      { at: W(73, "two"), until: W(73, "three"), text: "1 · 2", col: "#8b4ff0" },
      { at: W(73, "three"), until: W(73, "Shine") - 0.05, text: "1 · 2 · 3…", col: "#3ec9b8" },
      { at: W(73, "Shine") - 0.05, until: W(73, "Shine") + 1.8, text: "SHINE THE LIGHT! 🔦", col: "#ff8a1f" },
    ],
  },
  {
    id: "Short-4-Glow-Boo-Glow",
    hook: 3,
    teaser: W(100, "burst") + 0.5,
    segs: [
      [L(96).start - 0.15, L(98).end + 0.3],
      [L(100).start - 0.15, L(101).end + 0.35],
    ],
    onScreen: "SAY THE MAGIC WORDS! ✨",
    // halfway up: Boo (x ≈ 910–1090, y ≈ 507–640) above Toby (606–754 on the ground) at zoom 1.6 (x ≈ 522–1197);
    // then the top: Boo at the sail tip (≈ 1235–1415, y ≈ 322–455) glowing, zoom 1.4 (x ≈ 864–1636)
    cam: [
      [L(95).start, 860, 800, 1.6],
      [L(98).end, 860, 800, 1.6],
      [L(100).start - 0.15, 1250, 520, 1.4],
      [L(101).end, 1250, 520, 1.4],
    ],
    joinIn: [
      { at: W(96, "Glow"), until: L(97).start, text: "GLOW, BOO, GLOW!", col: "#ff8a1f" },
      { at: L(97).start, until: L(97).end + 0.2, text: "WHOOSH, BOO, WHOOSH!", col: "#3ec9b8" },
      { at: W(98, "Glow"), until: W(98, "Whoosh"), text: "GLOW, BOO, GLOW!", col: "#ff8a1f" },
      { at: W(98, "Whoosh"), until: L(98).end + 0.3, text: "WHOOSH, BOO, WHOOSH!", col: "#3ec9b8" },
    ],
  },
  {
    id: "Short-5-Happy-Boo-Parade",
    hook: 4,
    teaser: W(122, "burst") + 0.4,
    segs: [
      [L(116).start - 0.15, L(118).end + 0.3],
      [L(120).start - 0.15, L(122).end + 0.35],
    ],
    onScreen: "BRAVE LITTLE BOO! 👻",
    textTop: 1560, // the Mayor's tall hat is at the top of the frame; the band below Toby and the kids is clear
    // the square: the Mayor on the stage (x ≈ 915–1005), Boo, Toby (1110–1250) and the little witch (1340–1420) at zoom 1.9
    // (x ≈ 881–1449); for Bella's line the camera holds Bella (to ≈ 635), Boo (≈ 580–760) and Hiccup's kettle (730–830) at 2.3
    cam: [
      [L(115).start, 1165, 820, 1.78],
      [L(118).end, 1165, 820, 1.78],
      [L(120).start - 0.15, 640, 900, 2.3],
      [L(120).end, 640, 900, 2.3],
      [L(121).start + 0.2, 1165, 820, 1.78],
    ],
    joinIn: [
      { at: W(117, "thank"), until: W(117, "thank") + 1.8, text: "THANK YOU! 💛", col: "#ff6f9a" },
      { at: W(121, "boo"), until: W(121, "boo") + 1.8, text: "BOO! 👻", col: "#8b4ff0" },
    ],
  },
];

// ---------- timeline ----------
const hookLine = (d: ShortDef) => hooksVo.lines[d.hook];
const hookLen = (d: ShortDef) => hookLine(d).end - hookLine(d).start + 0.3;
const segLen = (s: [number, number]) => s[1] - s[0];
export const shortFrames = (d: ShortDef) => Math.round((hookLen(d) + d.segs.reduce((a, s) => a + segLen(s), 0)) * FPS);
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

const spokenAt = (d: ShortDef, t: number, tf: number): { words: Word[]; now: number } | null => {
  const hl = hookLine(d);
  if (t < hookLen(d)) {
    const now = hl.start - 0.05 + t;
    return now <= hl.end + 0.25 ? { words: hl.words as Word[], now } : null;
  }
  const line = LINES.find((l) => tf >= l.start - 0.05 && tf <= l.end + 0.25);
  return line && line.words.length ? { words: line.words, now: tf } : null;
};

// while a join-in bubble is on screen, the caption slots near it (within 320 px of its band) are off limits
const slotFor = (n: number, t: number, d: ShortDef, tf: number, joinOn = false) => {
  const joinY = (d.textTop ?? 230) + 90;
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
    const score = sum / (b - a + 1) + SLOT_BIAS[s] + (joinOn && Math.abs(CAPTION_SLOTS[s] - joinY) < 320 ? 1 : 0);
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
      <div style={{ fontFamily: TITLE_FONT, fontWeight: 800, fontSize: 86, lineHeight: 1.12, color: "#fff", ...outline(11, "#1f2f8a"), textShadow: "0 6px 12px rgba(10,20,80,0.4)" }}>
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
export const BooShort: React.FC<{ n: number; mode?: "final" | "plain" | "masked" }> = ({ n, mode = "final" }) => {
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
      <AbsoluteFill style={{ backgroundColor: "#10287a" }}>
        <HideCtx.Provider value={mode === "masked"}>{picture}</HideCtx.Provider>
      </AbsoluteFill>
    );

  const h = hookLen(d);
  const hl = hookLine(d);
  const sp = spokenAt(d, t, tf);
  const joinOn = (d.joinIn ?? []).some((j) => t > hookLen(d) && tf > j.at - 0.3 && tf < j.until + 0.2);
  const slotY = CAPTION_SLOTS[slotFor(n, t, d, tf, joinOn)];
  const big = clamp01(t / 0.25) * (1 - ramp(t, 1.85, 2.1));
  const capsOn = t > 2.05;
  let acc = h;
  return (
    <AbsoluteFill style={{ backgroundColor: "#10287a" }}>
      {picture}
      {[TEASE, ...d.segs.slice(1).map((_, i) => h + d.segs.slice(0, i + 1).reduce((a, s) => a + segLen(s), 0))].map((at, i) => {
        const o = 1 - clamp01(Math.abs(t - at) / 0.1);
        return o > 0 ? <AbsoluteFill key={i} style={{ backgroundColor: "#fff6e8", opacity: o * 0.8 }} /> : null;
      })}
      {big > 0 && (
        <div style={{ position: "absolute", top: d.textTop ?? 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `scale(${0.92 * backOut(clamp01(t / 0.3))}) rotate(${Math.sin(t * 6) * 2}deg)`, opacity: big, maxWidth: 940, padding: "16px 40px 24px", borderRadius: 44, background: "#ffffff", border: "8px solid #3ec9b8", fontFamily: TITLE_FONT, fontWeight: 800, fontSize: 80, lineHeight: 1.05, color: "#8b4ff0", textAlign: "center", boxShadow: "0 12px 0 rgba(20,30,100,0.35)" }}>
            {d.onScreen}
          </div>
        </div>
      )}
      {(d.joinIn ?? []).map((j, i) => {
        const o = t > h && tf > j.at && tf < j.until ? 1 : 0;
        if (!o) return null;
        const s = backOut(clamp01((tf - j.at) / 0.3));
        return (
          <div key={i} style={{ position: "absolute", top: (d.textTop ?? 230) + 20, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ transform: `scale(${0.92 * s})`, maxWidth: 960, padding: "14px 36px 22px", borderRadius: 44, background: "#fff", border: `8px solid ${j.col}`, fontFamily: TITLE_FONT, fontWeight: 800, fontSize: 76, color: j.col, textAlign: "center", boxShadow: "0 10px 0 rgba(20,30,100,0.3)" }}>{j.text}</div>
          </div>
        );
      })}
      {capsOn && sp && (
        <div style={{ position: "absolute", top: slotY - 150, left: 0, right: 0, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Captions words={sp.words} now={sp.now} />
        </div>
      )}
      <Sequence durationInFrames={Math.round(h * FPS)} layout="none">
        <Sequence from={-Math.round((hl.start - 0.05) * FPS)} layout="none">
          <Html5Audio src={staticFile("boo/shorts-hooks.wav")} volume={(f) => (f / FPS <= hl.end - hl.start + 0.3 ? 1 : 0)} />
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
