// Cast for "Psychology of Self-Control" (Story 14).
// LENA is "you" — a NEW lead (fresh-lead rule; leads so far: 07 orange, 08 plum, 09 forest green, 10 amber, 11 Ethan,
// 12 cobalt Noah, 13 Kai charcoal hoodie): a woman in her thirties, raspberry knit dress with a cream collar, a chestnut
// top bun, round glasses, teal earrings — and STEEL BOOTS (grey, riveted toe caps) while the magnet owns her; the last
// act swaps them for coral sneakers ("you just stopped wearing steel boots").
// COUNSEL is the Defense Attorney in your head: charcoal suit, mustard tie, slick swoop, briefcase, always smug.
// KIDS are the preschoolers of the marshmallow studies (round heads, t-shirts, real hands). LAB MOUSE for Berridge 2003.
// Real people are plain name-tagged figures (no likeness); the real photo comes first where a free one exists.
// Every figure here is ONE cast element for the layout QA (lib/qa.tsx).
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, PAL, Toon as ToonCore, ToonProps } from "../../core";
import { L, layered } from "./qa";

export { Hand, PAL };
export type { HairStyle };
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** A plain core Toon as one cast element. */
export const Toon = layered("cast", ToonCore);

// ---------- sizes (user, 2026-11-27: "host more smaller and characters bigger")
/** Story characters' standing scale (was 1.5 in Story 13). */
export const CAST_S = 1.85;
/** Host Trump's scale (was 0.68). */
export const HOST_S = 0.5;

// ---------- the lead
export const LENA = {
  dress: "#c8517f",
  collar: "#fdf3dc",
  hair: "#6b3a22",
  earring: "#2a9d8f",
  steel: "#8f9aa8",
  steelDark: "#5f6b7a",
  sneaker: PAL.coral,
} as const;

/** Lena. `boots` "steel" (default) or "sneakers". Head centre y -318 r 44 (figure units), feet at (x, y). */
const Lena0: React.FC<Look & { readonly boots?: "steel" | "sneakers" }> = ({ boots = "steel", ...p }) => {
  const s = p.scale ?? 1.5;
  const op = p.opacity ?? 1;
  if (op <= 0 || s < 0.01) return null;
  const sw = 2.2 / s;
  const walking = p.walkPhase !== undefined;
  const bob = (walking ? -Math.abs(Math.sin(p.walkPhase ?? 0)) * 5 : 0) + (p.sitting ? 70 : 0);
  const g = `translate(${p.x} ${p.y + bob * s}) scale(${(p.facing ?? 1) * s} ${s})`;
  return (
    <g>
      <ToonCore
        body="dress"
        color={LENA.dress}
        hair="bun"
        hairColor={LENA.hair}
        glasses
        earrings={LENA.earring}
        shoes={boots === "steel" ? LENA.steel : LENA.sneaker}
        headShape="oval"
        {...p}
      />
      {/* steel boots: riveted shafts up the shin (standing and seated poses; walking keeps the plain shoe) */}
      {boots === "steel" && !walking && (
        <g transform={`translate(${p.x} ${p.y}) scale(${(p.facing ?? 1) * s} ${s})`} opacity={op} {...O} strokeWidth={sw}>
          {(p.sitting ? [-1, 1].map((k) => 74 + k * 9 + 2) : [-17, 17]).map((bx) => (
            <g key={bx}>
              <path d={`M ${bx - 11} -66 L ${bx + 11} -66 L ${bx + 12} -10 L ${bx - 12} -10 Z`} fill={LENA.steel} />
              <path d={`M ${bx - 11} -52 L ${bx + 11} -52 M ${bx - 12} -30 L ${bx + 12} -30`} fill="none" stroke={LENA.steelDark} strokeWidth={sw * 1.4} />
              <circle cx={bx} cy={-41} r={2.6} fill={LENA.steelDark} stroke="none" />
            </g>
          ))}
        </g>
      )}
      {/* cream collar on the dress */}
      {!p.crossedArms && (
        <g transform={g} opacity={op} {...O} strokeWidth={sw}>
          <path d="M -22 -264 Q -12 -248 0 -250 Q 12 -248 22 -264 Q 12 -258 0 -258 Q -12 -258 -22 -264 Z" fill={LENA.collar} />
        </g>
      )}
    </g>
  );
};
export const Lena = layered("cast", Lena0);

