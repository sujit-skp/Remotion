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
  | "helmet" // Taiping general: iron helmet with a red plume
  // ---- 1930s–40s (11 Manchukuo) ----
  | "peaked" // military peaked cap: crown hatColor, band hatBand, star hatStar
  | "fieldcap" // Japanese soft field cap with a small star
  | "beret" // soft beret tilted to one side (hatColor), star hatStar (001 Cuba)
  | "pilotka" // Soviet side cap with a red star
  | "steel" // steel helmet (hatColor), optional star
  | "plumed" // Puyi's Manchukuo dress cap with a white plume
  | "fedora" // civilian felt hat
  | "scarf" // woman's head scarf tied at the side (hair still shows)
  | "surgcap" // white cloth cap (lab / hospital)
  // ---- Qing court (12 Cixi) ----
  | "manchu" // Manchu court lady's winged headdress (liangbatou): black flared board, flowers (hatColor), side tassel; hair shows below
  // ---- 1900 (13 Boxer Rebellion) ----
  | "turban" // Sikh / Indian army pagri (hatColor), wrapped folds, small fan at the top
  | "campaign" // US Army campaign hat: broad brim, pinched "Montana peak" (hatColor)
  | "pickel" // German Pickelhaube: black leather dome, gold spike + front plate
  | "bachi" // French / Italian sailor's round cap with a pompon (hatBand = pompon colour)
  | "beskoz" // Russian / Japanese sailor's flat peakless cap (hatColor = crown, white in summer), black band, two ribbons behind
  | "souwester" // fisherman's oilskin sou'wester (hatColor, yellow), brim drooping over the neck
  | "veil" // nun's veil: dark cloth (hatColor) over a white band
  // ---- Ottoman (14 Ottoman Empire) ----
  | "sultan" // big white onion turban round a red cap (hatColor), gold jewel + plume (hatBand)
  | "bork" // Janissary börk: tall white felt cap folding down behind, gold band + spoon-holder front
  | "fez" // red fez (hatColor) with a black tassel
  | "kalpak" // fur kalpak (hatColor), 1920s
  | "kalim" // Orthodox priest's black cylinder (kalimavkion)
  | "keffiyeh" // Arab head-cloth (hatColor) with a black agal ring
  | "kabalak" // WWI Ottoman wrapped cloth helmet (hatColor, khaki)
  | "byzcrown" // Byzantine closed crown: gold dome, small cross, pearl pendants
  // 15 Persia (2026-12-23)
  | "achcrown" // Achaemenid crenellated crown: gold cylinder with battlements (hatColor)
  | "tiara" // Median / Parthian soft felt cap with neck flaps (hatColor)
  | "sascrown" // Sasanian crown: gold crenellated band, wings, a big silk globe on top (hatBand = globe colour)
  | "taj" // Safavid Qizilbash taj: white turban wound round a tall red twelve-gored baton (hatColor)
  | "kolah" // Qajar tall black lambskin cap (hatColor)
  | "amameh" // cleric's flat round turban (hatColor: black for a sayyid, white otherwise)
  | "crested" // Greek / Roman bronze helmet (hatColor) with a crest (hatBand)
  | "chador" // woman's long black chador over the head (hatColor)
  // ---- Winter War (003 Finland) ----
  | "budenovka" // Red Army cloth cap of 1939: pointed crown, folded ear flaps (hatColor), big star (hatStar)
  | "finncap" // Finnish m/36 field cap (hatColor): soft crown, small peak, blue-white cockade
  // ---- occupied Norway (1.1) ----
  | "nisselue" // red knitted hat (hatColor) with a ribbed edge and a tassel falling to one side
  | "hood"; // white snow cape hood round the face (hatColor)

export type BeanHair = "queue" | "long" | "bun" | "western" | "curly" | "bob" | "parted" | "fringe" | "shorn" | "none"; // shorn = cut off badly, tufts left (1.1 Norway); fringe = bald on top, hair at the sides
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
  | "deel" // Mongol robe with fur trim
  // ---- 1930s–40s (11 Manchukuo) ----
  | "uniform" // military tunic: standing collar + tabs (trim), buttons, pockets, belt
  | "sailor" // sailor's jumper: big square collar (trim stripes), V-neck with a striped vest
  | "soviet" // Soviet gymnastyorka: short placket, pockets, shoulder boards (trim), star buckle
  | "greatcoat" // long double-breasted army greatcoat
  | "kangde" // Puyi's Manchukuo dress uniform: epaulettes, sash (trim), star
  | "suit" // western suit, shirt + tie (trim)
  | "qipao" // 1930s qipao: high collar, diagonal fastening, piping (trim)
  | "labcoat" // long white coat
  | "mao" // Zhongshan (Mao) suit: turn-down collar, four pockets
  // ---- Qing court (12 Cixi) ----
  | "manchu" // Manchu court lady's long robe: wide diagonal border (trim), roundels, striped wave hem
  | "dress"; // western long dress: high lace collar, button front, waist sash (trim)
export type BeanMood = "calm" | "smug" | "angry" | "happy" | "surprised" | "worried" | "stern" | "sly";
export type BeanProp = "spear" | "musket" | "cane" | "tracts" | "sword" | "seal" | "brush" | "scroll" | "book" | "flag" | "keg" | "hammer" | "lantern" | "shovel" | "pole" | "torch"
  | "rifle" | "smg" | "suitcase" | "papers" | "gunto" | "pickaxe" | "hoe" | "wateringcan" | "clipboard" | "dynamite" | "newspaper" | "flagMK" | "flagJP" | "flagSU" | "binoculars" | "sack" | "shell" | "pen" | "fish" | "trumpet" | "bottle" | "glass" | "none";

export interface BeanProps {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  hat?: BeanHat;
  hatColor?: string; // plate (kingwrap), plume, cap colour
  hatBand?: string; // band of a peaked / plumed cap
  hatStar?: string; // star on a peaked cap / field cap / pilotka / steel helmet
  glasses?: boolean; // round spectacles (Puyi)
  hair?: BeanHair;
  hairColor?: string;
  outfit?: BeanOutfit;
  coat?: string; // main costume colour
  trim?: string; // second colour
  badge?: string; // a character on the chest roundel (king/qsoldier/xiang)
  /** captain = trimmed full beard + moustache with a mouth in it; captainLong = the same, long and forked */
  beard?: "none" | "goatee" | "full" | "moustache" | "droopy" | "long" | "captain" | "captainLong" | "toothbrush";
  beardColor?: string;
  /** field glasses: worn on the chest by a strap, or held to the eyes with both hands (hides the eyes) */
  glass?: "chest" | "eyes";
  /** officer's shoulder boards in this colour (uniform) */
  boards?: string;
  mood?: BeanMood;
  leftArm?: number; // degrees: 0 = hanging, 90 = straight out, 160 = up
  rightArm?: number;
  holdL?: BeanProp;
  holdR?: BeanProp;
  /** a drawing of the story held in the right hand, instead of a kit prop */
  holdNode?: (x: number, y: number) => React.ReactNode;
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

const LONG: BeanOutfit[] = ["gown", "dragon", "king", "official", "deel", "greatcoat", "qipao", "labcoat", "manchu", "dress"];
const bodyPath = (bottom: number, flare: number) => {
  const w = 62 + flare;
  return `M -44 -262 C -62 -262 -64 -238 -63 -212 L ${-w} ${bottom - 34} C ${-w - 2} ${bottom - 6} -42 ${bottom} 0 ${bottom} C 42 ${bottom} ${w + 2} ${bottom - 6} ${w} ${bottom - 34} L 63 -212 C 64 -238 62 -262 44 -262 Z`;
};

const handAt = (side: -1 | 1, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: side * (SH.x + Math.sin(a) * ARM), y: SH.y + Math.cos(a) * ARM };
};

