// Era stick figures for scenes (VIDEO-RULES §4): the same construction as the host (big round head, small clothes
// block, stick limbs, line fingers, thin outlines) so the cast looks like one world. Who someone is shows through
// headwear + one clothing colour (+ beard), never through new character designs. Feet at (x, y); height ≈ 470 × scale.
import React from "react";
import { P } from "../branding/art";

export type Hat =
  | "none"
  | "viking"
  | "peasant"
  | "mongol"
  | "boyar"
  | "cossack"
  | "tricorn"
  | "shako"
  | "worker"
  | "budenovka"
  | "headscarf"
  | "crown"
  // 02 France
  | "gaul"
  | "laurel"
  | "roman"
  | "wig"
  | "periwig"
  | "bicorne"
  | "kepi"
  | "phrygian"
  | "helmet";

export interface PersonProps {
  x: number;
  y: number;
  scale?: number;
  hat?: Hat;
  coat?: string;
  legs?: string;
  beard?: string | null;
  hair?: string;
  dress?: boolean;
  mood?: "calm" | "happy" | "angry" | "scared";
  leftArm?: number;
  rightArm?: number;
  facing?: 1 | -1;
  /** Override the garment that the headwear would pick (e.g. "jacket" for people of today). */
  outfit?: Role;
  /** a moustache of this colour (Gauls, generals) */
  moustache?: string;
}

const INK = P.ink;
const SKIN = P.skin;
const HY = -330; // head centre
const HR = 58;
const NECK = -272;
const HIP = -150;
const SH_Y = -258;
const SH_X = 26;
const ARM = 102;

const hand = (side: -1 | 1, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: side * (SH_X + Math.sin(a) * ARM), y: SH_Y + Math.cos(a) * ARM, a };
};

const Fingers: React.FC<{ x: number; y: number; side: -1 | 1; a: number }> = ({ x, y, side, a }) => {
  const dir = Math.atan2(Math.cos(a), side * Math.sin(a));
  return (
    <g stroke={INK} strokeWidth={3.5} strokeLinecap="round">
      {[-0.7, -0.2, 0.3, 0.8].map((d) => (
        <line key={d} x1={x} y1={y} x2={x + Math.cos(dir + d) * 14} y2={y + Math.sin(dir + d) * 14} />
      ))}
    </g>
  );
};

