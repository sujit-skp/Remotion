import React from "react";
import { loadFont } from "@remotion/google-fonts/TiroDevanagariHindi";
import { noise2D } from "@remotion/noise";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Pt, bump, ease, mix, ramp, window4 } from "../../GaneshRace/theme";
import { B, FPS, FadeInOut, LightLeak, NeelkanthSfx, churnAngle, gathered, poisonAmount, pullSide } from "../shared";

// Pahari / Rajput miniature: flat planes, profile figures with one large almond eye,
// patterned water, bulbous rocks, a floral border and a yellow text cartouche on top.
const SERIF = loadFont("normal", { weights: ["400"], subsets: ["devanagari", "latin"] }).fontFamily;

const LINE = "#2a1408";
const GOLD = "#d9a53a";
const LAPIS = "#1d3a8a";
const VERMILION = "#c8341f";
const INNER = { x: 70, y: 70, w: 1780, h: 940 };
const BAND = 96; // yellow cartouche height

const Defs: React.FC = () => (
  <defs>
    <pattern id="mnWater" width="60" height="30" patternUnits="userSpaceOnUse">
      <rect width="60" height="30" fill="#2b5aa8" />
      <path d="M0 30 Q15 8 30 30 Q45 8 60 30" fill="none" stroke="#dfe9ff" strokeWidth={2} />
      <path d="M-30 15 Q-15 -7 0 15 Q15 -7 30 15 Q45 -7 60 15 Q75 -7 90 15" fill="none" stroke="#9fbcf0" strokeWidth={1.4} />
    </pattern>
    <pattern id="mnPoisonWater" width="60" height="30" patternUnits="userSpaceOnUse">
      <rect width="60" height="30" fill="#24421d" />
      <path d="M0 30 Q15 8 30 30 Q45 8 60 30" fill="none" stroke="#b7d87a" strokeWidth={2} />
      <path d="M-30 15 Q-15 -7 0 15 Q15 -7 30 15 Q45 -7 60 15 Q75 -7 90 15" fill="none" stroke="#6f9a3a" strokeWidth={1.4} />
    </pattern>
    <pattern id="mnVine" width="120" height="60" patternUnits="userSpaceOnUse">
      <rect width="120" height="60" fill="#9e1b1b" />
      <path d="M0 30 C30 0 60 60 90 30 S120 30 120 30" fill="none" stroke={GOLD} strokeWidth={3} />
      {[
        [22, 14],
        [66, 46],
        [100, 18],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} transform={`rotate(${a}) translate(0 -5)`} rx={3} ry={5} fill="#f4e3b0" />
          ))}
          <circle r={2.5} fill={GOLD} />
        </g>
      ))}
      <path d="M40 22 q6 -10 14 -6 q-4 8 -14 6Z M78 40 q6 10 14 6 q-4 -8 -14 -6Z" fill="#3f7a3a" />
    </pattern>
    <filter id="mnPaper" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="11" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.18  0 0 0 0.55 -0.1" />
    </filter>
    <filter id="mnStain">
      <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="2" seed="2" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.35  0 0 0 0 0.15  0 0 0 0.6 -0.2" />
    </filter>
    <radialGradient id="mnNimbus">
      <stop offset="0" stopColor="#fff1b0" />
      <stop offset="0.8" stopColor={GOLD} />
      <stop offset="1" stopColor="#b98422" />
    </radialGradient>
    <linearGradient id="mnSkyNight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#12245e" />
      <stop offset="1" stopColor={LAPIS} />
    </linearGradient>
    <linearGradient id="mnSkyDawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e9a23a" />
      <stop offset="1" stopColor="#f7d98a" />
    </linearGradient>
    <clipPath id="mnInner">
      <rect x={INNER.x} y={INNER.y + BAND} width={INNER.w} height={INNER.h - BAND} />
    </clipPath>
  </defs>
);

