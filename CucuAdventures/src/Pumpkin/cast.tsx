import React, { useId } from "react";
import { HideCtx } from "../GoldenGoose/hide";
import { P, Pt, blend, blink, ink, ol } from "./theme";

// Every character is drawn with its origin at the ground point under its middle, facing the viewer unless noted.
// `t` (seconds) drives the idle motion: blinks, breathing, wings.

const useUid = () => useId().replace(/:/g, "");
export type Mood = "smile" | "happy" | "laugh" | "sad" | "scared" | "wow" | "think" | "sleep";

// ---------- faces ----------

export const Eye: React.FC<{ x: number; y: number; r: number; open?: number; look?: Pt; sparkle?: boolean; lash?: boolean; happy?: boolean }> = ({ x, y, r, open = 1, look = [0, 0], sparkle = true, lash = false, happy = false }) => {
  if (happy || open < 0.12)
    return <path d={`M ${x - r * 0.8} ${y + (happy ? r * 0.2 : 0)} Q ${x} ${y - (happy ? r * 0.9 : -r * 0.3)} ${x + r * 0.8} ${y + (happy ? r * 0.2 : 0)}`} fill="none" stroke={P.eye} strokeWidth={r * 0.22} strokeLinecap="round" />;
  const ry = r * 1.12 * open;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill={P.white} {...ol(P.white, 2)} />
      <ellipse cx={x + look[0] * r * 0.25} cy={y + look[1] * r * 0.2 + r * 0.08} rx={r * 0.7} ry={Math.min(ry, r * 0.82)} fill={P.eye} />
      {sparkle && open > 0.4 && (
        <>
          <circle cx={x + look[0] * r * 0.25 - r * 0.25} cy={y - r * 0.28} r={r * 0.28} fill={P.eyeHi} />
          <circle cx={x + look[0] * r * 0.25 + r * 0.26} cy={y + r * 0.3} r={r * 0.12} fill={P.eyeHi} />
        </>
      )}
      {lash &&
        [-1, 0, 1].map((k) => (
          <path key={k} d={`M ${x + k * r * 0.5} ${y - ry * 0.92} l ${k * r * 0.25} ${-r * 0.42}`} stroke={P.eye} strokeWidth={r * 0.14} strokeLinecap="round" />
        ))}
    </g>
  );
};

export const Mouth: React.FC<{ x: number; y: number; w: number; mood: Mood; talk?: number }> = ({ x, y, w, mood, talk = 0 }) => {
  const sw = Math.max(2.5, w * 0.09);
  // While a character is speaking (talk > 0) the mouth always opens and closes with the words, whatever the mood,
  // and wide enough to read at film size, so kids can see who is talking (user, Boo film 2026-10-16).
  const talking = talk > 0.04;
  if (talking && (mood === "scared" || mood === "wow")) return <ellipse cx={x} cy={y + w * 0.08} rx={w * 0.22} ry={w * (0.16 + talk * 0.36)} fill={P.mouth} {...ol(P.mouth, 1.6)} />;
  if (talking) {
    const o = 0.14 + talk * 0.55;
    return (
      <g>
        <path d={`M ${x - w * 0.42} ${y - w * 0.05} Q ${x} ${y + w * (0.1 + o * 1.4)} ${x + w * 0.42} ${y - w * 0.05} Z`} fill={P.mouth} {...ol(P.mouth, 1.6)} />
        <path d={`M ${x - w * 0.2} ${y + w * o * 0.55} Q ${x} ${y + w * o * 0.25} ${x + w * 0.2} ${y + w * o * 0.55} Q ${x} ${y + w * (0.05 + o * 0.75)} ${x - w * 0.2} ${y + w * o * 0.55}`} fill={P.tongue} />
      </g>
    );
  }
  if (mood === "sad") return <path d={`M ${x - w * 0.4} ${y + w * 0.18} Q ${x} ${y - w * 0.12} ${x + w * 0.4} ${y + w * 0.18}`} fill="none" stroke={P.mouth} strokeWidth={sw} strokeLinecap="round" />;
  if (mood === "think" || mood === "sleep") return <path d={`M ${x - w * 0.22} ${y} Q ${x} ${y + w * 0.08} ${x + w * 0.22} ${y}`} fill="none" stroke={P.mouth} strokeWidth={sw} strokeLinecap="round" />;
  if (mood === "scared" || mood === "wow") {
    const o = 0.32 + talk * 0.15;
    return <ellipse cx={x} cy={y + w * 0.08} rx={w * 0.2} ry={w * o} fill={P.mouth} {...ol(P.mouth, 1.6)} />;
  }
  // only a laugh shows an open mouth when not speaking ("happy" listeners smile with closed mouths, so the speaker stands out)
  const open = mood === "laugh" ? 0.5 : 0;
  if (open < 0.05) return <path d={`M ${x - w * 0.42} ${y - w * 0.04} Q ${x} ${y + w * 0.36} ${x + w * 0.42} ${y - w * 0.04}`} fill="none" stroke={P.mouth} strokeWidth={sw} strokeLinecap="round" />;
  return (
    <g>
      <path d={`M ${x - w * 0.45} ${y - w * 0.05} Q ${x} ${y + w * (0.1 + open * 1.4)} ${x + w * 0.45} ${y - w * 0.05} Z`} fill={P.mouth} {...ol(P.mouth, 1.6)} />
      <path d={`M ${x - w * 0.2} ${y + w * open * 0.55} Q ${x} ${y + w * open * 0.25} ${x + w * 0.2} ${y + w * open * 0.55} Q ${x} ${y + w * (0.05 + open * 0.75)} ${x - w * 0.2} ${y + w * open * 0.55}`} fill={P.tongue} />
    </g>
  );
};

// ---------- pumpkins ----------

