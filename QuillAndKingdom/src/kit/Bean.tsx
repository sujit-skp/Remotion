// "Bean" figures (10 Taiping, user 2026-12-09: "lets try new characters" from reference stills): a big round white head
// with dot eyes sits straight on a rounded bean-shaped body that IS the costume; thin stick arms with round white
// hands, thin stick legs with small black shoes, thick dark outlines, soft cel shading. Who someone is shows through
// headwear + hair + costume + one colour. Feet at (x, y); height to the top of the head ≈ 400 × scale (hats add more).
import React from "react";
import { P } from "../branding/art";

const INK = "#1d1712";
const SW = 6; // outline width (at scale 1)
const HEAD = { cy: -318, rx: 82, ry: 78 };
const SH = { x: 54, y: -205 }; // arm roots
const ARM = 96;

export type BeanHat =
  | "none"
  | "skullcap" // scholar's black melon cap with a red knot
  | "official" // Qing winter official hat: black upturned brim, red fringe, finial (+ peacock feather)
  | "crown" // Taiping Heavenly King: gold crown
  | "kingwrap" // Taiping king: yellow head-wrap with a coloured front plate
  | "redwrap" // Taiping soldier: red head-cloth tied at the back
  | "rattan" // Qing soldier: conical rattan hat with a red tassel
  | "hakka" // Hakka woman's flat straw hat with a cloth fringe
  | "forage" // British peaked cap (Gordon)
  | "greenwrap" // Ever-Victorious Army green turban
  | "fur" // Mongol fur hat (Sengge Rinchen)
  | "helmet"; // Taiping general: iron helmet with a red plume

export type BeanHair = "queue" | "long" | "bun" | "western" | "curly" | "none";
export type BeanOutfit =
  | "gown" // scholar's long gown, side-buttoned
  | "dragon" // Heavenly King's yellow dragon robe
  | "king" // Taiping king's robe in his colour, badge with his title character
  | "official" // Qing official's surcoat, mandarin square + court beads
  | "peasant" // short jacket + trousers
  | "jacketW" // woman's side-buttoned jacket + trousers
  | "tpsoldier" // Taiping soldier: yellow tunic, red trim
  | "qsoldier" // Qing Green Standard: tunic with 兵 roundel
  | "xiang" // Xiang Army: tunic with 勇 roundel
  | "eva" // Ever-Victorious Army: western jacket, crossbelt
  | "frock" // western frock coat
  | "patrol" // British patrol jacket with frogging (Gordon)
  | "armour" // Taiping general's scale armour
  | "deel"; // Mongol robe with fur trim
export type BeanMood = "calm" | "smug" | "angry" | "happy" | "surprised" | "worried" | "stern" | "sly";
export type BeanProp = "spear" | "musket" | "cane" | "tracts" | "sword" | "seal" | "brush" | "scroll" | "book" | "flag" | "keg" | "hammer" | "lantern" | "shovel" | "pole" | "torch" | "none";

export interface BeanProps {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  hat?: BeanHat;
  hatColor?: string; // plate (kingwrap), plume, cap colour
  hair?: BeanHair;
  hairColor?: string;
  outfit?: BeanOutfit;
  coat?: string; // main costume colour
  trim?: string; // second colour
  badge?: string; // a character on the chest roundel (king/qsoldier/xiang)
  beard?: "none" | "goatee" | "full" | "moustache" | "droopy" | "long";
  beardColor?: string;
  mood?: BeanMood;
  leftArm?: number; // degrees: 0 = hanging, 90 = straight out, 160 = up
  rightArm?: number;
  holdL?: BeanProp;
  holdR?: BeanProp;
  ghost?: string; // vision figure: a glowing silhouette in this colour, no face
  look?: number; // eye shift −1…1
  /** walk-cycle phase in radians (legs swing, body bobs); undefined = standing */
  walk?: number;
  /** body pose: stand (default), kneel (on both knees), sit (on a stool/bench; seat height ≈ 100 × scale) */
  pose?: "stand" | "kneel" | "sit";
  /** lean of the upper body in degrees (+ = forward, toward `facing`): bowing, digging, pushing */
  lean?: number;
  /** head tilt in degrees (nod / look down) */
  nod?: number;
}

