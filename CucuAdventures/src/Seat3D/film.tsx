// Story 18 "The Baby Elephant Who Saved a Seat for Mouse" — 2.5D version (user, 2026-12-02: "in this style" = QuillAndKingdom
// 06 Mongol Empire: low-poly three.js sets + flat cut-out puppets, a camera that moves through the set). Same voiceover and
// timeline as the pop-up film (popup/seat/timeline.json, holds included), so the pop-up film's voice track fits.
// PART 1 = 0 – 118 s (hook + chapters 1–3, lines 0–25). Kid-friendly: bright colours, subtitles in Baloo 2, chapter cards.
import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadLuckiest } from "@remotion/google-fonts/LuckiestGuy";
import timeline from "../../popup/seat/timeline.json";
import { Actor, Cam, camMix, orbit } from "../kit3d/stage";
import { ShotCtx, ShotDef, ShotFilm, Vo, makeCues, resolveShots } from "../kit3d/shots";
import { V3 } from "../kit3d/prims";
import { Ada, AdaPose, ADA_H, Bearer, BEARER_H, FishLantern, Giraffe, GIR_H, Mood, Mouse, MousePose, MOUSE_H, Owl, OWL_H, Toad, TOAD_H, pup } from "./cast";
import { BAKERY_X, CHAIR, GIR, KID_FONT, OWL, ROAD_Z, SEAT_Y, STOOL, STOOL_Y, Street, TOAD, shopSigns } from "./sets";

const { fontFamily: TITLE_FONT } = loadLuckiest();
export const S3_FPS = 30;
export const VO = { sections: [], ...(timeline as unknown as Omit<Vo, "sections">) } as Vo;
export const cues = makeCues(VO);
export const { cue } = cues;
export const LN = (i: number) => VO.lines.find((l) => l.id === i)!;
export const PART1_END = 118.0;

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const sm = (k: number) => k * k * (3 - 2 * k);

// ---------- sizes (metres; cast sheet ratios: Ada 1.0, Giraffe 1.6, Toad/Owl 0.55, Mouse 0.38) ----------
export const H = { ada: 1.5, gir: 2.4, toad: 0.85, owl: 0.85, mouse: 0.57, bearer: 0.45 };

type Who = "ada" | "mouse" | "toad" | "owl" | "gir";
type CastOpts = {
  ada?: Partial<AdaPose> & { mood?: Mood; look?: [number, number]; at?: V3; hide?: boolean };
  mouse?: Partial<MousePose> & { mood?: Mood; look?: [number, number]; at?: V3; hide?: boolean };
  toad?: { mood?: Mood; look?: [number, number]; back?: boolean; hide?: boolean };
  owl?: { mood?: Mood; look?: [number, number]; back?: boolean; hide?: boolean };
  gir?: { mood?: Mood; look?: [number, number]; back?: boolean; lookBack?: number; lean?: number; hide?: boolean };
};
export const ADA_SEAT: V3 = [CHAIR[0], SEAT_Y - 0.06, CHAIR[2] + 0.14];
export const MOUSE_STOOL: V3 = [STOOL[0], STOOL_Y, STOOL[2] + 0.02];

const cast = (c: ShotCtx, o: CastOpts = {}, only?: Who[]): Actor[] => {
  const want = (w: Who) => (!only || only.includes(w)) && !o[w]?.hide;
  const out: Actor[] = [];
  if (want("ada")) {
    const a = o.ada ?? {};
    out.push(pup(<Ada frame={c.frame} seed={1} sit={a.sit ?? true} mood={a.mood ?? "happy"} look={a.look ?? [0.3, 0.1]} talk={c.talk("ADA")} low={a.low} trunk={a.trunk} flap={a.flap} tilt={a.tilt} />, a.at ?? ADA_SEAT, H.ada, ADA_H, { shadow: a.sit === false ? 0.6 : 0 }));
  }
  if (want("mouse")) {
    const m = o.mouse ?? {};
    out.push(pup(<Mouse frame={c.frame} seed={2} mood={m.mood ?? "happy"} look={m.look ?? [0, 0]} talk={c.talk("MOUSE")} tiptoe={m.tiptoe} bag={m.bag} sit={m.sit} walk={m.walk} pant={m.pant} arms={m.arms} />, m.at ?? MOUSE_STOOL, H.mouse, MOUSE_H, { shadow: (m.at ?? MOUSE_STOOL)[1] < 0.05 ? 0.2 : 0 }));
  }
  if (want("toad")) {
    const d = o.toad ?? {};
    out.push(pup(<Toad frame={c.frame} seed={3} mood={d.mood ?? "happy"} look={d.look ?? [0, 0]} back={d.back} />, TOAD, H.toad, TOAD_H, { shadow: 0.3 }));
  }
  if (want("owl")) {
    const d = o.owl ?? {};
    out.push(pup(<Owl frame={c.frame} seed={4} mood={d.mood ?? "happy"} look={d.look ?? [0, 0]} back={d.back} />, OWL, H.owl, OWL_H, { shadow: 0.28 }));
  }
  if (want("gir")) {
    const d = o.gir ?? {};
    out.push(pup(<Giraffe frame={c.frame} seed={5} mood={d.mood ?? "happy"} look={d.look ?? [0, 0]} talk={c.talk("GIRAFFE")} back={d.back} lookBack={d.lookBack} lean={d.lean} />, GIR, H.gir, GIR_H, { shadow: 0.5 }));
  }
  return [...out, ...shopSigns()];
};

