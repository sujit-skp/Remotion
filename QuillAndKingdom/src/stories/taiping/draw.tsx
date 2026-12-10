// 10 Taiping — pieces for the hand-built "draw" shots: camera stage, chips/tags, timing helpers and the sets.
// Every figure in a scene does something (user, 2026-12-10): walk, carry, kneel, write, hammer, point, run…
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import type { Ctx } from "../../kit/film";
import { CAST } from "./cast";
import { beats, words } from "./kit";

export const INK = "#1d1712";
export const CJK = "'Microsoft YaHei','SimHei','Noto Sans SC',sans-serif";
export type Look = Omit<BeanProps, "x" | "y">;
export const look = (k: keyof typeof CAST): Look => {
  const { name: _n, role: _r, ...l } = CAST[k];
  return l;
};

// ---------------------------------------------------------------- timing
/** absolute voice time (s) of word `w` of beat `b` */
export const wt = (b: number, w = 0) => words[beats[b].w0 + w][0];
const nw = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
/** absolute voice time (s) of the `nth` word in beat `b` that starts with `word` (case/punctuation ignored) */
export const wf = (b: number, word: string, nth = 0) => {
  const end = b + 1 < beats.length ? beats[b + 1].w0 : words.length;
  let n = 0;
  for (let i = beats[b].w0; i < end; i++) if (nw(String(words[i][2] ?? "")).startsWith(nw(word)) && n++ === nth) return words[i][0];
  throw new Error(`wf: "${word}" not in beat ${b}`);
};
const sm = (x: number) => x * x * (3 - 2 * x);
/** 0→1 over `d` seconds from absolute time `a` (smoothstep) */
export const ramp = (now: number, a: number, d = 0.5) => sm(Math.min(1, Math.max(0, (now - a) / d)));
/** a value swinging a↔b with period `p` seconds */
export const osc = (sec: number, p: number, a: number, b: number, ph = 0) => a + (b - a) * (0.5 - 0.5 * Math.cos((2 * Math.PI * sec) / p + ph));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** a pop-in scale (overshoot) starting at absolute time a */
export const popIn = (now: number, a: number) => {
  const x = Math.min(1, Math.max(0, (now - a) / 0.35));
  return x <= 0 ? 0 : x * (1 + 0.15 * Math.sin(x * Math.PI));
};

// ---------------------------------------------------------------- stage + overlays
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="tpSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5fb4ef" />
      <stop offset="1" stopColor="#cdeefc" />
    </linearGradient>
    <linearGradient id="tpShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0.18} />
      <stop offset="0.3" stopColor="#000" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="tpGlow">
      <stop offset="0" stopColor="#fff2b0" stopOpacity={0.95} />
      <stop offset="1" stopColor="#f7bd2f" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tpLamp">
      <stop offset="0" stopColor="#ffd77a" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tpVig" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.6" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.3} />
    </radialGradient>
  </defs>
);

/** 1920×1080 svg with a slow camera push (zoom z0→z1 about `focus`) over the shot */
export const Stage: React.FC<{ c: Ctx; z0?: number; z1?: number; focus?: [number, number]; pan?: [number, number]; children: React.ReactNode; over?: React.ReactNode; vig?: boolean }> = ({
  c,
  z0 = 1,
  z1 = 1.06,
  focus = [960, 540],
  pan = [0, 0],
  children,
  over,
  vig = true,
}) => {
  const k = sm(c.t);
  const z = lerp(z0, z1, k);
  const [fx, fy] = focus;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Defs />
        <g transform={`translate(${fx + pan[0] * k} ${fy + pan[1] * k}) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g>
        {vig && <rect width={1920} height={1080} fill="url(#tpVig)" />}
        {over}
      </svg>
    </AbsoluteFill>
  );
};

/** place/date chip, top-left */
export const Chip: React.FC<{ text: string; o?: number }> = ({ text, o = 1 }) => (
  <g opacity={o}>
    <rect x={60} y={50} width={text.length * 22.5 + 64} height={62} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
    <text x={92} y={93} fontFamily={TITLE} fontWeight={900} fontSize={31} fill={INK}>
      {text}
    </text>
  </g>
);

/** small label (never on a head: put it at body level or above a hat with room) */
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; dark?: boolean; size?: number }> = ({ x, y, text, o = 1, dark = true, size = 26 }) => {
  if (o <= 0) return null;
  const w = text.length * size * 0.8 + 40;
  const cx = Math.min(1880 - w / 2, Math.max(40 + w / 2, x));
  return (
    <g opacity={o} transform={`translate(${cx} ${y}) scale(${0.85 + 0.15 * o})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.55} rx={9} fill={dark ? INK : P.cream} stroke={dark ? P.goldLight : INK} strokeWidth={3} />
      <text x={0} y={size * 0.22} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={dark ? P.goldLight : INK}>
        {text}
      </text>
    </g>
  );
};

export const Shadow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <ellipse cx={x} cy={y} rx={88 * s} ry={14 * s} fill="#000" opacity={0.2} />;

/** a Bean with its ground shadow */
export const Fig: React.FC<Look & { x: number; y: number }> = (p) => (
  <g>
    {p.pose !== "sit" && <Shadow x={p.x} y={p.y} s={p.scale ?? 1} />}
    <Bean {...p} />
  </g>
);

