// kit3d — flat cut-out puppet (big head, swappable eyes / brows / mouth, posable arms, paper grain, lip-sync).
// Local units: feet at (0,0), head top near y = -290 (adult). Children/babies are drawn with the same rig, scaled
// by the caller. `seated` folds the legs forward for riding.
import React from "react";

export type Mood = "neutral" | "happy" | "worried" | "angry" | "smug" | "surprised" | "sly" | "sad" | "scared";
export type Mouth = "smile" | "grin" | "open" | "o" | "frown" | "flat" | "smirk" | "grit" | "shout";
export type Prop = "staff" | "spear" | "bow" | "sword" | "scroll" | "coin" | "cup" | "torch" | "mouse" | "fish" | "book" | "razor" | "banner" | null;

export type Look = {
  skin: string;
  hair: string;
  hairStyle?: "none" | "short" | "long" | "braids" | "bun" | "bald" | "tonsure" | "topknot";
  hat?: "none" | "fur" | "helm" | "turban" | "jin" | "crown" | "hood" | "venetian" | "boqta" | "scarf" | "kabuto" | "knight" | "cap" | "wrap";
  hatColor?: string;
  hatTrim?: string;
  plume?: string;
  garment?: "tunic" | "robe" | "deel" | "rags";
  coat: string;
  coat2?: string; // lapel / lining / second colour
  trim?: string; // fur or brocade edging
  sash?: string;
  legs?: string;
  boots?: string;
  armour?: "lamellar" | "mail" | null;
  armourColor?: string;
  cloak?: string;
  surcoat?: string; // knight surcoat with a cross
  crossColor?: string; // colour of the surcoat cross (default off-white)
  moustache?: "mongol" | "big" | "thin" | "curl";
  beard?: "goatee" | "short" | "long" | "full";
  beardColor?: string;
  cheeks?: boolean;
  earring?: boolean;
  scar?: boolean;
};

export type Act = {
  mood?: Mood;
  mouth?: Mouth;
  talk?: number; // 0..1 mouth openness while speaking (overrides mouth shape)
  look?: [number, number];
  tilt?: number;
  lArm?: [number, number]; // [raise outward, elbow bend] degrees
  rArm?: [number, number];
  lProp?: Prop;
  rProp?: Prop;
  walk?: number;
  seated?: boolean;
  blink?: number;
  glow?: number;
  sweat?: boolean;
  tied?: boolean; // rope round the arms and chest (captive)
  cangue?: boolean; // heavy wooden collar locking neck and wrists (arms forced straight out)
};

const PAPER_ID = "k3-paper";
export const PaperDefs: React.FC = () => (
  <defs>
    <filter id={PAPER_ID} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0.16 0" result="g" />
      <feComposite in="g" in2="SourceGraphic" operator="in" result="gi" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="gi" />
      </feMerge>
    </filter>
  </defs>
);

export const shade = (hex: string, k: number) => {
  if (!hex.startsWith("#")) return hex;
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `#${((f(n >> 16) << 16) | (f((n >> 8) & 255) << 8) | f(n & 255)).toString(16).padStart(6, "0")}`;
};

const INK = "#2b211b";