export const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k)));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => f(c).toString(16).padStart(2, "0")).join("")}`;
};

const LONG: BeanOutfit[] = ["gown", "dragon", "king", "official", "deel"];
const bodyPath = (bottom: number, flare: number) => {
  const w = 62 + flare;
  return `M -44 -262 C -62 -262 -64 -238 -63 -212 L ${-w} ${bottom - 34} C ${-w - 2} ${bottom - 6} -42 ${bottom} 0 ${bottom} C 42 ${bottom} ${w + 2} ${bottom - 6} ${w} ${bottom - 34} L 63 -212 C 64 -238 62 -262 44 -262 Z`;
};

const handAt = (side: -1 | 1, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: side * (SH.x + Math.sin(a) * ARM), y: SH.y + Math.cos(a) * ARM };
};

// ---------- props (drawn at the hand, in figure units) ----------
const Prop: React.FC<{ kind: BeanProp; x: number; y: number; side: -1 | 1 }> = ({ kind, x, y, side }) => {
  const s = { stroke: INK, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (kind) {
    case "spear":
      return (
        <g {...s}>
          <line x1={x} y1={y + 110} x2={x} y2={y - 300} stroke="#7a4a22" strokeWidth={9} />
          <path d={`M ${x - 14} ${y - 296} L ${x} ${y - 360} L ${x + 14} ${y - 296} Z`} fill="#cfd6dc" />
          <path d={`M ${x - 12} ${y - 292} Q ${x} ${y - 270} ${x + 12} ${y - 292}`} fill={P.crimson} />
        </g>
      );
    case "flag":
      return (
        <g {...s}>
          <line x1={x} y1={y + 110} x2={x} y2={y - 320} stroke="#7a4a22" strokeWidth={8} />
          <path d={`M ${x} ${y - 316} L ${x + side * 120} ${y - 300} L ${x + side * 110} ${y - 220} L ${x} ${y - 230} Z`} fill={P.gold} />
          <path d={`M ${x} ${y - 316} L ${x + side * 120} ${y - 300} L ${x + side * 110} ${y - 220} L ${x} ${y - 230} Z`} fill="none" />
        </g>
      );
    case "musket":
      return (
        <g {...s} transform={`rotate(${side * -12} ${x} ${y})`}>
          <path d={`M ${x - 9} ${y + 40} L ${x - 5} ${y - 250} L ${x + 5} ${y - 250} L ${x + 9} ${y + 40} Q ${x + 14} ${y + 90} ${x} ${y + 100} Q ${x - 14} ${y + 90} ${x - 9} ${y + 40} Z`} fill="#8a5a2b" />
          <line x1={x} y1={y - 248} x2={x} y2={y - 120} stroke="#6d757d" strokeWidth={5} />
        </g>
      );
    case "cane":
      return <line x1={x} y1={y - 10} x2={x + side * 16} y2={y + 112} stroke="#b07a3a" strokeWidth={6} strokeLinecap="round" />;
    case "sword":
      return (
        <g {...s}>
          <path d={`M ${x - 5} ${y - 14} L ${x - 4} ${y - 200} L ${x} ${y - 214} L ${x + 4} ${y - 200} L ${x + 5} ${y - 14} Z`} fill="#dfe5ea" />
          <rect x={x - 18} y={y - 18} width={36} height={9} rx={4} fill={P.gold} />
          <rect x={x - 5} y={y - 10} width={10} height={26} rx={3} fill="#5a3a1c" />
        </g>
      );
    case "tracts":
      return (
        <g {...s}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={x - 22 + i * 4} y={y - 34 - i * 5} width={40} height={54} rx={3} fill={i === 2 ? "#f3e2b4" : "#e8d29a"} />
          ))}
          <line x1={x - 6} y1={y - 38} x2={x + 16} y2={y - 38} stroke={P.crimson} strokeWidth={4} />
        </g>
      );
    case "book":
      return (
        <g {...s}>
          <rect x={x - 26} y={y - 34} width={52} height={62} rx={4} fill="#3a4f8c" />
          <rect x={x - 18} y={y - 26} width={16} height={36} fill="#f3e2b4" strokeWidth={3} />
        </g>
      );
    case "scroll":
      return (
        <g {...s}>
          <rect x={x - 12} y={y - 60} width={24} height={110} fill="#f3e2b4" />
          <rect x={x - 18} y={y - 66} width={36} height={10} rx={5} fill="#7a4a22" />
          <rect x={x - 18} y={y + 46} width={36} height={10} rx={5} fill="#7a4a22" />
        </g>
      );
    case "seal":
      return (
        <g {...s}>
          <rect x={x - 22} y={y - 22} width={44} height={36} rx={4} fill="#7cc49a" />
          <path d={`M ${x - 12} ${y - 22} Q ${x} ${y - 52} ${x + 12} ${y - 22}`} fill="#7cc49a" />
        </g>
      );
    case "keg": // a powder keg carried in the hand / on the shoulder
      return (
        <g {...s}>
          <path d={`M ${x - 34} ${y - 70} Q ${x - 42} ${y - 30} ${x - 34} ${y + 10} L ${x + 34} ${y + 10} Q ${x + 42} ${y - 30} ${x + 34} ${y - 70} Z`} fill="#9a6232" />
          <path d={`M ${x - 38} ${y - 52} L ${x + 38} ${y - 52} M ${x - 38} ${y - 8} L ${x + 38} ${y - 8}`} fill="none" stroke="#3a3a3a" strokeWidth={6} />
          <text x={x} y={y - 22} textAnchor="middle" fontSize={22} fontWeight={900} fill="#2a1d12" stroke="none" fontFamily="'Microsoft YaHei','SimHei',sans-serif">火藥</text>
        </g>
      );
    case "hammer":
      return (
        <g {...s}>
          <line x1={x} y1={y + 6} x2={x + side * 4} y2={y - 96} stroke="#7a4a22" strokeWidth={8} />
          <rect x={x + side * 4 - 26} y={y - 120} width={52} height={28} rx={5} fill="#6d757d" />
        </g>
      );
    case "lantern":
      return (
        <g {...s}>
          <circle cx={x} cy={y + 64} r={56} fill="#ffd36b" opacity={0.25} stroke="none" />
          <line x1={x} y1={y} x2={x} y2={y + 26} strokeWidth={3} />
          <rect x={x - 18} y={y + 26} width={36} height={52} rx={6} fill="#ffcf5a" />
          <rect x={x - 22} y={y + 22} width={44} height={8} rx={3} fill="#3a2a1c" />
          <rect x={x - 22} y={y + 76} width={44} height={8} rx={3} fill="#3a2a1c" />
        </g>
      );
    case "shovel":
      return (
        <g {...s}>
          <line x1={x} y1={y - 60} x2={x + side * 10} y2={y + 120} stroke="#7a4a22" strokeWidth={8} />
          <path d={`M ${x + side * 10 - 22} ${y + 118} L ${x + side * 10 + 22} ${y + 118} L ${x + side * 10 + 16} ${y + 168} Q ${x + side * 10} ${y + 182} ${x + side * 10 - 16} ${y + 168} Z`} fill="#8e99a5" />
        </g>
      );
    case "pole": // a carrying pole over the shoulder with two baskets (drawn level with the hand)
      return (
        <g {...s}>
          <line x1={x - 150} y1={y - 6} x2={x + 150} y2={y - 6} stroke="#8a5a2b" strokeWidth={8} />
          {[-1, 1].map((k) => (
            <g key={k}>
              <line x1={x + k * 140} y1={y - 6} x2={x + k * 140} y2={y + 70} strokeWidth={3} />
              <path d={`M ${x + k * 140 - 40} ${y + 70} L ${x + k * 140 + 40} ${y + 70} L ${x + k * 140 + 30} ${y + 130} L ${x + k * 140 - 30} ${y + 130} Z`} fill="#d9a85a" />
            </g>
          ))}
        </g>
      );
    case "torch":
      return (
        <g {...s}>
          <line x1={x} y1={y + 30} x2={x} y2={y - 80} stroke="#7a4a22" strokeWidth={8} />
          <path d={`M ${x - 16} ${y - 80} Q ${x - 22} ${y - 120} ${x} ${y - 150} Q ${x + 22} ${y - 120} ${x + 16} ${y - 80} Z`} fill="#ff9a2e" />
          <path d={`M ${x - 7} ${y - 84} Q ${x - 9} ${y - 104} ${x} ${y - 122} Q ${x + 9} ${y - 104} ${x + 7} ${y - 84} Z`} fill="#ffe27a" strokeWidth={2} />
        </g>
      );
    case "brush":
      return (
        <g {...s}>
          <line x1={x} y1={y + 10} x2={x + side * 10} y2={y - 90} stroke="#7a4a22" strokeWidth={7} />
          <path d={`M ${x - 6} ${y + 8} Q ${x} ${y + 40} ${x + 6} ${y + 8} Z`} fill={INK} />
        </g>
      );
    default:
      return null;
  }
};

// ---------- hair (back layer + front layer) ----------
const HairBack: React.FC<{ hair: BeanHair; c: string }> = ({ hair, c }) => {
  const s = { stroke: INK, strokeWidth: SW - 1, strokeLinejoin: "round" as const };
  if (hair === "long")
    return <path {...s} fill={c} d={`M -80 -330 Q -98 -250 -78 -205 L 78 -205 Q 98 -250 80 -330 Z`} />;
  if (hair === "queue")
    return (
      <g {...s}>
        <path d="M 52 -270 Q 92 -230 84 -170 Q 80 -130 90 -100" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
        <path d="M 52 -270 Q 92 -230 84 -170 Q 80 -130 90 -100" fill="none" stroke={c} strokeWidth={11} strokeLinecap="round" />
        <path d="M 84 -104 L 80 -78 L 98 -78 L 96 -104 Z" fill={P.crimson} />
      </g>
    );
  if (hair === "bun") return <path {...s} fill={c} d={`M -82 -320 Q -92 -262 -70 -232 L 70 -232 Q 92 -262 82 -320 Z`} />;
  return null;
};

const HairFront: React.FC<{ hair: BeanHair; c: string; hat: BeanHat }> = ({ hair, c, hat }) => {
  const s = { stroke: INK, strokeWidth: SW - 1, strokeLinejoin: "round" as const };
  const top = HEAD.cy - HEAD.ry;
  if (hair === "queue")
    // shaved forehead: hair only on the back of the crown, peeking over the top
    return hat === "none" ? <path {...s} fill={c} d={`M -62 ${top + 30} Q 0 ${top - 18} 62 ${top + 30} Q 0 ${top + 10} -62 ${top + 30} Z`} /> : null;
  if (hair === "long")
    return <path {...s} fill={c} d={`M -82 -300 Q -86 ${top - 6} 0 ${top - 8} Q 86 ${top - 6} 82 -300 Q 70 -352 30 -362 Q 0 -340 -40 -360 Q -72 -350 -82 -300 Z`} />;
  if (hair === "bun")
    return (
      <g {...s}>
        <circle cx={0} cy={top - 18} r={30} fill={c} />
        <path fill={c} d={`M -82 -306 Q -84 ${top - 4} 0 ${top - 6} Q 84 ${top - 4} 82 -306 Q 60 -360 0 -364 Q -60 -360 -82 -306 Z`} />
        <line x1={-36} y1={top - 20} x2={40} y2={top - 30} stroke={P.gold} strokeWidth={5} />
      </g>
    );
  if (hair === "western")
    return <path {...s} fill={c} d={`M -80 -318 Q -80 ${top - 8} 0 ${top - 10} Q 82 ${top - 6} 80 -318 Q 70 -356 20 -366 Q -10 -350 -60 -350 Q -76 -340 -80 -318 Z`} />;
  if (hair === "curly")
    return (
      <g {...s} fill={c}>
        {[-64, -38, -12, 14, 40, 64].map((cx, i) => (
          <circle key={cx} cx={cx} cy={top + 18 - (i === 0 || i === 5 ? -14 : 0)} r={22} />
        ))}
      </g>
    );
  return null;
};

// ---------- hats ----------
const Hat: React.FC<{ hat: BeanHat; c?: string }> = ({ hat, c }) => {
  const s = { stroke: INK, strokeWidth: SW - 1, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const top = HEAD.cy - HEAD.ry; // -396
  switch (hat) {
    case "skullcap":
      return (
        <g {...s}>
          <path d={`M -70 ${top + 40} Q -70 ${top - 22} 0 ${top - 24} Q 70 ${top - 22} 70 ${top + 40} Z`} fill="#26211d" />
          <line x1={0} y1={top - 22} x2={0} y2={top + 38} stroke="#4a4038" strokeWidth={3} />
          <circle cx={0} cy={top - 28} r={9} fill={P.crimson} />
        </g>
      );
    case "official":
      return (
        <g {...s}>
          <path d={`M 40 ${top + 4} Q 120 ${top - 10} 150 ${top + 40} Q 110 ${top + 10} 46 ${top + 26} Z`} fill="#2f8f7a" />
          <circle cx={132} cy={top + 22} r={10} fill="#2a4fb0" stroke={INK} strokeWidth={3} />
          <path d={`M -60 ${top + 14} Q 0 ${top - 64} 60 ${top + 14} Z`} fill={P.crimson} />
          {[-44, -26, -8, 10, 28, 46].map((xx) => (
            <line key={xx} x1={xx * 0.5} y1={top - 30} x2={xx} y2={top + 10} stroke={P.crimsonDeep} strokeWidth={3} />
          ))}
          <path d={`M -92 ${top + 40} Q -96 ${top + 4} -64 ${top + 6} L 64 ${top + 6} Q 96 ${top + 4} 92 ${top + 40} Q 0 ${top + 22} -92 ${top + 40} Z`} fill="#23201d" />
          <circle cx={0} cy={top - 42} r={13} fill={c ?? P.crimson} />
          <rect x={-6} y={top - 32} width={12} height={10} fill={P.gold} />
        </g>
      );
    case "crown":
      return (
        <g {...s}>
          <path d={`M -74 ${top + 34} L -78 ${top - 30} L -44 ${top - 4} L -20 ${top - 50} L 0 ${top - 12} L 20 ${top - 50} L 44 ${top - 4} L 78 ${top - 30} L 74 ${top + 34} Q 0 ${top + 20} -74 ${top + 34} Z`} fill={P.gold} />
          <path d={`M -74 ${top + 34} Q 0 ${top + 20} 74 ${top + 34} L 74 ${top + 14} Q 0 ${top} -74 ${top + 14} Z`} fill={P.goldDeep} />
          <circle cx={0} cy={top + 14} r={10} fill={P.crimson} />
          {[-20, 20].map((xx) => <circle key={xx} cx={xx} cy={top - 54} r={7} fill="#ff6b5e" />)}
          <path d={`M -78 ${top + 26} Q -100 ${top + 70} -92 ${top + 118}`} fill="none" stroke={P.crimson} strokeWidth={7} />
          <path d={`M 78 ${top + 26} Q 100 ${top + 70} 92 ${top + 118}`} fill="none" stroke={P.crimson} strokeWidth={7} />
        </g>
      );
    case "kingwrap":
      return (
        <g {...s}>
          <path d={`M -82 ${top + 46} Q -90 ${top - 30} 0 ${top - 34} Q 90 ${top - 30} 82 ${top + 46} Q 0 ${top + 24} -82 ${top + 46} Z`} fill={P.gold} />
          <path d={`M -70 ${top + 6} Q 0 ${top - 14} 70 ${top + 6}`} fill="none" stroke={P.goldDeep} strokeWidth={4} />
          <path d={`M -22 ${top + 34} L -18 ${top - 14} L 18 ${top - 14} L 22 ${top + 34} Q 0 ${top + 28} -22 ${top + 34} Z`} fill={c ?? P.crimson} />
          <circle cx={0} cy={top + 10} r={7} fill={P.goldLight} stroke={INK} strokeWidth={3} />
        </g>
      );
    case "redwrap":
      return (
        <g {...s}>
          <path d={`M -82 ${top + 44} Q -86 ${top - 18} 0 ${top - 22} Q 86 ${top - 18} 82 ${top + 44} Q 0 ${top + 26} -82 ${top + 44} Z`} fill={c ?? P.crimson} />
          <path d={`M 78 ${top + 30} L 118 ${top + 64} L 104 ${top + 74} Z M 78 ${top + 30} L 110 ${top + 22} L 112 ${top + 40} Z`} fill={shade(c ?? P.crimson, -0.2)} />
        </g>
      );
    case "greenwrap":
      return (
        <g {...s}>
          <path d={`M -84 ${top + 46} Q -92 ${top - 34} 0 ${top - 36} Q 92 ${top - 34} 84 ${top + 46} Q 0 ${top + 26} -84 ${top + 46} Z`} fill="#3f7a46" />
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M -78 ${top + 30 - k * 22 - 8} Q 0 ${top + 12 - k * 22 - 8} 78 ${top + 30 - k * 22 - 8}`} fill="none" stroke="#2c5a32" strokeWidth={3.5} />
          ))}
        </g>
      );
    case "rattan":
      return (
        <g {...s}>
          <path d={`M -116 ${top + 40} L 0 ${top - 44} L 116 ${top + 40} Q 0 ${top + 22} -116 ${top + 40} Z`} fill="#e3b866" />
          {[-60, -30, 0, 30, 60].map((xx) => (
            <line key={xx} x1={0} y1={top - 40} x2={xx * 1.6} y2={top + 32} stroke="#b88a3a" strokeWidth={3} />
          ))}
          <path d={`M -24 ${top - 26} Q 0 ${top - 6} 24 ${top - 26} L 0 ${top - 46} Z`} fill={P.crimson} />
          <circle cx={0} cy={top - 48} r={8} fill={P.crimson} />
        </g>
      );
    case "hakka":
      return (
        <g {...s}>
          {[-96, -72, -48, -24, 0, 24, 48, 72, 96].map((xx) => (
            <rect key={xx} x={xx - 11} y={top - 4} width={22} height={34} fill="#2f3a6b" strokeWidth={3} />
          ))}
          <ellipse cx={0} cy={top - 4} rx={118} ry={22} fill="#ecd08c" />
          <ellipse cx={0} cy={top - 8} rx={36} ry={9} fill="#b8924a" strokeWidth={3} />
        </g>
      );
    case "forage":
      return (
        <g {...s}>
          <path d={`M -72 ${top + 32} L -76 ${top - 22} Q 0 ${top - 40} 76 ${top - 22} L 72 ${top + 32} Q 0 ${top + 22} -72 ${top + 32} Z`} fill={c ?? "#1f2a4a"} />
          <rect x={-74} y={top + 4} width={148} height={16} fill={P.crimson} strokeWidth={4} />
          <path d={`M -60 ${top + 32} Q 0 ${top + 62} 70 ${top + 30} Q 0 ${top + 36} -60 ${top + 32} Z`} fill="#141414" />
        </g>
      );
    case "fur":
      return (
        <g {...s}>
          <path d={`M -54 ${top + 10} Q -50 ${top - 70} 0 ${top - 76} Q 50 ${top - 70} 54 ${top + 10} Z`} fill={c ?? "#c43a2e"} />
          <path d={`M -92 ${top + 44} Q -100 ${top} -60 ${top + 2} Q 0 ${top - 12} 60 ${top + 2} Q 100 ${top} 92 ${top + 44} Q 0 ${top + 26} -92 ${top + 44} Z`} fill="#6b4a2f" />
          <circle cx={0} cy={top - 78} r={9} fill={P.gold} />
        </g>
      );
    case "helmet":
      return (
        <g {...s}>
          <path d={`M -14 ${top - 50} Q -40 ${top - 110} 10 ${top - 120} Q 2 ${top - 80} 14 ${top - 50} Z`} fill={c ?? P.crimson} />
          <path d={`M -80 ${top + 40} Q -84 ${top - 44} 0 ${top - 50} Q 84 ${top - 44} 80 ${top + 40} Q 0 ${top + 18} -80 ${top + 40} Z`} fill="#8e99a5" />
          <path d={`M -78 ${top + 28} Q 0 ${top + 6} 78 ${top + 28}`} fill="none" stroke="#5f6a76" strokeWidth={6} />
          <rect x={-8} y={top - 58} width={16} height={14} rx={3} fill={P.gold} />
        </g>
      );
    default:
      return null;
  }
};