// the bow + daisy on the stool (a 2D cut-out on the stool's front)
// `at` (optional) = the stool's base when it is not at STOOL (part 2); `noDaisy` once Mouse has taken the daisy
export const bow = (c: ShotCtx, tBow: number, tDaisy: number, at?: V3, noDaisy?: boolean): Actor => ({
  at: at ? [at[0], at[1] + STOOL_Y - 0.04, at[2] + 0.21] : [STOOL[0], STOOL_Y - 0.04, STOOL[2] + 0.21],
  draw: (p) => {
    const kb = spring({ frame: (c.t - tBow) * S3_FPS, fps: S3_FPS, config: { damping: 11, stiffness: 160 } });
    const kd = spring({ frame: (c.t - tDaisy) * S3_FPS, fps: S3_FPS, config: { damping: 10, stiffness: 160 } });
    if (c.t < tBow) return null;
    const s = (p.ppm / 100) * 0.7;
    return (
      <g transform={`translate(${p.x} ${p.y}) scale(${s * kb})`} filter="url(#k3-paper)">
        <path d="M 0 0 L -16 -9 L -15 9 Z" fill="#f6c445" stroke="#c99a1e" strokeWidth={1.4} strokeLinejoin="round" />
        <path d="M 0 0 L 16 -9 L 15 9 Z" fill="#f6c445" stroke="#c99a1e" strokeWidth={1.4} strokeLinejoin="round" />
        <path d="M -2 2 L -8 16 M 2 2 L 8 16" stroke="#f6c445" strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={0} cy={0} r={4} fill="#e0aa25" />
        {c.t >= tDaisy && !noDaisy && (
          <g transform={`translate(5 -10) scale(${kd}) rotate(${(1 - kd) * 60})`}>
            <path d="M 0 0 Q 2 8 -2 14" stroke="#4cbf5a" strokeWidth={2} fill="none" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
              <ellipse key={k} cx={0} cy={-6} rx={2.6} ry={6} fill="#ffffff" stroke="#e8dccb" strokeWidth={0.6} transform={`rotate(${k * 45})`} />
            ))}
            <circle cx={0} cy={0} r={3} fill="#f6c445" />
          </g>
        )}
      </g>
    );
  },
});

// the parade: drummer mice and the fish lantern with its bearers (x = middle of the group, moving along the road)
// Steps follow the ground covered (a 0.45 m mouse: one leg cycle per ~0.3 m), so feet never slide.
export const STEP = (2 * Math.PI) / 0.3;
// Drum hits = the drum sounds of the mix (media/audio/events-3d.json "drum"); sticks strike on them, left/right in turn.
export const DRUM_T = [27.638, 28.938, 79.131, 80.431, 81.731, 84.339, 147.972, 228.053, 229.453];
export const drumBeat = (t: number, who: number) => {
  let b = 0.5;
  DRUM_T.forEach((te, k) => {
    const s = (k + who) % 2 ? -1 : 1;
    if (t >= te && t < te + 0.5) b += 0.5 * s * Math.exp(-(t - te) * 9);
    else if (t < te && t > te - 0.16) b -= 0.3 * s * (1 - (te - t) / 0.16);
  });
  return Math.max(0, Math.min(1, b));
};
export const drummers = (c: ShotCtx, x: number, z: number): Actor[] =>
  [0, 1].map((i) => pup(<Bearer frame={c.frame} seed={20 + i} walk={(x + i * 0.7) * STEP + i} drum beat={drumBeat(c.t, i)} />, [x + i * 0.7, 0, z + (i ? 0.6 : -0.4)], H.bearer, BEARER_H, { shadow: 0.15 }));
