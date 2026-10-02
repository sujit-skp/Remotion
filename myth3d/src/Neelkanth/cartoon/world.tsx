import React from "react";
import { noise2D } from "@remotion/noise";
import { random } from "remotion";
import { Pt, clamp01, ease, mix, qbez, ramp } from "../../GaneshRace/theme";
import { B, churnAngle, poisonAmount, pullSide } from "../shared";

// Bold cinematic cartoon: thick dark outlines, flat colour with one cel-shade tone.
export const INK = "#0d111d";

export const CartoonDefs: React.FC = () => (
  <defs>
    <linearGradient id="nkSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#141a3a" />
      <stop offset="0.55" stopColor="#2e3a68" />
      <stop offset="1" stopColor="#5f6788" />
    </linearGradient>
    <linearGradient id="nkPoisonSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0c1a10" />
      <stop offset="0.6" stopColor="#1f3f23" />
      <stop offset="1" stopColor="#3f6a3a" />
    </linearGradient>
    <linearGradient id="nkSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#24457a" />
      <stop offset="1" stopColor="#0b1a36" />
    </linearGradient>
    <linearGradient id="nkPoisonSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1d3b22" />
      <stop offset="1" stopColor="#07140b" />
    </linearGradient>
    <radialGradient id="nkGold">
      <stop offset="0" stopColor="#ffe69a" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffb84d" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="nkBeam" cx="0.5" cy="0.5">
      <stop offset="0" stopColor="#f4f8ff" stopOpacity="1" />
      <stop offset="0.5" stopColor="#bcd6ff" stopOpacity="0.45" />
      <stop offset="1" stopColor="#bcd6ff" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="nkRock" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#8a7663" />
      <stop offset="0.52" stopColor="#7a6655" />
      <stop offset="0.52" stopColor="#5a4a3e" />
      <stop offset="1" stopColor="#4c3e34" />
    </linearGradient>
    <filter id="nkSmoke" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="4" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="70" xChannelSelector="R" yChannelSelector="G" result="d" />
      <feGaussianBlur in="d" stdDeviation="5" />
    </filter>
    <radialGradient id="nkPuff" cx="0.4" cy="0.35">
      <stop offset="0" stopColor="#7cc255" />
      <stop offset="0.45" stopColor="#3d7a33" />
      <stop offset="1" stopColor="#12301a" />
    </radialGradient>
    <clipPath id="nkAboveSea">
      <rect x={-600} y={-1200} width={3200} height={1900} />
    </clipPath>
    <clipPath id="nkMountainClip">
      <path d={MOUNTAIN} />
    </clipPath>
  </defs>
);

// ---------- Sky, storm, lightning ----------
const CLOUD_BANDS = [
  { y: 120, s: 1.2, v: 10, col: "#232b52" },
  { y: 230, s: 1.0, v: -14, col: "#2c3660" },
  { y: 330, s: 0.8, v: 18, col: "#39446e" },
];

const StormCloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly col: string }> = ({ x, y, s, col }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260 40 C-270 -10 -200 -40 -150 -20 C-130 -80 -30 -90 0 -40 C40 -100 150 -80 160 -20 C220 -40 280 0 260 40Z" fill={col} />
    <path d="M-240 40 C-150 20 -60 34 0 26 C80 18 170 30 250 40Z" fill="#000" opacity={0.18} />
  </g>
);

export const Storm: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {CLOUD_BANDS.map((b, bi) =>
      [0, 1, 2, 3].map((i) => {
        const x = ((i * 700 + t * b.v + bi * 230) % 2800 + 2800) % 2800 - 440;
        return <StormCloud key={`${bi}-${i}`} x={x} y={b.y + Math.sin(i * 2 + bi) * 20} s={b.s} col={b.col} />;
      }),
    )}
  </g>
);

const bolt = (x: number, y: number, seed: string) => {
  let d = `M${x} ${y}`;
  let cx = x;
  let cy = y;
  for (let i = 0; i < 7; i++) {
    cx += (random(`${seed}${i}`) - 0.5) * 90;
    cy += 60 + random(`${seed}y${i}`) * 30;
    d += ` L${cx.toFixed(0)} ${cy.toFixed(0)}`;
  }
  return d;
};

// Lightning strikes at fixed moments; returns the flash amount for the sky
export const STRIKES = [
  { at: 0.6, x: 1380, col: "#eaf1ff" },
  { at: 11.2, x: 520, col: "#b6ff9a" },
  { at: 12.7, x: 1520, col: "#b6ff9a" },
];
export const flashAt = (t: number) => STRIKES.reduce((m, s) => Math.max(m, t > s.at && t < s.at + 0.35 ? 1 - (t - s.at) / 0.35 : 0), 0);

