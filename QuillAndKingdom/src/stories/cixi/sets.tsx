// 12 Cixi — reusable sets and props (Bean style as 10 Taiping / 11 Manchukuo: thick ink outlines, bright flat colours,
// soft shading). Ground line ≈ 900 in a 1920×1080 frame unless a set says otherwise.
import React from "react";
import { P } from "../../branding/art";
import { shade } from "../../kit/Bean";

export const INK = "#1d1712";
export const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const RED = "#b8322a";
export const WALL = "#a8392e";
export const TILE = "#f2b632";
export const JADE = "#3f9a7a";
export const SILK = "#f6d65a";
export const CJK = "'Microsoft YaHei','SimHei','Noto Sans SC',sans-serif";

export const CxDefs: React.FC = () => (
  <defs>
    <linearGradient id="cxDay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4fa8ec" />
      <stop offset="1" stopColor="#d4f0fc" />
    </linearGradient>
    <linearGradient id="cxDusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f08a4a" />
      <stop offset="1" stopColor="#ffd9a0" />
    </linearGradient>
    <linearGradient id="cxNight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#151b3e" />
      <stop offset="1" stopColor="#3a427c" />
    </linearGradient>
    <linearGradient id="cxSmoke" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5a4a48" />
      <stop offset="1" stopColor="#d08a5a" />
    </linearGradient>
    <linearGradient id="cxHall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7a2a22" />
      <stop offset="1" stopColor="#b8463a" />
    </linearGradient>
    <linearGradient id="cxLab" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#dfeaf2" />
      <stop offset="1" stopColor="#aac4d6" />
    </linearGradient>
    <linearGradient id="cxSilk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" stopOpacity={0.78} />
      <stop offset="1" stopColor="#f2c43a" stopOpacity={0.7} />
    </linearGradient>
    <linearGradient id="cxWater" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5fb6d8" />
      <stop offset="1" stopColor="#2f7aa8" />
    </linearGradient>
    <radialGradient id="cxGlow">
      <stop offset="0" stopColor="#ffe9a0" stopOpacity={0.9} />
      <stop offset="1" stopColor="#ffbe3c" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="cxLamp">
      <stop offset="0" stopColor="#ffd77a" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
    </radialGradient>
  </defs>
);

export const Sky: React.FC<{ id?: "cxDay" | "cxDusk" | "cxNight" | "cxSmoke" | "cxLab" | "cxHall" }> = ({ id = "cxDay" }) => (
  <rect x={-60} y={-60} width={2040} height={1200} fill={`url(#${id})`} />
);
export const Ground: React.FC<{ y?: number; c?: string; line?: boolean }> = ({ y = 900, c = "#d9c9a0", line = true }) => (
  <rect x={-60} y={y} width={2040} height={1200 - y} fill={c} stroke={line ? INK : "none"} strokeWidth={5} />
);
/** courtyard paving: big stone slabs in perspective-free rows */
export const Paving: React.FC<{ y?: number; c?: string }> = ({ y = 880, c = "#d8d0bf" }) => (
  <g>
    <rect x={-60} y={y} width={2040} height={1200 - y} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, r) => (
      <line key={r} x1={-60} y1={y + 40 + r * 55} x2={1980} y2={y + 40 + r * 55} stroke={shade(c, -0.12)} strokeWidth={3} />
    ))}
    {Array.from({ length: 16 }, (_, i) => (
      <line key={i} x1={i * 130 + ((i % 2) * 40)} y1={y} x2={i * 130 + ((i % 2) * 40)} y2={1100} stroke={shade(c, -0.1)} strokeWidth={2.5} />
    ))}
  </g>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#fbfdff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M -120 30 Q -130 -10 -84 -14 Q -70 -60 -20 -50 Q 10 -84 56 -54 Q 110 -60 112 -10 Q 140 6 124 30 Z" fill={c} />
  </g>
);
export const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#4f9a4a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <rect x={-10} y={-120} width={20} height={120} fill="#7a4a22" />
    <circle cx={0} cy={-170} r={70} fill={c} />
    <circle cx={-46} cy={-130} r={44} fill={shade(c, -0.08)} />
    <circle cx={48} cy={-132} r={46} fill={shade(c, 0.08)} />
  </g>
);
export const Pine: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#2f6f4a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <rect x={-9} y={-70} width={18} height={70} fill="#6a3e1e" />
    <path d="M 0 -300 L 70 -190 L 40 -190 L 92 -100 L 52 -100 L 110 -60 L -110 -60 L -52 -100 L -92 -100 L -40 -190 L -70 -190 Z" fill={c} />
  </g>
);

