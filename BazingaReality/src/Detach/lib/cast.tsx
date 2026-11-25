// Cast for "Psychology of Emotional Detachment" (Story 13).
// KAI is "you" — a NEW lead (fresh-lead rule; leads so far: 07 orange, 08 plum, 09 forest green, 10 amber, 11 Ethan,
// 12 cobalt Noah): the script's "calm hooded character" — charcoal hoodie with the hood UP (face open, neck visible),
// cyan drawstrings, sand chinos. `field` 0–1 draws his calm cyan perimeter (the thumbnail motif) behind him.
// AMY is the amygdala (a coral almond with an alarm light: the fast LOW ROAD), PAT the prefrontal cortex (a calm blue
// lobe with glasses and a clipboard: the slow HIGH ROAD). The BUTTON PRESSERS hold remotes: GARY (boss), JESS (partner),
// REX (internet troll), MARCO (coworker), JUNE (relative), SAM (friend). Real people are name-tagged figures (real photo
// first where a free one exists). Every character has a different hair style (user, 2026-10-29). Host "Trump" = lib/host.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, PAL, Toon, ToonProps } from "../../core";

export { Hand, PAL, Toon };
export type { HairStyle };
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------- the lead
export const KAI = {
  hoodie: "#3b4256",
  inner: "#272c3b",
  trim: "#3fc7dd",
  trousers: "#c9ab78",
  shoes: "#2c2f3a",
  field: "#3fc7dd",
} as const;

/** Kai's calm perimeter: a soft cyan glow + ring around a standing figure (feet at x, y). Draw it BEHIND the figure. */
export const Field: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly p: number; readonly pulse?: number; readonly sitting?: boolean }> = ({ x, y, s = 1.5, p, pulse = 0, sitting }) => {
  if (p <= 0.01) return null;
  const cy = y - (sitting ? 160 : 200) * s;
  const k = 1 + 0.025 * Math.sin(pulse * 2.2);
  const id = `kai-field-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g opacity={p} transform={`translate(${x} ${cy}) scale(${k})`}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0.55" stopColor={KAI.field} stopOpacity={0} />
          <stop offset="0.92" stopColor={KAI.field} stopOpacity={0.28} />
          <stop offset="1" stopColor={KAI.field} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse rx={175 * s} ry={255 * s} fill={`url(#${id})`} stroke="none" />
      <ellipse rx={168 * s} ry={246 * s} fill="none" stroke={KAI.field} strokeWidth={4} strokeDasharray="22 14" opacity={0.85} />
    </g>
  );
};

/** Kai, Story 13 — hood up. Toon geometry: head centre y -318, r 44; torso -266 → -168 (figure units). */
export const Kai: React.FC<Look & { readonly field?: number; readonly fieldPulse?: number }> = ({ field = 0, fieldPulse = 0, ...p }) => {
  const s = p.scale ?? 1.5;
  const op = p.opacity ?? 1;
  if (op <= 0 || s < 0.01) return null;
  const walking = p.walkPhase !== undefined;
  const bob = (walking ? -Math.abs(Math.sin(p.walkPhase ?? 0)) * 5 : 0) + (p.sitting ? 70 : 0);
  const sw = 2.2 / s;
  const g = `translate(${p.x} ${p.y + bob * s}) scale(${s})`;
  return (
    <g>
      <Field x={p.x} y={p.y} s={s} p={field * op} pulse={fieldPulse} sitting={p.sitting} />
      {/* hood, back part (behind the head and neck) */}
      <g transform={g} opacity={op} {...O} strokeWidth={sw}>
        <path d="M -40 -262 Q -64 -300 -57 -340 Q -48 -388 0 -391 Q 48 -388 57 -340 Q 64 -300 40 -262 Z" fill={KAI.hoodie} />
      </g>
      <Toon body="hoodie" color={KAI.hoodie} trousers={KAI.trousers} shoes={KAI.shoes} hair="none" headShape="round" {...p} />
      {/* hood front rim (covers the top of the head, frames the face), drawstrings, pocket */}
      <g transform={g} opacity={op} {...O} strokeWidth={sw}>
        <path d="M -52 -298 Q -58 -352 -30 -375 Q 0 -394 30 -375 Q 58 -352 52 -298 L 44 -300 Q 42 -338 22 -349 Q 0 -357 -22 -349 Q -42 -338 -44 -300 Z" fill={KAI.hoodie} />
        {p.hold === undefined && !p.crossedArms && (
          <g>
            <path d="M -8 -262 L -10 -228 M 8 -262 L 10 -228" stroke={KAI.trim} strokeWidth={3.4 / s * 1.2} fill="none" />
            <circle cx={-10} cy={-226} r={3.2} fill={KAI.trim} strokeWidth={sw * 0.7} />
            <circle cx={10} cy={-226} r={3.2} fill={KAI.trim} strokeWidth={sw * 0.7} />
            {!p.sitting && <path d="M -24 -206 L 24 -206 L 28 -176 L -28 -176 Z" fill="none" stroke={KAI.inner} strokeWidth={sw} />}
          </g>
        )}
      </g>
    </g>
  );
};