// The fish lantern and its two bearer mice are ONE cut-out (user 2026-12-03: drawn apart, the poles stood on the road
// while the mice walked somewhere else in shots looking along the road). Units: 1 = 1 cm. Each bearer holds its pole
// in its raised paws (drawing (±6, -110) at scale 0.3 → (dx, -33)); the poles meet the fish's belly.
const fishParade = (c: ShotCtx, x: number, z: number): Actor[] => [
  {
    at: [x, 0, z],
    shadow: 0.75,
    shadowLong: 1.4,
    draw: (p) => {
      const s = p.ppm / 100;
      const bob = Math.sin(c.t * 2.4) * 6;
      const bs = (H.bearer * 100) / BEARER_H;
      return (
        <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
          {[-55, 55].map((dx, i) => {
            const walk = x * STEP + i * Math.PI;
            const lift = -Math.abs(Math.sin(walk)) * 5 * bs;
            return (
              <g key={dx}>
                <path d={`M ${dx} ${-33 + lift} L ${dx * 0.5} ${-176 + bob}`} stroke="#8a5228" strokeWidth={5} strokeLinecap="round" />
                <g transform={`translate(${dx} 0) scale(${bs})`}>
                  <Bearer frame={c.frame} seed={30 + i} walk={walk} />
                </g>
              </g>
            );
          })}
          <g transform={`translate(0 ${-215 + bob})`}>
            <FishLantern t={c.t} />
          </g>
        </g>
      );
    },
  },
];

// ---------- cameras ----------
const C_WIDE = (k = 0): Cam => orbit([-0.25, 1.05, -1.3], 7.4 - k * 0.9, 6 - k * 4, 11, 38);
export const C_HIGH = (k = 0): Cam => orbit([-0.25, 1.4, -1.6], 9.6 - k * 0.6, -4 + k * 6, 20, 38);
export const ADA_FACE: V3 = [CHAIR[0], 1.38, CHAIR[2] + 0.15];
export const MOUSE_EYE: V3 = [STOOL[0], STOOL_Y + 0.42, STOOL[2] + 0.06];
export const glide = (a: Cam, b: Cam, k: number) => camMix(a, b, sm(clamp01(k)));
export const fromTo = (a: Cam, b: Cam): [Cam, Cam] => [a, b];

// ---------- 2D overlays: subtitles, chapter cards, title ----------
const SUB_MAX = 7;
// each line in even chunks of at most SUB_MAX words (no 1–2 word leftovers)
const chunks = VO.lines.flatMap((l) => {
  const n = Math.ceil(l.words.length / SUB_MAX), size = Math.ceil(l.words.length / n);
  return Array.from({ length: n }, (_, i) => l.words.slice(i * size, (i + 1) * size))
    .filter((ws) => ws.length)
    .map((ws) => ({ s: ws[0].s, e: ws[ws.length - 1].e, text: ws.map((w) => w.w).join(" ") }));
});
export const Subtitle: React.FC<{ t: number }> = ({ t }) => {
  const ch = chunks.find((c, i) => t >= c.s - 0.05 && t < (chunks[i + 1] && chunks[i + 1].s - c.e < 0.6 ? chunks[i + 1].s - 0.05 : c.e + 0.35));
  if (!ch) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 46, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: KID_FONT, fontWeight: 800, fontSize: 52, color: "#ffffff", WebkitTextStroke: "11px #3a2a6a", paintOrder: "stroke fill", letterSpacing: 0.5, textAlign: "center", maxWidth: 1500, lineHeight: 1.1 }}>
        {ch.text}
      </div>
    </div>
  );
};

