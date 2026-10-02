import React from "react";
import { random } from "remotion";
import { Cam, Layer, useView } from "./stage";
import { K, OUT, clamp01, colorMix, mix, ramp } from "./theme";

// World map (x): Owl's oak 150 · wheat field 450–1350 · barn 1900 · fence 2300–2750 · pond 3150 · apple tree 3850 · windmill 5000.
// Ground line ~ y 740; characters stand around y 900–1000.
export const SPOT = { owl: 150, field: 900, barn: 1900, fence: 2520, pond: 3150, apple: 3850, mill: 5000 };
export const OWL_PERCH = { x: 312, y: 452 };

// ---------------------------------------------------------------- sky
export interface Sky {
  readonly top: string;
  readonly mid: string;
  readonly bot: string;
  readonly sun: number; // sun height 0 (set) → 1 (high)
  readonly night: number; // 0..1, stars + moon + blue tint
  readonly warm: number; // 0..1 sunset orange tint on the world
}
export const SKY = {
  day: { top: "#5bb6f5", mid: "#a9dcff", bot: "#fff1d4", sun: 0.85, night: 0, warm: 0 },
  noon: { top: "#3fa8f5", mid: "#9ad8ff", bot: "#fff2b0", sun: 1, night: 0, warm: 0.08 },
  dawn: { top: "#86b3ee", mid: "#ffc2b0", bot: "#ffe6bf", sun: 0.25, night: 0, warm: 0.12 },
  sunset: { top: "#6a5ccc", mid: "#ff8c6b", bot: "#ffd08a", sun: 0.12, night: 0, warm: 0.3 },
  night: { top: "#101840", mid: "#26346f", bot: "#46578f", sun: -0.3, night: 1, warm: 0 },
} satisfies Record<string, Sky>;
export const skyMix = (a: Sky, b: Sky, u: number): Sky => ({
  top: colorMix(a.top, b.top, u),
  mid: colorMix(a.mid, b.mid, u),
  bot: colorMix(a.bot, b.bot, u),
  sun: mix(a.sun, b.sun, u),
  night: mix(a.night, b.night, u),
  warm: mix(a.warm, b.warm, u),
});
// Walk through sky keys [time, sky]
export const skyAt = (t: number, keys: [number, Sky][]): Sky => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) return skyMix(keys[i][1], keys[i + 1][1], ramp(t, keys[i][0], keys[i + 1][0]));
  return keys[keys.length - 1][1];
};