// ---------------------------------------------------------------- set pieces
export const Brick: React.FC<{ x: number; y: number; w: number; h: number; c: string; line: string; bw?: number; bh?: number }> = ({ x, y, w, h, c, line, bw = 90, bh = 44 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.ceil(h / bh) }, (_, r) => (
      <g key={r}>
        <line x1={x} y1={y + r * bh} x2={x + w} y2={y + r * bh} stroke={line} strokeWidth={3} />
        {Array.from({ length: Math.ceil(w / bw) + 1 }, (_, i) => {
          const xx = x + i * bw - (r % 2) * (bw / 2);
          return xx > x && xx < x + w ? <line key={i} x1={xx} y1={y + r * bh} x2={xx} y2={Math.min(y + h, y + (r + 1) * bh)} stroke={line} strokeWidth={3} /> : null;
        })}
      </g>
    ))}
  </g>
);

/** the Nanjing wall seen from outside: crenellated top at `top`, face down to `foot` */
export const CityWall: React.FC<{ top: number; foot: number }> = ({ top, foot }) => (
  <g>
    <Brick x={-20} y={top} w={1960} h={foot - top} c="#8f949c" line="#737880" bw={110} bh={52} />
    <rect x={-20} y={top} width={1960} height={foot - top} fill="url(#tpShade)" />
    {Array.from({ length: 21 }, (_, i) => (
      <rect key={i} x={i * 96 - 20} y={top - 54} width={60} height={56} fill="#9aa0a8" stroke={INK} strokeWidth={5} />
    ))}
  </g>
);

/** a yellow Taiping banner on a pole; `wave` = phase */
export const Banner: React.FC<{ x: number; y: number; h: number; text: string; wave: number; dir?: 1 | -1; s?: number }> = ({ x, y, h, text, wave, dir = 1, s = 1 }) => {
  const w = 150 * s;
  const fl = 14 * s * Math.sin(wave);
  return (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <line x1={x} y1={y} x2={x} y2={y - h} stroke="#6b3f1e" strokeWidth={10 * s} />
      <path d={`M ${x} ${y - h + 10} Q ${x + dir * w * 0.5} ${y - h + 10 + fl} ${x + dir * w} ${y - h + 20} L ${x + dir * (w - 10)} ${y - h + 210 * s} Q ${x + dir * w * 0.5} ${y - h + 200 * s - fl} ${x} ${y - h + 200 * s} Z`} fill={P.gold} />
      {Array.from(text).map((ch, i) => (
        <text key={i} x={x + dir * w * 0.5} y={y - h + (78 + i * 72) * s} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={58 * s} fill={P.crimson} stroke="none">
          {ch}
        </text>
      ))}
    </g>
  );
};

