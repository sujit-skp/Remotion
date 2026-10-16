import React, { useId } from "react";
import { HideCtx } from "../GoldenGoose/hide";
import { Eye, Mood, Mouth, StarShape } from "../Pumpkin/cast";
import { B, P, Pt, blend, blink, ink, ol } from "./theme";

// Boo, the three attic ghosts, and the story's props. Origins: a ghost's origin is the bottom of its wavy tail;
// a prop's origin is where it rests (the bottom middle). `t` (seconds) drives blinks, the tail wave and shivers.

const useUid = () => useId().replace(/:/g, "");
const line = (fill: string, w = 2.6) => ({ stroke: fill === B.ghost || fill === B.icy ? B.ghostLine : ink(fill, 0.78), strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

// A four-point twinkle
export const Spark: React.FC<{ x: number; y: number; r: number; col?: string; o?: number; rot?: number }> = ({ x, y, r, col = "#ffffff", o = 1, rot = 0 }) => (
  <path d={`M 0 ${-r} Q ${r * 0.16} ${-r * 0.16} ${r} 0 Q ${r * 0.16} ${r * 0.16} 0 ${r} Q ${-r * 0.16} ${r * 0.16} ${-r} 0 Q ${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`} fill={col} opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`} />
);

// The ghost body outline: a round marshmallow dome with three soft scallops at the bottom that wave with t.
const ghostPath = (w: number, h: number, t: number, wave: number) => {
  const sc = 3;
  const y0 = 0;
  const bumps = Array.from({ length: sc }, (_, i) => {
    const x1 = w / 2 - (i * w) / sc;
    const x2 = w / 2 - ((i + 1) * w) / sc;
    const dip = 22 + Math.sin(t * 4 + i * 1.9) * 7 * wave;
    return `Q ${(x1 + x2) / 2} ${y0 + dip} ${x2} ${y0 - (i === sc - 1 ? 0 : 4)}`;
  }).join(" ");
  return `M ${-w / 2} ${y0} C ${-w * 0.56} ${-h * 0.55} ${-w * 0.48} ${-h} 0 ${-h} C ${w * 0.48} ${-h} ${w * 0.56} ${-h * 0.55} ${w / 2} ${y0} ${bumps.replace(/^Q/, "Q")} Z`;
};

export type BooArms = "down" | "up" | "hug" | "wave" | "reach" | "hold";
export type BooProps = {
  t: number;
  s?: number;
  mood?: Mood | "meep";
  talk?: number;
  look?: Pt;
  scared?: number; // 0..1: icy-blue tint + shiver
  blush?: number; // 0..1: bubblegum cheeks + pink tint
  glow?: number; // 0..1: pearly starlight from the tummy outward
  sparkle?: number; // 0..1: the tiny tummy sparkle (sec. 4–5)
  arms?: BooArms;
  hat?: "witch" | "leaf" | null;
  badge?: boolean; // Toby's golden star-badge (the ending)
  face?: 1 | -1; // which way the body leans / arms favour
  wave?: number; // tail wave strength
  tilt?: number; // body lean in degrees (floating, looping)
  shadowAt?: number; // draw a soft ground shadow this many px below the tail (0 = none)
};

const Arm: React.FC<{ x: number; y: number; a: number; fill: string; side: 1 | -1 }> = ({ x, y, a, fill, side }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M 0 -14 Q ${side * 46} -20 ${side * 52} 2 Q ${side * 46} 20 0 14 Z`} fill={fill} {...line(fill, 2.4)} />
  </g>
);

export const Boo: React.FC<BooProps> = ({ t, s = 1, mood = "smile", talk = 0, look = [0, 0], scared = 0, blush = 0, glow = 0, sparkle = 0, arms = "down", hat = null, badge = false, face = 1, wave = 1, tilt = 0, shadowAt = 0 }) => {
  const hidden = React.useContext(HideCtx);
  const id = useUid();
  if (hidden) return null;
  const Wd = 190;
  const Ht = 215;
  const breathe = 1 + Math.sin(t * 2.4) * 0.014;
  const shiver = Math.sin(t * 45) * 3 * scared;
  const bob = Math.sin(t * 2) * 6;
  const body = blend(blend(B.ghost, B.icy, scared), "#ffe0ef", blush * 0.35);
  const shade = blend(B.ghostShade, B.icyShade, scared);
  const open = blink(t, 5);
  const er = 27;
  const ey = -Ht * 0.6;
  const armA: Record<BooArms, [number, number]> = { down: [28, -28], up: [-58, 58], hug: [62, -62], wave: [28, 70], reach: [-30, 30], hold: [45, -45] };
  const [aL, aR] = armA[arms];
  const waveA = arms === "wave" ? Math.sin(t * 9) * 18 : 0;
  const mouthMood: Mood = mood === "meep" ? "wow" : mood;
  return (
    <g>
      {shadowAt > 0 && <ellipse cx={0} cy={shadowAt} rx={Wd * 0.42 * s} ry={14 * s} fill="#000" opacity={0.18} />}
      <g transform={`translate(${shiver} ${bob}) rotate(${tilt}) scale(${s * face} ${s})`}>
        <defs>
          <radialGradient id={`bb${id}`} cx="0.38" cy="0.32" r="0.8">
            <stop offset="0" stopColor={body} />
            <stop offset="0.7" stopColor={body} />
            <stop offset="1" stopColor={shade} />
          </radialGradient>
          <radialGradient id={`bg${id}`}>
            <stop offset="0" stopColor="#ffffff" stopOpacity={1} />
            <stop offset="0.3" stopColor={B.pearl} stopOpacity={0.85} />
            <stop offset="0.6" stopColor={B.pearlGlow} stopOpacity={0.4} />
            <stop offset="1" stopColor={B.pearlGlow} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`bw${id}`}>
            <stop offset="0" stopColor={B.pearlWarm} stopOpacity={0.9} />
            <stop offset="1" stopColor={B.pearlWarm} stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* starlight aura: a big halo and a warm inner ring */}
        {glow > 0.01 && (
          <g opacity={glow}>
            <ellipse cx={0} cy={-Ht * 0.5} rx={Wd * 1.9} ry={Ht * 1.55} fill={`url(#bg${id})`} />
            <ellipse cx={0} cy={-Ht * 0.45} rx={Wd * 0.95} ry={Ht * 0.8} fill={`url(#bw${id})`} opacity={0.6} />
          </g>
        )}
        <g transform={`scale(${breathe} ${1 / breathe})`}>
          <Arm x={-Wd * 0.44} y={-Ht * 0.36} a={aL} fill={body} side={-1} />
          <Arm x={Wd * 0.44} y={-Ht * 0.36} a={aR + waveA} fill={body} side={1} />
          <path d={ghostPath(Wd, Ht, t, wave)} fill={`url(#bb${id})`} {...line(B.ghost, 2.8)} />
          {/* tummy light: the sparkle (sec. 4–5) and the full glow (sec. 6+) */}
          {glow > 0.01 && <ellipse cx={0} cy={-Ht * 0.34} rx={Wd * 0.4} ry={Ht * 0.3} fill={`url(#bg${id})`} opacity={glow} />}
          {sparkle > 0.01 && (
            <g opacity={sparkle}>
              <circle cx={6} cy={-Ht * 0.3} r={26} fill={B.pearlGlow} opacity={0.45} />
              <Spark x={6} y={-Ht * 0.3} r={22} col="#ffffff" rot={t * 40} />
              <Spark x={-34} y={-Ht * 0.52} r={10} col={B.pearlGlow} rot={45} />
            </g>
          )}
          {/* gloss */}
          <ellipse cx={-Wd * 0.26} cy={-Ht * 0.78} rx={14} ry={26} fill="#ffffff" opacity={0.8} transform={`rotate(24 ${-Wd * 0.26} ${-Ht * 0.78})`} />
          {/* face */}
          <Eye x={-Wd * 0.2} y={ey} r={er} open={mood === "sleep" ? 0 : open} look={look} happy={mood === "laugh"} />
          <Eye x={Wd * 0.2} y={ey} r={er} open={mood === "sleep" ? 0 : open} look={look} happy={mood === "laugh"} />
          {(mood === "sad" || mood === "scared" || mood === "think") &&
            [-1, 1].map((k) => <path key={k} d={`M ${k * Wd * 0.1} ${ey - er * 1.62} L ${k * Wd * 0.3} ${ey - er * 1.22}`} stroke={P.eye} strokeWidth={4} strokeLinecap="round" />)}
          {[-1, 1].map((k) => (
            <ellipse key={k} cx={k * Wd * 0.33} cy={ey + er * 1.2} rx={er * (0.58 + blush * 0.2)} ry={er * (0.34 + blush * 0.1)} fill={blend("#ff9ac0", B.blush, blush)} opacity={0.7 + blush * 0.3} />
          ))}
          {mood === "meep" ? (
            <ellipse cx={0} cy={ey + er * 1.55} rx={7} ry={9} fill={P.mouth} {...ol(P.mouth, 1.6)} />
          ) : (
            <Mouth x={0} y={ey + er * 1.4} w={Wd * 0.26} mood={mouthMood} talk={talk} />
          )}
          {badge && (
            <g transform={`translate(${Wd * 0.2} ${-Ht * 0.28})`}>
              <circle r={22} fill={P.glow} opacity={0.5} />
              <StarShape r={15} fill={P.star} />
            </g>
          )}
          {/* hats sit on top of the dome, above the eyes */}
          {hat === "witch" && (
            <g transform={`translate(${Wd * 0.06} ${-Ht + 14}) rotate(-8) scale(0.62)`}>
              <WitchHat />
            </g>
          )}
          {hat === "leaf" && (
            <g transform={`translate(${Wd * 0.04} ${-Ht + 8}) rotate(-14)`}>
              <path d="M -44 0 C -30 -34 24 -38 46 -6 C 20 10 -20 10 -44 0 Z" fill={P.treeLeafA} {...ol(P.treeLeafA)} />
              <path d="M -38 -2 Q 0 -14 40 -6" fill="none" stroke={ink(P.treeLeafA, 0.75)} strokeWidth={2.4} />
            </g>
          )}
        </g>
        {/* pearly twinkles around a glowing Boo */}
        {glow > 0.3 &&
          [
            [-150, -250, 18],
            [140, -280, 14],
            [-170, -60, 12],
            [165, -90, 16],
            [0, -330, 12],
          ].map(([x, y, r], i) => <Spark key={i} x={x} y={y} r={r * (0.7 + 0.3 * Math.sin(t * 5 + i))} col={i % 2 ? B.pearlGlow : "#ffffff"} o={glow} rot={i * 20} />)}
      </g>
    </g>
  );
};