export const Lightning: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {STRIKES.map((s, i) => {
      const u = (t - s.at) / 0.3;
      if (u < 0 || u > 1) return null;
      const d = bolt(s.x, 0, `b${i}`);
      return (
        <g key={i} opacity={1 - u}>
          <path d={d} stroke={s.col} strokeWidth={16} fill="none" opacity={0.35} strokeLinejoin="round" />
          <path d={d} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);

// ---------- Ocean, vortex, the glow of nectar deep below ----------
export const SEA_Y = 620;
export const Ocean: React.FC<{ readonly t: number }> = ({ t }) => {
  const poison = ramp(t, B.poisonTurn[0], B.poisonTurn[1]);
  const churn = ramp(t, B.churn[0], B.churn[0] + 1.5) * (1 - ramp(t, B.letGo[0], B.letGo[1] + 1.5));
  return (
    <g>
      <rect x={-500} y={SEA_Y} width={2920} height={900} fill="url(#nkSea)" />
      <rect x={-500} y={SEA_Y} width={2920} height={900} fill="url(#nkPoisonSea)" opacity={poison} />
      <ellipse cx={960} cy={760} rx={320} ry={60} fill="url(#nkGold)" opacity={(0.55 + Math.sin(t * 2) * 0.15) * (1 - poison)} />
      {/* Wave rows */}
      {new Array(9).fill(true).map((_, r) => {
        const y = SEA_Y + 16 + r * r * 6 + r * 8;
        const w = 60 + r * 22;
        const off = (t * (18 + r * 6) * (r % 2 ? 1 : -1)) % (w * 2);
        return (
          <path
            key={r}
            d={new Array(Math.ceil(3200 / (w * 2)) + 2)
              .fill(true)
              .map((__, i) => {
                const x = -600 + i * w * 2 + off;
                return `M${x} ${y} q${w / 2} ${-8 - r} ${w} 0`;
              })
              .join(" ")}
            stroke={poison > 0.5 ? "#6aa35a" : "#7fa6d8"}
            strokeWidth={2 + r * 0.6}
            fill="none"
            opacity={0.35 + r * 0.04}
            strokeLinecap="round"
          />
        );
      })}
      {/* Whirlpool around the mountain */}
      {churn > 0.01 &&
        [0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={960}
            cy={700}
            rx={200 + i * 140}
            ry={34 + i * 22}
            fill="none"
            stroke={poison > 0.5 ? "#9fd47a" : "#cfe3ff"}
            strokeWidth={5 - i * 0.6}
            strokeDasharray={`${90 + i * 40} ${60 + i * 30}`}
            strokeDashoffset={-t * (260 - i * 30)}
            opacity={churn * (0.7 - i * 0.1)}
          />
        ))}
    </g>
  );
};

// ---------- Mount Mandara and Vasuki ----------
export const MOUNTAIN = "M770 720 L812 560 L846 470 L872 380 L902 290 L932 214 L960 176 L990 210 L1016 280 L1050 372 L1082 464 L1112 556 L1150 720Z";

// Half-width of the mountain at height y (approximate, for the coils)
const halfW = (y: number) => mix(30, 190, clamp01((y - 176) / (720 - 176)));

const COILS = [300, 410, 520];

export const Mandara: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.mountainUp[0], B.mountainUp[1]));
  const dy = (1 - rise) * 720;
  const turn = churnAngle(t);
  const shift = turn * 140;
  const coil = ease(ramp(t, B.serpent[0], B.serpent[1]));
  return (
    <g clipPath="url(#nkAboveSea)">
    <g transform={`translate(0 ${dy})`}>
      <path d={MOUNTAIN} fill="url(#nkRock)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* Ridges and trees slide sideways as the mountain turns */}
      <g clipPath="url(#nkMountainClip)">
        {new Array(10).fill(true).map((_, i) => {
          const x = ((i * 70 + shift) % 700 + 700) % 700 + 610;
          return <path key={i} d={`M${x} 720 L${x + 26} 260`} stroke="#3e3229" strokeWidth={4} opacity={0.5} />;
        })}
        {new Array(12).fill(true).map((_, i) => {
          const y = 250 + (i % 6) * 70;
          const x = ((i * 113 + shift * 1.1) % 520 + 520) % 520 + 700;
          return (
            <g key={`tr${i}`} transform={`translate(${x} ${y})`}>
              <path d="M0 0 L-14 22 L14 22Z" fill="#2f6b3c" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            </g>
          );
        })}
      </g>
      {/* Snow-free peak highlight */}
      <path d="M960 176 L932 214 L952 230 L972 212 L990 210Z" fill="#a8927c" />
      {/* Vasuki's coils: front halves only, rocking with the churn */}
      {COILS.map((y, i) => {
        const hw = halfW(y) + 14;
        const tilt = 26 + turn * 18 * (i % 2 ? -1 : 1);
        const d = `M${960 - hw} ${y - tilt / 2} Q960 ${y + 44} ${960 + hw} ${y + tilt / 2}`;
        const show = ramp(coil, i / 3, (i + 1) / 3);
        if (show <= 0) return null;
        return (
          <g key={y} opacity={show}>
            <path d={d} stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#2f8f6a" strokeWidth={34} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#a7d6a0" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="18 14" strokeDashoffset={shift * 2} transform="translate(0 7)" />
          </g>
        );
      })}
    </g>
    </g>
  );
};