export type PumpkinProps = {
  t: number;
  s?: number;
  col?: string;
  w?: number; // width factor
  h?: number; // height factor
  eye?: number; // eye size factor
  mood?: Mood;
  talk?: number;
  glow?: number; // 0 plain → 1 shining gold
  look?: Pt;
  leaves?: "tiny" | "big" | "crown" | "none";
  wiggle?: number; // leaf wiggle 0..1
  lash?: boolean;
  freckles?: boolean;
  squash?: number; // -1 tall … +1 squashed
  seed?: number;
  face?: boolean;
  tongue?: boolean; // sticking the tongue out (trying hard)
  pear?: boolean;
  shadow?: boolean;
  starLeaf?: boolean; // Goldie's little star on a leaf (the ending)
  eyesOnly?: boolean; // only the eyes (lights-out gag: eyes shining in the dark)
};

export const Pumpkin: React.FC<PumpkinProps> = ({ t, s = 1, col = P.toby, w = 1, h = 1, eye = 1, mood = "smile", talk = 0, glow = 0, look = [0, 0], leaves = "tiny", wiggle = 0, lash = false, freckles = false, squash = 0, seed = 1, face = true, tongue = false, pear = false, shadow = true, starLeaf = false, eyesOnly = false }) => {
  // mask mode (caption placement in the Shorts): characters draw nothing
  const hidden = React.useContext(HideCtx);
  const id = useUid();
  const R = 100;
  const breathe = 1 + Math.sin(t * 2.2 + seed) * 0.012;
  const W = R * w * (1 + squash * 0.12) * breathe;
  const H = R * 1.72 * h * (1 - squash * 0.14) / breathe;
  const cy = -H / 2;
  const base = blend(col, P.glow, glow * 0.62); // lit from inside: warm gold
  const rib = ink(base, 0.86);
  const lobes = pear
    ? [
        { dx: 0, rx: W * 0.98, top: 0.45 },
        { dx: 0, rx: W * 0.6, top: 1 },
      ]
    : [
        { dx: -W * 0.52, rx: W * 0.5, top: 0.9 },
        { dx: W * 0.52, rx: W * 0.5, top: 0.9 },
        { dx: -W * 0.26, rx: W * 0.52, top: 0.97 },
        { dx: W * 0.26, rx: W * 0.52, top: 0.97 },
        { dx: 0, rx: W * 0.42, top: 1 },
      ];
  const open = blink(t, seed);
  const er = R * 0.2 * eye * Math.min(1.15, w);
  const ey = cy - H * 0.08;
  const sway = Math.sin(t * 9) * 14 * wiggle;
  if (eyesOnly)
    return (
      <g transform={`scale(${s})`}>
        <Eye x={-W * 0.32} y={ey} r={er} open={open} look={look} />
        <Eye x={W * 0.32} y={ey} r={er} open={open} look={look} />
      </g>
    );
  if (hidden) return null;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <radialGradient id={`pg${id}`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor={blend(base, "#ffffff", 0.28)} />
          <stop offset="1" stopColor={base} />
        </radialGradient>
        <radialGradient id={`ph${id}`}>
          <stop offset="0" stopColor={P.glowHi} stopOpacity={1} />
          <stop offset="0.35" stopColor={P.glow} stopOpacity={0.8} />
          <stop offset="0.7" stopColor={P.glowCore} stopOpacity={0.28} />
          <stop offset="1" stopColor={P.glow} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`pc${id}`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="0.35" stopColor={P.glowHi} stopOpacity={0.9} />
          <stop offset="0.75" stopColor={P.glow} stopOpacity={0.45} />
          <stop offset="1" stopColor={P.glow} stopOpacity={0} />
        </radialGradient>
      </defs>
      {glow > 0.01 && <ellipse cx={0} cy={cy} rx={W * 2.6} ry={H * 1.5} fill={`url(#ph${id})`} opacity={glow} />}
      {/* a pool of light on the ground */}
      {glow > 0.01 && <ellipse cx={0} cy={0} rx={W * 2.2} ry={R * 0.32} fill={`url(#ph${id})`} opacity={glow * 0.9} />}
      {shadow && <ellipse cx={0} cy={2} rx={W * 0.95} ry={R * 0.13} fill="#000" opacity={0.16 * (1 - glow * 0.6)} />}
      {/* stem + leaves */}
      <g transform={`translate(0 ${cy - H * 0.47})`}>
        <path d={`M -9 6 Q -12 -22 -2 -40 L 10 -36 Q 4 -18 9 6 Z`} fill={P.stem} {...ol(P.stem)} />
        {leaves !== "none" &&
          (leaves === "crown"
            ? [-1, 1].map((k) => (
                <g key={k} transform={`rotate(${k * (40 + sway * 0.5)})`}>
                  <path d={`M 0 -4 C ${k * 30} -60 ${k * 80} -40 ${k * 90} -10 C ${k * 60} 0 ${k * 30} 4 0 -4 Z`} fill={P.leaf} {...ol(P.leaf)} />
                  <path d={`M ${k * 8} -6 Q ${k * 45} -30 ${k * 80} -12`} fill="none" stroke={P.leafDark} strokeWidth={2.4} />
                </g>
              ))
            : [-1, 1].map((k) => {
                const L = leaves === "tiny" ? 0.62 : 1;
                return (
                  <g key={k} transform={`translate(${k * 4} -16) rotate(${k * (28 + sway) + (k > 0 ? -sway * 0.4 : 0)}) scale(${L})`}>
                    <path d={`M 0 0 C ${k * 18} -36 ${k * 58} -38 ${k * 70} -14 C ${k * 50} 6 ${k * 18} 8 0 0 Z`} fill={P.leaf} {...ol(P.leaf, 2.6 / L)} />
                    <path d={`M ${k * 6} -2 Q ${k * 34} -18 ${k * 62} -14`} fill="none" stroke={P.leafDark} strokeWidth={2.4 / L} />
                  </g>
                );
              }))}
        {starLeaf && (
          <g transform="translate(42 -46)">
            <ellipse cx={0} cy={0} rx={30} ry={30} fill={P.glow} opacity={0.4} />
            <StarShape r={18} fill={P.star} />
          </g>
        )}
      </g>
      {/* body lobes, outermost first */}
      {lobes.map((l, i) => (
        <ellipse key={i} cx={l.dx} cy={cy + (H / 2) * (1 - l.top) * 0.5} rx={l.rx} ry={(H / 2) * (0.5 + l.top * 0.5)} fill={`url(#pg${id})`} {...ol(base)} />
      ))}
      {!pear && [-0.26, 0.26].map((k) => <path key={k} d={`M ${W * k} ${cy - H * 0.36} Q ${W * k * 1.25} ${cy} ${W * k} ${cy + H * 0.42}`} fill="none" stroke={rib} strokeWidth={3} opacity={0.55} />)}
      {glow > 0.01 && <ellipse cx={0} cy={cy + H * 0.06} rx={W * 0.95} ry={H * 0.46} fill={`url(#pc${id})`} opacity={glow * 0.95} />}
      {/* gloss */}
      <ellipse cx={-W * 0.42} cy={cy - H * 0.2} rx={W * 0.1} ry={H * 0.16} fill="#fff" opacity={0.35} transform={`rotate(18 ${-W * 0.42} ${cy - H * 0.2})`} />
      {face && (
        <g>
          <Eye x={-W * 0.32} y={ey} r={er} open={mood === "sleep" ? 0 : open} look={look} lash={lash} happy={mood === "laugh"} />
          <Eye x={W * 0.32} y={ey} r={er} open={mood === "sleep" ? 0 : open} look={look} lash={lash} happy={mood === "laugh"} />
          {(mood === "sad" || mood === "scared" || mood === "think") &&
            [-1, 1].map((k) => <path key={k} d={`M ${k * W * 0.18} ${ey - er * (mood === "scared" ? 1.7 : 1.45) - (mood === "think" && k > 0 ? 8 : 0)} L ${k * W * 0.46} ${ey - er * (mood === "think" ? 1.6 : 1.12)}`} stroke={P.eye} strokeWidth={4} strokeLinecap="round" />)}
          <ellipse cx={-W * 0.56} cy={ey + er * 1.15} rx={er * 0.55} ry={er * 0.32} fill={P.cheek} opacity={0.6} />
          <ellipse cx={W * 0.56} cy={ey + er * 1.15} rx={er * 0.55} ry={er * 0.32} fill={P.cheek} opacity={0.6} />
          {freckles && [[-0.62, 0.7], [-0.5, 0.95], [0.5, 0.95], [0.62, 0.7]].map(([fx, fy], i) => <circle key={i} cx={W * fx} cy={ey + er * 1.15 + er * fy * 0.6 - er * 0.5} r={3} fill={ink(base, 0.7)} />)}
          <Mouth x={0} y={ey + er * 1.55} w={W * 0.38} mood={mood} talk={talk} />
          {tongue && <ellipse cx={W * 0.1} cy={ey + er * 2.05} rx={W * 0.07} ry={W * 0.1} fill={P.tongue} {...ol(P.tongue, 1.6)} />}
        </g>
      )}
    </g>
  );
};