const HatShape: React.FC<{ hat: Hat }> = ({ hat }) => {
  const t = HY - HR; // top of head
  const s = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const };
  switch (hat) {
    case "viking": // rounded iron cap with a nose guard
      return (
        <g {...s}>
          <path d={`M -60 ${HY - 14} Q -58 ${t - 40} 0 ${t - 44} Q 58 ${t - 40} 60 ${HY - 14} Z`} fill="#8d97a3" />
          <rect x={-62} y={HY - 22} width={124} height={14} rx={4} fill="#6b7480" />
          <rect x={-6} y={HY - 12} width={12} height={34} rx={4} fill="#6b7480" />
        </g>
      );
    case "peasant": // soft felt cap
      return <path d={`M -58 ${HY - 18} Q -50 ${t - 30} 6 ${t - 32} Q 56 ${t - 26} 60 ${HY - 18} Q 0 ${HY - 30} -58 ${HY - 18} Z`} fill="#8a6a45" {...s} />;
    case "mongol": // pointed hat with a fur brim
      return (
        <g {...s}>
          <path d={`M -46 ${HY - 34} Q -10 ${t - 70} 8 ${t - 84} Q 30 ${t - 60} 46 ${HY - 34} Z`} fill="#b8452f" />
          <rect x={-66} y={HY - 40} width={132} height={26} rx={13} fill="#7a5a3a" />
        </g>
      );
    case "boyar": // tall fur hat
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 30} L -40 ${t - 92} Q 0 ${t - 104} 40 ${t - 92} L 48 ${HY - 30} Z`} fill="#5b3c25" />
          <rect x={-56} y={HY - 36} width={112} height={20} rx={9} fill="#3d2818" />
        </g>
      );
    case "cossack": // papakha (fur) with a red top
      return (
        <g {...s}>
          <rect x={-52} y={t - 46} width={104} height={64} rx={14} fill="#2b2b2b" />
          <path d={`M -40 ${t - 46} Q 0 ${t - 62} 40 ${t - 46} Z`} fill={P.crimson} />
        </g>
      );
    case "tricorn":
      return (
        <g {...s}>
          <path d={`M -78 ${HY - 34} Q -40 ${t - 30} 0 ${t - 38} Q 40 ${t - 30} 78 ${HY - 34} Q 0 ${HY - 14} -78 ${HY - 34} Z`} fill="#1f1f24" />
          <path d={`M -74 ${HY - 34} Q 0 ${HY - 16} 74 ${HY - 34}`} fill="none" stroke={P.gold} strokeWidth={5} />
        </g>
      );
    case "shako": // 1812 soldier
      return (
        <g {...s}>
          <path d={`M -44 ${HY - 34} L -38 ${t - 70} L 38 ${t - 70} L 44 ${HY - 34} Z`} fill="#1f2433" />
          <rect x={-50} y={HY - 40} width={100} height={12} fill="#1f2433" />
          <circle cx={0} cy={t - 40} r={11} fill={P.gold} />
          <rect x={-6} y={t - 98} width={12} height={30} rx={5} fill={P.crimson} />
        </g>
      );
    case "worker": // flat cap
      return <path d={`M -58 ${HY - 26} Q -54 ${t - 22} 0 ${t - 26} Q 54 ${t - 22} 60 ${HY - 30} L 86 ${HY - 22} Q 40 ${HY - 16} -58 ${HY - 26} Z`} fill="#4a4a52" {...s} />;
    case "budenovka": // pointed cloth helmet of the Red Army, with a star
      return (
        <g {...s}>
          <path d={`M -58 ${HY - 16} Q -54 ${t - 40} 0 ${t - 78} Q 54 ${t - 40} 58 ${HY - 16} Z`} fill="#6c6f4a" />
          <path d="M 0 -396 l 6 13 h 14 l -11 9 l 4 14 l -13 -8 l -13 8 l 4 -14 l -11 -9 h 14 z" fill={P.crimson} strokeWidth={2} />
        </g>
      );
    case "headscarf":
      return <path d={`M -64 ${HY + 20} Q -70 ${t - 34} 0 ${t - 36} Q 70 ${t - 34} 64 ${HY + 20} Q 40 ${HY - 30} 0 ${HY - 34} Q -40 ${HY - 30} -64 ${HY + 20} Z`} fill={P.crimson} {...s} />;
    case "crown":
      return (
        <g {...s}>
          <path d={`M -44 ${t + 4} L -50 ${t - 40} L -22 ${t - 18} L 0 ${t - 52} L 22 ${t - 18} L 50 ${t - 40} L 44 ${t + 4} Z`} fill={P.gold} />
        </g>
      );
    case "gaul": // no helmet: long hair swept back (drawn by Person) held by a gold band
      return <path d={`M -56 ${HY - 30} Q 0 ${HY - 44} 56 ${HY - 30}`} fill="none" stroke={P.gold} strokeWidth={6} />;
    case "laurel": // Roman laurel wreath over short hair
      return (
        <g stroke={INK} strokeWidth={2}>
          {[-1, 1].map((sd) =>
            [0, 1, 2, 3, 4].map((i) => (
              <ellipse key={`${sd}${i}`} cx={sd * (50 - i * 10)} cy={HY - 22 - i * 9} rx={11} ry={6} transform={`rotate(${sd * (60 - i * 14)} ${sd * (50 - i * 10)} ${HY - 22 - i * 9})`} fill="#4f8a3a" />
            )),
          )}
        </g>
      );
    case "roman": // legionary helmet: bronze bowl, cheek guards, red crest
      return (
        <g {...s}>
          <path d={`M -30 ${t - 26} Q 0 ${t - 62} 30 ${t - 26} L 30 ${t - 16} L -30 ${t - 16} Z`} fill={P.crimson} />
          <path d={`M -60 ${HY - 6} Q -60 ${t - 30} 0 ${t - 32} Q 60 ${t - 30} 60 ${HY - 6} L 52 ${HY - 6} L 52 ${HY - 22} L -52 ${HY - 22} L -52 ${HY - 6} Z`} fill="#b9a36a" />
          <path d={`M -58 ${HY - 14} L -50 ${HY + 30} L -36 ${HY + 26} L -40 ${HY - 14} Z M 58 ${HY - 14} L 50 ${HY + 30} L 36 ${HY + 26} L 40 ${HY - 14} Z`} fill="#b9a36a" />
        </g>
      );
    case "periwig": // a courtier's big wig of curls (drawn by Person), no crown
      return null;
    case "wig": // Louis XIV: a big wig of dark curls (drawn by Person) and a small crown on top
      return <path d={`M -30 ${t - 10} L -34 ${t - 40} L -15 ${t - 26} L 0 ${t - 48} L 15 ${t - 26} L 34 ${t - 40} L 30 ${t - 10} Z`} fill={P.gold} {...s} />;
    case "bicorne": // worn sideways ("en bataille"): a black crescent across the head with a tricolour cockade
      return (
        <g {...s}>
          <path d={`M -92 ${HY - 30} Q -70 ${t - 46} 0 ${t - 52} Q 70 ${t - 46} 92 ${HY - 30} Q 0 ${HY - 52} -92 ${HY - 30} Z`} fill="#16161b" />
          <circle cx={30} cy={t - 18} r={13} fill={P.royal} strokeWidth={2.5} />
          <circle cx={30} cy={t - 18} r={8} fill="#fbfbf6" strokeWidth={0} />
          <circle cx={30} cy={t - 18} r={4} fill={P.crimson} strokeWidth={0} />
        </g>
      );
    case "kepi": // French officer's kepi: khaki crown, gold band, black peak
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 30} L -44 ${t - 40} L 44 ${t - 40} L 48 ${HY - 30} Z`} fill="#8c8a5c" />
          <rect x={-49} y={HY - 50} width={98} height={18} fill={P.gold} />
          <path d={`M -50 ${HY - 30} Q 0 ${HY - 14} 64 ${HY - 26} L 50 ${HY - 32} Z`} fill="#1f1f24" />
        </g>
      );
    case "phrygian": // red liberty cap with a tricolour cockade (the Revolution)
      return (
        <g {...s}>
          <path d={`M -58 ${HY - 18} Q -62 ${t - 50} 10 ${t - 54} Q 72 ${t - 50} 74 ${t - 6} Q 62 ${t - 26} 44 ${t - 20} Q 56 ${HY - 30} 58 ${HY - 18} Q 0 ${HY - 34} -58 ${HY - 18} Z`} fill={P.crimson} />
          <circle cx={-30} cy={HY - 34} r={11} fill={P.royal} strokeWidth={2.5} />
          <circle cx={-30} cy={HY - 34} r={6.5} fill="#fbfbf6" strokeWidth={0} />
          <circle cx={-30} cy={HY - 34} r={3} fill={P.crimson} strokeWidth={0} />
        </g>
      );
    case "helmet": // medieval kettle helm, face open
      return (
        <g {...s}>
          <path d={`M -62 ${HY - 14} Q -58 ${t - 40} 0 ${t - 44} Q 58 ${t - 40} 62 ${HY - 14} Z`} fill="#a7b0ba" />
          <path d={`M -84 ${HY - 14} Q 0 ${HY - 2} 84 ${HY - 14} L 78 ${HY - 26} Q 0 ${HY - 16} -78 ${HY - 26} Z`} fill="#8d97a3" />
        </g>
      );
    default:
      return null;
  }
};