/** a south-China shophouse (ground line 780) */
export const Shophouse: React.FC<{ x: number; w: number; h: number; wall: string; sign: string; lantern?: number }> = ({ x, w, h, wall, sign, lantern }) => {
  const g = 780;
  const top = g - h;
  return (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={x} y={top} width={w} height={h} fill={wall} />
      <rect x={x} y={top} width={w} height={h} fill="url(#tpShade)" stroke="none" />
      <path d={`M ${x - 40} ${top + 6} Q ${x - 20} ${top - 6} ${x - 10} ${top - 40} L ${x + w + 10} ${top - 40} Q ${x + w + 20} ${top - 6} ${x + w + 40} ${top + 6} Q ${x + w / 2} ${top - 14} ${x - 40} ${top + 6} Z`} fill="#3d4a5c" />
      {Array.from({ length: Math.floor(w / 26) }, (_, i) => (
        <line key={i} x1={x + 10 + i * 26} y1={top - 34} x2={x + 6 + i * 26} y2={top - 2} stroke="#2a3340" strokeWidth={3} />
      ))}
      <rect x={x + w * 0.18} y={top + h * 0.42} width={w * 0.64} height={h * 0.58} fill="#7a4a26" />
      <rect x={x + w * 0.22} y={top + h * 0.46} width={w * 0.56} height={h * 0.54} fill="#3a2414" />
      <rect x={x + w * 0.3} y={top + 30} width={w * 0.4} height={h * 0.3} rx={6} fill="#7a1f1a" />
      <text x={x + w / 2} y={top + 30 + h * 0.15 + 18} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={Math.min(46, w * 0.15)} fill={P.gold} stroke="none">
        {sign}
      </text>
      {lantern !== undefined && (
        <g transform={`rotate(${4 * Math.sin(lantern)} ${x + w - 30} ${top + 4})`}>
          <line x1={x + w - 30} y1={top + 4} x2={x + w - 30} y2={top + 40} strokeWidth={3} />
          <ellipse cx={x + w - 30} cy={top + 74} rx={26} ry={34} fill={P.crimson} />
          <ellipse cx={x + w - 30} cy={top + 74} rx={10} ry={34} fill="none" stroke="#8f1f18" strokeWidth={3} />
          <rect x={x + w - 42} y={top + 106} width={24} height={10} fill={P.gold} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

export const Clouds: React.FC<{ sec: number }> = ({ sec }) => (
  <g fill="#fff" opacity={0.9}>
    {[
      [180, 150],
      [1500, 110],
      [900, 190],
    ].map(([cx, cy], i) => {
      const x = ((cx + sec * (8 + i * 3)) % 2200) - 140;
      return (
        <g key={cx}>
          <ellipse cx={x} cy={cy} rx={110} ry={34} />
          <ellipse cx={x + 60} cy={cy - 20} rx={70} ry={34} />
        </g>
      );
    })}
  </g>
);

/** wooden keg stack (powder) with its front at (x, y) */
export const Kegs: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 3 }) => (
  <g stroke={INK} strokeWidth={4.5}>
    {Array.from({ length: n }, (_, r) =>
      Array.from({ length: n - r + 1 }, (_, i) => {
        const kx = x + i * 92 + r * 46;
        const ky = y - r * 92;
        return (
          <g key={`${r}${i}`}>
            <path d={`M ${kx - 40} ${ky - 84} Q ${kx - 50} ${ky - 42} ${kx - 40} ${ky} L ${kx + 40} ${ky} Q ${kx + 50} ${ky - 42} ${kx + 40} ${ky - 84} Z`} fill={(r + i) % 2 ? "#a06636" : "#8f5a2e"} />
            <path d={`M ${kx - 45} ${ky - 64} L ${kx + 45} ${ky - 64} M ${kx - 45} ${ky - 20} L ${kx + 45} ${ky - 20}`} fill="none" stroke="#3a3a3a" strokeWidth={6} />
          </g>
        );
      }),
    )}
  </g>
);

/** the mine tunnel in cross-section: the wall above ground, earth, a timbered tunnel (floor 900) */
export const Tunnel: React.FC<{ sec: number; lampFlicker?: boolean }> = ({ sec }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#4a3424" />
    {/* the wall's foundation above */}
    <Brick x={-20} y={-20} w={1960} h={290} c="#7b8088" line="#62666d" bw={120} bh={58} />
    <rect x={-20} y={262} width={1960} height={22} fill="#5c4632" stroke={INK} strokeWidth={4} />
    {/* earth texture */}
    {Array.from({ length: 40 }, (_, i) => (
      <ellipse key={i} cx={(i * 211) % 1920} cy={320 + ((i * 97) % 180)} rx={14 + (i % 4) * 6} ry={6 + (i % 3) * 3} fill="#5a412c" />
    ))}
    {/* tunnel */}
    <path d="M -20 470 Q 960 440 1940 470 L 1940 920 L -20 920 Z" fill="#2a1d14" stroke={INK} strokeWidth={6} />
    <rect x={-20} y={900} width={1960} height={200} fill="#3d2b1d" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={60 + i * 300} y={470} width={28} height={432} fill="#8a5a2b" />
        <rect x={30 + i * 300} y={462} width={250} height={26} fill="#9a6a34" />
      </g>
    ))}
    {/* lanterns */}
    {[300, 900, 1500].map((lx, i) => (
      <g key={lx}>
        <circle cx={lx} cy={560} r={210 + 10 * Math.sin(sec * 7 + i)} fill="url(#tpLamp)" />
        <line x1={lx} y1={488} x2={lx} y2={520} stroke={INK} strokeWidth={3} />
        <rect x={lx - 16} y={520} width={32} height={46} rx={6} fill="#ffcf5a" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/** a fuse along the tunnel floor from x0 to x1 (y), burnt up to `burn` (0–1) with sparks at the flame */
export const Fuse: React.FC<{ x0: number; x1: number; y: number; burn: number; sec: number }> = ({ x0, x1, y, burn, sec }) => {
  const bx = x0 + (x1 - x0) * burn;
  return (
    <g>
      <path d={`M ${bx} ${y} L ${x1} ${y}`} stroke="#d9c38a" strokeWidth={6} />
      {burn > 0 && <path d={`M ${x0} ${y} L ${bx} ${y}`} stroke="#3a3a3a" strokeWidth={4} strokeDasharray="6 10" />}
      {burn > 0 && burn < 1 && (
        <g>
          <circle cx={bx} cy={y} r={34 + 6 * Math.sin(sec * 40)} fill="url(#tpGlow)" />
          {Array.from({ length: 9 }, (_, i) => {
            const a = i * 0.7 + sec * 23;
            const r = 14 + ((i * 13 + Math.floor(sec * 30)) % 26);
            return <line key={i} x1={bx} y1={y} x2={bx + Math.cos(a) * r} y2={y - Math.abs(Math.sin(a)) * r} stroke={i % 2 ? "#ffe27a" : "#ff8a2e"} strokeWidth={4} strokeLinecap="round" />;
          })}
          <circle cx={bx} cy={y} r={8} fill="#fff6c9" />
        </g>
      )}
    </g>
  );
};

/** a Confucian tablet (孔子) that can crack */
export const Tablet: React.FC<{ x: number; y: number; crack: number; s?: number }> = ({ x, y, crack, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <g transform={`translate(${-crack * 30} ${crack * 20}) rotate(${-crack * 10})`}>
      <path d="M -70 0 L -70 -260 Q -70 -300 0 -300 L 0 0 Z" fill="#c8323a" />
      <text x={-34} y={-180} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.gold} stroke="none">
        孔
      </text>
    </g>
    <g transform={`translate(${crack * 30} ${crack * 26}) rotate(${crack * 12})`}>
      <path d="M 0 0 L 0 -300 Q 70 -300 70 -260 L 70 0 Z" fill="#b82c34" />
      <text x={34} y={-100} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.gold} stroke="none">
        子
      </text>
    </g>
    <rect x={-96} y={0} width={192} height={36} fill="#6b3f1e" />
  </g>
);

/** a red exam-result stamp "FAILED" with its year */
export const Stamp: React.FC<{ x: number; y: number; year: string; text: string; k: number; color?: string; rot?: number }> = ({ x, y, year, text, k, color = P.crimson, rot = -8 }) => {
  if (k <= 0) return null;
  const s = 1 + (1 - Math.min(1, k)) * 1.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-130} y={-48} width={260} height={96} rx={10} fill="none" stroke={color} strokeWidth={9} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={color}>
        {text}
      </text>
      <text x={0} y={34} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={color}>
        {year}
      </text>
    </g>
  );
};

