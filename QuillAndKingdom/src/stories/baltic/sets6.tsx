// 16 Baltic Fleet — the battle: rangefinder, shells cut open, the plan view of the two lines (parts 12–14).
import React from "react";
import { P } from "../../branding/art";
import { NUM, TITLE } from "../../kit/ui";
import { INK } from "./ships";

const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** a coincidence rangefinder: a long tube on a pedestal (foot at y), eyepiece in the middle */
export const Rangefinder: React.FC<{ x: number; y: number; s?: number; turn?: number }> = ({ x, y, s = 1, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -60 0 L -24 -36 L -18 -250 L 18 -250 L 24 -36 L 60 0 Z" fill="#6a6e78" />
    <g transform={`rotate(${turn} 0 -280)`}>
      <rect x={-300} y={-312} width={600} height={64} rx={26} fill="#c9a24a" />
      {[-250, 250].map((k) => <g key={k}><rect x={k - 40} y={-322} width={80} height={84} rx={12} fill="#8a6a3a" /><circle cx={k} cy={-280} r={22} fill="#bfe6ff" /></g>)}
      <rect x={-46} y={-324} width={92} height={88} rx={10} fill="#8a6a3a" /><circle cx={-64} cy={-280} r={20} fill="#2a2a30" />
    </g>
  </g>
);

/** what the operator sees: a round field cut in two halves; `off` = how far the two halves of the mast disagree */
export const SplitView: React.FC<{ x: number; y: number; r?: number; off: number; sec?: number }> = ({ x, y, r = 210, off }) => {
  const id = `sv${React.useId().replace(/:/g, "")}`;
  const ship = <g {...S}><path d="M -170 60 L 170 60 L 150 96 L -150 96 Z" fill="#26262c" /><rect x={-60} y={10} width={130} height={50} fill="#e9e2cf" /><rect x={-40} y={-60} width={34} height={72} fill="#e3b54a" /><rect x={26} y={-60} width={34} height={72} fill="#e3b54a" /><path d="M 96 60 L 96 -130 M 66 -90 L 126 -90" strokeWidth={9} fill="none" /></g>;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 24} fill="#2a2a30" stroke={INK} strokeWidth={6} />
      <clipPath id={`${id}a`}><path d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 Z`} /></clipPath><clipPath id={`${id}b`}><path d={`M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0 Z`} /></clipPath>
      {(["a", "b"] as const).map((k, i) => <g key={k} clipPath={`url(#${id}${k})`}><rect x={-r} y={-r} width={r * 2} height={r * 2} fill="#cfeaf8" /><rect x={-r} y={78} width={r * 2} height={r} fill="#2f7fc1" /><g transform={`translate(${(i ? 1 : -1) * off * 0.5} 0)`}>{ship}</g></g>)}
      <line x1={-r} y1={0} x2={r} y2={0} stroke={INK} strokeWidth={5} /><circle r={r} fill="none" stroke={P.gold} strokeWidth={9} />
    </g>
  );
};

