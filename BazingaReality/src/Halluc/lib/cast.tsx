// Story 18.3 (Hallucination) cast. All invented except the named researchers (real Commons photo first when a free one exists: Shackleton,
// Worsley, Crean, Blanke, Bonnet, Sacks, Seth; plain figure + name tag, no likeness: Hadjikhani, Metzger, Hebb, Heron, Rees, Luhrmann).
//   ETHAN — early thirties, tousled dark-brown hair, DARK SLATE-GREY T-shirt (this story's Flow stills).
//   SHADE — the presence that is not there: a flat violet silhouette. BRAIN — the pink brain mascot.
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

const Ethan0: React.FC<Look> = (p) => <ToonCore blinkOffset={40} body="hoodie" color="#5f7189" trousers="#b08d62" hair="messy" hairColor="#3d281a" headShape="oval" shoes="#5b4636" {...p} />;
export const Ethan = layered("cast", Ethan0);
const mk = (base: Partial<ToonProps>) => {
  const C: React.FC<Look> = (p) => <ToonCore {...base} {...p} />;
  return layered("cast", C);
};
// named researchers without a free photo: plain figures + name tags, no likeness
export const Hadjikhani = mk({ blinkOffset: 45, body: "dress", labcoat: true, color: "#ff8fa8", hair: "bob", hairColor: "#4a2f22", headShape: "oval" });
export const Metzger = mk({ blinkOffset: 25, body: "shirt", color: "#c9b28a", trousers: "#5b4636", hair: "short", hairColor: "#6b4a2f", glasses: true, headShape: "oval" });
export const Hebb = mk({ blinkOffset: 60, body: "shirt", color: "#6fae8f", trousers: "#4a4e69", hair: "swoop", hairColor: "#8a7a6a", headShape: "wide" });
export const Heron = mk({ blinkOffset: 20, body: "shirt", labcoat: true, color: "#8fd0ff", trousers: "#33415c", hair: "curly", hairColor: "#2b1d18", headShape: "oval" });
export const Rees = mk({ blinkOffset: 33, body: "shirt", color: "#b5764a", trousers: "#4a4e69", hair: "bald", hairColor: "#b9b9c2", glasses: true, headShape: "round" });
export const Luhrmann = mk({ blinkOffset: 52, body: "dress", color: "#5a78d6", hair: "curlybob", hairColor: "#c9a26a", headShape: "round" });
export const Doctor = mk({ blinkOffset: 38, body: "dress", labcoat: true, color: "#7ed0a7", hair: "bun", hairColor: "#6b3a1f", headShape: "oval" });
// the people in the studies and stories
export const Patient = mk({ blinkOffset: 14, body: "dress", color: "#3f9d6b", hair: "bob", hairColor: "#c9552c", headShape: "oval" });
export const Lullin = mk({ blinkOffset: 70, body: "hoodie", color: "#8a5bb0", trousers: "#e8dcc0", shoes: "#3b2b22", hair: "bald", hairColor: "#dfe3ea", headShape: "oval" });
export const Widow = mk({ blinkOffset: 28, body: "dress", color: "#7a9bd1", hair: "bun", hairColor: "#d3d6de", headShape: "round", shoes: "#5b4636" });
export const Student = mk({ blinkOffset: 9, body: "shirt", color: "#ffffff", trousers: "#6a7fb5", hair: "swoop", hairColor: "#a8672e", headShape: "oval" });
const MEN: readonly Partial<ToonProps>[] = [
  { color: "#d98a4a", hairColor: "#4a3020", beard: true, beardStyle: "full", headShape: "oval" },
  { color: "#6f8fae", hairColor: "#7a5230", beard: true, beardStyle: "full", headShape: "oval" },
  { color: "#8a9a5b", hairColor: "#2b1d18", beard: true, beardStyle: "full", headShape: "round" },
];
const WOOL = ["#c9b28a", "#33415c", "#a3473a"];
/** wool hat pulled over the hair (1916, no peaked caps) */
const Trekker0: React.FC<Look & { readonly n: number }> = ({ n, ...p }) => (
  <g>
    <ToonCore blinkOffset={n * 23} body="hoodie" trousers="#5b4b3f" hair="short" {...MEN[n % 3]} {...p} />
    <g transform={`translate(${p.x} ${p.y}) scale(${p.scale ?? 1}) translate(0 -320)`} {...O} strokeWidth={2.2 / (p.scale ?? 1)}><path d="M -51 -22 Q -54 -66 0 -67 Q 54 -66 51 -22 Z" fill={WOOL[n % 3]} /><rect x={-55} y={-37} width={110} height={18} rx={8} fill={WOOL[n % 3]} /></g>
  </g>
);
export const Hunter = mk({ blinkOffset: 17, body: "hide", color: "#c98d52", trousers: "#8a5a35", shoes: "#6b4a2f", hair: "messy", hairColor: "#5b2f1a", beard: true, beardStyle: "full", headShape: "wide" });
export const Gent = mk({ blinkOffset: 41, body: "hoodie", color: "#4d92f0", trousers: "#fffaf0", hair: "curlybob", hairColor: "#f4f4f8", headShape: "oval" });
export const Lady = mk({ blinkOffset: 57, body: "dress", color: "#ff8fa8", hair: "bun", hairColor: "#f4f4f8", headShape: "oval" });
export const Trekker = layered("cast", Trekker0);