export const Backdrop: React.FC<{ readonly sky: Sky; readonly t: number; readonly cam: Cam; readonly sunX?: number; readonly hot?: number }> = ({ sky, t, cam, sunX = 1500, hot = 0 }) => {
  const v = useView();
  const sunY = mix(860, 170, clamp01(sky.sun));
  return (
    <>
      <defs>
        <linearGradient id="rhSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky.top} />
          <stop offset="0.6" stopColor={sky.mid} />
          <stop offset="1" stopColor={sky.bot} />
        </linearGradient>
        <radialGradient id="rhSunGlow">
          <stop offset="0" stopColor="#fff7c2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="url(#rhSky)" />
      {sky.night > 0.02 &&
        new Array(60).fill(true).map((_, i) => (
          <circle
            key={i}
            cx={random(`sx${i}`) * v.w}
            cy={random(`sy${i}`) * v.h * 0.55}
            r={1.5 + random(`sr${i}`) * 2.5}
            fill="#fffbe0"
            opacity={sky.night * (0.5 + 0.5 * Math.sin(t * 3 + i))}
          />
        ))}
      <Layer cam={cam} p={0.06}>
        {sky.sun > -0.2 && <SunFace x={sunX} y={sunY} t={t} hot={hot} />}
        {sky.night > 0.05 && (
          <g transform={`translate(1500 ${mix(900, 190, sky.night)})`} opacity={sky.night}>
            <circle r={80} fill="#fff9d6" opacity={0.25} />
            <circle r={56} fill="#fff6c4" stroke="#e8d68a" strokeWidth={5} />
            <circle cx={22} cy={-12} r={46} fill={sky.top} />
            <path d="M-26 6 Q-20 0 -14 6" stroke="#b9a35c" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        )}
      </Layer>
      <Layer cam={cam} p={0.18}>
        <Clouds t={t} tint={sky.warm} night={sky.night} />
      </Layer>
      <Layer cam={cam} p={0.4}>
        <FarHills night={sky.night} />
      </Layer>
    </>
  );
};

export const SunFace: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly hot?: number }> = ({ x, y, t, hot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${1 + hot * 0.25 + Math.sin(t * 6) * 0.02 * hot})`}>
    <circle r={240} fill="url(#rhSunGlow)" />
    <g transform={`rotate(${t * 6})`}>
      {new Array(12).fill(true).map((_, i) => (
        <path key={i} transform={`rotate(${i * 30})`} d="M-14 -108 L0 -152 L14 -108Z" fill={hot > 0.5 ? "#ffb02e" : "#ffd84d"} opacity={0.85} />
      ))}
    </g>
    <circle r={90} fill={hot > 0.5 ? "#ffc23d" : "#ffd84d"} stroke="#f5b82e" strokeWidth={6} />
    <path d="M-38 -8 Q-26 -20 -14 -8" stroke="#c27a12" strokeWidth={6} strokeLinecap="round" fill="none" />
    <path d="M14 -8 Q26 -20 38 -8" stroke="#c27a12" strokeWidth={6} strokeLinecap="round" fill="none" />
    <path d={hot > 0.5 ? "M-24 30 Q0 18 24 30" : "M-26 22 Q0 44 26 22"} stroke="#c27a12" strokeWidth={6} strokeLinecap="round" fill="none" />
    <circle cx={-48} cy={16} r={12} fill="#ffab5e" opacity={0.6} />
    <circle cx={48} cy={16} r={12} fill="#ffab5e" opacity={0.6} />
    {hot > 0.5 && <path d="M58 -40 q8 14 0 20 q-8 -6 0 -20Z" fill="#7fd3ff" stroke="#3a8fd8" strokeWidth={3} />}
  </g>
);

const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly fill: string }> = ({ x, y, s, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cx={-70} cy={6} r={40} />
    <circle cx={-20} cy={-18} r={56} />
    <circle cx={42} cy={-6} r={48} />
    <circle cx={88} cy={12} r={32} />
    <rect x={-100} y={0} width={210} height={36} rx={18} />
  </g>
);
const CLOUDS = [
  { x: 420, y: 150, s: 0.9, v: 7 },
  { x: 1180, y: 95, s: 1.1, v: 5 },
  { x: 1700, y: 240, s: 0.75, v: 9 },
  { x: -80, y: 300, s: 0.7, v: 8 },
  { x: 880, y: 290, s: 0.6, v: 10 },
  { x: 2300, y: 160, s: 0.95, v: 6 },
];
const Clouds: React.FC<{ readonly t: number; readonly tint: number; readonly night: number }> = ({ t, tint, night }) => {
  const fill = colorMix(colorMix("#ffffff", "#ffd6c4", tint * 2.5), "#56649c", night);
  return (
    <g>
      {CLOUDS.map((c, i) => (
        <Cloud key={i} x={((c.x + t * c.v + 600) % 3400) - 600} y={c.y} s={c.s} fill={fill} />
      ))}
    </g>
  );
};

const FarHills: React.FC<{ readonly night: number }> = ({ night }) => (
  <g>
    <path d="M-1600 720 C-1100 560 -700 600 -300 660 C100 560 500 590 900 650 C1300 560 1700 600 2100 640 C2500 560 2900 600 3400 650 L3400 2600 L-1600 2600Z" fill={colorMix("#a6dc7c", "#2f4a50", night * 0.8)} />
    <path d="M-1600 740 C-1200 660 -800 690 -400 720 C0 650 400 680 800 720 C1200 660 1600 690 2000 720 C2400 660 2800 690 3400 720 L3400 2600 L-1600 2600Z" fill={colorMix("#8fd16a", "#284440", night * 0.8)} />
  </g>
);

// ---------------------------------------------------------------- ground + set pieces (world layer, p = 1)
const FLOWER_COLS = ["#ff6f91", "#ffffff", "#ffd23f", "#b388ff", "#ff9f43"];
const FLOWERS = new Array(160).fill(true).map((_, i) => ({
  x: -1200 + random(`fx${i}`) * 7600,
  y: 760 + Math.pow(random(`fy${i}`), 0.8) * 420,
  c: FLOWER_COLS[i % FLOWER_COLS.length],
  ph: random(`fp${i}`) * 6,
}));
const TUFTS = new Array(140).fill(true).map((_, i) => ({ x: -1200 + random(`tx${i}`) * 7600, y: 750 + random(`ty${i}`) * 450 }));
const blocked = (x: number, y: number) => (x > 400 && x < 1400 && y > 780 && y < 1030) || (x > 2780 && x < 3520 && y > 800 && y < 1000);

export const Ground: React.FC<{ readonly t: number; readonly night: number }> = ({ t, night }) => (
  <g>
    <path d="M-1600 740 C-800 726 0 748 800 734 C1600 722 2400 746 3200 734 C4000 722 4800 744 6600 736 L6600 3400 L-1600 3400Z" fill={colorMix("#7fce55", "#2c5236", night * 0.75)} />
    <path d="M-1600 860 C0 840 2000 870 6600 850 L6600 3400 L-1600 3400Z" fill={colorMix("#74c64c", "#284c32", night * 0.75)} opacity={0.6} />
    {/* Dirt path from the barn to the windmill */}
    <path d="M1900 790 C2400 820 2700 1040 3300 1040 C3900 1040 4300 860 5000 800" stroke="#e8cf92" strokeWidth={70} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d="M1900 790 C2400 820 2700 1040 3300 1040 C3900 1040 4300 860 5000 800" stroke="#f3e1b0" strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.85} />
    {TUFTS.filter((g) => !blocked(g.x, g.y)).map((g, i) => {
      const s = 0.6 + ((g.y - 740) / 450) * 0.9;
      return <path key={i} transform={`translate(${g.x} ${g.y}) scale(${s})`} d="M-10 0 Q-12 -14 -16 -22 M0 0 Q0 -16 2 -28 M10 0 Q12 -14 18 -20" stroke="#3f9a33" strokeWidth={4} strokeLinecap="round" fill="none" />;
    })}
    {FLOWERS.filter((f) => !blocked(f.x, f.y)).map((f, i) => {
      const s = 0.8 + ((f.y - 760) / 420) * 1.0;
      return (
        <g key={i} transform={`translate(${f.x} ${f.y}) scale(${s}) rotate(${Math.sin(t * 1.6 + f.ph) * 10})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} transform={`rotate(${a}) translate(0 -9)`} rx={6.5} ry={9} fill={f.c} />
          ))}
          <circle r={5.5} fill="#ffe14d" />
        </g>
      );
    })}
  </g>
);