export const PropArt: React.FC<{ p: Prop; glow?: number }> = ({ p, glow = 0 }) => {
  switch (p) {
    case "staff":
      return <rect x={-5} y={-190} width={10} height={300} rx={5} fill="#7a5130" />;
    case "spear":
      return (
        <g>
          <rect x={-4} y={-230} width={8} height={330} rx={4} fill="#7a5130" />
          <path d="M 0 -272 l 10 34 l -10 8 l -10 -8 z" fill="#b9c1c9" />
          <path d="M -9 -226 h 18 l -4 14 h -10 z" fill="#c8302c" />
        </g>
      );
    case "bow":
      return (
        <g transform="rotate(8)">
          <path d="M -6 -120 Q 46 -60 30 0 Q 46 60 -6 120" fill="none" stroke="#7a4a26" strokeWidth={9} strokeLinecap="round" />
          <path d="M -12 -126 q 10 -8 16 2 M -12 126 q 10 8 16 -2" fill="none" stroke="#3b2a1e" strokeWidth={7} strokeLinecap="round" />
          <path d="M -6 -120 L -6 120" stroke="#efe6d2" strokeWidth={2.5} />
        </g>
      );
    case "sword":
      return (
        <g>
          <path d="M -5 -170 Q 10 -100 2 -14 L -6 -14 Q 2 -100 -11 -170 Z" fill="#c9d0d6" />
          <rect x={-18} y={-16} width={30} height={7} rx={3} fill="#c99a2e" />
          <rect x={-5} y={-9} width={8} height={26} rx={3} fill="#5b3a24" />
        </g>
      );
    case "scroll":
      return (
        <g transform="translate(0 -8)">
          <rect x={-10} y={-34} width={20} height={64} rx={6} fill="#f3e2b5" />
          <rect x={-14} y={-38} width={28} height={8} rx={4} fill="#c79a52" />
          <rect x={-14} y={26} width={28} height={8} rx={4} fill="#c79a52" />
        </g>
      );
    case "book":
      return (
        <g transform="translate(0 -12)">
          <rect x={-26} y={-30} width={52} height={40} rx={4} fill="#7a2f28" />
          <rect x={-22} y={-26} width={44} height={32} rx={2} fill="#f3e6c4" />
          <path d="M 0 -26 V 6" stroke="#b9a784" strokeWidth={2} />
        </g>
      );
    case "coin":
      return (
        <g transform="translate(0 -14)">
          <circle r={11} fill="#f2c14e" />
          <circle r={7} fill="none" stroke="#c99a2e" strokeWidth={2} />
        </g>
      );
    case "cup":
      return (
        <g transform="translate(0 -18)">
          <path d="M -16 -16 h 32 l -5 26 h -22 z" fill="#c9a35a" />
          <rect x={-4} y={10} width={8} height={10} fill="#a8843f" />
          <rect x={-12} y={19} width={24} height={5} rx={2} fill="#a8843f" />
        </g>
      );
    case "torch":
      return (
        <g>
          <rect x={-5} y={-80} width={10} height={120} rx={4} fill="#6b4429" />
          <path d={`M -12 -82 Q -14 -112 ${2 + glow * 2} -132 Q 14 -112 12 -82 Z`} fill="#ff8a2f" />
          <path d="M -6 -84 Q -6 -104 2 -114 Q 8 -104 6 -84 Z" fill="#ffe27a" />
        </g>
      );
    case "mouse":
      return (
        <g transform="translate(4 -10)">
          <ellipse cx={0} cy={0} rx={14} ry={9} fill="#8f7f72" />
          <circle cx={12} cy={-4} r={6} fill="#8f7f72" />
          <circle cx={9} cy={-10} r={4} fill="#c9a5a0" />
          <path d="M -14 2 q -14 6 -10 18" fill="none" stroke="#c9a5a0" strokeWidth={2.5} />
        </g>
      );
    case "fish":
      return (
        <g transform="translate(0 -6)">
          <path d="M -24 0 Q -4 -14 16 0 Q -4 14 -24 0 Z" fill="#8fb0c4" />
          <path d="M 16 0 l 12 -10 v 20 z" fill="#7a9bb0" />
          <circle cx={-14} cy={-2} r={2} fill={INK} />
        </g>
      );
    case "razor":
      return (
        <g transform="translate(0 -10) rotate(-30)">
          <rect x={-4} y={-6} width={8} height={30} rx={3} fill="#5b3a24" />
          <path d="M -6 -6 h 30 v 10 h -26 z" fill="#c9d0d6" />
        </g>
      );
    case "banner":
      return (
        <g>
          <rect x={-4} y={-260} width={8} height={360} rx={4} fill="#6b4429" />
          <path d="M 4 -254 h 90 l -22 30 l 22 30 h -90 z" fill="#2f5fa8" />
          <circle cx={40} cy={-224} r={12} fill="#f2c14e" />
        </g>
      );
    default:
      return null;
  }
};

const Arm: React.FC<{ side: -1 | 1; sleeve: string; cuff?: string; skin: string; a: [number, number]; prop: Prop; glow: number; armour?: string }> = ({ side, sleeve, cuff, skin, a, prop, glow, armour }) => {
  const [raise, bend] = a;
  return (
    <g transform={`translate(${side * 38} -160) scale(${side} 1)`}>
      <g transform={`rotate(${-raise})`}>
        <rect x={-12} y={-8} width={24} height={60} rx={12} fill={sleeve} />
        {armour && <rect x={-13} y={-6} width={26} height={28} rx={10} fill={armour} />}
        <g transform={`translate(0 50) rotate(${-bend})`}>
          <rect x={-11} y={-6} width={22} height={34} rx={10} fill={sleeve} />
          {cuff && <rect x={-12} y={18} width={24} height={9} rx={4} fill={cuff} />}
          <rect x={-8} y={24} width={16} height={16} rx={7} fill={skin} />
          <g transform="translate(0 46)">
            <ellipse cx={0} cy={0} rx={12} ry={13} fill={skin} />
            <ellipse cx={-10} cy={-6} rx={5} ry={8} fill={skin} transform="rotate(-25 -10 -6)" />
            {prop && (
              <g transform={`scale(${side} 1) rotate(${side * (raise + bend)})`}>
                <PropArt p={prop} glow={glow} />
              </g>
            )}
            <ellipse cx={0} cy={2} rx={12} ry={11} fill={skin} />
            <path d="M -6 -2 h 12 M -6 4 h 12" stroke={shade(skin, 0.8)} strokeWidth={1.6} strokeLinecap="round" opacity={0.6} />
          </g>
        </g>
      </g>
    </g>
  );
};

