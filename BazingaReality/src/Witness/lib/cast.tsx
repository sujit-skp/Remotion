// Cast for "Two Witnesses, One Accident, Completely Different Memories" (Story 17). All invented (script: the street,
// people, messages and dialogue are fictional). Each witness owns a pencil colour for their account:
//   BEA  — baker, ~30, coral dress + cream apron, dark curly bob, gold studs.            Account pencil: brown.
//   DAD  — Bea's dad, ~60, mustard shirt + apron, bald with a grey beard, glasses (on the stepladder with the tray).
//   VIC  — bus-stop witness, ~40, blue shirt, messy ginger hair, navy trousers, carries a shopping bag.  Pencil: blue.
//   NEIL — the van driver, ~35, orange delivery polo, navy cap, short dark hair.                   Pencil: green.
//   RUTH — runs the pharmacy (owns the silver hatchback): lab coat over a sage dress, grey bun, glasses.
//   NINA — Neil's supervisor at the depot: plum dress, black bangs.
//   CYCLIST — green jersey, green cap (the "helmet"), rides a bicycle (Bike).
// Every character is wrapped with `layered("cast", …)`. Hands have palm + 4 fingers + thumb; necks always show.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, PAL, Toon as ToonCore, ToonProps } from "../../core";
import { L, layered } from "./qa";

export { Hand, PAL };
export type { HairStyle };
type Look = Omit<ToonProps, "body" | "hair" | "hairColor" | "color">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** A plain core Toon as one cast element. */
export const Toon = layered("cast", ToonCore);

/** Story characters' standing scale. */
export const CAST_S = 1.85;
/** Host Trump's scale. */
export const HOST_S = 0.5;

/** Pencil colours of the three accounts (+ the paper they are drawn on). */
export const PENCIL = { bea: "#8a5a35", vic: "#3f6fb5", neil: "#3f8f4f", paper: "#fbf4e2" } as const;

const mk = (base: Pick<ToonProps, "body" | "color" | "trousers" | "shoes" | "hair" | "hairColor" | "apron" | "labcoat" | "glasses" | "beard" | "cap" | "earrings" | "headShape">) => {
  const C: React.FC<Look & { readonly color?: string }> = (p) => <ToonCore {...base} {...p} />;
  return layered("cast", C);
};

export const Bea = mk({ body: "dress", color: PAL.coral, apron: "#fff4dc", hair: "curlybob", hairColor: "#3a2418", earrings: PAL.mustard, headShape: "oval", shoes: "#5a3b2b" });
export const Dad = mk({ body: "shirt", color: PAL.mustard, trousers: "#5b5f78", apron: "#fff4dc", hair: "bald", hairColor: "#b9b4ab", beard: true, glasses: true, headShape: "wide", shoes: "#4a3b33" });
export const Vic = mk({ body: "shirt", color: "#5b8fd6", trousers: PAL.navy, hair: "messy", hairColor: "#c0602a", headShape: "square", shoes: "#3b3b45" });
export const Neil = mk({ body: "shirt", color: "#f08a3c", trousers: "#3d405b", hair: "short", hairColor: "#2a1f1a", cap: PAL.navy, headShape: "round", shoes: "#2f2f37" });
export const Ruth = mk({ body: "dress", color: PAL.sage, labcoat: true, hair: "bun", hairColor: "#8f8a86", glasses: true, headShape: "round", shoes: "#5a4a40" });
export const Nina = mk({ body: "dress", color: PAL.plum, hair: "bangs", hairColor: "#1f1a17", earrings: "#d9cbe6", headShape: "oval", shoes: "#3b2b3b" });
export const Rider = mk({ body: "shirt", color: "#3fae5a", trousers: "#2d3a4a", hair: "short", hairColor: "#3b2a20", cap: "#2f8a46", headShape: "round", shoes: "#222" });

// ------------------------------------------------------------------ a bicycle (side view, facing +x), origin = ground under the bottom bracket
const Bike0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly facing?: 1 | -1; readonly spin?: number; readonly c?: string }> = ({ x, y, s = 1, facing = 1, spin = 0, c = "#2f8a46" }) => {
  const r = 62;
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy={-r} r={r} fill="none" stroke={INK} strokeWidth={7} />
      {[0, 60, 120].map((a) => (
        <path key={a} d={`M ${cx} ${-r} l ${Math.cos(((a + spin) * Math.PI) / 180) * (r - 6)} ${Math.sin(((a + spin) * Math.PI) / 180) * (r - 6)} M ${cx} ${-r} l ${-Math.cos(((a + spin) * Math.PI) / 180) * (r - 6)} ${-Math.sin(((a + spin) * Math.PI) / 180) * (r - 6)}`} stroke="#9aa0a6" strokeWidth={2} />
      ))}
      <circle cx={cx} cy={-r} r={6} fill={INK} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      {wheel(-95)}
      {wheel(95)}
      <path d={`M -95 ${-r} L -10 ${-r} L 40 -150 L -40 -150 Z M -10 ${-r} L -50 -175 M 95 ${-r} L 60 -185 L 40 -150`} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" />
      <path d="M -66 -180 L -32 -180" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M 52 -196 L 76 -192" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};
export const Bike = layered("cast", Bike0);

/** The cyclist riding: Rider seated on Bike (hands on the bars, feet on the pedals). Origin = ground under the bike. */
export const Cyclist: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly facing?: 1 | -1; readonly spin?: number; readonly look?: boolean }> = ({ x, y, s = 1, facing = 1, spin = 0, look }) => (
  <g>
    <Bike x={x} y={y} s={s} facing={facing} spin={spin} />
    {/* hips on the saddle (local -49, -180); a seated Toon's hips are 98 × scale above its y; both hands forward to the bars */}
    <Rider x={x - 49 * s * facing} y={y - 180 * s + 98 * s} scale={s} sitting facing={look ? ((-facing) as 1 | -1) : facing} leftArm={facing === 1 ? -58 : 58} rightArm={facing === 1 ? 58 : -58} expression="neutral" />
  </g>
);

// ------------------------------------------------------------------ Name tag + custom cast wrapper
const NameTag0: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number; readonly c?: string }> = ({ x, y, name, sub, w, c = INK }) => {
  const width = w ?? Math.max(160, Math.max(name.length, (sub ?? "").length * 0.8) * 19 + 44);
  const h = sub ? 84 : 56;
  return (
    <g>
      <rect x={x - width / 2} y={y - h / 2} width={width} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={x} y={y + (sub ? -6 : 11)} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={c} stroke="none">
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

export const CastG: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => <L kind="cast">{children}</L>;