/** a parchment panel with a border */
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; fill?: string; children?: React.ReactNode; clip?: string }> = ({ x, y, w, h, fill = P.cream, children, clip }) => (
  <g>
    <defs>
      {clip && (
        <clipPath id={clip}>
          <rect x={x} y={y} width={w} height={h} rx={14} />
        </clipPath>
      )}
    </defs>
    <rect x={x + 10} y={y + 12} width={w} height={h} rx={14} fill="#000" opacity={0.25} />
    <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} />
    <g clipPath={clip ? `url(#${clip})` : undefined}>{children}</g>
    <rect x={x} y={y} width={w} height={h} rx={14} fill="none" stroke={INK} strokeWidth={6} />
  </g>
);

/** flames (animated) along a base */
export const Flames: React.FC<{ x: number; y: number; w: number; h: number; sec: number }> = ({ x, y, w, h, sec }) => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {Array.from({ length: Math.max(3, Math.round(w / 60)) }, (_, i) => {
      const fx = x + (i + 0.5) * (w / Math.max(3, Math.round(w / 60)));
      const fh = h * (0.7 + 0.3 * Math.sin(sec * 9 + i * 1.7));
      return (
        <g key={i}>
          <path d={`M ${fx - 34} ${y} Q ${fx - 40} ${y - fh * 0.5} ${fx} ${y - fh} Q ${fx + 40} ${y - fh * 0.5} ${fx + 34} ${y} Z`} fill="#ff7a2e" />
          <path d={`M ${fx - 16} ${y} Q ${fx - 20} ${y - fh * 0.3} ${fx} ${y - fh * 0.6} Q ${fx + 20} ${y - fh * 0.3} ${fx + 16} ${y} Z`} fill="#ffe27a" strokeWidth={2} />
        </g>
      );
    })}
  </g>
);

/** the exam stalls in cross-section: rows of open cells, a candidate writing in each */
export const ExamCells: React.FC<{ sec: number; rows?: number; cols?: number; s?: number }> = ({ sec, rows = 3, cols = 7, s = 0.5 }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#d9a46a" />
    {Array.from({ length: rows }, (_, r) => (
      <g key={r}>
        <path d={`M -40 ${150 + r * 300} L 1960 ${150 + r * 300} L 1960 ${110 + r * 300} L -40 ${110 + r * 300} Z`} fill="#3d4a5c" stroke={INK} strokeWidth={5} />
        {Array.from({ length: cols }, (_, i) => {
          const cx = 140 + i * (1640 / (cols - 1));
          const cy = 420 + r * 300;
          return (
            <g key={i}>
              <rect x={cx - 110} y={cy - 270} width={220} height={270} fill="#a9774a" stroke={INK} strokeWidth={5} />
              <rect x={cx - 96} y={cy - 256} width={192} height={256} fill="#5e3c22" stroke={INK} strokeWidth={3} />
              <rect x={cx - 100} y={cy - 90} width={200} height={16} fill="#c9935a" stroke={INK} strokeWidth={3} />
              <Bean x={cx - 10} y={cy - 2} scale={s} outfit="gown" coat={["#6f86b8", "#8a7aa8", "#6aa088", "#a8826a"][(r + i) % 4]} hair="queue" pose="sit" lean={18} nod={10} mood="worried" rightArm={osc(sec + i * 0.37 + r, 0.9 + ((i + r) % 3) * 0.2, 55, 75)} holdR="brush" />
              <rect x={cx - 60} y={cy - 98} width={90} height={10} fill="#fbf3dc" stroke={INK} strokeWidth={2} />
            </g>
          );
        })}
      </g>
    ))}
  </g>
);

// ================================================================ Part 2+ (chapter 1 onward): hands, village, school, exam
const LONGO = ["gown", "dragon", "king", "official", "deel"];
/** where a Bean's hand is in scene coordinates (for things drawn outside the Bean: a baby, a coin pouch, an inkstone) */
export const hand = (f: Look & { x: number; y: number }, side: 1 | -1, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  const s = f.scale ?? 1;
  const fc = f.facing ?? 1;
  const bottom = LONGO.includes(f.outfit ?? "peasant") ? -58 : -104;
  const lift = f.pose === "kneel" ? 74 : f.pose === "sit" ? 52 : 0;
  let hx = side * (54 + Math.sin(a) * 96);
  let hy = -205 + Math.cos(a) * 96;
  const L = ((f.lean ?? 0) * Math.PI) / 180;
  if (L) {
    const dy = hy - bottom;
    [hx, hy] = [hx * Math.cos(L) - dy * Math.sin(L), bottom + hx * Math.sin(L) + dy * Math.cos(L)];
  }
  return [f.x + fc * s * hx, f.y + s * (hy + lift)];
};