// The three friendly attic ghosts: bigger, each with its own breath of colour and one accessory.
export const AtticGhost: React.FC<{ t: number; s?: number; kind: 0 | 1 | 2; tilt?: number; mood?: Mood; arms?: BooArms; face?: 1 | -1; talk?: number }> = ({ t, s = 1, kind, tilt = 0, mood = "happy", arms = "wave", face = 1, talk = 0 }) => {
  const hidden = React.useContext(HideCtx);
  const id = useUid();
  if (hidden) return null;
  const fill = [B.ghostMint, B.ghostLilac, B.ghostPeach][kind];
  const Wd = [210, 190, 230][kind];
  const Ht = [250, 270, 240][kind];
  const open = blink(t, 30 + kind * 7);
  const er = 20;
  const ey = -Ht * 0.62;
  const armA: Record<BooArms, [number, number]> = { down: [28, -28], up: [-58, 58], hug: [62, -62], wave: [28, 70], reach: [-30, 30], hold: [45, -45] };
  const [aL, aR] = armA[arms];
  const waveA = arms === "wave" ? Math.sin(t * 7 + kind) * 20 : 0;
  return (
    <g transform={`rotate(${tilt}) scale(${s * face} ${s})`}>
      <defs>
        <radialGradient id={`ag${id}`} cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor={blend(fill, "#c8d4ff", 0.35)} />
        </radialGradient>
      </defs>
      <radialGradient id={`aa${id}`}>
        <stop offset="0" stopColor={B.pearl} stopOpacity={0.5} />
        <stop offset="1" stopColor={B.pearl} stopOpacity={0} />
      </radialGradient>
      <ellipse cx={0} cy={-Ht * 0.5} rx={Wd * 1.1} ry={Ht * 0.9} fill={`url(#aa${id})`} />
      <Arm x={-Wd * 0.44} y={-Ht * 0.4} a={aL} fill={fill} side={-1} />
      <Arm x={Wd * 0.44} y={-Ht * 0.4} a={aR + waveA} fill={fill} side={1} />
      <path d={ghostPath(Wd, Ht, t + kind, 1)} fill={`url(#ag${id})`} stroke={B.ghostLine} strokeWidth={2.6} strokeLinejoin="round" />
      <ellipse cx={-Wd * 0.26} cy={-Ht * 0.8} rx={12} ry={24} fill="#ffffff" opacity={0.8} transform={`rotate(24 ${-Wd * 0.26} ${-Ht * 0.8})`} />
      <Eye x={-Wd * 0.18} y={ey} r={er} open={open} happy={mood === "laugh"} />
      <Eye x={Wd * 0.18} y={ey} r={er} open={open} happy={mood === "laugh"} />
      {[-1, 1].map((k) => <ellipse key={k} cx={k * Wd * 0.32} cy={ey + er * 1.3} rx={er * 0.6} ry={er * 0.34} fill="#ff9ac0" opacity={0.7} />)}
      <Mouth x={0} y={ey + er * 1.5} w={Wd * 0.24} mood={mood} talk={talk} />
      {kind === 0 && ( // a polka-dot bow
        <g transform={`translate(${Wd * 0.22} ${-Ht + 30}) rotate(18)`}>
          <path d="M 0 0 L -34 -20 L -34 20 Z M 0 0 L 34 -20 L 34 20 Z" fill="#ff6fae" {...ol("#ff6fae", 2.2)} />
          <circle r={9} fill="#ff4f98" {...ol("#ff4f98", 2)} />
          {[[-22, -6], [22, 6], [-20, 10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#ffffff" />)}
        </g>
      )}
      {kind === 1 && ( // a stripy scarf
        <g transform={`translate(0 ${-Ht * 0.33})`}>
          <path d={`M ${-Wd * 0.42} -10 Q 0 22 ${Wd * 0.42} -10 L ${Wd * 0.4} 10 Q 0 42 ${-Wd * 0.4} 10 Z`} fill="#3ec9b8" {...ol("#3ec9b8", 2.2)} />
          <path d={`M ${Wd * 0.22} 18 L ${Wd * 0.3} 70 L ${Wd * 0.14} 72 L ${Wd * 0.1} 22 Z`} fill="#3ec9b8" {...ol("#3ec9b8", 2.2)} />
          {[-0.3, -0.1, 0.1, 0.3].map((u) => <path key={u} d={`M ${Wd * u} ${Math.abs(u) * -30 + 12} l 0 20`} stroke="#ffcf2e" strokeWidth={6} />)}
        </g>
      )}
      {kind === 2 && ( // a little curl on top
        <path d={`M 0 ${-Ht + 2} q -8 -30 18 -36 q 22 -2 14 20 q -6 10 -14 2`} fill="none" stroke={B.ghostLine} strokeWidth={5} strokeLinecap="round" />
      )}
    </g>
  );
};

// ---------- props ----------

// Sparkly purple witch hat with stars (origin: middle of the brim)
export const WitchHat: React.FC<{ glow?: number }> = ({ glow = 0 }) => (
  <g>
    {glow > 0 && <ellipse cx={0} cy={-90} rx={150} ry={140} fill={P.glow} opacity={0.25 * glow} />}
    <ellipse cx={0} cy={0} rx={128} ry={26} fill={B.witch} {...ol(B.witch)} />
    <path d="M -74 -6 Q -40 -130 -10 -200 Q 18 -250 70 -236 Q 30 -220 30 -180 Q 46 -90 74 -6 Z" fill={blend(B.witch, "#ffffff", 0.06)} {...ol(B.witch)} />
    <path d="M -72 -14 Q 0 6 72 -14 L 68 -42 Q 0 -22 -66 -42 Z" fill={B.witchBand} {...ol(B.witchBand)} />
    <rect x={-14} y={-44} width={28} height={30} rx={4} fill="none" stroke={ink(B.witchBand, 0.7)} strokeWidth={5} />
    {[[-24, -110, 13], [22, -150, 10], [8, -80, 8], [-6, -186, 7]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <StarShape r={r} fill="#ffe14d" />
      </g>
    ))}
    {[[-96, -6], [92, 4], [40, 12]].map(([x, y], i) => <Spark key={i} x={x} y={y} r={7} col="#fff6b0" />)}
  </g>
);

// Red superhero cape. "hang" = on a hanger (origin: hook top); "drape" = tangled over a branch (origin: the branch point)
export const Cape: React.FC<{ mode?: "hang" | "drape" | "fold"; t?: number }> = ({ mode = "hang", t = 0 }) => {
  const flap = Math.sin(t * 6) * 10;
  if (mode === "fold")
    return (
      <g>
        <rect x={-70} y={-34} width={140} height={34} rx={10} fill={B.cape} {...ol(B.cape)} />
        <path d="M -70 -20 L 70 -20" stroke={B.capeLining} strokeWidth={6} />
        <circle cx={0} cy={-34} r={10} fill={P.gold} {...ol(P.gold, 2)} />
      </g>
    );
  if (mode === "drape")
    return (
      <g>
        <path d={`M -90 0 Q -40 -16 0 -10 Q 50 -16 96 4 Q 120 ${90 + flap} 80 ${170 + flap} Q 30 ${140 + flap} 10 ${180 + flap} Q -30 ${130 + flap} -70 ${160 + flap} Q -110 80 -90 0 Z`} fill={B.cape} {...ol(B.cape)} />
        <path d={`M -60 10 Q -70 ${90 + flap} -50 ${130 + flap}`} fill="none" stroke={ink(B.cape, 0.8)} strokeWidth={3} opacity={0.6} />
        <path d={`M 50 10 Q 70 ${90 + flap} 56 ${140 + flap}`} fill="none" stroke={ink(B.cape, 0.8)} strokeWidth={3} opacity={0.6} />
        <circle cx={0} cy={-6} r={12} fill={P.gold} {...ol(P.gold, 2)} />
      </g>
    );
  return (
    <g>
      <path d="M 0 0 q 0 -14 12 -14 q 12 0 8 14" fill="none" stroke="#8a8fb8" strokeWidth={4} />
      <path d="M -60 18 L 0 4 L 60 18" fill="none" stroke="#8a8fb8" strokeWidth={6} strokeLinecap="round" />
      <path d={`M -56 20 Q 0 6 56 20 Q 84 120 72 ${210 + flap * 0.4} Q 0 ${232 + flap * 0.4} -72 ${210 + flap * 0.4} Q -84 120 -56 20 Z`} fill={B.cape} {...ol(B.cape)} />
      <path d="M -30 30 Q -40 120 -36 200 M 30 30 Q 40 120 36 200" fill="none" stroke={ink(B.cape, 0.82)} strokeWidth={3} opacity={0.55} />
      <circle cx={0} cy={26} r={11} fill={P.gold} {...ol(P.gold, 2)} />
      <path d="M -12 120 L 0 96 L 12 120 L 0 112 Z" fill={B.capeLining} transform="scale(1.4) translate(0 -24)" />
    </g>
  );
};

// Big captain's tricorne pirate hat with a gold trim, a gold anchor and a pink feather (origin: middle of the bottom edge)
export const PirateHat: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 0 Q -170 -70 -120 -110 Q -60 -60 0 -150 Q 60 -60 120 -110 Q 170 -70 150 0 Q 0 30 -150 0 Z" fill={B.pirate} {...ol(B.pirate)} />
    <path d="M -146 -6 Q 0 22 146 -6" fill="none" stroke={B.pirateTrim} strokeWidth={8} strokeLinecap="round" />
    <path d="M -120 -104 Q -60 -54 0 -142 Q 60 -54 120 -104" fill="none" stroke={B.pirateTrim} strokeWidth={6} strokeLinecap="round" />
    <g transform="translate(0 -62)">
      <path d="M 0 -26 L 0 22 M -16 -12 L 16 -12 M -22 8 Q 0 34 22 8" fill="none" stroke={B.pirateTrim} strokeWidth={7} strokeLinecap="round" />
      <circle cx={0} cy={-30} r={7} fill="none" stroke={B.pirateTrim} strokeWidth={5} />
    </g>
    <path d="M 70 -96 Q 120 -190 190 -170 Q 140 -150 120 -90 Z" fill={B.feather} {...ol(B.feather)} />
    <path d="M 74 -96 Q 120 -160 176 -166" fill="none" stroke={ink(B.feather, 0.75)} strokeWidth={3} />
  </g>
);

// The shiny Golden Treat Kettle, full of wrapped sweets (origin: bottom middle)
export const TreatKettle: React.FC<{ t?: number; full?: boolean; s?: number }> = ({ t = 0, full = true, s = 1 }) => {
  const id = useUid();
  const candy = ["#ff4f7a", "#3ec9ff", "#7bdc4a", "#ffcf2e", "#b86bff", "#ff8a1f"];
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <radialGradient id={`kt${id}`} cx="0.35" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#fff2a8" />
          <stop offset="0.5" stopColor={B.kettle} />
          <stop offset="1" stopColor={B.kettleDark} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={-80} rx={170} ry={120} fill={P.glow} opacity={0.22} />
      {/* handle */}
      <path d="M -96 -120 Q -100 -230 0 -236 Q 100 -230 96 -120" fill="none" stroke={B.kettleDark} strokeWidth={14} strokeLinecap="round" />
      <path d="M -96 -120 Q -100 -230 0 -236 Q 100 -230 96 -120" fill="none" stroke={B.kettle} strokeWidth={8} strokeLinecap="round" />
      {/* spout */}
      <path d="M 96 -70 Q 150 -90 168 -140 L 186 -132 Q 172 -60 106 -36 Z" fill={`url(#kt${id})`} {...ol(B.kettle)} />
      <path d="M -120 -110 Q -134 -10 -60 0 L 60 0 Q 134 -10 120 -110 Q 0 -138 -120 -110 Z" fill={`url(#kt${id})`} {...ol(B.kettle)} />
      <ellipse cx={0} cy={-112} rx={122} ry={20} fill={B.kettleDark} {...ol(B.kettle)} />
      {full && (
        <g>
          <clipPath id={`kc${id}`}>
            <path d="M -116 -112 A 116 18 0 0 0 116 -112 L 116 -170 L -116 -170 Z" />
          </clipPath>
          <g clipPath={`url(#kc${id})`}>
            {Array.from({ length: 11 }, (_, i) => {
              const x = -96 + i * 19;
              const y = -114 - ((i * 37) % 3) * 6 - Math.sin(t * 3 + i) * 1.5;
              const c = candy[i % candy.length];
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 41) % 60 - 30})`}>
                  <path d="M -22 -6 L -13 0 L -22 6 Z M 22 -6 L 13 0 L 22 6 Z" fill={c} {...ol(c, 1.6)} />
                  <ellipse rx={14} ry={10} fill={c} {...ol(c, 1.6)} />
                  <path d="M -7 -5 L 7 5" stroke="#ffffff" strokeWidth={3} opacity={0.7} />
                </g>
              );
            })}
          </g>
          <path d="M -122 -112 A 122 20 0 0 0 122 -112" fill="none" stroke={B.kettle} strokeWidth={7} />
        </g>
      )}
      <ellipse cx={-62} cy={-64} rx={14} ry={30} fill="#ffffff" opacity={0.55} transform="rotate(20 -62 -64)" />
      <g transform="translate(0 -56)">
        <StarShape r={20} fill="#fff6b0" />
      </g>
    </g>
  );
};

// The Mayor's wooden prize cart with a costume rack (origin: bottom middle). Items present: 0 = gone (blown away)
export const CostumeCart: React.FC<{ t: number; witch?: number; cape?: number; pirate?: number; kettle?: number }> = ({ t, witch = 1, cape = 1, pirate = 1, kettle = 1 }) => (
  <g>
    <ellipse cx={0} cy={6} rx={260} ry={18} fill="#000" opacity={0.15} />
    {/* rack */}
    <path d="M -230 -150 L -230 -440 M 230 -150 L 230 -440 M -246 -436 L 246 -436" stroke={P.woodDark} strokeWidth={14} strokeLinecap="round" />
    {witch > 0 && <g transform="translate(-150 -340) scale(0.55)" opacity={witch}><path d="M 0 -170 q 0 -14 12 -14" fill="none" stroke="#8a8fb8" strokeWidth={6} /><WitchHat /></g>}
    {cape > 0 && <g transform="translate(150 -436) scale(0.8)" opacity={cape}><Cape mode="hang" t={t} /></g>}
    {pirate > 0 && <g transform="translate(0 -300) scale(0.5)" opacity={pirate}><path d="M 0 -150 L 0 -268" stroke="#8a8fb8" strokeWidth={6} /><PirateHat /></g>}
    {/* cart */}
    <path d="M -260 -150 L 260 -150 L 236 -40 L -236 -40 Z" fill={P.wood} {...ol(P.wood)} />
    {[-160, -50, 60, 170].map((x) => <path key={x} d={`M ${x} -146 L ${x - 6} -44`} stroke={P.woodDark} strokeWidth={3} opacity={0.6} />)}
    {kettle > 0 && <g transform="translate(0 -150) scale(0.62)" opacity={kettle}><TreatKettle t={t} /></g>}
    {[-170, 170].map((x) => (
      <g key={x} transform={`translate(${x} -40)`}>
        <circle r={44} fill={P.woodDark} {...ol(P.woodDark)} />
        <circle r={30} fill={P.wood} {...ol(P.wood)} />
        {[0, 60, 120].map((a) => <path key={a} d="M -30 0 L 30 0" stroke={P.woodDark} strokeWidth={5} transform={`rotate(${a})`} />)}
      </g>
    ))}
    <path d="M -260 -110 L -360 -60" stroke={P.woodDark} strokeWidth={12} strokeLinecap="round" />
  </g>
);

// The forest "shadow monster": Tickles' shadow with the cape on the tree trunk (origin: ground under the trunk). fade 1 → 0 = POOF
export const CapeShadow: React.FC<{ t: number; fade?: number; s?: number }> = ({ t, fade = 1, s = 1 }) => {
  const w = Math.sin(t * 5) * 8;
  return (
    <g transform={`scale(${s})`} opacity={fade}>
      <path d={`M -150 -120 Q -200 -380 -40 -440 Q 120 -470 170 -330 Q 210 -200 150 -110 Q 140 ${-40 + w} 100 0 L -110 0 Q -150 -60 -150 -120 Z`} fill={B.shadow} opacity={0.88} />
      {/* ten wiggly fingers */}
      {Array.from({ length: 10 }, (_, i) => {
        const side = i < 5 ? -1 : 1;
        const k = i % 5;
        const a = side * (40 + k * 16) + Math.sin(t * 6 + i) * 10;
        return <path key={i} d={`M 0 0 Q ${side * 30} -20 ${side * 60} ${-10 + Math.sin(t * 7 + i) * 8} q ${side * 20} -6 ${side * 30} -24`} fill="none" stroke={B.shadow} strokeWidth={14} strokeLinecap="round" opacity={0.88} transform={`translate(${side * 150} ${-300 + k * 34}) rotate(${a - side * 60})`} />;
      })}
      <path d={`M -120 -360 Q -230 ${-150 + w} -170 ${-20 + w} Q -100 -80 -60 -330 Z`} fill={B.shadow} opacity={0.88} />
      <ellipse cx={-36} cy={-330} rx={14} ry={8} fill="#ffe25a" opacity={0.0} />
    </g>
  );
};

// The bridge "pirate monster": a bumpy silhouette with the hat and a hook (the kettle handle) (origin: ground middle)
export const PirateShadow: React.FC<{ t: number; fade?: number; s?: number }> = ({ t, fade = 1, s = 1 }) => {
  const hop = Math.abs(Math.sin(t * 5)) * 26;
  return (
    <g transform={`translate(0 ${-hop}) scale(${s})`} opacity={fade}>
      <path d="M -170 0 Q -180 -80 -140 -110 Q -70 -70 0 -170 Q 70 -70 140 -110 Q 180 -80 170 0 Z" fill={B.shadow} opacity={0.9} />
      <path d="M 80 -40 Q 150 -60 150 -130 Q 150 -170 120 -170" fill="none" stroke={B.shadow} strokeWidth={18} strokeLinecap="round" opacity={0.9} />
      {[-120, -60, 0, 60, 120].map((x, i) => <path key={i} d={`M ${x} -10 l -14 22 l 28 0 Z`} fill={B.shadow} opacity={0.9} />)}
    </g>
  );
};

// Hiccup under the giant pirate hat: the hat sits over him like a tent, only his nose and feet show (house rule: nothing across the eyes)
export const HatTent: React.FC<{ t: number; s?: number; lift?: number; talk?: number }> = ({ t, s = 1, lift = 0, talk = 0 }) => {
  // the hat bounces with each word while Hiccup talks underneath (you can't see his mouth), and hops a little otherwise
  const hop = lift > 0 ? 0 : talk > 0.04 ? talk * 26 : Math.abs(Math.sin(t * 5)) * 8;
  return (
    <g transform={`scale(${s})`}>
      {/* little feet + nose poking out */}
      {[-40, 40].map((x) => <ellipse key={x} cx={x} cy={-6} rx={20} ry={10} fill={P.hogFace} {...ol(P.hogFace, 2)} />)}
      <g transform={`translate(0 ${-26 - hop - lift * 260}) rotate(${lift * -12})`}>
        <PirateHat s={1.15} />
      </g>
      <g transform={`translate(-178 ${-18 - hop})`}>
        <ellipse cx={0} cy={0} rx={26} ry={16} fill={P.hogFace} {...ol(P.hogFace, 2)} />
        <circle cx={-20} cy={-2} r={9} fill={P.nose} {...ol(P.nose, 1.6)} />
      </g>
    </g>
  );
};

// Big join-in / sound-word bubble text helper colours
export const JOIN = { fill: "#fff6b0", ink: "#3a2147", edge: "#ff8a1f" };

export { StarShape };
