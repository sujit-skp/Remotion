// Story 18.2 (IQ levels) cast. All invented except the named researchers (real Commons photo first when a free one exists: Binet,
// Simon, Wechsler, Raven, von Neumann, Kahan, Ross, Dunning, Flynn; plain figure + name tag for Cowan, Newton, Kruger).
//   ETHAN — early thirties, tousled dark-brown hair, OLIVE-GREY T-shirt (this story's Flow stills). He stands in for every IQ level:
//           nobody else is ever pictured as "a low-IQ person" or "a genius".
//   NORA  — the calm one in the kitchen (Flow scene 3): curly black hair tied back, mustard shirt.
//   BRAIN — the pink brain mascot.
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

const Ethan0: React.FC<Look> = (p) => <ToonCore blinkOffset={40} body="hoodie" color="#8f9a68" trousers="#4d5b7c" hair="messy" hairColor="#3d281a" headShape="oval" shoes="#5b4636" {...p} />;
export const Ethan = layered("cast", Ethan0);
const Nora0: React.FC<Look> = (p) => <ToonCore blinkOffset={68} body="dress" color="#f2b632" hair="bun" hairColor="#1f1a1c" headShape="round" shoes="#7a3b52" earrings="#2ec4c6" {...p} />;
export const Nora = layered("cast", Nora0);
const Doctor0: React.FC<Look> = (p) => <ToonCore blinkOffset={25} body="shirt" labcoat color="#8fd0ff" trousers="#4a4e69" hair="short" hairColor="#8d8d97" glasses headShape="wide" {...p} />;
export const Doctor = layered("cast", Doctor0);
const Boss0: React.FC<Look> = (p) => <ToonCore blinkOffset={55} body="shirt" color="#ff8a5c" trousers="#33415c" hair="swoop" hairColor="#6b3a1f" headShape="square" {...p} />;
export const Boss = layered("cast", Boss0);
const Barista0: React.FC<Look> = (p) => <ToonCore blinkOffset={33} body="dress" color="#ffffff" apron="#2f8f6b" hair="curlybob" hairColor="#a8482c" headShape="round" {...p} />;
export const Barista = layered("cast", Barista0);
// named researchers without a free photo: plain figures + name tags, no likeness
const Cowan0: React.FC<Look> = (p) => <ToonCore blinkOffset={60} body="shirt" color="#7fb7e8" trousers="#5b4636" hair="curly" hairColor="#5a4030" headShape="oval" {...p} />;
export const Cowan = layered("cast", Cowan0);
const Newton0: React.FC<Look> = (p) => <ToonCore blinkOffset={45} body="dress" color="#c65b8f" hair="lowpony" hairColor="#6b3a1f" headShape="oval" {...p} />;
export const Newton = layered("cast", Newton0);
const Kruger0: React.FC<Look> = (p) => <ToonCore blinkOffset={20} body="shirt" color="#5fb89a" trousers="#4a4e69" hair="spiky" hairColor="#2b1d18" headShape="wide" {...p} />;
export const Kruger = layered("cast", Kruger0);

const VOLS: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape" | "beard" | "beardStyle" | "earrings">[] = [
  { body: "dress", color: "#ff7f6e", hair: "curlybob", hairColor: "#6b3a1f", headShape: "round", earrings: "#ffd23f" },
  { body: "hoodie", color: "#ffd23f", trousers: "#4a4e69", hair: "spiky", hairColor: "#c98b3c", headShape: "square" },
  { body: "shirt", color: "#7ed0a7", trousers: "#6b4b35", hair: "bald", hairColor: "#b9b9c2", headShape: "wide", glasses: true },
  { body: "dress", color: "#9d8cf2", hair: "bangs", hairColor: "#2b1d18", headShape: "oval" },
  { body: "shirt", color: "#6aa8ff", trousers: "#33415c", hair: "curly", hairColor: "#8a5a2b", headShape: "round", beard: true, beardStyle: "full" },
];
const Vol0: React.FC<Look & { readonly n: number }> = ({ n, ...p }) => <ToonCore blinkOffset={12 + n * 17} {...VOLS[n % VOLS.length]} {...p} />;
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