export const Toby: React.FC<Omit<PumpkinProps, "col">> = (p) => <Pumpkin col={P.toby} w={0.8} h={0.86} eye={1.35} leaves="tiny" seed={3} {...p} />;
export const Bella: React.FC<Omit<PumpkinProps, "col">> = (p) => <Pumpkin col={P.bella} w={1.45} h={1.12} eye={0.95} leaves="crown" lash seed={7} {...p} />;
export const Roundy: React.FC<Omit<PumpkinProps, "col">> = (p) => <Pumpkin col={P.roundy} w={0.98} h={1.02} eye={1.05} leaves="big" freckles seed={11} {...p} />;

// ---------- Goldie, the little star ----------

export const StarShape: React.FC<{ r: number; fill: string; round?: number }> = ({ r, fill }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 ? r * 0.5 : r;
    return [Math.cos(a) * rr, Math.sin(a) * rr];
  });
  // rounded star: quadratic corners
  const d = pts.map((p, i) => {
    const n = pts[(i + 1) % 10];
    const m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2];
    return `${i === 0 ? "M" : ""} ${i === 0 ? `${m[0]} ${m[1]}` : ""} Q ${n[0]} ${n[1]} ${(n[0] + pts[(i + 2) % 10][0]) / 2} ${(n[1] + pts[(i + 2) % 10][1]) / 2}`;
  });
  return <path d={d.join(" ")} fill={fill} {...ol(fill, 2.4)} />;
};

export const Goldie: React.FC<{ t: number; s?: number; bright?: number; mood?: Mood; talk?: number; look?: Pt }> = ({ t, s = 1, bright = 1, mood = "smile", talk = 0, look = [0, 0] }) => {
  // mask mode (caption placement in the Shorts): characters draw nothing
  const hidden = React.useContext(HideCtx);
  const id = useUid();
  const col = blend(P.starDim, P.star, bright);
  const float = Math.sin(t * 2.4) * 6;
  const open = blink(t, 5);
  if (hidden) return null;
  return (
    <g transform={`scale(${s}) translate(0 ${float})`}>
      <defs>
        <radialGradient id={`gh${id}`}>
          <stop offset="0" stopColor={P.glowHi} stopOpacity={0.9} />
          <stop offset="1" stopColor={P.glow} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={110 + bright * 40} fill={`url(#gh${id})`} opacity={0.35 + bright * 0.6} />
      {bright > 0.5 &&
        Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={0} y1={-86} x2={0} y2={-104 - Math.sin(t * 5 + i) * 6} stroke={P.glowHi} strokeWidth={5} strokeLinecap="round" opacity={(bright - 0.5) * 2} transform={`rotate(${i * 45 + 22})`} />
        ))}
      <StarShape r={70} fill={col} />
      <Eye x={-16} y={-6} r={9} open={mood === "sleep" ? 0 : open} look={look} happy={mood === "laugh"} />
      <Eye x={16} y={-6} r={9} open={mood === "sleep" ? 0 : open} look={look} happy={mood === "laugh"} />
      {mood === "sad" && [-1, 1].map((k) => <path key={k} d={`M ${k * 8} -22 L ${k * 26} -18`} stroke={P.eye} strokeWidth={2.6} strokeLinecap="round" />)}
      <ellipse cx={-27} cy={8} rx={6} ry={3.5} fill={P.cheek} opacity={0.65} />
      <ellipse cx={27} cy={8} rx={6} ry={3.5} fill={P.cheek} opacity={0.65} />
      <Mouth x={0} y={12} w={22} mood={mood} talk={talk} />
    </g>
  );
};

