// Story 04 sets ("own setup"): 12 calm, uncluttered places drawn for this story only.
// Rules: only the props the scene needs; thin black outlines (~2 px); eye-pleasing palette (lib/palette.ts).
// Each set draws its world in SVG units and renders `children` (characters, props) on top.
// World size: 1920×1080 unless a *_W constant says wider (for camera pans: SafeShot with worldW).
// Characters stand with their feet on FLOOR (y = 900) unless a set exports its own spot.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Cam } from "../../ExtremeWealth/lib/draw";
import { CamKey, camAt } from "../../WhenYouDie/lib/camera";
import { PAL } from "./palette";

export const FLOOR = 900;
type Kids = { readonly children?: React.ReactNode };
const O = { stroke: PAL.ink, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const rnd = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// ---------- shared little drawings ----------
const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -90 20 Q -100 -20 -55 -22 Q -40 -60 0 -50 Q 40 -70 60 -30 Q 105 -30 95 20 Z" fill={PAL.paper} {...O} />
);

const Sun: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 60 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.5} fill={PAL.mustard} opacity={0.25} stroke="none" />
    <circle cx={x} cy={y} r={r} fill={PAL.mustard} {...O} />
  </g>
);

const Tree: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = PAL.sage }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -12 0 L -9 -150 L 9 -150 L 12 0 Z" fill={PAL.wood} />
    <ellipse cx={0} cy={-215} rx={105} ry={95} fill={c} />
  </g>
);

const Plant: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pot?: string }> = ({ x, y, s = 1, pot = PAL.orange }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {[-40, -12, 16, 42].map((a, i) => (
      <path key={i} d={`M 0 -60 Q ${a} ${-110 - (i % 2) * 25} ${a * 1.4} ${-150 - (i % 2) * 20} Q ${a * 0.5} -105 0 -60`} fill={i % 2 ? PAL.teal : PAL.sage} />
    ))}
    <path d="M -34 -62 L 34 -62 L 26 0 L -26 0 Z" fill={pot} />
  </g>
);

const Label: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly size?: number; readonly color?: string; readonly font?: string }> = ({ x, y, text, size = 34, color = PAL.ink, font = TITLE_FONT }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={font} fontSize={size} fill={color} stroke="none">
    {text}
  </text>
);

const Floor: React.FC<{ readonly y?: number; readonly c: string; readonly w?: number }> = ({ y = 780, c, w = 1920 }) => (
  <>
    <rect x={0} y={y} width={w} height={1080 - y} fill={c} />
    <path d={`M 0 ${y} L ${w} ${y}`} {...O} />
  </>
);