// ---------- Painted motifs ----------
// Curling "scroll" cloud: a spiral with a gold edge
const ScrollCloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly fill: string; readonly edge: string; readonly spin?: number }> = ({ x, y, s, fill, edge, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${spin})`}>
    <path d="M-90 20 C-110 -20 -70 -50 -40 -30 C-40 -70 20 -80 30 -40 C60 -60 100 -30 80 10 C110 20 100 50 70 50 L-70 50 C-100 50 -110 30 -90 20Z" fill={fill} stroke={edge} strokeWidth={4} />
    <path d="M-40 -30 C-30 -10 -10 -10 -12 -24 M30 -40 C34 -18 56 -14 58 -28 M80 10 C66 16 64 32 76 36" stroke={edge} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M-60 30 C-40 10 -10 40 10 20 C30 0 50 30 60 20" stroke={edge} strokeWidth={2.5} fill="none" />
  </g>
);

// Bulbous miniature rock mass
const Rocks: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly shift?: number }> = ({ x, y, s, shift = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      [-120, 0, 90],
      [-40, -30, 110],
      [60, -10, 100],
      [140, 10, 80],
      [-10, -110, 90],
      [80, -120, 70],
      [20, -200, 70],
      [30, -270, 50],
    ].map(([rx, ry, r], i) => (
      <g key={i}>
        <ellipse cx={rx} cy={ry} rx={r} ry={r * 0.85} fill="#c9a36a" stroke={LINE} strokeWidth={3} />
        <ellipse cx={rx - r * 0.2} cy={ry - r * 0.2} rx={r * 0.6} ry={r * 0.5} fill="#e8cf98" />
        <path d={`M${rx - r * 0.8} ${ry + r * 0.3} q${r * 0.8} ${r * 0.5} ${r * 1.6} 0`} stroke="#8a6436" strokeWidth={4} fill="none" />
        <path d={`M${rx - 10 + ((shift * 40 + i * 30) % 40)} ${ry - r * 0.7} l-6 -12 m6 12 l0 -14 m0 14 l6 -12`} stroke="#3f7a3a" strokeWidth={3} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// Profile puller (deva or asura) facing +x. Origin = feet.
const Puller: React.FC<{ readonly asura: boolean; readonly lean: number; readonly fear: number; readonly t: number; readonly k: number }> = ({ asura, lean, fear, t, k }) => {
  const skin = asura ? "#4a4f7a" : "#f0c28a";
  const cloth = asura ? "#6a2a1f" : "#fbf4e2";
  const bob = noise2D(`mb${k}${asura}`, t * 0.7, 0) * 2;
  const armRot = fear > 0.5 ? -120 : 8;
  return (
    <g transform={`translate(0 ${bob}) rotate(${lean})`}>
      <path d="M-14 0 L-8 -110 L8 -110 L18 0 L10 0 L2 -90 L-4 0Z" fill={skin} stroke={LINE} strokeWidth={2.4} />
      <path d="M-30 -110 C-40 -60 -30 -30 -26 -20 L30 -20 C34 -50 32 -80 26 -110Z" fill={cloth} stroke={LINE} strokeWidth={2.4} />
      <path d="M-26 -24 L30 -24" stroke={GOLD} strokeWidth={5} />
      <path d="M-26 -110 C-30 -150 -20 -180 0 -184 C20 -180 30 -150 26 -110Z" fill={skin} stroke={LINE} strokeWidth={2.4} />
      <path d="M-24 -160 Q2 -140 24 -168" stroke={asura ? "#b58a2a" : VERMILION} strokeWidth={5} fill="none" />
      {/* Profile head: long nose, one large almond eye */}
      <path d="M-12 -186 C-20 -214 -6 -232 12 -228 C20 -226 24 -218 24 -212 L32 -204 L24 -200 L26 -194 L20 -190 C18 -184 8 -182 -12 -186Z" fill={skin} stroke={LINE} strokeWidth={2.4} />
      <path d="M6 -212 Q14 -218 22 -210 Q14 -206 6 -212Z" fill="#fbf6ec" stroke={LINE} strokeWidth={1.4} />
      <circle cx={16} cy={-211} r={2.2} fill={LINE} />
      <path d="M4 -218 Q14 -224 24 -216" stroke={LINE} strokeWidth={2} fill="none" />
      {asura ? (
        <>
          <path d="M-14 -222 C-30 -236 -22 -250 -8 -236 M-2 -228 C-4 -250 8 -256 10 -236" stroke="#efe3c6" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-16 -200 C-34 -196 -30 -170 -18 -170" fill="#1a0e0a" stroke={LINE} strokeWidth={2} />
          <path d="M20 -192 l2 6" stroke="#fff" strokeWidth={3} />
        </>
      ) : (
        <path d="M-14 -224 L-10 -258 L0 -244 L6 -266 L14 -242 L22 -254 L20 -222Z" fill={GOLD} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
      )}
      <g transform={`rotate(${armRot} 4 -170)`}>
        <path d="M0 -176 L64 -150 L62 -140 L-2 -162Z" fill={skin} stroke={LINE} strokeWidth={2.2} />
        <circle cx={66} cy={-145} r={7} fill={skin} stroke={LINE} strokeWidth={2} />
      </g>
    </g>
  );
};

// ---------- Folio 1: the churning ----------
const Folio1: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.mountainUp[0], B.mountainUp[1]));
  const turn = churnAngle(t);
  const poison = ramp(t, B.poisonTurn[0], B.poisonTurn[1]);
  const pr = ease(ramp(t, B.poisonRise[0], B.poisonRise[1]));
  const ps = ease(ramp(t, B.poisonSpread[0], B.poisonSpread[1]));
  const fear = ramp(t, B.letGo[0], B.letGo[0] + 0.5);
  const back = ease(ramp(t, B.letGo[0], B.letGo[1] + 0.6)) * 70;
  const side = pullSide(t);
  const on = ramp(t, B.churn[0], B.churn[0] + 0.6) * (1 - fear);
  const slack = ease(ramp(t, B.letGo[0], B.letGo[1])) * 70;
  // Camera: gentle drift, then a look at each side as they recoil
  const zoom = mix(1, 1.45, window4(t, 14.3, 15.0, 17.2, 17.8));
  const fxRaw = t < 16.2 ? mix(960, 520, window4(t, 14.3, 15.0, 15.8, 16.3)) : mix(960, 1400, window4(t, 16.1, 16.7, 17.2, 17.8));
  const fx = Math.min(Math.max(fxRaw, 960 / zoom), 1920 - 960 / zoom);
  const serpentShow = ramp(t, B.serpent[0], B.serpent[1]);
  const band = (d: string) => (
    <g>
      <path d={d} stroke={LINE} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#3f8a4a" strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#e7d38a" strokeWidth={10} fill="none" strokeDasharray="10 8" strokeDashoffset={turn * 60} />
    </g>
  );
  return (
    <g>
      <g transform={`translate(960 620) scale(${zoom}) translate(${-fx} -620)`}>
        {/* Sky with gold stars; darkens and greens as the poison spreads */}
        <rect x={0} y={0} width={1920} height={640} fill="url(#mnSkyNight)" />
        <rect x={0} y={0} width={1920} height={640} fill="#1e3a1c" opacity={poisonAmount(t) * 0.8} />
        {new Array(40).fill(true).map((_, i) => (
          <circle key={i} cx={100 + ((i * 173) % 1720)} cy={190 + ((i * 97) % 380)} r={2.4} fill={GOLD} opacity={0.6 + Math.sin(t * 2 + i) * 0.3} />
        ))}
        {[
          [300, 250, 0.9],
          [1500, 230, 1.0],
          [1000, 320, 0.7],
        ].map(([x, y, s], i) => (
          <ScrollCloud key={i} x={x + Math.sin(t * 0.3 + i) * 20} y={y} s={s} fill="#f4ecd6" edge={GOLD} />
        ))}
        {/* Mount Mandara as a painted rock pillar with Vasuki's coils */}
        <g transform={`translate(0 ${(1 - rise) * 560})`}>
          <Rocks x={960} y={700} s={1.2} shift={turn} />
          {serpentShow > 0 &&
            [540, 440, 350].map((y, i) => {
              const hw = [230, 190, 140][i];
              const tilt = 24 + turn * 16 * (i % 2 ? -1 : 1);
              return <g key={y} opacity={ramp(serpentShow, i / 3, (i + 1) / 3)}>{band(`M${960 - hw} ${y - tilt / 2} Q960 ${y + 40} ${960 + hw} ${y + tilt / 2}`)}</g>;
            })}
        </g>
        {/* Patterned ocean */}
        <rect x={0} y={640} width={1920} height={440} fill="url(#mnWater)" />
        <rect x={0} y={640} width={1920} height={440} fill="url(#mnPoisonWater)" opacity={poison * (1 - ramp(t, B.clear[0], B.clear[1]))} />
        <ellipse cx={960} cy={760} rx={260} ry={40} fill="#ffd66b" opacity={(1 - poison) * (0.35 + Math.sin(t * 2) * 0.1)} />
        {/* The serpent's body to both teams, and its three-hooded head */}
        {serpentShow > 0.5 && (
          <g opacity={ramp(serpentShow, 0.5, 1)}>
            {band(`M40 ${640 + slack * 0.4} Q400 ${690 + slack - turn * 20} 730 560`)}
            {band(`M1190 540 Q1520 ${680 + slack + turn * 20} 1860 ${630 + slack * 0.4}`)}
            <g transform={`translate(1860 ${600 + slack * 0.4})`}>
              {[-26, 0, 26].map((dx, i) => (
                <g key={dx} transform={`translate(${dx} ${-Math.abs(dx) * 0.6}) rotate(${dx * 0.6 + Math.sin(t * 3 + i) * 4})`}>
                  <path d="M-18 20 C-30 -20 -12 -58 14 -58 C40 -58 56 -20 44 20Z" fill="#3f8a4a" stroke={LINE} strokeWidth={3} />
                  <path d="M-4 10 C-6 -16 4 -34 14 -34 C24 -34 32 -16 30 10Z" fill="#e7d38a" />
                  <circle cx={6} cy={-38} r={2.6} fill={VERMILION} />
                  <circle cx={22} cy={-38} r={2.6} fill={VERMILION} />
                </g>
              ))}
            </g>
          </g>
        )}
        {/* Devas (left) and asuras (right) on the shore */}
        <path d="M0 640 L700 640 L660 700 L0 700Z" fill="#8a6a3a" stroke={LINE} strokeWidth={3} />
        <path d="M1220 640 L1920 640 L1920 700 L1260 700Z" fill="#8a6a3a" stroke={LINE} strokeWidth={3} />
        {[130, 260, 390, 520].map((x, i) => {
          const pulling = side > 0;
          return (
            <g key={`d${i}`} transform={`translate(${x - back} 650) scale(1.3)`}>
              <Puller asura={false} lean={(pulling ? -12 : 5) * on} fear={fear} t={t} k={i} />
            </g>
          );
        })}
        {[1400, 1530, 1660, 1790].map((x, i) => {
          const pulling = side < 0;
          return (
            <g key={`a${i}`} transform={`translate(${x + back} 650) scale(-1.3 1.3)`}>
              <Puller asura lean={(pulling ? -12 : 5) * on} fear={fear} t={t} k={i} />
            </g>
          );
        })}
        {/* Halahala: dark scroll clouds with gold edges, rising and spreading */}
        {pr > 0 &&
          new Array(12).fill(true).map((_, i) => {
            const u = i / 11;
            if (u > pr) return null;
            const col: Pt = [960 + Math.sin(i * 2.1 + t) * 60 * u, 620 - u * 440];
            const spot: Pt = [140 + (i % 6) * 330 + (i > 5 ? 160 : 0), 190 + (i > 5 ? 170 : 0)];
            const x = mix(col[0], spot[0], ps);
            const y = mix(col[1], spot[1], ps);
            return <ScrollCloud key={i} x={x} y={y} s={0.7 + ps * 0.9} fill="#1f3a1a" edge="#9fd05a" spin={Math.sin(t + i) * 6} />;
          })}
      </g>
    </g>
  );
};

// ---------- Folio 2: Shiva drinks the poison ----------
const ShivaProfile: React.FC<{ readonly t: number }> = ({ t }) => {
  const up = ease(ramp(t, B.palmsUp[0], B.palmsUp[1]));
  const drink = ease(ramp(t, 21.9, 22.3)) * (1 - ease(ramp(t, 22.8, 23.2)));
  const bless = ease(ramp(t, 25.6, 26.2));
  const green = window4(t, 22.5, 22.9, 24.0, 24.6);
  const blue = ramp(t, B.blueThroat[0], B.blueThroat[1]);
  const pool = gathered(t) * (1 - ramp(t, 22.1, 22.7));
  const S = "#3d6fc4";
  // Right hand: holds the bowl out, raises it to the lips, then blesses
  const hand: Pt = [mix(mix(70, 120, up), 60, drink), mix(mix(-250, -330, up), -440, drink)];
  const rh: Pt = [mix(hand[0], 110, bless), mix(hand[1], -380, bless)];
  return (
    <g>
      <circle cx={0} cy={-470} r={110} fill="url(#mnNimbus)" stroke={LINE} strokeWidth={3} />
      {new Array(24).fill(true).map((_, i) => (
        <path key={i} transform={`translate(0 -470) rotate(${i * 15})`} d="M0 -112 L0 -128" stroke={GOLD} strokeWidth={4} />
      ))}
      {/* Trishul held in the far hand */}
      <path d="M-70 40 L-70 -600" stroke={LINE} strokeWidth={8} />
      <path d="M-70 40 L-70 -600" stroke="#8a5d34" strokeWidth={4} />
      <path d="M-100 -620 Q-100 -580 -70 -580 Q-40 -580 -40 -620 M-70 -580 L-70 -640" stroke={LINE} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-100 -620 Q-100 -580 -70 -580 Q-40 -580 -40 -620 M-70 -580 L-70 -640" stroke="#d8dce4" strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* Legs, tiger skin, torso */}
      <path d="M-26 0 L-18 -220 L10 -220 L30 0 L14 0 L0 -180 L-10 0Z" fill={S} stroke={LINE} strokeWidth={3} />
      <path d="M-44 -190 C-50 -230 -40 -260 -30 -270 L40 -270 C48 -250 50 -220 44 -190 Q0 -176 -44 -190Z" fill="#e08a34" stroke={LINE} strokeWidth={3} />
      {[-30, -8, 16, 34].map((x) => (
        <path key={x} d={`M${x} -262 q4 14 -2 30`} stroke={LINE} strokeWidth={4} strokeLinecap="round" />
      ))}
      <path d="M-40 -270 C-46 -320 -44 -360 -36 -390 L34 -390 C44 -360 46 -320 40 -270Z" fill={S} stroke={LINE} strokeWidth={3} />
      <path d="M-20 -388 Q10 -330 30 -276" stroke="#f4ecd8" strokeWidth={2.4} fill="none" />
      {/* Throat */}
      {green > 0 && <circle cx={10} cy={-408} r={22} fill="#9dff6a" opacity={green * (0.6 + Math.sin(t * 14) * 0.3)} />}
      {blue > 0 && <circle cx={10} cy={-408} r={16} fill="#16307a" opacity={blue} />}
      {/* Far arm to the trishul */}
      <path d="M-30 -380 L-66 -300" stroke={LINE} strokeWidth={22} strokeLinecap="round" />
      <path d="M-30 -380 L-66 -300" stroke={S} strokeWidth={16} strokeLinecap="round" />
      {/* Profile head facing right */}
      <path d="M-26 -400 C-40 -450 -20 -500 14 -498 C34 -496 42 -482 42 -470 L54 -456 L42 -450 L44 -440 L36 -434 C34 -420 22 -410 -26 -400Z" fill={S} stroke={LINE} strokeWidth={3} />
      <path d="M18 -470 Q30 -480 42 -468 Q30 -462 18 -470Z" fill="#fbf6ec" stroke={LINE} strokeWidth={1.6} />
      <circle cx={33} cy={-469} r={3} fill={LINE} />
      <path d="M14 -478 Q30 -488 44 -474" stroke={LINE} strokeWidth={2.4} fill="none" />
      {[-492, -486, -480].map((y) => (
        <path key={y} d={`M${-4} ${y} L${30} ${y + 4}`} stroke="#f4ecd8" strokeWidth={2.2} />
      ))}
      <circle cx={-6} cy={-452} r={9} fill="none" stroke={GOLD} strokeWidth={4} />
      {/* Jata, crescent, a little Ganga spout */}
      <path d="M-30 -490 C-40 -560 -10 -610 10 -612 C34 -606 44 -560 30 -494Z" fill="#1a1016" stroke={LINE} strokeWidth={3} />
      <path d="M-20 -520 Q10 -540 30 -520 M-24 -560 Q6 -580 26 -560" stroke="#6a4a3a" strokeWidth={3} fill="none" />
      <path d="M22 -590 A16 16 0 1 0 36 -566 A12 12 0 1 1 22 -590Z" fill="#fff6d8" stroke={LINE} strokeWidth={2} />
      {/* Near arm with the bowl */}
      <path d={`M24 -380 L${(24 + rh[0]) / 2 + 16} ${(-380 + rh[1]) / 2 + 20} L${rh[0]} ${rh[1]}`} stroke={LINE} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M24 -380 L${(24 + rh[0]) / 2 + 16} ${(-380 + rh[1]) / 2 + 20} L${rh[0]} ${rh[1]}`} stroke={S} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {bless < 0.5 && (
        <g transform={`translate(${hand[0]} ${hand[1]}) rotate(${-drink * 35})`}>
          <path d="M-30 -6 Q0 30 30 -6Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
          {pool > 0.02 && <ellipse cx={0} cy={-6} rx={28 * Math.min(1, pool * 1.3)} ry={6} fill="#3f8a3a" stroke={LINE} strokeWidth={1.6} />}
        </g>
      )}
      {bless >= 0.5 && <path d={`M${rh[0] - 8} ${rh[1]} l0 -24 m6 24 l0 -28 m6 28 l0 -26 m6 26 l0 -20`} stroke={S} strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};

