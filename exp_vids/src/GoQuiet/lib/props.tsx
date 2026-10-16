// Story 05 reusable drawings (world or screen coords; all centred on (x, y) unless noted).
// Thin outlines (~2.2 px), stroke="none" on every <text>, palette from WhyIgnoring/lib/palette.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Brain, PAL } from "./cast";

export const RED = "#EF4444";
export const O = { stroke: PAL.ink, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const ease = (k: number) => k * k * (3 - 2 * k);

// Phone held in both hands (Toon `hold`; origin = between the hands).
export const HeldPhone: React.FC<{ readonly glow?: boolean }> = ({ glow = true }) => (
  <g stroke={PAL.ink} strokeWidth={1.6} strokeLinejoin="round">
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={glow ? PAL.skyLight : "#1c2238"} />
  </g>
);

// Paper label with bold text. `color` = text colour.
export const Tag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly s?: number;
  readonly size?: number;
  readonly color?: string;
  readonly fill?: string;
  readonly font?: string;
  readonly rot?: number;
  readonly opacity?: number;
}> = ({ x, y, text, s = 1, size = 36, color = PAL.navy, fill = PAL.paper, font = TITLE_FONT, rot = 0, opacity = 1 }) => {
  if (s < 0.01 || opacity <= 0) return null;
  const w = text.length * size * 0.56 + 56;
  const h = size * 1.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.28} fill={fill} {...O} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={font} fontSize={size} fill={color} stroke="none">
        {text}
      </text>
    </g>
  );
};

// Round ✓ / ✗ stamp (blue ✓ vs orange ✗: colour-blind friendlier, shape carries the meaning).
export const Mark: React.FC<{ readonly x: number; readonly y: number; readonly ok: boolean; readonly s?: number; readonly r?: number }> = ({ x, y, ok, s = 1, r = 34 }) => {
  if (s < 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={r} fill={ok ? PAL.blue : PAL.bad} {...O} />
      <path
        d={ok ? `M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.38}` : `M ${-r * 0.38} ${-r * 0.38} L ${r * 0.38} ${r * 0.38} M ${r * 0.38} ${-r * 0.38} L ${-r * 0.38} ${r * 0.38}`}
        fill="none"
        stroke={PAL.paper}
        strokeWidth={r * 0.24}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

// Translucent grey brick wall around a figure. Box: left x0, right x1, top y0, floor y1. `build` 0..1 lays rows bottom-up;
// `layers` 1..3 thickens it (extra outline rows). Drawn in front of the figure but see-through.
export const BrickWall: React.FC<{ readonly x0: number; readonly x1: number; readonly y0: number; readonly y1: number; readonly build: number; readonly layers?: number; readonly opacity?: number }> = ({
  x0,
  x1,
  y0,
  y1,
  build,
  layers = 1,
  opacity = 1,
}) => {
  if (build <= 0 || opacity <= 0) return null;
  const rowH = 46;
  const bw = 92;
  const rows = Math.ceil((y1 - y0) / rowH);
  const shown = build * rows;
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const k = Math.max(0, Math.min(1, shown - r));
    if (k <= 0) break;
    const y = y1 - (r + 1) * rowH;
    const off = r % 2 ? bw / 2 : 0;
    for (let x = x0 - off; x < x1; x += bw) {
      const bx = Math.max(x0, x);
      const ex = Math.min(x1, x + bw);
      if (ex - bx < 8) continue;
      out.push(<rect key={`${r}-${x}`} x={bx + 2} y={y + 2 - (1 - k) * 30} width={ex - bx - 4} height={rowH - 4} rx={5} opacity={k} />);
    }
  }
  return (
    <g opacity={opacity}>
      <g fill="#9aa3ad" fillOpacity={0.24 + 0.12 * (layers - 1)} stroke="#4f5865" strokeOpacity={0.85} strokeWidth={2.2 + (layers - 1) * 1.6}>
        {out}
      </g>
      {layers > 1 && <rect x={x0 - 14 * (layers - 1)} y={y0 - 14 * (layers - 1)} width={x1 - x0 + 28 * (layers - 1)} height={y1 - y0 + 14 * (layers - 1)} rx={12} fill="none" stroke="#4f5865" strokeWidth={3 * (layers - 1)} opacity={0.7} />}
    </g>
  );
};

// Thought bubble (cloud + trailing dots toward (tx, ty)).
export const Thought: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly tx: number; readonly ty: number; readonly s?: number; readonly children?: React.ReactNode; readonly fill?: string }> = ({
  x,
  y,
  w,
  h,
  tx,
  ty,
  s = 1,
  children,
  fill = PAL.paper,
}) => {
  if (s < 0.01) return null;
  const bumps = 9;
  let d = "";
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const px = Math.cos(a) * w * 0.5;
    const py = Math.sin(a) * h * 0.5;
    if (i === 0) d += `M ${px} ${py}`;
    else {
      const am = ((i - 0.5) / bumps) * Math.PI * 2;
      d += ` Q ${Math.cos(am) * w * 0.62} ${Math.sin(am) * h * 0.66} ${px} ${py}`;
    }
  }
  return (
    <g>
      {[0.25, 0.5].map((k, i) => (
        <circle key={k} cx={tx + (x - tx) * k} cy={ty + (y + h * 0.45 - ty) * k} r={(7 + i * 5) * s} fill={fill} {...O} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={d + " Z"} fill={fill} {...O} />
        {children}
      </g>
    </g>
  );
};

// Speech bubble (rounded box + tail to (tx, ty)), text centred.
export const Speech: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly tx: number; readonly ty: number; readonly s?: number; readonly size?: number; readonly fill?: string; readonly color?: string }> = ({
  x,
  y,
  text,
  tx,
  ty,
  s = 1,
  size = 34,
  fill = PAL.paper,
  color = PAL.ink,
}) => {
  if (s < 0.01) return null;
  const w = Math.max(110, text.length * size * 0.5 + 60);
  const h = size * 2;
  const bx = Math.max(-w / 2 + 20, Math.min(w / 2 - 20, (tx - x) * 0.5));
  // the speaker is beside the bubble (not below it): the tail leaves from the side edge
  const side = Math.abs(tx - x) > w / 2 && Math.abs(ty - y) < h * 1.6 ? Math.sign(tx - x) : 0;
  const ex = (side * w) / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {side ? (
        <path d={`M ${ex - side * 2} -12 L ${(tx - x) / s} ${(ty - y) / s} L ${ex - side * 2} 12 Z`} fill={fill} {...O} />
      ) : (
        <path d={`M ${bx - 16} ${h / 2 - 2} L ${(tx - x) / s} ${(ty - y) / s} L ${bx + 16} ${h / 2 - 2} Z`} fill={fill} {...O} />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.35} fill={fill} {...O} />
      {side ? (
        <path d={`M ${ex} -10 L ${ex} 10`} stroke={fill} strokeWidth={5} />
      ) : (
        <path d={`M ${bx - 14} ${h / 2} L ${bx + 14} ${h / 2}`} stroke={fill} strokeWidth={5} />
      )}
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={HAND_FONT} fontSize={size} fill={color} stroke="none">
        {text}
      </text>
    </g>
  );
};

// Pressure gauge with a red zone; v 0..1. Label below.
export const Gauge: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly s?: number; readonly label?: string }> = ({ x, y, v, s = 1, label }) => {
  if (s < 0.01) return null;
  const a = -1.3 + 2.6 * v;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-120} y={-110} width={240} height={label ? 200 : 150} rx={26} fill={PAL.paper} {...O} />
      <path d="M -80 10 A 80 80 0 0 1 80 10" fill="none" stroke={PAL.sky} strokeWidth={18} />
      <path d={`M ${Math.sin(0.6) * 80} ${10 - Math.cos(0.6) * 80} A 80 80 0 0 1 80 10`} fill="none" stroke={RED} strokeWidth={18} />
      <path d={`M 0 10 L ${Math.sin(a) * 66} ${10 - Math.cos(a) * 66}`} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" />
      <circle cx={0} cy={10} r={10} fill={PAL.ink} />
      {label && (
        <text x={0} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={v > 0.75 ? RED : PAL.navy} stroke="none">
          {label}
        </text>
      )}
    </g>
  );
};