export const Barn: React.FC<{ readonly door?: number; readonly t: number }> = ({ door = 0 }) => (
  <g transform="translate(1900 770)">
    <rect x={-300} y={-40} width={600} height={46} rx={10} fill="#5a9e3c" opacity={0.5} />
    {/* Body + gambrel roof */}
    <path d="M-260 0 L-260 -300 L-200 -420 L0 -500 L200 -420 L260 -300 L260 0Z" fill={K.barn} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-286 -292 L-206 -436 L0 -522 L206 -436 L286 -292" stroke={OUT} strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-286 -292 L-206 -436 L0 -522 L206 -436 L286 -292" stroke="#7a4a2a" strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    {[-180, -100, 100, 180].map((x) => (
      <path key={x} d={`M${x} -10 L${x} -${x === -180 || x === 180 ? 300 : 420}`} stroke={K.barnDark} strokeWidth={5} opacity={0.6} />
    ))}
    {/* Hayloft */}
    <rect x={-60} y={-400} width={120} height={100} fill="#3a1c10" stroke={OUT} strokeWidth={6} />
    <path d="M-60 -400 L60 -300 M60 -400 L-60 -300" stroke="#fff4e6" strokeWidth={10} />
    <rect x={-60} y={-400} width={120} height={100} fill="none" stroke="#fff4e6" strokeWidth={10} />
    <path d="M-40 -312 Q-20 -332 0 -314 Q20 -334 40 -312" stroke={K.wheat} strokeWidth={8} fill="none" />
    {/* Doors */}
    <rect x={-110} y={-230} width={220} height={230} fill="#2b140b" stroke={OUT} strokeWidth={6} />
    <g transform={`translate(-110 0) scale(${1 - door * 0.85} 1)`}>
      <rect x={0} y={-230} width={110} height={230} fill={K.barnDark} stroke="#fff4e6" strokeWidth={9} />
      <path d="M0 -230 L110 0 M110 -230 L0 0" stroke="#fff4e6" strokeWidth={9} />
    </g>
    <g transform={`translate(110 0) scale(${-(1 - door * 0.85)} 1)`}>
      <rect x={0} y={-230} width={110} height={230} fill={K.barnDark} stroke="#fff4e6" strokeWidth={9} />
      <path d="M0 -230 L110 0 M110 -230 L0 0" stroke="#fff4e6" strokeWidth={9} />
    </g>
    {/* Hay bales */}
    {[
      [-340, 0, 1],
      [-300, -70, 0.9],
      [330, 0, 0.95],
    ].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x={-60} y={-70} width={120} height={70} rx={12} fill={K.wheat} stroke={OUT} strokeWidth={5} />
        <path d="M-40 -60 L-40 -10 M0 -64 L0 -6 M40 -60 L40 -10" stroke={K.wheatDark} strokeWidth={4} />
        <path d="M-60 -36 L60 -36" stroke="#b5651d" strokeWidth={6} />
      </g>
    ))}
    {/* Weathervane rooster */}
    <path d="M0 -522 L0 -590" stroke={OUT} strokeWidth={5} />
    <path d="M-14 -592 q14 -30 30 -6 l10 -4 l-6 12 q-14 10 -34 -2Z" fill="#3b2417" />
  </g>
);