export type Role = "tunic" | "deel" | "kaftan" | "cherkeska" | "frockcoat" | "uniform" | "overalls" | "greatcoat" | "robe" | "gown" | "sarafan" | "shirt" | "jacket" | "cassock"
  | "gaulish" | "toga" | "legion" | "officer" | "armour" | "smock";

/** Which garment a figure wears, from its headwear (one look per kind of person). */
const outfitFor = (hat: Hat, dress: boolean): Role => {
  if (dress) return hat === "headscarf" ? "sarafan" : "gown";
  switch (hat) {
    case "viking":
      return "tunic";
    case "peasant":
      return "shirt";
    case "mongol":
      return "deel";
    case "boyar":
      return "kaftan";
    case "cossack":
      return "cherkeska";
    case "tricorn":
      return "frockcoat";
    case "shako":
      return "uniform";
    case "worker":
      return "overalls";
    case "budenovka":
      return "greatcoat";
    case "crown":
    case "wig":
      return "robe";
    case "periwig":
      return "frockcoat";
    case "gaul":
      return "gaulish";
    case "laurel":
      return "toga";
    case "roman":
      return "legion";
    case "bicorne":
    case "kepi":
      return "officer";
    case "helmet":
      return "armour";
    case "phrygian":
      return "smock";
    default:
      return "tunic";
  }
};

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt));
  const r = ch((n >> 16) & 255);
  const g = ch((n >> 8) & 255);
  const b = ch(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};

