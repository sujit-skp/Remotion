// Story 18.1 (Dreaming) cast. All invented except the named researchers (plain figures + name tags; a real Commons photo
// first when a free one exists: Stickgold, Walker, Loewi, Llinás).
//   ETHAN     — early thirties: tousled dark-brown hair (core "messy"), navy crew-neck T-shirt, grey trousers. Same man as
//               this story's Flow stills and thumbnails. New Ethan (17.x had other looks).
//   BRAIN     — the pink brain mascot (core MindBrain).
//   SLEEPER   — the lab volunteer (Flow scenes 1–3): black swoop hair, teal shirt, scalp electrodes.
//   RESEARCHER— the voice in the next room (Flow scene 2): lab coat, short hair.
//   VOLS      — volunteers / patients with different hair and colours.
// <Lying> lays a standing Toon on its back (from Story 16 src/Bed/lib/cast.tsx). Every character is one "cast" layer.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, MindBrain, PAL, Toon as ToonCore, ToonProps } from "../../core";
import { L, layered } from "./qa";

export { Hand, PAL };
export type { HairStyle };
type Look = Omit<ToonProps, "body" | "hair" | "hairColor" | "color">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const Toon = layered("cast", ToonCore);
export const Brain = layered("cast", MindBrain);
export const CAST_S = 1.85;
export const HOST_S = 0.5;
/** Head top above the feet for a standing Toon (head top ≈ FEET − 362 × scale). */
export const HEAD_UP = 362;

const Ethan0: React.FC<Look> = (p) => <ToonCore body="hoodie" color="#2f4b8f" trousers="#8b93a7" hair="messy" hairColor="#3d281a" headShape="oval" shoes="#5b4636" {...p} />;
export const Ethan = layered("cast", Ethan0);

/** Electrodes + wire stubs in the Toon's own coordinates (head centre 0, -318). */
const Electrodes: React.FC<Pick<ToonProps, "x" | "y" | "scale">> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={1.6 / scale}>
    {[[-31, -346, "#ff5d7a"], [-11, -361, "#ffb800"], [13, -361, "#00bfea"], [32, -345, "#7ed957"]].map(([cx, cy, c]) => (
      <g key={String(cx)}>
        <path d={`M ${cx} ${cy} Q ${Number(cx) * 1.3} ${Number(cy) - 34} ${Number(cx) * 0.35} -416`} fill="none" stroke={INK} strokeWidth={4.4} />
        <path d={`M ${cx} ${cy} Q ${Number(cx) * 1.3} ${Number(cy) - 34} ${Number(cx) * 0.35} -416`} fill="none" stroke={String(c)} strokeWidth={2.6} />
        <circle cx={Number(cx)} cy={Number(cy)} r={7.5} fill="#ffffff" />
        <circle cx={Number(cx)} cy={Number(cy)} r={3} fill={String(c)} stroke="none" />
      </g>
    ))}
  </g>
);
const Sleeper0: React.FC<Look & { readonly wired?: boolean }> = ({ wired = true, ...p }) => (
  <g>
    <ToonCore body="hoodie" color="#35b5a6" trousers="#5b6b8c" hair="swoop" hairColor="#1f1a1c" headShape="round" {...p} />
    {wired && <Electrodes x={p.x} y={p.y} scale={p.scale} />}
  </g>
);
export const Sleeper = layered("cast", Sleeper0);

const Researcher0: React.FC<Look> = (p) => <ToonCore body="shirt" labcoat color="#8fb8ff" trousers="#4a4e69" hair="short" hairColor="#5a4030" glasses headShape="wide" {...p} />;
export const Researcher = layered("cast", Researcher0);
// named scientists without a free photo: plain figures + name tags, no likeness
const Konkoly0: React.FC<Look> = (p) => <ToonCore body="dress" labcoat color="#ff8fa3" hair="lowpony" hairColor="#8a5a2b" headShape="oval" shoes="#7a3b52" {...p} />;
export const Konkoly = layered("cast", Konkoly0);
const Aserinsky0: React.FC<Look> = (p) => <ToonCore body="shirt" color="#ffb347" trousers="#4a4e69" hair="curly" hairColor="#2b1d18" headShape="oval" {...p} />;
export const Aserinsky = layered("cast", Aserinsky0);
const Kleitman0: React.FC<Look> = (p) => <ToonCore body="shirt" labcoat color="#6aa8ff" trousers="#6b4b35" hair="bald" hairColor="#9a9aa5" glasses headShape="round" {...p} />;
export const Kleitman = layered("cast", Kleitman0);

const VOLS: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape" | "beard" | "beardStyle" | "earrings">[] = [
  { body: "dress", color: "#ff7f6e", hair: "curlybob", hairColor: "#6b3a1f", headShape: "round", earrings: "#ffd23f" },
  { body: "hoodie", color: "#ffd23f", trousers: "#4a4e69", hair: "spiky", hairColor: "#c98b3c", headShape: "square" },
  { body: "shirt", color: "#7ed0a7", trousers: "#6b4b35", hair: "bald", hairColor: "#b9b9c2", headShape: "wide", glasses: true },
  { body: "dress", color: "#9d8cf2", hair: "bangs", hairColor: "#2b1d18", headShape: "oval" },
  { body: "shirt", color: "#6aa8ff", trousers: "#33415c", hair: "curly", hairColor: "#8a5a2b", headShape: "round", beard: true, beardStyle: "full" },
];
const Vol0: React.FC<Look & { readonly n: number }> = ({ n, ...p }) => <ToonCore {...VOLS[n % VOLS.length]} {...p} />;
export const Vol = layered("cast", Vol0);

/** Lays any standing Toon on its back. (x, floor) = under its hips; head −1 = left. */
export const Lying: React.FC<{ readonly x: number; readonly floor: number; readonly scale?: number; readonly head?: 1 | -1; readonly roll?: number; readonly children: (p: { x: number; y: number; scale: number; leftArm: number; rightArm: number }) => React.ReactNode }> = ({ x, floor, scale = CAST_S, head = -1, roll = 0, children }) => (
  <g transform={`translate(${x} ${floor - 46 * scale}) rotate(${(head === -1 ? -90 : 90) + roll}) translate(0 ${150 * scale})`}>{children({ x: 0, y: 0, scale, leftArm: 3, rightArm: 3 })}</g>
);
/** Head centre of a <Lying> figure (head left). */
export const lyingHead = (x: number, floor: number, scale = CAST_S) => ({ x: x - 168 * scale, y: floor - 46 * scale, r: 44 * scale });

const NameTag0: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly p?: number }> = ({ x, y, name, sub, p = 1 }) => {
  if (p <= 0.01) return null;
  const w = Math.max(160, Math.max(name.length * 20.5, (sub ?? "").length * 16) + 44);
  const h = sub ? 86 : 58;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={0} y={sub ? -5 : 11} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK} stroke="none">{name}</text>
      {sub && <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={25} fill={PAL.blue} stroke="none">{sub}</text>}
    </g>
  );
};
export const NameTag = layered("overlay", NameTag0);
export const CastG: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => <L kind="cast">{children}</L>;