const starPath = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${i ? "L" : "M"} ${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ") + " Z";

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
    case "rifle": // bolt-action rifle with bayonet, held upright at the side
      return (
        <g {...s} transform={`rotate(${side * -10} ${x} ${y})`}>
          <path d={`M ${x - 8} ${y + 30} L ${x - 4} ${y - 200} L ${x + 4} ${y - 200} L ${x + 8} ${y + 30} Q ${x + 14} ${y + 84} ${x} ${y + 94} Q ${x - 14} ${y + 84} ${x - 8} ${y + 30} Z`} fill="#8a5a2b" />
          <line x1={x} y1={y - 198} x2={x} y2={y - 90} stroke="#4d555d" strokeWidth={5} />
          <path d={`M ${x - 3} ${y - 198} L ${x} ${y - 270} L ${x + 3} ${y - 198} Z`} fill="#cfd6dc" strokeWidth={3} />
        </g>
      );
    case "smg": // Soviet submachine gun with a drum magazine, held across the body
      return (
        <g {...s} transform={`rotate(${side * -35} ${x} ${y})`}>
          <path d={`M ${x - 70} ${y - 8} L ${x - 20} ${y - 10} L ${x - 20} ${y + 12} L ${x - 64} ${y + 22} Z`} fill="#8a5a2b" />
          <rect x={x - 22} y={y - 14} width={80} height={20} rx={4} fill="#3d4349" />
          <rect x={x + 56} y={y - 8} width={44} height={9} rx={3} fill="#2a2e33" />
          <circle cx={x + 10} cy={y + 24} r={20} fill="#3d4349" />
        </g>
      );
    case "binoculars": // held up near the hand (raise the arm to ~150 to bring them to the eyes)
      return (
        <g {...s}>
          {[-16, 16].map((k) => <rect key={k} x={x + k - 13} y={y - 50} width={26} height={44} rx={8} fill="#2a2a30" />)}
          <rect x={x - 6} y={y - 40} width={12} height={16} fill="#4a4a52" strokeWidth={3} />
          {[-16, 16].map((k) => <ellipse key={k} cx={x + k} cy={y - 50} rx={11} ry={5} fill="#8fb4d8" strokeWidth={3} />)}
        </g>
      );
    case "sack": // a coal sack riding on the shoulder beside the head (raise that arm to ~125)
      return (
        <g {...s}>
          <path d={`M ${x - side * 62} ${y + 62} Q ${x - side * 78} ${y - 40} ${x - side * 26} ${y - 78} Q ${x + side * 34} ${y - 84} ${x + side * 44} ${y - 20} Q ${x + side * 50} ${y + 44} ${x + side * 6} ${y + 66} Q ${x - side * 30} ${y + 76} ${x - side * 62} ${y + 62} Z`} fill="#a08a5c" />
          <path d={`M ${x - side * 34} ${y - 76} L ${x - side * 44} ${y - 104} L ${x - side * 4} ${y - 106} L ${x - side * 2} ${y - 80} Z`} fill="#8a7650" />
          <path d={`M ${x + side * 6} ${y - 50} Q ${x + side * 22} ${y - 30} ${x + side * 22} ${y - 4} M ${x - side * 6} ${y + 34} Q ${x + side * 12} ${y + 40} ${x + side * 24} ${y + 30}`} fill="none" stroke="#6a5834" strokeWidth={4} />
        </g>
      );
    case "shell": // a naval shell carried upright on the forearm (arm ~60)
      return (
        <g {...s}>
          <path d={`M ${x - 20} ${y + 40} L ${x - 20} ${y - 50} Q ${x - 18} ${y - 92} ${x} ${y - 116} Q ${x + 18} ${y - 92} ${x + 20} ${y - 50} L ${x + 20} ${y + 40} Z`} fill="#d8b04a" />
          <path d={`M ${x - 19} ${y - 62} Q ${x - 16} ${y - 94} ${x} ${y - 116} Q ${x + 16} ${y - 94} ${x + 19} ${y - 62} Z`} fill="#4a4f58" />
          <rect x={x - 22} y={y + 18} width={44} height={10} fill="#b2702e" strokeWidth={3} />
        </g>
      );
    case "fish": // a wicker basket of fish hanging from the hand
      return (
        <g {...s}>
          {[-24, 0, 24].map((k) => <path key={k} d={`M ${x + k - 9} ${y + 44} L ${x + k - 6} ${y + 14} L ${x + k - 15} ${y - 2} L ${x + k} ${y + 6} L ${x + k + 15} ${y - 2} L ${x + k + 6} ${y + 14} L ${x + k + 9} ${y + 44} Z`} fill="#a9c4d6" strokeWidth={3} />)}
          <path d={`M ${x - 42} ${y + 36} Q ${x} ${y - 48} ${x + 42} ${y + 36}`} fill="none" stroke="#8a5a2b" strokeWidth={7} />
          <path d={`M ${x - 48} ${y + 36} L ${x + 48} ${y + 36} L ${x + 38} ${y + 92} L ${x - 38} ${y + 92} Z`} fill="#d9a85a" />
          {[52, 70].map((k) => <line key={k} x1={x - 42} y1={y + k} x2={x + 42} y2={y + k} stroke="#a87a34" strokeWidth={4} />)}
        </g>
      );
    case "trumpet": // a bandsman's trumpet, bell pointing away from the body (raise the arm to ~120 to play)
      return (
        <g {...s} transform={`translate(${x} ${y}) scale(${side} 1) rotate(-8)`}>
          <path d="M -52 -6 H 58 Q 78 -8 92 -30 V 30 Q 78 8 58 6 H -52 Z" fill="#f0c23a" />
          <path d="M -34 6 Q -46 6 -46 18 Q -46 30 -34 30 H 34 Q 46 30 46 18 Q 46 6 34 6" fill="none" stroke={INK} strokeWidth={12} />
          <path d="M -34 6 Q -46 6 -46 18 Q -46 30 -34 30 H 34 Q 46 30 46 18 Q 46 6 34 6" fill="none" stroke="#f0c23a" strokeWidth={5} />
          {[-16, 0, 16].map((k) => <rect key={k} x={k - 5} y={-22} width={10} height={46} rx={3} fill="#ffe08a" strokeWidth={3} />)}
          <path d="M -52 -10 L -66 -13 V 13 L -52 10 Z" fill="#ffe08a" strokeWidth={3.5} />
        </g>
      );
    case "bottle": // the Molotov cocktail: brown bottle, two storm matches bound to the side
      return (
        <g {...s}>
          <path d={`M ${x - 17} ${y + 34} V ${y - 24} Q ${x - 17} ${y - 40} ${x - 7} ${y - 48} V ${y - 74} H ${x + 7} V ${y - 48} Q ${x + 17} ${y - 40} ${x + 17} ${y - 24} V ${y + 34} Z`} fill="#8a4a1c" />
          <rect x={x - 9} y={y - 84} width={18} height={12} rx={2} fill="#d8c08a" strokeWidth={3} />
          {[0, 9].map((k) => <g key={k}><line x1={x + side * (20 + k)} y1={y + 26} x2={x + side * (20 + k)} y2={y - 34} stroke="#e8d8b0" strokeWidth={6} /><line x1={x + side * (20 + k)} y1={y - 34} x2={x + side * (20 + k)} y2={y - 46} stroke={P.crimson} strokeWidth={8} /></g>)}
          <path d={`M ${x - 19} ${y - 6} H ${x + side * 30} M ${x - 19} ${y + 16} H ${x + side * 30}`} stroke="#3a3a40" strokeWidth={4} />
        </g>
      );
    case "glass": // a small glass raised for a toast
      return (
        <g {...s}>
          <path d={`M ${x - 13} ${y - 50} L ${x + 13} ${y - 50} L ${x + 8} ${y - 14} L ${x - 8} ${y - 14} Z`} fill="#f4fbff" strokeWidth={3.5} />
          <path d={`M ${x - 11} ${y - 40} L ${x + 11} ${y - 40} L ${x + 8} ${y - 16} L ${x - 8} ${y - 16} Z`} fill="#f3d27a" stroke="none" />
          <path d={`M ${x} ${y - 14} V ${y + 6} M ${x - 11} ${y + 7} H ${x + 11}`} strokeWidth={4} />
        </g>
      );
    case "pen": // a dip pen, nib down on the paper
      return (
        <g {...s}>
          <line x1={x - side * 6} y1={y + 16} x2={x + side * 26} y2={y - 62} stroke="#7a4a22" strokeWidth={7} />
          <path d={`M ${x - side * 2} ${y + 10} L ${x - side * 13} ${y + 32} L ${x - side * 10} ${y + 8} Z`} fill="#6d757d" strokeWidth={3} />
        </g>
      );
    case "suitcase":
      return (
        <g {...s}>
          <path d={`M ${x - 14} ${y + 4} Q ${x - 14} ${y - 12} ${x} ${y - 12} Q ${x + 14} ${y - 12} ${x + 14} ${y + 4}`} fill="none" strokeWidth={5} />
          <rect x={x - 48} y={y + 4} width={96} height={68} rx={8} fill="#8a4a24" />
          <line x1={x - 48} y1={y + 24} x2={x + 48} y2={y + 24} stroke="#5a2e14" strokeWidth={4} />
          {[-30, 30].map((k) => <rect key={k} x={x + k - 5} y={y + 2} width={10} height={14} fill={P.gold} strokeWidth={2.5} />)}
        </g>
      );
    case "papers":
      return (
        <g {...s}>
          <rect x={x - 6} y={y - 70} width={60} height={80} rx={3} fill="#fbf6e6" transform={`rotate(${side * 8} ${x} ${y})`} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={x + 4} y1={y - 54 + i * 14} x2={x + 42} y2={y - 54 + i * 14} stroke="#9a8a6a" strokeWidth={3} transform={`rotate(${side * 8} ${x} ${y})`} />)}
          <circle cx={x + 34} cy={y - 4} r={8} fill={P.crimson} strokeWidth={2.5} transform={`rotate(${side * 8} ${x} ${y})`} />
        </g>
      );
    case "gunto": // Japanese officer's sword, sheathed, held upright
      return (
        <g {...s}>
          <path d={`M ${x - 4} ${y - 16} Q ${x - 10} ${y - 120} ${x + side * 10} ${y - 210} L ${x + side * 18} ${y - 206} Q ${x + 6} ${y - 120} ${x + 6} ${y - 16} Z`} fill="#24211f" />
          <ellipse cx={x + 1} cy={y - 14} rx={16} ry={6} fill={P.gold} strokeWidth={3} />
          <rect x={x - 5} y={y - 10} width={11} height={34} rx={3} fill="#e9dcc0" />
        </g>
      );
    case "pickaxe":
      return (
        <g {...s}>
          <line x1={x} y1={y + 30} x2={x + side * 8} y2={y - 140} stroke="#7a4a22" strokeWidth={9} />
          <path d={`M ${x + side * 8 - 70} ${y - 120} Q ${x + side * 8} ${y - 160} ${x + side * 8 + 70} ${y - 120} Q ${x + side * 8} ${y - 146} ${x + side * 8 - 70} ${y - 120} Z`} fill="#6d757d" />
        </g>
      );
    case "hoe":
      return (
        <g {...s}>
          <line x1={x} y1={y + 70} x2={x + side * 6} y2={y - 200} stroke="#7a4a22" strokeWidth={8} />
          <path d={`M ${x + side * 6} ${y - 196} L ${x + side * 52} ${y - 182} L ${x + side * 48} ${y - 150} L ${x + side * 8} ${y - 168} Z`} fill="#6d757d" />
        </g>
      );
    case "wateringcan":
      return (
        <g {...s}>
          <path d={`M ${x - 10} ${y - 6} Q ${x} ${y - 30} ${x + 30} ${y - 6}`} fill="none" strokeWidth={5} />
          <path d={`M ${x - 30} ${y} L ${x + 40} ${y} L ${x + 34} ${y + 64} L ${x - 24} ${y + 64} Z`} fill="#3f8a5a" />
          <path d={`M ${x + 36} ${y + 40} L ${x + side * 90 + (side < 0 ? 76 : 0)} ${y + 6}`} fill="none" stroke="#3f8a5a" strokeWidth={9} />
        </g>
      );
    case "clipboard":
      return (
        <g {...s}>
          <rect x={x - 4} y={y - 64} width={56} height={74} rx={4} fill="#9a6a3a" />
          <rect x={x + 2} y={y - 54} width={44} height={58} fill="#fbf6e6" strokeWidth={3} />
          <rect x={x + 14} y={y - 70} width={20} height={10} rx={3} fill="#8a8f96" strokeWidth={3} />
          {[0, 1, 2].map((i) => <line key={i} x1={x + 8} y1={y - 40 + i * 14} x2={x + 38} y2={y - 40 + i * 14} stroke="#9a8a6a" strokeWidth={3} />)}
        </g>
      );
    case "dynamite":
      return (
        <g {...s}>
          {[-14, 0, 14].map((k) => <rect key={k} x={x + k - 7} y={y - 46} width={14} height={56} rx={5} fill="#c8323a" />)}
          <rect x={x - 24} y={y - 26} width={48} height={8} fill="#3a2a1c" strokeWidth={2.5} />
          <path d={`M ${x} ${y - 46} Q ${x + 10} ${y - 70} ${x + 26} ${y - 74}`} fill="none" stroke="#3a2a1c" strokeWidth={4} />
        </g>
      );
    case "newspaper":
      return (
        <g {...s}>
          <rect x={x - 10} y={y - 76} width={70} height={90} rx={2} fill="#f1ece0" />
          <rect x={x - 2} y={y - 68} width={54} height={14} fill="#2a2420" strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={x - 2} y1={y - 44 + i * 13} x2={x + 52} y2={y - 44 + i * 13} stroke="#8a8478" strokeWidth={3} />)}
        </g>
      );
    case "flagMK": // Manchukuo state flag: yellow field, four stripes in the upper corner
    case "flagJP":
    case "flagSU": {
      const fx = (k: number) => x + side * k;
      const field = kind === "flagMK" ? "#f2c41f" : kind === "flagJP" ? "#fbfaf6" : "#c8282e";
      return (
        <g {...s}>
          <line x1={x} y1={y + 110} x2={x} y2={y - 320} stroke="#7a4a22" strokeWidth={8} />
          <rect x={Math.min(fx(0), fx(150))} y={y - 316} width={150} height={100} fill={field} />
          {kind === "flagMK" &&
            ["#d1262c", "#2a55b8", "#fbfaf6", "#1a1a1a"].map((c, i) => (
              <rect key={c} x={Math.min(fx(0), fx(56))} y={y - 316 + i * 12} width={56} height={12} fill={c} stroke="none" />
            ))}
          {kind === "flagJP" && <circle cx={fx(75)} cy={y - 266} r={28} fill="#c8282e" stroke="none" />}
          {kind === "flagSU" && <path d={starPath(fx(28), y - 292, 13)} fill={P.gold} stroke="none" />}
          <rect x={Math.min(fx(0), fx(150))} y={y - 316} width={150} height={100} fill="none" />
        </g>
      );
    }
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
  if (hair === "bob") return <path {...s} fill={c} d={`M -90 -330 Q -104 -262 -84 -238 Q -40 -250 0 -246 Q 40 -250 84 -238 Q 104 -262 90 -330 Z`} />;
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
  if (hair === "shorn") return <g {...s} strokeWidth={4}>{[[-62, 30, -24], [-34, 10, -12], [2, 2, 4], [34, 8, 14], [60, 28, 26]].map(([x, y, r]) => <path key={x} transform={`translate(${x} ${top + y}) rotate(${r})`} d="M -13 8 L -9 -12 L -3 2 L 2 -17 L 6 2 L 12 -9 L 14 8 Z" fill={c} />)}</g>;
  if (hair === "fringe")
    return <path {...s} fill={c} d={`M -79 -296 Q -91 -340 -70 -367 Q -52 -372 -54 -356 Q -62 -346 -64 -326 Q -66 -306 -79 -296 Z M 79 -296 Q 91 -340 70 -367 Q 52 -372 54 -356 Q 62 -346 64 -326 Q 66 -306 79 -296 Z`} />;
  if (hair === "western")
    return <path {...s} fill={c} d={`M -80 -318 Q -80 ${top - 8} 0 ${top - 10} Q 82 ${top - 6} 80 -318 Q 70 -356 20 -366 Q -10 -350 -60 -350 Q -76 -340 -80 -318 Z`} />;
  if (hair === "bob")
    // 1930s waved bob: side parting, a wave over the brow
    return (
      <g {...s}>
        <path fill={c} d={`M -88 -296 Q -92 ${top - 8} 0 ${top - 10} Q 92 ${top - 8} 88 -296 Q 84 -352 44 -372 Q 10 -356 -30 -370 Q -70 -368 -88 -296 Z`} />
        <path d={`M -34 -376 Q -14 -366 2 -374`} fill="none" stroke={shade(c, 0.25)} strokeWidth={4} />
      </g>
    );
  if (hair === "parted")
    return (
      <g {...s}>
        <path fill={c} d={`M -80 -320 Q -80 ${top - 8} 0 ${top - 10} Q 82 ${top - 6} 80 -320 Q 74 -348 34 -360 Q 0 -352 -36 -362 Q -70 -350 -80 -320 Z`} />
        <path d={`M -30 ${top - 6} Q -26 -370 -20 -360`} fill="none" stroke={shade(c, 0.3)} strokeWidth={4} />
      </g>
    );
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
const Hat: React.FC<{ hat: BeanHat; c?: string; band?: string; star?: string }> = ({ hat, c, band, star }) => {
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
    case "peaked":
      return (
        <g {...s}>
          <path d={`M -80 ${top + 40} L -100 ${top - 16} Q 0 ${top - 50} 100 ${top - 16} L 80 ${top + 40} Z`} fill={c ?? "#8f8150"} />
          <path d={`M -84 ${top + 14} L 84 ${top + 14} L 80 ${top + 40} L -80 ${top + 40} Z`} fill={band ?? P.crimson} />
          <path d={`M -78 ${top + 38} Q 0 ${top + 74} 78 ${top + 38} Q 0 ${top + 48} -78 ${top + 38} Z`} fill="#141414" />
          {star !== "none" && <path d={starPath(0, top + 26, 11)} fill={star ?? P.gold} strokeWidth={2.5} />}
        </g>
      );
    case "budenovka": {
      const k = c ?? "#8a8a5e";
      return (
        <g {...s}>
          <path d={`M -86 ${top + 44} Q -90 ${top - 22} -34 ${top - 46} Q -10 ${top - 62} 0 ${top - 104} Q 10 ${top - 62} 34 ${top - 46} Q 90 ${top - 22} 86 ${top + 44} Q 0 ${top + 26} -86 ${top + 44} Z`} fill={k} />
          <path d={`M 0 ${top - 92} V ${top + 24} M -44 ${top - 38} Q -34 ${top} -40 ${top + 34} M 44 ${top - 38} Q 34 ${top} 40 ${top + 34}`} fill="none" stroke={shade(k, -0.3)} strokeWidth={3.5} />
          <path d={`M -90 ${top + 46} Q -92 ${top + 6} -58 ${top + 8} L -50 ${top + 36} Z M 90 ${top + 46} Q 92 ${top + 6} 58 ${top + 8} L 50 ${top + 36} Z`} fill={shade(k, -0.12)} strokeWidth={4} />
          <path d={`M -60 ${top + 36} Q 0 ${top + 62} 60 ${top + 36} Q 0 ${top + 26} -60 ${top + 36} Z`} fill={shade(k, -0.25)} strokeWidth={4} />
          <path d={starPath(0, top - 6, 22)} fill={star ?? "#d6262c"} strokeWidth={3.5} />
        </g>
      );
    }
    case "finncap": {
      const k = c ?? "#8b919a";
      return (
        <g {...s}>
          <path d={`M -84 ${top + 40} L -88 ${top - 14} Q -40 ${top - 44} 0 ${top - 34} Q 40 ${top - 44} 88 ${top - 14} L 84 ${top + 40} Q 0 ${top + 24} -84 ${top + 40} Z`} fill={k} />
          <path d={`M -86 ${top + 12} Q 0 ${top - 6} 86 ${top + 12}`} fill="none" stroke={shade(k, -0.3)} strokeWidth={4} />
          <path d={`M -62 ${top + 34} Q 0 ${top + 62} 62 ${top + 34} Q 0 ${top + 42} -62 ${top + 34} Z`} fill={shade(k, -0.35)} />
          <circle cx={0} cy={top - 14} r={11} fill="#fff" strokeWidth={3} /><circle cx={0} cy={top - 14} r={5} fill="#1f5fb0" stroke="none" />
        </g>
      );
    }
    case "nisselue": {
      const k = c ?? "#d8232f";
      return (
        <g {...s}>
          <path d={`M -84 ${top + 40} Q -86 ${top - 26} -34 ${top - 62} Q 12 ${top - 104} 74 ${top - 84} Q 104 ${top - 70} 110 ${top - 34} Q 84 ${top - 46} 62 ${top - 32} Q 86 ${top - 4} 84 ${top + 40} Z`} fill={k} />
          {[-44, -8, 28].map((x) => <path key={x} d={`M ${x} ${top + 8} Q ${x + 6} ${top - 30} ${x + 30} ${top - 54}`} fill="none" stroke={shade(k, -0.22)} strokeWidth={4} />)}
          <path d={`M -90 ${top + 46} Q 0 ${top + 18} 90 ${top + 46} L 86 ${top + 14} Q 0 ${top - 12} -86 ${top + 14} Z`} fill={shade(k, -0.14)} />
          {[-64, -40, -14, 12, 38, 64].map((x) => <path key={x} d={`M ${x} ${top + 8 + Math.abs(x) * 0.08} V ${top + 30 + Math.abs(x) * 0.12}`} stroke={shade(k, -0.4)} strokeWidth={3} />)}
          <path d={`M 110 ${top - 36} L 98 ${top + 6} M 110 ${top - 36} L 112 ${top + 12} M 110 ${top - 36} L 126 ${top + 4}`} stroke={k} strokeWidth={9} />
          <circle cx={110} cy={top - 36} r={10} fill={shade(k, -0.14)} />
        </g>
      );
    }
    case "hood": {
      const k = c ?? "#fbfcff";
      return (
        <g {...s}>
          <path fillRule="evenodd" d={`M 0 ${top - 34} Q -106 ${top - 26} -104 ${top + 84} Q -100 ${top + 160} -62 ${top + 176} Q 0 ${top + 190} 62 ${top + 176} Q 100 ${top + 160} 104 ${top + 84} Q 106 ${top - 26} 0 ${top - 34} Z M 0 ${top + 26} Q 72 ${top + 28} 70 ${top + 92} Q 66 ${top + 146} 0 ${top + 148} Q -66 ${top + 146} -70 ${top + 92} Q -72 ${top + 28} 0 ${top + 26} Z`} fill={k} />
          <path d={`M -84 ${top + 56} Q -84 ${top - 4} -36 ${top - 14} M 78 ${top + 150} Q 92 ${top + 120} 90 ${top + 84}`} fill="none" stroke={shade(k, -0.16)} strokeWidth={5} />
        </g>
      );
    }
    case "beret":
      return (
        <g {...s}>
          <path d={`M -80 ${top + 36} Q -112 ${top - 8} -60 ${top - 34} Q 10 ${top - 60} 74 ${top - 22} Q 96 ${top + 4} 80 ${top + 34} Q 0 ${top + 18} -80 ${top + 36} Z`} fill={c ?? "#1f1d22"} />
          <path d={`M -80 ${top + 36} Q 0 ${top + 18} 80 ${top + 34}`} fill="none" stroke={shade(c ?? "#1f1d22", 0.25)} strokeWidth={5} />
          {star !== "none" && <path d={starPath(12, top + 2, 13)} fill={star ?? P.gold} strokeWidth={2.5} />}
        </g>
      );
    case "fieldcap":
      return (
        <g {...s}>
          <path d={`M -84 ${top + 44} Q -88 ${top - 22} 0 ${top - 28} Q 88 ${top - 22} 84 ${top + 44} Q 0 ${top + 28} -84 ${top + 44} Z`} fill={c ?? "#a08f5a"} />
          <path d={`M 0 ${top - 26} L 0 ${top + 24}`} fill="none" stroke={shade(c ?? "#a08f5a", -0.25)} strokeWidth={3} />
          <path d={`M -64 ${top + 38} Q 0 ${top + 64} 64 ${top + 38} Q 0 ${top + 44} -64 ${top + 38} Z`} fill={shade(c ?? "#a08f5a", -0.3)} />
          {star !== "none" && <path d={starPath(0, top + 18, 10)} fill={star ?? P.gold} strokeWidth={2.5} />}
        </g>
      );
    case "pilotka":
      return (
        <g {...s}>
          <path d={`M -78 ${top + 34} L -66 ${top - 12} Q 0 ${top - 30} 70 ${top - 20} L 80 ${top + 34} Q 0 ${top + 20} -78 ${top + 34} Z`} fill={c ?? "#7d8448"} />
          <path d={`M -74 ${top + 12} Q 0 ${top + 2} 76 ${top + 10}`} fill="none" stroke={shade(c ?? "#7d8448", -0.3)} strokeWidth={4} />
          {star !== "none" && <path d={starPath(-34, top + 22, 11)} fill={star ?? "#d6262c"} strokeWidth={2.5} />}
        </g>
      );
    case "steel":
      return (
        <g {...s}>
          <path d={`M -92 ${top + 42} Q -94 ${top - 48} 0 ${top - 52} Q 94 ${top - 48} 92 ${top + 42} Q 0 ${top + 26} -92 ${top + 42} Z`} fill={c ?? "#5f6b3a"} />
          <path d={`M -90 ${top + 32} Q 0 ${top + 14} 90 ${top + 32}`} fill="none" stroke={shade(c ?? "#5f6b3a", -0.3)} strokeWidth={5} />
          <ellipse cx={-34} cy={top - 22} rx={20} ry={10} fill="#fff" opacity={0.18} stroke="none" />
          {star && <path d={starPath(0, top + 2, 12)} fill={star} strokeWidth={2.5} />}
        </g>
      );
    case "plumed":
      return (
        <g {...s}>
          {[-14, 0, 14].map((k) => (
            <path key={k} d={`M ${k - 8} ${top - 30} Q ${k * 3 - 30} ${top - 110} ${k * 2} ${top - 150} Q ${k * 3 + 24} ${top - 104} ${k + 8} ${top - 30} Z`} fill="#fbfaf6" strokeWidth={3.5} />
          ))}
          <path d={`M -72 ${top + 38} L -78 ${top - 30} Q 0 ${top - 44} 78 ${top - 30} L 72 ${top + 38} Z`} fill={c ?? "#1c2547"} />
          <path d={`M -76 ${top + 12} L 76 ${top + 12} L 74 ${top + 38} L -74 ${top + 38} Z`} fill={band ?? P.gold} />
          <path d={`M -74 ${top + 36} Q 0 ${top + 70} 74 ${top + 36} Q 0 ${top + 46} -74 ${top + 36} Z`} fill="#141414" />
          <circle cx={0} cy={top - 6} r={13} fill={P.gold} strokeWidth={3} />
          <circle cx={0} cy={top - 6} r={5} fill={P.crimson} stroke="none" />
        </g>
      );
    case "fedora":
      return (
        <g {...s}>
          <ellipse cx={0} cy={top + 26} rx={122} ry={20} fill={c ?? "#5a5048"} />
          <path d={`M -66 ${top + 24} Q -72 ${top - 40} -20 ${top - 44} Q 0 ${top - 30} 20 ${top - 44} Q 72 ${top - 40} 66 ${top + 24} Z`} fill={c ?? "#5a5048"} />
          <path d={`M -68 ${top + 6} Q 0 ${top - 4} 68 ${top + 6} L 67 ${top + 22} Q 0 ${top + 12} -67 ${top + 22} Z`} fill={band ?? "#24211f"} />
        </g>
      );
    case "scarf":
      return (
        <g {...s}>
          <path d={`M -88 ${top + 44} Q -94 ${top - 28} 0 ${top - 32} Q 94 ${top - 28} 88 ${top + 44} Q 0 ${top + 22} -88 ${top + 44} Z`} fill={c ?? "#d65a4a"} />
          {[-50, -10, 30, 64].map((xx, i) => <circle key={xx} cx={xx} cy={top + (i % 2 ? 2 : 18)} r={5} fill="#fbfaf6" stroke="none" />)}
          <path d={`M 82 ${top + 30} L 124 ${top + 8} L 118 ${top + 44} Z M 82 ${top + 30} L 116 ${top + 62} L 96 ${top + 66} Z`} fill={shade(c ?? "#d65a4a", -0.15)} />
        </g>
      );
    case "turban": {
      const tc = c ?? "#e9e2cc";
      return (
        <g {...s}>
          <path d={`M -86 ${top + 44} Q -96 ${top - 30} 0 ${top - 40} Q 96 ${top - 30} 86 ${top + 44} Q 0 ${top + 24} -86 ${top + 44} Z`} fill={tc} />
          {[0, 1, 2].map((k) => <path key={k} d={`M -84 ${top + 30 - k * 22} Q -10 ${top + 2 - k * 26} 70 ${top - 22 - k * 8}`} fill="none" stroke={shade(tc, -0.25)} strokeWidth={4} />)}
          <path d={`M -8 ${top - 38} Q -20 ${top - 70} 6 ${top - 78} Q 24 ${top - 64} 12 ${top - 38} Z`} fill={shade(tc, -0.1)} />
        </g>
      );
    }
    case "campaign":
      return (
        <g {...s}>
          <ellipse cx={0} cy={top + 24} rx={132} ry={22} fill={c ?? "#8a7448"} />
          <path d={`M -62 ${top + 22} L -40 ${top - 50} L 0 ${top - 30} L 40 ${top - 50} L 62 ${top + 22} Z`} fill={c ?? "#8a7448"} />
          <path d={`M -64 ${top + 6} L 64 ${top + 6} L 63 ${top + 20} L -63 ${top + 20} Z`} fill={band ?? "#3a2e1e"} />
        </g>
      );
    case "pickel":
      return (
        <g {...s}>
          <path d={`M -6 ${top - 52} L 0 ${top - 104} L 6 ${top - 52} Z`} fill={P.gold} />
          <rect x={-16} y={top - 56} width={32} height={12} rx={4} fill={P.gold} />
          <path d={`M -82 ${top + 40} Q -86 ${top - 46} 0 ${top - 50} Q 86 ${top - 46} 82 ${top + 40} Q 0 ${top + 22} -82 ${top + 40} Z`} fill={c ?? "#1c1a1a"} />
          <path d={`M -20 ${top + 20} L 0 ${top - 18} L 20 ${top + 20} Q 0 ${top + 12} -20 ${top + 20} Z`} fill={P.gold} strokeWidth={3} />
          <path d={`M -74 ${top + 38} Q 0 ${top + 70} 74 ${top + 38} Q 0 ${top + 46} -74 ${top + 38} Z`} fill="#141414" />
        </g>
      );
    case "bachi":
      return (
        <g {...s}>
          <path d={`M -76 ${top + 34} Q -84 ${top - 22} 0 ${top - 26} Q 84 ${top - 22} 76 ${top + 34} Q 0 ${top + 22} -76 ${top + 34} Z`} fill={c ?? "#1f2a4a"} />
          <rect x={-78} y={top + 14} width={156} height={18} fill="#141414" strokeWidth={4} />
          <circle cx={0} cy={top - 30} r={17} fill={band ?? P.crimson} />
        </g>
      );
    case "beskoz":
      return (
        <g {...s}>
          {/* ribbons trailing behind the head */}
          <path d={`M 66 ${top + 30} Q 104 ${top + 80} 96 ${top + 150} L 84 ${top + 146} Q 90 ${top + 86} 56 ${top + 36} Z`} fill="#141414" strokeWidth={3} />
          <path d={`M 76 ${top + 28} Q 126 ${top + 70} 124 ${top + 136} L 112 ${top + 134} Q 112 ${top + 76} 66 ${top + 34} Z`} fill="#141414" strokeWidth={3} />
          <path d={`M -96 ${top + 4} Q 0 ${top - 34} 96 ${top + 4} Q 98 ${top + 16} 80 ${top + 20} L -80 ${top + 20} Q -98 ${top + 16} -96 ${top + 4} Z`} fill={c ?? "#fbfaf6"} />
          <path d={`M -80 ${top + 18} L 80 ${top + 18} L 76 ${top + 42} L -76 ${top + 42} Z`} fill="#141414" strokeWidth={4} />
          <path d={`M -54 ${top + 30} L 54 ${top + 30}`} stroke={band ?? P.gold} strokeWidth={3} strokeDasharray="6 5" />
        </g>
      );
    case "souwester":
      return (
        <g {...s} transform="translate(0 -20)">
          <path d={`M -112 ${top + 52} Q -120 ${top + 92} -94 ${top + 104} Q -60 ${top + 66} 0 ${top + 60} Q 60 ${top + 66} 104 ${top + 112} Q 128 ${top + 96} 116 ${top + 50} Q 0 ${top + 22} -112 ${top + 52} Z`} fill={shade(c ?? "#f0c231", -0.08)} />
          <path d={`M -74 ${top + 50} Q -80 ${top - 24} 0 ${top - 28} Q 80 ${top - 24} 74 ${top + 50} Q 0 ${top + 36} -74 ${top + 50} Z`} fill={c ?? "#f0c231"} />
          <path d={`M -40 ${top + 40} Q -38 ${top - 6} 0 ${top - 12}`} fill="none" stroke={shade(c ?? "#f0c231", -0.25)} strokeWidth={3} />
        </g>
      );
    case "veil":
      return (
        <g {...s}>
          <path d={`M -96 ${top + 150} Q -112 ${top - 34} 0 ${top - 40} Q 112 ${top - 34} 96 ${top + 150} L 74 ${top + 150} Q 84 ${top + 30} 0 ${top + 22} Q -84 ${top + 30} -74 ${top + 150} Z`} fill={c ?? "#2a2a3a"} />
          <path d={`M -78 ${top + 40} Q 0 ${top + 4} 78 ${top + 40} L 74 ${top + 54} Q 0 ${top + 20} -74 ${top + 54} Z`} fill="#fbfaf6" />
        </g>
      );
    case "sultan": {
      const tc = "#f6f2e6";
      return (
        <g {...s}>
          <path d={`M -98 ${top + 46} Q -134 ${top - 62} 0 ${top - 98} Q 134 ${top - 62} 98 ${top + 46} Q 0 ${top + 26} -98 ${top + 46} Z`} fill={tc} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${-84 + k * 12} ${top + 14 - k * 28} Q 0 ${top - 12 - k * 32} ${84 - k * 12} ${top + 14 - k * 28}`} fill="none" stroke={shade(tc, -0.22)} strokeWidth={4} />)}
          <path d={`M -30 ${top - 84} Q 0 ${top - 128} 30 ${top - 84} Z`} fill={c ?? P.crimson} />
          <path d={`M 6 ${top - 40} Q 34 ${top - 112} 70 ${top - 150} Q 46 ${top - 92} 18 ${top - 36} Z`} fill={band ?? "#fbfaf6"} />
          <circle cx={4} cy={top - 30} r={15} fill={P.gold} />
          <circle cx={4} cy={top - 30} r={7} fill={P.crimson} />
        </g>
      );
    }
    case "bork":
      return (
        <g {...s}>
          <path d={`M 64 ${top + 40} L 54 ${top - 112} Q 0 ${top - 150} -40 ${top - 122} Q -112 ${top - 72} -122 ${top + 150} L -94 ${top + 150} Q -82 ${top - 20} -44 ${top - 42} L -64 ${top + 40} Z`} fill={c ?? "#f4f1e6"} />
          <rect x={-72} y={top + 12} width={144} height={30} rx={8} fill={P.gold} />
          <path d={`M -10 ${top + 14} L -14 ${top - 62} Q 0 ${top - 84} 14 ${top - 62} L 10 ${top + 14} Z`} fill={P.goldDeep} />
        </g>
      );
    case "fez":
      return (
        <g {...s}>
          <path d={`M -64 ${top + 38} L -50 ${top - 54} Q 0 ${top - 62} 50 ${top - 54} L 64 ${top + 38} Q 0 ${top + 24} -64 ${top + 38} Z`} fill={c ?? "#c8202a"} />
          <path d={`M 0 ${top - 58} Q -44 ${top - 42} -62 ${top + 14}`} fill="none" stroke="#1a1a1a" strokeWidth={7} />
        </g>
      );
    case "kalpak":
      return (
        <g {...s}>
          <path d={`M -74 ${top + 40} L -80 ${top - 58} Q 0 ${top - 78} 80 ${top - 58} L 74 ${top + 40} Q 0 ${top + 26} -74 ${top + 40} Z`} fill={c ?? "#3a3430"} />
          {[-50, -20, 10, 40].flatMap((xx) => [-30, 0].map((yy) => <path key={`${xx}${yy}`} d={`M ${xx} ${top + yy} q 8 -10 16 0`} fill="none" stroke={shade(c ?? "#3a3430", 0.25)} strokeWidth={3} />))}
        </g>
      );
    case "kalim":
      return (
        <g {...s}>
          <path d={`M -68 ${top + 40} L -64 ${top - 66} L 64 ${top - 66} L 68 ${top + 40} Q 0 ${top + 28} -68 ${top + 40} Z`} fill="#1f1d22" />
          <rect x={-80} y={top - 78} width={160} height={16} rx={4} fill="#1f1d22" />
        </g>
      );
    case "keffiyeh":
      return (
        <g {...s}>
          <path d={`M -100 ${top + 170} Q -120 ${top - 32} 0 ${top - 38} Q 120 ${top - 32} 100 ${top + 170} L 80 ${top + 170} Q 88 ${top + 34} 0 ${top + 26} Q -88 ${top + 34} -80 ${top + 170} Z`} fill={c ?? "#f4f1e6"} />
          <ellipse cx={0} cy={top} rx={86} ry={16} fill="none" stroke="#1a1a1a" strokeWidth={11} />
        </g>
      );
    case "kabalak":
      return (
        <g {...s}>
          <path d={`M -80 ${top + 40} Q -88 ${top - 52} 0 ${top - 60} Q 88 ${top - 52} 80 ${top + 40} Q 0 ${top + 24} -80 ${top + 40} Z`} fill={c ?? "#a8955f"} />
          {[0, 1, 2].map((k) => <path key={k} d={`M -80 ${top + 22 - k * 24} Q 0 ${top - 6 - k * 26} 80 ${top + 22 - k * 24}`} fill="none" stroke={shade(c ?? "#a8955f", -0.25)} strokeWidth={4} />)}
        </g>
      );
    case "byzcrown":
      return (
        <g {...s}>
          <path d={`M -76 ${top + 36} L -76 ${top - 10} Q 0 ${top - 92} 76 ${top - 10} L 76 ${top + 36} Q 0 ${top + 22} -76 ${top + 36} Z`} fill={P.gold} />
          <path d={`M -76 ${top + 36} Q 0 ${top + 22} 76 ${top + 36} L 76 ${top + 12} Q 0 ${top - 2} -76 ${top + 12} Z`} fill={P.goldDeep} />
          {[-46, 0, 46].map((xx) => <circle key={xx} cx={xx} cy={top + 22} r={8} fill={xx ? "#3a7ae0" : P.crimson} />)}
          <path d={`M 0 ${top - 70} L 0 ${top - 110} M -14 ${top - 96} L 14 ${top - 96}`} stroke={P.goldDeep} strokeWidth={8} />
          {[-1, 1].map((d) => <g key={d}><line x1={d * 72} y1={top + 36} x2={d * 80} y2={top + 110} stroke={P.goldDeep} strokeWidth={4} />{[60, 84, 108].map((yy) => <circle key={yy} cx={d * (74 + yy * 0.05)} cy={top + yy} r={6} fill="#fbfaf6" />)}</g>)}
        </g>
      );
    case "surgcap":
      return <path {...s} d={`M -82 ${top + 38} Q -86 ${top - 24} 0 ${top - 28} Q 86 ${top - 24} 82 ${top + 38} Q 0 ${top + 24} -82 ${top + 38} Z`} fill="#f2f3ef" />;
    case "manchu": {
      const fl = c ?? "#e0567a";
      return (
        <g {...s}>
          {/* hair swept up under the frame (visible at the temples) */}
          <path d={`M -84 ${top + 70} Q -86 ${top + 6} 0 ${top + 2} Q 86 ${top + 6} 84 ${top + 70} Q 60 ${top + 30} 0 ${top + 28} Q -60 ${top + 30} -84 ${top + 70} Z`} fill="#1f1a17" />
          {/* the stem rising from the crown and the wide flat wing */}
          <path d={`M -46 ${top + 18} L -58 ${top - 44} L 58 ${top - 44} L 46 ${top + 18} Z`} fill="#24201d" />
          <path d={`M -150 ${top - 40} Q -150 ${top - 92} -120 ${top - 96} L 120 ${top - 96} Q 150 ${top - 92} 150 ${top - 40} Q 0 ${top - 54} -150 ${top - 40} Z`} fill="#2a2522" />
          <path d={`M -126 ${top - 84} L 126 ${top - 84}`} fill="none" stroke="#4a423c" strokeWidth={3} />
          {/* flowers + a jewel in the middle */}
          {[-96, -60, 60, 96].map((xx, i) => (
            <g key={xx}>
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={xx + Math.cos((a * Math.PI) / 180) * 10} cy={top - 64 + Math.sin((a * Math.PI) / 180) * 10} r={8} fill={i % 3 ? fl : shade(fl, 0.3)} strokeWidth={2.5} />)}
              <circle cx={xx} cy={top - 64} r={5} fill={P.goldLight} strokeWidth={2} />
            </g>
          ))}
          <circle cx={0} cy={top - 64} r={14} fill={P.gold} />
          <circle cx={0} cy={top - 64} r={6} fill={P.crimson} strokeWidth={2.5} />
          {/* side tassel */}
          <line x1={140} y1={top - 44} x2={144} y2={top + 40} stroke={fl} strokeWidth={5} />
          <path d={`M 134 ${top + 36} L 154 ${top + 36} L 150 ${top + 70} L 138 ${top + 70} Z`} fill={fl} />
        </g>
      );
    }
    case "achcrown": {
      const g = c ?? P.gold;
      return (
        <g {...s}>
          <path d={`M -70 ${top + 40} L -70 ${top - 60} L -50 ${top - 60} L -50 ${top - 84} L -24 ${top - 84} L -24 ${top - 60} L 0 ${top - 60} L 0 ${top - 84} L 24 ${top - 84} L 24 ${top - 60} L 50 ${top - 60} L 50 ${top - 84} L 70 ${top - 84} L 70 ${top + 40} Q 0 ${top + 26} -70 ${top + 40} Z`} fill={g} />
          <path d={`M -70 ${top + 40} Q 0 ${top + 26} 70 ${top + 40} L 70 ${top + 18} Q 0 ${top + 4} -70 ${top + 18} Z`} fill={shade(g, -0.25)} />
          {[-36, 0, 36].map((xx) => <circle key={xx} cx={xx} cy={top - 22} r={8} fill={xx ? "#3a7ae0" : P.crimson} strokeWidth={2.5} />)}
        </g>
      );
    }
    case "tiara": {
      const f = c ?? "#c9a24a";
      return (
        <g {...s}>
          <path d={`M -88 ${top + 150} Q -104 ${top - 10} -40 ${top - 50} Q 10 ${top - 110} 40 ${top - 96} Q 20 ${top - 60} 70 ${top - 30} Q 104 ${top + 10} 88 ${top + 150} L 70 ${top + 150} Q 80 ${top + 40} 0 ${top + 30} Q -80 ${top + 40} -70 ${top + 150} Z`} fill={f} />
          <path d={`M -80 ${top + 34} Q 0 ${top + 14} 80 ${top + 34}`} fill="none" stroke={shade(f, -0.3)} strokeWidth={6} />
        </g>
      );
    }
    case "sascrown": {
      const globe = band ?? "#3a5ab8";
      return (
        <g {...s}>
          <circle cx={0} cy={top - 128} r={52} fill={globe} />
          <path d={`M -36 ${top - 160} Q 0 ${top - 140} 36 ${top - 160}`} fill="none" stroke={shade(globe, 0.3)} strokeWidth={5} />
          <path d={`M -62 ${top - 90} Q -120 ${top - 150} -150 ${top - 116} Q -110 ${top - 110} -70 ${top - 70} Z`} fill={P.gold} />
          <path d={`M 62 ${top - 90} Q 120 ${top - 150} 150 ${top - 116} Q 110 ${top - 110} 70 ${top - 70} Z`} fill={P.gold} />
          <path d={`M -76 ${top + 38} L -72 ${top - 66} L -46 ${top - 66} L -46 ${top - 86} L -18 ${top - 86} L -18 ${top - 66} L 18 ${top - 66} L 18 ${top - 86} L 46 ${top - 86} L 46 ${top - 66} L 72 ${top - 66} L 76 ${top + 38} Q 0 ${top + 24} -76 ${top + 38} Z`} fill={P.gold} />
          <path d={`M -14 ${top - 30} a 14 14 0 1 0 28 0 a 18 18 0 1 1 -28 0 Z`} fill={P.goldDeep} strokeWidth={2.5} />
          {[-48, 48].map((xx) => <circle key={xx} cx={xx} cy={top + 14} r={7} fill="#fbfaf6" strokeWidth={2.5} />)}
        </g>
      );
    }
    case "taj": {
      const r = c ?? "#c8202a";
      return (
        <g {...s}>
          <path d={`M -30 ${top - 30} L -22 ${top - 150} Q 0 ${top - 170} 22 ${top - 150} L 30 ${top - 30} Z`} fill={r} />
          {[-12, 0, 12].map((xx) => <line key={xx} x1={xx * 1.6} y1={top - 34} x2={xx} y2={top - 152} stroke={shade(r, -0.3)} strokeWidth={3} />)}
          <path d={`M -96 ${top + 44} Q -118 ${top - 50} 0 ${top - 62} Q 118 ${top - 50} 96 ${top + 44} Q 0 ${top + 24} -96 ${top + 44} Z`} fill="#f6f2e6" />
          {[0, 1, 2].map((k) => <path key={k} d={`M -88 ${top + 22 - k * 24} Q 0 ${top - 2 - k * 26} 88 ${top + 22 - k * 24}`} fill="none" stroke="#cfc6ae" strokeWidth={4} />)}
        </g>
      );
    }
    case "kolah": {
      const k = c ?? "#1f1d22";
      return (
        <g {...s}>
          <path d={`M -70 ${top + 40} L -44 ${top - 150} Q 0 ${top - 166} 44 ${top - 150} L 70 ${top + 40} Q 0 ${top + 26} -70 ${top + 40} Z`} fill={k} />
          {[-30, 0, 30].flatMap((xx) => [-110, -60, -10].map((yy) => <path key={`${xx}${yy}`} d={`M ${xx * (1 - yy / 400)} ${top + yy} q 7 -8 14 0`} fill="none" stroke={shade(k, 0.35)} strokeWidth={3} />))}
        </g>
      );
    }
    case "amameh": {
      const a = c ?? "#f6f2e6";
      return (
        <g {...s}>
          <path d={`M -100 ${top + 42} Q -112 ${top - 54} 0 ${top - 60} Q 112 ${top - 54} 100 ${top + 42} Q 0 ${top + 24} -100 ${top + 42} Z`} fill={a} />
          {[0, 1, 2].map((k) => <path key={k} d={`M -94 ${top + 20 - k * 22} Q 0 ${top - 4 - k * 22} 94 ${top + 20 - k * 22}`} fill="none" stroke={shade(a, a === "#f6f2e6" ? -0.2 : 0.3)} strokeWidth={4} />)}
        </g>
      );
    }
    case "crested": {
      const b = c ?? "#c08a3a";
      return (
        <g {...s}>
          <path d={`M -150 ${top - 70} Q 0 ${top - 190} 150 ${top - 70} Q 0 ${top - 120} -150 ${top - 70} Z`} fill={band ?? P.crimson} />
          <path d={`M -86 ${top + 90} L -88 ${top - 10} Q -80 ${top - 86} 0 ${top - 90} Q 80 ${top - 86} 88 ${top - 10} L 86 ${top + 90} L 66 ${top + 90} L 64 ${top + 36} Q 0 ${top + 22} -64 ${top + 36} L -66 ${top + 90} Z`} fill={b} />
          <path d={`M -84 ${top + 14} Q 0 ${top - 4} 84 ${top + 14}`} fill="none" stroke={shade(b, -0.3)} strokeWidth={5} />
        </g>
      );
    }
    case "chador": {
      const ch = c ?? "#1f1d22";
      return (
        <g {...s}>
          <path d={`M -104 ${top + 330} Q -124 ${top - 40} 0 ${top - 46} Q 124 ${top - 40} 104 ${top + 330} L 80 ${top + 330} Q 90 ${top + 40} 0 ${top + 30} Q -90 ${top + 40} -80 ${top + 330} Z`} fill={ch} />
        </g>
      );
    }
    default:
      return null;
  }
};

// ---------- face ----------
const Face: React.FC<{ mood: BeanMood; look: number; beard: BeanProps["beard"]; bc: string; glasses?: boolean }> = ({ mood, look, beard, bc, glasses }) => {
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
      {glasses && (
        <g fill="none" stroke={INK} strokeWidth={5}>
          {[-ex, ex].map((x) => <circle key={x} cx={x} cy={ey} r={21} fill="#fff" fillOpacity={0.12} />)}
          <path d={`M ${-ex + 21} ${ey - 2} Q 0 ${ey - 10} ${ex - 21} ${ey - 2}`} />
          <line x1={-ex - 21} y1={ey - 4} x2={-HEAD.rx + 2} y2={ey - 10} />
          <line x1={ex + 21} y1={ey - 4} x2={HEAD.rx - 2} y2={ey - 10} />
        </g>
      )}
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
      {(beard === "captain" || beard === "captainLong") && (
        <g>
          <path
            {...bs}
            fill={bc}
            d={
              beard === "captain"
                ? `M -76 ${HEAD.cy - 8} Q -84 ${HEAD.cy + 58} -46 ${HEAD.cy + 90} Q 0 ${HEAD.cy + 116} 46 ${HEAD.cy + 90} Q 84 ${HEAD.cy + 58} 76 ${HEAD.cy - 8} Q 70 ${HEAD.cy + 26} 50 ${HEAD.cy + 38} Q 26 ${HEAD.cy + 44} 0 ${HEAD.cy + 34} Q -26 ${HEAD.cy + 44} -50 ${HEAD.cy + 38} Q -70 ${HEAD.cy + 26} -76 ${HEAD.cy - 8} Z`
                : `M -76 ${HEAD.cy - 8} Q -88 ${HEAD.cy + 60} -62 ${HEAD.cy + 104} Q -50 ${HEAD.cy + 142} -28 ${HEAD.cy + 162} Q -8 ${HEAD.cy + 150} 0 ${HEAD.cy + 128} Q 8 ${HEAD.cy + 150} 28 ${HEAD.cy + 162} Q 50 ${HEAD.cy + 142} 62 ${HEAD.cy + 104} Q 88 ${HEAD.cy + 60} 76 ${HEAD.cy - 8} Q 70 ${HEAD.cy + 26} 50 ${HEAD.cy + 38} Q 26 ${HEAD.cy + 44} 0 ${HEAD.cy + 34} Q -26 ${HEAD.cy + 44} -50 ${HEAD.cy + 38} Q -70 ${HEAD.cy + 26} -76 ${HEAD.cy - 8} Z`
            }
          />
          {/* the mouth: a pale lip line under the moustache */}
          <path d={mood === "happy" ? `M -20 ${HEAD.cy + 48} Q 0 ${HEAD.cy + 66} 20 ${HEAD.cy + 48} Z` : mood === "surprised" ? `M -10 ${HEAD.cy + 54} a 10 11 0 1 0 20 0 a 10 11 0 1 0 -20 0 Z` : mood === "worried" || mood === "angry" || mood === "stern" ? `M -18 ${HEAD.cy + 58} Q 0 ${HEAD.cy + 46} 18 ${HEAD.cy + 58} Q 0 ${HEAD.cy + 53} -18 ${HEAD.cy + 58} Z` : `M -18 ${HEAD.cy + 52} L 18 ${HEAD.cy + 52} L 14 ${HEAD.cy + 57} L -14 ${HEAD.cy + 57} Z`} fill={mood === "happy" || mood === "surprised" ? "#7a2a22" : "#f3ddd0"} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path {...bs} fill={shade(bc, 0.14)} d={`M 0 ${HEAD.cy + 22} Q -26 ${HEAD.cy + 14} -50 ${HEAD.cy + 40} Q -24 ${HEAD.cy + 46} 0 ${HEAD.cy + 36} Q 24 ${HEAD.cy + 46} 50 ${HEAD.cy + 40} Q 26 ${HEAD.cy + 14} 0 ${HEAD.cy + 22} Z`} />
        </g>
      )}
      {beard === "full" || beard === "long" || beard === "captain" || beard === "captainLong" ? null : mouth}
      {(beard === "moustache" || beard === "goatee") && <path {...bs} fill={bc} d={`M -2 ${HEAD.cy + 24} Q -30 ${HEAD.cy + 18} -40 ${HEAD.cy + 40} Q -20 ${HEAD.cy + 30} -2 ${HEAD.cy + 32} Z M 2 ${HEAD.cy + 24} Q 30 ${HEAD.cy + 18} 40 ${HEAD.cy + 40} Q 20 ${HEAD.cy + 30} 2 ${HEAD.cy + 32} Z`} />}
      {beard === "toothbrush" && <rect {...bs} fill={bc} x={-12} y={HEAD.cy + 20} width={24} height={16} rx={3} />}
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
    case "sailor":
      return (
        <g {...s}>
          {/* striped vest in the V */}
          <path d="M -30 -262 L 0 -206 L 30 -262 Z" fill="#fbfaf6" />
          {[-252, -240, -228, -216].map((y) => <line key={y} x1={-26 + (y + 262) * 0.5} y1={y} x2={26 - (y + 262) * 0.5} y2={y} stroke="#1f2a5a" strokeWidth={5} />)}
          {/* the square collar's front flaps + stripes */}
          <path d="M -86 -258 L -34 -262 L 0 -200 L -10 -192 L -86 -226 Z" fill={trim} />
          <path d="M 86 -258 L 34 -262 L 0 -200 L 10 -192 L 86 -226 Z" fill={trim} />
          <path d="M -76 -248 L -38 -252 L -6 -200" fill="none" stroke="#fbfaf6" strokeWidth={4} />
          <path d="M 76 -248 L 38 -252 L 6 -200" fill="none" stroke="#fbfaf6" strokeWidth={4} />
          <path d="M -10 -200 L 0 -186 L 10 -200 Z" fill="#141414" strokeWidth={3} />
          <path d="M -6 -188 L -16 -160 M 6 -188 L 16 -160" stroke="#141414" strokeWidth={6} />
          <rect x={-82} y={-140} width={164} height={14} fill="#1a1a1e" />
        </g>
      );
    case "uniform":
      return (
        <g {...s}>
          <path d="M -40 -266 L -34 -236 L 34 -236 L 40 -266 Z" fill={dark} />
          <rect x={-34} y={-258} width={18} height={18} fill={trim} strokeWidth={3} />
          <rect x={16} y={-258} width={18} height={18} fill={trim} strokeWidth={3} />
          <line x1={0} y1={-236} x2={0} y2={-104} stroke={dark} strokeWidth={4} />
          {[-222, -196, -170].map((y) => <circle key={y} cx={0} cy={y} r={5.5} fill={P.gold} strokeWidth={2.5} />)}
          {[-1, 1].map((k) => (
            <g key={k}>
              <rect x={k > 0 ? 14 : -54} y={-224} width={40} height={32} rx={3} fill={coat} />
              <path d={`M ${k > 0 ? 14 : -54} -224 L ${k > 0 ? 54 : -14} -224 L ${k > 0 ? 50 : -18} -210 L ${k > 0 ? 18 : -50} -210 Z`} fill={dark} strokeWidth={3} />
            </g>
          ))}
          <rect x={-82} y={-150} width={164} height={18} fill="#4a3018" />
          <rect x={-12} y={-153} width={24} height={24} rx={3} fill={P.gold} strokeWidth={3} />
        </g>
      );
    case "soviet":
      return (
        <g {...s}>
          <path d="M -36 -262 L -30 -240 L 30 -240 L 36 -262 Z" fill={dark} />
          <line x1={0} y1={-240} x2={0} y2={-190} stroke={dark} strokeWidth={4} />
          {[-228, -210, -192].map((y) => <circle key={y} cx={0} cy={y} r={5} fill={P.gold} strokeWidth={2.5} />)}
          {[-1, 1].map((k) => (
            <g key={k}>
              <rect x={k > 0 ? 18 : -58} y={-214} width={40} height={30} rx={3} fill={coat} />
              <path d={`M ${k > 0 ? 18 : -58} -214 L ${k > 0 ? 58 : -18} -214 L ${k > 0 ? 54 : -22} -200 L ${k > 0 ? 22 : -54} -200 Z`} fill={dark} strokeWidth={3} />
              <rect x={k > 0 ? 36 : -66} y={-262} width={30} height={14} rx={3} fill={trim} strokeWidth={3} />
            </g>
          ))}
          <rect x={-82} y={-150} width={164} height={18} fill="#5a3a1c" />
          <rect x={-14} y={-154} width={28} height={26} rx={3} fill={P.gold} strokeWidth={3} />
          <path d={starPath(0, -141, 9)} fill={P.crimson} strokeWidth={2} />
        </g>
      );
    case "greatcoat":
      return (
        <g {...s}>
          <path d="M -50 -264 L -6 -200 L -52 -228 Z M 50 -264 L 6 -200 L 52 -228 Z" fill={dark} />
          {[-190, -160, -130, -100].map((y) => [-24, 24].map((xx) => <circle key={`${y}${xx}`} cx={xx} cy={y} r={5.5} fill={P.gold} strokeWidth={2.5} />))}
          <path d={`M 8 -200 L 8 ${bottom}`} fill="none" stroke={dark} strokeWidth={4} />
          <rect x={-90} y={-150} width={180} height={16} fill={dark} />
          <path d={`M -100 ${bottom - 16} Q 0 ${bottom - 4} 100 ${bottom - 16}`} fill="none" stroke={dark} strokeWidth={8} />
        </g>
      );
    case "kangde":
      return (
        <g {...s}>
          <path d="M -40 -266 L -34 -238 L 34 -238 L 40 -266 Z" fill={P.gold} />
          {[-1, 1].map((k) => (
            <g key={k}>
              <ellipse cx={k * 58} cy={-256} rx={26} ry={12} fill={P.gold} />
              {[0, 1, 2, 3].map((i) => <line key={i} x1={k * (44 + i * 8)} y1={-250} x2={k * (42 + i * 8)} y2={-234} stroke={P.goldDeep} strokeWidth={3} />)}
            </g>
          ))}
          <path d="M -60 -246 L 70 -120" fill="none" stroke={trim} strokeWidth={18} />
          {[-222, -198, -174, -150].map((y) => <circle key={y} cx={-6} cy={y} r={5} fill={P.gold} strokeWidth={2.5} />)}
          <path d={starPath(-36, -196, 16)} fill={P.goldLight} strokeWidth={3} />
          <path d="M -46 -248 Q -20 -220 6 -236" fill="none" stroke={P.gold} strokeWidth={5} />
          <rect x={-82} y={-132} width={164} height={16} fill={P.gold} />
        </g>
      );
    case "suit":
      return (
        <g {...s}>
          <path d="M -34 -262 L 0 -180 L 34 -262 Z" fill="#fbfaf6" />
          <path d="M -8 -250 L 0 -240 L 8 -250 L 6 -196 L 0 -184 L -6 -196 Z" fill={trim} strokeWidth={3} />
          <path d="M -48 -262 L -8 -176 L -12 -104 M 48 -262 L 8 -176 L 12 -104" fill="none" stroke={dark} strokeWidth={6} />
          <path d="M -48 -262 L -26 -214 L -40 -206 Z M 48 -262 L 26 -214 L 40 -206 Z" fill={dark} />
          {[-160, -134].map((y) => <circle key={y} cx={10} cy={y} r={5} fill={dark} strokeWidth={2.5} />)}
          <path d="M -60 -222 L -38 -222 L -40 -214 L -60 -214 Z" fill="#fbfaf6" strokeWidth={2.5} />
        </g>
      );
    case "qipao":
      return (
        <g {...s}>
          <rect x={-34} y={-268} width={68} height={22} rx={6} fill={trim} />
          <path d={`M -6 -246 Q 30 -236 44 -200`} fill="none" stroke={trim} strokeWidth={8} />
          {[[18, -240], [38, -214]].map(([xx, yy]) => <circle key={xx} cx={xx} cy={yy} r={6} fill={P.gold} strokeWidth={2.5} />)}
          {[[-40, -180], [30, -140], [-20, -100], [40, -84], [-50, -120]].map(([xx, yy]) => (
            <g key={`${xx}${yy}`}>
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={xx + Math.cos((a * Math.PI) / 180) * 8} cy={yy + Math.sin((a * Math.PI) / 180) * 8} r={6} fill={shade(coat, 0.35)} stroke="none" />)}
              <circle cx={xx} cy={yy} r={4} fill={P.gold} stroke="none" />
            </g>
          ))}
          <path d={`M -100 ${bottom - 14} Q 0 ${bottom - 2} 100 ${bottom - 14}`} fill="none" stroke={trim} strokeWidth={9} />
          <line x1={62} y1={bottom - 70} x2={64} y2={bottom} stroke={dark} strokeWidth={4} />
        </g>
      );
    case "manchu":
      return (
        <g {...s}>
          <path d={`M -40 -262 Q -6 -240 4 -244 Q 34 -238 58 -196 L 72 -196 Q 44 -250 6 -262 Z`} fill={trim} />
          {[[-40, -186], [26, -150], [-30, -112], [36, -96]].map(([xx, yy]) => (
            <g key={`${xx}${yy}`}>
              <circle cx={xx} cy={yy} r={15} fill={shade(coat, 0.3)} strokeWidth={3} />
              <circle cx={xx} cy={yy} r={6} fill={P.gold} strokeWidth={2} />
            </g>
          ))}
          <rect x={-110} y={bottom - 44} width={220} height={44} fill={trim} />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -110 ${bottom - 6 - k * 12} Q -73 ${bottom - 18 - k * 12} -36 ${bottom - 6 - k * 12} Q 0 ${bottom - 18 - k * 12} 36 ${bottom - 6 - k * 12} Q 73 ${bottom - 18 - k * 12} 110 ${bottom - 6 - k * 12}`} fill="none" stroke={[P.royal, "#fbfaf6", P.crimson][k]} strokeWidth={5} />
          ))}
          <path d={`M -110 ${bottom - 44} L 110 ${bottom - 44}`} fill="none" />
        </g>
      );
    case "dress":
      return (
        <g {...s}>
          <path d="M -34 -264 Q 0 -240 34 -264 L 30 -250 Q 0 -230 -30 -250 Z" fill="#fbfaf6" />
          {[-226, -200, -174].map((y) => <circle key={y} cx={0} cy={y} r={5} fill={shade(coat, 0.4)} strokeWidth={2.5} />)}
          <rect x={-90} y={-160} width={180} height={18} fill={trim} />
          <path d={`M -100 ${bottom - 26} Q 0 ${bottom - 12} 100 ${bottom - 26}`} fill="none" stroke={shade(coat, -0.25)} strokeWidth={7} />
          <path d={`M -30 -142 L -44 ${bottom} M 30 -142 L 44 ${bottom}`} fill="none" stroke={shade(coat, -0.15)} strokeWidth={3} />
        </g>
      );
    case "labcoat":
      return (
        <g {...s}>
          <path d="M -26 -262 L 0 -206 L 26 -262 Z" fill={trim} />
          <path d={`M -46 -262 L -6 -196 L -6 ${bottom} M 46 -262 L 6 -196`} fill="none" stroke="#c9cac4" strokeWidth={6} />
          {[-178, -146, -114].map((y) => <circle key={y} cx={12} cy={y} r={5} fill="#e4e5e0" strokeWidth={2.5} />)}
          <rect x={30} y={-224} width={34} height={26} fill="#f2f3ef" strokeWidth={3} />
          <rect x={-70} y={-120} width={40} height={34} fill="#f2f3ef" strokeWidth={3} />
        </g>
      );
    case "mao":
      return (
        <g {...s}>
          <path d="M -40 -264 L -12 -240 L 0 -246 L 12 -240 L 40 -264 Z" fill={dark} />
          <line x1={0} y1={-244} x2={0} y2={-104} stroke={dark} strokeWidth={4} />
          {[-226, -200, -174, -148, -122].map((y) => <circle key={y} cx={0} cy={y} r={5} fill={dark} strokeWidth={2.5} />)}
          {[-1, 1].map((k) => (
            <g key={k}>
              <rect x={k > 0 ? 16 : -54} y={-222} width={38} height={28} rx={3} fill={coat} />
              <path d={`M ${k > 0 ? 16 : -54} -222 L ${k > 0 ? 54 : -16} -222 L ${k > 0 ? 52 : -18} -210 L ${k > 0 ? 18 : -52} -210 Z`} fill={dark} strokeWidth={3} />
              <rect x={k > 0 ? 18 : -66} y={-152} width={48} height={38} rx={3} fill={coat} />
            </g>
          ))}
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
  hatBand,
  hatStar,
  glasses = false,
  hair = "none",
  hairColor = "#231c18",
  outfit = "peasant",
  coat = "#3b5b9a",
  trim = P.crimson,
  badge,
  beard = "none",
  beardColor = "#2a2420",
  glass,
  boards,
  mood = "calm",
  leftArm = 14,
  rightArm = 14,
  holdL = "none",
  holdR = "none",
  holdNode,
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
  const legC = outfit === "frock" || outfit === "patrol" || outfit === "eva" ? "#26232a" : outfit === "uniform" || outfit === "soviet" || outfit === "mao" || outfit === "kangde" || outfit === "sailor" ? shade(coat, -0.18) : shade(coat, -0.45);
  // hands: arms behind the body when hanging, in front when raised
  const arm = (side: -1 | 1, h: { x: number; y: number }, hold: BeanProp) => (
    <g key={side}>
      <line x1={side * (SH.x - 6)} y1={SH.y} x2={h.x} y2={h.y} stroke={INK} strokeWidth={SW} strokeLinecap="round" />
      {hold !== "none" && <Prop kind={hold} x={h.x} y={h.y} side={side} />}
      {side === 1 && holdNode?.(h.x, h.y)}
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
      {glass !== "eyes" && leftArm < 100 && arm(-1, L, holdL)}
      {glass !== "eyes" && rightArm < 100 && arm(1, R, holdR)}
      {/* body = costume */}
      <path d={body} fill={coat} stroke={INK} strokeWidth={SW} />
      <g clipPath={`url(#b${id})`}>
        <Details o={outfit} coat={coat} trim={trim} badge={badge} bottom={bottom} />
        {boards &&
          [-1, 1].map((k) => (
            <g key={k} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
              <path d={`M ${k * 30} -258 L ${k * 60} -258 L ${k * 66} -232 L ${k * 34} -240 Z`} fill={boards} />
              <line x1={k * 34} y1={-249} x2={k * 62} y2={-245} strokeWidth={3} />
            </g>
          ))}
        <ellipse cx={92} cy={-170} rx={56} ry={160} fill="#000" opacity={0.14} />
        <ellipse cx={-62} cy={-214} rx={16} ry={34} fill="#fff" opacity={0.16} />
      </g>
      <path d={body} fill="none" stroke={INK} strokeWidth={SW} />
      {glass !== "eyes" && leftArm >= 100 && arm(-1, L, holdL)}
      {glass !== "eyes" && rightArm >= 100 && arm(1, R, holdR)}
      {glass === "chest" && (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -36 -250 L -20 -204 M 36 -250 L 20 -204" fill="none" stroke="#5a3a1c" strokeWidth={6} />
          <rect x={-12} y={-196} width={24} height={20} rx={3} fill="#8e99a5" strokeWidth={3} />
          {[-19, 19].map((k) => (
            <g key={k}>
              <path d={`M ${k - 8} -208 L ${k + 8} -208 L ${k + 15} -164 L ${k - 15} -164 Z`} fill="#2a2a30" />
              <ellipse cx={k} cy={-164} rx={15} ry={7} fill="#8fc3ea" strokeWidth={3.5} />
            </g>
          ))}
        </g>
      )}
      {/* head */}
      <g transform={`rotate(${nod} 0 ${HEAD.cy + HEAD.ry - 10})`}>
        <ellipse cx={0} cy={HEAD.cy} rx={HEAD.rx} ry={HEAD.ry} fill={`url(#h${id})`} stroke={INK} strokeWidth={SW} />
        <HairFront hair={hair} c={hairColor} hat={hat} />
        <Face mood={mood} look={look} beard={beard} bc={beardColor} glasses={glasses} />
        <Hat hat={hat} c={hatColor} band={hatBand} star={hatStar} />
      </g>
      {glass === "eyes" && (
        <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
          {[-1, 1].map((k) => <path key={k} d={`M ${k * 50} ${SH.y - 4} Q ${k * 116} ${SH.y - 20} ${k * 58} ${HEAD.cy + 8}`} fill="none" strokeWidth={SW} />)}
          {[-1, 1].map((k) => (
            <g key={k}>
              <circle cx={k * 28} cy={HEAD.cy - 4} r={25} fill="#2a2a30" strokeWidth={4.5} />
              <circle cx={k * 28} cy={HEAD.cy - 4} r={15} fill="#8fc3ea" strokeWidth={3} />
              <path d={`M ${k * 28 - 7} ${HEAD.cy - 6} Q ${k * 28 - 4} ${HEAD.cy - 14} ${k * 28 + 4} ${HEAD.cy - 13}`} fill="none" stroke="#fff" strokeWidth={3} />
              <circle cx={k * 57} cy={HEAD.cy + 4} r={11} fill="#fbfaf6" strokeWidth={4.5} />
            </g>
          ))}
          <rect x={-5} y={HEAD.cy - 12} width={10} height={14} fill="#6d757d" strokeWidth={3} />
        </g>
      )}
      </g>
    </g>
  );
};