// ---------- the defense attorney (a man in a suit; draws a tie + briefcase over a core Toon)
const Counsel0: React.FC<Look & { readonly briefcase?: boolean }> = ({ briefcase = true, ...p }) => {
  const s = p.scale ?? 1.5;
  const op = p.opacity ?? 1;
  if (op <= 0 || s < 0.01) return null;
  const sw = 2.2 / s;
  const f = p.facing ?? 1;
  const g = `translate(${p.x} ${p.y + (p.sitting ? 70 * s : 0)}) scale(${f * s} ${s})`;
  return (
    <g>
      <ToonCore
        body="shirt"
        color="#4a4e69"
        trousers="#3d405b"
        hair="swoop"
        hairColor="#1f1a17"
        headShape="square"
        expression="smug"
        leftItem={briefcase && !p.crossedArms ? <Briefcase /> : undefined}
        {...p}
      />
      {!p.crossedArms && (
        <g transform={g} opacity={op} {...O} strokeWidth={sw}>
          {/* white shirt V + mustard tie + lapels */}
          <path d="M -12 -266 L 0 -232 L 12 -266 Z" fill="#f4f6fb" />
          <path d="M -5 -258 L 5 -258 L 8 -214 L 0 -204 L -8 -214 Z" fill={PAL.mustard} />
          <path d="M -26 -264 L -10 -226 L -18 -206 M 26 -264 L 10 -226 L 18 -206" fill="none" />
        </g>
      )}
    </g>
  );
};
export const Briefcase: React.FC = () => (
  <g {...O} strokeWidth={2}>
    <rect x={-26} y={4} width={52} height={38} rx={5} fill="#7a5236" />
    <path d="M -10 4 L -10 -4 L 10 -4 L 10 4" fill="none" strokeWidth={3} />
    <path d="M -26 18 L 26 18" fill="none" />
  </g>
);
export const Counsel = layered("cast", Counsel0);

// ---------- preschoolers (marshmallow studies): big round head, t-shirt, shorts, real hands. Feet at (x, y).
export type KidMood = "neutral" | "happy" | "tempted" | "eyesShut" | "singing" | "sad";
const Kid0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly shirt?: string;
  readonly hair?: string;
  readonly girl?: boolean;
  readonly mood?: KidMood;
  readonly sitting?: boolean;
  readonly cover?: number;
  readonly facing?: 1 | -1;
  readonly reach?: number;
  readonly o?: number;
}> = ({ x, y, s = 1, shirt = PAL.sky, hair = "#3b2a20", girl, mood = "neutral", sitting, cover = 0, facing = 1, reach = 0, o = 1 }) => {
  if (o <= 0.01) return null;
  const sw = 2.2 / s;
  const SKIN = "#f2c8a8";
  const hipY = sitting ? -76 : -96;
  const legs = sitting
    ? [-1, 1].map((k) => `M ${k * 8} ${hipY} L ${42 + k * 6} ${hipY + 2} L ${44 + k * 6} -6`)
    : [-1, 1].map((k) => `M ${k * 9} ${hipY} L ${k * 13} -6`);
  // arms: shoulder (±22, -150); `cover` lifts both hands over the eyes, `reach` stretches the right arm forward
  const handL = cover > 0 ? { x: -14 + 6 * (1 - cover), y: -150 - 56 * cover } : { x: -30, y: -96 };
  const handR = cover > 0 ? { x: 14 - 6 * (1 - cover), y: -150 - 56 * cover } : { x: 30 + 50 * reach, y: -96 - 30 * reach };
  const eyesShut = mood === "eyesShut" || cover > 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={o} {...O} strokeWidth={sw}>
      {legs.map((d, i) => (
        <g key={i}>
          <path d={d} strokeWidth={11 + 2 * sw} fill="none" />
          <path d={d} stroke={SKIN} strokeWidth={11} fill="none" />
        </g>
      ))}
      {legs.map((d, i) => {
        const m = d.match(/L (-?[\d.]+) (-?[\d.]+)$/);
        const fx = m ? parseFloat(m[1]) : 0;
        return <ellipse key={`f${i}`} cx={fx + 4} cy={-4} rx={11} ry={6} fill="#3d405b" />;
      })}
      {/* shorts + shirt */}
      <path d={`M -20 ${hipY - 14} L 20 ${hipY - 14} L 22 ${hipY + 10} L -22 ${hipY + 10} Z`} fill="#3d405b" />
      <path d="M -22 -158 Q 0 -164 22 -158 L 26 -146 L 22 -88 Q 0 -84 -22 -88 L -26 -146 Z" fill={shirt} />
      {[
        { sx: -22, h: handL, side: -1 as const },
        { sx: 22, h: handR, side: 1 as const },
      ].map(({ sx, h, side }) => {
        const d = `M ${sx} -150 L ${h.x} ${h.y}`;
        const dir = (Math.atan2(h.x - sx, h.y + 150) * 180) / Math.PI;
        return (
          <g key={sx}>
            <path d={d} strokeWidth={8 + 2 * sw} fill="none" />
            <path d={d} stroke={SKIN} strokeWidth={8} fill="none" />
            <Hand x={h.x} y={h.y} dir={dir} side={side} k={0.6} sw={sw} fill={SKIN} />
          </g>
        );
      })}
      {/* neck + head */}
      <rect x={-6} y={-174} width={12} height={16} fill={SKIN} />
      <circle cx={0} cy={-206} r={36} fill={SKIN} />
      {girl ? (
        <g fill={hair}>
          <path d="M -36 -208 Q -40 -250 0 -246 Q 40 -250 36 -208 Q 30 -230 0 -232 Q -30 -230 -36 -208 Z" />
          <circle cx={-40} cy={-214} r={11} />
          <circle cx={40} cy={-214} r={11} />
        </g>
      ) : (
        <path d="M -34 -214 Q -32 -246 0 -244 Q 32 -246 34 -214 Q 20 -228 0 -226 Q -18 -232 -34 -214 Z" fill={hair} />
      )}
      {cover < 0.6 &&
        (eyesShut ? (
          <path d="M -18 -204 Q -12 -200 -6 -204 M 6 -204 Q 12 -200 18 -204" fill="none" />
        ) : (
          <g>
            <circle cx={-12 + (mood === "tempted" ? 4 : 0)} cy={-204} r={3.6} fill={INK} stroke="none" />
            <circle cx={12 + (mood === "tempted" ? 4 : 0)} cy={-204} r={3.6} fill={INK} stroke="none" />
          </g>
        ))}
      {mood === "singing" ? (
        <ellipse cx={0} cy={-184} rx={6} ry={7} fill="#7a2f22" />
      ) : mood === "tempted" ? (
        <path d="M -8 -184 Q 0 -178 8 -184" fill="none" />
      ) : mood === "sad" ? (
        <path d="M -8 -180 Q 0 -186 8 -180" fill="none" />
      ) : (
        <path d={mood === "happy" ? "M -10 -186 Q 0 -176 10 -186" : "M -7 -184 L 7 -184"} fill="none" />
      )}
    </g>
  );
};
export const Kid = layered("cast", Kid0);