/** a big shell cut open, nose to the right, centre at (x, y). `wall` = steel thickness (px), `fill` = the explosive */
export const ShellCut: React.FC<{ x: number; y: number; s?: number; wall: number; fill: string; fuse: "nose" | "base"; body?: string; glow?: number; solid?: boolean }> = ({ x, y, s = 1, wall, fill, fuse, body = "#8e99a5", glow = 0, solid = false }) => {
  const shell = (w: number) => `M ${-380 + w} ${-130 + w} L ${120} ${-130 + w} Q ${330 - w * 1.2} ${-110 + w} ${430 - w * 2.3} 0 Q ${330 - w * 1.2} ${110 - w} 120 ${130 - w} L ${-380 + w} ${130 - w} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={7}>
      {glow > 0 && <path d={shell(-22)} fill="#ff9a2e" opacity={0.45 * glow} stroke="none" />}
      <path d={shell(0)} fill={body} />
      {!solid && <path d={shell(wall)} fill={fill} strokeWidth={5} />}
      {!solid && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-300 + wall + ((i * 97) % Math.max(60, 520 - wall * 3))} cy={((i * 53) % Math.max(20, 170 - wall * 2)) - Math.max(10, 85 - wall)} r={5} fill={INK} opacity={0.25} stroke="none" />)}
      <rect x={-340} y={-140} width={44} height={280} rx={6} fill="#d8883a" />
      {fuse === "nose" ? <g><path d="M 392 -34 L 470 -18 L 470 18 L 392 34 Z" fill="#d8ad48" /><path d="M 330 0 L 392 0" strokeWidth={12} /></g> : <g><rect x={-420} y={-34} width={56} height={68} fill="#d8ad48" /><path d="M -364 0 L -300 0" strokeWidth={12} /></g>}
    </g>
  );
};
/** a pointer line from a label to a part */
export const Lead: React.FC<{ a: [number, number]; b: [number, number]; o?: number }> = ({ a, b, o = 1 }) => <g opacity={o}><path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={INK} strokeWidth={6} fill="none" /><circle cx={b[0]} cy={b[1]} r={11} fill={P.crimson} stroke={INK} strokeWidth={4} /></g>;

// ---------------------------------------------------------------- the battle seen from above
/** the sea from above: deep blue with a faint grid and wave strokes */
export const PlanSea: React.FC<{ sec?: number }> = ({ sec = 0 }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#2a72ae" />
    {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={i * 200} y1={-60} x2={i * 200} y2={1140} stroke="#3f88c4" strokeWidth={3} />)}
    {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1={-60} y1={i * 200} x2={1980} y2={i * 200} stroke="#3f88c4" strokeWidth={3} />)}
    {Array.from({ length: 40 }, (_, i) => { const x = (i * 283) % 1920, y = (i * 167) % 1080; return <path key={i} d={`M ${x} ${y} q 14 ${-8 - 3 * Math.sin(sec * 2 + i)} 28 0 t 28 0`} fill="none" stroke="#6fb0de" strokeWidth={4} strokeLinecap="round" opacity={0.7} />; })}
    <g transform="translate(1820 130)" {...S}><path d="M 0 -64 L 20 10 L 0 -4 L -20 10 Z" fill={P.crimson} /><text y={48} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.cream} stroke="none">N</text></g>
  </g>
);
/** a warship from above, bow towards `a` degrees (0 = right); wake behind it */
export const TopShip: React.FC<{ x: number; y: number; a: number; s?: number; navy: "ru" | "jp"; hi?: boolean; wake?: boolean; hit?: number }> = ({ x, y, a, s = 1, navy, hi = false, wake = true, hit = 0 }) => {
  const c = navy === "ru" ? "#26262c" : "#8a93a0", d = navy === "ru" ? "#e3b54a" : "#dfe3e8";
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S} strokeWidth={4}>
      {wake && <path d="M -70 -8 Q -120 -22 -170 -30 M -70 8 Q -120 22 -170 30" fill="none" stroke="#dff0fa" strokeWidth={6} opacity={0.7} />}
      {hi && <ellipse rx={104} ry={44} fill="none" stroke={P.gold} strokeWidth={8} />}
      <path d="M 78 0 Q 40 -22 -40 -22 Q -74 -18 -74 0 Q -74 18 -40 22 Q 40 22 78 0 Z" fill={c} />
      <circle cx={-14} r={8} fill={d} strokeWidth={3} /><circle cx={10} r={8} fill={d} strokeWidth={3} />
      {[40, -46].map((k) => <g key={k}><circle cx={k} r={11} fill={navy === "ru" ? "#4a4a52" : "#5c6470"} strokeWidth={3} /><line x1={k} y1={0} x2={k + (k > 0 ? 24 : -24)} y2={0} strokeWidth={6} /></g>)}
      {hit > 0 && <path d="M 0 -44 L 10 -16 L 38 -24 L 20 0 L 40 22 L 10 16 L 0 44 L -10 16 L -38 24 L -20 0 L -38 -24 L -10 -16 Z" fill="#ff9a2e" stroke="#d8481f" opacity={hit} />}
    </g>
  );
};
/** a point on a polyline at distance d (extrapolates before the start), with its heading */
export const along = (pts: [number, number][], d: number): { x: number; y: number; a: number } => {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0);
    if (d <= L || i === pts.length - 2) { const k = d / L; return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k, a: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI }; }
    d -= L;
  }
  return { x: pts[0][0], y: pts[0][1], a: 0 };
};
/** a white label on the plan */
export const PlanText: React.FC<{ x: number; y: number; text: string; size?: number; c?: string; o?: number }> = ({ x, y, text, size = 40, c = "#fff", o = 1 }) => <text x={x} y={y} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={c} stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={o}>{text}</text>;
/** a distance line with a label between two points on one height */
export const DistLine: React.FC<{ x0: number; x1: number; y: number; k: number; text?: string }> = ({ x0, x1, y, k, text }) => {
  const xe = x0 + (x1 - x0) * k;
  return (
    <g {...S} opacity={k > 0 ? 1 : 0}>
      <path d={`M ${x0} ${y - 30} L ${x0} ${y + 30} M ${x0} ${y} L ${xe} ${y} M ${xe} ${y - 30} L ${xe} ${y + 30}`} stroke={INK} strokeWidth={15} fill="none" /><path d={`M ${x0} ${y - 30} L ${x0} ${y + 30} M ${x0} ${y} L ${xe} ${y} M ${xe} ${y - 30} L ${xe} ${y + 30}`} stroke={P.gold} strokeWidth={7} fill="none" />
      {text && k > 0.95 && <text x={(x0 + x1) / 2} y={y - 26} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={64} fill={P.cream} stroke={INK} strokeWidth={10} paintOrder="stroke">{text}</text>}
    </g>
  );
};

/** a head bandage for a Bean standing at (x, y) with scale s (hat="none") */
export const Bandage: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={5}>
    <path d="M -80 -336 Q -84 -402 0 -404 Q 84 -402 80 -336 Q 0 -366 -80 -336 Z" fill="#fbfaf6" />
    <path d="M -74 -366 Q 0 -394 76 -360 M -64 -384 Q 10 -400 66 -384" fill="none" stroke="#cfc8b8" strokeWidth={4} />
    <circle cx={34} cy={-374} r={11} fill="#dc3b33" stroke="none" />
  </g>
);