// The serpent's body running out to both teams. Returns its curves so the figures can hold it.
export const ropeCurves = (t: number): { left: [Pt, Pt, Pt]; right: [Pt, Pt, Pt] } => {
  const pull = churnAngle(t) * 30;
  const slack = ease(ramp(t, B.letGo[0], B.letGo[1])) * 110;
  return {
    left: [
      [-80, 604 + slack * 0.3],
      [420, 628 + slack - pull],
      [800, 560],
    ],
    right: [
      [1120, 530],
      [1500, 624 + slack + pull],
      [1990, 598 + slack * 0.3],
    ],
  };
};

const Rope: React.FC<{ readonly c: [Pt, Pt, Pt]; readonly shift: number }> = ({ c, shift }) => {
  const d = `M${c[0][0]} ${c[0][1]} Q${c[1][0]} ${c[1][1]} ${c[2][0]} ${c[2][1]}`;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#2f8f6a" strokeWidth={29} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#a7d6a0" strokeWidth={8} fill="none" strokeDasharray="18 14" strokeDashoffset={shift} transform="translate(0 6)" />
    </g>
  );
};

export const Vasuki: React.FC<{ readonly t: number }> = ({ t }) => {
  const show = ramp(t, B.serpent[0] + 0.4, B.serpent[1]);
  if (show <= 0) return null;
  const { left, right } = ropeCurves(t);
  const shift = churnAngle(t) * 280;
  const head = right[2];
  const fear = ramp(t, B.letGo[0], B.letGo[1]);
  return (
    <g opacity={show}>
      <Rope c={left} shift={shift} />
      <Rope c={right} shift={shift} />
      {/* Hooded head on the asuras' side, breathing smoke as the churn goes on */}
      <g transform={`translate(${head[0] - 90} ${head[1] - 30}) rotate(${-10 + Math.sin(t * 3) * 4 + fear * 20})`}>
        <path d="M-40 30 C-60 -30 -30 -90 20 -96 C70 -90 96 -30 76 30 Q18 48 -40 30Z" fill="#2f8f6a" stroke={INK} strokeWidth={6} />
        <path d="M-10 10 C-12 -30 4 -56 20 -58 C36 -56 52 -30 50 10Z" fill="#a7d6a0" />
        <ellipse cx={20} cy={-10} rx={34} ry={22} fill="#2f8f6a" stroke={INK} strokeWidth={5} />
        <path d="M6 -16 L14 -10 M34 -16 L26 -10" stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" />
        <path d="M20 12 L20 28 M20 28 L12 36 M20 28 L28 36" stroke="#d62839" strokeWidth={3} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ---------- Devas and asuras ----------
type Tribe = "deva" | "asura";
const TRIBE = {
  deva: { skin: "#f2c28b", shade: "#d9a06a", cloth: "#f6e7c1", sash: "#d8343f", hair: "#2b1b14" },
  asura: { skin: "#8a3d5c", shade: "#6c2c47", cloth: "#2f2446", sash: "#e0a030", hair: "#150d12" },
};

const FIG = 1.4;
const Figure: React.FC<{ readonly tribe: Tribe; readonly hand: Pt; readonly lean: number; readonly fear: number; readonly t: number; readonly facing: number }> = ({
  tribe,
  hand,
  lean,
  fear,
  t,
  facing,
}) => {
  const c = TRIBE[tribe];
  const shake = fear * Math.sin(t * 40 + hand[0]) * 2;
  // Local frame: feet at (0,0), facing +x toward the mountain when facing = 1
  const hx = hand[0];
  const hy = hand[1];
  const hipY = -86;
  const shoulder: Pt = [lean * 0.6 + shake, -150];
  const handPt: Pt = fear > 0.5 ? [18 + shake, -178] : [hx, hy];
  return (
    <g transform={`scale(${facing} 1)`}>
      {/* Legs in a braced stance */}
      <path d={`M-4 ${hipY} L-26 0 M4 ${hipY} L${22 + lean * 0.3} 0`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M-4 ${hipY} L-26 0 M4 ${hipY} L${22 + lean * 0.3} 0`} stroke={c.skin} strokeWidth={13} strokeLinecap="round" />
      <path d={`M-26 ${hipY + 4} L26 ${hipY + 4} L20 ${hipY + 40} L-20 ${hipY + 40}Z`} fill={c.cloth} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* Torso */}
      <path d={`M-18 ${hipY + 6} L18 ${hipY + 6} L${shoulder[0] + 24} ${shoulder[1] + 6} L${shoulder[0] - 24} ${shoulder[1] + 6}Z`} fill={c.skin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={shoulder[0]} cy={shoulder[1] + 22} rx={30} ry={24} fill={c.skin} stroke={INK} strokeWidth={4} />
      <path d={`M${shoulder[0] - 20} ${shoulder[1] + 10} L14 ${hipY + 4}`} stroke={c.sash} strokeWidth={6} />
      {/* Arms to the rope (or up over the face in fear) */}
      <path d={`M${shoulder[0] + 10} ${shoulder[1] + 10} L${handPt[0]} ${handPt[1]}`} stroke={INK} strokeWidth={17} strokeLinecap="round" />
      <path d={`M${shoulder[0] + 10} ${shoulder[1] + 10} L${handPt[0]} ${handPt[1]}`} stroke={c.skin} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${shoulder[0] - 10} ${shoulder[1] + 12} L${handPt[0] - 14} ${handPt[1] + 6}`} stroke={INK} strokeWidth={17} strokeLinecap="round" />
      <path d={`M${shoulder[0] - 10} ${shoulder[1] + 12} L${handPt[0] - 14} ${handPt[1] + 6}`} stroke={c.shade} strokeWidth={9} strokeLinecap="round" />
      {/* Head */}
      <g transform={`translate(${shoulder[0]} ${shoulder[1] - 22})`}>
        <circle r={22} fill={c.skin} stroke={INK} strokeWidth={4} />
        {tribe === "deva" ? (
          <path d="M-18 -12 L-16 -34 L-6 -26 L0 -40 L6 -26 L16 -34 L18 -12Z" fill="#f7c948" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        ) : (
          <>
            <path d="M-22 -4 C-26 -26 -6 -30 0 -24 C6 -30 26 -26 22 -4 C14 -18 -14 -18 -22 -4Z" fill={c.hair} />
            <path d="M-14 -16 Q-24 -34 -18 -44 Q-12 -30 -6 -20Z M14 -16 Q24 -34 18 -44 Q12 -30 6 -20Z" fill="#efe3c6" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {fear > 0.5 ? (
          <ellipse cx={8} cy={6} rx={4} ry={6} fill={INK} />
        ) : (
          <>
            <path d={`M2 -4 L16 ${tribe === "asura" ? -8 : -2}`} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={10} cy={2} r={3} fill={INK} />
            <path d="M4 12 L16 10" stroke={INK} strokeWidth={3} strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
};

const Rock: React.FC<{ readonly side: number }> = ({ side }) => (
  <g transform={side < 0 ? "" : "translate(1920 0) scale(-1 1)"}>
    <path d="M-500 760 L-120 730 L120 742 L380 736 L560 758 L640 800 L700 1400 L-500 1400Z" fill="#22263a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-120 730 L120 742 L380 736 L560 758 L540 776 L360 760 L120 766 L-120 756Z" fill="#3a3f5c" />
  </g>
);

export const Teams: React.FC<{ readonly t: number }> = ({ t }) => {
  const { left, right } = ropeCurves(t);
  const fear = ramp(t, B.letGo[0], B.letGo[0] + 0.5);
  const back = ease(ramp(t, B.letGo[0], B.letGo[1] + 0.6)) * 70;
  const side = pullSide(t);
  const on = ramp(t, B.churn[0], B.churn[0] + 0.6) * (1 - fear);
  const team = (tribe: Tribe, curve: [Pt, Pt, Pt], us: number[], facing: number) =>
    us.map((u, i) => {
      const [rx, ry] = qbez(...curve, u);
      const pulling = tribe === "deva" ? side > 0 : side < 0;
      const lean = (pulling ? -22 : 8) * on * facing;
      const fx = rx - facing * (92 + back) + noise2D(`f${tribe}${i}`, t * 0.3, 0) * 3;
      const fy = 758;
      return (
        <g key={`${tribe}${i}`} transform={`translate(${fx} ${fy}) scale(${FIG})`}>
          <Figure tribe={tribe} hand={[(92 + back * 0.2) / FIG, (ry - fy) / FIG]} lean={lean} fear={fear} t={t} facing={facing} />
        </g>
      );
    });
  return (
    <g>
      <Rock side={-1} />
      <Rock side={1} />
      {team("deva", left, [0.3, 0.46, 0.62, 0.78], 1)}
      {team("asura", right, [0.22, 0.38, 0.54, 0.7], -1)}
    </g>
  );
};

// ---------- The poison ----------
const PUFFS = new Array(80).fill(true).map((_, i) => ({
  u: random(`pu${i}`),
  tx: -200 + random(`px${i}`) * 2320,
  ty: -60 + random(`py${i}`) * 440,
  r: 50 + random(`pr${i}`) * 90,
  ph: random(`pp${i}`) * 10,
  tone: i % 3,
}));

export const PoisonCloud: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.poisonRise[0], B.poisonRise[1]));
  const spread = ease(ramp(t, B.poisonSpread[0], B.poisonSpread[1]));
  const amount = poisonAmount(t);
  if (rise <= 0 || amount <= 0.01) return null;
  const pos = (p: (typeof PUFFS)[number], i: number) => {
    const cx = 960 + noise2D(`sx${i}`, t * 0.4, p.u * 3) * 110 * p.u;
    const cy = 700 - p.u * 620;
    return {
      x: mix(cx, p.tx + noise2D(`dx${i}`, t * 0.2, 0) * 70, spread),
      y: mix(cy, p.ty + noise2D(`dy${i}`, 0, t * 0.2) * 50, spread),
      r: p.r * (0.55 + 0.6 * spread + 0.3 * p.u) * (0.92 + Math.sin(t * 1.3 + p.ph) * 0.08),
    };
  };
  const shown = PUFFS.map((p, i) => ({ p, i, ...pos(p, i) })).filter(({ p }) => p.u <= rise);
  return (
    <g opacity={Math.min(1, amount * 1.4)}>
      {/* Glow around the cloud */}
      <g filter="url(#nkSmoke)" opacity={0.55}>
        {shown.map(({ i, x, y, r }) => (
          <circle key={`g${i}`} cx={x} cy={y} r={r * 1.25} fill="#8fe35f" opacity={0.35} />
        ))}
      </g>
      {/* The smoke itself */}
      <g filter="url(#nkSmoke)">
        {shown.map(({ i, x, y, r }) => (
          <circle key={i} cx={x} cy={y} r={r} fill="url(#nkPuff)" />
        ))}
      </g>
      {/* Swirling tendrils */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const a0 = t * 0.6 + k;
        const cx = mix(960, 300 + k * 270, spread);
        const cy = mix(420, 160 + (k % 2) * 90, spread);
        const r = 60 + k * 10;
        return (
          <path
            key={`s${k}`}
            d={`M${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r * 0.6} A${r} ${r * 0.6} 0 1 1 ${cx + Math.cos(a0 + 2.4) * r} ${cy + Math.sin(a0 + 2.4) * r * 0.6}`}
            stroke="#b8ff7a"
            strokeWidth={4}
            fill="none"
            opacity={0.45 * rise}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

// ---------- Shiva arriving as a pillar of light on the peak (wide shot) ----------
export const ShivaArrival: React.FC<{ readonly t: number }> = ({ t }) => {
  const a = ramp(t, B.shivaAppear[0], B.shivaAppear[1]);
  if (a <= 0) return null;
  return (
    <g>
      <rect x={960 - 70 * a} y={-200} width={140 * a} height={400} fill="url(#nkBeam)" opacity={a} />
      <circle cx={960} cy={150} r={220 * a} fill="url(#nkBeam)" opacity={0.9 * a} />
      <g transform={`translate(960 176) scale(${0.6 + 0.4 * a})`} opacity={ramp(t, B.shivaAppear[0] + 0.5, B.shivaAppear[1])}>
        <path d="M-16 0 L-10 -60 L-24 -64 L-20 -100 L-8 -112 L0 -140 L8 -112 L20 -100 L24 -64 L10 -60 L16 0Z" fill="#dce9ff" />
        <circle cx={0} cy={-126} r={14} fill="#dce9ff" />
        <path d="M0 -140 L0 -168" stroke="#dce9ff" strokeWidth={10} strokeLinecap="round" />
      </g>
    </g>
  );
};