// ---------- the brain pair (small mascots, feet at x, y; ~230 units tall)
export type Alarm = "alarm" | "calm" | "worried";
/** AMY, the amygdala: coral almond, alarm light on top (lit when `light` > 0), stick legs + arms with real hands. */
export const Amy: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly mood?: Alarm; readonly light?: number; readonly arms?: number; readonly o?: number; readonly facing?: 1 | -1 }> = ({
  x, y, s = 1, mood = "calm", light = 0, arms = 20, o = 1, facing = 1,
}) => {
  if (o <= 0.01) return null;
  const sw = 2.2 / s;
  const a = (arms * Math.PI) / 180;
  const eyeR = mood === "alarm" ? 7 : 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={o} {...O} strokeWidth={sw}>
      {light > 0.01 && <circle cx={0} cy={-232} r={46} fill="#ff5a3c" opacity={0.25 * light} stroke="none" />}
      {[-1, 1].map((k) => (
        <path key={k} d={`M ${k * 16} -40 L ${k * 20} -4`} strokeWidth={9 + 2 * sw} fill="none" />
      ))}
      {[-1, 1].map((k) => (
        <path key={`l${k}`} d={`M ${k * 16} -40 L ${k * 20} -4`} stroke="#c95a44" strokeWidth={9} fill="none" />
      ))}
      {[-1, 1].map((k) => (
        <ellipse key={`f${k}`} cx={k * 24} cy={-3} rx={13} ry={6} fill="#5a3a30" />
      ))}
      {[-1, 1].map((k) => {
        const hx = k * (52 + Math.sin(a) * 50);
        const hy = -120 + Math.cos(a) * 50;
        return (
          <g key={`a${k}`}>
            <path d={`M ${k * 50} -128 L ${hx} ${hy}`} strokeWidth={8 + 2 * sw} fill="none" />
            <path d={`M ${k * 50} -128 L ${hx} ${hy}`} stroke="#c95a44" strokeWidth={8} fill="none" />
            <Hand x={hx} y={hy} dir={k * arms} side={k as 1 | -1} k={0.75} sw={sw} fill="#f2b59a" />
          </g>
        );
      })}
      <path d="M 0 -214 Q 58 -200 60 -120 Q 56 -46 0 -36 Q -56 -46 -60 -120 Q -58 -200 0 -214 Z" fill="#e8765c" />
      <path d="M -30 -190 Q -40 -150 -28 -110" fill="none" stroke="#c95a44" strokeWidth={3 / s * 1.4} />
      {/* alarm light */}
      <rect x={-12} y={-226} width={24} height={14} rx={3} fill="#5c6672" />
      <path d="M -14 -226 Q -14 -252 0 -252 Q 14 -252 14 -226 Z" fill={light > 0.5 ? "#ff5a3c" : "#f3b2a2"} />
      {/* face */}
      {[-16, 16].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy={-138} r={eyeR + 3} fill="#fff" strokeWidth={sw * 0.8} />
          <circle cx={ex + 1} cy={-137} r={eyeR - 1.5} fill={INK} stroke="none" />
        </g>
      ))}
      {mood === "alarm" ? (
        <ellipse cx={0} cy={-104} rx={10} ry={12} fill="#7a2f22" />
      ) : mood === "worried" ? (
        <path d="M -12 -104 Q -6 -110 0 -104 Q 6 -98 12 -104" fill="none" />
      ) : (
        <path d="M -12 -106 Q 0 -96 12 -106" fill="none" />
      )}
      <path d={mood === "alarm" ? "M -26 -160 L -8 -154 M 26 -160 L 8 -154" : "M -24 -156 L -8 -157 M 24 -156 L 8 -157"} fill="none" />
    </g>
  );
};