export type Card = { t0: number; t1: number; n: number; title: string };
const CARDS: Card[] = [
  { t0: 9.6, t1: 11.45, n: 1, title: "A Tiny Stool for Mouse" },
  { t0: 37.4, t1: 40.5, n: 2, title: "Ribbon, Daisy and the Front Row" },
  { t0: 66.0, t1: 69.2, n: 3, title: "A Very Fine Brown Button" },
  { t0: 115.0, t1: 118.3, n: 4, title: "Feet on Something Firm" },
];
export const ChapterCard: React.FC<{ t: number; cards?: Card[]; end?: number }> = ({ t, cards = CARDS, end = PART1_END }) => {
  const c = cards.find((k) => t >= k.t0 && t < k.t1);
  if (!c) return null;
  const kin = spring({ frame: (t - c.t0) * S3_FPS, fps: S3_FPS, config: { damping: 12, stiffness: 150 } });
  const kout = c.t1 < end ? ramp(t, c.t1 - 0.3, c.t1) : 0;
  const k = kin * (1 - kout);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 92, display: "flex", justifyContent: "center", transform: `translateY(${(1 - k) * -40}px) scale(${0.6 + 0.4 * k})`, opacity: k }}>
      <div style={{ background: "#fffaf0", border: "6px solid #3a2a6a", borderRadius: 34, padding: "26px 56px 22px", textAlign: "center", boxShadow: "0 10px 0 rgba(58,42,106,.35)" }}>
        <div style={{ display: "inline-block", background: "#e8433a", color: "#fff", fontFamily: KID_FONT, fontWeight: 800, fontSize: 34, padding: "2px 26px", borderRadius: 18, marginBottom: 6 }}>Chapter {c.n}</div>
        <div style={{ fontFamily: KID_FONT, fontWeight: 800, fontSize: 62, color: "#3a2a6a", lineHeight: 1.05 }}>{c.title}</div>
      </div>
    </div>
  );
};

const Title: React.FC<{ t: number }> = ({ t }) => {
  const t0 = 6.75, t1 = 9.45;
  if (t < t0 || t > t1) return null;
  const k = spring({ frame: (t - t0) * S3_FPS, fps: S3_FPS, config: { damping: 10, stiffness: 140 } }) * (1 - ramp(t, t1 - 0.35, t1));
  const line = (txt: string, size: number, col: string) => (
    <div style={{ fontFamily: TITLE_FONT, fontSize: size, color: col, textShadow: "0 7px 0 #1f1a17, 0 0 2px #1f1a17", WebkitTextStroke: "3px #1f1a17", lineHeight: 1.05 }}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 120, transform: `scale(${0.5 + 0.5 * k})`, opacity: Math.min(1, k * 1.4) }}>
      <div style={{ textAlign: "center" }}>
        {line("The Baby Elephant", 112, "#ffd23f")}
        {line("Who Saved a Seat", 112, "#ff7ab0")}
        {line("for Mouse", 112, "#7fdcff")}
      </div>
    </AbsoluteFill>
  );
};

// ---------- the shots of part 1 ----------
const STREET = (c: ShotCtx, o: { ribbon?: boolean } = {}) => <Street ribbon={o.ribbon ?? c.t > cue("yellow ribbon") + 0.3} />;
const base = { set: (c: ShotCtx) => STREET(c), sky: "day" as const, range: "hills" as const, fog: [40, 200] as [number, number] };
export const T_BOW = cue("yellow ribbon") + 0.35, T_DAISY = cue("daisy") + 0.1;
const withBow = (c: ShotCtx) => (c.t > T_BOW ? [bow(c, T_BOW, T_DAISY)] : []);