// =====================================================================
// 1. Maya's living room — warm wall, one window, sofa, lamp, plant.
// =====================================================================
export const SOFA_SPOT = { x: 1000, y: 905 };
export const LivingRoom: React.FC<Kids & { readonly lamp?: number }> = ({ children, lamp = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#f6dcc3" />
    <defs>
      <linearGradient id="lr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fb8de" />
        <stop offset="1" stopColor="#f6c28b" />
      </linearGradient>
    </defs>
    <g {...O}>
      <rect x={180} y={170} width={420} height={420} rx={8} fill="url(#lr-sky)" />
      <path d="M 220 590 L 220 470 L 300 470 L 300 430 L 380 430 L 380 500 L 460 500 L 460 450 L 560 450 L 560 590 Z" fill="#7d8fb3" />
      <path d="M 390 170 L 390 590 M 180 380 L 600 380" stroke={PAL.paper} strokeWidth={8} />
      <rect x={180} y={170} width={420} height={420} rx={8} fill="none" />
    </g>
    <Floor c="#d9b48f" />
    <ellipse cx={1000} cy={960} rx={520} ry={70} fill={PAL.sky} {...O} />
    <g {...O}>
      <path d="M 320 900 L 320 470" strokeWidth={5} />
      <ellipse cx={320} cy={905} rx={50} ry={12} fill={PAL.navy} />
      <path d="M 260 470 L 380 470 L 352 390 L 288 390 Z" fill={PAL.mustard} />
    </g>
    <path d="M 270 470 L 370 470 L 470 880 L 170 880 Z" fill="#fff4c8" opacity={0.3 * lamp} stroke="none" />
    <g {...O}>
      <rect x={640} y={610} width={720} height={200} rx={40} fill={PAL.teal} />
      <rect x={600} y={770} width={800} height={110} rx={30} fill={PAL.teal} />
      <rect x={570} y={700} width={100} height={185} rx={34} fill="#23877b" />
      <rect x={1330} y={700} width={100} height={185} rx={34} fill="#23877b" />
      <rect x={720} y={660} width={130} height={100} rx={24} fill={PAL.mustard} transform="rotate(-8 785 710)" />
      <path d="M 640 880 L 640 905 M 1360 880 L 1360 905" strokeWidth={6} />
    </g>
    <Plant x={1560} y={905} s={1.3} pot={PAL.coral} />
    {children}
  </g>
);

// =====================================================================
// 2. Scan lab — scanner + desk with a brain monitor. `glow` 0..1 lights the pain region.
// =====================================================================
export const BED_SPOT = { x: 760, y: 700 };
export const ScanLab: React.FC<Kids & { readonly glow?: number }> = ({ children, glow = 0 }) => {
  const f = useCurrentFrame();
  const pulse = 0.75 + 0.25 * Math.sin(f * 0.3);
  return (
    <g>
      <rect width={1920} height={1080} fill="#dcefe9" />
      <rect x={0} y={560} width={1920} height={220} fill="#c9e5dd" />
      <Floor c="#e8f1f7" />
      <g {...O}>
        <rect x={180} y={360} width={520} height={460} rx={90} fill={PAL.paper} />
        <circle cx={440} cy={590} r={160} fill={PAL.blue} />
        <circle cx={440} cy={590} r={160} fill="none" stroke={PAL.orange} strokeWidth={10} opacity={glow * pulse} />
        <circle cx={440} cy={590} r={118} fill={PAL.navy} />
        <rect x={420} y={640} width={560} height={46} rx={20} fill="#eef3f8" />
        <path d="M 520 686 L 520 820 M 900 686 L 900 820" strokeWidth={6} />
      </g>
      <g {...O}>
        <rect x={1180} y={640} width={560} height={34} rx={8} fill={PAL.wood} />
        <path d="M 1220 674 L 1220 900 M 1700 674 L 1700 900" strokeWidth={6} />
        <rect x={1240} y={300} width={440} height={300} rx={20} fill="#2f3347" />
        <rect x={1262} y={322} width={396} height={256} rx={10} fill="#1c2033" />
        <path d="M 1460 600 L 1460 640" strokeWidth={6} />
        <ellipse cx={1460} cy={450} rx={130} ry={95} fill="#f2b8c6" />
        <path d="M 1380 420 Q 1430 385 1490 420 M 1360 470 Q 1420 452 1480 480" fill="none" />
        <circle cx={1470} cy={415} r={56} fill={PAL.orange} opacity={glow * pulse * 0.35} stroke="none" />
        <ellipse cx={1470} cy={415} rx={32} ry={22} fill={PAL.bad} opacity={glow * pulse} stroke="none" />
      </g>
      {children}
    </g>
  );
};

// =====================================================================
// 3. Cyberball — inside the game screen. Players on PLAYER_SPOTS; ball drawn by the scene.
// =====================================================================
export const PLAYER_SPOTS = [
  { x: 560, y: 560 },
  { x: 1360, y: 560 },
  { x: 960, y: 900 },
] as const;
export const Cyberball: React.FC<Kids & { readonly score?: string }> = ({ children, score = "CYBERBALL" }) => (
  <g>
    <rect width={1920} height={1080} fill={PAL.navy} />
    <g {...O}>
      <rect x={110} y={40} width={1700} height={1000} rx={56} fill={PAL.coral} />
      <rect x={170} y={150} width={1580} height={840} rx={28} fill={PAL.sky} />
    </g>
    <rect x={170} y={430} width={1580} height={560} fill={PAL.sage} />
    <path d="M 170 430 L 1750 430" {...O} />
    <Cloud x={420} y={270} s={0.8} />
    {PLAYER_SPOTS.map((p, i) => (
      <ellipse key={i} cx={p.x} cy={p.y} rx={100} ry={22} fill={PAL.mustard} {...O} />
    ))}
    <rect x={170} y={150} width={1580} height={840} rx={28} fill="none" {...O} strokeWidth={3} />
    <rect x={660} y={68} width={600} height={66} rx={18} fill={PAL.mustard} {...O} />
    <Label x={960} y={118} text={score} size={44} color={PAL.navy} />
    {children}
  </g>
);

// =====================================================================
// 4. Sunny park — the frisbee story. Bench at BENCH_SPOT.
// =====================================================================
export const BENCH_SPOT = { x: 520, y: 905 };
export const Park: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill={PAL.skyLight} />
    <Sun x={1680} y={170} />
    <Cloud x={420} y={170} />
    <path d="M 0 650 Q 500 540 1000 640 Q 1450 560 1920 620 L 1920 1080 L 0 1080 Z" fill={PAL.sageLight} {...O} />
    <path d="M 0 780 Q 600 720 1100 780 Q 1500 745 1920 770 L 1920 1080 L 0 1080 Z" fill={PAL.sage} {...O} />
    <Tree x={170} y={780} s={1.15} />
    <Tree x={1790} y={770} s={0.95} c={PAL.teal} />
    <path d="M 780 1080 Q 920 900 1180 780 L 1290 780 Q 1080 910 1060 1080 Z" fill={PAL.sand} {...O} />
    <g {...O}>
      <rect x={360} y={762} width={320} height={22} rx={6} fill={PAL.wood} />
      <rect x={360} y={798} width={320} height={22} rx={6} fill={PAL.wood} />
      <rect x={350} y={832} width={340} height={20} rx={6} fill="#bb8560" />
      <path d="M 380 852 L 380 908 M 660 852 L 660 908" strokeWidth={6} />
    </g>
    {children}
  </g>
);

