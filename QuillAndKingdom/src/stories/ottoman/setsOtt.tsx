// 14 Ottoman Empire — sets and props of this film (Bean style: thick ink outlines, bright flat colours, soft shading).
// Ground line ≈ 900 in a 1920×1080 frame unless a set says otherwise. Shared sets (Sky, Cloud, Tree, Smoke, Flames,
// Paving …) come from ../boxer/sets (12 Cixi's library).
import React from "react";
import { P } from "../../branding/art";
import { shade } from "../../kit/Bean";
import { TITLE } from "../../kit/ui";
import { INK } from "../boxer/sets";

const SW = 5;

// ---------------------------------------------------------------- Hagia Sophia (Ottoman-era look: lead dome, pink-ochre
// walls, buttresses, minarets). (x, y) = middle of the base on the ground; about 1000 × s wide, 760 × s tall to the dome.
export const HagiaSophia: React.FC<{ x: number; y: number; s?: number; minarets?: number; wall?: string; dome?: string }> = ({
  x, y, s = 1, minarets = 4, wall = "#e3a47a", dome = "#8f9cab",
}) => {
  const W = shade(wall, -0.12);
  const Minaret: React.FC<{ mx: number; h: number; back?: boolean }> = ({ mx, h, back }) => (
    <g opacity={back ? 0.92 : 1}>
      <rect x={mx - 17} y={-h} width={34} height={h} fill={back ? "#ede3d3" : "#f6efe2"} stroke={INK} strokeWidth={SW - 1} />
      {[0.38, 0.72].map((k) => <rect key={k} x={mx - 30} y={-h * k - 10} width={60} height={16} rx={4} fill="#f6efe2" stroke={INK} strokeWidth={4} />)}
      <path d={`M ${mx - 19} ${-h} L ${mx} ${-h - 110} L ${mx + 19} ${-h} Z`} fill={dome} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <line x1={mx} y1={-h - 110} x2={mx} y2={-h - 132} stroke={P.goldDeep} strokeWidth={5} />
      <path d={`M ${mx - 6} ${-h - 142} a 9 9 0 1 0 10 14 a 7 7 0 1 1 -10 -14 Z`} fill={P.gold} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {minarets >= 4 && <><Minaret mx={-380} h={560} back /><Minaret mx={380} h={560} back /></>}
      {/* buttresses */}
      {[-470, 470].map((bx) => <path key={bx} d={`M ${bx - 50} 0 L ${bx - 30} -300 L ${bx + 30} -300 L ${bx + 50} 0 Z`} fill={W} stroke={INK} strokeWidth={SW} />)}
      {/* base block */}
      <rect x={-430} y={-280} width={860} height={280} fill={wall} stroke={INK} strokeWidth={SW} />
      {[-330, -220, -110, 0, 110, 220, 330].map((wx) => (
        <path key={wx} d={`M ${wx - 26} -60 L ${wx - 26} -150 Q ${wx} -190 ${wx + 26} -150 L ${wx + 26} -60 Z`} fill="#4a3a5a" stroke={INK} strokeWidth={4} />
      ))}
      <rect x={-430} y={-210} width={860} height={14} fill={W} />
      {/* upper tier + semi-domes */}
      <rect x={-300} y={-390} width={600} height={112} fill={shade(wall, 0.06)} stroke={INK} strokeWidth={SW} />
      <path d={`M -440 -280 Q -430 -400 -300 -392 L -300 -280 Z`} fill={dome} stroke={INK} strokeWidth={SW} />
      <path d={`M 440 -280 Q 430 -400 300 -392 L 300 -280 Z`} fill={dome} stroke={INK} strokeWidth={SW} />
      {/* drum with its ring of windows */}
      <rect x={-235} y={-440} width={470} height={54} fill={shade(wall, 0.1)} stroke={INK} strokeWidth={SW} />
      {Array.from({ length: 13 }, (_, i) => -204 + i * 34).map((wx) => <rect key={wx} x={wx - 9} y={-430} width={18} height={30} rx={8} fill="#4a3a5a" />)}
      {/* the great dome */}
      <path d={`M -245 -440 Q -238 -628 0 -640 Q 238 -628 245 -440 Z`} fill={dome} stroke={INK} strokeWidth={SW} />
      {[-160, -80, 0, 80, 160].map((rx) => <path key={rx} d={`M ${rx * 1.35} -442 Q ${rx * 0.95} -590 ${rx * 0.2} -636`} fill="none" stroke={shade(dome, -0.18)} strokeWidth={3} />)}
      <path d={`M -120 -610 Q -40 -634 30 -632`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
      <line x1={0} y1={-640} x2={0} y2={-680} stroke={P.goldDeep} strokeWidth={6} />
      <path d={`M -8 -696 a 12 12 0 1 0 14 18 a 9 9 0 1 1 -14 -18 Z`} fill={P.gold} />
      {minarets >= 2 && <><Minaret mx={-520} h={620} /><Minaret mx={520} h={620} /></>}
    </g>
  );
};

// ---------------------------------------------------------------- a prayer rug lying on the street (seen at a slant)
export const PrayerRug: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 170, c = "#b8322a" }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 - 26} -46 L ${-w / 2 + 26} -46 Z`} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M ${-w / 2 + 16} -6 L ${w / 2 - 16} -6 L ${w / 2 - 34} -40 L ${-w / 2 + 34} -40 Z`} fill="none" stroke={P.goldLight} strokeWidth={3} />
    <path d={`M -16 -40 Q 0 -56 16 -40`} fill="none" stroke={P.goldLight} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- a Greek church with a bell tower; `swing` = bell angle
