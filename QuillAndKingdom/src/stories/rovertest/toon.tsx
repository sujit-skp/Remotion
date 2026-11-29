// Style test: flat cut-out puppet (big head, swappable eyes / brows / mouth, posable arms, paper grain).
// Local units: feet at (0,0), head top near y = -285. One unit ≈ 0.6 cm at the default 1.75 m height.
import React from "react";

export type Mood = "neutral" | "happy" | "worried" | "angry" | "smug" | "surprised" | "sly";
export type Mouth = "smile" | "grin" | "open" | "o" | "frown" | "flat" | "smirk" | "grit";
export type Prop = "staff" | "hoe" | "amphora" | "spear" | "scroll" | "coin" | null;

export type Look = {
  skin: string;
  hair: string;
  hairStyle: "gaul" | "braid" | "short" | "druid" | "caesar" | "helmet";
  tunic: string;
  tunic2?: string; // plaid stripe colour
  legs: string;
  robe?: boolean; // long garment down to the shoes
  cloak?: string;
  moustache?: boolean;
  beard?: "long" | "short";
  torc?: boolean;
  laurel?: boolean;
  belt?: string;
  armour?: boolean;
  shield?: string;
  wreath?: boolean;
};

export type Act = {
  mood?: Mood;
  mouth?: Mouth;
  look?: [number, number]; // -1..1 pupils
  tilt?: number; // head tilt, degrees
  lArm?: [number, number]; // [shoulder raise outward, elbow bend] degrees
  rArm?: [number, number];
  lProp?: Prop;
  rProp?: Prop;
  walk?: number; // walk phase (radians); undefined = standing
  blink?: number; // 0..1 forced lid
  breathe?: number; // frame for idle breathing
  glow?: number; // staff glow 0..1
};

const PAPER_ID = "rt-paper";
export const PaperDefs: React.FC = () => (
  <defs>
    <filter id={PAPER_ID} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0.18 0" result="g" />
      <feComposite in="g" in2="SourceGraphic" operator="in" result="gi" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="gi" />
      </feMerge>
    </filter>
    <pattern id="rt-plaid-red" width="34" height="34" patternUnits="userSpaceOnUse">
      <rect width="34" height="34" fill="#c8443a" />
      <rect x="0" y="12" width="34" height="8" fill="#2f6fb2" opacity="0.75" />
      <rect x="12" y="0" width="8" height="34" fill="#2f6fb2" opacity="0.6" />
      <rect x="0" y="27" width="34" height="2" fill="#f2c14e" opacity="0.8" />
    </pattern>
    <pattern id="rt-plaid-green" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="#3e8c5a" />
      <rect x="0" y="10" width="28" height="6" fill="#f2c14e" opacity="0.65" />
      <rect x="10" y="0" width="6" height="28" fill="#f2c14e" opacity="0.5" />
    </pattern>
    <pattern id="rt-plaid-blue" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="#3d63a8" />
      <rect x="0" y="10" width="28" height="6" fill="#e9e0c8" opacity="0.55" />
      <rect x="10" y="0" width="6" height="28" fill="#e9e0c8" opacity="0.45" />
    </pattern>
  </defs>
);

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  const r = f(n >> 16);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
};

const INK = "#2b211b";