// =====================================================================
// 5. Pill study — calendar (`days` 0..21), "hurt feelings" meter (`meter` 0..1), two bottles.
// Meter runs BLUE (low) → ORANGE (high): readable for colour-blind viewers.
// =====================================================================
export const PillStudy: React.FC<Kids & { readonly days?: number; readonly meter?: number }> = ({ children, days = 0, meter = 0.8 }) => (
  <g>
    <rect width={1920} height={1080} fill={PAL.lavender} />
    <g {...O}>
      <rect x={160} y={140} width={700} height={520} rx={14} fill={PAL.paper} />
      <rect x={160} y={140} width={700} height={88} rx={14} fill={PAL.plum} />
    </g>
    <Label x={510} y={202} text="3 WEEKS" size={46} color={PAL.paper} />
    {Array.from({ length: 21 }, (_, i) => {
      const cx = 215 + (i % 7) * 92;
      const cy = 290 + Math.floor(i / 7) * 120;
      return (
        <g key={i}>
          <rect x={cx - 38} y={cy - 40} width={76} height={90} rx={8} fill={i < days ? "#dbe9f3" : PAL.paper} {...O} strokeWidth={1.6} />
          <text x={cx} y={cy - 10} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={PAL.ink} stroke="none">
            {i + 1}
          </text>
          {i < days && <path d={`M ${cx - 16} ${cy + 18} L ${cx - 4} ${cy + 30} L ${cx + 20} ${cy + 2}`} stroke={PAL.good} strokeWidth={5} fill="none" strokeLinecap="round" />}
        </g>
      );
    })}
    <g {...O}>
      <rect x={1150} y={140} width={600} height={400} rx={28} fill={PAL.paper} />
      <path d="M 1250 450 A 200 200 0 0 1 1450 250" fill="none" strokeWidth={30} stroke={PAL.good} />
      <path d="M 1450 250 A 200 200 0 0 1 1650 450" fill="none" strokeWidth={30} stroke={PAL.orange} />
      <path d={`M 1450 450 L ${1450 - Math.cos(meter * Math.PI) * 170} ${450 - Math.sin(meter * Math.PI) * 170}`} strokeWidth={7} />
      <circle cx={1450} cy={450} r={14} fill={PAL.ink} />
    </g>
    <Label x={1450} y={518} text="HURT FEELINGS" size={44} color={PAL.navy} />
    <Floor c="#bfa9d6" y={760} />
    <g {...O}>
      <rect x={1050} y={700} width={760} height={30} rx={8} fill={PAL.wood} />
      <path d="M 1090 730 L 1090 900 M 1770 730 L 1770 900" strokeWidth={6} />
      <rect x={1160} y={575} width={120} height={125} rx={14} fill={PAL.blue} />
      <rect x={1150} y={550} width={140} height={30} rx={8} fill={PAL.paper} />
      <rect x={1560} y={575} width={120} height={125} rx={14} fill={PAL.orange} />
      <rect x={1550} y={550} width={140} height={30} rx={8} fill={PAL.paper} />
    </g>
    <rect x={1168} y={612} width={104} height={50} rx={8} fill={PAL.paper} {...O} strokeWidth={1.6} />
    <rect x={1568} y={612} width={104} height={50} rx={8} fill={PAL.paper} {...O} strokeWidth={1.6} />
    <Label x={1220} y={648} text="PAIN" size={30} color={PAL.navy} />
    <Label x={1620} y={648} text="SUGAR" size={30} color={PAL.navy} />
    {children}
  </g>
);