const Details: React.FC<{ role: Role; top: number; hem: number; flare: number; dark: string; light: string }> = ({ role, top, hem, flare, dark, light }) => {
  const s = { stroke: INK, strokeWidth: 3 };
  const belt = (c: string) => <path d="M -27 -214 L 27 -214 L 26.5 -202 L -26.5 -202 Z" fill={c} {...s} />;
  const hemBand = (c: string, w = 6) => <path d={`M ${-flare + 3} ${hem - 11} Q 0 ${hem - 3} ${flare - 3} ${hem - 11}`} fill="none" stroke={c} strokeWidth={w} />;
  switch (role) {
    case "tunic": // Varangian: belted tunic, round neck, hem band
      return (
        <g>
          <path d={`M -14 ${top} Q 0 ${top + 18} 14 ${top}`} fill="none" {...s} />
          {belt("#5a3b22")}
          <circle cx={0} cy={-208} r={5} fill={P.gold} stroke={INK} strokeWidth={2} />
          {hemBand(dark)}
        </g>
      );
    case "shirt": // kosovorotka: side-fastened collar + red sash with a tassel
      return (
        <g>
          <path d={`M -6 ${top} L -6 ${top + 30}`} fill="none" {...s} />
          <path d={`M -16 ${top + 1} Q 0 ${top + 7} 16 ${top + 1}`} fill="none" stroke={P.crimson} strokeWidth={4} />
          {belt(P.crimson)}
          <path d="M 18 -202 L 22 -180 M 22 -202 L 28 -182" stroke={P.crimson} strokeWidth={3.5} />
        </g>
      );
    case "deel": // Mongol robe: diagonal overlap + wide gold sash
      return (
        <g>
          <path d={`M -16 ${top + 2} Q 6 ${top + 30} 24 -214`} fill="none" stroke={light} strokeWidth={7} />
          <path d={`M -16 ${top + 2} Q 6 ${top + 30} 24 -214`} fill="none" {...s} />
          <path d="M -27 -218 L 27 -218 L 26.5 -198 L -26.5 -198 Z" fill={P.gold} {...s} />
        </g>
      );
    case "kaftan": // boyar: long kaftan, fur collar, gold buttons, gold hem
      return (
        <g>
          <line x1={0} y1={top + 10} x2={0} y2={hem - 4} {...s} />
          {[-238, -220, -190, -160, -130].map((by) => (
            <circle key={by} cx={0} cy={by} r={4} fill={P.gold} stroke={INK} strokeWidth={2} />
          ))}
          {hemBand(P.gold)}
          <path d={`M -34 ${top + 4} Q 0 ${top + 22} 34 ${top + 4} Q 30 ${top - 8} 0 ${top - 6} Q -30 ${top - 8} -34 ${top + 4} Z`} fill="#6b4a2b" {...s} />
        </g>
      );
    case "cherkeska": // Cossack: cartridge rows (gazyri) on the chest + belt with a dagger
      return (
        <g>
          <path d={`M -10 ${top} L 0 ${top + 34} L 10 ${top}`} fill={light} {...s} />
          {[-1, 1].map((sd) =>
            [0, 1, 2, 3].map((i) => <rect key={`${sd}${i}`} x={sd > 0 ? 9 : -21} y={-250 + i * 8} width={12} height={5} rx={1.5} fill="#d9d2c0" stroke={INK} strokeWidth={1.5} />),
          )}
          {belt("#2a2a2a")}
          <path d="M -6 -202 L -2 -172 L 2 -202 Z" fill="#b8b8b8" stroke={INK} strokeWidth={2} />
        </g>
      );
    case "frockcoat": // Peter's noble: open coat over a gold waistcoat, lapels, jabot
      return (
        <g>
          <path d={`M -10 ${top + 4} L -10 -150 L 10 -150 L 10 ${top + 4} Z`} fill={P.gold} {...s} />
          <path d={`M -10 ${top + 4} L -22 ${top + 40} L -10 -206 Z M 10 ${top + 4} L 22 ${top + 40} L 10 -206 Z`} fill={dark} {...s} />
          <path d={`M -6 ${top} L 0 ${top + 14} L 6 ${top}`} fill="#fff" stroke={INK} strokeWidth={2} />
          {[-232, -214, -196].map((by) => (
            <circle key={by} cx={-16} cy={by} r={3} fill={P.gold} stroke={INK} strokeWidth={1.5} />
          ))}
        </g>
      );
    case "uniform": // 1812 soldier: white crossbelts, red collar, belt
      return (
        <g>
          <path d={`M -30 ${top + 10} L 22 -206 M 30 ${top + 10} L -22 -206`} stroke="#f4f1e8" strokeWidth={8} />
          <path d={`M -30 ${top + 10} L 22 -206 M 30 ${top + 10} L -22 -206`} stroke={INK} strokeWidth={1.2} fill="none" />
          <path d={`M -16 ${top} L 16 ${top} L 14 ${top + 10} L -14 ${top + 10} Z`} fill={P.crimson} {...s} />
          <circle cx={0} cy={-238} r={6} fill={P.gold} stroke={INK} strokeWidth={2} />
          {belt("#f4f1e8")}
        </g>
      );
    case "overalls": // worker: overalls bib + straps over a shirt
      return (
        <g>
          <path d="M -18 -246 L 18 -246 L 22 -138 L -22 -138 Z" fill="#3f5f8f" {...s} />
          <path d={`M -18 -246 L -24 ${top + 4} M 18 -246 L 24 ${top + 4}`} stroke="#3f5f8f" strokeWidth={6} />
          <rect x={-8} y={-236} width={16} height={12} rx={2} fill="#2f4a70" stroke={INK} strokeWidth={2} />
          <circle cx={-14} cy={-242} r={3} fill={P.gold} />
          <circle cx={14} cy={-242} r={3} fill={P.gold} />
        </g>
      );
    case "greatcoat": // Red Army: long coat, red chest tabs, belt with a shoulder strap
      return (
        <g>
          {[-246, -228, -210].map((by) => (
            <path key={by} d={`M -20 ${by} L -6 ${by + 6} M 20 ${by} L 6 ${by + 6}`} stroke={P.crimson} strokeWidth={5} />
          ))}
          <line x1={0} y1={top + 8} x2={0} y2={hem - 4} {...s} />
          {belt("#4a3220")}
          <path d={`M 30 ${top + 12} L -22 -206`} stroke="#4a3220" strokeWidth={5} />
        </g>
      );
    case "robe": // royal robe: ermine trim (white with black tails) and a jewelled clasp
      return (
        <g>
          <path d={`M -36 ${top + 14} Q 0 ${top + 40} 36 ${top + 14} L 36 ${top + 30} Q 0 ${top + 56} -36 ${top + 30} Z`} fill="#fbfbf6" {...s} />
          <path d={`M -10 ${top + 46} L -12 ${hem} L 12 ${hem} L 10 ${top + 46} Z`} fill="#fbfbf6" {...s} />
          {[
            [-22, top + 26],
            [0, top + 34],
            [22, top + 26],
            [0, -180],
            [0, -140],
            [0, -105],
          ].map(([dx, dy]) => (
            <path key={`${dx}${dy}`} d={`M ${dx} ${dy} l -2 6 l 4 0 Z`} fill={INK} />
          ))}
          <circle cx={0} cy={top + 22} r={6} fill={P.crimson} stroke={P.gold} strokeWidth={3} />
          {hemBand(P.gold, 5)}
        </g>
      );
    case "gown": // princess / empress: fitted bodice, flared skirt with gold trim, lace collar
      return (
        <g>
          <path d="M -26 -206 Q 0 -196 26 -206" fill="none" stroke={P.gold} strokeWidth={5} />
          <path d={`M -16 ${top} Q 0 ${top + 14} 16 ${top}`} fill="#fff" stroke={INK} strokeWidth={2.5} />
          <path d={`M -6 -196 L ${-flare + 10} ${hem - 4} M 6 -196 L ${flare - 10} ${hem - 4}`} stroke={dark} strokeWidth={3} opacity={0.6} />
          {hemBand(P.gold)}
          <circle cx={0} cy={top + 12} r={5} fill={P.royal} stroke={P.gold} strokeWidth={2.5} />
        </g>
      );
    case "jacket": // people of today: open jacket, lapels, shirt collar
      return (
        <g>
          <path d={`M -14 ${top} L 0 ${top + 34} L 14 ${top} Z`} fill="#fbfbf6" {...s} />
          <path d={`M -14 ${top} L -4 ${top + 44} L -10 ${top + 50} M 14 ${top} L 4 ${top + 44} L 10 ${top + 50}`} fill="none" stroke={dark} strokeWidth={4} />
          <line x1={0} y1={top + 34} x2={0} y2={hem - 4} stroke={dark} strokeWidth={3} />
        </g>
      );
    case "cassock": // monk / priest: long black robe, cross on a chain
      return (
        <g>
          <path d={`M -12 ${top + 2} Q 0 ${top + 46} 12 ${top + 2}`} fill="none" stroke={P.gold} strokeWidth={3} />
          <path d={`M 0 ${top + 46} L 0 ${top + 76} M -10 ${top + 56} L 10 ${top + 56}`} stroke={P.gold} strokeWidth={5} />
          {belt(dark)}
        </g>
      );
    case "gaulish": // Gaul: checked tunic, gold torc at the neck, red cloak pinned at the shoulder
      return (
        <g>
          {[-246, -226, -186, -166].map((by) => (
            <line key={by} x1={-30} y1={by} x2={30} y2={by} stroke={dark} strokeWidth={3} opacity={0.7} />
          ))}
          {[-14, 14].map((bx) => (
            <line key={bx} x1={bx} y1={top + 8} x2={bx} y2={hem - 6} stroke={dark} strokeWidth={3} opacity={0.7} />
          ))}
          {belt("#5a3b22")}
          <path d={`M -20 ${top - 2} Q 0 ${top + 12} 20 ${top - 2}`} fill="none" stroke={P.gold} strokeWidth={7} />
          <path d={`M 22 ${top + 6} L 40 ${top + 20} L 46 ${hem + 20} L 30 ${hem + 6} Z`} fill={P.crimson} {...s} />
          <circle cx={22} cy={top + 8} r={6} fill={P.gold} stroke={INK} strokeWidth={2} />
        </g>
      );
    case "toga": // Roman: white toga over the tunic with a purple border across the chest
      return (
        <g>
          <path d={`M -36 ${top + 8} L 6 ${top + 4} Q 30 -200 34 -150 L 36 ${hem} L -8 ${hem} Q -20 -190 -36 ${top + 30} Z`} fill="#fbfbf6" {...s} />
          <path d={`M -34 ${top + 10} Q -10 ${top + 60} 30 -150`} fill="none" stroke="#6a2a6a" strokeWidth={6} />
        </g>
      );
    case "legion": // legionary: iron bands over a red tunic, leather strips at the hem
      return (
        <g>
          <path d="M -30 -252 L 30 -252 L 27 -190 L -27 -190 Z" fill="#a7b0ba" {...s} />
          {[-238, -224, -210].map((by) => (
            <line key={by} x1={-29} y1={by} x2={29} y2={by} stroke={INK} strokeWidth={2.5} />
          ))}
          {[-24, -12, 0, 12, 24].map((bx) => (
            <rect key={bx} x={bx - 4} y={-176} width={8} height={30} fill="#6b4a2b" stroke={INK} strokeWidth={2} />
          ))}
        </g>
      );
    case "officer": // French officer: coat with a white front, gold buttons, gold epaulettes, red sash
      return (
        <g>
          <path d={`M -12 ${top + 4} L -12 -150 L 12 -150 L 12 ${top + 4} Z`} fill="#fbfbf6" {...s} />
          {[-236, -220, -204, -188].map((by) => (
            <circle key={by} cx={-18} cy={by} r={3.2} fill={P.gold} stroke={INK} strokeWidth={1.5} />
          ))}
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <rect x={sd > 0 ? 22 : -42} y={top + 6} width={20} height={10} rx={4} fill={P.gold} stroke={INK} strokeWidth={2} />
              {[0, 1, 2, 3].map((i) => (
                <line key={i} x1={(sd > 0 ? 24 : -40) + i * 5} y1={top + 16} x2={(sd > 0 ? 24 : -40) + i * 5} y2={top + 26} stroke={P.goldDeep} strokeWidth={2.5} />
              ))}
            </g>
          ))}
          {belt(P.crimson)}
        </g>
      );
    case "armour": // plate armour under a royal-blue tabard with a gold fleur-de-lis
      return (
        <g>
          {/* a white coat = a Templar: white tabard with a red cross; otherwise the royal blue tabard with a gold lily */}
          <path d={`M -18 -244 L 18 -244 L 22 ${hem - 4} L -22 ${hem - 4} Z`} fill={light === "#f8f5ec" ? "#fbfbf6" : P.royal} {...s} />
          {light === "#f8f5ec" ? (
            <path d="M -4 -236 h 8 v 12 h 12 v 8 h -12 v 18 h -8 v -18 h -12 v -8 h 12 Z" fill={P.crimson} stroke={INK} strokeWidth={1.2} />
          ) : (
            <path d="M 0 -226 q -12 10 -4 24 q -10 -2 -10 8 h 28 q 0 -10 -10 -8 q 8 -14 -4 -24 Z" fill={P.gold} stroke={INK} strokeWidth={1.5} />
          )}
          {belt("#5a3b22")}
          <path d={`M -34 ${top + 4} Q -40 ${top + 26} -28 ${top + 34} L -20 ${top + 6} Z M 34 ${top + 4} Q 40 ${top + 26} 28 ${top + 34} L 20 ${top + 6} Z`} fill="#a7b0ba" {...s} />
        </g>
      );
    case "smock": // sans-culotte: short jacket open over a striped waistcoat, red sash
      return (
        <g>
          <path d={`M -12 ${top + 4} L -12 -150 L 12 -150 L 12 ${top + 4} Z`} fill="#fbfbf6" {...s} />
          {[-6, 0, 6].map((bx) => (
            <line key={bx} x1={bx} y1={top + 8} x2={bx} y2={-154} stroke={bx ? P.crimson : P.royal} strokeWidth={3} />
          ))}
          {belt(P.crimson)}
        </g>
      );
    case "sarafan": // village woman: sarafan over a white blouse, apron, embroidered hem
      return (
        <g>
          <path d={`M -20 ${top} L -12 ${top + 20} L 12 ${top + 20} L 20 ${top}`} fill="#fbfbf6" {...s} />
          <path d={`M -18 -200 L 18 -200 L 26 ${hem - 18} L -26 ${hem - 18} Z`} fill="#fbfbf6" {...s} />
          {hemBand(P.crimson)}
        </g>
      );
    default:
      return null;
  }
};

