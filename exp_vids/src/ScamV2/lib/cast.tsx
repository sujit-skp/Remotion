// Cast for "How Scammers Steal Your Money" (Story 11).
// Ethan keeps the name from the user's bible but gets a NEW look (fresh-lead rule): sky-blue shirt, curly black hair, oval
// face, sand trousers (07 orange, 08 plum, 09 forest, 10 amber). Pink Brain = the user's reference style (lib/PinkBrain.tsx).
// Real people: name-tagged figures, real photo first where a free one exists (Lustig mugshot). Every character gets its own
// hair style (user, 2026-10-29). Scammers are never shown as cartoon burglars: ordinary people with headsets, drawn calm.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL as CORE, Toon as CoreToon, ToonProps } from "../../core";
import { NEON, PAL } from "./neon";
import { NeonLine, rectPath } from "./neonFx";
import { useSid } from "./view";

export { PAL };

/** v2 (dark neon sets): a light rim + a faint cyan glow around a character so its black lines read on #080B16. */
export const Rim: React.FC<{ readonly children: React.ReactNode; readonly r?: number }> = ({ children, r = 3.2 }) => {
  const id = `rim${useSid()}`;
  return (
    <g>
      <defs>
        <filter id={id} x="-40%" y="-20%" width="180%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius={r} result="d" />
          <feGaussianBlur in="d" stdDeviation={7} result="gb" />
          <feFlood floodColor={NEON.cyan} floodOpacity={0.45} />
          <feComposite in2="gb" operator="in" result="glow" />
          <feFlood floodColor="#EAF2FF" floodOpacity={0.95} />
          <feComposite in2="d" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="rim" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  );
};
/** core Toon (its own colours, black outlines), rimmed for the dark sets. */
export const Toon: React.FC<ToonProps> = (p) => (
  <Rim>
    <CoreToon {...p} />
  </Rim>
);
/** Characters' own black line colour (accessories drawn on a Toon). */
const CINK = CORE.ink;
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
export const INK = PAL.ink;


/** How far core Toon moves the upper body (seated: 70 units down; walking: a small bob) — accessories drawn over a Toon
 *  (hats, ties, moustaches, headsets) must follow it (bug found 2026-11-12: seated Lustig's hat floated, tie on his chin). */
const bodyDy = (p: { readonly sitting?: boolean; readonly walkPhase?: number }) =>
  (p.sitting ? 70 : 0) + (p.walkPhase !== undefined ? -Math.abs(Math.sin(p.walkPhase)) * 5 : 0);

const HEAD_Y = -318;
const HEAD_R = 44;

export const ETHAN = { shirt: "#5aa9e6", hair: "#1f1a24", trousers: "#c9b48a" } as const;
export const Ethan: React.FC<Look> = (p) => (
  <Toon body="shirt" color={ETHAN.shirt} trousers={ETHAN.trousers} hair="curly" hairColor={ETHAN.hair} headShape="oval" {...p} />
);

/** Headset with a mic boom (figure units, on a Toon head). */
export const Headset: React.FC<{ readonly s: number; readonly f?: 1 | -1 }> = ({ s, f = 1 }) => (
  <g>
    <path d={`M ${-HEAD_R - 3} ${HEAD_Y} Q ${-HEAD_R} ${HEAD_Y - HEAD_R - 22} 0 ${HEAD_Y - HEAD_R - 20} Q ${HEAD_R} ${HEAD_Y - HEAD_R - 22} ${HEAD_R + 3} ${HEAD_Y}`} stroke="#3b3f4a" strokeWidth={5 / s} fill="none" />
    <rect x={f * (HEAD_R + 3) - 9} y={HEAD_Y - 14} width={18} height={28} rx={7} fill="#3b3f4a" stroke={CINK} strokeWidth={2.2 / s} />
    <path d={`M ${f * (HEAD_R + 3)} ${HEAD_Y + 10} Q ${f * (HEAD_R - 4)} ${HEAD_Y + 40} ${f * 14} ${HEAD_Y + 34}`} stroke="#3b3f4a" strokeWidth={3.4 / s} fill="none" />
    <circle cx={f * 12} cy={HEAD_Y + 34} r={5} fill="#3b3f4a" stroke="none" />
  </g>
);