// =====================================================================
// 6. Savanna camp — SAVANNA_W wide. `night` 0..1, `eyes` 0..1 (predator eyes in the bushes, right side).
// =====================================================================
export const SAVANNA_W = 3200;
export const FIRE_SPOT = { x: 1000, y: 900 };
export const Savanna: React.FC<Kids & { readonly night?: number; readonly eyes?: number; readonly mammoth?: boolean }> = ({ children, night = 0, eyes = 0, mammoth = true }) => {
  const f = useCurrentFrame();
  const flick = 1 + 0.07 * Math.sin(f * 0.6) + 0.04 * Math.sin(f * 1.3);
  const n = night > 0.5;
  return (
    <g>
      <defs>
        <linearGradient id="sv-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6bd86" />
          <stop offset="1" stopColor="#fbe3b8" />
        </linearGradient>
        <linearGradient id="sv-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2e3a6b" />
          <stop offset="1" stopColor="#5b5d97" />
        </linearGradient>
        <radialGradient id="sv-fire">
          <stop offset="0" stopColor={PAL.mustard} stopOpacity="0.65" />
          <stop offset="1" stopColor={PAL.orange} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={SAVANNA_W} height={1080} fill="url(#sv-day)" />
      <rect width={SAVANNA_W} height={1080} fill="url(#sv-night)" opacity={night} />
      <g opacity={1 - night}>
        <Sun x={2300} y={260} r={90} />
      </g>
      <g opacity={night}>
        <circle cx={2500} cy={200} r={60} fill="#fff2c4" {...O} />
        {Array.from({ length: 28 }, (_, i) => (
          <circle key={i} cx={rnd(i) * SAVANNA_W} cy={rnd(i + 40) * 480} r={2 + rnd(i + 3) * 2.5} fill="#fff2c4" opacity={0.6 + 0.4 * Math.sin(f * 0.1 + i)} />
        ))}
      </g>
      <path d="M 0 630 L 420 470 L 820 600 L 1300 450 L 1800 610 L 2400 470 L 3200 600 L 3200 720 L 0 720 Z" fill={n ? "#4b4f86" : "#e3a87c"} {...O} />
      <path d={`M 0 690 Q 800 650 1600 700 Q 2400 660 ${SAVANNA_W} 690 L ${SAVANNA_W} 1080 L 0 1080 Z`} fill={n ? "#4f7d6b" : "#e8c98e"} {...O} />
      {[[300, 700, 1.2], [2950, 705, 1.1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} {...O}>
          <path d="M -8 0 L -5 -160 L -55 -205 M -5 -160 L 48 -215" strokeWidth={10} stroke={PAL.woodDark} fill="none" />
          <ellipse cx={0} cy={-232} rx={160} ry={40} fill={n ? "#3f6b56" : "#6fa36b"} />
        </g>
      ))}
      <g {...O}>
        <path d="M 440 840 Q 580 560 720 840 Z" fill="#c9965f" />
        <path d="M 545 840 Q 580 750 615 840 Z" fill={PAL.woodDark} />
      </g>
      <g transform="translate(2150 710) scale(0.6)" {...O} opacity={n || !mammoth ? 0 : 1}>
        <ellipse cx={0} cy={-90} rx={120} ry={78} fill="#9b7a62" />
        <circle cx={-110} cy={-118} r={58} fill="#9b7a62" />
        <path d="M -150 -90 Q -188 -20 -150 20" fill="none" strokeWidth={16} stroke="#9b7a62" />
        {[-60, -20, 30, 70].map((x) => (
          <rect key={x} x={x - 14} y={-30} width={28} height={50} fill="#9b7a62" />
        ))}
        <circle cx={-118} cy={-128} r={5} fill={PAL.ink} />
      </g>
      <circle cx={FIRE_SPOT.x} cy={FIRE_SPOT.y - 60} r={240 * flick} fill="url(#sv-fire)" opacity={0.5 + night * 0.5} stroke="none" />
      <g {...O}>
        <path d={`M ${FIRE_SPOT.x - 80} ${FIRE_SPOT.y} L ${FIRE_SPOT.x + 80} ${FIRE_SPOT.y - 26} M ${FIRE_SPOT.x - 80} ${FIRE_SPOT.y - 26} L ${FIRE_SPOT.x + 80} ${FIRE_SPOT.y}`} strokeWidth={16} stroke={PAL.woodDark} />
        <path d={`M ${FIRE_SPOT.x - 55} ${FIRE_SPOT.y - 18} Q ${FIRE_SPOT.x - 62} ${FIRE_SPOT.y - 100 * flick} ${FIRE_SPOT.x} ${FIRE_SPOT.y - 165 * flick} Q ${FIRE_SPOT.x + 62} ${FIRE_SPOT.y - 100 * flick} ${FIRE_SPOT.x + 55} ${FIRE_SPOT.y - 18} Z`} fill={PAL.orange} />
        <path d={`M ${FIRE_SPOT.x - 26} ${FIRE_SPOT.y - 22} Q ${FIRE_SPOT.x - 26} ${FIRE_SPOT.y - 74 * flick} ${FIRE_SPOT.x} ${FIRE_SPOT.y - 108 * flick} Q ${FIRE_SPOT.x + 26} ${FIRE_SPOT.y - 74 * flick} ${FIRE_SPOT.x + 26} ${FIRE_SPOT.y - 22} Z`} fill={PAL.mustard} />
      </g>
      {[[2600, 870], [2860, 880]].map(([x, y], i) => (
        <g key={i} {...O}>
          <path d={`M ${x - 130} ${y} Q ${x - 140} ${y - 100} ${x - 45} ${y - 100} Q ${x} ${y - 155} ${x + 55} ${y - 100} Q ${x + 150} ${y - 92} ${x + 130} ${y} Z`} fill={n ? "#3f6b56" : "#6fa36b"} />
          {eyes > 0 && [-22, 22].map((d) => <ellipse key={d} cx={x + d} cy={y - 66} rx={11} ry={7 * eyes} fill="#ffe27a" stroke="none" />)}
        </g>
      ))}
      {children}
    </g>
  );
};