const BROWS: Record<Mood, [number, number]> = { neutral: [0, 0], happy: [-4, -2], worried: [-10, 4], angry: [9, -6], smug: [2, -5], surprised: [-12, -10], sly: [6, -4], sad: [-8, 6], scared: [-13, 2] };
const browPath = (mood: Mood, side: -1 | 1) => {
  const [inner, outer] = BROWS[mood];
  const yi = -258 + inner;
  const yo = -256 + outer;
  const xi = side * 7;
  const xo = side * 40;
  return `M ${xo} ${yo} Q ${(xi + xo) / 2} ${Math.min(yi, yo) - 6} ${xi} ${yi}`;
};

const mouthArt = (m: Mouth, talk: number | undefined) => {
  const y = -178;
  if (talk !== undefined && talk > 0.05) {
    const h = 4 + talk * 14;
    return (
      <g>
        <ellipse cx={0} cy={y + 2} rx={12 + talk * 4} ry={h} fill="#6b2a24" />
        {talk > 0.4 && <path d={`M -8 ${y + h - 2} Q 0 ${y + h - 8} 8 ${y + h - 2}`} fill="#e0716a" />}
        <path d={`M -10 ${y + 2 - h + 2} H 10`} stroke="#fff" strokeWidth={3} opacity={talk > 0.3 ? 0.9 : 0} />
      </g>
    );
  }
  switch (m) {
    case "smile":
      return <path d={`M -20 ${y - 4} Q 0 ${y + 12} 20 ${y - 4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case "grin":
      return (
        <g>
          <path d={`M -24 ${y - 6} Q 0 ${y + 26} 24 ${y - 6} Z`} fill="#6b2a24" />
          <path d={`M -20 ${y - 4} L 20 ${y - 4} L 17 ${y + 2} L -17 ${y + 2} Z`} fill="#fff" />
          <path d={`M -10 ${y + 12} Q 0 ${y + 6} 10 ${y + 12} Q 0 ${y + 18} -10 ${y + 12}`} fill="#e0716a" />
        </g>
      );
    case "open":
      return (
        <g>
          <ellipse cx={0} cy={y + 3} rx={14} ry={11} fill="#6b2a24" />
          <path d={`M -8 ${y + 10} Q 0 ${y + 4} 8 ${y + 10}`} fill="#e0716a" />
        </g>
      );
    case "shout":
      return (
        <g>
          <path d={`M -22 ${y - 10} Q 0 ${y - 16} 22 ${y - 10} Q 18 ${y + 22} 0 ${y + 24} Q -18 ${y + 22} -22 ${y - 10} Z`} fill="#6b2a24" />
          <path d={`M -18 ${y - 9} H 18 L 16 ${y - 3} H -16 Z`} fill="#fff" />
          <path d={`M -10 ${y + 16} Q 0 ${y + 8} 10 ${y + 16}`} fill="#e0716a" />
        </g>
      );
    case "o":
      return <ellipse cx={0} cy={y + 2} rx={8} ry={10} fill="#6b2a24" />;
    case "frown":
      return <path d={`M -18 ${y + 6} Q 0 ${y - 8} 18 ${y + 6}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case "flat":
      return <path d={`M -14 ${y} L 14 ${y}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case "smirk":
      return <path d={`M -16 ${y + 2} Q 4 ${y + 4} 20 ${y - 8}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case "grit":
      return (
        <g>
          <rect x={-20} y={y - 8} width={40} height={18} rx={6} fill="#fff" stroke={INK} strokeWidth={3} />
          <path d={`M -20 ${y + 1} H 20 M -10 ${y - 8} V ${y + 10} M 0 ${y - 8} V ${y + 10} M 10 ${y - 8} V ${y + 10}`} stroke={INK} strokeWidth={2} />
        </g>
      );
  }
};

const HEAD = "M -52 -272 Q 0 -284 52 -272 Q 62 -266 60 -222 Q 58 -170 30 -160 Q 0 -154 -30 -160 Q -58 -170 -60 -222 Q -62 -266 -52 -272 Z";

const HairBack: React.FC<{ l: Look }> = ({ l }) => {
  const h = l.hair;
  switch (l.hairStyle) {
    case "long":
      return <path d="M -64 -250 Q -72 -150 -56 -100 L 56 -100 Q 72 -150 64 -250 Z" fill={h} />;
    case "braids":
      return (
        <g fill={h}>
          {[-1, 1].map((s) => (
            <g key={s} transform={`translate(${s * 60} -214)`}>
              <path d={`M 0 0 q ${s * 22} 18 ${s * 4} 44 q ${s * -14} 10 ${s * -8} -6`} fill="none" stroke={h} strokeWidth={13} strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case "bun":
      return <circle cx={0} cy={-286} r={26} fill={h} />;
    default:
      return null;
  }
};

const HairFront: React.FC<{ l: Look }> = ({ l }) => {
  const h = l.hair;
  const d = shade(h, 0.82);
  if (l.hat && l.hat !== "none" && l.hat !== "crown" && l.hat !== "boqta") return null;
  switch (l.hairStyle) {
    case "short":
    case "braids":
    case "topknot":
      return (
        <g>
          <path d="M -60 -234 Q -66 -290 0 -292 Q 66 -290 60 -234 Q 54 -256 30 -262 Q 10 -252 -10 -262 Q -40 -258 -60 -234 Z" fill={h} />
          {l.hairStyle === "braids" && <path d="M -16 -290 q 16 -10 32 0 l -4 14 q -12 -6 -24 0 z" fill={d} />}
          {l.hairStyle === "topknot" && <ellipse cx={0} cy={-298} rx={14} ry={12} fill={h} />}
        </g>
      );
    case "long":
    case "bun":
      return <path d="M -60 -230 Q -66 -290 0 -292 Q 66 -290 60 -230 Q 46 -268 4 -264 Q -10 -248 -36 -250 Q -52 -246 -60 -230 Z" fill={h} />;
    case "bald":
      return <path d="M -60 -236 Q -64 -258 -52 -262 Q -44 -246 -46 -228 Z M 60 -236 Q 64 -258 52 -262 Q 44 -246 46 -228 Z" fill={h} />;
    case "tonsure":
      return <path d="M -62 -232 Q -66 -276 -40 -284 Q -40 -262 -52 -242 Z M 62 -232 Q 66 -276 40 -284 Q 40 -262 52 -242 Z M -40 -284 Q 0 -268 40 -284 Q 30 -276 0 -274 Q -30 -276 -40 -284 Z" fill={h} />;
    default:
      return null;
  }
};

const Hat: React.FC<{ l: Look; t: number }> = ({ l, t }) => {
  const c = l.hatColor ?? "#7a2f28";
  const trim = l.hatTrim ?? "#c9a37a";
  switch (l.hat) {
    case "fur": // Mongol fur-brimmed hat with a pointed crown and ear flaps
      return (
        <g>
          <path d="M -50 -262 Q -40 -330 0 -342 Q 40 -330 50 -262 Z" fill={c} />
          <circle cx={0} cy={-344} r={7} fill="#f2c14e" />
          <path d="M -66 -268 Q 0 -300 66 -268 Q 70 -248 62 -238 Q 0 -262 -62 -238 Q -70 -248 -66 -268 Z" fill={trim} />
          <path d="M -66 -248 Q -76 -210 -64 -192 L -56 -194 Q -60 -220 -58 -244 Z M 66 -248 Q 76 -210 64 -192 L 56 -194 Q 60 -220 58 -244 Z" fill={trim} />
          {[-40, -20, 0, 20, 40].map((x) => (
            <path key={x} d={`M ${x - 6} -270 q 6 -8 12 0`} stroke={shade(trim, 0.8)} strokeWidth={3} fill="none" />
          ))}
        </g>
      );
    case "helm": // Mongol steel helmet with plume and leather neck guard
      return (
        <g>
          <path d="M -66 -250 L -70 -188 Q -60 -180 -54 -186 L -52 -246 Z M 66 -250 L 70 -188 Q 60 -180 54 -186 L 52 -246 Z" fill={l.hatTrim ?? "#6b4429"} />
          <path d="M -62 -244 Q -64 -318 0 -330 Q 64 -318 62 -244 Q 0 -262 -62 -244 Z" fill={c} />
          <path d="M -62 -244 Q 0 -262 62 -244 L 62 -232 Q 0 -250 -62 -232 Z" fill="#c99a2e" />
          <path d="M 0 -330 L -5 -356 L 5 -356 Z" fill="#c99a2e" />
          {l.plume && <path d={`M 0 -352 Q ${-30 + Math.sin(t * 3) * 4} -400 ${-62 + Math.sin(t * 3) * 6} -384 Q -30 -376 -4 -350 Z`} fill={l.plume} />}
          <path d="M -30 -310 Q 0 -322 30 -310" stroke={shade(c, 1.25)} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case "turban":
      return (
        <g>
          <path d="M -66 -244 Q -72 -310 0 -322 Q 72 -310 66 -244 Q 0 -266 -66 -244 Z" fill={c} />
          <path d="M -64 -262 Q 0 -300 64 -262 M -62 -282 Q 0 -318 62 -282" stroke={shade(c, 0.85)} strokeWidth={6} fill="none" />
          <ellipse cx={0} cy={-284} rx={11} ry={14} fill={trim} />
          {l.plume && <path d="M 0 -296 Q 8 -340 30 -350 Q 14 -320 6 -294 Z" fill={l.plume} />}
        </g>
      );
    case "jin": // Chinese official's black hat with side wings
      return (
        <g>
          <path d="M -60 -246 Q -62 -296 0 -300 Q 62 -296 60 -246 Q 0 -262 -60 -246 Z" fill="#1f1d1c" />
          <rect x={-26} y={-326} width={52} height={36} rx={14} fill="#1f1d1c" />
          <rect x={-120} y={-284} width={64} height={9} rx={4} fill="#1f1d1c" />
          <rect x={56} y={-284} width={64} height={9} rx={4} fill="#1f1d1c" />
        </g>
      );
    case "crown":
      return (
        <g>
          <path d="M -48 -270 L -48 -310 L -26 -290 L 0 -322 L 26 -290 L 48 -310 L 48 -270 Z" fill="#f2c14e" />
          <path d="M -48 -276 H 48" stroke="#c99a2e" strokeWidth={8} />
          <circle cx={0} cy={-298} r={6} fill="#c8302c" />
        </g>
      );
    case "hood":
      return <path d="M -72 -150 Q -84 -300 0 -312 Q 84 -300 72 -150 L 56 -160 Q 64 -270 0 -278 Q -64 -270 -56 -160 Z" fill={c} />;
    case "venetian":
      return (
        <g>
          <path d="M -62 -250 Q -60 -300 0 -304 Q 60 -300 62 -250 Q 0 -266 -62 -250 Z" fill={c} />
          <path d="M 10 -300 Q 50 -320 70 -290" stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />
        </g>
      );
    case "cap":
      return <path d="M -62 -244 Q -62 -300 0 -304 Q 62 -300 62 -244 Q 0 -262 -62 -244 Z" fill={c} />;
    case "wrap": // simple head cloth
      return (
        <g>
          <path d="M -64 -236 Q -68 -300 0 -304 Q 68 -300 64 -236 Q 0 -258 -64 -236 Z" fill={c} />
          <path d="M 56 -244 q 26 30 14 70 l -12 -4 q 6 -34 -10 -60 z" fill={c} />
        </g>
      );
    case "scarf":
      return <path d="M -70 -170 Q -80 -300 0 -306 Q 80 -300 70 -170 L 58 -176 Q 64 -264 0 -270 Q -64 -264 -58 -176 Z" fill={c} />;
    case "boqta": // tall headdress of Mongol noblewomen
      return (
        <g>
          <path d="M -46 -262 Q 0 -286 46 -262 L 40 -244 Q 0 -262 -40 -244 Z" fill={trim} />
          <path d="M -18 -270 L -30 -400 Q 0 -414 30 -400 L 18 -270 Z" fill={c} />
          <path d="M -30 -400 Q 0 -414 30 -400 L 38 -416 Q 0 -432 -38 -416 Z" fill={trim} />
          {[-340, -310].map((y) => (
            <circle key={y} cx={0} cy={y} r={6} fill="#f2c14e" />
          ))}
          {l.plume && <path d="M 0 -424 Q 24 -470 6 -500 Q -6 -460 -2 -424 Z" fill={l.plume} />}
        </g>
      );
    case "kabuto":
      return (
        <g>
          <path d="M -70 -246 L -76 -200 L -54 -196 L -52 -240 Z M 70 -246 L 76 -200 L 54 -196 L 52 -240 Z" fill={c} />
          <path d="M -62 -244 Q -62 -314 0 -320 Q 62 -314 62 -244 Q 0 -262 -62 -244 Z" fill={c} />
          <path d="M -40 -300 L -70 -360 L -20 -310 Z M 40 -300 L 70 -360 L 20 -310 Z" fill="#f2c14e" />
        </g>
      );
    case "knight":
      return (
        <g>
          <path d="M -60 -150 L -62 -270 Q 0 -306 62 -270 L 60 -150 Z" fill="#a9b3bd" />
          <rect x={-46} y={-236} width={92} height={10} rx={3} fill="#2b2b2b" />
          <path d="M 0 -226 V -170" stroke="#8f9aa4" strokeWidth={6} />
        </g>
      );
    default:
      return null;
  }
};

export const Toon: React.FC<{ l: Look; a: Act; frame: number; seed?: number; flip?: boolean }> = ({ l, a, frame, seed = 0, flip }) => {
  const t = frame / 30;
  const mood = a.mood ?? "neutral";
  const mouth = a.mouth ?? "smile";
  const [lx, ly] = a.look ?? [0, 0];
  const cyc = (frame + seed * 41) % 112;
  const autoBlink = cyc < 2 ? 1 : cyc < 4 ? 0.55 : 0;
  const lid = Math.max(a.blink ?? 0, autoBlink, mood === "sly" || mood === "smug" ? 0.38 : 0, mood === "worried" || mood === "sad" ? 0.14 : 0);
  const br = Math.sin((frame + seed * 13) / 22) * 1.5;
  const walking = a.walk !== undefined;
  const ph = a.walk ?? 0;
  const bob = walking ? -Math.abs(Math.sin(ph)) * 7 : br;
  const legL = walking ? Math.sin(ph) * 9 : 0;
  const garment = l.garment ?? "tunic";
  const longHem = garment === "robe" || garment === "deel" || garment === "rags";
  const hem = garment === "robe" ? -14 : garment === "deel" ? -40 : garment === "rags" ? -30 : -60;
  const coat = l.coat;
  const swing = walking ? Math.sin(ph) * 16 : 0;
  const lArm: [number, number] = a.cangue ? [86, 0] : a.lArm ?? [6 + swing, 8];
  const rArm: [number, number] = a.cangue ? [86, 0] : a.rArm ?? [6 - swing, 8];
  const eyeY = -222;
  const eyeRy = mood === "surprised" || mood === "scared" ? 25 : 22;
  const legs = l.legs ?? "#4a3a30";
  const boots = l.boots ?? "#4a3426";
  const armourC = l.armourColor ?? "#8a6a4a";
  const sleeve = l.armour === "mail" ? "#9aa4ae" : coat;
  const cuff = l.trim;
  return (
    <g transform={flip ? "scale(-1 1)" : undefined} filter={`url(#${PAPER_ID})`}>
      {l.cloak && <path d="M -46 -170 Q -66 -90 -64 -24 L 64 -24 Q 66 -90 46 -170 Z" fill={l.cloak} transform={`translate(0 ${bob * 0.5})`} />}
      {/* legs */}
      {a.seated ? (
        <g>
          <path d="M -30 -70 Q -40 -40 -10 -36 L 30 -36 L 30 -62 Z" fill={legs} />
          <rect x={10} y={-40} width={24} height={44} rx={9} fill={legs} />
          <ellipse cx={28} cy={6} rx={22} ry={10} fill={boots} />
        </g>
      ) : (
        <g>
          <rect x={-27} y={-66} width={22} height={58 + (walking ? -legL * 0.3 : 0)} rx={8} fill={legs} transform={`translate(${legL * 0.6} 0)`} />
          <rect x={5} y={-66} width={22} height={58 + (walking ? legL * 0.3 : 0)} rx={8} fill={legs} transform={`translate(${-legL * 0.6} 0)`} />
          <path d={`M ${-40 + legL * 0.6} -2 Q ${-38 + legL * 0.6} -20 ${-18 + legL * 0.6} -22 L ${-4 + legL * 0.6} -22 L ${-4 + legL * 0.6} -2 Z`} fill={boots} />
          <path d={`M ${40 - legL * 0.6} -2 Q ${38 - legL * 0.6} -20 ${18 - legL * 0.6} -22 L ${4 - legL * 0.6} -22 L ${4 - legL * 0.6} -2 Z`} fill={boots} />
        </g>
      )}
      <g transform={`translate(0 ${bob})`}>
        <Arm side={-1} sleeve={sleeve} cuff={cuff} skin={l.skin} a={lArm} prop={a.lProp ?? null} glow={a.glow ?? 0} armour={l.armour === "lamellar" ? armourC : undefined} />
        {/* body */}
        <path d={`M -38 -172 Q -46 -168 -44 -150 L ${longHem ? -54 : -50} ${hem} Q 0 ${hem + 8} ${longHem ? 54 : 50} ${hem} L 44 -150 Q 46 -168 38 -172 Q 0 -178 -38 -172 Z`} fill={coat} />
        {garment === "rags" && <path d={`M -54 ${hem} l 10 14 l 8 -12 l 12 16 l 10 -14 l 12 12 l 10 -14 l 12 14 l 10 -12 l 12 10 l 2 -14 Z`} fill={coat} />}
        {garment === "deel" && (
          <g>
            <path d={`M -36 -172 Q -6 -150 26 -100 L 34 ${hem + 4} L 46 ${hem + 2} L 44 -150 Q 46 -168 38 -172 Z`} fill={l.coat2 ?? shade(coat, 0.86)} />
            {l.trim && <path d={`M -36 -172 Q -6 -150 26 -100 L 34 ${hem + 4}`} fill="none" stroke={l.trim} strokeWidth={9} strokeLinejoin="round" />}
            {l.trim && <path d={`M ${-54} ${hem} Q 0 ${hem + 8} 54 ${hem}`} fill="none" stroke={l.trim} strokeWidth={9} />}
          </g>
        )}
        {garment !== "deel" && <path d={`M -20 -150 L -26 ${hem + 4} M 18 -140 L 24 ${hem + 4}`} stroke={shade(coat, 0.85)} strokeWidth={3} opacity={0.6} />}
        {l.armour === "lamellar" &&
          [0, 1, 2, 3, 4].map((k) => (
            <g key={k}>
              <path d={`M -44 ${-164 + k * 15} Q 0 ${-158 + k * 15} 44 ${-164 + k * 15} L 45 ${-151 + k * 15} Q 0 ${-145 + k * 15} -45 ${-151 + k * 15} Z`} fill={k % 2 ? shade(armourC, 0.88) : armourC} />
              {[-30, -15, 0, 15, 30].map((x) => (
                <path key={x} d={`M ${x} ${-161 + k * 15} v 11`} stroke={shade(armourC, 0.7)} strokeWidth={2} />
              ))}
            </g>
          ))}
        {l.armour === "mail" && <path d="M -44 -168 Q 0 -176 44 -168 L 48 -90 Q 0 -84 -48 -90 Z" fill="#9aa4ae" />}
        {l.surcoat && (
          <g>
            <path d="M -36 -166 L -44 -40 Q 0 -32 44 -40 L 36 -166 Q 0 -172 -36 -166 Z" fill={l.surcoat} />
            <path d="M 0 -150 V -70 M -26 -122 H 26" stroke={l.crossColor ?? "#f4f1ea"} strokeWidth={12} />
          </g>
        )}
        {l.sash && <path d="M -47 -108 Q 0 -100 47 -108 L 48 -92 Q 0 -84 -48 -92 Z" fill={l.sash} />}
        {l.cloak && (
          <g>
            <path d="M -40 -172 Q -10 -150 0 -168 Q 10 -150 40 -172 Q 0 -184 -40 -172 Z" fill={shade(l.cloak, 1.08)} />
            <circle cx={-30} cy={-166} r={7} fill="#f2c14e" />
          </g>
        )}
        <rect x={-12} y={-182} width={24} height={16} fill={shade(l.skin, 0.9)} />
        {l.trim && garment === "deel" && <path d="M -26 -176 Q 0 -168 26 -176" stroke={l.trim} strokeWidth={8} fill="none" strokeLinecap="round" />}
        {/* head */}
        <g transform={`rotate(${a.tilt ?? 0} 0 -180)`}>
          <HairBack l={l} />
          <ellipse cx={-60} cy={-214} rx={8} ry={12} fill={shade(l.skin, 0.94)} />
          <ellipse cx={60} cy={-214} rx={8} ry={12} fill={shade(l.skin, 0.94)} />
          {l.earring && <circle cx={-60} cy={-198} r={5} fill="#f2c14e" />}
          <path d={HEAD} fill={l.skin} />
          <path d="M 30 -164 Q 52 -176 56 -206" fill="none" stroke={shade(l.skin, 0.9)} strokeWidth={6} opacity={0.5} />
          {l.cheeks && (
            <g fill="#e88a7a" opacity={0.35}>
              <ellipse cx={-38} cy={-192} rx={11} ry={7} />
              <ellipse cx={38} cy={-192} rx={11} ry={7} />
            </g>
          )}
          {[-1, 1].map((s) => {
            const cx = s * 21;
            const id = `k3eye${s}${seed}`;
            return (
              <g key={s}>
                <clipPath id={id}>
                  <ellipse cx={cx} cy={eyeY} rx={19} ry={eyeRy} />
                </clipPath>
                <ellipse cx={cx} cy={eyeY} rx={19} ry={eyeRy} fill="#fffdf8" />
                <g clipPath={`url(#${id})`}>
                  <circle cx={cx + lx * 8} cy={eyeY + 3 + ly * 7} r={mood === "surprised" || mood === "scared" ? 6 : 8} fill="#3a2418" />
                  <circle cx={cx + lx * 8 + 2.5} cy={eyeY + ly * 7} r={2.6} fill="#fff" />
                  <rect x={cx - 22} y={eyeY - eyeRy - 2} width={44} height={(eyeRy * 2 + 4) * lid} fill={shade(l.skin, 0.97)} />
                  {lid > 0.05 && <rect x={cx - 22} y={eyeY - eyeRy - 2 + (eyeRy * 2 + 4) * lid - 2} width={44} height={3} fill={shade(l.skin, 0.7)} />}
                </g>
              </g>
            );
          })}
          {[-1, 1].map((s) => (
            <path key={s} d={browPath(mood, s as -1 | 1)} fill="none" stroke={shade(l.beardColor ?? l.hair, 0.6)} strokeWidth={7} strokeLinecap="round" />
          ))}
          <path d="M -4 -204 Q 2 -194 -6 -190" fill="none" stroke={shade(l.skin, 0.75)} strokeWidth={3.5} strokeLinecap="round" />
          {l.scar && <path d="M 30 -246 L 44 -206 M 32 -236 l 8 -2 M 36 -226 l 8 -2 M 40 -216 l 8 -2" stroke="#b5615a" strokeWidth={3} strokeLinecap="round" />}
          {l.beard === "long" && <path d="M -44 -196 Q -48 -110 0 -92 Q 48 -110 44 -196 Q 26 -168 0 -170 Q -26 -168 -44 -196 Z" fill={l.beardColor ?? l.hair} />}
          {l.beard === "full" && <path d="M -56 -214 Q -56 -140 0 -128 Q 56 -140 56 -214 Q 40 -168 0 -166 Q -40 -168 -56 -214 Z" fill={l.beardColor ?? l.hair} />}
          {l.beard === "short" && <path d="M -46 -200 Q -44 -150 0 -146 Q 44 -150 46 -200 Q 30 -170 0 -168 Q -30 -170 -46 -200 Z" fill={l.beardColor ?? l.hair} />}
          {mouthArt(mouth, a.talk)}
          {l.beard === "goatee" && <path d="M -12 -166 Q 0 -160 12 -166 L 8 -132 Q 0 -126 -8 -132 Z" fill={l.beardColor ?? l.hair} />}
          {l.moustache === "mongol" && <path d="M -2 -194 Q -22 -194 -30 -160 Q -26 -186 -6 -188 Q 0 -190 6 -188 Q 26 -186 30 -160 Q 22 -194 2 -194 Z" fill={l.beardColor ?? l.hair} />}
          {l.moustache === "big" && <path d="M -2 -194 Q -26 -196 -38 -168 Q -30 -186 -14 -184 Q -6 -186 0 -190 Q 6 -186 14 -184 Q 30 -186 38 -168 Q 26 -196 2 -194 Z" fill={l.beardColor ?? l.hair} />}
          {l.moustache === "thin" && <path d="M -22 -186 Q -10 -194 0 -190 Q 10 -194 22 -186" stroke={l.beardColor ?? l.hair} strokeWidth={5} fill="none" strokeLinecap="round" />}
          {l.moustache === "curl" && <path d="M 0 -190 Q -18 -196 -28 -186 Q -36 -178 -30 -172 M 0 -190 Q 18 -196 28 -186 Q 36 -178 30 -172" stroke={l.beardColor ?? l.hair} strokeWidth={6} fill="none" strokeLinecap="round" />}
          {a.sweat && <path d="M 50 -262 q 8 12 0 18 q -8 -6 0 -18 z" fill="#9fd6f4" />}
          <HairFront l={l} />
          <Hat l={l} t={t} />
        </g>
        <Arm side={1} sleeve={sleeve} cuff={cuff} skin={l.skin} a={rArm} prop={a.rProp ?? null} glow={a.glow ?? 0} armour={l.armour === "lamellar" ? armourC : undefined} />
        {a.cangue && (
          <g>
            <rect x={-150} y={-196} width={300} height={44} rx={6} fill="#8a5a33" />
            <path d="M -140 -186 H 140 M -140 -164 H 140" stroke="#6b4429" strokeWidth={3} />
            <rect x={-24} y={-198} width={48} height={8} fill="#5b3a24" />
            {[-118, 118].map((x) => (
              <circle key={x} cx={x} cy={-174} r={9} fill="#4a2e1c" />
            ))}
          </g>
        )}
        {a.tied && (
          <g stroke="#c9a37a" strokeWidth={7} fill="none" strokeLinecap="round">
            <path d="M -58 -140 Q 0 -128 58 -140" />
            <path d="M -60 -116 Q 0 -104 60 -116" />
            <path d="M 0 -104 Q 6 -60 30 -20" />
          </g>
        )}
      </g>
    </g>
  );
};

// Baby in swaddling (for the 1162 birth scene)
export const Baby: React.FC<{ skin: string; wrap: string; fist?: boolean; frame: number }> = ({ skin, wrap, fist, frame }) => {
  const cry = Math.sin(frame / 5) > 0.6;
  return (
    <g filter={`url(#${PAPER_ID})`}>
      <path d="M -60 -10 Q -70 -60 -20 -70 L 50 -66 Q 70 -40 56 -6 Q 0 8 -60 -10 Z" fill={wrap} />
      <circle cx={-46} cy={-62} r={34} fill={skin} />
      <path d="M -60 -66 q 6 -6 12 0 M -42 -66 q 6 -6 12 0" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <ellipse cx={-44} cy={-48} rx={6} ry={cry ? 5 : 2} fill="#6b2a24" />
      {fist && (
        <g transform="translate(-6 -80)">
          <circle r={13} fill={skin} />
          <path d="M -8 -4 h 16 M -8 2 h 16" stroke={shade(skin, 0.8)} strokeWidth={2} />
        </g>
      )}
    </g>
  );
};