// ---------- lab mouse (side view, facing right), feet at (x, y)
const Mouse0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly run?: number; readonly facing?: 1 | -1; readonly happy?: boolean; readonly o?: number }> = ({ x, y, s = 1, run, facing = 1, happy, o = 1 }) => {
  if (o <= 0.01) return null;
  const sw = 2.2 / s;
  const k = run === undefined ? 0 : Math.sin(run);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={o} {...O} strokeWidth={sw}>
      <path d={`M -58 -20 Q -96 -30 -110 ${-6 + 6 * k}`} fill="none" stroke="#e8a0a8" strokeWidth={4} />
      {[-30, 20].map((lx, i) => (
        <path key={lx} d={`M ${lx} -10 L ${lx + (i ? k : -k) * 8} 0`} fill="none" strokeWidth={4} />
      ))}
      <ellipse cx={-6} cy={-30} rx={56} ry={30} fill="#e9e4dc" />
      <path d="M 40 -44 Q 76 -34 70 -22 Q 56 -12 38 -16 Z" fill="#e9e4dc" />
      <circle cx={30} cy={-58} r={16} fill="#f2c4c8" />
      <circle cx={52} cy={-34} r={3.4} fill={INK} stroke="none" />
      <circle cx={71} cy={-24} r={4} fill="#e8a0a8" />
      {happy && <path d="M 52 -20 Q 58 -16 64 -20" fill="none" />}
    </g>
  );
};
export const Mouse = layered("cast", Mouse0);