/** PAT, the prefrontal cortex: calm blue rounded lobe with folds, glasses, a clipboard in the left hand. */
export const Pat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly mood?: "calm" | "busy" | "happy"; readonly o?: number; readonly facing?: 1 | -1; readonly walkPhase?: number; readonly clipboard?: boolean }> = ({
  x, y, s = 1, mood = "calm", o = 1, facing = 1, walkPhase, clipboard = true,
}) => {
  if (o <= 0.01) return null;
  const sw = 2.2 / s;
  const sway = walkPhase !== undefined ? Math.sin(walkPhase) * 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={o} {...O} strokeWidth={sw}>
      {[-1, 1].map((k) => (
        <g key={k}>
          <path d={`M ${k * 18} -44 L ${k * 20 + k * sway * (k > 0 ? 1 : -1)} -4`} strokeWidth={9 + 2 * sw} fill="none" />
          <path d={`M ${k * 18} -44 L ${k * 20 + k * sway * (k > 0 ? 1 : -1)} -4`} stroke="#33658a" strokeWidth={9} fill="none" />
          <ellipse cx={k * 24 + k * sway * (k > 0 ? 1 : -1)} cy={-3} rx={13} ry={6} fill="#2d3142" />
        </g>
      ))}
      {/* arms */}
      <path d="M 62 -130 L 86 -78" strokeWidth={8 + 2 * sw} fill="none" />
      <path d="M 62 -130 L 86 -78" stroke="#33658a" strokeWidth={8} fill="none" />
      <Hand x={86} y={-78} dir={22} side={1} k={0.75} sw={sw} fill="#f2c8a8" />
      <path d="M -62 -130 L -78 -96" strokeWidth={8 + 2 * sw} fill="none" />
      <path d="M -62 -130 L -78 -96" stroke="#33658a" strokeWidth={8} fill="none" />
      {clipboard && (
        <g transform="translate(-86 -96) rotate(-8)">
          <rect x={-26} y={-34} width={52} height={66} rx={5} fill="#c99a62" />
          <rect x={-20} y={-24} width={40} height={52} rx={2} fill="#fffaf0" strokeWidth={sw * 0.8} />
          <rect x={-10} y={-40} width={20} height={10} rx={3} fill="#8a94a6" />
          {[-12, -2, 8, 18].map((ly) => (
            <path key={ly} d={`M -14 ${ly} L 14 ${ly}`} strokeWidth={sw * 0.7} fill="none" />
          ))}
        </g>
      )}
      <Hand x={-78} y={-96} dir={-30} side={-1} k={0.75} sw={sw} fill="#f2c8a8" />
      {/* lobe */}
      <path d="M -64 -60 Q -84 -110 -66 -170 Q -50 -222 6 -222 Q 66 -224 74 -168 Q 88 -110 64 -60 Q 0 -40 -64 -60 Z" fill="#7fb3d5" />
      {["M -40 -196 Q -24 -176 -40 -156", "M 30 -204 Q 16 -186 34 -168", "M -56 -100 Q -30 -110 -18 -92", "M 50 -96 Q 30 -84 46 -70"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#4f86ad" strokeWidth={3 / s * 1.4} />
      ))}
      {/* glasses + face */}
      {[-18, 18].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy={-140} r={13} fill="#eaf4fb" strokeWidth={sw} />
          <circle cx={ex + 2} cy={-139} r={4} fill={INK} stroke="none" />
        </g>
      ))}
      <path d="M -5 -141 L 5 -141" fill="none" />
      {mood === "busy" ? <path d="M -10 -108 L 10 -108" fill="none" /> : <path d={mood === "happy" ? "M -14 -112 Q 0 -98 14 -112" : "M -10 -110 Q 0 -104 10 -110"} fill="none" />}
    </g>
  );
};

// ---------- the button pressers (each its own hair) — pass `rightItem={<Remote …/>}` to hold a remote
export const Gary: React.FC<Look> = (p) => <Toon body="shirt" color="#7d8597" trousers="#3d405b" hair="bald" hairColor="#5a4030" beard headShape="wide" {...p} />;
export const Jess: React.FC<Look> = (p) => <Toon body="dress" color={PAL.coral} hair="curlybob" hairColor="#2b1d18" headShape="oval" earrings={PAL.mustard} {...p} />;
export const Rex: React.FC<Look> = (p) => <Toon body="shirt" color={PAL.mustard} trousers="#5c6672" hair="spiky" hairColor="#6b3e22" glasses headShape="square" {...p} />;
export const Marco: React.FC<Look> = (p) => <Toon body="shirt" color={PAL.sage} trousers="#4a4e69" hair="swoop" hairColor="#1f1a17" headShape="oval" {...p} />;
export const June: React.FC<Look> = (p) => <Toon body="dress" color={PAL.plum} hair="bun" hairColor="#b8b2a7" glasses headShape="wide" {...p} />;
export const Sam: React.FC<Look> = (p) => <Toon body="shirt" color={PAL.sky} trousers={PAL.navy} hair="messy" hairColor="#8a5a2b" headShape="round" {...p} />;
export const PRESSERS = [Gary, Jess, Rex, Marco, June, Sam] as const;