// =====================================================================
// 7. Kitchen — the argument. Cabinets, window, counter, fridge.
// =====================================================================
export const Kitchen: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#f7e7c4" />
    <rect x={0} y={400} width={1920} height={220} fill="#dceee8" />
    <g {...O}>
      {[200, 1260].map((x) => (
        <rect key={x} x={x} y={110} width={440} height={200} rx={12} fill={PAL.teal} />
      ))}
      <rect x={770} y={110} width={380} height={250} rx={10} fill={PAL.skyLight} />
      <path d="M 960 110 L 960 360" stroke={PAL.paper} strokeWidth={8} />
      <rect x={770} y={110} width={380} height={250} rx={10} fill="none" />
    </g>
    <g {...O}>
      <rect x={0} y={620} width={1920} height={30} fill={PAL.mustard} />
      <rect x={0} y={650} width={1920} height={150} fill={PAL.teal} />
      <rect x={260} y={548} width={80} height={72} rx={10} fill={PAL.coral} />
      <rect x={1730} y={170} width={190} height={630} rx={18} fill={PAL.paper} />
      <path d="M 1730 420 L 1920 420" />
    </g>
    <Floor c="#e4b694" y={800} />
    {children}
  </g>
);

// =====================================================================
// 8. The void — silence as a vacuum. Deep violet, a few drifting question marks, a lit floor disc.
// =====================================================================
export const Void: React.FC<Kids> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <radialGradient id="vd-bg" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#8a7bc8" />
          <stop offset="1" stopColor="#3d3b78" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#vd-bg)" />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 200 + rnd(i + 3) * 1520;
        const y0 = rnd(i + 30) * 800 + 100 - f * 0.5;
        const y = ((y0 % 900) + 900) % 900 + 60;
        return (
          <text key={i} x={x} y={y} fontFamily={TITLE_FONT} fontSize={50 + rnd(i + 9) * 40} fill="#e6dcff" opacity={0.4} textAnchor="middle" stroke="none">
            ?
          </text>
        );
      })}
      <ellipse cx={960} cy={905} rx={400} ry={56} fill="#cbbcf0" {...O} />
      {children}
    </g>
  );
};