/** Top hat (1920s), sits on a Toon head. */
const TopHat: React.FC<{ readonly s: number; readonly c?: string }> = ({ s, c = "#2b2b33" }) => (
  <g stroke={CINK} strokeWidth={2.2 / s} strokeLinejoin="round">
    <path d={`M -60 ${HEAD_Y - 32} Q 0 ${HEAD_Y - 46} 60 ${HEAD_Y - 32} Q 0 ${HEAD_Y - 22} -60 ${HEAD_Y - 32} Z`} fill={c} />
    <path d={`M -34 ${HEAD_Y - 36} L -38 ${HEAD_Y - 120} Q 0 ${HEAD_Y - 128} 38 ${HEAD_Y - 120} L 34 ${HEAD_Y - 36} Q 0 ${HEAD_Y - 30} -34 ${HEAD_Y - 36} Z`} fill={c} />
    <path d={`M -35 ${HEAD_Y - 52} Q 0 ${HEAD_Y - 46} 35 ${HEAD_Y - 52} L 35 ${HEAD_Y - 64} Q 0 ${HEAD_Y - 58} -35 ${HEAD_Y - 64} Z`} fill="#8a2c3c" />
  </g>
);
const Moustache: React.FC<{ readonly s: number; readonly c?: string; readonly f?: number }> = ({ s, c = "#2a1c16", f = 1 }) => (
  <path d={`M ${f * 4 - 16} ${HEAD_Y + 18} Q ${f * 4 - 8} ${HEAD_Y + 12} ${f * 4} ${HEAD_Y + 16} Q ${f * 4 + 8} ${HEAD_Y + 12} ${f * 4 + 16} ${HEAD_Y + 18} Q ${f * 4} ${HEAD_Y + 22} ${f * 4 - 16} ${HEAD_Y + 18} Z`} fill={c} stroke={CINK} strokeWidth={1.6 / s} />
);
const Tie: React.FC<{ readonly s: number; readonly c: string }> = ({ s, c }) => (
  <path d="M -6 -238 L 6 -238 L 9 -170 L 0 -160 L -9 -170 Z" fill={c} stroke={CINK} strokeWidth={2 / s} strokeLinejoin="round" />
);