const PropArt: React.FC<{ p: Prop; glow: number }> = ({ p, glow }) => {
  // drawn in hand space, kept upright by the caller; (0,0) = grip
  switch (p) {
    case "staff":
      return (
        <g>
          <rect x={-5} y={-190} width={10} height={300} rx={5} fill="#7a5130" />
          <path d="M -5 -190 q -16 -22 2 -40 q 22 -14 26 10 q 2 14 -12 18" fill="none" stroke="#7a5130" strokeWidth={9} strokeLinecap="round" />
          <circle cx={6} cy={-214} r={16 + glow * 10} fill="#9ef0ff" opacity={0.25 + glow * 0.5} />
          <circle cx={6} cy={-214} r={8} fill="#e8fdff" opacity={0.6 + glow * 0.4} />
        </g>
      );
    case "hoe":
      return (
        <g>
          <rect x={-4.5} y={-150} width={9} height={240} rx={4} fill="#8a5a33" />
          <path d="M -4 -150 l 42 -6 l 4 22 l -46 4 z" fill="#8d949b" />
        </g>
      );
    case "spear":
      return (
        <g>
          <rect x={-4} y={-230} width={8} height={330} rx={4} fill="#7a5130" />
          <path d="M 0 -270 l 11 34 l -11 8 l -11 -8 z" fill="#b9c1c9" />
        </g>
      );
    case "amphora":
      return (
        <g transform="translate(-6 -6) rotate(-14)">
          <path d="M 0 -70 C 30 -66 40 -30 32 6 C 26 34 10 52 0 64 C -10 52 -26 34 -32 6 C -40 -30 -30 -66 0 -70 Z" fill="#c8693b" />
          <rect x={-8} y={-96} width={16} height={30} fill="#b25c32" />
          <rect x={-12} y={-100} width={24} height={7} rx={3} fill="#a5532d" />
          <path d="M -9 -90 q -22 6 -18 30" fill="none" stroke="#a5532d" strokeWidth={6} />
          <path d="M 9 -90 q 22 6 18 30" fill="none" stroke="#a5532d" strokeWidth={6} />
          <path d="M -26 -10 q 26 10 52 0" fill="none" stroke="#e08a5c" strokeWidth={5} opacity={0.7} />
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
    case "coin":
      return (
        <g transform="translate(0 -14)">
          <circle r={11} fill="#f2c14e" />
          <circle r={7} fill="none" stroke="#c99a2e" strokeWidth={2} />
        </g>
      );
    default:
      return null;
  }
};

// Arm hanging from the shoulder: rotate(raise) at shoulder, rotate(bend) at elbow. Mirrored for the right side.
const Arm: React.FC<{ side: -1 | 1; sleeve: string; skin: string; a: [number, number]; prop: Prop; glow: number }> = ({ side, sleeve, skin, a, prop, glow }) => {
  const [raise, bend] = a;
  return (
    <g transform={`translate(${side * 38} -160) scale(${side} 1)`}>
      <g transform={`rotate(${-raise})`}>
        <rect x={-11} y={-6} width={22} height={58} rx={11} fill={sleeve} />
        <g transform={`translate(0 50) rotate(${-bend})`}>
          <rect x={-10} y={-6} width={20} height={34} rx={10} fill={sleeve} />
          <rect x={-8} y={22} width={16} height={18} rx={7} fill={skin} />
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

const browPath = (mood: Mood, side: -1 | 1) => {
  // side -1 = left eye; returns [y inner, y outer] offsets
  const m: Record<Mood, [number, number]> = {
    neutral: [0, 0],
    happy: [-4, -2],
    worried: [-10, 4],
    angry: [9, -6],
    smug: [2, -5],
    surprised: [-12, -10],
    sly: [6, -4],
  };
  const [inner, outer] = m[mood];
  const yi = -258 + inner;
  const yo = -256 + outer;
  const xi = side * 7;
  const xo = side * 40;
  return `M ${xo} ${yo} Q ${(xi + xo) / 2} ${Math.min(yi, yo) - 6} ${xi} ${yi}`;
};

const mouthArt = (m: Mouth) => {
  const y = -178;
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
  switch (l.hairStyle) {
    case "gaul":
      return (
        <g fill={l.hair}>
          <path d="M -66 -250 Q -70 -170 -58 -120 L -36 -120 Q -44 -180 -40 -230 Z" />
          <path d="M 66 -250 Q 70 -170 58 -120 L 36 -120 Q 44 -180 40 -230 Z" />
        </g>
      );
    case "braid":
      return (
        <g fill={l.hair}>
          <path d="M -64 -246 Q -74 -150 -54 -96 L -30 -100 Q -44 -170 -40 -236 Z" />
          <path d="M 64 -246 Q 74 -150 54 -96 L 30 -100 Q 44 -170 40 -236 Z" />
        </g>
      );
    case "druid":
      return (
        <g fill={l.hair}>
          <path d="M -64 -238 Q -72 -170 -56 -132 L -38 -136 Q -46 -186 -46 -226 Z" />
          <path d="M 64 -238 Q 72 -170 56 -132 L 38 -136 Q 46 -186 46 -226 Z" />
        </g>
      );
    default:
      return null;
  }
};

const HairFront: React.FC<{ l: Look }> = ({ l }) => {
  const d = shade(l.hair, 0.82);
  switch (l.hairStyle) {
    case "gaul":
      return (
        <g>
          <path d="M -60 -236 Q -64 -288 0 -292 Q 64 -288 60 -236 Q 40 -262 0 -258 Q -40 -262 -60 -236 Z" fill={l.hair} />
          <path d="M -20 -270 q 10 -10 26 -12 M 10 -266 q 14 -6 28 -2" stroke={d} strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* side braids */}
          {[-1, 1].map((s) => (
            <g key={s} transform={`translate(${s * 62} -206)`}>
              {[0, 1, 2, 3].map((k) => (
                <ellipse key={k} cx={0} cy={k * 17} rx={10} ry={10} fill={k % 2 ? d : l.hair} />
              ))}
              <rect x={-7} y={62} width={14} height={7} rx={3} fill="#c8443a" />
            </g>
          ))}
        </g>
      );
    case "braid":
      return (
        <g>
          <path d="M -60 -230 Q -66 -290 0 -292 Q 66 -290 60 -230 Q 46 -268 4 -264 Q -10 -248 -36 -250 Q -52 -246 -60 -230 Z" fill={l.hair} />
          <path d="M -6 -282 q -16 12 -24 26" stroke={d} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      );
    case "short":
      return (
        <g>
          <path d="M -60 -234 Q -66 -290 0 -292 Q 66 -290 60 -234 Q 54 -256 30 -262 Q 10 -252 -10 -262 Q -40 -258 -60 -234 Z" fill={l.hair} />
        </g>
      );
    case "druid":
      return (
        <g>
          <path d="M -60 -238 Q -64 -258 -50 -262 Q -40 -246 -44 -228 Z M 60 -238 Q 64 -258 50 -262 Q 40 -246 44 -228 Z" fill={l.hair} />
          {l.wreath &&
            Array.from({ length: 9 }).map((_, i) => {
              const a = Math.PI * (0.08 + (i / 8) * 0.84);
              return <ellipse key={i} cx={-Math.cos(a) * 58} cy={-262 - Math.sin(a) * 18} rx={11} ry={6} fill={i % 2 ? "#4f9a45" : "#5fae52"} transform={`rotate(${(a * 180) / Math.PI - 90} ${-Math.cos(a) * 58} ${-262 - Math.sin(a) * 18})`} />;
            })}
        </g>
      );
    case "caesar":
      return (
        <g>
          <path d="M -60 -232 Q -64 -288 0 -290 Q 64 -288 60 -232 Q 52 -258 34 -262 L 26 -252 L 20 -264 L 8 -254 L 0 -266 L -10 -254 L -20 -264 L -28 -252 L -36 -262 Q -54 -256 -60 -232 Z" fill={l.hair} />
          {l.laurel &&
            [-1, 1].map((s) =>
              Array.from({ length: 6 }).map((_, i) => {
                const x = s * (16 + i * 8.5);
                const y = -282 + i * i * 1.1;
                return <ellipse key={`${s}${i}`} cx={x} cy={y} rx={9} ry={4.5} fill={i % 2 ? "#d6b24a" : "#9cbf4e"} transform={`rotate(${s * (20 + i * 9)} ${x} ${y})`} />;
              }),
            )}
        </g>
      );
    case "helmet":
      return (
        <g>
          <path d="M -64 -228 Q -66 -298 0 -300 Q 66 -298 64 -228 L 52 -228 Q 50 -264 0 -266 Q -50 -264 -52 -228 Z" fill="#a9b3bd" />
          <path d="M -64 -228 L -64 -190 L -50 -186 L -52 -228 Z M 64 -228 L 64 -190 L 50 -186 L 52 -228 Z" fill="#9aa4ae" />
          <path d="M -40 -300 Q 0 -340 40 -300 Q 0 -312 -40 -300 Z" fill="#d23c33" />
          <rect x={-6} y={-306} width={12} height={10} fill="#8f9aa4" />
          <path d="M -60 -246 H 60" stroke="#8f9aa4" strokeWidth={6} />
        </g>
      );
    default:
      return null;
  }
};

export const Toon: React.FC<{ l: Look; a: Act; frame: number; seed?: number; flip?: boolean }> = ({ l, a, frame, seed = 0, flip }) => {
  const mood = a.mood ?? "neutral";
  const mouth = a.mouth ?? "smile";
  const [lx, ly] = a.look ?? [0, 0];
  const cyc = (frame + seed * 41) % 112;
  const autoBlink = cyc < 2 ? 1 : cyc < 4 ? 0.55 : 0;
  const lid = Math.max(a.blink ?? 0, autoBlink, mood === "sly" || mood === "smug" ? 0.38 : 0, mood === "worried" ? 0.12 : 0);
  const br = Math.sin(((a.breathe ?? frame) + seed * 13) / 22) * 1.5;
  const walking = a.walk !== undefined;
  const ph = a.walk ?? 0;
  const bob = walking ? -Math.abs(Math.sin(ph)) * 7 : br;
  const legL = walking ? Math.sin(ph) * 9 : 0;
  const sleeve = l.tunic2 ? l.tunic : l.tunic;
  const tunicFill = l.tunic.startsWith("url") ? l.tunic : l.tunic;
  const tunicShade = l.tunic.startsWith("url") ? "#00000022" : shade(l.tunic, 0.85);
  const swing = walking ? Math.sin(ph) * 16 : 0;
  const lArm: [number, number] = a.lArm ?? [6 + swing, 8];
  const rArm: [number, number] = a.rArm ?? [6 - swing, 8];
  const hem = l.robe ? -14 : -60;
  const sleeveCol = l.tunic.startsWith("url") ? (l.tunic2 ?? "#c8443a") : sleeve;
  const eyeY = -222;
  const surprised = mood === "surprised";
  const eyeRy = surprised ? 25 : 22;
  return (
    <g transform={flip ? "scale(-1 1)" : undefined} filter={`url(#${PAPER_ID})`}>
      {/* cloak behind */}
      {l.cloak && <path d="M -46 -170 Q -66 -90 -64 -24 L 64 -24 Q 66 -90 46 -170 Z" fill={l.cloak} transform={`translate(0 ${bob * 0.5})`} />}
      {/* legs + shoes */}
      <g>
        <rect x={-27} y={-66} width={22} height={58 + (walking ? -legL * 0.3 : 0)} rx={8} fill={l.legs} transform={`translate(${legL * 0.6} 0)`} />
        <rect x={5} y={-66} width={22} height={58 + (walking ? legL * 0.3 : 0)} rx={8} fill={l.legs} transform={`translate(${-legL * 0.6} 0)`} />
        <ellipse cx={-18 + legL * 0.6} cy={-7} rx={21} ry={9} fill="#4a3426" />
        <ellipse cx={18 - legL * 0.6} cy={-7} rx={21} ry={9} fill="#4a3426" />
      </g>
      <g transform={`translate(0 ${bob})`}>
        {/* far arm (left) drawn behind body */}
        <Arm side={-1} sleeve={sleeveCol} skin={l.skin} a={lArm} prop={a.lProp ?? null} glow={a.glow ?? 0} />
        {/* body */}
        <path d={`M -38 -172 Q -46 -168 -44 -150 L ${l.robe ? -54 : -50} ${hem} Q 0 ${hem + 8} ${l.robe ? 54 : 50} ${hem} L 44 -150 Q 46 -168 38 -172 Q 0 -178 -38 -172 Z`} fill={tunicFill} />
        <path d={`M -20 -150 L -26 ${hem + 4} M 18 -140 L 24 ${hem + 4}`} stroke={tunicShade} strokeWidth={3} opacity={0.6} />
        {l.armour && (
          <g>
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M -42 ${-166 + k * 18} Q 0 ${-158 + k * 18} 42 ${-166 + k * 18} L 43 ${-154 + k * 18} Q 0 ${-146 + k * 18} -43 ${-154 + k * 18} Z`} fill={k % 2 ? "#9aa4ae" : "#b4bdc6"} />
            ))}
          </g>
        )}
        {l.belt && <path d="M -46 -104 Q 0 -98 46 -104 L 47 -92 Q 0 -86 -47 -92 Z" fill={l.belt} />}
        {l.belt && <rect x={-8} y={-104} width={16} height={14} rx={3} fill="#f2c14e" />}
        {l.cloak && (
          <g>
            <path d="M -40 -172 Q -10 -150 0 -168 Q 10 -150 40 -172 Q 0 -184 -40 -172 Z" fill={shade(l.cloak, 1.08)} />
            <circle cx={-30} cy={-166} r={7} fill="#f2c14e" />
          </g>
        )}
        {/* neck + torc */}
        <rect x={-12} y={-182} width={24} height={16} fill={shade(l.skin, 0.9)} />
        {l.torc && <path d="M -24 -172 Q 0 -158 24 -172" fill="none" stroke="#f2c14e" strokeWidth={7} strokeLinecap="round" />}
        {/* head */}
        <g transform={`rotate(${a.tilt ?? 0} 0 -180)`}>
          <HairBack l={l} />
          <ellipse cx={-60} cy={-214} rx={8} ry={12} fill={shade(l.skin, 0.94)} />
          <ellipse cx={60} cy={-214} rx={8} ry={12} fill={shade(l.skin, 0.94)} />
          <path d={HEAD} fill={l.skin} />
          <path d="M 30 -164 Q 52 -176 56 -206" fill="none" stroke={shade(l.skin, 0.9)} strokeWidth={6} opacity={0.5} />
          {/* eyes */}
          {[-1, 1].map((s) => {
            const cx = s * 21;
            const id = `eye${s}${seed}`;
            return (
              <g key={s}>
                <clipPath id={id}>
                  <ellipse cx={cx} cy={eyeY} rx={19} ry={eyeRy} />
                </clipPath>
                <ellipse cx={cx} cy={eyeY} rx={19} ry={eyeRy} fill="#fffdf8" />
                <g clipPath={`url(#${id})`}>
                  <circle cx={cx + lx * 8} cy={eyeY + 3 + ly * 7} r={surprised ? 6 : 8} fill="#3a2418" />
                  <circle cx={cx + lx * 8 + 2.5} cy={eyeY + ly * 7} r={2.6} fill="#fff" />
                  <rect x={cx - 22} y={eyeY - eyeRy - 2} width={44} height={(eyeRy * 2 + 4) * lid} fill={shade(l.skin, 0.97)} />
                  {lid > 0.05 && <rect x={cx - 22} y={eyeY - eyeRy - 2 + (eyeRy * 2 + 4) * lid - 2} width={44} height={3} fill={shade(l.skin, 0.7)} />}
                </g>
              </g>
            );
          })}
          {/* brows */}
          {(l.hairStyle !== "helmet" || true) &&
            [-1, 1].map((s) => (
              <path key={s} d={browPath(mood, s as -1 | 1)} fill="none" stroke={l.hairStyle === "druid" ? "#d9d4c8" : shade(l.hair, 0.6)} strokeWidth={7} strokeLinecap="round" />
            ))}
          {/* nose */}
          <path d="M -4 -204 Q 2 -194 -6 -190" fill="none" stroke={shade(l.skin, 0.75)} strokeWidth={3.5} strokeLinecap="round" />
          {l.beard === "long" && <path d="M -44 -196 Q -48 -110 0 -92 Q 48 -110 44 -196 Q 26 -168 0 -170 Q -26 -168 -44 -196 Z" fill={l.hair} />}
          {l.beard === "short" && <path d="M -46 -200 Q -44 -150 0 -146 Q 44 -150 46 -200 Q 30 -170 0 -168 Q -30 -170 -46 -200 Z" fill={l.hair} />}
          {mouthArt(mouth)}
          {l.moustache && <path d="M -2 -194 Q -26 -196 -38 -168 Q -30 -186 -14 -184 Q -6 -186 0 -190 Q 6 -186 14 -184 Q 30 -186 38 -168 Q 26 -196 2 -194 Z" fill={shade(l.hair, 0.92)} />}
          <HairFront l={l} />
        </g>
        {/* near arm (right) */}
        <Arm side={1} sleeve={sleeveCol} skin={l.skin} a={rArm} prop={a.rProp ?? null} glow={a.glow ?? 0} />
        {l.shield && (
          <g transform="translate(-30 -96)">
            <rect x={-40} y={-62} width={80} height={124} rx={10} fill={l.shield} />
            <rect x={-40} y={-62} width={80} height={124} rx={10} fill="none" stroke="#f2c14e" strokeWidth={6} />
            <circle r={14} fill="#c9ced4" />
            <path d="M -30 -40 L 30 40 M 30 -40 L -30 40" stroke="#f2c14e" strokeWidth={4} opacity={0.8} />
          </g>
        )}
      </g>
    </g>
  );
};

// The cast (original designs for this test)
export const CAST: Record<string, Look> = {
  chief: { skin: "#f1c19a", hair: "#e9b24a", hairStyle: "gaul", tunic: "url(#rt-plaid-red)", tunic2: "#c8443a", legs: "url(#rt-plaid-green)", cloak: "#2f7d4f", moustache: true, torc: true, belt: "#6b4429" },
  woman: { skin: "#eab38c", hair: "#b0472c", hairStyle: "braid", tunic: "#3f9a6e", legs: "#3f9a6e", robe: true, belt: "#7a5130" },
  farmer: { skin: "#d99a6c", hair: "#5b3a24", hairStyle: "short", tunic: "#e6d2a4", legs: "url(#rt-plaid-blue)", beard: "short", belt: "#7a5130" },
  druid: { skin: "#f0c8a8", hair: "#f5f2ea", hairStyle: "druid", tunic: "#f7f4ec", legs: "#f7f4ec", robe: true, beard: "long", wreath: true, belt: "#c9a35a" },
  caesar: { skin: "#e8b48c", hair: "#4a3426", hairStyle: "caesar", tunic: "#f6efdf", legs: "#e8b48c", cloak: "#c8302c", laurel: true, belt: "#c99a2e" },
  legion: { skin: "#d9a07a", hair: "#3c2a1e", hairStyle: "helmet", tunic: "#c8302c", legs: "#d9a07a", armour: true, shield: "#c8302c", belt: "#6b4429" },
};