// Inset "INSIDE" window with rising water and the Brain (screen or world coords). water 0..1.
export const FloodInset: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly water: number; readonly mood?: "worried" | "scared" | "shock"; readonly w?: number; readonly h?: number; readonly id: string }> = ({
  x,
  y,
  s,
  water,
  mood = "worried",
  w = 420,
  h = 320,
  id,
}) => {
  const f = useCurrentFrame();
  if (s < 0.01) return null;
  const top = h / 2 - 20 - water * (h - 60);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`fi-${id}`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} />
        </clipPath>
      </defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#e3f2f5" {...O} strokeWidth={3} />
      <g clipPath={`url(#fi-${id})`}>
        <Brain x={0} y={h / 2 - 16} scale={0.5} mood={mood} leftArm={150 + Math.sin(f * 0.4) * 10} rightArm={150 - Math.sin(f * 0.4) * 10} />
        <path d={`M ${-w / 2} ${top} Q ${-w / 4} ${top - 10 + Math.sin(f * 0.2) * 6} 0 ${top} T ${w / 2} ${top} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`} fill="#5fa8d3" opacity={0.78} {...O} />
        {water > 0.75 && <circle cx={20} cy={top - 20 - ((f * 2) % 50)} r={8} fill="none" stroke={PAL.paper} strokeWidth={3} />}
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="none" {...O} strokeWidth={3} />
      <rect x={-70} y={-h / 2 - 22} width={140} height={44} rx={14} fill="#2c3e57" {...O} />
      <text x={0} y={-h / 2 + 10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={PAL.paper} stroke="none">
        INSIDE
      </text>
    </g>
  );
};