/** south-China hill country: sky, layered green hills, a few mud-brick houses; ground from `g` down */
export const Village: React.FC<{ sec: number; g?: number; night?: boolean; houses?: boolean }> = ({ sec, g = 800, night = false, houses = true }) => (
  <g>
    <rect width={1920} height={1080} fill={night ? "#1c2448" : "url(#tpSky)"} />
    {night ? (
      <g>
        <circle cx={1580} cy={180} r={70} fill="#fff4c8" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={40 + ((i * 131) % 300)} r={2 + (i % 3)} fill="#fff8d8" opacity={0.5 + 0.5 * Math.sin(sec * 2 + i)} />)}
      </g>
    ) : (
      <Clouds sec={sec} />
    )}
    <path d={`M -20 ${g - 260} Q 260 ${g - 470} 560 ${g - 300} Q 820 ${g - 520} 1140 ${g - 320} Q 1460 ${g - 500} 1940 ${g - 280} L 1940 ${g} L -20 ${g} Z`} fill={night ? "#26364a" : "#7fb66a"} stroke={INK} strokeWidth={5} />
    <path d={`M -20 ${g - 150} Q 380 ${g - 300} 760 ${g - 170} Q 1180 ${g - 290} 1940 ${g - 140} L 1940 ${g} L -20 ${g} Z`} fill={night ? "#203040" : "#5f9e4f"} stroke={INK} strokeWidth={5} />
    {houses &&
      [
        [240, 150],
        [700, 120],
        [1400, 140],
      ].map(([hx, hh]) => (
        <g key={hx} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
          <rect x={hx} y={g - 60 - hh} width={190} height={hh} fill={night ? "#5a4a3a" : "#c99a64"} />
          <path d={`M ${hx - 22} ${g - 56 - hh} L ${hx + 95} ${g - 120 - hh} L ${hx + 212} ${g - 56 - hh} Z`} fill={night ? "#2a3340" : "#4a5566"} />
          <rect x={hx + 75} y={g - 60 - hh * 0.6} width={40} height={hh * 0.6} fill="#3a2414" />
          {night && <rect x={hx + 130} y={g - 30 - hh} width={34} height={30} fill="#ffcf5a" />}
        </g>
      ))}
    <rect x={-20} y={g - 60} width={1960} height={1140 - g} fill={night ? "#3a3020" : "#b9925c"} stroke={INK} strokeWidth={5} />
  </g>
);

/** flooded rice terraces in the foreground: steps from `top` down to the bottom of the frame */
export const Paddies: React.FC<{ sec: number; top?: number; rows?: number }> = ({ sec, top = 760, rows = 3 }) => {
  const h = (1080 - top) / rows;
  return (
    <g>
      {Array.from({ length: rows }, (_, r) => {
        const y = top + r * h;
        return (
          <g key={r}>
            <path d={`M -20 ${y} Q 960 ${y - 26} 1940 ${y} L 1940 ${y + h} L -20 ${y + h} Z`} fill={r % 2 ? "#6aa6c8" : "#7bb8d6"} stroke={INK} strokeWidth={5} />
            <path d={`M -20 ${y} Q 960 ${y - 26} 1940 ${y} L 1940 ${y + 16} Q 960 ${y - 10} -20 ${y + 16} Z`} fill="#7a5a34" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 14 }, (_, i) => (
              <g key={i} stroke="#3f8a3a" strokeWidth={4} strokeLinecap="round">
                <line x1={60 + i * 140 + (r % 2) * 70} y1={y + h * 0.7} x2={54 + i * 140 + (r % 2) * 70} y2={y + h * 0.42} />
                <line x1={60 + i * 140 + (r % 2) * 70} y1={y + h * 0.7} x2={70 + i * 140 + (r % 2) * 70} y2={y + h * 0.45} />
              </g>
            ))}
            <path d={`M ${((sec * 40 + r * 300) % 2000) - 40} ${y + h * 0.55} l 60 0`} stroke="#d6eef8" strokeWidth={4} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/** village schoolroom interior: plaster wall, a window, a red Confucius tablet on an altar shelf; floor from `g` */
export const Schoolroom: React.FC<{ g?: number; night?: boolean; tablet?: boolean }> = ({ g = 820, night = false, tablet = true }) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect width={1920} height={1080} fill={night ? "#3a3550" : "#e6cf9e"} stroke="none" />
    <rect width={1920} height={1080} fill="url(#tpShade)" stroke="none" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 380 - 20} y={0} width={34} height={g} fill={night ? "#3a2a20" : "#8a5a2b"} />)}
    <rect x={160} y={170} width={300} height={250} fill={night ? "#16203e" : "#9fd2f0"} />
    <path d="M 310 170 L 310 420 M 160 295 L 460 295" />
    {tablet && (
      <g>
        <rect x={1380} y={430} width={300} height={24} fill="#6b3f1e" />
        <rect x={1480} y={230} width={100} height={200} rx={10} fill="#c8323a" />
        <text x={1530} y={318} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={44} fill={P.gold} stroke="none">孔</text>
        <text x={1530} y={378} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={44} fill={P.gold} stroke="none">子</text>
      </g>
    )}
    <rect x={-20} y={g} width={1960} height={1100 - g} fill={night ? "#2a2230" : "#9a7048"} />
    {night && <rect width={1920} height={1080} fill="#0a1030" opacity={0.25} stroke="none" />}
  </g>
);