// ---------- palace architecture ----------
/** crimson palace wall with a yellow-tiled cap, from x0 to x1, top at y, foot at y + h */
export const PalaceWall: React.FC<{ y: number; h?: number; x0?: number; x1?: number }> = ({ y, h = 300, x0 = -60, x1 = 1980 }) => (
  <g {...S}>
    <rect x={x0} y={y} width={x1 - x0} height={h} fill={WALL} />
    <rect x={x0} y={y} width={x1 - x0} height={h} fill="url(#cxWallShade)" stroke="none" opacity={0} />
    <path d={`M ${x0 - 20} ${y + 6} L ${x0} ${y - 30} L ${x1} ${y - 30} L ${x1 + 20} ${y + 6} Z`} fill={TILE} />
    {Array.from({ length: Math.ceil((x1 - x0) / 46) }, (_, i) => (
      <line key={i} x1={x0 + i * 46} y1={y - 28} x2={x0 + i * 46 - 6} y2={y + 4} stroke={shade(TILE, -0.3)} strokeWidth={3} />
    ))}
    <rect x={x0} y={y + h - 26} width={x1 - x0} height={26} fill="#c9c2b0" />
  </g>
);

/** a palace hall façade (feet of the terrace at y): marble terrace, red columns, golden double-eave roof */
export const Hall: React.FC<{ x: number; y: number; s?: number; w?: number; roof?: string; doors?: boolean }> = ({ x, y, s = 1, w = 760, roof = TILE, doors = true }) => {
  const hw = w / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      {/* marble terrace with balustrade */}
      <rect x={-hw - 70} y={-90} width={w + 140} height={90} fill="#efeadc" />
      {Array.from({ length: Math.floor((w + 140) / 40) }, (_, i) => (
        <rect key={i} x={-hw - 66 + i * 40} y={-120} width={10} height={30} fill="#efeadc" strokeWidth={3} />
      ))}
      <line x1={-hw - 70} y1={-112} x2={hw + 70} y2={-112} strokeWidth={4} />
      {/* body */}
      <rect x={-hw} y={-370} width={w} height={280} fill="#c0392b" />
      {Array.from({ length: 7 }, (_, i) => {
        const cx = -hw + 30 + (i * (w - 60)) / 6;
        return <rect key={i} x={cx - 16} y={-370} width={32} height={280} fill="#9e2a20" />;
      })}
      {doors &&
        Array.from({ length: 5 }, (_, i) => {
          const cx = -hw + 30 + ((i + 0.5) * (w - 60)) / 6 + (w - 60) / 12;
          return (
            <g key={i}>
              <rect x={cx - 38} y={-330} width={76} height={240} fill="#d8a24a" strokeWidth={4} />
              {[0, 1, 2, 3].map((k) => <line key={k} x1={cx - 38} y1={-300 + k * 50} x2={cx + 38} y2={-300 + k * 50} strokeWidth={2.5} />)}
              <line x1={cx} y1={-330} x2={cx} y2={-90} strokeWidth={3} />
            </g>
          );
        })}
      {/* beams + double roof */}
      <rect x={-hw - 20} y={-410} width={w + 40} height={44} fill={JADE} />
      <path d={`M ${-hw - 30} -404 L ${hw + 30} -404`} stroke={P.gold} strokeWidth={6} />
      <path d={`M ${-hw - 150} -400 Q ${-hw - 60} -420 ${-hw + 20} -480 L ${hw - 20} -480 Q ${hw + 60} -420 ${hw + 150} -400 Z`} fill={roof} />
      <rect x={-hw + 40} y={-520} width={w - 80} height={42} fill="#c0392b" />
      <path d={`M ${-hw - 60} -512 Q ${-hw + 20} -530 ${-hw + 90} -600 L ${hw - 90} -600 Q ${hw - 20} -530 ${hw + 60} -512 Z`} fill={roof} />
      <rect x={-hw + 80} y={-614} width={w - 160} height={18} rx={6} fill={shade(roof, -0.2)} />
      {[-1, 1].map((sd) => (
        <path key={sd} d={`M ${sd * (hw - 80)} -612 q ${sd * 20} -30 ${sd * 6} -44`} fill="none" strokeWidth={7} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={-hw - 100 + (i * (w + 200)) / 11} y1={-404} x2={-hw - 60 + (i * (w + 120)) / 11} y2={-470} stroke={shade(roof, -0.25)} strokeWidth={3} />
      ))}
    </g>
  );
};