// ---------- real people: plain figures + name tag (no likeness)
type Sci = Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape" | "beard" | "labcoat">;
export const SCI: Record<string, Sci> = {
  baumeister: { body: "shirt", labcoat: true, color: PAL.blue, trousers: PAL.navy, hair: "messy", hairColor: "#d8d2c8", beard: true, headShape: "wide" },
  hagger: { body: "shirt", labcoat: true, color: PAL.teal, trousers: "#4a4e69", hair: "short", hairColor: "#6b5a4a", glasses: true, headShape: "square" },
  inzlicht: { body: "shirt", color: PAL.orange, trousers: PAL.navy, hair: "bald", hairColor: "#3b2a20", beard: true, headShape: "round" },
  mischel: { body: "shirt", color: "#9a7b5b", trousers: "#4a4036", hair: "bald", hairColor: "#c9c9c9", glasses: true, headShape: "oval" },
  watts: { body: "shirt", labcoat: true, color: PAL.sage, trousers: "#5c6672", hair: "swoop", hairColor: "#8a5a2b", headShape: "square" },
  kidd: { body: "dress", labcoat: true, color: PAL.plum, hair: "long", hairColor: "#c9a46a", headShape: "oval" },
  berridge: { body: "shirt", labcoat: true, color: PAL.mustard, trousers: "#4a4e69", hair: "short", hairColor: "#9a8a7a", glasses: true, beard: true, headShape: "wide" },
  ward: { body: "shirt", color: PAL.sky, trousers: PAL.navy, hair: "spiky", hairColor: "#2b1d18", headShape: "round" },
  schultz: { body: "shirt", labcoat: true, color: "#8a94a6", trousers: "#3d405b", hair: "bald", hairColor: "#d6d0c8", glasses: true, headShape: "square" },
  hofmann: { body: "shirt", color: PAL.coral, trousers: "#4a4e69", hair: "curly", hairColor: "#3b2a20", glasses: true, headShape: "oval" },
  milyavskaya: { body: "dress", labcoat: true, color: PAL.teal, hair: "bob", hairColor: "#2b1d18", headShape: "round" },
  monin: { body: "shirt", color: PAL.plum, trousers: "#3d405b", hair: "short", hairColor: "#1f1a17", headShape: "wide" },
  wilson: { body: "shirt", labcoat: true, color: PAL.orange, trousers: "#5c6672", hair: "swoop", hairColor: "#c9c9c9", glasses: true, headShape: "oval" },
  herman: { body: "shirt", color: PAL.sage, trousers: "#4a4036", hair: "messy", hairColor: "#5a4030", beard: true, headShape: "square" },
  lally: { body: "dress", labcoat: true, color: "#f2b5c4", hair: "lowpony", hairColor: "#8a5a2b", headShape: "oval" },
  marlatt: { body: "shirt", color: PAL.blue, trousers: "#4a4036", hair: "bald", hairColor: "#e0dcd4", beard: true, headShape: "wide" },
  bowen: { body: "dress", color: PAL.sky, hair: "bangs", hairColor: "#3b2a20", headShape: "round" },
  brewer: { body: "shirt", labcoat: true, color: PAL.teal, trousers: PAL.navy, hair: "short", hairColor: "#c9a46a", headShape: "round" },
  gollwitzer: { body: "shirt", color: "#5c6672", trousers: "#2d3142", hair: "bald", hairColor: "#c9c9c9", glasses: true, headShape: "oval" },
  achor: { body: "shirt", color: PAL.mustard, trousers: PAL.navy, hair: "spiky", hairColor: "#c9a46a", headShape: "square" },
  epictetus: { body: "tunic", color: "#e9dcc4", hair: "bald", hairColor: "#8a8a8a", beard: true, headShape: "oval" },
};
const Scientist0: React.FC<Look & { readonly who: keyof typeof SCI }> = ({ who, ...p }) => <ToonCore {...SCI[who]} {...p} />;
export const Scientist = layered("cast", Scientist0);

/** Generic adults for crowds and the dinner (each its own hair). */
const CROWD: readonly Sci[] = [
  { body: "shirt", color: PAL.orange, trousers: PAL.navy, hair: "curly", hairColor: "#5a4030", headShape: "square" },
  { body: "dress", color: PAL.sky, hair: "lowpony", hairColor: "#2b1d18", headShape: "oval" },
  { body: "shirt", color: "#c08a5a", trousers: PAL.navy, hair: "short", hairColor: "#3b2a20", headShape: "square", beard: true },
  { body: "dress", color: PAL.mustard, hair: "bob", hairColor: "#6b3e22", headShape: "wide" },
  { body: "shirt", color: PAL.teal, trousers: "#4a4e69", hair: "messy", hairColor: "#c9a46a", headShape: "oval" },
  { body: "dress", color: PAL.lavender, hair: "bangs", hairColor: "#1f1a17" },
];
const Person0: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => <ToonCore {...CROWD[n % CROWD.length]} {...p} />;
export const Person = layered("cast", Person0);

/** Name tag on a small paper card (centre at x, y) — an overlay element. */
const NameTag0: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number }> = ({ x, y, name, sub, w }) => {
  const width = w ?? Math.max(180, Math.max(name.length, (sub ?? "").length * 0.8) * 19 + 44);
  const h = sub ? 84 : 56;
  return (
    <g>
      <rect x={x - width / 2} y={y - h / 2} width={width} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={x} y={y + (sub ? -6 : 11)} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK} stroke="none">
        {name}
      </text>
      {sub && (
        <text x={x} y={y + 28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill={PAL.blue} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};
export const NameTag = layered("overlay", NameTag0);

/** A cast element drawn by hand in a scene (anything that is a character but not one of the above). */
export const CastG: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => <L kind="cast">{children}</L>;