/** The presence: a flat, faceless silhouette with a Toon's proportions (feet at x, y). `line` = a dashed outline only. */
const Shade0: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly o?: number; readonly c?: string; readonly sitting?: boolean; readonly line?: boolean; readonly facing?: 1 | -1 }> = ({ x, y, scale = CAST_S, o = 1, c = "#4b3f86", sitting, line, facing = 1 }) => {
  const d = sitting ? "M -34 -262 Q 0 -278 34 -262 Q 52 -256 54 -236 L 48 -202 L 76 -202 Q 94 -200 94 -182 L 94 -74 L 58 -74 L 58 -166 L -40 -166 L -54 -236 Q -52 -256 -34 -262 Z" : "M -34 -262 Q 0 -278 34 -262 Q 52 -256 54 -236 L 66 -146 Q 62 -132 50 -142 L 38 -214 L 36 -150 L 38 -4 L 8 -4 L 0 -140 L -8 -4 L -38 -4 L -36 -150 L -38 -214 L -50 -142 Q -62 -132 -66 -146 L -54 -236 Q -52 -256 -34 -262 Z";
  const p = line ? { fill: "#ffffff", fillOpacity: 0.35, stroke: c, strokeWidth: 3, strokeDasharray: "11 9" } : { fill: c, stroke: "none" };
  return <g transform={`translate(${x} ${y + (sitting ? 70 * scale : 0)}) scale(${scale * facing} ${scale})`} opacity={o} strokeLinejoin="round"><path d={d} {...p} />{!line && <rect x={-11} y={-282} width={22} height={24} fill={c} />}<ellipse cx={0} cy={-314} rx={38} ry={46} {...p} /></g>;
};
export const Shade = layered("cast", Shade0);

/** Things worn on a Toon's face: draw in a group at the same x, y, scale, facing. */
export const Wear: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly facing?: 1 | -1; readonly sitting?: boolean; readonly kind: "balls" | "goggles" | "blindfold" | "cravat"; readonly cuffs?: number; readonly phones?: boolean; readonly only?: "left" | "right" | "none" }> = ({ x, y, scale = CAST_S, facing = 1, sitting, kind, phones, cuffs, only }) => {
  const es = facing * 4;
  return (
    <L kind="cast">
      <g transform={`translate(${x} ${y + (sitting ? 70 * scale : 0)}) scale(${scale}) translate(0 -320)`} {...O} strokeWidth={2.2 / scale}>
        {phones && <><path d="M -42 4 Q -50 -52 0 -54 Q 50 -52 42 4" fill="none" strokeWidth={9} /><path d="M -42 4 Q -50 -52 0 -54 Q 50 -52 42 4" fill="none" stroke="#5a6488" strokeWidth={5.5} />{[-1, 1].map((s) => <rect key={s} x={s * 44 - 8} y={-10} width={16} height={32} rx={7} fill="#ff7f6e" />)}</>}
        {kind === "balls" && (only === "none" ? [] : only === "left" ? [-14] : only === "right" ? [14] : [-14, 14]).map((d) => <g key={d}><rect x={d + es - 4} y={-19} width={8} height={38} rx={1.5} fill="#ffe9a8" /><circle cx={d + es} cy={0} r={12.5} fill="#ffffff" /><path d={`M ${d + es - 7} -4 Q ${d + es - 4} -9 ${d + es + 2} -9`} fill="none" stroke="#c9d3e6" strokeWidth={2} /></g>)}
        {kind === "goggles" && <><path d="M -40 -2 L 40 -2" strokeWidth={9} /><path d="M -40 -2 L 40 -2" stroke="#8a93ab" strokeWidth={6} /><rect x={es - 31} y={-15} width={62} height={28} rx={13} fill="#f3fbff" /><path d={`M ${es - 20} -6 L ${es - 4} -6`} stroke="#bcd9ea" strokeWidth={3.5} /></>}
        {kind === "cravat" && <><path d="M -17 50 L 17 50 L 15 64 L -15 64 Z" fill="#ffffff" /><path d="M -11 64 Q -20 84 -13 100 L 13 100 Q 20 84 11 64 Z" fill="#ffffff" /><path d="M -4 68 L -5 98 M 5 68 L 6 98" stroke="#c9d3e6" strokeWidth={1.6} /></>}
        {cuffs !== undefined && [-1, 1].map((s) => { const a = (cuffs * Math.PI) / 180, at = (r: number) => `${s * (34 + Math.sin(a) * r)} ${68 + Math.cos(a) * r}`; return <g key={s} strokeLinecap="butt"><path d={`M ${at(44)} L ${at(128)}`} strokeWidth={33} /><path d={`M ${at(45.5)} L ${at(126.5)}`} stroke="#d9a868" strokeWidth={30.4} /></g>; })}
        {kind === "blindfold" && <path d="M -40 -13 Q 0 -19 40 -13 L 40 9 Q 0 5 -40 9 Z" fill="#33415c" />}
      </g>
    </L>
  );
};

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