/** the north gate of the Forbidden City (Gate of Divine Prowess): a red wall block with an arch, a hall on top; feet at y */
export const Gate: React.FC<{ x: number; y: number; s?: number; open?: number; label?: string }> = ({ x, y, s = 1, open = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-420} y={-330} width={840} height={330} fill={WALL} />
    <rect x={-420} y={-30} width={840} height={30} fill="#c9c2b0" />
    <path d="M -90 0 L -90 -170 Q 0 -260 90 -170 L 90 0 Z" fill="#2a1d14" />
    {/* doors swing open (open = 1 fully open) */}
    <path d={`M -90 0 L -90 -170 Q -45 -228 0 -236 L ${-90 + 90 * (1 - open)} 0 Z`} fill="#b8322a" opacity={1 - open * 0.85} />
    <path d={`M 90 0 L 90 -170 Q 45 -228 0 -236 L ${90 - 90 * (1 - open)} 0 Z`} fill="#b8322a" opacity={1 - open * 0.85} />
    <Hall x={0} y={-330} s={0.7} w={620} doors={false} />
    {label && (
      <g>
        <rect x={-90} y={-318} width={180} height={52} rx={6} fill={JADE} />
        <text x={0} y={-281} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={34} fill={P.goldLight} stroke="none">{label}</text>
      </g>
    )}
  </g>
);

/** an interior backdrop: red columns, painted beams, a gold-and-red floor; `lamp` adds two lanterns */
export const Interior: React.FC<{ lamp?: boolean; dim?: number }> = ({ lamp = true, dim = 0 }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill="url(#cxHall)" />
    <rect x={-60} y={-60} width={2040} height={150} fill={JADE} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 22 }, (_, i) => (
      <g key={i}>
        <circle cx={i * 96} cy={30} r={24} fill={P.gold} stroke={INK} strokeWidth={3} />
        <circle cx={i * 96} cy={30} r={10} fill="#2a55b8" stroke="none" />
      </g>
    ))}
    <rect x={-60} y={88} width={2040} height={16} fill={P.gold} stroke={INK} strokeWidth={4} />
    {[60, 520, 1400, 1860].map((x) => (
      <g key={x}>
        <rect x={x - 34} y={100} width={68} height={820} fill="#9e2a20" stroke={INK} strokeWidth={5} />
        <rect x={x - 22} y={100} width={10} height={820} fill="#fff" opacity={0.12} />
      </g>
    ))}
    <rect x={-60} y={900} width={2040} height={300} fill="#6f5a48" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 16 }, (_, i) => (
      <rect key={i} x={i * 130 - 40} y={900} width={130} height={200} fill={i % 2 ? "#7a6450" : "#6a5442"} stroke="none" />
    ))}
    {lamp &&
      [300, 1620].map((x) => (
        <g key={x}>
          <circle cx={x} cy={300} r={140} fill="url(#cxLamp)" />
          <line x1={x} y1={104} x2={x} y2={250} stroke={INK} strokeWidth={4} />
          <ellipse cx={x} cy={300} rx={44} ry={56} fill="#e8442e" stroke={INK} strokeWidth={4} />
          <rect x={x - 30} y={240} width={60} height={12} fill={P.gold} stroke={INK} strokeWidth={3} />
          <rect x={x - 30} y={348} width={60} height={12} fill={P.gold} stroke={INK} strokeWidth={3} />
        </g>
      ))}
    {dim > 0 && <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={dim} />}
  </g>
);