export const BellChurch: React.FC<{ x: number; y: number; s?: number; swing?: number }> = ({ x, y, s = 1, swing = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* church body + blue dome */}
    <rect x={-60} y={-260} width={420} height={260} fill="#fbfaf6" stroke={INK} strokeWidth={SW} />
    <rect x={90} y={-330} width={120} height={70} fill="#fbfaf6" stroke={INK} strokeWidth={SW} />
    <path d={`M 80 -330 Q 150 -440 220 -330 Z`} fill="#2f6fd0" stroke={INK} strokeWidth={SW} />
    <path d={`M 150 -412 L 150 -460 M 134 -444 L 166 -444`} stroke={P.goldDeep} strokeWidth={7} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-10 + i * 140} -70 L ${-10 + i * 140} -160 Q ${20 + i * 140} -196 ${50 + i * 140} -160 L ${50 + i * 140} -70 Z`} fill="#2f6fd0" stroke={INK} strokeWidth={4} />)}
    {/* bell tower */}
    <rect x={-250} y={-520} width={170} height={520} fill="#fbfaf6" stroke={INK} strokeWidth={SW} />
    <path d={`M -230 -340 L -230 -440 Q -165 -500 -100 -440 L -100 -340 Z`} fill="#3a4a6a" stroke={INK} strokeWidth={4} />
    <path d={`M -262 -520 L -68 -520 L -165 -590 Z`} fill="#2f6fd0" stroke={INK} strokeWidth={SW} />
    <path d={`M -165 -590 L -165 -640 M -183 -620 L -147 -620`} stroke={P.goldDeep} strokeWidth={7} />
    <g transform={`rotate(${swing} -165 -452)`}>
      <line x1={-165} y1={-452} x2={-165} y2={-430} stroke={INK} strokeWidth={5} />
      <path d={`M -205 -360 Q -205 -430 -165 -432 Q -125 -430 -125 -360 Z`} fill={P.gold} stroke={INK} strokeWidth={4} />
      <circle cx={-165} cy={-352} r={9} fill={P.goldDeep} stroke={INK} strokeWidth={3} />
    </g>
  </g>
);

// ---------------------------------------------------------------- the 1934–2020 museum sign on a stand
export const MuseumSign: React.FC<{ x: number; y: number; s?: number; cross?: number }> = ({ x, y, s = 1, cross = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-200} width={20} height={200} fill="#6a5a4a" stroke={INK} strokeWidth={4} />
    <rect x={-230} y={-330} width={460} height={150} rx={12} fill={P.cream} stroke={INK} strokeWidth={SW} />
    <text x={0} y={-272} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>MUSEUM</text>
    <text x={0} y={-222} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#6b5536">1934 – 2020</text>
    {cross > 0 && (
      <g opacity={cross} stroke={P.crimson} strokeWidth={18} strokeLinecap="round">
        <line x1={-190} y1={-310} x2={190} y2={-200} />
        <line x1={190} y1={-310} x2={-190} y2={-200} />
      </g>
    )}
  </g>
);

// ---------------------------------------------------------------- a Manhattan walk-up: four storeys of brick, a fire
// escape, a street sign. (x, y) = middle of the base; `lit` = which window glows (0–1).
export const WalkUp: React.FC<{ x: number; y: number; s?: number; lit?: number; sign?: string }> = ({ x, y, s = 1, lit = 1, sign = "LEXINGTON AV" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-260} y={-760} width={520} height={760} fill="#b8573e" stroke={INK} strokeWidth={SW} />
    <rect x={-280} y={-790} width={560} height={40} fill="#8a3e2e" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2].map((r) =>
      [-170, -10, 150].map((wx) => (
        <g key={`${r}${wx}`}>
          <rect x={wx - 50} y={-700 + r * 180} width={100} height={130} fill={r === 1 && wx === 150 ? `rgba(255,214,110,${0.35 + 0.65 * lit})` : "#2f3f5a"} stroke={INK} strokeWidth={4} />
          <rect x={wx - 58} y={-574 + r * 180} width={116} height={12} fill="#e9dcc0" stroke={INK} strokeWidth={3} />
        </g>
      )),
    )}
    {/* fire escape */}
    {[0, 1, 2].map((r) => (
      <g key={r} stroke={INK} strokeWidth={4} fill="none">
        <rect x={60} y={-570 + r * 180} width={190} height={14} fill="#3a3a3a" />
        <line x1={70} y1={-556 + r * 180} x2={240} y2={-410 + r * 180} />
      </g>
    ))}
    {/* ground floor */}
    <rect x={-260} y={-200} width={520} height={200} fill="#5a4a3a" stroke={INK} strokeWidth={SW} />
    <rect x={-220} y={-170} width={200} height={150} fill="#cfe6f2" stroke={INK} strokeWidth={4} />
    <rect x={40} y={-180} width={110} height={180} fill="#3a2a1a" stroke={INK} strokeWidth={4} />
    <rect x={-50} y={-250} width={20} height={250} fill="#2f6a3a" stroke={INK} strokeWidth={3} transform="translate(-280 0)" />
    <rect x={-400} y={-280} width={200} height={44} rx={6} fill="#2f8a4a" stroke={INK} strokeWidth={4} />
    <text x={-300} y={-249} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={24} fill="#fff">{sign}</text>
  </g>
);

// ---------------------------------------------------------------- rolling hills (steppe / Anatolia) behind the ground
export const Hills: React.FC<{ y?: number; c?: string; c2?: string }> = ({ y = 900, c = "#b9c77a", c2 = "#a3b468" }) => (
  <g strokeLinejoin="round">
    <path d={`M -60 ${y - 170} Q 300 ${y - 330} 700 ${y - 200} Q 1100 ${y - 80} 1500 ${y - 260} Q 1800 ${y - 360} 1980 ${y - 230} L 1980 ${y} L -60 ${y} Z`} fill={c2} stroke={INK} strokeWidth={SW} />
    <path d={`M -60 ${y - 60} Q 500 ${y - 190} 980 ${y - 90} Q 1500 ${y + 10} 1980 ${y - 120} L 1980 ${y + 240} L -60 ${y + 240} Z`} fill={c} stroke={INK} strokeWidth={SW} />
  </g>
);

// ---------------------------------------------------------------- a felt tent of the steppe
export const Yurt: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#f4ecd8" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-150} y={-150} width={300} height={150} fill={c} stroke={INK} strokeWidth={SW} />
    <path d={`M -168 -150 Q -100 -280 0 -290 Q 100 -280 168 -150 Z`} fill={shade(c, -0.06)} stroke={INK} strokeWidth={SW} />
    {[-110, -40, 40, 110].map((lx) => <line key={lx} x1={lx * 0.3} y1={-280} x2={lx * 1.3} y2={-152} stroke={P.crimson} strokeWidth={5} />)}
    <rect x={-40} y={-120} width={80} height={120} fill={P.crimson} stroke={INK} strokeWidth={4} />
    <rect x={-150} y={-100} width={300} height={14} fill={P.crimson} />
  </g>
);

// ---------------------------------------------------------------- a horse (faces +x). `gait` = phase in radians while
// moving (legs swing); undefined = standing. Saddle top ≈ (x + 10·s, y − 250·s): seat a rider there (Bean pose "sit").
export const Horse: React.FC<{ x: number; y: number; s?: number; c?: string; gait?: number; facing?: 1 | -1; cloth?: string }> = ({
  x, y, s = 1, c = "#8a5a32", gait, facing = 1, cloth = P.crimson,
}) => {
  const ph = gait ?? 0;
  const sw = (k: number) => (gait === undefined ? 0 : Math.sin(ph + k) * 22);
  const leg = (lx: number, k: number, back = false) => {
    const a = (sw(k) * Math.PI) / 180;
    const ex = lx + Math.sin(a) * 150;
    const ey = -10 + (1 - Math.cos(a)) * -10;
    return <path d={`M ${lx} -150 L ${ex} ${ey}`} stroke={back ? shade(c, -0.25) : c} strokeWidth={22} strokeLinecap="round" />;
  };
  const bob = gait === undefined ? 0 : Math.abs(Math.sin(ph)) * -8;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s * facing} ${s})`} strokeLinejoin="round">
      <g>{leg(-110, Math.PI, true)}{leg(100, 0, true)}</g>
      {/* tail */}
      <path d={`M -170 -210 Q -250 -190 -240 -90 Q -215 -150 -175 -175 Z`} fill={shade(c, -0.35)} stroke={INK} strokeWidth={4} />
      {/* body */}
      <ellipse cx={-10} cy={-190} rx={180} ry={70} fill={c} stroke={INK} strokeWidth={SW} />
      {/* neck + head */}
      <path d={`M 110 -230 Q 150 -320 190 -350 L 250 -320 Q 210 -280 170 -180 Z`} fill={c} stroke={INK} strokeWidth={SW} />
      <path d={`M 180 -360 Q 230 -380 300 -320 Q 300 -296 270 -292 Q 230 -300 196 -318 Z`} fill={c} stroke={INK} strokeWidth={SW} />
      <circle cx={232} cy={-338} r={6} fill={INK} />
      <path d={`M 190 -362 L 196 -392 L 210 -366 Z`} fill={c} stroke={INK} strokeWidth={3} />
      <path d={`M 112 -236 Q 150 -330 188 -360`} fill="none" stroke={shade(c, -0.45)} strokeWidth={14} strokeLinecap="round" />
      {/* saddle cloth */}
      <path d={`M -70 -258 L 80 -258 L 70 -160 L -60 -160 Z`} fill={cloth} stroke={INK} strokeWidth={4} />
      <path d={`M -60 -258 Q 10 -280 70 -258`} fill="none" stroke={P.gold} strokeWidth={6} />
      <g>{leg(-90, 0)}{leg(120, Math.PI)}</g>
    </g>
  );
};