// ---------- Flicker, the firefly (side-on, faces right; flip with face=-1) ----------

export const Flicker: React.FC<{ t: number; s?: number; face?: 1 | -1; mood?: Mood; talk?: number; glow?: number }> = ({ t, s = 1, face = 1, mood = "smile", talk = 0, glow = 1 }) => {
  // mask mode (caption placement in the Shorts): characters draw nothing
  const hidden = React.useContext(HideCtx);
  const id = useUid();
  const flap = Math.sin(t * 40) * 0.5 + 0.5;
  const open = blink(t, 9);
  const pulse = 0.75 + Math.sin(t * 4) * 0.25;
  if (hidden) return null;
  return (
    <g transform={`scale(${s * face} ${s})`}>
      <defs>
        <radialGradient id={`fg${id}`}>
          <stop offset="0" stopColor="#f6ffb0" stopOpacity={0.95} />
          <stop offset="1" stopColor={P.flyBulb} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={-46} cy={10} r={58} fill={`url(#fg${id})`} opacity={glow * pulse} />
      {/* wings */}
      <ellipse cx={-6} cy={-34} rx={30} ry={14 + flap * 8} fill="#bfeaff" opacity={0.85} {...ol(P.flyWing, 2)} transform={`rotate(${-35 - flap * 25} -6 -20)`} />
      <ellipse cx={-14} cy={-30} rx={26} ry={12 + flap * 6} fill="#bfeaff" opacity={0.75} {...ol(P.flyWing, 2)} transform={`rotate(${-70 + flap * 25} -14 -18)`} />
      {/* glowing tail bulb */}
      <ellipse cx={-40} cy={8} rx={26} ry={20} fill={blend("#b9d84a", P.flyBulb, glow)} {...ol(P.flyBulb, 2.2)} />
      <ellipse cx={-46} cy={2} rx={8} ry={5} fill="#fff" opacity={0.6} />
      {/* body */}
      <ellipse cx={-8} cy={2} rx={22} ry={18} fill={P.fly} {...ol(P.fly)} />
      {/* little legs */}
      {[-14, -4, 6].map((x) => <path key={x} d={`M ${x} 18 q 2 10 -3 14`} fill="none" stroke={ink(P.fly)} strokeWidth={2.6} strokeLinecap="round" />)}
      {/* head */}
      <circle cx={22} cy={-8} r={24} fill={P.flyHead} {...ol(P.flyHead)} />
      {/* antennae */}
      <path d="M 20 -30 Q 22 -52 36 -58" fill="none" stroke={ink(P.flyHead)} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M 30 -28 Q 40 -46 54 -48" fill="none" stroke={ink(P.flyHead)} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={36} cy={-58} r={5} fill={P.flyBulb} {...ol(P.flyBulb, 1.6)} />
      <circle cx={54} cy={-48} r={5} fill={P.flyBulb} {...ol(P.flyBulb, 1.6)} />
      {/* one eye (side-on), smile at the front */}
      <Eye x={30} y={-12} r={10} open={open} look={[0.6, 0]} happy={mood === "laugh"} />
      <ellipse cx={22} cy={4} rx={5} ry={3} fill={P.cheek} opacity={0.7} />
      {talk > 0.04 ? (
        <ellipse cx={39} cy={5} rx={7} ry={3 + talk * 8} fill={P.mouth} stroke={P.mouth} strokeWidth={1.6} />
      ) : mood === "wow" || mood === "scared" ? (
        <ellipse cx={40} cy={4} rx={3.5} ry={5} fill={P.mouth} />
      ) : (
        <path d="M 32 2 Q 40 8 46 0" fill="none" stroke={P.mouth} strokeWidth={2.4} strokeLinecap="round" />
      )}
    </g>
  );
};

// ---------- people: shared chibi body (front-facing) ----------

// A cartoon hand (from the Last Drop film): a mitten palm along the forearm, three finger lines, and a thumb on the
// side toward the body. Drawn in the arm's frame: the forearm points down (+y); side = -1 for the left arm, +1 for the right.
const Hand: React.FC<{ y: number; r: number; skin: string; side: 1 | -1 }> = ({ y, r, skin, side }) => (
  <g transform={`translate(0 ${y}) rotate(90)`}>
    <ellipse cx={r * 0.15} cy={side * r * 0.82} rx={r * 0.62} ry={r * 0.36} transform={`rotate(${side * 28} ${r * 0.15} ${side * r * 0.82})`} fill={skin} {...ol(skin, 1.6)} />
    <path
      d={`M${-r * 0.55} ${-r * 0.78} Q${r * 0.5} ${-r * 0.98} ${r * 1.15} ${-r * 0.7} Q${r * 1.62} ${-r * 0.35} ${r * 1.6} 0 Q${r * 1.62} ${r * 0.35} ${r * 1.15} ${r * 0.7} Q${r * 0.5} ${r * 0.98} ${-r * 0.55} ${r * 0.78} Z`}
      fill={skin}
      {...ol(skin, 1.8)}
    />
    {[-0.33, 0, 0.33].map((k) => (
      <path key={k} d={`M${r * 1.0} ${k * r} L${r * 1.48} ${k * r * 1.05}`} stroke={ink(skin)} strokeWidth={Math.max(1.4, r * 0.11)} strokeLinecap="round" />
    ))}
  </g>
);