/** a dragon throne on a stepped dais; seat at about y − 250·s */
export const Throne: React.FC<{ x: number; y: number; s?: number; screen?: boolean }> = ({ x, y, s = 1, screen = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {screen && (
      <g>
        <rect x={-300} y={-640} width={600} height={500} fill="#c99a2e" />
        {[-200, 0, 200].map((xx) => <rect key={xx} x={xx - 90} y={-610} width={180} height={440} fill="#e0b44a" strokeWidth={3} />)}
        {[-200, 0, 200].map((xx) => <path key={xx} d={`M ${xx - 50} -420 q 50 -80 100 0 q -50 60 -100 0`} fill="none" stroke="#a87a1e" strokeWidth={5} />)}
      </g>
    )}
    <rect x={-260} y={-60} width={520} height={60} fill="#efeadc" />
    <rect x={-200} y={-120} width={400} height={60} fill="#efeadc" />
    <path d="M -130 -120 L -130 -330 Q -130 -360 -100 -360 L 100 -360 Q 130 -360 130 -330 L 130 -120 Z" fill={P.gold} />
    <rect x={-100} y={-250} width={200} height={40} fill={shade(P.gold, -0.15)} />
    <rect x={-150} y={-260} width={40} height={140} fill={shade(P.gold, -0.08)} />
    <rect x={110} y={-260} width={40} height={140} fill={shade(P.gold, -0.08)} />
    <circle cx={0} cy={-310} r={24} fill={P.crimson} />
  </g>
);

/** the yellow silk screen ("behind the curtain"): translucent, gently swaying; x0..x1 at y top, height h; `up` raises it (0–1) */
export const Curtain: React.FC<{ x0: number; x1: number; y?: number; h?: number; sec?: number; up?: number }> = ({ x0, x1, y = 110, h = 640, sec = 0, up = 0 }) => {
  const hh = h * (1 - up);
  const n = Math.max(4, Math.round((x1 - x0) / 70));
  return (
    <g>
      <rect x={x0 - 20} y={y - 18} width={x1 - x0 + 40} height={26} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} />
      <path
        d={`M ${x0} ${y} L ${x1} ${y} L ${x1 + Math.sin(sec * 1.1) * 8} ${y + hh} ` +
          Array.from({ length: n }, (_, i) => {
            const xx = x1 - ((i + 1) * (x1 - x0)) / n;
            return `Q ${xx + (x1 - x0) / n / 2} ${y + hh + 16} ${xx + Math.sin(sec * 1.1 + i) * 8} ${y + hh}`;
          }).join(" ") + " Z"}
        fill="url(#cxSilk)"
        stroke={shade(SILK, -0.35)}
        strokeWidth={4}
      />
      {Array.from({ length: n - 1 }, (_, i) => {
        const xx = x0 + ((i + 1) * (x1 - x0)) / n;
        return <line key={i} x1={xx} y1={y} x2={xx + Math.sin(sec * 1.1 + i) * 8} y2={y + hh} stroke={shade(SILK, -0.25)} strokeWidth={3} opacity={0.7} />;
      })}
    </g>
  );
};