/** a low writing desk (plank on two legs), top at y */
export const Desk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 260 }) => (
  <g stroke={INK} strokeWidth={4.5}>
    <rect x={x - w / 2} y={y} width={w} height={20} fill="#8a5a2b" />
    <rect x={x - w / 2 + 16} y={y + 20} width={16} height={70} fill="#6b3f1e" />
    <rect x={x + w / 2 - 32} y={y + 20} width={16} height={70} fill="#6b3f1e" />
  </g>
);

/** the examination-hall gate (貢院), centred at x, ground y */
export const ExamGate: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 960, y = 760, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M -400 0 L -400 -280 L 400 -280 L 400 0 Z" fill="#c43a2e" />
    <path d="M -480 -270 Q -400 -300 -380 -370 L 380 -370 Q 400 -300 480 -270 Q 0 -310 -480 -270 Z" fill="#2d3a4e" />
    <rect x={-150} y={-250} width={300} height={90} rx={8} fill={P.gold} strokeWidth={5} />
    <text x={0} y={-182} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.crimsonDeep} stroke="none">貢院</text>
    <rect x={-90} y={-130} width={180} height={130} fill="#2a1d14" strokeWidth={5} />
  </g>
);

/** small props drawn in scene space */
export const Pouch: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <path d="M -26 -6 Q -40 40 0 44 Q 40 40 26 -6 Q 0 4 -26 -6 Z" fill="#b8322b" />
    <path d="M -18 -8 L 18 -8" stroke={P.gold} strokeWidth={6} />
  </g>
);
export const Baby: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <ellipse cx={0} cy={6} rx={46} ry={26} fill={P.crimson} />
    <circle cx={-30} cy={-4} r={20} fill="#fbfaf6" />
    <circle cx={-34} cy={-6} r={2.5} fill={INK} stroke="none" />
    <circle cx={-24} cy={-6} r={2.5} fill={INK} stroke="none" />
  </g>
);
export const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 16 }) => (
  <g stroke={INK} strokeWidth={3}>
    <circle cx={x} cy={y} r={r} fill={P.gold} />
    <rect x={x - r * 0.3} y={y - r * 0.3} width={r * 0.6} height={r * 0.6} fill="#8a5a2b" />
  </g>
);
export const Candle: React.FC<{ x: number; y: number; sec: number; h?: number }> = ({ x, y, sec, h = 60 }) => (
  <g>
    <circle cx={x} cy={y - h - 14} r={46} fill="url(#tpLamp)" />
    <rect x={x - 9} y={y - h} width={18} height={h} fill="#f6efe0" stroke={INK} strokeWidth={3} />
    <path d={`M ${x} ${y - h - 4} Q ${x - 9 + 2 * Math.sin(sec * 9)} ${y - h - 16} ${x} ${y - h - 32 - 3 * Math.sin(sec * 11)} Q ${x + 9} ${y - h - 16} ${x} ${y - h - 4} Z`} fill="#ffcf4a" stroke="#d9801e" strokeWidth={2} />
  </g>
);
export const Inkstone: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g stroke={INK} strokeWidth={3.5}>
    <rect x={x - 34} y={y - 16} width={68} height={16} rx={5} fill="#3a3a44" />
    <ellipse cx={x - 6} cy={y - 16} rx={18} ry={5} fill="#111" />
  </g>
);
export const Books: React.FC<{ x: number; y: number; n: number; c?: string[] }> = ({ x, y, n, c = ["#5a6f9a", "#9a5a4a", "#5a8a6a", "#b08a3a"] }) => (
  <g stroke={INK} strokeWidth={3}>
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={x - 50 + ((i * 7) % 12) - 6} y={y - (i + 1) * 18} width={100} height={18} rx={2} fill={c[i % c.length]} />
    ))}
  </g>
);
/** a red posted results list on a wall: names in columns; the first (top-right) one highlighted */
export const ResultsBoard: React.FC<{ x: number; y: number; hi: number }> = ({ x, y, hi }) => (
  <g stroke={INK} strokeWidth={5}>
    <rect x={x - 260} y={y - 330} width={520} height={330} fill="#c8323a" />
    <rect x={x - 240} y={y - 310} width={480} height={290} fill="#f4e4c0" strokeWidth={3} />
    {Array.from({ length: 8 }, (_, i) => (
      <line key={i} x1={x + 200 - i * 56} y1={y - 290} x2={x + 200 - i * 56} y2={y - 60 - (i % 3) * 30} stroke="#3a2a20" strokeWidth={7} strokeDasharray="22 10" />
    ))}
    <rect x={x + 168} y={y - 300} width={64} height={250} fill="none" stroke={P.crimson} strokeWidth={6} opacity={hi} />
    {Array.from("洪火秀").map((ch, i) => (
      <text key={i} x={x + 200} y={y - 236 + i * 70} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={52} fill={INK} stroke="none" opacity={hi}>{ch}</text>
    ))}
  </g>
);