export const Person: React.FC<PersonProps> = ({
  x,
  y,
  scale = 1,
  hat = "none",
  coat = "#7d6b56",
  legs,
  beard = null,
  hair = "#4a3222",
  dress = false,
  mood = "calm",
  leftArm = 18,
  rightArm = 18,
  facing = 1,
  outfit,
  moustache,
}) => {
  const longHair = dress && hat !== "headscarf";
  const bigWig = hat === "wig" || hat === "periwig";
  const L = hand(-1, leftArm);
  const R = hand(1, rightArm);
  const brow =
    mood === "angry" ? ["M -32 -350 L -10 -342", "M 32 -350 L 10 -342"] : mood === "scared" ? ["M -32 -350 Q -20 -358 -8 -352", "M 8 -352 Q 20 -358 32 -350"] : null;
  const mouth =
    mood === "happy" ? <path d="M -12 -308 Q 0 -298 12 -308" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" /> :
    mood === "scared" ? <ellipse cx={0} cy={-305} rx={6} ry={8} fill={P.crimsonDeep} stroke={INK} strokeWidth={2.5} /> :
    mood === "angry" ? <path d="M -10 -302 Q 0 -308 10 -302" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" /> :
    <line x1={-8} y1={-305} x2={8} y2={-305} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />;
  // garment shape: shoulders, fitted waist, flared hem (never a plain box — user, 2026-11-18)
  const role = outfit ?? outfitFor(hat, dress);
  const hem = role === "gown" || role === "sarafan" || role === "cassock" ? -40 : role === "kaftan" || role === "robe" || role === "greatcoat" || role === "officer" ? -88 : role === "jacket" ? -150 : -138;
  const flare = role === "gown" ? 60 : role === "sarafan" ? 50 : role === "cassock" ? 44 : role === "jacket" ? 30 : role === "kaftan" || role === "robe" || role === "greatcoat" ? 40 : 33;
  const top = NECK - 4;
  const garment = `M -18 ${top} Q -36 ${top} -36 ${top + 16} L -26 -206 L ${-flare} ${hem} Q 0 ${hem + 8} ${flare} ${hem} L 26 -206 L 36 ${top + 16} Q 36 ${top} 18 ${top} Z`;
  const dark = shade(coat, -0.28);
  const light = shade(coat, 0.35);
  const legTop = Math.max(hem - 6, HIP);
  const trouserEnd = Math.min(hem + 34, -40);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} strokeLinecap="round" strokeLinejoin="round">
      {/* long hair falls behind the shoulders */}
      {longHair && (
        <path d={`M -60 ${HY - 10} Q -76 ${HY + 70} -50 ${HY + 112} L 50 ${HY + 112} Q 76 ${HY + 70} 60 ${HY - 10} Z`} fill={hair} stroke={INK} strokeWidth={3.5} />
      )}
      {/* legs (start under the hem) */}
      <g stroke={INK} strokeWidth={5}>
        <line x1={-10} y1={legTop} x2={-20} y2={-5} />
        <line x1={10} y1={legTop} x2={20} y2={-5} />
      </g>
      {role !== "gown" && role !== "sarafan" && role !== "cassock" && (
        <path
          d={`M -24 ${hem - 4} L -27 ${trouserEnd} L -12 ${trouserEnd} L -4 ${hem - 4} Z M 24 ${hem - 4} L 27 ${trouserEnd} L 12 ${trouserEnd} L 4 ${hem - 4} Z`}
          fill={legs ?? shade(coat, -0.45)}
          stroke={INK}
          strokeWidth={3.5}
        />
      )}
      <line x1={-20} y1={-5} x2={-36} y2={-2} stroke={INK} strokeWidth={6} />
      <line x1={20} y1={-5} x2={36} y2={-2} stroke={INK} strokeWidth={6} />
      {/* arms behind the garment */}
      <line x1={-SH_X + 4} y1={SH_Y} x2={L.x} y2={L.y} stroke={INK} strokeWidth={5} />
      <Fingers x={L.x} y={L.y} side={-1} a={L.a} />
      <line x1={SH_X - 4} y1={SH_Y} x2={R.x} y2={R.y} stroke={INK} strokeWidth={5} />
      <Fingers x={R.x} y={R.y} side={1} a={R.a} />
      {/* the garment and what makes it this person's */}
      <path d={garment} fill={coat} stroke={INK} strokeWidth={4} />
      <Details role={role} top={top} hem={hem} flare={flare} dark={dark} light={light} />
      {/* head */}
      <circle cx={0} cy={HY} r={HR} fill={SKIN} stroke={INK} strokeWidth={4} />
      {/* Gauls: long hair to the shoulders; Louis XIV: a big wig of curls */}
      {(hat === "gaul" || hat === "wig" || hat === "periwig") && (
        <path
          d={`M -60 ${HY - 6} Q -66 ${HY - 70} 0 ${HY - (bigWig ? 80 : 66)} Q 66 ${HY - 70} 60 ${HY - 6} Q 76 ${HY + 40} ${bigWig ? 66 : 54} ${HY + (bigWig ? 104 : 70)} L 40 ${HY + 30} Q 40 ${HY - 30} 0 ${HY - 40} Q -40 ${HY - 30} -40 ${HY + 30} L ${bigWig ? -66 : -54} ${HY + (bigWig ? 104 : 70)} Q -76 ${HY + 40} -60 ${HY - 6} Z`}
          fill={hair}
          stroke={INK}
          strokeWidth={3.5}
        />
      )}
      {bigWig &&
        [-1, 1].map((sd) =>
          [0, 1, 2, 3, 4].map((i) => <circle key={`${sd}${i}`} cx={sd * (58 + (i % 2) * 6)} cy={HY - 10 + i * 24} r={15} fill={hair} stroke={INK} strokeWidth={3} />),
        )}
      {hat === "laurel" && <path d={`M -54 ${HY - 14} Q -48 ${HY - 62} 0 ${HY - 58} Q 48 ${HY - 62} 54 ${HY - 14} Q 30 ${HY - 38} -54 ${HY - 14} Z`} fill={hair} stroke={INK} strokeWidth={3.5} />}
      {(hat === "none" || (longHair && hat === "crown")) && <path d={`M -56 ${HY - 12} Q -50 ${HY - 66} 0 ${HY - 60} Q 50 ${HY - 66} 56 ${HY - 12} Q 30 ${HY - 40} -56 ${HY - 12} Z`} fill={hair} stroke={INK} strokeWidth={3.5} />}
      {[-20, 20].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-336} rx={6} ry={7.5} fill={INK} />
          <circle cx={ex + 2} cy={-339} r={1.8} fill="#fff" />
        </g>
      ))}
      {brow?.map((d) => <path key={d} d={d} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />)}
      {beard ? (
        <path d={`M -44 ${HY + 8} Q -44 ${HY + 82} 0 ${HY + 92} Q 44 ${HY + 82} 44 ${HY + 8} Q 22 ${HY + 30} 0 ${HY + 30} Q -22 ${HY + 30} -44 ${HY + 8} Z`} fill={beard} stroke={INK} strokeWidth={3.5} />
      ) : (
        mouth
      )}
      {moustache && !beard && (
        <path
          d={`M -4 -318 Q -24 -322 -36 ${hat === "gaul" ? -290 : -306} Q -22 -312 -2 -310 Z M 4 -318 Q 24 -322 36 ${hat === "gaul" ? -290 : -306} Q 22 -312 2 -310 Z`}
          fill={moustache}
          stroke={INK}
          strokeWidth={2.5}
        />
      )}
      <HatShape hat={hat} />
    </g>
  );
};