// Sleeve tube with a cuff, then the skin wrist and the hand
const Arm: React.FC<{ x: number; y: number; a: number; len: number; col: string; hand: string; r?: number; cuff?: string }> = ({ x, y, a, len, col, hand, r = 12, cuff }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M -6 ${len - 8} L -6 ${len + 2} L 6 ${len + 2} L 6 ${len - 8} Z`} fill={hand} {...ol(hand, 1.8)} />
    <path d={`M -10 0 L -9 ${len - 4} Q 0 ${len + 2} 9 ${len - 4} L 10 0 Z`} fill={col} {...ol(col)} />
    {cuff && <path d={`M -9 ${len - 10} Q 0 ${len - 5} 9 ${len - 10}`} fill="none" stroke={cuff} strokeWidth={5} strokeLinecap="round" />}
    <Hand y={len} r={r} skin={hand} side={x < 0 ? -1 : 1} />
  </g>
);

// Shoes (from the Last Drop film), drawn pointing outward: side = -1 left foot, +1 right foot; origin on the ground under the ankle
type ShoeKind = "sneaker" | "smart";
const Shoe: React.FC<{ x: number; kind: ShoeKind; c: string; c2?: string; s?: number; side: 1 | -1 }> = ({ x, kind, c, c2 = "#ffffff", s = 1, side }) => (
  <g transform={`translate(${x} 0) scale(${side * s} ${s})`}>
    {kind === "sneaker" ? (
      <>
        <path d="M-22 -20 Q-27 0 -12 0 L26 0 Q38 0 36 -10 Q32 -22 12 -25 L-20 -26Z" fill={c} {...ol(c)} />
        <path d="M-27 -6 L38 -6 Q40 3 31 4 L-20 4 Q-29 3 -27 -6Z" fill={c2} {...ol(c2)} />
        <path d="M14 -17 Q28 -15 33 -8" stroke="#ffffff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d="M-8 -24 L4 -17 M-2 -25 L10 -18 M-12 -19 L-1 -12" stroke="#ffffff" strokeWidth={2.6} strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M-20 -16 Q-25 2 -10 2 L28 2 Q40 2 38 -8 Q32 -20 10 -20 L-18 -22Z" fill={c} {...ol(c)} />
        <path d="M-22 -2 L39 -2 Q40 4 32 5 L-14 5 Q-23 4 -22 -2Z" fill={ink(c, 0.6)} />
        <path d="M14 -16 Q28 -14 32 -8" stroke="#ffffff" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M-4 -21 L8 -15" stroke={c2} strokeWidth={4} strokeLinecap="round" />
      </>
    )}
  </g>
);

export const Mayor: React.FC<{ t: number; s?: number; mood?: Mood; talk?: number; armL?: number; armR?: number; hop?: number; look?: Pt; eyesOnly?: boolean; hatSpin?: number }> = ({ t, s = 1, mood = "smile", talk = 0, armL = 12, armR = -12, hop = 0, look = [0, 0], eyesOnly = false, hatSpin = 0 }) => {
  // mask mode (caption placement in the Shorts): characters draw nothing
  const hidden = React.useContext(HideCtx);
  const open = blink(t, 13);
  const b = Math.sin(t * 2) * 2;
  if (eyesOnly)
    return (
      <g transform={`scale(${s}) translate(0 ${-hop + b})`}>
        <Eye x={-19} y={-246} r={10} open={open} look={look} sparkle />
        <Eye x={19} y={-246} r={10} open={open} look={look} sparkle />
      </g>
    );
  if (hidden) return null;
  return (
    <g transform={`scale(${s}) translate(0 ${-hop})`}>
      <ellipse cx={0} cy={2 + hop} rx={70} ry={12} fill="#000" opacity={0.15} />
      {/* legs + squeaky red shoes */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <rect x={k * 22 - 11} y={-74} width={22} height={60} rx={6} fill={P.trouser} {...ol(P.trouser)} />
          <Shoe x={k * 24} kind="smart" c={P.shoe} c2={P.gold} s={1.05} side={k as 1 | -1} />
        </g>
      ))}
      <g transform={`translate(0 ${b})`}>
        {/* round coat body */}
        <Arm x={-52} y={-170} a={armL} len={72} col={P.coat} hand={P.skin} r={14} cuff={P.gold} />
        <Arm x={52} y={-170} a={armR} len={72} col={P.coat} hand={P.skin} r={14} cuff={P.gold} />
        <path d="M -60 -170 Q -78 -100 -58 -66 L 58 -66 Q 78 -100 60 -170 Q 0 -196 -60 -170 Z" fill={P.coat} {...ol(P.coat)} />
        <path d="M 0 -184 L 0 -66" stroke={P.coatDark} strokeWidth={3} />
        {[-150, -122, -94].map((y) => <circle key={y} cx={9} cy={y} r={5.5} fill={P.gold} {...ol(P.gold, 1.6)} />)}
        {/* gold chain + sash */}
        <path d="M -56 -178 L 40 -76" stroke={P.gold} strokeWidth={14} strokeLinecap="round" {...{ opacity: 0.95 }} />
        <circle cx={34} cy={-84} r={12} fill={P.gold} {...ol(P.gold)} />
        {/* collar + bow tie */}
        <path d="M -24 -186 L 0 -168 L 24 -186" fill="#fff" {...ol("#ffffff")} />
        <path d="M -16 -180 L 0 -172 L -16 -164 Z M 16 -180 L 0 -172 L 16 -164 Z" fill={P.hatBand} {...ol(P.hatBand, 1.8)} />
        {/* head */}
        <circle cx={0} cy={-236} r={52} fill={P.skin} {...ol(P.skin)} />
        <ellipse cx={-52} cy={-232} rx={9} ry={13} fill={P.skin} {...ol(P.skin)} />
        <ellipse cx={52} cy={-232} rx={9} ry={13} fill={P.skin} {...ol(P.skin)} />
        <Eye x={-19} y={-246} r={10} open={open} look={look} sparkle happy={mood === "laugh"} />
        <Eye x={19} y={-246} r={10} open={open} look={look} sparkle happy={mood === "laugh"} />
        {[-1, 1].map((k) => <path key={k} d={`M ${k * 8} ${mood === "scared" ? -270 : -264} Q ${k * 20} -272 ${k * 32} ${mood === "sad" ? -260 : -266}`} fill="none" stroke={P.stache} strokeWidth={5} strokeLinecap="round" />)}
        <ellipse cx={0} cy={-230} rx={9} ry={8} fill={blend(P.skin, P.cheek, 0.5)} {...ol(P.skin, 2)} />
        {/* curly orange moustache */}
        {[-1, 1].map((k) => (
          <path key={k} d={`M 0 -218 C ${k * 12} -226 ${k * 34} -224 ${k * 40} -212 C ${k * 46} -200 ${k * 30} -196 ${k * 30} -206 C ${k * 30} -212 ${k * 38} -212 ${k * 36} -206`} fill="none" stroke={P.stache} strokeWidth={9} strokeLinecap="round" />
        ))}
        <Mouth x={0} y={-196} w={32} mood={mood} talk={talk} />
        {/* tall purple top hat; hatSpin (turns, Boo film): 0.5 = spun round backwards (the buckle ends up on the other side) */}
        <g transform="translate(0 -278)">
          <g transform={`translate(0 ${-Math.sin(Math.PI * Math.min(1, Math.max(0, hatSpin) * 2)) * 50}) scale(${Math.cos(2 * Math.PI * hatSpin)} 1)`}>
          <ellipse cx={0} cy={0} rx={66} ry={12} fill={P.hat} {...ol(P.hat)} />
          <path d="M -40 -4 L -46 -118 Q 0 -128 46 -118 L 40 -4 Q 0 6 -40 -4 Z" fill={P.hat} {...ol(P.hat)} />
          <path d="M -41 -20 Q 0 -12 41 -20 L 42 -42 Q 0 -34 -42 -42 Z" fill={P.hatBand} {...ol(P.hatBand)} />
          <ellipse cx={0} cy={-120} rx={46} ry={9} fill={blend(P.hat, "#ffffff", 0.15)} {...ol(P.hat)} />
          <circle cx={26} cy={-31} r={8} fill={P.gold} {...ol(P.gold, 1.6)} />
          </g>
        </g>
      </g>
    </g>
  );
};

// ---------- children in costumes ----------

export type Costume = "witch" | "hero" | "pirate" | "teddy" | "monster" | "ghost";
const KID: Record<Costume, { skin: string; body: string; hair: string; shoe: string }> = {
  witch: { skin: "#ffd0ad", body: "#8a4fe0", hair: "#ff8a3a", shoe: "#ff5c9a" },
  hero: { skin: "#c98a5c", body: "#3a7bff", hair: "#3a2416", shoe: "#ff3d5a" },
  pirate: { skin: "#f2b78e", body: "#ff4f5e", hair: "#6b3a1e", shoe: "#3a2a4a" },
  teddy: { skin: "#8a5a3c", body: "#ffd23f", hair: "#2a1a10", shoe: "#ff8a1f" },
  monster: { skin: "#f6c29a", body: "#3ec98a", hair: "#ffcf2e", shoe: "#7b5cff" },
  ghost: { skin: "#ffd9bd", body: "#ffffff", hair: "#ffb02e", shoe: "#3ec98a" },
};

export const Kid: React.FC<{ t: number; s?: number; c: Costume; mood?: Mood; talk?: number; armL?: number; armR?: number; basket?: boolean; noHat?: boolean; seed?: number }> = ({ t, s = 1, c, mood = "happy", talk = 0, armL = 18, armR = -18, basket = false, noHat = false, seed = 1 }) => {
  // mask mode (caption placement in the Shorts): characters draw nothing
  const hidden = React.useContext(HideCtx);
  const k = KID[c];
  const open = blink(t, seed + 20);
  const b = Math.sin(t * 3 + seed) * 2;
  if (hidden) return null;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={2} rx={48} ry={9} fill="#000" opacity={0.15} />
      {[-1, 1].map((q) => <rect key={q} x={q * 13 - 8} y={-50} width={16} height={40} rx={6} fill={c === "hero" ? "#2a4fc0" : "#5a4a8a"} {...ol("#5a4a8a")} />)}
      {[-1, 1].map((q) => <Shoe key={q} x={q * 19} kind="sneaker" c={k.shoe} c2="#ffffff" s={0.56} side={q as 1 | -1} />)}
      <g transform={`translate(0 ${b})`}>
        {c === "hero" && <path d="M -34 -112 Q -56 -40 -50 -34 L 50 -34 Q 56 -40 34 -112 Z" fill="#ff3d5a" {...ol("#ff3d5a")} />}
        <Arm x={-34} y={-104} a={armL} len={46} col={k.body} hand={k.skin} r={10} />
        <Arm x={34} y={-104} a={armR} len={46} col={k.body} hand={k.skin} r={10} />
        <path d={c === "witch" || c === "ghost" ? "M -32 -112 L -46 -40 Q 0 -30 46 -40 L 32 -112 Q 0 -122 -32 -112 Z" : "M -34 -112 Q -44 -70 -36 -42 L 36 -42 Q 44 -70 34 -112 Q 0 -124 -34 -112 Z"} fill={k.body} {...ol(k.body)} />
        {c === "hero" && <path d="M 0 -98 L 9 -84 L 0 -70 L -9 -84 Z" fill={P.gold} {...ol(P.gold, 1.6)} />}
        {c === "pirate" && [-96, -80, -64].map((y) => <path key={y} d={`M -34 ${y} L 34 ${y}`} stroke="#fff" strokeWidth={6} />)}
        {c === "monster" && [-28, -10, 8, 26].map((x) => <path key={x} d={`M ${x - 6} -112 L ${x} -126 L ${x + 6} -112`} fill="#2fa870" {...ol("#2fa870", 1.8)} />)}
        {c === "ghost" && [-30, -10, 10, 30].map((x) => <circle key={x} cx={x} cy={-40} r={8} fill="#fff" {...ol("#ffffff", 1.6)} />)}
        {/* head */}
        <circle cx={0} cy={-150} r={40} fill={k.skin} {...ol(k.skin)} />
        {c === "teddy" ? (
          <g>
            {[-1, 1].map((q) => <circle key={q} cx={q * 32} cy={-184} r={14} fill={P.gold} {...ol(P.gold)} />)}
          </g>
        ) : (
          <path d="M -40 -150 Q -44 -196 0 -194 Q 44 -196 40 -150 Q 30 -176 0 -172 Q -30 -176 -40 -150 Z" fill={k.hair} {...ol(k.hair)} />
        )}
        {/* superhero mask sits behind the eyes, so the eyes stay fully visible */}
        {c === "hero" && <path d="M -40 -161 Q -14 -166 0 -158 Q 14 -166 40 -161 L 37 -141 Q 14 -138 0 -146 Q -14 -138 -37 -141 Z" fill="#ff3d5a" {...ol("#ff3d5a", 2)} />}
        <Eye x={-14} y={-150} r={8} open={open} happy={mood === "laugh"} />
        <Eye x={14} y={-150} r={8} open={open} happy={mood === "laugh"} />
        <ellipse cx={-25} cy={-136} rx={6} ry={3.5} fill={P.cheek} opacity={0.6} />
        <ellipse cx={25} cy={-136} rx={6} ry={3.5} fill={P.cheek} opacity={0.6} />
        <Mouth x={0} y={-128} w={26} mood={mood} talk={talk} />
        {!noHat && c === "witch" && (
          <g transform="translate(0 -184)">
            <ellipse cx={0} cy={0} rx={56} ry={10} fill="#5a2fa8" {...ol("#5a2fa8")} />
            <path d="M -30 -2 Q -6 -40 6 -84 Q 14 -60 30 -2 Z" fill="#6d3cd0" {...ol("#6d3cd0")} />
            <path d="M -26 -10 Q 0 -4 26 -10 L 24 -20 Q 0 -14 -24 -20 Z" fill={P.hatBand} />
          </g>
        )}
        {!noHat && c === "pirate" && (
          <g transform="translate(0 -184)">
            <path d="M -56 4 Q -40 -34 0 -38 Q 40 -34 56 4 Q 0 -10 -56 4 Z" fill="#2c2a4a" {...ol("#2c2a4a")} />
            <circle cx={0} cy={-16} r={7} fill="#fff" />
          </g>
        )}
        {basket && (
          <g transform={`translate(44 -58)`}>
            <path d="M -20 -6 Q 0 -40 20 -6" fill="none" stroke={P.woodDark} strokeWidth={4} />
            <path d="M -22 -6 L 22 -6 L 16 20 L -16 20 Z" fill={P.patchA} {...ol(P.patchA)} />
            <path d="M -10 2 l 4 4 l 4 -4 M 4 2 l 4 4 l 4 -4" fill="none" stroke={P.mouth} strokeWidth={2.4} />
          </g>
        )}
      </g>
    </g>
  );
};

// ---------- hedgehogs (side-on, face right) ----------

export const Hedgehog: React.FC<{ t: number; s?: number; face?: 1 | -1; mood?: Mood; talk?: number; bow?: boolean; cap?: boolean; seed?: number; hic?: number }> = ({ t, s = 1, face = 1, mood = "smile", talk = 0, bow = false, cap = false, seed = 2, hic = 0 }) => {
  // mask mode (caption placement in the Shorts): characters draw nothing
  const hidden = React.useContext(HideCtx);
  const open = blink(t, seed + 30);
  const jump = hic * 10;
  const spines = Array.from({ length: 9 }, (_, i) => {
    const a = -170 + i * 19;
    const r = (x: number) => (x * Math.PI) / 180;
    return { x: Math.cos(r(a)) * 58 - 8, y: Math.sin(r(a)) * 48 - 46, a };
  });
  if (hidden) return null;
  return (
    <g transform={`scale(${s * face} ${s}) translate(0 ${-jump})`}>
      <ellipse cx={0} cy={2 + jump} rx={60} ry={9} fill="#000" opacity={0.15} />
      {[-24, 18].map((x) => <ellipse key={x} cx={x} cy={-6} rx={11} ry={8} fill={P.hogFace} {...ol(P.hogFace)} />)}
      {/* spiky back */}
      {spines.map((p, i) => (
        <path key={i} d={`M ${p.x - 14} ${p.y + 8} L ${p.x + Math.cos(((p.a) * Math.PI) / 180) * 30} ${p.y + Math.sin(((p.a) * Math.PI) / 180) * 26} L ${p.x + 14} ${p.y + 8} Z`} fill={i % 2 ? P.spineTip : P.spine} {...ol(P.spine, 2.2)} />
      ))}
      <ellipse cx={-8} cy={-44} rx={60} ry={42} fill={P.spine} {...ol(P.spine)} />
      {/* face */}
      <path d="M 18 -76 Q 70 -66 84 -34 Q 70 -10 30 -10 Q 8 -30 18 -76 Z" fill={P.hogFace} {...ol(P.hogFace)} />
      <circle cx={84} cy={-36} r={8} fill={P.nose} {...ol(P.nose, 1.8)} />
      <Eye x={52} y={-52} r={9} open={open} look={[0.5, 0]} happy={mood === "laugh"} />
      <ellipse cx={46} cy={-32} rx={7} ry={4} fill={P.cheek} opacity={0.7} />
      {talk > 0.04 ? <ellipse cx={66} cy={-22} rx={7} ry={3 + talk * 9} fill={P.mouth} stroke={P.mouth} strokeWidth={1.6} /> : mood === "scared" || mood === "wow" ? <ellipse cx={66} cy={-24} rx={5} ry={6} fill={P.mouth} /> : <path d="M 58 -26 Q 66 -20 74 -27" fill="none" stroke={P.mouth} strokeWidth={2.6} strokeLinecap="round" />}
      <ellipse cx={30} cy={-80} rx={9} ry={12} fill={P.hogFace} {...ol(P.hogFace)} />
      {bow && <path d="M 4 -92 L 18 -84 L 4 -76 Z M 32 -92 L 18 -84 L 32 -76 Z" fill="#ff5c9a" {...ol("#ff5c9a", 1.8)} />}
      {cap && <path d="M -6 -84 Q 16 -112 42 -88 L 60 -84 L 40 -80 Q 16 -78 -6 -84 Z" fill="#3a7bff" {...ol("#3a7bff")} />}
      {hic > 0.3 && <text x={70} y={-100} fontSize={30} fontWeight={800} fill={P.ink} stroke="none" fontFamily="sans-serif" transform={face < 0 ? "scale(-1 1) translate(-140 0)" : undefined}>hic!</text>}
    </g>
  );
};

// ---------- Tickles the tree (front-facing, drawn from the ground up) ----------

export const Tickles: React.FC<{ t: number; s?: number; mood?: Mood; talk?: number; shake?: number; look?: Pt }> = ({ t, s = 1, mood = "laugh", talk = 0, shake = 0, look = [0, 0] }) => {
  // mask mode (caption placement in the Shorts): characters draw nothing
  const hidden = React.useContext(HideCtx);
  const open = blink(t, 17);
  const jig = Math.sin(t * 22) * 6 * shake;
  const sway = Math.sin(t * 1.3) * 2;
  const leaves = [
    [-150, -560, 90], [-60, -620, 100], [50, -630, 100], [150, -570, 95], [190, -470, 80], [-200, -470, 80], [-100, -500, 90], [80, -510, 90], [0, -560, 90],
    [-110, -440, 72], [110, -440, 72], [0, -455, 80],
  ];
  const cols = [P.treeLeafA, P.treeLeafB, P.treeLeafC];
  if (hidden) return null;
  return (
    <g transform={`scale(${s}) rotate(${sway * 0.4})`}>
      <ellipse cx={0} cy={4} rx={150} ry={20} fill="#000" opacity={0.16} />
      {/* roots + trunk */}
      <path d="M -120 0 Q -70 -20 -70 -80 L -62 -470 Q 0 -500 62 -470 L 70 -80 Q 70 -20 120 0 Z" fill={P.bark} {...ol(P.bark)} />
      <path d="M -40 -420 Q -90 -470 -130 -500 M 40 -420 Q 90 -470 130 -505" fill="none" stroke={P.bark} strokeWidth={22} strokeLinecap="round" />
      <path d="M -40 -60 Q -30 -200 -44 -330 M 36 -90 Q 30 -220 44 -320" fill="none" stroke={P.barkDark} strokeWidth={4} opacity={0.5} />
      {/* branch arms */}
      <g transform={`rotate(${jig} -60 -360)`}>
        <path d="M -60 -350 Q -150 -380 -210 -330 L -200 -316 Q -150 -356 -58 -326 Z" fill={P.bark} {...ol(P.bark)} />
        {[0, 1, 2].map((i) => <circle key={i} cx={-208 + i * 6} cy={-326 - i * 8} r={18} fill={cols[i]} {...ol(cols[i])} />)}
      </g>
      <g transform={`rotate(${-jig} 60 -360)`}>
        <path d="M 60 -350 Q 150 -390 210 -350 L 202 -336 Q 150 -366 58 -326 Z" fill={P.bark} {...ol(P.bark)} />
        {[0, 1, 2].map((i) => <circle key={i} cx={208 - i * 6} cy={-346 - i * 8} r={18} fill={cols[(i + 1) % 3]} {...ol(cols[(i + 1) % 3])} />)}
      </g>
      {/* curly leaf hair */}
      <g transform={`translate(0 ${jig * 0.4})`}>
        {leaves.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={cols[i % 3]} {...ol(cols[i % 3])} />)}
        {[-120, -40, 40, 120].map((x, i) => <path key={x} d={`M ${x} -440 q 14 -26 0 -40 q -14 -10 -8 6`} fill="none" stroke={ink(cols[i % 3])} strokeWidth={4} strokeLinecap="round" />)}
      </g>
      {/* face on the trunk */}
      <g transform="translate(0 -250)">
        <ellipse cx={0} cy={0} rx={70} ry={80} fill={blend(P.bark, "#ffe0b0", 0.35)} {...ol(P.bark)} />
        <Eye x={-26} y={-26} r={17} open={open} look={look} happy={mood === "laugh"} />
        <Eye x={26} y={-26} r={17} open={open} look={look} happy={mood === "laugh"} />
        {/* long bendy nose */}
        <path d={`M -6 -10 Q 4 30 ${40 + Math.sin(t * 3) * 6} 34 Q 50 32 46 22 Q 16 20 10 -10 Z`} fill={P.bark} {...ol(P.bark)} />
        <ellipse cx={-44} cy={18} rx={11} ry={6} fill={P.cheek} opacity={0.6} />
        <ellipse cx={44} cy={18} rx={11} ry={6} fill={P.cheek} opacity={0.6} />
        <Mouth x={0} y={44} w={46} mood={mood} talk={talk} />
      </g>
    </g>
  );
};