// ---------------------------------------------------------------- a stone city wall with towers and a gate. (x, y) =
// middle of the base; `w` = width; `shake` = px of jitter (earthquakes, cannon hits); `crack` 0–1 draws cracks + fallen stones.
export const CityWall: React.FC<{ x: number; y: number; w?: number; h?: number; s?: number; c?: string; shake?: number; crack?: number; gate?: boolean; seed?: number }> = ({
  x, y, w = 1200, h = 300, s = 1, c = "#c9b48a", shake = 0, crack = 0, gate = true, seed = 1,
}) => {
  const jx = shake ? Math.sin(seed * 12.9 + shake * 7.3) * shake : 0;
  const towers = Math.max(2, Math.round(w / 360));
  const tw = 120;
  const merlons = (x0: number, x1: number, top: number) =>
    Array.from({ length: Math.floor((x1 - x0) / 44) }, (_, i) => <rect key={`${x0}${i}`} x={x0 + i * 44 + 6} y={top - 26} width={28} height={26} fill={c} stroke={INK} strokeWidth={4} />);
  return (
    <g transform={`translate(${x + jx} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={SW} />
      {merlons(-w / 2, w / 2, -h)}
      {Array.from({ length: 5 }, (_, r) => <line key={r} x1={-w / 2} y1={-h + 50 + r * 55} x2={w / 2} y2={-h + 50 + r * 55} stroke={shade(c, -0.15)} strokeWidth={3} />)}
      {Array.from({ length: towers }, (_, i) => {
        const tx = -w / 2 + (i * w) / (towers - 1);
        return (
          <g key={i}>
            <rect x={tx - tw / 2} y={-h - 90} width={tw} height={h + 90} fill={shade(c, 0.06)} stroke={INK} strokeWidth={SW} />
            {merlons(tx - tw / 2, tx + tw / 2, -h - 90)}
            <rect x={tx - 10} y={-h - 40} width={20} height={44} rx={8} fill="#3a2a1a" />
          </g>
        );
      })}
      {gate && <path d={`M -70 0 L -70 ${-h * 0.55} Q 0 ${-h * 0.8} 70 ${-h * 0.55} L 70 0 Z`} fill="#4a3426" stroke={INK} strokeWidth={SW} />}
      {crack > 0 && (
        <g opacity={crack}>
          <path d={`M ${-w * 0.28} ${-h} L ${-w * 0.25} ${-h * 0.7} L ${-w * 0.3} ${-h * 0.45} L ${-w * 0.26} ${-h * 0.1}`} fill="none" stroke={INK} strokeWidth={6} />
          <path d={`M ${w * 0.22} ${-h} L ${w * 0.26} ${-h * 0.6} L ${w * 0.2} ${-h * 0.3}`} fill="none" stroke={INK} strokeWidth={6} />
          <path d={`M ${w * 0.3} ${-h - 2} L ${w * 0.3 + 90} ${-h - 2} L ${w * 0.3 + 70} ${-h + 60} L ${w * 0.3 + 10} ${-h + 40} Z`} fill="#87b8e8" stroke="none" />
          {[[-0.32, 0], [-0.22, 0], [0.34, 0], [0.4, 0], [0.27, 0]].map(([k], i) => (
            <rect key={i} x={w * k - 20 + i * 8} y={-34 - (i % 2) * 20} width={52} height={34} rx={6} fill={shade(c, -0.1)} stroke={INK} strokeWidth={4} transform={`rotate(${(i * 17) % 30 - 15} ${w * k} -20)`} />
          ))}
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- rows of ripe wheat (rich farmland)
export const WheatField: React.FC<{ y: number; x0?: number; x1?: number; sec?: number; c?: string }> = ({ y, x0 = -60, x1 = 1980, sec = 0, c = "#e8c25a" }) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={1140 - y} fill={shade(c, -0.12)} stroke={INK} strokeWidth={SW} />
    {Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, i) => {
      const bx = x0 + 20 + i * 46;
      const sway = Math.sin(sec * 1.6 + i * 0.7) * 6;
      return (
        <g key={i} stroke={shade(c, -0.35)} strokeWidth={3} fill={c}>
          <line x1={bx} y1={y + 40} x2={bx + sway} y2={y - 40} />
          <ellipse cx={bx + sway} cy={y - 52} rx={8} ry={20} />
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- the dream: a crescent moon and a world-tree
export const Moon: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 60, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r * 1.8} fill="#fff6c8" opacity={0.25} />
    <path d={`M ${x - r * 0.2} ${y - r} a ${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.75} a ${r * 0.8} ${r * 0.8} 0 1 1 ${-r * 0.9} ${-r * 1.75} Z`} fill="#fff1a8" stroke={INK} strokeWidth={4} />
  </g>
);
export const WorldTree: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  if (k <= 0) return null;
  const h = 640 * k;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M ${x - 26} ${y} Q ${x - 10} ${y - h * 0.5} ${x - 20} ${y - h} L ${x + 20} ${y - h} Q ${x + 10} ${y - h * 0.5} ${x + 26} ${y} Z`} fill="#7a5232" stroke={INK} strokeWidth={SW} />
      {[-1, 1].map((d) => <path key={d} d={`M ${x} ${y - h * 0.75} Q ${x + d * 260 * k} ${y - h * 0.95} ${x + d * 560 * k} ${y - h * 0.8}`} fill="none" stroke="#7a5232" strokeWidth={18 * k + 2} />)}
      {[-560, -380, -190, 0, 190, 380, 560].map((dx, i) => (
        <ellipse key={dx} cx={x + dx * k} cy={y - h * (0.86 + (i % 2) * 0.12)} rx={170 * k} ry={110 * k} fill={i % 2 ? "#3f8f4a" : "#55a85a"} stroke={INK} strokeWidth={SW} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- a counterweight siege engine (faces +x); `arm` 0–1 = throw
export const Trebuchet: React.FC<{ x: number; y: number; s?: number; arm?: number }> = ({ x, y, s = 1, arm = 0 }) => {
  const a = -60 + arm * 120;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M -160 0 L 0 -260 L 160 0" fill="none" stroke="#7a5232" strokeWidth={22} />
      <path d="M -180 0 L 180 0" stroke="#5a3a22" strokeWidth={26} />
      <g transform={`rotate(${a} 0 -260)`}>
        <line x1={-120} y1={-260} x2={300} y2={-260} stroke="#8a6a3a" strokeWidth={18} />
        <rect x={-170} y={-270} width={90} height={110} rx={10} fill="#6a6a6a" stroke={INK} strokeWidth={5} />
        <line x1={300} y1={-260} x2={300} y2={-180} stroke={INK} strokeWidth={4} />
        <circle cx={300} cy={-170} r={16} fill="#8a8a8a" stroke={INK} strokeWidth={4} />
      </g>
      <circle cx={0} cy={-260} r={14} fill={INK} />
      {[-120, 120].map((wx) => <circle key={wx} cx={wx} cy={0} r={30} fill="#7a5232" stroke={INK} strokeWidth={5} />)}
    </g>
  );
};

// ---------------------------------------------------------------- a round gold dynasty seal (abstract tughra strokes; no crescent —
// the crescent-and-star flag is much later) that splits into
// four quarters drifting apart (`split` 0–1)
export const SplitEmblem: React.FC<{ x: number; y: number; r?: number; split?: number }> = ({ x, y, r = 220, split = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${dx * split * 160} ${dy * split * 110}) rotate(${dx * dy * split * 12})`}>
        <clipPath id={`q${i}`}><rect x={dx < 0 ? -r - 20 : 0} y={dy < 0 ? -r - 20 : 0} width={r + 20} height={r + 20} /></clipPath>
        <g clipPath={`url(#q${i})`}>
          <circle r={r} fill={P.gold} stroke={INK} strokeWidth={8} />
          <circle r={r * 0.86} fill="none" stroke={P.goldDeep} strokeWidth={6} />
          <g fill="none" stroke={INK} strokeWidth={r * 0.05} strokeLinecap="round">
            {[-0.22, -0.06, 0.1].map((dx) => <path key={dx} d={`M ${r * dx} ${r * 0.35} L ${r * dx} ${-r * 0.6}`} />)}
            <path d={`M ${-r * 0.45} ${r * 0.1} Q ${-r * 0.75} ${-r * 0.1} ${-r * 0.5} ${-r * 0.3} Q ${-r * 0.2} ${-r * 0.3} ${-r * 0.3} ${r * 0.05}`} />
            <path d={`M ${-r * 0.55} ${r * 0.35} Q ${0} ${r * 0.65} ${r * 0.6} ${r * 0.3}`} />
          </g>
        </g>
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- a bronze cannon on a wooden bed (faces +x); `fire` 0–1 = flash
export const Cannon: React.FC<{ x: number; y: number; s?: number; fire?: number; big?: boolean }> = ({ x, y, s = 1, fire = 0, big = false }) => {
  const L = big ? 520 : 300;
  const R = big ? 70 : 42;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-L * 0.55} y={-40} width={L * 1.0} height={40} fill="#7a5232" stroke={INK} strokeWidth={SW} />
      <path d={`M ${-L * 0.5} ${-40 - R} L ${L * 0.5} ${-40 - R * 0.75} L ${L * 0.5} ${-40 + R * 0.05} L ${-L * 0.5} ${-40 + R * 0.3} Z`} fill="#b8862a" stroke={INK} strokeWidth={SW} />
      <ellipse cx={L * 0.5} cy={-40 - R * 0.35} rx={14} ry={R * 0.42} fill="#3a2a1a" stroke={INK} strokeWidth={4} />
      {[0.15, 0.35].map((k) => <line key={k} x1={-L * 0.5 + L * k} y1={-40 - R * 0.95} x2={-L * 0.5 + L * k} y2={-40 + R * 0.25} stroke="#8a5a12" strokeWidth={8} />)}
      {[-L * 0.35, L * 0.25].map((wx) => <circle key={wx} cx={wx} cy={-6} r={big ? 40 : 30} fill="#6a4426" stroke={INK} strokeWidth={5} />)}
      {fire > 0 && (
        <g opacity={fire}>
          <circle cx={L * 0.5 + 60} cy={-40 - R * 0.35} r={70 * fire + 20} fill="#ffb02e" />
          <circle cx={L * 0.5 + 50} cy={-40 - R * 0.35} r={40 * fire + 10} fill="#ffe27a" />
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- a small sailing ship / galley (faces +x)
export const Ship: React.FC<{ x: number; y: number; s?: number; sec?: number; flag?: string; sail?: string; oars?: boolean }> = ({ x, y, s = 1, sec = 0, flag = P.crimson, sail = "#f4ecd8", oars = false }) => {
  const bob = Math.sin(sec * 2) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`} strokeLinejoin="round">
      {oars && Array.from({ length: 7 }, (_, i) => <line key={i} x1={-170 + i * 52} y1={-40} x2={-190 + i * 52 + Math.sin(sec * 3 + i) * 14} y2={30} stroke="#6a4426" strokeWidth={6} />)}
      <path d="M -260 -90 L 260 -90 Q 230 0 150 10 L -170 10 Q -240 0 -260 -90 Z" fill="#8a5a32" stroke={INK} strokeWidth={SW} />
      <path d="M -250 -90 L 250 -90" stroke="#c89a5a" strokeWidth={10} />
      <line x1={0} y1={-90} x2={0} y2={-420} stroke="#5a3a22" strokeWidth={14} />
      <path d="M 0 -400 Q 160 -300 0 -150 Z" fill={sail} stroke={INK} strokeWidth={5} />
      <path d="M 0 -400 Q -120 -300 0 -170 Z" fill={shade(sail, -0.08)} stroke={INK} strokeWidth={5} />
      <path d="M 0 -420 L 70 -440 L 0 -455 Z" fill={flag} stroke={INK} strokeWidth={3} />
    </g>
  );
};

// ---------------------------------------------------------------- a round-towered fortress on a slope (Rumeli Hisari style)
export const RoundFort: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#c8b48e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -420 0 L -420 -160 L 420 -300 L 420 0 Z" fill={shade(c, -0.05)} stroke={INK} strokeWidth={SW} />
    {[[-420, -160, 110, 300], [0, -240, 140, 420], [400, -300, 120, 360]].map(([tx, ty, r, h], i) => (
      <g key={i}>
        <rect x={tx - r} y={ty - h + 150} width={r * 2} height={h} fill={c} stroke={INK} strokeWidth={SW} />
        <ellipse cx={tx} cy={ty - h + 150} rx={r} ry={24} fill={shade(c, 0.1)} stroke={INK} strokeWidth={SW} />
        <path d={`M ${tx - r - 6} ${ty - h + 150} L ${tx} ${ty - h + 40} L ${tx + r + 6} ${ty - h + 150} Z`} fill="#8f9cab" stroke={INK} strokeWidth={SW} />
        {[-0.5, 0, 0.5].map((k) => <rect key={k} x={tx + k * r - 8} y={ty - h + 230} width={16} height={36} rx={7} fill="#3a2a1a" />)}
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- flat illustrated map of Constantinople: the peninsula,
// the Golden Horn (north), the Bosphorus (east), the Sea of Marmara (south) and the triple land walls (west).
// Coordinates are a 1920×1080 drawing, not lon/lat (a schematic, like the reference's flat city plans).
export const CityMap: React.FC<{ walls?: number; chain?: number; children?: React.ReactNode }> = ({ walls = 1, chain = 0, children }) => (
  <g strokeLinejoin="round">
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4a86c8" />
    <path d="M -60 -60 L 1700 -60 L 1700 200 Q 1500 250 1200 330 Q 900 400 700 380 Q 450 360 300 300 L -60 260 Z" fill="#cdbf8a" stroke={INK} strokeWidth={5} />
    <path d="M 260 420 Q 600 470 900 450 Q 1200 430 1440 470 Q 1560 520 1560 640 Q 1520 800 1300 880 Q 900 960 500 900 Q 330 870 260 820 Z" fill="#e8d6a8" stroke={INK} strokeWidth={6} />
    <path d="M -60 360 Q 120 380 260 420 L 260 820 Q 120 860 -60 870 Z" fill="#cdbf8a" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M ${230 + k * 26} 410 L ${236 + k * 26} 840`} stroke={k === 2 ? "#8a6a3a" : "#5a4a3a"} strokeWidth={k === 2 ? 16 : 10} strokeDasharray={k === 0 ? "26 10" : undefined} opacity={walls} />
    ))}
    {chain > 0 && <path d="M 1500 470 Q 1560 400 1600 270" fill="none" stroke="#3a3a3a" strokeWidth={9} strokeDasharray="14 8" opacity={chain} />}
    <g fontFamily={TITLE} fontWeight={900} fill={INK} textAnchor="middle">
      <text x={900} y={690} fontSize={46}>CONSTANTINOPLE</text>
      <text x={1050} y={330} fontSize={30} fill="#fbfaf6">GOLDEN HORN</text>
      <text x={1760} y={520} fontSize={30} fill="#fbfaf6" transform="rotate(-70 1760 520)">BOSPHORUS</text>
      <text x={900} y={1020} fontSize={34} fill="#fbfaf6">SEA OF MARMARA</text>
      <text x={1340} y={190} fontSize={28}>GALATA</text>
    </g>
    {children}
  </g>
);

// ---------------------------------------------------------------- an ox (faces +x), walking when `gait` is set
export const Ox: React.FC<{ x: number; y: number; s?: number; gait?: number; c?: string }> = ({ x, y, s = 1, gait, c = "#8a6a4a" }) => {
  const sw = (k: number) => (gait === undefined ? 0 : Math.sin(gait + k) * 14);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {[[-80, 0], [70, Math.PI], [-60, Math.PI], [90, 0]].map(([lx, k], i) => (
        <path key={i} d={`M ${lx} -100 L ${lx + sw(k)} 0`} stroke={i < 2 ? shade(c, -0.25) : c} strokeWidth={20} />
      ))}
      <ellipse cx={0} cy={-140} rx={140} ry={62} fill={c} stroke={INK} strokeWidth={SW} />
      <path d="M -140 -150 Q -175 -120 -165 -70" fill="none" stroke={shade(c, -0.4)} strokeWidth={8} />
      <path d="M 120 -170 Q 170 -190 200 -150 Q 210 -110 175 -100 Q 140 -110 120 -130 Z" fill={c} stroke={INK} strokeWidth={SW} />
      <path d="M 165 -178 Q 150 -215 128 -220 M 185 -176 Q 205 -212 228 -214" fill="none" stroke="#f2ead2" strokeWidth={9} />
      <circle cx={182} cy={-150} r={5} fill={INK} />
      <rect x={80} y={-205} width={20} height={70} rx={6} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
    </g>
  );
};

// ---------------------------------------------------------------- a siege ladder leaning on a wall (from foot (x, y) to top)
export const Ladder: React.FC<{ x: number; y: number; h?: number; lean?: number }> = ({ x, y, h = 300, lean = 60 }) => (
  <g stroke="#7a5232" strokeWidth={8} strokeLinecap="round">
    <line x1={x} y1={y} x2={x + lean} y2={y - h} />
    <line x1={x + 40} y1={y} x2={x + lean + 40} y2={y - h} />
    {Array.from({ length: Math.floor(h / 40) }, (_, i) => {
      const k = (i + 0.5) / Math.floor(h / 40);
      return <line key={i} x1={x + lean * k} y1={y - h * k} x2={x + 40 + lean * k} y2={y - h * k} strokeWidth={6} />;
    })}
  </g>
);

// ---------------------------------------------------------------- a small neighbourhood mosque (dome + one minaret)
export const MiniMosque: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={150} y={-430} width={34} height={430} fill="#f6efe2" stroke={INK} strokeWidth={SW - 1} />
    <path d="M 148 -430 L 167 -520 L 186 -430 Z" fill="#8f9cab" stroke={INK} strokeWidth={4} />
    <rect x={-180} y={-200} width={300} height={200} fill="#efe0c0" stroke={INK} strokeWidth={SW} />
    <path d="M -150 -200 Q -150 -330 -30 -330 Q 90 -330 90 -200 Z" fill="#8f9cab" stroke={INK} strokeWidth={SW} />
    <path d="M -60 0 L -60 -110 Q -30 -150 0 -110 L 0 0 Z" fill="#4a3a5a" stroke={INK} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- a small synagogue (stone house, star of David window)
export const Synagogue: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-170} y={-260} width={340} height={260} fill="#e8d8b8" stroke={INK} strokeWidth={SW} />
    <path d="M -195 -260 L 0 -360 L 195 -260 Z" fill="#b8573e" stroke={INK} strokeWidth={SW} />
    <circle cx={0} cy={-190} r={46} fill="#cfe6f2" stroke={INK} strokeWidth={4} />
    <path d="M 0 -222 L 28 -174 L -28 -174 Z M 0 -158 L 28 -206 L -28 -206 Z" fill="none" stroke="#2a55b8" strokeWidth={5} />
    <path d="M -40 0 L -40 -100 Q 0 -140 40 -100 L 40 0 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- an Ottoman campaign tent (pavilion); `glow` = lamp inside
export const Tent: React.FC<{ x: number; y: number; s?: number; c?: string; glow?: number }> = ({ x, y, s = 1, c = "#c8302a", glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -260 0 L -230 -220 L 0 -330 L 230 -220 L 260 0 Z" fill={c} stroke={INK} strokeWidth={SW} />
    <path d="M -230 -220 L 230 -220" stroke={P.gold} strokeWidth={10} />
    {[-150, -50, 50, 150].map((sx) => <path key={sx} d={`M ${sx} -220 L ${sx * 1.1} 0`} stroke={shade(c, -0.25)} strokeWidth={4} />)}
    <path d="M -70 0 L -50 -170 Q 0 -200 50 -170 L 70 0 Z" fill={glow > 0 ? `rgba(255,214,110,${0.3 + 0.6 * glow})` : "#3a1a1a"} stroke={INK} strokeWidth={4} />
    <line x1={0} y1={-330} x2={0} y2={-400} stroke={P.goldDeep} strokeWidth={6} />
    <circle cx={0} cy={-406} r={10} fill={P.gold} stroke={INK} strokeWidth={3} />
  </g>
);