const SHOTS: ShotDef[] = [
  // 0 · hook (flash-forward): Mouse on her stool behind the 3 big friends
  { ...base, at: 0, set: (c) => STREET(c, { ribbon: true }), cam: (c) => glide(C_WIDE(0), orbit([0.2, 0.78, -1.25], 4.1, -24, 10, 38), (c.lt - 1.2) / 4.2), actors: (c) => [...cast(c, { mouse: { tiptoe: 0.6 + 0.4 * Math.sin(c.t * 2), mood: "puzzled", look: [0.2, -0.5] }, ada: { look: [0.8, 0.4] } }), ...withBow({ ...c, t: 99 })] },
  // 1 · title over a crane down the street (stool empty: Mouse is still at the bakery)
  { ...base, at: LN(0).end + 0.05, cam: (c) => glide({ pos: [-12, 5.2, 4.2], target: [-4, 1.6, -2.5], fov: 40 }, { pos: [-1.2, 2.6, 4.8], target: [-0.2, 1.1, -1.4], fov: 38 }, c.lt / 4.6), actors: (c) => cast(c, { mouse: { hide: true }, ada: { look: [0.9, 0.2] } }) },
  // 2 · Giraffe: "Is that seat taken?"
  { ...base, at: LN(1).start - 0.25, cam: fromTo(orbit([0.0, 1.25, -1.25], 5.0, 2, 6, 38), orbit([0.0, 1.25, -1.25], 4.7, 0, 6, 38)), actors: (c) => cast(c, { mouse: { hide: true }, gir: { look: [-0.9, 0.5], lean: -6 }, ada: { look: [0.9, -0.3] } }) },
  // 3 · Ada: "Yes, somebody very important is coming."
  { ...base, at: LN(2).start - 0.15, cam: fromTo(orbit(ADA_FACE, 2.7, 10, 3, 34), orbit(ADA_FACE, 2.45, 8, 3, 34)), actors: (c) => cast(c, { mouse: { hide: true }, ada: { look: [0.8, -0.4], trunk: "up" } }, ["ada", "toad", "owl"]) },
  // 4 · Giraffe looks at the tiny stool, then at his own enormous bottom
  {
    ...base,
    at: LN(3).start - 0.1,
    cam: (c) => glide(orbit([-0.45, 0.85, -1.7], 4.3, 16, 24, 40), orbit([0.85, 1.35, -1.0], 4.3, -10, 5, 40), (c.t - (cue("then at his own") - 0.6)) / 1.4),
    actors: (c) => cast(c, { mouse: { hide: true }, toad: { hide: c.t < cue("then at his own") - 0.2 }, owl: { hide: c.t < cue("then at his own") - 0.2 }, gir: { hide: c.t < cue("then at his own") - 0.2, look: c.t < cue("then at his own") ? [-0.9, 0.9] : [0.5, 0.9], lookBack: c.t > cue("enormous bottom") ? 1 : 0, mood: c.t > cue("enormous bottom") ? "surprised" : "puzzled" }, ada: { look: [0.8, 0.3] } }),
  },
  // 5 · Giraffe: "Probably just as well."
  { ...base, at: LN(4).start - 0.15, cam: fromTo(orbit([GIR[0], 1.85, GIR[2]], 2.6, -8, 2, 34), orbit([GIR[0], 1.85, GIR[2]], 2.35, -6, 2, 34)), actors: (c) => cast(c, { gir: { look: [-0.5, 0.2], mood: "happy" } }, ["gir", "owl"]) },
  // 6 · far down the road, the first drum
  {
    ...base,
    at: LN(5).start - 0.1,
    cam: fromTo({ pos: [5.5, 1.25, 3.4], target: [-20, 1.0, 2.0], fov: 32 }, { pos: [4.6, 1.2, 3.3], target: [-20, 1.0, 2.0], fov: 30 }),
    actors: (c) => [...drummers(c, -19 + c.lt * 0.25, ROAD_Z), ...cast(c, { mouse: { hide: true } }, ["toad", "owl", "gir"])],
  },
  // 7 · Ada had promised Mouse the best view of the lantern parade
  { ...base, at: LN(6).start - 0.1, cam: fromTo(orbit(ADA_FACE, 3.0, 14, 5, 36), orbit(ADA_FACE, 2.6, 10, 5, 36)), actors: (c) => cast(c, { mouse: { hide: true }, ada: { look: [0.7, -0.6], mood: "happy" } }, ["ada"]) },
  // 8 · the one thing she hadn't tried: sitting on the stool
  { ...base, at: LN(7).start - 0.1, cam: fromTo(orbit([-0.6, 0.85, -1.65], 3.6, 6, 10, 36), orbit([-0.6, 0.85, -1.65], 3.2, 4, 10, 36)), actors: (c) => cast(c, { mouse: { hide: true }, ada: { look: [1, 0.8], mood: "puzzled", trunk: "lift" } }, ["ada", "toad", "owl"]) },
  // 9 · chapter 2 card (high wide, headroom)
  { ...base, at: LN(7).end + 0.3, cam: (c) => C_HIGH(c.k), actors: (c) => cast(c, { mouse: { hide: true } }) },
  // 10 · a yellow ribbon round the stool, a white daisy in the bow
  { ...base, at: LN(8).start - 0.1, cam: fromTo(orbit([STOOL[0], 0.36, STOOL[2]], 1.55, 10, 16, 38), orbit([STOOL[0], 0.36, STOOL[2]], 1.3, 6, 16, 38)), actors: (c) => [...withBow(c), ...cast(c, { mouse: { hide: true }, ada: { trunk: "lift", look: [1, 1] } }, ["ada"])] },
  // 11 · Mouse at the bakery
  {
    ...base,
    at: LN(9).start - 0.1,
    cam: fromTo(orbit([BAKERY_X - 0.5, 0.75, -5.0], 3.0, 12, 6, 38), orbit([BAKERY_X - 0.6, 0.7, -5.0], 2.6, 8, 6, 38)),
    actors: (c) => [...cast(c, { mouse: { at: [BAKERY_X - 0.75, 0, -5.0], arms: "up", mood: c.t > cue("best seats") ? "sad" : "happy", look: [0.4, 0] } }, ["mouse"])],
  },
  // 12 · Toad with his picnic basket
  { ...base, at: LN(10).start - 0.1, cam: fromTo(orbit([TOAD[0], 0.55, TOAD[2]], 2.2, 4, 6, 36), orbit([TOAD[0], 0.55, TOAD[2]], 1.95, 2, 6, 36)), actors: (c) => [...withBow(c), ...cast(c, { mouse: { hide: true }, toad: { look: [0.3, 0] } }, ["toad", "owl"])] },
  // 13 · Owl's cushion, then up to tall Giraffe
  {
    ...base,
    at: LN(11).start - 0.1,
    cam: (c) => glide(orbit([OWL[0], 0.72, OWL[2]], 2.0, -4, 4, 36), orbit([0.95, 1.45, -0.8], 4.6, -6, 4, 38), (c.t - cue("tall Giraffe") + 0.3) / 1.3),
    actors: (c) => [...withBow(c), ...cast(c, { mouse: { hide: true }, gir: { look: [-0.4, 0.3] } }, ["toad", "owl", "gir"])],
  },
  // 14 · Ada waves over their heads to Mouse, coming with a paper bag
  {
    ...base,
    at: LN(12).start - 0.1,
    cam: fromTo(orbit([-2.6, 1.15, -2.3], 7.4, 16, 10, 38), orbit([-2.4, 1.1, -2.3], 6.8, 13, 10, 38)),
    actors: (c) => {
      const x = interpolate(c.t, [LN(12).start, LN(12).end + 3.4], [-7.6, -3.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return [...withBow(c), ...cast(c, { mouse: { at: [x, 0, -3.1], walk: c.t * 9, bag: true, look: [0.6, -0.2] }, ada: { trunk: "wave", look: [-0.9, -0.2] } })];
    },
  },
  // 15 · chapter 3 card
  {
    ...base,
    at: LN(12).end + 0.3,
    cam: (c) => C_HIGH(c.k),
    actors: (c) => {
      const x = interpolate(c.t, [LN(12).start, LN(12).end + 3.4], [-7.6, -3.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return [...withBow(c), ...cast(c, { mouse: { at: [x, 0, -3.1], walk: c.t * 9, bag: true } })];
    },
  },
  // 16 · Mouse arrives out of breath
  {
    ...base,
    at: LN(13).start - 0.1,
    cam: fromTo(orbit([-0.95, 1.0, -1.4], 4.7, -14, 8, 38), orbit([-0.85, 1.0, -1.4], 4.3, -10, 8, 38)),
    actors: (c) => {
      const k = ramp(c.t, LN(13).start - 0.1, LN(13).start + 1.8);
      const x = -2.7 + 2.3 * sm(k);
      return [...withBow(c), ...cast(c, { mouse: { at: [x, 0, -1.12], walk: k < 1 ? c.t * 9 : undefined, bag: true, pant: k >= 1, mood: "happy", look: [-0.6, -0.5] }, ada: { look: [-0.2 + 0.9 * k, 0.8] } }, ["mouse", "ada"])];
    },
  },
  // 17 · Mouse: "I brought something, for us to share."
  { ...base, at: LN(14).start - 0.12, cam: fromTo(orbit([-0.75, 1.0, -1.35], 3.7, -8, 6, 36), orbit([-0.75, 1.0, -1.35], 3.4, -6, 6, 36)), actors: (c) => [...withBow(c), ...cast(c, { mouse: { at: [-0.4, 0, -1.12], bag: true, mood: "excited", look: [-0.7, -0.8] }, ada: { look: [0.7, 0.9], mood: "happy" } }, ["mouse", "ada"])] },
  // 18 · she climbs onto her stool and sits quite still
  {
    ...base,
    at: LN(15).start - 0.1,
    cam: fromTo(orbit([-0.55, 1.0, -1.45], 4.0, -12, 8, 38), orbit([-0.55, 1.0, -1.45], 3.7, -10, 8, 38)),
    actors: (c) => {
      const k = ramp(c.t, LN(15).start + 0.5, LN(15).start + 1.3);
      const at: V3 = [-0.4 + 0.45 * sm(k), STOOL_Y * sm(k) + Math.sin(Math.PI * k) * 0.22, -1.12 - 0.46 * sm(k)];
      return [...withBow(c), ...cast(c, { mouse: { at, bag: k < 0.5, sit: k >= 1, mood: "happy", look: [0, -0.3] }, ada: { look: [0.9, 0.7] } }, ["mouse", "ada"])];
    },
  },
  // 19 · the drums grow louder: the fish lantern swims down the road
  {
    ...base,
    at: LN(16).start - 0.1,
    // camera stands in the road (z 3.9), clear of every lamp post (the far-pavement lamp at x 5.6 stood in front of the fish)
    cam: fromTo({ pos: [5.6, 1.5, 3.9], target: [-2.2, 1.25, 0.2], fov: 40 }, { pos: [5.2, 1.5, 3.8], target: [-2.2, 1.3, 0.2], fov: 40 }),
    actors: (c) => {
      // ~0.9 m/s: a mouse's marching pace (the bearers' steps follow the ground, see STEP)
      const x = interpolate(c.t, [LN(16).start, LN(16).end + 1], [-7.2, -2.8]);
      return [...fishParade(c, x, ROAD_Z), ...drummers(c, x + 1.9, ROAD_Z), ...withBow(c), ...cast(c, { mouse: { sit: true, look: [0.3, -0.6] }, ada: { look: [0.6, 0.2] }, toad: { look: [-0.6, 0] }, owl: { look: [-0.6, 0] }, gir: { look: [-0.7, 0.2] } })];
    },
  },
  // 20 · Ada flaps her ears
  { ...base, at: LN(17).start - 0.1, cam: fromTo(orbit(ADA_FACE, 2.9, 6, 4, 36), orbit(ADA_FACE, 2.6, 4, 4, 36)), actors: (c) => cast(c, { ada: { flap: 1, mood: "excited", look: [0.6, -0.2], trunk: "up" } }, ["ada"]) },
  // 21 · Ada: "Can you see its scales?"
  { ...base, at: LN(18).start - 0.12, cam: fromTo(orbit([-0.7, 1.05, -1.65], 2.9, 16, 6, 36), orbit([-0.7, 1.05, -1.65], 2.7, 14, 6, 36)), actors: (c) => [...withBow(c), ...cast(c, { ada: { mood: "excited", look: [1, 0.8] }, mouse: { sit: true, look: [-0.8, -0.8] } }, ["ada", "mouse"])] },
  // 22 · Mouse stands on tiptoe (side view: Toad right in front of her)
  {
    ...base,
    at: LN(19).start - 0.1,
    cam: fromTo(orbit([0.05, 0.62, -1.15], 2.6, 68, 6, 38), orbit([0.05, 0.62, -1.15], 2.4, 66, 6, 38)),
    actors: (c) => [...withBow(c), ...cast(c, { mouse: { tiptoe: ramp(c.t, LN(19).start, LN(19).start + 0.5), arms: "up", mood: "puzzled", look: [0.6, -0.6] }, toad: { look: [-0.8, 0] } }, ["mouse", "toad", "owl"])],
  },
  // 23 · Mouse's view: "I can see... a very fine brown button."
  {
    ...base,
    at: LN(20).start - 0.1,
    cam: fromTo({ pos: [MOUSE_EYE[0], MOUSE_EYE[1] + 0.03, MOUSE_EYE[2]], target: [TOAD[0], 0.42, TOAD[2]], fov: 46 }, { pos: [MOUSE_EYE[0], MOUSE_EYE[1] + 0.03, MOUSE_EYE[2] + 0.12], target: [TOAD[0], 0.42, TOAD[2]], fov: 40 }),
    actors: (c) => cast(c, { toad: { back: true }, owl: { back: true }, gir: { back: true } }, ["toad", "owl", "gir"]),
  },
  // 24 · "A brown button on a fish?" Ada bends down
  { ...base, at: LN(21).start - 0.1, cam: fromTo(orbit([-0.8, 1.1, -1.6], 3.1, 8, 4, 36), orbit([-0.8, 1.05, -1.6], 2.9, 8, 4, 36)), actors: (c) => [...withBow(c), ...cast(c, { ada: { mood: "puzzled", low: 0.35 * ramp(c.t, cue("Ada bent down"), cue("Ada bent down") + 0.8), tilt: 10 * ramp(c.t, cue("Ada bent down"), cue("Ada bent down") + 0.8), look: [0.9, 0.8] }, mouse: { sit: true, look: [-0.6, -0.6] } }, ["ada", "mouse"])] },
  // 25 · from the stool: Toad's coat, a piece of Owl's cushion, the bottom of Giraffe
  {
    ...base,
    at: LN(22).start - 0.1,
    cam: (c) => {
      const p: V3 = [MOUSE_EYE[0], MOUSE_EYE[1], MOUSE_EYE[2]];
      const a: V3 = [TOAD[0], 0.45, TOAD[2]], b: V3 = [OWL[0] + 0.05, 0.72, OWL[2]], g: V3 = [GIR[0] - 0.05, 0.5, GIR[2]];
      const k1 = sm(ramp(c.t, cue("piece of Owl's") - 0.5, cue("piece of Owl's") + 0.4));
      const k2 = sm(ramp(c.t, cue("bottom of Giraffe") - 0.6, cue("bottom of Giraffe") + 0.4));
      const tg: V3 = [a[0] + (b[0] - a[0]) * k1 + (g[0] - b[0]) * k2, a[1] + (b[1] - a[1]) * k1 + (g[1] - b[1]) * k2, a[2] + (b[2] - a[2]) * k1 + (g[2] - b[2]) * k2];
      return { pos: p, target: tg, fov: 44 };
    },
    actors: (c) => cast(c, { toad: { back: true }, owl: { back: true }, gir: { back: true } }, ["toad", "owl", "gir"]),
  },
  // 26 · Ada crouches until her eye meets Mouse's eye
  {
    ...base,
    at: LN(23).start - 0.1,
    cam: fromTo(orbit([-0.3, 0.72, -1.62], 2.3, 10, 2, 36), orbit([-0.3, 0.72, -1.62], 2.0, 8, 2, 36)),
    actors: (c) => {
      const k = sm(ramp(c.t, LN(23).start, LN(23).start + 1.6));
      const at: V3 = [CHAIR[0] + (-0.62 - CHAIR[0]) * k, (SEAT_Y - 0.06) * (1 - k), CHAIR[2] + 0.14 + (-1.62 - CHAIR[2] - 0.14) * k];
      return [...withBow(c), ...cast(c, { ada: { at, sit: k < 0.5, low: 0.55 * k, mood: "puzzled", look: [1, 0.2] }, mouse: { sit: true, look: [-1, 0] } }, ["ada", "mouse"])];
    },
  },
  // 27 · their view: no road, no fish, no parade
  {
    ...base,
    at: LN(24).start - 0.1,
    cam: fromTo({ pos: [-0.22, 0.76, -1.62], target: [0.3, 0.6, -0.7], fov: 50 }, { pos: [-0.2, 0.76, -1.5], target: [0.3, 0.6, -0.7], fov: 48 }),
    actors: (c) => cast(c, { toad: { back: true }, owl: { back: true }, gir: { back: true } }, ["toad", "owl", "gir"]),
  },
  // 28 · she had saved a seat where her friend could watch a button
  { ...base, at: LN(25).start - 0.1, cam: fromTo(orbit([-0.3, 0.7, -1.62], 1.9, 14, 3, 36), orbit([-0.3, 0.7, -1.62], 1.65, 12, 3, 36)), actors: (c) => [...withBow(c), ...cast(c, { ada: { at: [-0.62, 0, -1.62], sit: false, low: 0.55, mood: "sad", look: [0.6, 0.3] }, mouse: { sit: true, mood: "sad", look: [-0.7, 0.1] } }, ["ada", "mouse"])] },
  // 29 · chapter 4 card (end of part 1)
  { ...base, at: LN(25).end + 0.3, cam: (c) => C_HIGH(c.k * 0.5), actors: (c) => [...withBow(c), ...cast(c, { ada: { at: [-0.62, 0, -1.62], sit: false, low: 0.55, mood: "sad" }, mouse: { sit: true, mood: "sad" } })] },
];
const RESOLVED = resolveShots(SHOTS, cue);

export const Seat3DFilm: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / S3_FPS;
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe6ff" }}>
      <AbsoluteFill style={{ filter: "saturate(1.14) contrast(1.03)" }}>
        <ShotFilm shots={RESOLVED} end={PART1_END} fps={S3_FPS} cues={cues} />
      </AbsoluteFill>
      <Title t={t} />
      <ChapterCard t={t} />
      <Subtitle t={t} />
      <Audio src={staticFile("seat3d/film3d-mix.wav")} />
    </AbsoluteFill>
  );
};