// Heart-rate badge (heart + number).
export const HeartBadge: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly text: string; readonly hot?: boolean }> = ({ x, y, s = 1, text, hot = false }) => {
  const f = useCurrentFrame();
  if (s < 0.01) return null;
  const beat = 1 + 0.08 * Math.max(0, Math.sin(f * (hot ? 0.45 : 0.26)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-78} y={-62} width={156} height={124} rx={20} fill={hot ? "#fde3dc" : PAL.paper} {...O} />
      <path transform={`translate(0 -18) scale(${beat})`} d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={RED} {...O} />
      <text x={0} y={44} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={hot ? RED : PAL.navy} stroke="none">
        {text}
      </text>
    </g>
  );
};

// Padlock icon.
export const Padlock: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => {
  if (s < 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -22 -6 L -22 -30 Q -22 -54 0 -54 Q 22 -54 22 -30 L 22 -6" fill="none" stroke={PAL.ink} strokeWidth={12} />
      <path d="M -22 -6 L -22 -30 Q -22 -54 0 -54 Q 22 -54 22 -30 L 22 -6" fill="none" stroke="#b8b3be" strokeWidth={7} />
      <rect x={-36} y={-10} width={72} height={58} rx={12} fill={PAL.mustard} {...O} />
      <circle cx={0} cy={14} r={7} fill={PAL.ink} />
      <path d="M 0 16 L 0 32" stroke={PAL.ink} strokeWidth={5} />
    </g>
  );
};

// Stethoscope held by the Brain (origin = the hand; chest-piece hangs below).
export const Stethoscope: React.FC = () => (
  <g fill="none">
    <path d="M -6 -40 Q -30 -10 -10 20 Q 6 40 30 30" stroke={PAL.ink} strokeWidth={8} />
    <path d="M -6 -40 Q -30 -10 -10 20 Q 6 40 30 30" stroke={PAL.navy} strokeWidth={4} />
    <circle cx={34} cy={30} r={12} fill="#b8b3be" {...O} />
  </g>
);

// Icon card for roadmaps / choices: round icon + caption.
export const IconCard: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly title: string; readonly color: string; readonly children: React.ReactNode; readonly w?: number }> = ({ x, y, s, title, color, children, w = 330 }) => {
  if (s < 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-80} width={w} height={160} rx={24} fill={PAL.paper} {...O} strokeWidth={2.6} />
      <circle cx={-w / 2 + 70} cy={0} r={48} fill={color} {...O} />
      <g transform={`translate(${-w / 2 + 70} 0)`}>{children}</g>
      <text x={-w / 2 + 132} y={-10} fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
        {title.split("|")[0]}
      </text>
      {title.split("|")[1] && (
        <text x={-w / 2 + 132} y={28} fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
          {title.split("|")[1]}
        </text>
      )}
    </g>
  );
};

// Little icons for IconCard (drawn around 0,0 inside a 48-radius circle).
export const IconSwitch: React.FC<{ readonly on?: boolean }> = ({ on = false }) => (
  <g>
    <rect x={-18} y={-30} width={36} height={60} rx={8} fill={PAL.paper} {...O} />
    <rect x={-10} y={on ? -24 : 2} width={20} height={22} rx={4} fill={PAL.ink} />
  </g>
);
export const IconMask: React.FC = () => (
  <g>
    <path d="M -30 -18 Q 0 -30 30 -18 Q 32 20 0 32 Q -32 20 -30 -18 Z" fill={PAL.paper} {...O} />
    <path d="M -18 -4 L -6 -4 M 6 -4 L 18 -4 M -10 14 L 10 14" stroke={PAL.ink} strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const IconStopwatch: React.FC<{ readonly k?: number }> = ({ k = 0.3 }) => (
  <g>
    <rect x={-6} y={-38} width={12} height={10} rx={3} fill={PAL.ink} />
    <circle cx={0} cy={2} r={28} fill={PAL.paper} {...O} />
    <path d={`M 0 2 L ${Math.sin(k * Math.PI * 2) * 20} ${2 - Math.cos(k * Math.PI * 2) * 20}`} stroke={PAL.ink} strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const IconCrown: React.FC = () => (
  <g>
    <path d="M -28 16 L -30 -18 L -14 -2 L 0 -24 L 14 -2 L 30 -18 L 28 16 Z" fill={PAL.mustard} {...O} />
  </g>
);
export const IconShrug: React.FC = () => (
  <g fill="none" strokeLinecap="round">
    <circle cx={0} cy={-14} r={12} fill={PAL.paper} {...O} />
    <path d="M -34 -14 L -22 0 L 22 0 L 34 -14 M 0 0 L 0 26" stroke={PAL.ink} strokeWidth={5} />
  </g>
);

// Big chapter banner (screen coords).
export const ChapterBanner: React.FC<{ readonly text: string; readonly s: number; readonly y?: number; readonly color?: string }> = ({ text, s, y = 150, color = PAL.coral }) => {
  if (s < 0.01) return null;
  const w = text.length * 36 + 120;
  return (
    <g transform={`translate(960 ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-56} width={w} height={112} rx={30} fill={color} {...O} strokeWidth={3} />
      <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={PAL.paper} stroke="none">
        {text}
      </text>
    </g>
  );
};