export const Desk: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 360, c = "#7a2a1e" }) => (
  <g {...S}>
    <rect x={x - w / 2} y={y - 160} width={w} height={34} rx={6} fill={c} />
    <rect x={x - w / 2 + 20} y={y - 126} width={26} height={126} fill={shade(c, -0.2)} />
    <rect x={x + w / 2 - 46} y={y - 126} width={26} height={126} fill={shade(c, -0.2)} />
    <rect x={x - w / 2 + 46} y={y - 126} width={w - 92} height={30} fill={shade(c, -0.1)} />
  </g>
);
/** a stack of folded memorials (accordion books) on a surface at y */
export const Memorials: React.FC<{ x: number; y: number; n?: number; c?: string }> = ({ x, y, n = 4, c = "#f3e6c4" }) => (
  <g {...S} strokeWidth={3.5}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i}>
        <rect x={x - 46 + (i % 2) * 6} y={y - 16 - i * 16} width={92} height={16} fill={c} />
        <rect x={x - 46 + (i % 2) * 6} y={y - 16 - i * 16} width={16} height={16} fill={P.crimson} />
      </g>
    ))}
  </g>
);
/** a square seal stone (top view of the face) with characters */
export const SealStone: React.FC<{ x: number; y: number; s?: number; text: string; c?: string; knob?: string }> = ({ x, y, s = 1, text, c = "#e9ddb8", knob = JADE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-70} y={-150} width={140} height={110} rx={10} fill={knob} />
    <path d="M -40 -150 Q 0 -210 40 -150 Z" fill={shade(knob, 0.2)} />
    <rect x={-80} y={-40} width={160} height={40} rx={6} fill={c} />
    <text x={0} y={-8} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={26} fill={P.crimson} stroke="none">{text}</text>
  </g>
);
/** a red seal impression on paper */
export const SealMark: React.FC<{ x: number; y: number; s?: number; text: string; k?: number; rot?: number }> = ({ x, y, s = 1, text, k = 1, rot = -4 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (0.8 + 0.2 * k)})`} opacity={k}>
      <rect x={-56} y={-56} width={112} height={112} rx={8} fill="none" stroke={P.crimson} strokeWidth={9} />
      <text x={0} y={14} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={text.length > 2 ? 34 : 48} fill={P.crimson}>{text}</text>
    </g>
  );
/** an edict / scroll sheet (paper) with ink lines; x,y = centre */
export const Edict: React.FC<{ x: number; y: number; w?: number; h?: number; lines?: number; c?: string; title?: string }> = ({ x, y, w = 420, h = 280, lines = 6, c = "#f7ecc8", title }) => (
  <g {...S}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill={c} />
    <rect x={x - w / 2 - 16} y={y - h / 2 - 10} width={16} height={h + 20} rx={6} fill="#8a5a2b" />
    <rect x={x + w / 2} y={y - h / 2 - 10} width={16} height={h + 20} rx={6} fill="#8a5a2b" />
    {title && (
      <text x={x} y={y - h / 2 + 44} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK} stroke="none">{title}</text>
    )}
    {Array.from({ length: lines }, (_, i) => (
      <line key={i} x1={x - w / 2 + 40} y1={y - h / 2 + (title ? 80 : 40) + i * ((h - (title ? 110 : 70)) / Math.max(1, lines - 1))} x2={x + w / 2 - 40 - (i % 3) * 40} y2={y - h / 2 + (title ? 80 : 40) + i * ((h - (title ? 110 : 70)) / Math.max(1, lines - 1))} stroke="#5a4a3a" strokeWidth={4} />
    ))}
  </g>
);

// ---------- water, gardens ----------
export const Lake: React.FC<{ y: number; sec?: number; c?: string; h?: number }> = ({ y, sec = 0, c, h = 400 }) => (
  <g>
    <rect x={-60} y={y} width={2040} height={h} fill={c ?? "url(#cxWater)"} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 14 }, (_, i) => {
      const xx = ((i * 157 + sec * 30) % 2100) - 80;
      const yy = y + 30 + (i % 4) * 34;
      return <path key={i} d={`M ${xx} ${yy} q 20 -10 40 0 q 20 10 40 0`} fill="none" stroke="#e6f6ff" strokeWidth={4} opacity={0.7} />;
    })}
  </g>
);
export const Lotus: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={3.5}>
    <ellipse cx={0} cy={6} rx={46} ry={12} fill="#4f9a4a" />
    {[-30, -12, 0, 12, 30].map((a) => <path key={a} d="M 0 0 Q -12 -30 0 -46 Q 12 -30 0 0 Z" fill="#f7a8c0" transform={`rotate(${a})`} />)}
  </g>
);
/** a small pavilion on a stone base (Yingtai island); feet at y */
export const Pavilion: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-200} y={-50} width={400} height={50} fill="#d8d0bf" />
    {[-150, -50, 50, 150].map((xx) => <rect key={xx} x={xx - 12} y={-250} width={24} height={200} fill="#b8322a" />)}
    <rect x={-170} y={-270} width={340} height={30} fill={JADE} />
    <path d="M -260 -256 Q -170 -270 -110 -340 L 110 -340 Q 170 -270 260 -256 Z" fill={TILE} />
    <circle cx={0} cy={-356} r={14} fill={P.gold} />
  </g>
);
/** a wooden bridge from x0 to x1 at deck height y; `gone` (0–1) = how much of it has been taken away (from the island end) */
export const Bridge: React.FC<{ x0: number; x1: number; y: number; gone?: number }> = ({ x0, x1, y, gone = 0 }) => {
  const end = x1 - (x1 - x0) * gone;
  return (
    <g {...S}>
      <rect x={x0} y={y - 18} width={Math.max(0, end - x0)} height={22} fill="#9a6a3a" />
      {Array.from({ length: Math.floor((end - x0) / 70) }, (_, i) => (
        <g key={i}>
          <rect x={x0 + 20 + i * 70} y={y} width={12} height={60} fill="#7a4a22" />
          <rect x={x0 + 20 + i * 70} y={y - 58} width={8} height={40} fill="#7a4a22" />
        </g>
      ))}
      {end - x0 > 10 && <line x1={x0} y1={y - 56} x2={end} y2={y - 56} strokeWidth={6} />}
    </g>
  );
};

/** the Marble Boat: stone hull, two-storey pavilion, paddle wheel; waterline at y */
export const MarbleBoat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -420 -10 L -380 -120 L 380 -120 L 440 -40 L 400 20 L -400 20 Z" fill="#e9e4d6" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-360 + i * 90} y1={-110} x2={-370 + i * 90} y2={14} stroke="#c9c2b0" strokeWidth={3} />)}
    <rect x={-330} y={-300} width={600} height={180} fill="#f2eee2" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-300 + i * 96} -130 L ${-300 + i * 96} -230 Q ${-262 + i * 96} -276 ${-224 + i * 96} -230 L ${-224 + i * 96} -130`} fill="#7fb0d0" strokeWidth={4} />)}
    <rect x={-280} y={-430} width={500} height={130} fill="#f2eee2" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-256 + i * 96} -310 L ${-256 + i * 96} -380 Q ${-224 + i * 96} -416 ${-192 + i * 96} -380 L ${-192 + i * 96} -310`} fill="#7fb0d0" strokeWidth={4} />)}
    <path d="M -310 -430 Q -40 -470 250 -430 L 230 -460 Q -40 -500 -290 -460 Z" fill="#b9c4c9" />
    {/* paddle wheel */}
    <circle cx={330} cy={-120} r={90} fill="#d8d0bf" />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return <line key={i} x1={330} y1={-120} x2={330 + Math.cos(a) * 86} y2={-120 + Math.sin(a) * 86} strokeWidth={4} />;
    })}
    <circle cx={330} cy={-120} r={18} fill="#b9b2a0" />
  </g>
);

/** a steam ironclad (side view), bow toward `facing`; waterline at y */
export const Ironclad: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; hull?: string; flag?: "qing" | "jp" | "none"; smoke?: number; sec?: number }> = ({
  x, y, s = 1, facing = 1, hull = "#3c4048", flag = "qing", smoke = 1, sec = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...S}>
    {smoke > 0 &&
      [0, 1, 2].map((k) => (
        <circle key={k} cx={-60 + k * 120 - 40 - ((sec * 20 + k * 30) % 60)} cy={-330 - k * 10 - ((sec * 14) % 30)} r={40 + k * 8} fill="#8a8a90" stroke="none" opacity={0.5 * smoke} />
      ))}
    <path d="M -380 -40 L -360 20 L 330 20 L 420 -70 L -380 -70 Z" fill={hull} />
    <rect x={-380} y={-74} width={800} height={10} fill="#a8322a" stroke="none" />
    <rect x={-220} y={-160} width={360} height={90} fill="#c9c2b0" />
    <rect x={-120} y={-300} width={44} height={140} fill="#3a3a3e" />
    <rect x={20} y={-290} width={44} height={130} fill="#3a3a3e" />
    <rect x={-124} y={-300} width={52} height={14} fill="#c9a24a" />
    <rect x={16} y={-290} width={52} height={14} fill="#c9a24a" />
    <circle cx={-280} cy={-110} r={40} fill="#5a5e66" />
    <rect x={-280} y={-118} width={110} height={14} fill="#2a2a2e" transform="rotate(-6 -280 -110)" />
    <circle cx={260} cy={-110} r={40} fill="#5a5e66" />
    <rect x={260} y={-118} width={110} height={14} fill="#2a2a2e" />
    <line x1={-200} y1={-160} x2={-200} y2={-380} strokeWidth={6} />
    {flag === "qing" && (
      <g>
        <path d="M -200 -380 L -100 -360 L -200 -330 Z" fill={P.goldLight} />
        <circle cx={-170} cy={-358} r={7} fill={P.crimson} strokeWidth={2} />
      </g>
    )}
    {flag === "jp" && (
      <g>
        <rect x={-200} y={-380} width={90} height={56} fill="#fbfaf6" />
        <circle cx={-155} cy={-352} r={14} fill={P.crimson} strokeWidth={2} />
      </g>
    )}
  </g>
);

/** a covered mule cart; wheel rests at y; `sec` turns the wheel + walks the mule */
export const MuleCart: React.FC<{ x: number; y: number; s?: number; sec?: number; facing?: 1 | -1 }> = ({ x, y, s = 1, sec = 0, facing = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...S}>
    {/* mule */}
    {[0, 1, 2, 3].map((k) => {
      const sw = Math.sin(sec * 6 + k * Math.PI * 0.5) * 12;
      return <line key={k} x1={-330 + k * 28} y1={-70} x2={-336 + k * 28 + sw} y2={0} strokeWidth={9} />;
    })}
    <ellipse cx={-290} cy={-110} rx={80} ry={46} fill="#8a6a4a" />
    <path d="M -360 -130 L -420 -200 L -440 -160 L -380 -110 Z" fill="#8a6a4a" />
    <path d="M -420 -200 L -416 -250 L -400 -205 Z M -406 -200 L -396 -246 L -388 -200 Z" fill="#8a6a4a" strokeWidth={4} />
    <circle cx={-424} cy={-182} r={5} fill={INK} stroke="none" />
    <line x1={-220} y1={-110} x2={-110} y2={-130} strokeWidth={8} />
    {/* cart */}
    <rect x={-120} y={-200} width={260} height={90} fill="#6a4a2a" />
    <path d="M -130 -200 Q 10 -330 150 -200 Z" fill="#2f5a8a" />
    <circle cx={10} cy={-60} r={60} fill="#8a5a2b" />
    {Array.from({ length: 6 }, (_, i) => {
      const a = sec * 4 + (i * Math.PI) / 3;
      return <line key={i} x1={10} y1={-60} x2={10 + Math.cos(a) * 56} y2={-60 + Math.sin(a) * 56} strokeWidth={4} />;
    })}
  </g>
);

/** a yellow imperial sedan chair carried on poles (bearers drawn separately); base at y */
export const Sedan: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = SILK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <line x1={-300} y1={-200} x2={300} y2={-200} strokeWidth={10} stroke="#7a4a22" />
    <rect x={-110} y={-380} width={220} height={210} rx={10} fill={c} />
    <rect x={-60} y={-330} width={120} height={110} fill={shade(c, -0.25)} />
    <path d="M -140 -380 Q 0 -450 140 -380 Z" fill={P.crimson} />
    <circle cx={0} cy={-436} r={14} fill={P.gold} />
  </g>
);

/** a big lacquered coffin with a yellow pall; base at y */
export const Coffin: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -280 0 L -260 -150 L 280 -170 L 300 0 Z" fill="#5a1e16" />
    <g transform={`translate(${open * 60} ${-open * 80}) rotate(${open * 14} 300 -170)`}>
      <path d="M -270 -150 Q 0 -230 290 -170 L 280 -150 Q 0 -200 -262 -132 Z" fill="#6e261c" />
      {open === 0 && <path d="M -200 -170 Q 0 -230 220 -180 L 200 -120 Q 0 -160 -190 -110 Z" fill={SILK} opacity={0.95} />}
    </g>
  </g>
);

/** a 1900s bellows camera on a tripod; base at y */
export const Camera: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; flash?: number }> = ({ x, y, s = 1, facing = 1, flash = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...S}>
    {[-50, 0, 50].map((dx) => <line key={dx} x1={0} y1={-260} x2={dx * 1.6} y2={0} strokeWidth={7} stroke="#7a4a22" />)}
    <rect x={-80} y={-360} width={90} height={110} fill="#7a4a22" />
    <path d="M 10 -350 L 110 -330 L 110 -280 L 10 -260 Z" fill="#2a2522" />
    <rect x={110} y={-336} width={34} height={60} fill="#a8822e" />
    <circle cx={146} cy={-306} r={16} fill="#2a3a4a" />
    <rect x={-80} y={-360} width={90} height={110} fill="none" />
    <path d="M -120 -364 L -80 -364 L -80 -250 L -120 -250 Z" fill="#2a2522" />
    {flash > 0 && <circle cx={160} cy={-306} r={80 * flash} fill="#fff8d0" stroke="none" opacity={0.85 * flash} />}
  </g>
);

// ---------- the 2008 lab ----------
export const LabBench: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-420} y={-190} width={840} height={30} fill="#e6eef2" />
    <rect x={-400} y={-160} width={30} height={160} fill="#9aa8b2" />
    <rect x={370} y={-160} width={30} height={160} fill="#9aa8b2" />
    {/* the spectrometer: a box with a screen and a sample door */}
    <rect x={-360} y={-430} width={380} height={240} rx={10} fill="#cfd8de" />
    <rect x={-330} y={-400} width={200} height={130} fill="#1e2a3a" />
    <path d={`M -322 -300 L -290 -300 L -270 -${310 + 0} L -250 -300 L -200 ${-300 - 70 * (0.5 + 0.5 * Math.sin(sec * 3))} L -190 -300 L -140 -300`} fill="none" stroke="#5ff0a0" strokeWidth={4} />
    <rect x={-100} y={-400} width={90} height={110} rx={6} fill="#b8c4cc" />
    <circle cx={-55} cy={-345} r={18} fill="#e8b84a" />
    {[-320, -270, -220].map((xx, i) => <circle key={xx} cx={xx} cy={-230} r={10} fill={["#5ff0a0", "#f7bd2f", "#e44"][i]} />)}
    {/* glassware */}
    <path d="M 130 -190 L 150 -300 L 150 -360 L 190 -360 L 190 -300 L 210 -190 Z" fill="#cfe8f4" />
    <path d="M 140 -230 L 200 -230 L 210 -190 L 130 -190 Z" fill="#8ad0e8" stroke="none" />
    <rect x={260} y={-300} width={40} height={110} fill="#cfe8f4" />
    <rect x={320} y={-280} width={40} height={90} fill="#cfe8f4" />
  </g>
);
/** a hair strand on a glass slide (top view): a long wavy line; `hi` = the spike segment glows red (0–1) */
export const Slide: React.FC<{ x: number; y: number; s?: number; hi?: number }> = ({ x, y, s = 1, hi = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-360} y={-70} width={720} height={140} rx={8} fill="#e8f4fa" fillOpacity={0.9} />
    <rect x={-360} y={-70} width={110} height={140} fill="#f2f2ea" />
    <path d="M -230 10 Q -150 -20 -70 10 Q 10 40 90 10 Q 170 -20 250 10 Q 290 24 330 6" fill="none" stroke="#3a2a1e" strokeWidth={6} />
    {hi > 0 && <path d="M -70 10 Q 10 40 90 10" fill="none" stroke="#ff3a2e" strokeWidth={14} opacity={hi} />}
  </g>
);
/** a simple chart frame with a baseline and a spike (k = 0–1 how far it has drawn) */
export const SpikeChart: React.FC<{ x: number; y: number; w?: number; h?: number; k?: number; label?: string }> = ({ x, y, w = 700, h = 380, k = 1, label }) => {
  const pts: [number, number][] = [];
  const N = 60;
  for (let i = 0; i <= N * k; i++) {
    const u = i / N;
    const spike = Math.exp(-Math.pow((u - 0.62) / 0.035, 2));
    pts.push([x - w / 2 + 40 + u * (w - 80), y + h / 2 - 40 - (0.05 + 0.02 * Math.sin(u * 40)) * (h - 80) - spike * (h - 110)]);
  }
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
      <line x1={x - w / 2 + 40} y1={y + h / 2 - 40} x2={x + w / 2 - 30} y2={y + h / 2 - 40} stroke={INK} strokeWidth={4} />
      <line x1={x - w / 2 + 40} y1={y + h / 2 - 40} x2={x - w / 2 + 40} y2={y - h / 2 + 30} stroke={INK} strokeWidth={4} />
      <line x1={x - w / 2 + 40} y1={y + h / 2 - 40 - 0.07 * (h - 80)} x2={x + w / 2 - 30} y2={y + h / 2 - 40 - 0.07 * (h - 80)} stroke="#5aa86a" strokeWidth={3} strokeDasharray="10 8" />
      {pts.length > 1 && <path d={"M " + pts.map((p) => p.join(" ")).join(" L ")} fill="none" stroke={P.crimson} strokeWidth={6} strokeLinejoin="round" />}
      {label && (
        <text x={x - w / 2 + 60} y={y - h / 2 + 50} fontFamily="Cinzel, serif" fontWeight={900} fontSize={26} fill={INK}>{label}</text>
      )}
    </g>
  );
};

// ---------- the tomb ----------
/** an underground vault: stone arch tunnel with a marble door pair; `blown` (0–1) shatters the doors */
export const Vault: React.FC<{ blown?: number; dark?: number }> = ({ blown = 0, dark = 0.35 }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4a4a50" />
    <path d="M 260 1100 L 260 380 Q 960 -40 1660 380 L 1660 1100 Z" fill="#8a8a8e" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${300 + i * 0} ${1100 - i * 0} `} fill="none" />)}
    <path d="M 420 1100 L 420 440 Q 960 110 1500 440 L 1500 1100 Z" fill="#2a2a2e" />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${960 + sd * 260 + sd * blown * 140} ${720 + blown * 200}) rotate(${sd * blown * 28})`}>
        <rect x={-240} y={-300} width={480} height={600} fill="#e6e1d4" />
        {[-150, -50, 50, 150].map((yy) => [-150, -50, 50, 150].map((xx) => <circle key={`${xx}${yy}`} cx={xx} cy={yy} r={14} fill="#cfc8b6" strokeWidth={3} />))}
      </g>
    ))}
    <rect x={-60} y={940} width={2040} height={200} fill="#5a5a5e" />
    {dark > 0 && <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={dark} stroke="none" />}
  </g>
);

export const Flames: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4].map((k) => {
      const h = 160 + 60 * Math.sin(sec * 7 + k * 1.7);
      const xx = -100 + k * 50;
      return <path key={k} d={`M ${xx - 40} 0 Q ${xx - 30} ${-h * 0.6} ${xx} ${-h} Q ${xx + 30} ${-h * 0.6} ${xx + 40} 0 Z`} fill={k % 2 ? "#ffb02e" : "#f2542d"} stroke={INK} strokeWidth={4} />;
    })}
    {[0, 1, 2].map((k) => <path key={k} d={`M ${-50 + k * 50 - 18} 0 Q ${-50 + k * 50} ${-80 - 20 * Math.sin(sec * 9 + k)} ${-50 + k * 50 + 18} 0 Z`} fill="#ffe27a" />)}
  </g>
);
export const Smoke: React.FC<{ x: number; y: number; s?: number; sec?: number; c?: string }> = ({ x, y, s = 1, sec = 0, c = "#5a5250" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.75}>
    {[0, 1, 2, 3].map((k) => {
      const u = (sec * 0.25 + k * 0.25) % 1;
      return <circle key={k} cx={Math.sin(k * 2 + sec) * 30} cy={-u * 500} r={60 + u * 90} fill={c} />;
    })}
  </g>
);