// ---------- face ----------
const Face: React.FC<{ mood: BeanMood; look: number; beard: BeanProps["beard"]; bc: string }> = ({ mood, look, beard, bc }) => {
  const ex = 27, ey = HEAD.cy - 6, lx = look * 7;
  const s = { stroke: INK, strokeWidth: 6, strokeLinecap: "round" as const, fill: "none" };
  const eyes =
    mood === "surprised" ? (
      [-ex, ex].map((x) => (
        <g key={x}>
          <circle cx={x} cy={ey} r={14} fill="#fff" stroke={INK} strokeWidth={4.5} />
          <circle cx={x + lx} cy={ey} r={6} fill={INK} />
        </g>
      ))
    ) : mood === "happy" ? (
      [-ex, ex].map((x) => <path key={x} {...s} d={`M ${x - 10} ${ey + 3} Q ${x} ${ey - 10} ${x + 10} ${ey + 3}`} />)
    ) : (
      [-ex, ex].map((x) => (
        <g key={x}>
          <ellipse cx={x + lx} cy={ey} rx={7.5} ry={9} fill={INK} />
          {(mood === "smug" || mood === "sly") && <path d={`M ${x - 13} ${ey - 2} L ${x + 13} ${ey - 2} L ${x + 13} ${ey - 14} L ${x - 13} ${ey - 14} Z`} fill="#fbfaf6" />}
          {(mood === "smug" || mood === "sly") && <line x1={x - 12} y1={ey - 2} x2={x + 12} y2={ey - 2} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />}
        </g>
      ))
    );
  const brows =
    mood === "angry" || mood === "stern"
      ? [`M ${-ex - 16} ${ey - 26} L ${-ex + 12} ${ey - (mood === "angry" ? 14 : 20)}`, `M ${ex + 16} ${ey - 26} L ${ex - 12} ${ey - (mood === "angry" ? 14 : 20)}`]
      : mood === "worried"
        ? [`M ${-ex - 14} ${ey - 18} L ${-ex + 12} ${ey - 28}`, `M ${ex + 14} ${ey - 18} L ${ex - 12} ${ey - 28}`]
        : mood === "sly"
          ? [`M ${-ex - 14} ${ey - 22} L ${-ex + 12} ${ey - 22}`, `M ${ex - 12} ${ey - 30} Q ${ex} ${ey - 38} ${ex + 14} ${ey - 30}`]
          : mood === "surprised"
            ? [`M ${-ex - 12} ${ey - 30} Q ${-ex} ${ey - 40} ${-ex + 12} ${ey - 30}`, `M ${ex - 12} ${ey - 30} Q ${ex} ${ey - 40} ${ex + 12} ${ey - 30}`]
            : [];
  const my = HEAD.cy + 36;
  const mouth =
    mood === "happy" ? (
      <path d={`M -20 ${my - 6} Q 0 ${my + 22} 20 ${my - 6} Z`} fill="#7a2a22" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    ) : mood === "surprised" ? (
      <ellipse cx={0} cy={my + 2} rx={8} ry={11} fill="#7a2a22" stroke={INK} strokeWidth={4.5} />
    ) : mood === "smug" || mood === "sly" ? (
      <path {...s} strokeWidth={5} d={`M -6 ${my} Q 10 ${my + 4} 20 ${my - 8}`} />
    ) : mood === "angry" ? (
      <path {...s} strokeWidth={5} d={`M -14 ${my + 4} Q 0 ${my - 6} 14 ${my + 4}`} />
    ) : mood === "worried" ? (
      <path {...s} strokeWidth={5} d={`M -12 ${my + 2} Q -4 ${my - 4} 4 ${my + 2} Q 10 ${my + 6} 14 ${my}`} />
    ) : (
      <line x1={-10} y1={my} x2={10} y2={my} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    );
  const bs = { stroke: INK, strokeWidth: 4.5, strokeLinejoin: "round" as const };
  return (
    <g>
      {eyes}
      {brows.map((d) => (
        <path key={d} d={d} stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
      ))}
      {beard === "full" && <path {...bs} fill={bc} d={`M -64 ${HEAD.cy + 4} Q -66 ${HEAD.cy + 100} 0 ${HEAD.cy + 112} Q 66 ${HEAD.cy + 100} 64 ${HEAD.cy + 4} Q 50 ${HEAD.cy + 46} 0 ${HEAD.cy + 48} Q -50 ${HEAD.cy + 46} -64 ${HEAD.cy + 4} Z`} />}
      {beard === "long" && (
        <g>
          <path {...bs} fill={bc} d={`M -16 ${HEAD.cy + 50} Q -20 ${HEAD.cy + 120} 0 ${HEAD.cy + 150} Q 20 ${HEAD.cy + 120} 16 ${HEAD.cy + 50} Q 0 ${HEAD.cy + 58} -16 ${HEAD.cy + 50} Z`} />
          <path {...bs} fill={bc} d={`M -4 ${HEAD.cy + 26} Q -30 ${HEAD.cy + 24} -40 ${HEAD.cy + 64} Q -26 ${HEAD.cy + 40} -2 ${HEAD.cy + 34} Z M 4 ${HEAD.cy + 26} Q 30 ${HEAD.cy + 24} 40 ${HEAD.cy + 64} Q 26 ${HEAD.cy + 40} 2 ${HEAD.cy + 34} Z`} />
        </g>
      )}
      {beard === "goatee" && <path {...bs} fill={bc} d={`M -14 ${HEAD.cy + 52} Q -14 ${HEAD.cy + 92} 0 ${HEAD.cy + 100} Q 14 ${HEAD.cy + 92} 14 ${HEAD.cy + 52} Q 0 ${HEAD.cy + 58} -14 ${HEAD.cy + 52} Z`} />}
      {beard === "full" || beard === "long" ? null : mouth}
      {(beard === "moustache" || beard === "goatee") && <path {...bs} fill={bc} d={`M -2 ${HEAD.cy + 24} Q -30 ${HEAD.cy + 18} -40 ${HEAD.cy + 40} Q -20 ${HEAD.cy + 30} -2 ${HEAD.cy + 32} Z M 2 ${HEAD.cy + 24} Q 30 ${HEAD.cy + 18} 40 ${HEAD.cy + 40} Q 20 ${HEAD.cy + 30} 2 ${HEAD.cy + 32} Z`} />}
      {beard === "droopy" && <path {...bs} fill={bc} d={`M -2 ${HEAD.cy + 24} Q -26 ${HEAD.cy + 22} -30 ${HEAD.cy + 66} L -22 ${HEAD.cy + 66} Q -18 ${HEAD.cy + 36} -2 ${HEAD.cy + 32} Z M 2 ${HEAD.cy + 24} Q 26 ${HEAD.cy + 22} 30 ${HEAD.cy + 66} L 22 ${HEAD.cy + 66} Q 18 ${HEAD.cy + 36} 2 ${HEAD.cy + 32} Z`} />}
    </g>
  );
};