export const Fence: React.FC = () => (
  <g>
    {new Array(8).fill(true).map((_, i) => {
      const x = 2300 + i * 64;
      const r = Math.sin(i * 2.3) * 6;
      return (
        <g key={i} transform={`rotate(${r} ${x} 800)`}>
          <path d={`M${x - 12} 800 L${x - 12} 676 L${x} 660 L${x + 12} 676 L${x + 12} 800Z`} fill={K.wood} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        </g>
      );
    })}
    <path d="M2280 712 Q2520 700 2770 722" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M2280 712 Q2520 700 2770 722" stroke={K.wood} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M2280 762 Q2520 772 2770 754" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M2280 762 Q2520 772 2770 754" stroke={K.wood} strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);

export const POND = { cx: 3150, cy: 905, rx: 340, ry: 82 };
export const Pond: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <defs>
      <clipPath id="pondClip">
        <ellipse cx={POND.cx} cy={POND.cy} rx={POND.rx - 8} ry={POND.ry - 6} />
      </clipPath>
    </defs>
    <ellipse cx={POND.cx} cy={POND.cy + 6} rx={POND.rx + 22} ry={POND.ry + 16} fill="#a07a4a" />
    <ellipse cx={POND.cx} cy={POND.cy} rx={POND.rx} ry={POND.ry} fill="#4aaee8" stroke={OUT} strokeWidth={6} />
    <ellipse cx={POND.cx - 40} cy={POND.cy - 18} rx={POND.rx * 0.7} ry={POND.ry * 0.45} fill="#7fd0ff" opacity={0.6} />
    {[0, 1, 2].map((i) => {
      const u = ((t * 0.4 + i / 3) % 1);
      return <ellipse key={i} cx={POND.cx + 120} cy={POND.cy + 10} rx={20 + u * 90} ry={6 + u * 22} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.6 * (1 - u)} />;
    })}
    {[
      [POND.cx - 220, POND.cy + 20],
      [POND.cx + 230, POND.cy - 10],
    ].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y + Math.sin(t * 1.4 + i) * 3})`}>
        <path d="M0 0 m-30 0 a30 12 0 1 0 60 0 a30 12 0 1 0 -60 0 M0 0 L28 -4" fill="#5cc462" stroke={OUT} strokeWidth={4} />
        {i === 0 && <circle cx={-6} cy={-6} r={9} fill="#ff8fb3" stroke={OUT} strokeWidth={3} />}
      </g>
    ))}
    {/* Reeds */}
    {[-330, -300, 320, 345].map((dx, i) => (
      <g key={dx} transform={`rotate(${Math.sin(t * 1.5 + i) * 4} ${POND.cx + dx} ${POND.cy})`}>
        <path d={`M${POND.cx + dx} ${POND.cy} L${POND.cx + dx + 4} ${POND.cy - 120 - i * 10}`} stroke="#3f8a33" strokeWidth={6} strokeLinecap="round" />
        <rect x={POND.cx + dx - 3} y={POND.cy - 150 - i * 10} width={14} height={40} rx={7} fill="#8b5a2b" stroke={OUT} strokeWidth={3} />
      </g>
    ))}
  </g>
);

const Leafy: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly apples?: boolean; readonly lean?: number }> = ({ x, y, s, t, apples, lean = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.1 + x) * 1.2 + lean})`}>
    <path d="M-26 0 C-20 -60 -22 -130 -14 -200 L14 -200 C22 -130 20 -60 26 0Z" fill="#8b5a2b" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={-90} cy={-250} r={95} fill="#3f9e4d" stroke={OUT} strokeWidth={6} />
    <circle cx={90} cy={-250} r={95} fill="#3f9e4d" stroke={OUT} strokeWidth={6} />
    <circle cx={0} cy={-330} r={115} fill="#48ad57" stroke={OUT} strokeWidth={6} />
    <circle cx={-90} cy={-250} r={88} fill="#3f9e4d" />
    <circle cx={90} cy={-250} r={88} fill="#3f9e4d" />
    <circle cx={-30} cy={-370} r={44} fill="#6cc970" opacity={0.7} />
    {apples &&
      [
        [-110, -220],
        [60, -300],
        [110, -210],
        [-30, -270],
        [-60, -350],
        [20, -200],
      ].map(([ax, ay]) => (
        <g key={ax}>
          <circle cx={ax} cy={ay} r={17} fill="#ff3b3b" stroke={OUT} strokeWidth={4} />
          <circle cx={ax - 5} cy={ay - 5} r={5} fill="#ffffff" opacity={0.7} />
        </g>
      ))}
  </g>
);
export const AppleTree: React.FC<{ readonly t: number; readonly lean?: number }> = ({ t, lean }) => <Leafy x={SPOT.apple} y={790} s={1.1} t={t} apples lean={lean} />;