// =====================================================================
// 9. Mind office — inside Maya's head: a case board, a cabinet, a desk lamp.
// =====================================================================
export const BOARD = { x: 560, y: 150, w: 800, h: 460 };
export const MindOffice: React.FC<Kids & { readonly strings?: number }> = ({ children, strings = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#f3d6d0" />
    <g {...O}>
      <rect x={BOARD.x - 20} y={BOARD.y - 20} width={BOARD.w + 40} height={BOARD.h + 40} rx={12} fill={PAL.woodDark} />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} fill="#e2bf91" />
    </g>
    {[[680, 250, -5], [1010, 230, 4], [1230, 420, -3]].map(([x, y, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`} {...O} strokeWidth={1.6}>
        <rect x={x - 70} y={y - 55} width={140} height={110} rx={6} fill={PAL.paper} />
        <rect x={x - 54} y={y - 36} width={80} height={16} rx={8} fill={PAL.sky} />
        <rect x={x - 30} y={y - 6} width={84} height={16} rx={8} fill="#ececf2" />
        <circle cx={x} cy={y - 58} r={7} fill={PAL.coral} />
      </g>
    ))}
    <path d="M 680 192 L 1010 172 L 1230 362" stroke={PAL.bad} strokeWidth={3} fill="none" opacity={strings} />
    <Floor c="#c99a93" />
    <g {...O}>
      <rect x={80} y={540} width={210} height={360} rx={10} fill={PAL.blue} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={140} y={600 + i * 110} width={90} height={12} rx={6} fill={PAL.paper} />
      ))}
      <rect x={1400} y={660} width={440} height={30} rx={8} fill={PAL.wood} />
      <path d="M 1440 690 L 1440 900 M 1800 690 L 1800 900" strokeWidth={6} />
      <path d="M 1700 660 L 1700 570 L 1650 535" strokeWidth={5} fill="none" />
      <path d="M 1610 515 L 1680 490 L 1698 552 L 1626 570 Z" fill={PAL.mustard} />
    </g>
    {children}
  </g>
);

// =====================================================================
// 10. Bedroom at midnight — calm night: moon window, bed, nightstand + clock. `phone` 0..1 = screen glow.
// =====================================================================
export const BED_EDGE = { x: 900, y: 905 };
export const Bedroom: React.FC<Kids & { readonly phone?: number }> = ({ children, phone = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#4a4e86" />
    <g {...O}>
      <rect x={1260} y={150} width={440} height={360} rx={180} fill="#2c3264" />
      <circle cx={1550} cy={280} r={62} fill="#fff2c4" />
      <circle cx={1578} cy={264} r={54} fill="#2c3264" stroke="none" />
      <rect x={1260} y={150} width={440} height={360} rx={180} fill="none" />
    </g>
    <Floor c="#6b6aa8" />
    <g {...O}>
      <rect x={740} y={470} width={70} height={410} rx={18} fill={PAL.wood} />
      <rect x={760} y={700} width={720} height={140} rx={22} fill={PAL.sand} />
      <rect x={790} y={612} width={170} height={96} rx={34} fill={PAL.paper} />
      <path d="M 1000 700 L 1480 700 L 1480 840 L 1000 840 Z" fill={PAL.teal} />
      <path d="M 780 840 L 780 905 M 1460 840 L 1460 905" strokeWidth={6} />
      <rect x={500} y={740} width={170} height={160} rx={10} fill={PAL.coral} />
      <rect x={520} y={680} width={130} height={60} rx={10} fill="#262a40" />
    </g>
    <text x={585} y={724} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.orange} stroke="none">
      12:00
    </text>
    {phone > 0 && <circle cx={BED_EDGE.x + 40} cy={BED_EDGE.y - 380} r={220} fill="#bfe3ff" opacity={0.22 * phone} stroke="none" />}
    {children}
  </g>
);

// =====================================================================
// 11. Hallway — two doors (`door` 0..1 opens the right one), a runner.
// =====================================================================
export const DOORS = [520, 1500] as const;
export const Hallway: React.FC<Kids & { readonly door?: number }> = ({ children, door = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#dbeadf" />
    <rect x={0} y={620} width={1920} height={160} fill="#c4dccb" />
    {DOORS.map((x, i) => (
      <g key={x} {...O}>
        <rect x={x - 130} y={250} width={260} height={530} rx={6} fill={PAL.woodDark} />
        {i === 1 ? (
          <path d={`M ${x - 120} 260 L ${x - 120 + 240 * (1 - door * 0.75)} ${260 + door * 40} L ${x - 120 + 240 * (1 - door * 0.75)} ${770 - door * 40} L ${x - 120} 770 Z`} fill={PAL.coral} />
        ) : (
          <rect x={x - 120} y={260} width={240} height={510} rx={4} fill={PAL.blue} />
        )}
        {(i === 0 || door < 0.5) && <circle cx={x + 80} cy={520} r={9} fill={PAL.mustard} />}
      </g>
    ))}
    <g {...O}>
      <rect x={830} y={270} width={260} height={180} rx={6} fill={PAL.orange} />
      <rect x={846} y={286} width={228} height={148} rx={4} fill={PAL.paper} />
      <path d="M 860 420 Q 960 320 1060 420 Z" fill={PAL.sky} />
    </g>
    <Floor c="#d9b48f" />
    <rect x={220} y={880} width={1480} height={90} rx={18} fill={PAL.coral} {...O} />
    {children}
  </g>
);

// =====================================================================
// 12. Sunny street — the cure: café (Sam), flower shop, dog park. STREET_W wide for a walk.
// =====================================================================
export const STREET_W = 3200;
export const Street: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={STREET_W} height={1080} fill={PAL.skyLight} />
    <Sun x={2950} y={150} r={55} />
    <Cloud x={600} y={130} s={0.8} />
    <Cloud x={1900} y={160} />
    {[
      { x: 200, w: 560, c: "#f3c9b8", sign: "FLOWERS", aw: PAL.coral },
      { x: 820, w: 600, c: PAL.sand, sign: "CAFÉ", aw: PAL.teal },
      { x: 1480, w: 520, c: PAL.lavender, sign: "BOOKS", aw: PAL.plum },
    ].map((s) => (
      <g key={s.sign}>
        <rect x={s.x} y={280} width={s.w} height={500} fill={s.c} {...O} />
        <path d={`M ${s.x - 10} 450 L ${s.x + s.w + 10} 450 L ${s.x + s.w} 500 L ${s.x} 500 Z`} fill={s.aw} {...O} />
        <rect x={s.x + s.w / 2 - 120} y={215} width={240} height={64} rx={12} fill={PAL.paper} {...O} />
        <Label x={s.x + s.w / 2} y={262} text={s.sign} size={38} color={s.aw} />
        <rect x={s.x + 40} y={540} width={s.w / 2 - 110} height={170} rx={8} fill="#e4f3f8" {...O} />
        <rect x={s.x + s.w / 2 + 40} y={560} width={130} height={220} rx={6} fill={PAL.woodDark} {...O} />
      </g>
    ))}
    <rect x={2260} y={600} width={940} height={180} fill={PAL.sage} {...O} />
    <Tree x={2480} y={640} s={0.85} />
    <Tree x={3020} y={640} s={1.0} c={PAL.teal} />
    <path d="M 2260 700 L 3200 700 M 2260 750 L 3200 750" stroke={PAL.paper} strokeWidth={7} />
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d={`M ${2270 + i * 60} 785 L ${2270 + i * 60} 690`} stroke={PAL.paper} strokeWidth={7} strokeLinecap="round" />
    ))}
    <rect x={2560} y={560} width={260} height={56} rx={12} fill={PAL.orange} {...O} />
    <Label x={2690} y={600} text="DOG PARK" size={32} color={PAL.paper} />
    {[700, 2160].map((x) => (
      <g key={x} {...O}>
        <path d={`M ${x} 900 L ${x} 400`} strokeWidth={6} stroke={PAL.navy} />
        <circle cx={x} cy={390} r={20} fill={PAL.mustard} />
      </g>
    ))}
    <rect x={0} y={780} width={STREET_W} height={160} fill={PAL.sand} {...O} />
    <rect x={0} y={940} width={STREET_W} height={140} fill="#7b8698" />
    {Array.from({ length: 20 }, (_, i) => (
      <rect key={i} x={i * 170 + 30} y={1002} width={90} height={12} rx={6} fill={PAL.paper} />
    ))}
    {children}
  </g>
);

export const PLACES = [
  "Living room",
  "Scan lab",
  "Cyberball",
  "Park",
  "Pill study",
  "Savanna (day)",
  "Savanna (night)",
  "Kitchen",
  "Void",
  "Mind office",
  "Bedroom",
  "Hallway",
  "Street",
] as const;

// SVG stage for this story's scenes: thin default outline (the shared Stage defaults to 6 px).
export const Stage04: React.FC<Kids> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
      {children}
    </g>
  </svg>
);

// Camera for this story's sets: like Shot, but zoom >= 1 and the view never leaves the set (no bleed).
export const Cam04: React.FC<{
  readonly now: number;
  readonly keys: readonly CamKey[];
  readonly worldW?: number;
  readonly children: React.ReactNode;
}> = ({ now, keys, worldW = 1920, children }) => {
  const [, z0, fx0, fy0] = camAt(now, keys);
  const z = Math.max(1, z0);
  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  const fx = clamp(fx0, 960 / z, worldW - 960 / z);
  const fy = clamp(fy0, 540 / z, 1080 - 540 / z);
  return (
    <Cam zoom={z} fx={fx} fy={fy} dx={960 - fx} dy={540 - fy}>
      {children}
    </Cam>
  );
};