// ---------- real people (name tags in scenes)
export const Lustig: React.FC<Look> = (p) => {
  const s = p.scale ?? 1;
  return (
    <g opacity={p.opacity ?? 1}>
      <Toon body="shirt" color="#3a3a46" trousers="#2b2b33" hair="swoop" hairColor="#2a1c16" headShape="oval" {...p} opacity={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(0 ${bodyDy(p)})`}>
        <Moustache s={s} f={p.facing ?? 1} />
        {!p.hold && <Tie s={s} c="#8a2c3c" />}
        <TopHat s={s} />
      </g>
    </g>
  );
};
export const Poisson: React.FC<Look> = (p) => {
  const s = p.scale ?? 1;
  return (
    <g opacity={p.opacity ?? 1}>
      <Toon body="shirt" color="#7a6a58" trousers="#4e4438" hair="bald" hairColor="#6b5a4a" headShape="wide" beard {...p} opacity={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(0 ${bodyDy(p)})`}>
        {!p.hold && <Tie s={s} c="#3d405b" />}
      </g>
    </g>
  );
};
export const Dealer: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => {
  const s = p.scale ?? 1;
  const looks = [
    { color: "#5c5348", hair: "short", hairColor: "#9a9a9a" },
    { color: "#4a5560", hair: "spiky", hairColor: "#3a2a1e" },
    { color: "#6a4e48", hair: "messy", hairColor: "#c9c0b0" },
  ] as const;
  const l = looks[n % looks.length];
  return (
    <g opacity={p.opacity ?? 1}>
      <Toon body="shirt" color={l.color} trousers="#3a3530" hair={l.hair} hairColor={l.hairColor} headShape={n % 2 ? "square" : "round"} {...p} opacity={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(0 ${bodyDy(p)})`}>
        {!p.hold && <Tie s={s} c="#2b2b33" />}
      </g>
    </g>
  );
};
export const Cowles: React.FC<Look> = (p) => <Toon body="dress" color={PAL.coral} hair="bob" hairColor="#5a3a24" headShape="oval" earrings={PAL.mustard} {...p} />;
export const Hanes: React.FC<Look> = (p) => {
  const s = p.scale ?? 1;
  return (
    <g opacity={p.opacity ?? 1}>
      <Toon body="shirt" color="#2f3e5c" trousers="#2f3e5c" hair="short" hairColor="#b8b0a4" headShape="square" glasses {...p} opacity={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(0 ${bodyDy(p)})`}>
        {!p.hold && <Tie s={s} c={PAL.mustard} />}
      </g>
    </g>
  );
};
export const Neighbour: React.FC<Look> = (p) => <Toon body="shirt" color={PAL.sage} trousers="#5c6672" hair="spiky" hairColor="#8a8a8a" headShape="wide" {...p} />;
/** Arup's Hong Kong employee (gender not settled in reports → kept neutral; never named). */
export const Employee: React.FC<Look> = (p) => <Toon body="shirt" color={PAL.lavender} trousers={PAL.navy} hair="swoop" hairColor="#141218" headShape="round" glasses {...p} />;
export const Teller: React.FC<Look> = (p) => <Toon body="dress" color={PAL.plum} hair="bun" hairColor="#d9d4cc" headShape="wide" glasses {...p} />;
/** The voice on the phone: an ordinary office worker with a headset (never a burglar mask). */
export const Caller: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => {
  const s = p.scale ?? 1;
  const looks = [
    { color: "#6b7280", hair: "short", hairColor: "#2a2a2a", trousers: "#3b3f4a" },
    { color: "#8a8f99", hair: "lowpony", hairColor: "#3a2416", trousers: "#3b3f4a" },
    { color: "#55606e", hair: "spiky", hairColor: "#111", trousers: "#2b2f38" },
  ] as const;
  const l = looks[n % looks.length];
  return (
    <g opacity={p.opacity ?? 1}>
      <Toon body={l.hair === "lowpony" ? "dress" : "shirt"} color={l.color} trousers={l.trousers} hair={l.hair} hairColor={l.hairColor} headShape={n === 2 ? "square" : "oval"} {...p} opacity={1} />
      <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(0 ${bodyDy(p)})`}>
        <Headset s={s} f={p.facing ?? 1} />
      </g>
    </g>
  );
};
/** A trafficked worker in the compound: tired, plain clothes, drawn gently. */
export const Worker: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => (
  <Toon body="shirt" color={n % 2 ? "#9aa5b1" : "#b7a99a"} trousers="#5c6672" hair={n % 2 ? "messy" : "short"} hairColor="#1a1612" headShape={n % 2 ? "round" : "oval"} {...p} />
);
export const Guard: React.FC<Look> = (p) => <Toon body="shirt" color="#4b5541" trousers="#3c4434" hair="bald" hairColor="#2a2a2a" headShape="square" crossedArms {...p} />;
export const Friend: React.FC<Look> = (p) => <Toon body="dress" color={PAL.teal} hair="curlybob" hairColor="#2b1d18" headShape="round" {...p} />;

export const NameTag: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number }> = ({ x, y, name, sub, w }) => {
  const W = w ?? Math.max(name.length, (sub ?? "").length * 0.7) * 17 + 40;
  return (
    <g>
      <rect x={x - W / 2} y={y - 26} width={W} height={sub ? 66 : 44} rx={10} fill={PAL.paper} stroke="none" />
      <NeonLine d={rectPath(x - W / 2, y - 26, W, sub ? 66 : 44, 10)} color={NEON.cyan} w={2.2} />
      <text x={x} y={y + 4} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={INK} stroke="none">
        {name}
      </text>
      {sub && (
        <text x={x} y={y + 30} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={18} fill={NEON.text2} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};