// ---------- real people (plain figures + name tag; the real photo comes first via PersonIntro where one is free)
type Sci = Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape" | "beard" | "labcoat">;
export const SCI: Record<string, Sci> = {
  eisenberger: { body: "dress", labcoat: true, color: PAL.coral, hair: "long", hairColor: "#3b2a20", headShape: "oval" },
  lieberman: { body: "shirt", labcoat: true, color: PAL.teal, trousers: PAL.navy, hair: "short", hairColor: "#2b1d18", glasses: true, headShape: "square" },
  williams: { body: "shirt", labcoat: true, color: PAL.blue, trousers: "#5c6672", hair: "messy", hairColor: "#9a8a7a", beard: true, headShape: "wide" },
  ledoux: { body: "shirt", color: "#5c6672", trousers: "#2d3142", hair: "swoop", hairColor: "#c9c9c9", glasses: true, headShape: "oval" },
  butler: { body: "dress", labcoat: true, color: PAL.sage, hair: "lowpony", hairColor: "#8a5a2b", headShape: "round" },
  gross: { body: "shirt", labcoat: true, color: PAL.mustard, trousers: "#4a4036", hair: "bald", hairColor: "#6b5a4a", glasses: true, headShape: "wide" },
  bowen: { body: "shirt", color: "#8a94a6", trousers: "#3d405b", hair: "bald", hairColor: "#d6d0c8", glasses: true, headShape: "square" },
  bolte: { body: "dress", color: PAL.sky, hair: "long", hairColor: "#d8b46a", headShape: "oval" },
  mischkowski: { body: "shirt", labcoat: true, color: PAL.plum, trousers: PAL.navy, hair: "spiky", hairColor: "#3b2a20", headShape: "square" },
  kross: { body: "shirt", labcoat: true, color: PAL.orange, trousers: "#4a4e69", hair: "curly", hairColor: "#2b1d18", headShape: "round" },
  bushman: { body: "shirt", labcoat: true, color: PAL.sage, trousers: "#5c6672", hair: "short", hairColor: "#a08a6a", glasses: true, headShape: "wide" },
  ayduk: { body: "dress", labcoat: true, color: "#f2b5c4", hair: "bob", hairColor: "#1f1a17", headShape: "round" },
  rotter: { body: "shirt", color: "#9a7b5b", trousers: "#4a4036", hair: "bald", hairColor: "#e0dcd4", glasses: true, beard: true, headShape: "wide" },
  epictetus: { body: "tunic", color: "#e9dcc4", hair: "bald", hairColor: "#8a8a8a", beard: true, headShape: "oval" },
};
export const Scientist: React.FC<Look & { readonly who: keyof typeof SCI }> = ({ who, ...p }) => <Toon {...SCI[who]} {...p} />;

/** Generic adults for crowds (each its own hair). */
const CROWD: readonly Sci[] = [
  { body: "shirt", color: PAL.orange, trousers: PAL.navy, hair: "curly", hairColor: "#5a4030", headShape: "square" },
  { body: "dress", color: PAL.sky, hair: "lowpony", hairColor: "#2b1d18", headShape: "oval" },
  { body: "shirt", color: "#c08a5a", trousers: PAL.navy, hair: "short", hairColor: "#3b2a20", headShape: "square", beard: true },
  { body: "dress", color: "#f2b5c4", hair: "bangs", hairColor: "#1f1a17" },
  { body: "shirt", color: PAL.teal, trousers: "#4a4e69", hair: "messy", hairColor: "#c9a46a", headShape: "oval" },
  { body: "dress", color: PAL.mustard, hair: "bob", hairColor: "#6b3e22", headShape: "wide" },
];
export const Person: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => <Toon {...CROWD[n % CROWD.length]} {...p} />;

/** Name tag on a small paper card (centre at x, y). */
export const NameTag: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number }> = ({ x, y, name, sub, w }) => {
  const width = w ?? Math.max(180, Math.max(name.length, (sub ?? "").length * 0.8) * 19 + 44);
  const h = sub ? 84 : 56;
  return (
    <g>
      <rect x={x - width / 2} y={y - h / 2} width={width} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={x} y={y + (sub ? -6 : 11)} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK} stroke="none">
        {name}
      </text>
      {sub && (
        <text x={x} y={y + 28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={22} fill={PAL.blue} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};