// Grandpa Owl's oak with a long branch to the right (owl perches at OWL_PERCH)
export const OwlTree: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t * 0.9) * 0.6} 150 780)`}>
    <path d="M110 790 C120 640 115 560 130 430 L190 430 C200 560 196 640 210 790Z" fill="#7a4a24" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M185 470 C240 455 300 460 400 452 L404 470 C300 480 240 482 190 500Z" fill="#7a4a24" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={160} cy={600} rx={22} ry={30} fill="#3a1f0e" stroke={OUT} strokeWidth={5} />
    <circle cx={60} cy={330} r={120} fill="#2f8a43" stroke={OUT} strokeWidth={7} />
    <circle cx={250} cy={320} r={110} fill="#2f8a43" stroke={OUT} strokeWidth={7} />
    <circle cx={150} cy={220} r={140} fill="#3a9a4e" stroke={OUT} strokeWidth={7} />
    <circle cx={60} cy={330} r={112} fill="#2f8a43" />
    <circle cx={250} cy={320} r={102} fill="#2f8a43" />
    <circle cx={110} cy={170} r={50} fill="#5cbf6a" opacity={0.6} />
  </g>
);

export const Windmill: React.FC<{ readonly t: number; readonly spin: number }> = ({ spin }) => (
  <g transform={`translate(${SPOT.mill} 790)`}>
    <ellipse cx={0} cy={0} rx={260} ry={40} fill="#6fbf4a" />
    <path d="M-130 0 L-90 -420 L90 -420 L130 0Z" fill="#f2e3c6" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {[-330, -230, -130].map((y) => (
      <path key={y} d={`M${-130 + ((y + 0) / -420) * -40 + 6} ${y + 6} L${130 - ((y + 0) / -420) * 40 - 6} ${y + 6}`} stroke="#d8c39a" strokeWidth={5} />
    ))}
    <path d="M-50 0 L-50 -120 Q0 -170 50 -120 L50 0Z" fill="#8b5a2b" stroke={OUT} strokeWidth={6} />
    <circle cx={0} cy={-280} r={30} fill="#7fd3ff" stroke={OUT} strokeWidth={6} />
    <path d="M-120 -410 Q0 -560 120 -410Z" fill="#c0392b" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <g transform={`translate(0 -440) rotate(${spin})`}>
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-8 0 L-8 -300 L8 -300 L8 0Z" fill="#8b5a2b" stroke={OUT} strokeWidth={4} />
          <path d="M10 -60 L80 -60 L80 -290 L10 -290Z" fill="#fff8ec" stroke={OUT} strokeWidth={5} />
          <path d="M10 -120 L80 -120 M10 -180 L80 -180 M10 -240 L80 -240 M45 -60 L45 -290" stroke="#c9b48a" strokeWidth={3} />
        </g>
      ))}
      <circle r={22} fill="#c0392b" stroke={OUT} strokeWidth={5} />
    </g>
  </g>
);

// ---------------------------------------------------------------- the wheat field (450–1350)
const ROWS = 5;
const COLS = 12;
export const FIELD = { x0: 470, x1: 1330, yTop: 800, yBot: 1010 };
export const PLANTS = new Array(ROWS * COLS).fill(true).map((_, i) => {
  const r = Math.floor(i / COLS);
  const c = i % COLS;
  const y = FIELD.yTop + 22 + r * ((FIELD.yBot - FIELD.yTop - 40) / (ROWS - 1));
  const inset = (ROWS - 1 - r) * 18;
  const x = FIELD.x0 + 40 + inset + c * ((FIELD.x1 - FIELD.x0 - 80 - inset * 2) / (COLS - 1)) + (random(`wj${i}`) - 0.5) * 14;
  return { x, y, r, c, s: 0.8 + r * 0.09, j: random(`wk${i}`) };
});
// The five first seeds go in the front row, middle
export const FIRST = [3, 4, 5, 6, 7].map((c) => (ROWS - 1) * COLS + c);

export interface FieldState {
  readonly holes: number; // first holes dug 0..5
  readonly seeds: number; // first seeds planted 0..5
  readonly grow: number; // 0 nothing · 0.12 sprouts · 0.5 tall green · 1 full
  readonly gold: number; // green → golden
  readonly spread: number; // 0 = only the first five · 1 = the whole field
  readonly cut: number; // harvested from the left 0..1
  readonly wind: number;
  readonly faces?: number; // smiley sprouts 0..1
}

const Stalk: React.FC<{ readonly g: number; readonly gold: number; readonly s: number; readonly sway: number; readonly face: number }> = ({ g, gold, s, sway, face }) => {
  if (g <= 0.01) return null;
  const h = 30 + g * 230;
  const stem = colorMix("#4caf50", "#d9a72a", gold);
  const leaf = colorMix("#5cc462", "#e8b93a", gold);
  const top: [number, number] = [sway * h * 0.25, -h];
  if (g < 0.2) {
    // a sprout: two little leaves
    const k = g / 0.2;
    return (
      <g transform={`scale(${s * (0.5 + k * 0.5)})`}>
        <path d={`M0 0 L${sway * 4} -28`} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
        <path d={`M0 0 L${sway * 4} -28`} stroke="#4caf50" strokeWidth={4.5} strokeLinecap="round" />
        <path d="M2 -24 C14 -40 30 -38 32 -30 C22 -22 10 -22 2 -24Z" fill="#6ad06e" stroke={OUT} strokeWidth={3.5} />
        <path d="M-2 -24 C-14 -40 -30 -38 -32 -30 C-22 -22 -10 -22 -2 -24Z" fill="#6ad06e" stroke={OUT} strokeWidth={3.5} />
        {face > 0.05 && (
          <g opacity={face}>
            <circle cx={-16} cy={-31} r={2.4} fill={OUT} />
            <circle cx={16} cy={-31} r={2.4} fill={OUT} />
            <path d="M-4 -20 Q0 -16 4 -20" stroke={OUT} strokeWidth={2} fill="none" />
          </g>
        )}
      </g>
    );
  }
  const ear = clamp01((g - 0.55) / 0.45);
  return (
    <g transform={`scale(${s})`}>
      <path d={`M0 0 Q${top[0] * 0.3} ${-h * 0.5} ${top[0]} ${top[1]}`} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M0 0 Q${top[0] * 0.3} ${-h * 0.5} ${top[0]} ${top[1]}`} stroke={stem} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M${top[0] * 0.15} ${-h * 0.3} C20 ${-h * 0.42} 34 ${-h * 0.5} 40 ${-h * 0.62} C26 ${-h * 0.54} 14 ${-h * 0.46} ${top[0] * 0.15} ${-h * 0.36}Z`} fill={leaf} stroke={OUT} strokeWidth={3} />
      <path d={`M${top[0] * 0.25} ${-h * 0.5} C-18 ${-h * 0.6} -30 ${-h * 0.68} -36 ${-h * 0.8} C-22 ${-h * 0.74} -10 ${-h * 0.64} ${top[0] * 0.25} ${-h * 0.56}Z`} fill={leaf} stroke={OUT} strokeWidth={3} />
      {ear > 0 && (
        <g transform={`translate(${top[0]} ${top[1]}) rotate(${sway * 14}) scale(${0.4 + ear * 0.6})`}>
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k}>
              <ellipse cx={-7} cy={-k * 12} rx={7} ry={10} transform={`rotate(-24 -7 ${-k * 12})`} fill={colorMix("#8ccf5a", K.wheat, gold)} stroke={OUT} strokeWidth={3} />
              <ellipse cx={7} cy={-k * 12 - 6} rx={7} ry={10} transform={`rotate(24 7 ${-k * 12 - 6})`} fill={colorMix("#8ccf5a", K.wheat, gold)} stroke={OUT} strokeWidth={3} />
            </g>
          ))}
          <path d="M0 -60 L0 -84 M-6 -52 L-14 -78 M6 -58 L14 -82" stroke={colorMix("#8ccf5a", K.wheatDark, gold)} strokeWidth={2.5} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

export const Field: React.FC<{ readonly t: number; readonly f: FieldState; readonly row?: "back" | "front" | "all" }> = ({ t, f, row = "all" }) => {
  const showRow = (r: number) => row === "all" || (row === "back" ? r < ROWS - 1 : r === ROWS - 1);
  return (
    <g>
      {row !== "front" && (
        <g>
          <path d={`M${FIELD.x0 + 70} ${FIELD.yTop} L${FIELD.x1 - 70} ${FIELD.yTop} L${FIELD.x1} ${FIELD.yBot} L${FIELD.x0} ${FIELD.yBot}Z`} fill={K.soil} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          {new Array(ROWS).fill(true).map((_, r) => {
            const y = FIELD.yTop + 22 + r * ((FIELD.yBot - FIELD.yTop - 40) / (ROWS - 1));
            const inset = (ROWS - 1 - r) * 18;
            return <path key={r} d={`M${FIELD.x0 + 30 + inset} ${y + 6} L${FIELD.x1 - 30 - inset} ${y + 6}`} stroke={K.soilDark} strokeWidth={10} strokeLinecap="round" opacity={0.7} />;
          })}
        </g>
      )}
      {PLANTS.map((pl, i) => {
        if (!showRow(pl.r)) return null;
        const first = FIRST.indexOf(i);
        const holeShown = first >= 0 && f.holes > first;
        const seedShown = first >= 0 && f.seeds > first;
        // the field fills in from the first five outward
        const order = first >= 0 ? 0 : 0.15 + pl.j * 0.85;
        const vis = first >= 0 ? 1 : clamp01((f.spread - order) / 0.15);
        const g = f.grow * vis;
        const cutHere = (pl.x - FIELD.x0) / (FIELD.x1 - FIELD.x0) < f.cut;
        const sway = Math.sin(t * 2.2 - pl.x * 0.012) * (0.25 + f.wind) + f.wind * 0.6;
        return (
          <g key={i} transform={`translate(${pl.x} ${pl.y})`}>
            {holeShown && g < 0.05 && <ellipse cx={0} cy={2} rx={16} ry={7} fill={K.soilDark} stroke={OUT} strokeWidth={3} />}
            {seedShown && g < 0.05 && <ellipse cx={0} cy={-1} rx={6} ry={8} fill={K.wheat} stroke={OUT} strokeWidth={2.5} />}
            {cutHere ? (
              g > 0.3 && <path d="M-8 0 L-6 -14 M0 0 L0 -16 M8 0 L6 -14" stroke={colorMix("#4caf50", "#c9962a", f.gold)} strokeWidth={4} strokeLinecap="round" />
            ) : (
              <Stalk g={g} gold={f.gold} s={pl.s} sway={sway} face={f.faces ?? 0} />
            )}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- the kitchen (screen-sized set)
export const TABLE_Y = 760;
export const Kitchen: React.FC<{ readonly t: number; readonly oven?: number; readonly fire?: number; readonly sky?: string }> = ({ t, oven = 0, fire = 1, sky = "#a9dcff" }) => (
  <g>
    <rect x={-600} y={-1600} width={3120} height={2500} fill="#ffe7b0" />
    {new Array(36).fill(true).map((_, i) => (
      <rect key={i} x={-600 + i * 90} y={-1600} width={42} height={2400} fill="#ffdc96" />
    ))}
    <rect x={-600} y={620} width={3120} height={40} fill="#e3a65e" stroke={OUT} strokeWidth={5} />
    <rect x={-600} y={660} width={3120} height={2400} fill="#c98a4b" />
    {new Array(14).fill(true).map((_, i) => (
      <path key={i} d={`M${-200 + i * 180} 660 L${-300 + i * 220} 1300`} stroke="#a86d36" strokeWidth={5} />
    ))}
    {/* Window */}
    <g transform="translate(420 140)">
      <rect x={-170} y={0} width={340} height={300} rx={20} fill={sky} stroke={OUT} strokeWidth={8} />
      <circle cx={80} cy={80} r={40} fill="#ffd84d" />
      <path d="M-170 220 Q-60 170 40 210 Q120 180 170 200 L170 300 L-170 300Z" fill="#8fd16a" />
      <path d="M0 0 L0 300 M-170 150 L170 150" stroke={OUT} strokeWidth={8} />
      <path d="M-196 -10 Q-170 140 -120 310 L-196 310Z" fill="#ff7a7a" stroke={OUT} strokeWidth={5} />
      <path d="M196 -10 Q170 140 120 310 L196 310Z" fill="#ff7a7a" stroke={OUT} strokeWidth={5} />
      <rect x={-200} y={-24} width={400} height={26} rx={10} fill={K.woodDark} stroke={OUT} strokeWidth={5} />
      <rect x={-190} y={300} width={380} height={24} rx={8} fill={K.wood} stroke={OUT} strokeWidth={5} />
    </g>
    {/* Shelf with jars */}
    <g transform="translate(980 260)">
      <rect x={-200} y={0} width={400} height={20} rx={6} fill={K.wood} stroke={OUT} strokeWidth={5} />
      {[
        [-150, "#ff9f43"],
        [-70, "#ffd23f"],
        [10, "#b388ff"],
        [90, "#ff6f91"],
        [160, "#7fd3ff"],
      ].map(([x, c]) => (
        <g key={x as number} transform={`translate(${x} 0)`}>
          <rect x={-26} y={-70} width={52} height={70} rx={10} fill={c as string} stroke={OUT} strokeWidth={5} />
          <rect x={-30} y={-84} width={60} height={18} rx={5} fill="#fff4e6" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
    </g>
    {/* Brick oven */}
    <g transform="translate(1620 620)">
      <path d="M-230 0 L-230 -300 Q0 -470 230 -300 L230 0Z" fill="#c8553d" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {new Array(5).fill(true).map((_, r) => (
        <path key={r} d={`M-230 ${-60 * r - 30} L230 ${-60 * r - 30}`} stroke="#a33f2b" strokeWidth={5} opacity={0.6} />
      ))}
      <path d="M-120 0 L-120 -150 Q0 -250 120 -150 L120 0Z" fill="#2b140b" stroke={OUT} strokeWidth={7} />
      <ellipse cx={0} cy={-40} rx={90} ry={50} fill="#ff9a2e" opacity={fire * (0.6 + Math.sin(t * 9) * 0.15)} />
      <path d={`M-60 -10 Q-40 ${-90 - Math.sin(t * 11) * 14} -20 -10 Q0 ${-110 - Math.sin(t * 13) * 14} 20 -10 Q40 ${-80 - Math.sin(t * 9) * 12} 60 -10Z`} fill="#ffd23f" opacity={fire} />
      {/* Oven door: swings down as `oven` goes 0 → 1 */}
      <g transform={`translate(0 0) scale(1 ${1 - oven * 1.7})`}>
        <path d="M-124 0 L-124 -152 Q0 -256 124 -152 L124 0Z" fill="#5a5a6a" stroke={OUT} strokeWidth={7} />
        <circle cx={0} cy={-70} r={12} fill={K.wheat} stroke={OUT} strokeWidth={4} />
      </g>
      <rect x={-60} y={-420} width={120} height={90} fill="#c8553d" stroke={OUT} strokeWidth={7} />
    </g>
  </g>
);

export const Table: React.FC = () => (
  <g>
    <rect x={300} y={TABLE_Y} width={1320} height={44} rx={12} fill="#b97a45" stroke={OUT} strokeWidth={7} />
    <rect x={320} y={TABLE_Y + 40} width={1280} height={1600} fill="#a86a38" stroke={OUT} strokeWidth={7} />
    <path d={`M320 ${TABLE_Y + 120} L1600 ${TABLE_Y + 120}`} stroke="#8b5a2b" strokeWidth={6} />
    {/* Checked cloth */}
    <path d={`M560 ${TABLE_Y - 4} L1360 ${TABLE_Y - 4} L1400 ${TABLE_Y + 120} L520 ${TABLE_Y + 120}Z`} fill="#ff6b6b" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {new Array(9).fill(true).map((_, i) => (
      <path key={i} d={`M${580 + i * 92} ${TABLE_Y - 4} L${560 + i * 96} ${TABLE_Y + 120}`} stroke="#ffffff" strokeWidth={14} opacity={0.6} />
    ))}
    <path d={`M540 ${TABLE_Y + 50} L1380 ${TABLE_Y + 50}`} stroke="#ffffff" strokeWidth={14} opacity={0.6} />
  </g>
);

// Night / sunset tint over the whole world
export const Tint: React.FC<{ readonly sky: Sky }> = ({ sky }) => (
  <>
    {sky.warm > 0.01 && <rect x={-4000} y={-4000} width={12000} height={9000} fill="#ff8a3d" opacity={sky.warm * 0.35} style={{ mixBlendMode: "multiply" }} />}
    {sky.night > 0.01 && <rect x={-4000} y={-4000} width={12000} height={9000} fill="#1c2a66" opacity={sky.night * 0.5} style={{ mixBlendMode: "multiply" }} />}
  </>
);