// ---------- costume details (inside the body clip) ----------
const Roundel: React.FC<{ ch: string; y: number; r?: number; fill?: string; color?: string }> = ({ ch, y, r = 30, fill = "#fbfaf6", color = INK }) => (
  <g>
    <circle cx={0} cy={y} r={r} fill={fill} stroke={INK} strokeWidth={4.5} />
    <text x={0} y={y + r * 0.36} textAnchor="middle" fontSize={r * 1.12} fontWeight={900} fill={color} fontFamily="'Microsoft YaHei','SimHei','Noto Sans SC',sans-serif">
      {ch}
    </text>
  </g>
);

const Details: React.FC<{ o: BeanOutfit; coat: string; trim: string; badge?: string; bottom: number }> = ({ o, coat, trim, badge, bottom }) => {
  const s = { stroke: INK, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const dark = shade(coat, -0.3);
  const knots = (pts: [number, number][]) => pts.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill={trim} stroke={INK} strokeWidth={3} />);
  switch (o) {
    case "gown":
    case "jacketW":
      return (
        <g {...s}>
          <path d={`M -4 -244 Q 30 -236 40 -206 L 40 ${o === "gown" ? bottom : -100}`} fill="none" />
          {knots([[16, -240], [36, -214], [40, -180], [40, -150]])}
          {o === "jacketW" && <path d={`M -80 -112 Q 0 -100 80 -112`} fill="none" stroke={trim} strokeWidth={10} />}
          {o === "gown" && <path d={`M -90 ${bottom - 22} Q 0 ${bottom - 10} 90 ${bottom - 22}`} fill="none" stroke={dark} strokeWidth={8} />}
        </g>
      );
    case "dragon":
      return (
        <g {...s}>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -100 ${bottom - 10 - k * 14} Q -66 ${bottom - 26 - k * 14} -33 ${bottom - 10 - k * 14} Q 0 ${bottom - 26 - k * 14} 33 ${bottom - 10 - k * 14} Q 66 ${bottom - 26 - k * 14} 100 ${bottom - 10 - k * 14}`} fill="none" stroke={[P.crimson, P.royal, "#2f8f5a"][k]} strokeWidth={7} />
          ))}
          <circle cx={0} cy={-176} r={38} fill={P.crimson} />
          <path d="M -22 -170 Q -12 -200 4 -184 Q 18 -170 24 -194" fill="none" stroke={P.goldLight} strokeWidth={6} />
          <circle cx={-20} cy={-168} r={5} fill={P.goldLight} stroke="none" />
          <rect x={-80} y={-124} width={160} height={14} fill={P.crimsonDeep} />
          <path d="M -40 -246 Q 0 -226 40 -246" fill="none" stroke={P.crimson} strokeWidth={8} />
        </g>
      );
    case "king":
      return (
        <g {...s}>
          <path d="M -40 -248 Q 0 -222 40 -248" fill="none" stroke={P.gold} strokeWidth={10} />
          <path d={`M -100 ${bottom - 18} Q 0 ${bottom - 4} 100 ${bottom - 18}`} fill="none" stroke={P.gold} strokeWidth={12} />
          <rect x={-80} y={-124} width={160} height={14} fill={P.gold} />
          {badge && <Roundel ch={badge} y={-178} r={32} fill={P.goldLight} color={P.crimsonDeep} />}
        </g>
      );
    case "official":
      return (
        <g {...s}>
          <rect x={-38} y={-218} width={76} height={70} rx={4} fill="#1d2440" />
          <rect x={-30} y={-210} width={60} height={54} rx={2} fill={P.gold} strokeWidth={3} />
          <path d="M -16 -168 Q -4 -200 10 -196 L 16 -204 L 14 -190 Q 2 -186 -2 -170 Z" fill="#fbfaf6" strokeWidth={3} />
          <circle cx={12} cy={-200} r={3} fill={P.crimson} stroke="none" />
          {Array.from({ length: 13 }, (_, i) => {
            const t = (i / 12) * Math.PI;
            return <circle key={i} cx={Math.cos(t) * 52} cy={-250 + Math.sin(t) * 120} r={6.5} fill="#e8823a" strokeWidth={2.5} />;
          })}
          <path d={`M -100 ${bottom - 18} Q 0 ${bottom - 6} 100 ${bottom - 18}`} fill="none" stroke={dark} strokeWidth={9} />
        </g>
      );
    case "peasant":
      return (
        <g {...s}>
          <path d="M -4 -244 Q 30 -236 40 -206 L 40 -104" fill="none" />
          {knots([[16, -240], [36, -214], [40, -180], [40, -146]])}
          <rect x={-80} y={-138} width={160} height={14} fill={trim} />
        </g>
      );
    case "tpsoldier":
      return (
        <g {...s}>
          <path d="M -60 -250 L 0 -170 L 60 -250" fill="none" stroke={trim} strokeWidth={12} />
          <rect x={-80} y={-138} width={160} height={16} fill={trim} />
          <path d="M -82 -112 Q 0 -100 82 -112" fill="none" stroke={trim} strokeWidth={9} />
        </g>
      );
    case "qsoldier":
    case "xiang":
      return (
        <g {...s}>
          <path d="M -82 -112 Q 0 -100 82 -112" fill="none" stroke={trim} strokeWidth={12} />
          <path d="M -40 -248 Q 0 -230 40 -248" fill="none" stroke={trim} strokeWidth={9} />
          <Roundel ch={badge ?? (o === "xiang" ? "勇" : "兵")} y={-180} r={34} />
        </g>
      );
    case "eva":
      return (
        <g {...s}>
          <path d="M -50 -250 L 60 -112" fill="none" stroke="#f1ede2" strokeWidth={13} />
          {[-226, -196, -166, -136].map((y) => (
            <circle key={y} cx={-14} cy={y} r={5.5} fill={P.gold} strokeWidth={2.5} />
          ))}
          <rect x={-80} y={-128} width={160} height={14} fill="#3b2a1c" />
          <rect x={-10} y={-131} width={22} height={20} fill={P.gold} strokeWidth={3} />
        </g>
      );
    case "frock":
      return (
        <g {...s}>
          <path d="M -30 -258 L 0 -196 L 30 -258 Z" fill="#fbfaf6" />
          <path d="M -12 -246 L 0 -232 L 12 -246 L 0 -224 Z" fill={trim} strokeWidth={3} />
          <path d="M -46 -252 L -6 -190 L -10 -110 M 46 -252 L 6 -190 L 10 -110" fill="none" stroke={dark} strokeWidth={6} />
          {[-176, -150, -124].map((y) => (
            <circle key={y} cx={0} cy={y} r={5} fill={dark} strokeWidth={2.5} />
          ))}
        </g>
      );
    case "patrol":
      return (
        <g {...s}>
          {[-228, -206, -184, -162, -140].map((y) => (
            <g key={y}>
              <line x1={-36} y1={y} x2={36} y2={y} stroke="#0d0d0d" strokeWidth={5} />
              <circle cx={-38} cy={y} r={4} fill="#0d0d0d" stroke="none" />
              <circle cx={38} cy={y} r={4} fill="#0d0d0d" stroke="none" />
            </g>
          ))}
          <path d="M -40 -250 Q 0 -236 40 -250" fill="none" stroke={P.crimson} strokeWidth={8} />
        </g>
      );
    case "armour":
      return (
        <g {...s}>
          {[0, 1, 2, 3, 4].map((r) =>
            [-3, -2, -1, 0, 1, 2, 3].map((c) => (
              <path key={`${r}${c}`} d={`M ${c * 24 + (r % 2) * 12 - 12} ${-236 + r * 24} Q ${c * 24 + (r % 2) * 12} ${-214 + r * 24} ${c * 24 + (r % 2) * 12 + 12} ${-236 + r * 24}`} fill="none" stroke={dark} strokeWidth={3.5} />
            )),
          )}
          <rect x={-80} y={-122} width={160} height={14} fill={trim} />
          <circle cx={0} cy={-190} r={18} fill={P.gold} />
        </g>
      );
    case "deel":
      return (
        <g {...s}>
          <path d={`M -2 -248 Q 30 -236 38 -200 L 38 ${bottom}`} fill="none" stroke="#7a5a3a" strokeWidth={14} />
          <rect x={-80} y={-132} width={160} height={14} fill={trim} />
          <path d={`M -100 ${bottom - 14} Q 0 ${bottom} 100 ${bottom - 14}`} fill="none" stroke="#7a5a3a" strokeWidth={16} />
        </g>
      );
    default:
      return null;
  }
};

export const Bean: React.FC<BeanProps> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  hat = "none",
  hatColor,
  hair = "none",
  hairColor = "#231c18",
  outfit = "peasant",
  coat = "#3b5b9a",
  trim = P.crimson,
  badge,
  beard = "none",
  beardColor = "#2a2420",
  mood = "calm",
  leftArm = 14,
  rightArm = 14,
  holdL = "none",
  holdR = "none",
  ghost,
  look = 0,
  walk,
  pose = "stand",
  lean = 0,
  nod = 0,
}) => {
  const id = React.useId().replace(/:/g, "");
  const long = LONG.includes(outfit);
  const bottom = long ? -58 : -104;
  const flare = long ? 10 : 4;
  const body = bodyPath(bottom, flare);
  const L = handAt(-1, leftArm);
  const R = handAt(1, rightArm);
  const legTop = bottom - 10;
  // kneeling / sitting lower the whole upper figure; walking bobs it
  const lift = pose === "kneel" ? 74 : pose === "sit" ? 52 : walk === undefined ? 0 : -Math.abs(Math.sin(walk)) * 7;
  const trousers = !long && outfit !== "frock" && outfit !== "patrol" && outfit !== "eva";
  const legC = outfit === "frock" || outfit === "patrol" || outfit === "eva" ? "#26232a" : shade(coat, -0.45);
  // hands: arms behind the body when hanging, in front when raised
  const arm = (side: -1 | 1, h: { x: number; y: number }, hold: BeanProp) => (
    <g key={side}>
      <line x1={side * (SH.x - 6)} y1={SH.y} x2={h.x} y2={h.y} stroke={INK} strokeWidth={SW} strokeLinecap="round" />
      {hold !== "none" && <Prop kind={hold} x={h.x} y={h.y} side={side} />}
      <circle cx={h.x} cy={h.y} r={11} fill="#fbfaf6" stroke={INK} strokeWidth={4.5} />
    </g>
  );
  if (ghost)
    return (
      <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} opacity={0.92}>
        <defs>
          <radialGradient id={`gl${id}`}>
            <stop offset="0" stopColor="#fff8d8" stopOpacity={0.9} />
            <stop offset="1" stopColor={ghost} stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={0} cy={-230} rx={220} ry={260} fill={`url(#gl${id})`} />
        <path d={body} fill={ghost} stroke="#fff3c4" strokeWidth={8} />
        <ellipse cx={0} cy={HEAD.cy} rx={HEAD.rx} ry={HEAD.ry} fill={ghost} stroke="#fff3c4" strokeWidth={8} />
        {[-1, 1].map((sd) => (
          <line key={sd} x1={sd * 20} y1={bottom} x2={sd * 24} y2={-6} stroke={ghost} strokeWidth={10} strokeLinecap="round" />
        ))}
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <clipPath id={`b${id}`}>
          <path d={body} />
        </clipPath>
        <radialGradient id={`h${id}`} cx="0.42" cy="0.38" r="0.7">
          <stop offset="0.55" stopColor="#fdfcf8" />
          <stop offset="1" stopColor="#dedad0" />
        </radialGradient>
      </defs>
      {/* legs + shoes (by pose) */}
      {pose === "stand" &&
        [-1, 1].map((sd) => {
          const sw = walk === undefined ? 0 : Math.sin(walk + (sd > 0 ? Math.PI : 0));
          const fx = sd * 26 + sw * 34;
          const fy = -10 - (walk === undefined ? 0 : Math.max(0, Math.cos(walk + (sd > 0 ? Math.PI : 0))) * 16);
          return (
            <g key={sd}>
              {trousers && <path d={`M ${sd * 8} ${legTop + lift} L ${sd * 44} ${legTop + lift} L ${sd * 38 + sw * 8} ${legTop + lift + 30} L ${sd * 12 + sw * 8} ${legTop + lift + 30} Z`} fill={legC} stroke={INK} strokeWidth={4.5} />}
              <line x1={sd * 24} y1={legTop + 6 + lift} x2={fx} y2={fy} stroke={INK} strokeWidth={SW} />
              <ellipse cx={fx + 9} cy={fy + 2} rx={17} ry={9} fill="#1a1512" stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
      {pose === "kneel" &&
        [-1, 1].map((sd) => (
          <g key={sd}>
            <line x1={sd * 22} y1={legTop + lift + 6} x2={sd * 22 + 34} y2={-12} stroke={INK} strokeWidth={SW} />
            <line x1={sd * 22 + 34} y1={-12} x2={sd * 22 - 46} y2={-10} stroke={INK} strokeWidth={SW} />
            <ellipse cx={sd * 22 - 54} cy={-12} rx={15} ry={8} fill="#1a1512" stroke={INK} strokeWidth={3} />
          </g>
        ))}
      {pose === "sit" &&
        [-1, 1].map((sd) => (
          <g key={sd}>
            <line x1={sd * 20} y1={legTop + lift + 6} x2={sd * 14 + 70} y2={legTop + lift + 12} stroke={INK} strokeWidth={SW} />
            <line x1={sd * 14 + 70} y1={legTop + lift + 12} x2={sd * 14 + 74} y2={-10} stroke={INK} strokeWidth={SW} />
            <ellipse cx={sd * 14 + 84} cy={-8} rx={17} ry={9} fill="#1a1512" stroke={INK} strokeWidth={3} />
          </g>
        ))}
      <g transform={`translate(0 ${lift}) rotate(${lean} 0 ${bottom})`}>
      <HairBack hair={hair} c={hairColor} />
      {leftArm < 100 && arm(-1, L, holdL)}
      {rightArm < 100 && arm(1, R, holdR)}
      {/* body = costume */}
      <path d={body} fill={coat} stroke={INK} strokeWidth={SW} />
      <g clipPath={`url(#b${id})`}>
        <Details o={outfit} coat={coat} trim={trim} badge={badge} bottom={bottom} />
        <ellipse cx={92} cy={-170} rx={56} ry={160} fill="#000" opacity={0.14} />
        <ellipse cx={-62} cy={-214} rx={16} ry={34} fill="#fff" opacity={0.16} />
      </g>
      <path d={body} fill="none" stroke={INK} strokeWidth={SW} />
      {leftArm >= 100 && arm(-1, L, holdL)}
      {rightArm >= 100 && arm(1, R, holdR)}
      {/* head */}
      <g transform={`rotate(${nod} 0 ${HEAD.cy + HEAD.ry - 10})`}>
        <ellipse cx={0} cy={HEAD.cy} rx={HEAD.rx} ry={HEAD.ry} fill={`url(#h${id})`} stroke={INK} strokeWidth={SW} />
        <HairFront hair={hair} c={hairColor} hat={hat} />
        <Face mood={mood} look={look} beard={beard} bc={beardColor} />
        <Hat hat={hat} c={hatColor} />
      </g>
      </g>
    </g>
  );
};