const ParvatiProfile: React.FC<{ readonly t: number }> = ({ t }) => {
  const reach = ease(ramp(t, 22.9, 23.5)) * (1 - ease(ramp(t, 25.4, 26.0)));
  const hand: Pt = [mix(-40, -170, reach), mix(-300, -408, reach)];
  const SK = "#f0c28a";
  return (
    <g>
      {/* Skirt with pleats and gold border, transparent odhni over the head */}
      <path d="M-60 0 C-66 -100 -50 -200 -30 -260 L34 -260 C54 -200 66 -100 60 0Z" fill={VERMILION} stroke={LINE} strokeWidth={3} />
      {[-40, -20, 0, 20, 40].map((x) => (
        <path key={x} d={`M${x * 0.5} -250 L${x} 0`} stroke="#8e1a12" strokeWidth={2} />
      ))}
      <path d="M-60 0 L60 0" stroke={GOLD} strokeWidth={8} />
      <path d="M-30 -260 C-34 -300 -30 -330 -20 -340 L28 -340 C36 -320 38 -290 34 -260Z" fill="#2f6a3a" stroke={LINE} strokeWidth={3} />
      {/* Arm reaching to his throat */}
      <path d={`M-16 -330 L${(-16 + hand[0]) / 2 - 10} ${(-330 + hand[1]) / 2 + 20} L${hand[0]} ${hand[1]}`} stroke={LINE} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M-16 -330 L${(-16 + hand[0]) / 2 - 10} ${(-330 + hand[1]) / 2 + 20} L${hand[0]} ${hand[1]}`} stroke={SK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand[0]} cy={hand[1]} r={9} fill={SK} stroke={LINE} strokeWidth={2} />
      {/* Profile head facing left */}
      <path d="M24 -342 C36 -390 18 -432 -12 -430 C-30 -428 -38 -414 -38 -404 L-50 -392 L-38 -388 L-40 -378 L-32 -374 C-30 -360 -18 -350 24 -342Z" fill={SK} stroke={LINE} strokeWidth={3} />
      <path d="M-14 -404 Q-26 -414 -38 -402 Q-26 -396 -14 -404Z" fill="#fbf6ec" stroke={LINE} strokeWidth={1.4} />
      <circle cx={-28} cy={-403} r={2.6} fill={LINE} />
      <path d="M-10 -412 Q-26 -422 -40 -408" stroke={LINE} strokeWidth={2.2} fill="none" />
      <circle cx={-42} cy={-386} r={4} fill="none" stroke={GOLD} strokeWidth={2} />
      <circle cx={-16} cy={-420} r={3} fill={VERMILION} />
      <path d="M26 -350 C40 -380 36 -420 16 -436 C-6 -446 -30 -440 -34 -430 C-10 -436 14 -420 18 -392Z" fill="#1a0e0a" stroke={LINE} strokeWidth={2} />
      <path d="M-40 -432 C-10 -470 50 -440 60 -380 C70 -300 64 -200 60 -120" fill="none" stroke="#fdf6e8" strokeWidth={10} opacity={0.5} />
      <circle cx={10} cy={-378} r={7} fill={GOLD} stroke={LINE} strokeWidth={2} />
    </g>
  );
};

const Folio2: React.FC<{ readonly t: number }> = ({ t }) => {
  const dawn = ease(ramp(t, B.clear[0], B.clear[1]));
  const g = gathered(t);
  const shivaIn = ease(ramp(t, B.shivaAppear[0], B.shivaAppear[1]));
  const parvatiIn = ease(ramp(t, B.parvati[0], B.parvati[0] + 0.8));
  const drink = bump(t, 21.9, 22.9);
  const bowl: Pt = [900, 620];
  return (
    <g>
      <rect x={0} y={0} width={1920} height={660} fill="url(#mnSkyNight)" />
      <rect x={0} y={0} width={1920} height={660} fill="#1e3a1c" opacity={0.8 * (1 - dawn)} />
      <rect x={0} y={0} width={1920} height={660} fill="url(#mnSkyDawn)" opacity={dawn} />
      {/* Poison clouds swirl, then stream into the bowl, then give way to gold clouds */}
      {new Array(14).fill(true).map((_, i) => {
        const a = (i / 14) * Math.PI * 2 + t * 0.3;
        const home: Pt = [960 + Math.cos(a) * 680, 300 + Math.sin(a) * 170];
        const gi = ramp(t, B.gather[0] + i * 0.08, B.gather[0] + i * 0.08 + 0.9);
        const x = mix(home[0], bowl[0], ease(gi));
        const y = mix(home[1], bowl[1] - 60, ease(gi));
        if (gi >= 1) return null;
        return <ScrollCloud key={i} x={x} y={y} s={mix(1.5, 0.1, gi)} fill="#1f3a1a" edge="#9fd05a" spin={t * 20 + i * 30} />;
      })}
      {dawn > 0 &&
        [
          [300, 220, 1.0],
          [1600, 200, 1.1],
          [1250, 330, 0.8],
          [600, 340, 0.7],
        ].map(([x, y, s], i) => <ScrollCloud key={`d${i}`} x={x + t * 4} y={y} s={s * dawn} fill="#fbf1d6" edge={GOLD} />)}
      {/* Ground: rocks and calm water */}
      <rect x={0} y={660} width={1920} height={420} fill="url(#mnWater)" />
      <rect x={0} y={660} width={1920} height={420} fill="url(#mnPoisonWater)" opacity={1 - dawn} />
      <Rocks x={420} y={900} s={0.8} />
      <Rocks x={1560} y={920} s={0.7} />
      <path d="M560 1080 C600 900 1300 900 1360 1080Z" fill="#b99a5e" stroke={LINE} strokeWidth={3} />
      {/* The figures */}
      <g transform={`translate(${mix(880, 820, parvatiIn)} ${mix(1300, 960, shivaIn) - drink * 6}) scale(1.3)`}>
        <ShivaProfile t={t} />
      </g>
      {parvatiIn > 0 && (
        <g transform={`translate(${mix(2100, 1040, parvatiIn)} 960) scale(1.3)`}>
          <ParvatiProfile t={t} />
        </g>
      )}
      {g > 0 && g < 1 && <path d={`M960 330 Q880 480 ${bowl[0]} ${bowl[1] - 40}`} stroke="#9fd05a" strokeWidth={8} fill="none" strokeDasharray="6 12" strokeDashoffset={-t * 120} opacity={0.8} />}
    </g>
  );
};

// ---------- Frame, cartouche text, paper ----------
const Cartouche: React.FC<{ readonly t: number }> = ({ t }) => {
  const title = ramp(t, 25.0, 25.8) * (1 - ramp(t, 26.9, 27.3));
  const a = ramp(t, 27.3, 28.1);
  const b = ramp(t, 28.0, 28.8);
  return (
    <div style={{ position: "absolute", left: INNER.x, top: INNER.y, width: INNER.w, height: BAND, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: SERIF, color: "#7a1508" }}>
      {title > 0 && <div style={{ fontSize: 76, opacity: title, letterSpacing: 6, lineHeight: 1 }}>॥ नीलकंठ ॥</div>}
      {a > 0 && (
        <div style={{ fontSize: 40, lineHeight: 1.15, textAlign: "center" }}>
          <span style={{ opacity: a }}>अमृत सबको चाहिए… </span>
          <span style={{ opacity: b }}>पर विष पीने का साहस, किसी-किसी में होता है।</span>
        </div>
      )}
    </div>
  );
};

export const NeelkanthMiniature: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // Page turn between the two folios
  const turn = ease(ramp(t, 17.7, 18.5));
  return (
    <AbsoluteFill style={{ backgroundColor: "#3a1a0c" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        {/* Border: red floral vine band with fine rules */}
        <rect width={1920} height={1080} fill="url(#mnVine)" />
        <rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#f4e3b0" strokeWidth={4} />
        <rect x={56} y={56} width={1808} height={968} fill="none" stroke={LINE} strokeWidth={3} />
        <rect x={INNER.x - 6} y={INNER.y - 6} width={INNER.w + 12} height={INNER.h + 12} fill={GOLD} />
        {/* Yellow cartouche band */}
        <rect x={INNER.x} y={INNER.y} width={INNER.w} height={BAND} fill="#f2d27a" stroke={LINE} strokeWidth={3} />
        {/* Painting */}
        <g clipPath="url(#mnInner)">
          <g transform={`translate(${INNER.x} ${INNER.y + BAND - 100}) scale(${INNER.w / 1920})`}>
            {turn < 1 && (
              <g transform={`translate(${-turn * 1920} 0)`}>
                <Folio1 t={t} />
              </g>
            )}
            {turn > 0 && (
              <g transform={`translate(${(1 - turn) * 1920} 0)`}>
                <Folio2 t={t} />
              </g>
            )}
            {turn > 0 && turn < 1 && <rect x={(1 - turn) * 1920 - 30} y={0} width={30} height={1080} fill="#000" opacity={0.35} />}
          </g>
        </g>
        {/* Aged paper grain and stains over everything */}
        <rect width={1920} height={1080} filter="url(#mnPaper)" opacity={0.35} />
        <rect width={1920} height={1080} filter="url(#mnStain)" opacity={0.4} />
      </svg>
      <Cartouche t={t} />
      <LightLeak at={24.2} dur={2.0} seed={9} hueShift={20} opacity={0.35} />
      <FadeInOut t={t} color="#3a1a0c" />
      <NeelkanthSfx />
    </AbsoluteFill>
  );
};