// ---------------------------------------------------------------- Part 3+: ships, palace in the clouds, idols, sedan chair, hearts
/** a sailing ship (western = square sails + ensign; junk = batten sails) floating at waterline y, bobbing */
export const Ship: React.FC<{ x: number; y: number; sec: number; s?: number; junk?: boolean; flag?: string }> = ({ x, y, sec, s = 1, junk = false, flag = "#c8323a" }) => (
  <g transform={`translate(${x} ${y + 4 * Math.sin(sec * 1.4 + x)}) scale(${s}) rotate(${1.5 * Math.sin(sec * 1.1 + x)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M -170 -40 L 170 -40 Q 150 20 110 30 L -120 30 Q -160 10 -170 -40 Z" fill={junk ? "#8a5a2b" : "#3d3a40"} />
    <line x1={junk ? -40 : -50} y1={-40} x2={junk ? -40 : -50} y2={-280} strokeWidth={7} />
    <line x1={junk ? 60 : 60} y1={-40} x2={junk ? 60 : 60} y2={-240} strokeWidth={7} />
    {junk ? (
      <g>
        <path d="M -40 -270 L 30 -250 L 40 -60 L -40 -60 Z" fill="#c9764a" />
        <path d="M 60 -230 L 120 -212 L 128 -60 L 60 -60 Z" fill="#c9764a" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-40} y1={-220 + i * 44} x2={34} y2={-214 + i * 44} strokeWidth={3} />)}
      </g>
    ) : (
      <g>
        {[-260, -180, -110].map((yy, i) => <rect key={i} x={-50 - (40 - i * 6)} y={yy} width={(40 - i * 6) * 2} height={60} rx={6} fill="#f4efe2" />)}
        {[-220, -150].map((yy, i) => <rect key={i} x={60 - (36 - i * 6)} y={yy} width={(36 - i * 6) * 2} height={56} rx={6} fill="#f4efe2" />)}
        <path d={`M -50 -280 L -50 -310 L ${-10 + 4 * Math.sin(sec * 3)} -300 L -50 -290`} fill={flag} strokeWidth={3} />
      </g>
    )}
  </g>
);

/** a golden palace on clouds (the vision) centred at x, base y */
export const Palace: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <circle cx={0} cy={-220} r={420} fill="url(#tpGlow)" opacity={0.7 + 0.1 * Math.sin(sec * 2)} />
    <rect x={-260} y={-260} width={520} height={260} fill="#f7c948" />
    {[-180, -60, 60, 180].map((cx) => <rect key={cx} x={cx - 18} y={-250} width={36} height={250} fill="#c8323a" />)}
    <path d="M -330 -250 Q -260 -280 -240 -340 L 240 -340 Q 260 -280 330 -250 Q 0 -290 -330 -250 Z" fill="#e0a21c" />
    <path d="M -220 -350 Q -160 -380 -150 -430 L 150 -430 Q 160 -380 220 -350 Q 0 -380 -220 -350 Z" fill="#e0a21c" />
    <rect x={-60} y={-130} width={120} height={130} fill="#fff2b0" />
    {[-380, -200, 0, 200, 380].map((cx, i) => (
      <ellipse key={cx} cx={cx} cy={10 + (i % 2) * 14} rx={170} ry={56} fill="#fbf7ff" strokeWidth={4} />
    ))}
  </g>
);

/** a carved wooden idol on a plinth */
export const Idol: React.FC<{ x: number; y: number; s?: number; broken?: number }> = ({ x, y, s = 1, broken = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-80} y={-40} width={160} height={40} fill="#6b3f1e" />
    <g transform={`translate(${broken * 40} ${broken * 30}) rotate(${broken * 70})`}>
      <path d="M -60 -40 Q -70 -150 -40 -190 L 40 -190 Q 70 -150 60 -40 Z" fill="#b8864f" />
      <circle cx={0} cy={-230} r={50} fill="#c99a5a" />
      <path d="M -22 -236 L -8 -236 M 8 -236 L 22 -236 M -16 -210 Q 0 -200 16 -210" stroke={INK} strokeWidth={5} fill="none" />
      <path d="M -50 -262 L 0 -300 L 50 -262 Z" fill="#c8323a" />
    </g>
  </g>
);

/** a sedan chair carried on two poles (cabin centred at x, poles at height y) */
export const Sedan: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <line x1={-330} y1={0} x2={330} y2={0} stroke="#6b3f1e" strokeWidth={14} />
    <rect x={-110} y={-210} width={220} height={250} fill="#2f63b0" />
    <path d="M -130 -200 L 0 -260 L 130 -200 Z" fill="#c8323a" />
    <rect x={-70} y={-170} width={140} height={110} fill="#1a1530" />
    {children}
  </g>
);

/** a heart (r = size); dark = polluted */
export const Heart: React.FC<{ x: number; y: number; r?: number; dark?: boolean; o?: number }> = ({ x, y, r = 40, dark = false, o = 1 }) => (
  <path opacity={o} d={`M ${x} ${y + r} C ${x - r * 1.6} ${y} ${x - r} ${y - r * 1.1} ${x} ${y - r * 0.4} C ${x + r} ${y - r * 1.1} ${x + r * 1.6} ${y} ${x} ${y + r} Z`} fill={dark ? "#3a2a2a" : "#e2353a"} stroke={INK} strokeWidth={5} />
);

/** a cartoon demon: a dark horned blob with red eyes; `hit` 0–1 knocks it back and fades it */
export const Demon: React.FC<{ x: number; y: number; s?: number; sec: number; hit?: number }> = ({ x, y, s = 1, sec, hit = 0 }) => {
  if (hit >= 1) return null;
  const b = 6 * Math.sin(sec * 4 + x);
  return (
    <g transform={`translate(${x + hit * 120} ${y + b - hit * 60}) rotate(${hit * 60}) scale(${s})`} opacity={1 - hit} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d="M -60 40 Q -80 -40 -40 -70 L -50 -120 L -18 -80 Q 0 -86 18 -80 L 50 -120 L 40 -70 Q 80 -40 60 40 Q 30 20 0 44 Q -30 20 -60 40 Z" fill="#4a2a6a" />
      <circle cx={-20} cy={-30} r={10} fill="#ff4a3a" />
      <circle cx={20} cy={-30} r={10} fill="#ff4a3a" />
      <path d="M -24 4 L -12 -4 L 0 4 L 12 -4 L 24 4" fill="none" stroke="#fff" strokeWidth={4} />
    </g>
  );
};

/** chains: a row of links from a to b */
export const Chain: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 26));
  return (
    <g fill="none" stroke="#9aa0a8" strokeWidth={6}>
      {Array.from({ length: n }, (_, i) => {
        const k = i / (n - 1);
        return <ellipse key={i} cx={lerp(x0, x1, k)} cy={lerp(y0, y1, k) + 6 * Math.sin(k * Math.PI)} rx={14} ry={8} transform={`rotate(${i % 2 ? 90 : 0} ${lerp(x0, x1, k)} ${lerp(y0, y1, k) + 6 * Math.sin(k * Math.PI)})`} />;
      })}
    </g>
  );
};

/** Guangxi karst country: misty limestone towers over a green valley; ground from `g` */
export const Karst: React.FC<{ sec: number; g?: number; dusk?: boolean }> = ({ sec, g = 820, dusk = false }) => (
  <g>
    <rect width={1920} height={1080} fill={dusk ? "#5a4a7a" : "#a9cfe0"} />
    {[
      [140, 260, 150, "#8fae9a"], [420, 200, 130, "#86a690"], [760, 300, 170, "#8fae9a"], [1120, 180, 140, "#7f9f89"], [1460, 260, 160, "#8fae9a"], [1780, 220, 140, "#86a690"],
    ].map(([x, top, w, col], i) => (
      <path key={i} d={`M ${Number(x) - Number(w)} ${g} Q ${Number(x) - Number(w) * 0.9} ${Number(top) + 60} ${Number(x) - Number(w) * 0.3} ${top} Q ${x} ${Number(top) - 30} ${Number(x) + Number(w) * 0.35} ${top} Q ${Number(x) + Number(w) * 0.9} ${Number(top) + 80} ${Number(x) + Number(w)} ${g} Z`} fill={String(col)} stroke={INK} strokeWidth={5} opacity={0.95} />
    ))}
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={((i * 700 + sec * 25) % 2400) - 240} cy={g - 200 - i * 90} rx={420} ry={50} fill="#fff" opacity={0.45} />
    ))}
    <rect x={-20} y={g - 30} width={1960} height={1110 - g} fill={dusk ? "#3f5a3a" : "#6fa05a"} stroke={INK} strokeWidth={5} />
  </g>
);

/** a galloping horse (body centre x, hooves at y); put a Bean rider at (x - 10*s, y - 200*s) with pose "sit" */
export const Horse: React.FC<{ x: number; y: number; s?: number; sec: number; facing?: 1 | -1; c?: string }> = ({ x, y, s = 1, sec, facing = 1, c = "#8a5a32" }) => {
  const g = (k: number) => 26 * Math.sin(sec * 12 + k);
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(sec * 12)) * 8 * s}) scale(${s * facing} ${s})`} stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      {[[-70, 0], [-40, 1.6], [60, 3.1], [90, 4.7]].map(([lx, ph], i) => (
        <line key={i} x1={lx} y1={-120} x2={lx + g(ph)} y2={-4} stroke={INK} strokeWidth={12} />
      ))}
      <ellipse cx={10} cy={-150} rx={120} ry={56} fill={c} />
      <path d="M 100 -170 L 150 -250 Q 170 -270 196 -250 L 210 -220 Q 190 -210 170 -214 L 130 -140 Z" fill={c} />
      <path d="M 120 -200 Q 110 -250 150 -262" fill="none" stroke="#2a1d12" strokeWidth={10} />
      <path d={`M -108 -160 Q -150 ${-150 + 10 * Math.sin(sec * 12)} -160 -100`} fill="none" stroke="#2a1d12" strokeWidth={12} />
      <circle cx={182} cy={-244} r={4} fill={INK} />
      <rect x={-40} y={-210} width={90} height={30} rx={8} fill="#c8323a" />
    </g>
  );
};

/** a plain wooden stool/bench for a seated Bean (pose "sit") standing at foot line y with the given scale */
export const Seat: React.FC<{ x: number; y: number; s?: number; w?: number; c?: string }> = ({ x, y, s = 1, w = 150, c = "#8a5a2b" }) => {
  const top = y - 100 * s;
  const ww = w * s;
  return (
    <g stroke={INK} strokeWidth={4}>
      <rect x={x - ww / 2} y={top} width={ww} height={18 * s} rx={6} fill={c} />
      <line x1={x - ww / 2 + 14 * s} y1={top + 18 * s} x2={x - ww / 2 + 10 * s} y2={y} strokeWidth={8 * s} />
      <line x1={x + ww / 2 - 14 * s} y1={top + 18 * s} x2={x + ww / 2 - 10 * s} y2={y} strokeWidth={8 * s} />
    </g>
  );
};
