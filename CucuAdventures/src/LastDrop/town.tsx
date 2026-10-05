import React from "react";
import { AbsoluteFill, random } from "remotion";
import { important } from "../GoldenGoose/hide";
import { Cam, Layer, useView } from "../RedHen/stage";
import { FEAT, FONT, LW, P, backOut, blink, clamp01, mix, ol, ramp } from "./theme";

// "The Last Drop" — SUNNYVILLE, the real world. Its own look (nothing like the Goose's Golden Valley): a bright cyan sky,
// a smiling sun with turning rays, puffy round clouds, minty rolling hills, rainbow houses with round windows, lollipop
// trees, a smiling water tower, a park fountain, a sparkling river and a periwinkle road. Thin self-coloured outlines on
// everything; constant gentle motion (clouds drift, rays turn, water shimmers, leaves sway).
//
// Sets:   Town (panorama) · Backyard · Bathroom · Kitchen · School · Square
// Pieces: Sun, Cloud, House, LollyTree, WaterTower, Fountain, WaterTank, TankPeek, Ladder, TinyDoor, Footprint, Bush,
//         Kennel, HoseReel, Tap, TapDrip, Sink, MayorSign, FlowerBed, Bunting
// Options shared by the outdoor sets: dry 0..1 (drought), rain 0..1, night 0..1, bloom 0..1 (the happy ending).

export { important };

// ---------------------------------------------------------------- helpers
const N = (n: number) => Array.from({ length: n }, (_, i) => i);
const rnd = (s: string) => random(`ldTown-${s}`);
const h2 = (c: string) => {
  const n = parseInt(c.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
// Mix two #rrggbb colours and return #rrggbb (so `ol()` can still derive the self-coloured outline)
export const hx = (a: string, b: string, u: number): string => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const A = h2(a);
  const B = h2(b);
  return `#${A.map((v, i) =>
    Math.round(v + (B[i] - v) * u)
      .toString(16)
      .padStart(2, "0"),
  ).join("")}`;
};
const useUid = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");
const bo = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : backOut(u));

// Weather / time of day, passed down through context so every piece shades itself
interface Env {
  readonly night: number;
  readonly dry: number;
  readonly rain: number;
  readonly bloom: number;
}
const EnvCtx = React.createContext<Env>({ night: 0, dry: 0, rain: 0, bloom: 0 });
const useEnv = () => React.useContext(EnvCtx);
const NIGHT = "#2b3580";
const useK = () => {
  const e = useEnv();
  return (c: string) => hx(hx(c, "#93a3c8", e.rain * 0.22), NIGHT, e.night * 0.45);
};

// Local palette (Sunnyville only)
export const T = {
  grass: "#62d95a",
  grassLush: "#4fe36a",
  grassFar: "#8fe8a8",
  grassMid: "#74dc78",
  leaf: "#3fcf6a",
  leaf2: "#86e05a",
  leaf3: "#2fc3a0",
  trunk: "#c98a5a",
  walk: "#ffe7c7",
  road: "#8e98d8",
  roadLine: "#ffffff",
  river: P.water,
  riverDirty: "#8a9a4a",
  home: "#ffd84a", // Max and Emma's yellow house
  homeRoof: "#ff6b4a",
  blue: "#5cb8ff",
  pink: "#ff8fc8",
  green: "#7ee081",
  purple: "#b98cff",
  orange: "#ffa53d",
  red: "#ff6b6b",
  window: "#d8f4ff",
  lit: "#ffe27a",
  tower: "#5aa8ff",
  towerTank: "#eaf8ff",
  towerRoof: "#ff6b8a",
  stone: "#c9b5ff",
  tank: "#2f8cff", // the big blue water tank
  tankLight: "#6fb6ff",
  door: "#2d8cff",
  doorGlow: "#7fe6ff",
  fence: "#fff4fb",
  dirt: "#c98a5a",
};
const FLOWER_C = ["#ff5fa2", "#ffd23f", "#ff5a5a", "#a05cff", "#ffffff", "#ff9a3d", "#3fa9ff"];

// A blobby shape made of circles with ONE outer outline (outline pass under the fill pass)
export const Blob: React.FC<{ readonly c: readonly (readonly [number, number, number])[]; readonly fill: string; readonly w?: number; readonly opacity?: number }> = ({ c, fill, w = LW, opacity }) => {
  const line = ol(fill).stroke;
  return (
    <g opacity={opacity}>
      {c.map(([x, y, r], i) => (
        <circle key={`o${i}`} cx={x} cy={y} r={r + w / 2} fill={line} />
      ))}
      {c.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={Math.max(0, r - w / 2)} fill={fill} />
      ))}
    </g>
  );
};

// Bold sign text: bright fill with a deeper stroke behind it
export const SignText: React.FC<{ readonly x: number; readonly y: number; readonly size: number; readonly fill: string; readonly stroke: string; readonly children: React.ReactNode; readonly w?: number; readonly anchor?: "middle" | "start" }> = ({ x, y, size, fill, stroke, children, w, anchor = "middle" }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={800} fontSize={size} fill={fill} stroke={stroke} strokeWidth={w ?? size * 0.12} strokeLinejoin="round" paintOrder="stroke" textAnchor={anchor}>
    {children}
  </text>
);

// Shared gradients (static ids: identical everywhere)
const TownDefs: React.FC = () => (
  <defs>
    <radialGradient id="ldSunHalo">
      <stop offset="0" stopColor="#fff6b0" stopOpacity="0.85" />
      <stop offset="0.55" stopColor="#fff6b0" stopOpacity="0.25" />
      <stop offset="1" stopColor="#fff6b0" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="ldGlow">
      <stop offset="0" stopColor="#fff2a8" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffd84a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="ldBlueGlow">
      <stop offset="0" stopColor="#d6fbff" stopOpacity="0.95" />
      <stop offset="0.5" stopColor="#7fe6ff" stopOpacity="0.45" />
      <stop offset="1" stopColor="#38b6ff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="ldSteam">
      <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
      <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.55" />
      <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="ldWater" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7fd6ff" />
      <stop offset="1" stopColor="#2a9cff" />
    </linearGradient>
  </defs>
);

// ---------------------------------------------------------------- sky: sun, moon, clouds, stars, hills
export const Sun: React.FC<{ readonly t: number; readonly x?: number; readonly y?: number; readonly r?: number; readonly hot?: number }> = ({ t, x = 0, y = 0, r = 90, hot = 0 }) => {
  const c = hx(P.sun, "#ffb21f", hot);
  const ray = hx(P.sunRay, "#ffc23a", hot);
  const o = blink(t, 3);
  const f = r * 0.08; // face turned a little toward +x
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 2.4} fill="url(#ldSunHalo)" />
      <g transform={`rotate(${t * 10})`}>
        {N(12).map((i) => (
          <path key={i} transform={`rotate(${i * 30})`} d={`M${-r * 0.2} ${-r * 1.14} Q0 ${-r * (1.62 + (i % 2) * 0.26 + Math.sin(t * 2 + i) * 0.04)} ${r * 0.2} ${-r * 1.14}Z`} fill={ray} {...ol(ray, 2)} />
        ))}
      </g>
      <circle r={r} fill={c} {...ol(c, 2.4)} />
      <circle cx={-r * 0.38} cy={-r * 0.4} r={r * 0.2} fill="#fff7c8" opacity={0.6} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={f + s * r * 0.3} cy={-r * 0.1} rx={r * 0.085} ry={r * 0.13 * o} fill={FEAT} />
          {o > 0.5 && <circle cx={f + s * r * 0.3 + r * 0.03} cy={-r * 0.16} r={r * 0.035} fill="#ffffff" />}
          <ellipse cx={f + s * r * 0.55} cy={r * 0.2} rx={r * 0.13} ry={r * 0.08} fill="#ff8a7a" opacity={0.55} />
        </g>
      ))}
      <path d={`M${f - r * 0.3} ${r * 0.18} Q${f} ${r * 0.56} ${f + r * 0.3} ${r * 0.18} Q${f} ${r * 0.3} ${f - r * 0.3} ${r * 0.18}Z`} fill={P.mouth} stroke={FEAT} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
};

const Moon: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly r?: number }> = ({ t, x, y, r = 60 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.9} fill="url(#ldGlow)" opacity={0.35} />
    <circle r={r} fill="#fff4b8" {...ol("#fff4b8", 2)} />
    <circle cx={-r * 0.3} cy={-r * 0.25} r={r * 0.16} fill="#f2e08a" />
    <circle cx={r * 0.25} cy={r * 0.3} r={r * 0.11} fill="#f2e08a" />
    <circle cx={r * 0.35} cy={-r * 0.35} r={r * 0.07} fill="#f2e08a" />
    {/* sleepy smile */}
    <path d={`M${-r * 0.35} ${r * 0.02} q${r * 0.12} ${r * 0.1} ${r * 0.24} 0 M${r * 0.08} ${r * 0.02} q${r * 0.12} ${r * 0.1} ${r * 0.24} 0`} stroke={FEAT} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d={`M${-r * 0.12} ${r * 0.3} q${r * 0.12} ${r * 0.12} ${r * 0.24} 0`} stroke={FEAT} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d={`M${r * 1.3} ${-r * 0.9} l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3Z`} fill="#fff6c0" opacity={0.6 + 0.4 * Math.sin(t * 3)} />
  </g>
);

const CLOUD_SHAPE = [
  [-80, 6, 44],
  [-30, -26, 60],
  [36, -18, 52],
  [84, 8, 38],
  [0, 14, 48],
  [-50, 18, 36],
  [52, 20, 34],
] as const;
export const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly fill?: string; readonly under?: string }> = ({ x, y, s = 1, fill = "#ffffff", under = "#d8e4ff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={4} cy={34} rx={104} ry={18} fill={under} />
    <Blob c={CLOUD_SHAPE} fill={fill} />
    <ellipse cx={-34} cy={-40} rx={22} ry={10} fill="#ffffff" opacity={0.7} />
  </g>
);
const CLOUDS = [
  { x: 180, y: 150, s: 1.05, v: 8 },
  { x: 880, y: 95, s: 0.8, v: 5 },
  { x: 1560, y: 230, s: 1, v: 10 },
  { x: 2320, y: 120, s: 1.2, v: 6 },
  { x: -420, y: 210, s: 0.9, v: 7 },
  { x: 3050, y: 200, s: 1, v: 9 },
  { x: 3800, y: 110, s: 0.85, v: 6 },
];

const SKYC = {
  day: ["#2fb8ff", "#8fdcff", "#dcf7ff"],
  dry: ["#46c4ff", "#b0e8ff", "#fff0bc"],
  rain: ["#7f93b8", "#a9b9d4", "#d3dcea"],
  night: ["#101a58", "#28388a", "#4c5eb4"],
};

// The sky in screen space with the sun/moon and drifting clouds on far parallax layers
const SkyBack: React.FC<{ readonly t: number; readonly cam: Cam; readonly sun?: readonly [number, number]; readonly cloudY?: number }> = ({ t, cam, sun = [1460, 200], cloudY = 0 }) => {
  const v = useView();
  const e = useEnv();
  const id = useUid();
  const stops = [0, 1, 2].map((i) => hx(hx(hx(SKYC.day[i], SKYC.dry[i], e.dry), SKYC.rain[i], e.rain), SKYC.night[i], e.night));
  const cf = hx(hx("#ffffff", "#c6cfe4", e.rain), "#6676c0", e.night * 0.8);
  const cu = hx(hx("#d8e4ff", "#98a8c8", e.rain), "#4a5aa0", e.night * 0.8);
  return (
    <>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={stops[0]} />
          <stop offset="0.6" stopColor={stops[1]} />
          <stop offset="1" stopColor={stops[2]} />
        </linearGradient>
      </defs>
      <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill={`url(#${id}s)`} />
      {e.night > 0.02 &&
        N(80).map((i) => (
          <path
            key={i}
            transform={`translate(${rnd(`sx${i}`) * v.w} ${rnd(`sy${i}`) * v.h * 0.6}) scale(${0.5 + rnd(`ss${i}`) * 0.9})`}
            d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8Z"
            fill="#fff6c8"
            opacity={e.night * (0.55 + 0.45 * Math.sin(t * 2.6 + i * 1.7))}
          />
        ))}
      <Layer cam={cam} p={0.05}>
        {e.night < 0.98 && (
          <g opacity={(1 - e.night) * (1 - e.rain * 0.85)}>
            <Sun t={t} x={sun[0]} y={sun[1] + e.night * 400} r={88 + e.dry * 16} hot={e.dry} />
          </g>
        )}
        {e.night > 0.02 && (
          <g opacity={e.night}>
            <Moon t={t} x={480} y={mix(520, 190, e.night)} />
          </g>
        )}
      </Layer>
      <Layer cam={cam} p={0.12}>
        {CLOUDS.map((c, i) => (
          <Cloud key={i} x={((c.x + t * c.v + 1400) % 5200) - 1400} y={c.y + cloudY} s={c.s * (1 + e.rain * 0.45)} fill={cf} under={cu} />
        ))}
        {e.rain > 0.02 && (
          <g opacity={e.rain}>
            {N(6).map((i) => (
              <Cloud key={i} x={((i * 760 - 900 + t * 6) % 5200) - 600} y={40 + (i % 2) * 70 + cloudY} s={1.5} fill={hx(cf, "#a8b4d0", 0.4)} under={cu} />
            ))}
          </g>
        )}
      </Layer>
    </>
  );
};

// Smooth rolling hill edge across the whole world
const hillPath = (y: number, amp: number, len: number, ph = 0) => {
  let d = `M-3400 2800 L-3400 ${y}`;
  let i = 0;
  for (let x = -3400; x < 5600; x += len, i++) {
    const a = amp * (0.6 + 0.4 * Math.sin(i * 1.7 + ph));
    d += ` C${x + len * 0.3} ${y - a} ${x + len * 0.7} ${y - a} ${x + len} ${y}`;
  }
  return `${d} L5600 2800Z`;
};

const FarHills: React.FC = () => {
  const k = useK();
  const e = useEnv();
  const far = k(hx(hx(T.grassFar, "#e6d590", e.dry * 0.8), "#7cf0a0", e.bloom * 0.3));
  const far2 = k(hx(hx("#a6eec0", "#efe0a0", e.dry * 0.8), "#9ff5b8", e.bloom * 0.3));
  const houses = ["#ff8fc8", "#ffd84a", "#5cb8ff", "#b98cff", "#ffa53d", "#7ee081", "#ff6b6b"];
  return (
    <g>
      <path d={hillPath(620, 70, 520, 1)} fill={far2} {...ol(far2, 2)} />
      {N(14).map((i) => {
        const x = -1800 + i * 420 + (i % 3) * 60;
        const y = 640 + (i % 2) * 10;
        const c = k(houses[i % houses.length]);
        const r = k(["#ff5f8f", "#5a7dff", "#ff8a3d"][i % 3]);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(0.5)`}>
            <rect x={-30} y={-46} width={60} height={46} rx={6} fill={c} {...ol(c, 3)} />
            <path d="M-38 -42 Q0 -88 38 -42Z" fill={r} {...ol(r, 3)} />
            <circle cy={-24} r={10} fill={e.night > 0.3 ? T.lit : T.window} />
          </g>
        );
      })}
      <path d={hillPath(670, 60, 640, 3)} fill={far} {...ol(far, 2)} />
    </g>
  );
};

const NearHills: React.FC<{ readonly t: number }> = ({ t }) => {
  const k = useK();
  const e = useEnv();
  const g = k(hx(hx(T.grassMid, "#e2cc78", e.dry * 0.85), T.grassLush, e.bloom * 0.4));
  return (
    <g>
      <path d={hillPath(700, 46, 700, 5)} fill={g} {...ol(g, 2)} />
      {N(16).map((i) => (
        <LollyTree key={i} x={-2600 + i * 470 + rnd(`nh${i}`) * 120} y={690 + rnd(`nhy${i}`) * 20} s={0.42} t={t} seed={i} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- town pieces
// Lollipop tree: a striped stick with a round swirly canopy that sways. Origin at the foot.
export const LollyTree: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly seed?: number; readonly c?: string }> = ({ x, y, s = 1, t, seed = 0, c }) => {
  const k = useK();
  const e = useEnv();
  const base = c ?? [T.leaf, T.leaf2, T.leaf3, "#5fd65a"][seed % 4];
  const leaf = k(hx(hx(base, "#c9bf5a", e.dry * 0.75), "#3ee05a", e.bloom * 0.15));
  const trunk = k(T.trunk);
  const hi = hx(leaf, "#ffffff", 0.35);
  const sway = Math.sin(t * 1.3 + seed * 1.9) * 3;
  const droop = e.dry * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={50} ry={10} fill="#2a6a3a" opacity={0.15} />
      <g transform={`rotate(${sway})`}>
        <rect x={-9} y={-150} width={18} height={152} rx={8} fill={trunk} {...ol(trunk)} />
        <circle cx={0} cy={-200 + droop} r={78} fill={leaf} {...ol(leaf)} />
        <path d={`M-56 ${-180 + droop} A60 60 0 0 1 -10 ${-252 + droop}`} stroke={hi} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
        {[
          [26, -222, 9],
          [40, -186, 6],
          [10, -160, 7],
          [-24, -200, 5],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy + droop} r={r} fill={hi} opacity={0.8} />
        ))}
        <ellipse cx={-30} cy={-240 + droop} rx={18} ry={10} fill="#ffffff" opacity={0.45} transform={`rotate(-30 -30 ${-240 + droop})`} />
        {e.bloom > 0.02 &&
          N(6).map((i) => {
            const a = i * 1.05 + seed;
            return <circle key={i} cx={Math.cos(a) * 52} cy={-200 + Math.sin(a) * 52} r={9 * clamp01(e.bloom * 1.4 - i * 0.08)} fill={FLOWER_C[(i + seed) % 4]} {...ol(FLOWER_C[(i + seed) % 4], 1.6)} />;
          })}
      </g>
    </g>
  );
};

// Round window: frame, cross bars, shine. lit 0..1 turns it into a warm glowing window.
const RoundWin: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly lit?: number; readonly frame?: string }> = ({ x, y, r, lit = 0, frame = "#ffffff" }) => {
  const k = useK();
  const glass = hx(k(T.window), T.lit, lit);
  const f = k(frame);
  return (
    <g transform={`translate(${x} ${y})`}>
      {lit > 0.02 && <circle r={r * 2.2} fill="url(#ldGlow)" opacity={lit * 0.7} />}
      <circle r={r + 8} fill={f} {...ol(f)} />
      <circle r={r} fill={glass} {...ol(glass, 2)} />
      <path d={`M${-r} 0 L${r} 0 M0 ${-r} L0 ${r}`} stroke={f} strokeWidth={6} />
      {lit < 0.5 && <path d={`M${-r * 0.6} ${-r * 0.3} A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.2} ${-r * 0.66}`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />}
    </g>
  );
};

// A rainbow house with round windows. Origin at the ground centre (y = base). door 0..1 opens the front door.
export const House: React.FC<{ readonly x: number; readonly y?: number; readonly wall: string; readonly roof: string; readonly w?: number; readonly h?: number; readonly t: number; readonly lit?: number; readonly door?: number; readonly seed?: number }> = ({
  x,
  y = 770,
  wall,
  roof,
  w = 380,
  h = 290,
  t,
  lit = 0,
  door = 0,
  seed = 0,
}) => {
  const k = useK();
  const wl = k(wall);
  const rf = k(roof);
  const dr = k(hx(roof, "#4060ff", 0.25));
  const box = k("#ff7aa8");
  const x0 = -w / 2;
  const top = -h;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* chimney */}
      <rect x={w * 0.22} y={top - 130} width={40} height={90} rx={6} fill={k("#ff8a7a")} {...ol(k("#ff8a7a"))} />
      {lit > 0.2 || seed % 2 ? null : (
        <g opacity={0.7}>
          {[0, 1, 2].map((i) => {
            const u = (t * 0.35 + i / 3) % 1;
            return <circle key={i} cx={w * 0.22 + 20 + Math.sin(u * 6 + i) * 10 + u * 30} cy={top - 140 - u * 120} r={10 + u * 16} fill="#ffffff" opacity={(1 - u) * 0.8} />;
          })}
        </g>
      )}
      <rect x={x0} y={top} width={w} height={h} rx={18} fill={wl} {...ol(wl)} />
      {/* siding stripes */}
      {N(Math.floor(h / 48)).map((i) => (
        <path key={i} d={`M${x0 + 8} ${top + 40 + i * 48} L${-x0 - 8} ${top + 40 + i * 48}`} stroke={hx(wl, "#ffffff", 0.3)} strokeWidth={4} opacity={0.6} />
      ))}
      {/* roof: soft rounded gable with a scalloped edge */}
      <path d={`M${x0 - 34} ${top + 14} Q${x0 - 40} ${top} ${x0 - 20} ${top - 12} L-14 ${top - 150} Q0 ${top - 162} 14 ${top - 150} L${-x0 + 20} ${top - 12} Q${-x0 + 40} ${top} ${-x0 + 34} ${top + 14}Z`} fill={rf} {...ol(rf)} />
      {N(8).map((i) => (
        <circle key={i} cx={x0 - 20 + i * ((w + 40) / 7)} cy={top + 12} r={14} fill={rf} {...ol(rf, 2)} />
      ))}
      <path d={`M${x0 + 10} ${top - 30} L-6 ${top - 132}`} stroke={hx(rf, "#ffffff", 0.35)} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      <RoundWin x={0} y={top - 62} r={22} lit={lit} />
      {/* windows */}
      <RoundWin x={-w * 0.24} y={top + h * 0.3} r={38} lit={lit} />
      <RoundWin x={w * 0.24} y={top + h * 0.3} r={38} lit={lit * (seed % 3 === 1 ? 0.4 : 1)} />
      <RoundWin x={-w * 0.24} y={top + h * 0.72} r={34} lit={lit} />
      {/* flower boxes */}
      {[-w * 0.24].map((wx, i) => (
        <g key={i} transform={`translate(${wx} ${top + h * 0.72 + 42})`}>
          {N(5).map((j) => (
            <circle key={j} cx={-36 + j * 18} cy={-10 + Math.sin(t * 2 + j) * 1.5} r={8} fill={FLOWER_C[(j + seed) % FLOWER_C.length]} {...ol(FLOWER_C[(j + seed) % FLOWER_C.length], 1.6)} />
          ))}
          <rect x={-46} y={-6} width={92} height={22} rx={6} fill={box} {...ol(box)} />
        </g>
      ))}
      {/* door with an arched top, steps */}
      <g transform={`translate(${w * 0.22} 0)`}>
        <path d="M-46 0 L-46 -110 A46 46 0 0 1 46 -110 L46 0Z" fill={k("#5a3a6a")} />
        <g transform={`translate(-46 0) scale(${1 - door * 0.85} 1) translate(46 0)`}>
          <path d="M-46 0 L-46 -110 A46 46 0 0 1 46 -110 L46 0Z" fill={dr} {...ol(dr)} />
          <circle cx={0} cy={-118} r={14} fill={hx(k(T.window), T.lit, lit)} {...ol("#ffffff", 2)} />
          <circle cx={28} cy={-56} r={6} fill={P.gold} {...ol(P.gold, 1.6)} />
        </g>
        <rect x={-60} y={-4} width={120} height={14} rx={5} fill={k("#ffe7c7")} {...ol(k("#ffe7c7"))} />
      </g>
    </g>
  );
};

export const TOWER_H = 800; // the water tower's height above its foot (tank face at ≈ y -580)
// The smiling water tower. Origin at the ground centre. level 0..1 = water inside (visible through the tank's window band);
// at a low level the face looks worried.
const WaterTowerArt: React.FC<{ readonly t: number; readonly x?: number; readonly y?: number; readonly s?: number; readonly level?: number }> = ({ t, x = 0, y = 0, s = 1, level = 1 }) => {
  const k = useK();
  const id = useUid();
  const leg = k(T.tower);
  const tank = k(T.towerTank);
  const roof = k(T.towerRoof);
  const water = k(P.water);
  const L = clamp01(level);
  const wy = -440 - L * 260;
  const worry = clamp01((0.4 - L) / 0.3);
  const o = blink(t, 7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs + braces */}
      {[
        [-120, -80],
        [120, 80],
      ].map(([a, b], i) => (
        <path key={i} d={`M${a} 0 L${b} -450`} stroke={leg} strokeWidth={20} strokeLinecap="round" />
      ))}
      {[-150, -300].map((yy, i) => (
        <path key={i} d={`M${-120 + (yy / -450) * 40} ${yy} L${120 - (yy / -450) * 40} ${yy}`} stroke={hx(leg, "#ffffff", 0.2)} strokeWidth={12} strokeLinecap="round" />
      ))}
      <path d="M-114 -20 L100 -300 M114 -20 L-100 -300 M-100 -300 L84 -440 M100 -300 L-84 -440" stroke={hx(leg, "#ffffff", 0.35)} strokeWidth={7} />
      {/* tank */}
      <defs>
        <clipPath id={`${id}c`}>
          <rect x={-160} y={-720} width={320} height={290} rx={120} />
        </clipPath>
      </defs>
      <rect x={-160} y={-720} width={320} height={290} rx={120} fill={tank} {...ol(tank)} />
      <g clipPath={`url(#${id}c)`}>
        <path d={`M-170 ${wy} ${N(9)
          .map((i) => `Q${-150 + i * 40} ${wy + (i % 2 ? 9 : -9) * Math.sin(t * 2.2 + i)} ${-130 + i * 40} ${wy}`)
          .join(" ")} L200 -400 L-170 -400Z`} fill={water} opacity={0.92} />
        {N(4).map((i) => (
          <path key={i} d={`M${-110 + i * 60 + Math.sin(t * 1.5 + i) * 10} ${wy + 30 + (i % 2) * 40} l30 0`} stroke="#d8f6ff" strokeWidth={5} strokeLinecap="round" opacity={L > 0.1 ? 0.8 : 0} />
        ))}
        <rect x={-120} y={-700} width={24} height={240} rx={12} fill="#ffffff" opacity={0.45} />
      </g>
      <rect x={-160} y={-720} width={320} height={290} rx={120} fill="none" {...ol(tank, 3)} />
      {/* face */}
      <g transform="translate(14 -590)">
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={sd * 46} cy={0} rx={15} ry={22 * o} fill={FEAT} />
            {o > 0.5 && <circle cx={sd * 46 + 5} cy={-8} r={6} fill="#ffffff" />}
            <path d={`M${sd * 46 - 18} ${-38 - worry * 6 * sd} L${sd * 46 + 18} ${-38 + worry * 6 * sd}`} stroke={FEAT} strokeWidth={5} strokeLinecap="round" opacity={0.4 + worry * 0.6} />
            <ellipse cx={sd * 86} cy={30} rx={20} ry={12} fill="#ff8a9a" opacity={0.55} />
          </g>
        ))}
        {worry < 0.5 ? (
          <path d="M-40 28 Q0 80 40 28 Q0 44 -40 28Z" fill={P.mouth} stroke={FEAT} strokeWidth={3} strokeLinejoin="round" />
        ) : (
          <ellipse cx={0} cy={48} rx={16} ry={20} fill={P.mouth} stroke={FEAT} strokeWidth={3} />
        )}
      </g>
      {/* ring + roof + flag */}
      <rect x={-170} y={-452} width={340} height={26} rx={12} fill={leg} {...ol(leg)} />
      <path d="M-186 -680 Q-180 -700 -150 -712 L-14 -820 Q0 -830 14 -820 L150 -712 Q180 -700 186 -680Z" fill={roof} {...ol(roof)} />
      <path d="M-120 -712 L-20 -800" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
      <path d="M0 -826 L0 -900" stroke={k("#8fa2ba")} strokeWidth={5} />
      <path d={`M2 -898 Q30 ${-894 + Math.sin(t * 5) * 6} 58 -884 Q32 ${-874 + Math.sin(t * 5 + 1) * 6} 2 -868Z`} fill={k("#38b6ff")} {...ol(k("#38b6ff"), 2)} />
    </g>
  );
};
export const WaterTower = important(WaterTowerArt);

// Park fountain. Origin at the ground centre. on 0..1 (0 = dry, empty basin).
export const Fountain: React.FC<{ readonly t: number; readonly x?: number; readonly y?: number; readonly s?: number; readonly on?: number }> = ({ t, x = 0, y = 0, s = 1, on = 1 }) => {
  const k = useK();
  const stone = k(T.stone);
  const rim = k(hx(T.stone, "#ffffff", 0.35));
  const water = hx(k(P.water), k("#e8d6a8"), 1 - on);
  const jet = k(P.waterLight);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={190} ry={22} fill="#2a5a3a" opacity={0.15} />
      <path d="M-170 -50 L-150 0 L150 0 L170 -50Z" fill={stone} {...ol(stone)} />
      {[-110, -40, 40, 110].map((xx) => (
        <rect key={xx} x={xx - 16} y={-40} width={32} height={30} rx={8} fill={hx(stone, "#ffffff", 0.2)} />
      ))}
      <ellipse cx={0} cy={-50} rx={176} ry={34} fill={rim} {...ol(rim)} />
      <ellipse cx={0} cy={-50} rx={152} ry={24} fill={water} {...ol(water, 2)} />
      {on > 0.05 &&
        N(3).map((i) => {
          const u = (t * 0.6 + i / 3) % 1;
          return <ellipse key={i} cx={0} cy={-50} rx={30 + u * 110} ry={6 + u * 16} fill="none" stroke="#e6f8ff" strokeWidth={3} opacity={(1 - u) * on} />;
        })}
      <rect x={-16} y={-150} width={32} height={100} rx={10} fill={stone} {...ol(stone)} />
      <path d="M-80 -150 Q0 -120 80 -150 L70 -136 Q0 -110 -70 -136Z" fill={stone} {...ol(stone)} />
      <ellipse cx={0} cy={-150} rx={80} ry={16} fill={rim} {...ol(rim)} />
      <ellipse cx={0} cy={-150} rx={64} ry={10} fill={water} />
      {on > 0.02 && (
        <g opacity={clamp01(on * 1.5)}>
          {[-1, 1].map((sd) =>
            [0, 1].map((j) => (
              <path
                key={`${sd}${j}`}
                d={`M${sd * 10} ${-200 * on - 160} Q${sd * (60 + j * 30)} ${-260 * on - 150} ${sd * (100 + j * 40)} -62`}
                stroke={jet}
                strokeWidth={9 - j * 3}
                fill="none"
                strokeLinecap="round"
                strokeDasharray="26 14"
                strokeDashoffset={-t * 90 - j * 10}
              />
            )),
          )}
          <path d={`M0 -150 L0 ${-200 * on - 160}`} stroke={jet} strokeWidth={12} strokeLinecap="round" />
          <path d={`M0 -150 L0 ${-200 * on - 160}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="12 18" strokeDashoffset={t * 120} strokeLinecap="round" />
          <circle cx={0} cy={-200 * on - 170} r={14 + Math.sin(t * 8) * 3} fill={jet} {...ol(jet, 2)} />
          {N(6).map((i) => {
            const u = (t * 0.9 + i / 6) % 1;
            const sd = i % 2 ? 1 : -1;
            return <circle key={i} cx={sd * (40 + u * 70)} cy={-150 - 120 * Math.sin(u * Math.PI)} r={4} fill="#ffffff" opacity={0.9} />;
          })}
        </g>
      )}
    </g>
  );
};

// A row of little flowers (droop 0..1 bends their heads; pop 0..1 grows them)
export const FlowerBed: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly t: number; readonly n?: number; readonly droop?: number; readonly pop?: number; readonly seed?: string; readonly s?: number }> = ({
  x0,
  x1,
  y,
  t,
  n = 10,
  droop = 0,
  pop = 1,
  seed = "f",
  s = 1,
}) => {
  const k = useK();
  const stem = k(hx("#3fb84f", "#a89a4a", droop));
  return (
    <g>
      {N(n).map((i) => {
        const x = mix(x0, x1, (i + 0.5) / n) + (rnd(`${seed}x${i}`) - 0.5) * 20;
        const yy = y + (rnd(`${seed}y${i}`) - 0.5) * 16;
        const c = k(hx(FLOWER_C[Math.floor(rnd(`${seed}c${i}`) * FLOWER_C.length)], "#c8a878", droop * 0.6));
        const g = clamp01(pop * 1.6 - (i / n) * 0.6);
        if (g <= 0) return null;
        const sw = Math.sin(t * 2 + i) * 4 + droop * 70 * (i % 2 ? 1 : -1);
        const hh = (34 + rnd(`${seed}h${i}`) * 18) * s * bo(g);
        return (
          <g key={i} transform={`translate(${x} ${yy})`}>
            <g transform={`rotate(${sw * 0.4})`}>
              <path d={`M0 0 Q4 ${-hh / 2} 0 ${-hh}`} stroke={stem} strokeWidth={4} fill="none" />
              <path d={`M0 ${-hh * 0.4} q10 -10 16 -2 q-8 6 -16 2Z`} fill={stem} />
              <g transform={`translate(0 ${-hh}) rotate(${sw}) scale(${s * bo(g)})`}>
                {N(5).map((j) => (
                  <circle key={j} cx={Math.cos((j * 2 * Math.PI) / 5) * 8} cy={Math.sin((j * 2 * Math.PI) / 5) * 8} r={7} fill={c} {...ol(c, 1.6)} />
                ))}
                <circle r={5.5} fill={k("#ffd23f")} {...ol("#ffd23f", 1.4)} />
              </g>
            </g>
          </g>
        );
      })}
    </g>
  );
};

const Lamp: React.FC<{ readonly x: number; readonly y: number; readonly lit: number }> = ({ x, y, lit }) => {
  const k = useK();
  const pole = k("#7a6bff");
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-7} y={-230} width={14} height={230} rx={6} fill={pole} {...ol(pole)} />
      <rect x={-18} y={-12} width={36} height={14} rx={5} fill={pole} {...ol(pole)} />
      {lit > 0.02 && <circle cy={-250} r={110} fill="url(#ldGlow)" opacity={lit} />}
      <circle cy={-250} r={24} fill={hx("#fff8e0", T.lit, lit)} {...ol("#ffe9a0", 2)} />
      <path d="M-26 -268 Q0 -296 26 -268Z" fill={pole} {...ol(pole)} />
    </g>
  );
};

// Little birds flapping across (the happy ending). Draw in a world layer.
export const Birds: React.FC<{ readonly t: number; readonly n?: number; readonly y?: number; readonly x0?: number; readonly span?: number; readonly opacity?: number }> = ({ t, n = 6, y = 200, x0 = -600, span = 4200, opacity = 1 }) => (
  <g opacity={opacity}>
    {N(n).map((i) => {
      const x = x0 + ((rnd(`bx${i}`) * span + t * (60 + i * 8)) % span);
      const yy = y + rnd(`by${i}`) * 180 + Math.sin(t * 1.5 + i) * 14;
      const f = Math.sin(t * 9 + i * 2) * 12;
      const c = ["#ff6b8a", "#3fa9ff", "#ffb21f", "#a05cff"][i % 4];
      return (
        <g key={i} transform={`translate(${x} ${yy})`}>
          <path d={`M-22 ${-f} Q-10 -4 0 2 Q10 -4 22 ${-f} Q10 6 0 8 Q-10 6 -22 ${-f}Z`} fill={c} {...ol(c, 1.6)} />
          <circle cx={6} cy={2} r={5} fill={c} />
        </g>
      );
    })}
  </g>
);

// Screen-space rain (draw in `overlay` or after the world)
export const RainFall: React.FC<{ readonly t: number; readonly amount: number }> = ({ t, amount }) => {
  const v = useView();
  if (amount <= 0.01) return null;
  return (
    <g opacity={amount}>
      {N(140).map((i) => {
        const sp = 1300 + rnd(`rv${i}`) * 500;
        const yy = ((rnd(`ry${i}`) * (v.h + 200) + t * sp) % (v.h + 200)) - 100;
        const xx = ((rnd(`rx${i}`) * (v.w + 200) - t * sp * 0.18) % (v.w + 200) + v.w + 200) % (v.w + 200) - 100;
        return <path key={i} d={`M${xx} ${yy} l-9 44`} stroke="#e6f4ff" strokeWidth={3.4} strokeLinecap="round" opacity={0.7} />;
      })}
    </g>
  );
};

// A puddle with rain rings (world)
const Puddle: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly t: number; readonly rain: number }> = ({ x, y, w, t, rain }) => {
  const k = useK();
  const c = k("#8fd8ff");
  return (
    <g transform={`translate(${x} ${y})`} opacity={rain}>
      <ellipse rx={w} ry={w * 0.18} fill={c} {...ol(c, 2)} />
      <ellipse cx={-w * 0.3} cy={-w * 0.04} rx={w * 0.25} ry={w * 0.04} fill="#ffffff" opacity={0.6} />
      {N(2).map((i) => {
        const u = (t * 1.3 + i * 0.5 + x * 0.001) % 1;
        return <ellipse key={i} cx={(i - 0.5) * w * 0.6} cy={0} rx={w * 0.4 * u} ry={w * 0.07 * u} fill="none" stroke="#ffffff" strokeWidth={2.5} opacity={1 - u} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- TOWN panorama
// World x (left → right): purple house −1650 · town hall −1000 · blue house −400 · HOME (Max & Emma's yellow house) 200 ·
// pink neighbour 760 · green house 1240 · water tower 1720 · park + fountain 2340 · river + bridge 3060 · school 3720 · orange 4450.
// Depth bands (feet y): front lawns 790–850 · pavement 860–895 · road 900–1005 · front verge 1010+.
export const SPOT = { purple: -1650, hall: -1000, blue: -400, home: 200, homeDoor: 284, neighbour: 760, green: 1240, tower: 1720, park: 2340, fountain: 2340, river: 3060, school: 3720, orange: 4450 };
export const TOWN_Y = { horizon: 700, houseBase: 770, lawn: 830, walk: 880, road: 950, verge: 1060 };
// Actor scale outdoors in town (Max ≈ 235 px at 0.5). Use townS(y) for depth: smaller at the back, bigger at the front.
export const TOWN_S = { MAX: 0.5, EMMA: 0.5, MOM: 0.5, DAD: 0.5, LADY: 0.5, GRANDPA: 0.5, BOY: 0.5, GIRL: 0.5, WALLY: 0.5, far: 0.42, near: 0.6 };
export const townS = (y: number) => mix(0.42, 0.62, clamp01((y - 800) / 280));

const HOUSES: { x: number; wall: string; roof: string; w?: number; h?: number }[] = [
  { x: SPOT.purple, wall: T.purple, roof: "#ffb21f" },
  { x: SPOT.blue, wall: T.blue, roof: "#ff5f8f" },
  { x: SPOT.home, wall: T.home, roof: T.homeRoof, w: 420, h: 310 },
  { x: SPOT.neighbour, wall: T.pink, roof: "#7a6bff" },
  { x: SPOT.green, wall: T.green, roof: "#ff9a3d", w: 360 },
  { x: SPOT.orange, wall: T.orange, roof: "#2fc4b2" },
];

const TownHall: React.FC<{ readonly x: number; readonly lit: number; readonly t: number }> = ({ x, lit, t }) => {
  const k = useK();
  const wall = k("#fff0f6");
  const col = k("#ffffff");
  const dome = k("#38b6ff");
  return (
    <g transform={`translate(${x} 770)`}>
      <rect x={-280} y={-300} width={560} height={300} rx={10} fill={wall} {...ol(wall)} />
      <path d="M-310 -296 L0 -400 L310 -296Z" fill={k("#ff8fc8")} {...ol(k("#ff8fc8"))} />
      <path d="M-120 -380 Q0 -560 120 -380Z" fill={dome} {...ol(dome)} />
      <circle cy={-450} r={34} fill={col} {...ol(col)} />
      <path d={`M0 -450 L0 -474 M0 -450 L${Math.sin(t * 0.2) * 18} ${-450 + Math.cos(t * 0.2) * 18}`} stroke={FEAT} strokeWidth={4} strokeLinecap="round" />
      <path d="M0 -560 L0 -630" stroke={k("#8fa2ba")} strokeWidth={5} />
      <path d={`M2 -628 Q30 ${-624 + Math.sin(t * 5) * 6} 58 -614 Q30 ${-604 + Math.sin(t * 5 + 1) * 6} 2 -598Z`} fill={k("#ff5a5a")} {...ol(k("#ff5a5a"), 2)} />
      {N(6).map((i) => (
        <rect key={i} x={-250 + i * 96} y={-280} width={26} height={250} rx={10} fill={col} {...ol(col)} />
      ))}
      {N(5).map((i) => (
        <RoundWin key={i} x={-190 + i * 96} y={-170} r={24} lit={lit} />
      ))}
      <rect x={-300} y={-28} width={600} height={28} rx={6} fill={k("#ffe7c7")} {...ol(k("#ffe7c7"))} />
    </g>
  );
};

const SchoolHouse: React.FC<{ readonly x: number; readonly lit: number; readonly t: number }> = ({ x, lit, t }) => {
  const k = useK();
  const wall = k("#ff7a6b");
  const trim = k("#ffffff");
  const sign = k("#ffd23f");
  return (
    <g transform={`translate(${x} 770)`}>
      <rect x={-360} y={-320} width={720} height={320} rx={14} fill={wall} {...ol(wall)} />
      <rect x={-380} y={-340} width={760} height={30} rx={10} fill={trim} {...ol(trim)} />
      {/* bell tower */}
      <rect x={-70} y={-470} width={140} height={140} rx={10} fill={wall} {...ol(wall)} />
      <path d="M-90 -466 L0 -560 L90 -466Z" fill={k("#3fa9ff")} {...ol(k("#3fa9ff"))} />
      <path d="M-34 -350 L-34 -410 A34 34 0 0 1 34 -410 L34 -350Z" fill={k("#5a3a6a")} />
      <g transform={`rotate(${Math.sin(t * 2) * 6} 0 -420)`}>
        <path d="M-20 -370 Q-22 -410 0 -412 Q22 -410 20 -370Z" fill={P.gold} {...ol(P.gold, 2)} />
      </g>
      <rect x={-170} y={-300} width={340} height={64} rx={14} fill={sign} {...ol(sign)} />
      <SignText x={0} y={-252} size={46} fill="#ff4f6a" stroke="#ffffff">
        SCHOOL
      </SignText>
      {N(6).map((i) => (i === 2 || i === 3 ? null : <RoundWin key={i} x={-300 + i * 120} y={-180} r={34} lit={lit} />))}
      {N(6).map((i) => (i === 2 || i === 3 ? null : <RoundWin key={`b${i}`} x={-300 + i * 120} y={-80} r={30} lit={lit * 0.6} />))}
      <path d="M-60 0 L-60 -130 A60 60 0 0 1 60 -130 L60 0Z" fill={k("#3fa9ff")} {...ol(k("#3fa9ff"))} />
      <path d="M0 0 L0 -186" stroke={hx(k("#3fa9ff"), "#ffffff", 0.3)} strokeWidth={4} />
      {/* flag pole */}
      <path d="M420 0 L420 -360" stroke={k("#8fa2ba")} strokeWidth={6} />
      <path d={`M422 -358 Q470 ${-352 + Math.sin(t * 4) * 10} 520 -340 Q470 ${-322 + Math.sin(t * 4 + 1) * 10} 422 -316Z`} fill={k("#38b6ff")} {...ol(k("#38b6ff"), 2)} />
      <circle cx={470} cy={-336} r={9} fill="#ffffff" />
    </g>
  );
};

// The river crosses the town at SPOT.river, flowing from the hills toward us, under the road bridge.
// centre and half-width of the river at depth y (it bends a little and widens toward us)
const riverC = (y: number) => SPOT.river + Math.sin((y - 690) / 260) * 60 - (y - 690) * 0.08;
const riverHW = (y: number) => 70 + (y - 690) * 0.42;
const edgeShape = (w: number, y0 = 690, y1 = 2800) => {
  const L: string[] = [];
  const R: string[] = [];
  for (let y = y0; y <= y1; y += 30) {
    L.push(`${(riverC(y) - riverHW(y) * w).toFixed(1)} ${y}`);
    R.push(`${(riverC(y) + riverHW(y) * w).toFixed(1)} ${y}`);
  }
  return `M${L.join(" L")} L${R.reverse().join(" L")}Z`;
};
const River: React.FC<{ readonly t: number; readonly clean: number; readonly w: number }> = ({ t, clean, w }) => {
  const k = useK();
  const c = k(hx(T.riverDirty, T.river, clean));
  const bank = k("#ffe3a8");
  return (
    <g>
      <path d={edgeShape(w + 0.18)} fill={bank} {...ol(bank, 2)} />
      <path d={edgeShape(w)} fill={c} {...ol(c, 2)} />
      {N(10).map((i) => {
        const u = ((t * 0.12 + i / 10) % 1) ** 1.6;
        const yy = mix(700, 1500, u);
        const ww = riverHW(yy) * 1.6 * w;
        return <path key={i} d={`M${riverC(yy) - ww * 0.5 + Math.sin(i * 2) * ww * 0.3} ${yy} l${ww * 0.35} 0`} stroke={hx(c, "#ffffff", 0.55)} strokeWidth={mix(3, 8, u)} strokeLinecap="round" opacity={0.85 * (1 - u * 0.4)} />;
      })}
      {/* litter while the river is dirty */}
      {clean < 0.98 &&
        N(6).map((i) => {
          const u = ((t * 0.08 + i / 6) % 1) ** 1.5;
          const yy = mix(720, 1400, u);
          const xx = riverC(yy) + (rnd(`lt${i}`) - 0.5) * riverHW(yy) * 1.4 * w;
          const sc = mix(0.4, 1.4, u);
          const lc = ["#ff5a5a", "#a0a0a0", "#ffd23f"][i % 3];
          return (
            <g key={i} transform={`translate(${xx} ${yy}) scale(${sc}) rotate(${t * 30 + i * 60})`} opacity={1 - clean}>
              {i % 2 ? <rect x={-10} y={-16} width={20} height={32} rx={5} fill={lc} {...ol(lc, 2)} /> : <path d="M-14 -10 Q0 -22 14 -10 L10 14 L-10 14Z" fill="#b8b8c8" {...ol("#b8b8c8", 2)} />}
            </g>
          );
        })}
      {clean > 0.5 &&
        N(5).map((i) => {
          const u = (t * 0.5 + i * 0.37) % 1;
          const sy = 760 + rnd(`spy${i}`) * 500;
          return <path key={`s${i}`} transform={`translate(${riverC(sy) + (rnd(`sp${i}`) - 0.5) * riverHW(sy) * 1.4 * w} ${sy})`} d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2Z" fill="#ffffff" opacity={(clean - 0.5) * 2 * Math.sin(u * Math.PI)} />;
        })}
    </g>
  );
};

const Ground: React.FC<{ readonly t: number; readonly clean: number }> = ({ t, clean }) => {
  const k = useK();
  const e = useEnv();
  const grass = k(hx(hx(T.grass, P.dryGrass, e.dry), T.grassLush, e.bloom * 0.35));
  const verge = k(hx(hx("#56cf54", "#cdb45e", e.dry), "#44dc5c", e.bloom * 0.35));
  const walk = k(T.walk);
  const road = k(T.road);
  const curb = k("#ffffff");
  const rx = riverC(950);
  const rc = k(hx(T.riverDirty, T.river, clean));
  const rw = 1 - e.dry * 0.45;
  return (
    <g>
      <path d={hillPath(712, 14, 380, 2)} fill={grass} {...ol(grass, 2)} />
      <River t={t} clean={clean} w={rw} />
      {/* pavement, road, verge */}
      <rect x={-3400} y={858} width={9000} height={40} fill={walk} {...ol(walk, 2)} />
      {N(90).map((i) => (
        <path key={i} d={`M${-3400 + i * 100} 860 l-6 36`} stroke={hx(walk, "#c8a070", 0.25)} strokeWidth={2.5} />
      ))}
      <rect x={-3400} y={896} width={9000} height={10} fill={curb} {...ol(curb, 2)} />
      <rect x={-3400} y={906} width={9000} height={100} fill={road} />
      <path d="M-3400 956 L5600 956" stroke={T.roadLine} strokeWidth={7} strokeDasharray="70 60" opacity={0.9} />
      <rect x={-3400} y={1004} width={9000} height={10} fill={curb} {...ol(curb, 2)} />
      <rect x={-3400} y={1014} width={9000} height={1800} fill={verge} />
      {/* the river shows in front of the road again, then the bridge over it */}
      <g>
        <path d={edgeShape(rw + 0.18, 1010)} fill={k("#ffe3a8")} {...ol(k("#ffe3a8"), 2)} />
        <path d={edgeShape(rw, 1010)} fill={rc} {...ol(rc, 2)} />
        {N(5).map((i) => (
          <path key={i} d={`M${riverC(1070 + i * 50) - 140 + i * 50 + Math.sin(t * 1.3 + i) * 16} ${1070 + i * 50} l${70 + i * 10} 0`} stroke="#e6f8ff" strokeWidth={6} strokeLinecap="round" opacity={0.4 + clean * 0.5} />
        ))}
        <rect x={rx - 290} y={846} width={580} height={14} rx={6} fill={k("#ff8fc8")} {...ol(k("#ff8fc8"))} />
        <rect x={rx - 290} y={1006} width={580} height={22} rx={8} fill={k("#ff8fc8")} {...ol(k("#ff8fc8"))} />
        {N(6).map((i) => (
          <rect key={i} x={rx - 280 + i * 108} y={1020} width={16} height={34} rx={6} fill={k("#ff8fc8")} {...ol(k("#ff8fc8"))} />
        ))}
        <path d={`M${rx - 290} 1052 L${rx + 290} 1052`} stroke={k("#ff6fb1")} strokeWidth={12} strokeLinecap="round" />
      </g>
      {/* grass tufts and little daisies on the verge */}
      {N(60).map((i) => {
        const x = -3000 + i * 140 + rnd(`vt${i}`) * 80;
        const y = 1060 + rnd(`vy${i}`) * 420;
        if (Math.abs(x - riverC(y)) < riverHW(y) * rw + 60) return null;
        return (
          <g key={`v${i}`} transform={`translate(${x} ${y})`}>
            <path d="M-12 0 q4 -20 8 0 q4 -26 8 0 q4 -18 8 0" stroke={hx(verge, "#1a8a3a", 0.35)} strokeWidth={4} fill="none" strokeLinecap="round" />
            {i % 3 === 0 && e.dry < 0.5 && <circle cx={14} cy={-6} r={6} fill="#ffffff" stroke="#ffd23f" strokeWidth={3} />}
          </g>
        );
      })}
      {/* dry cracks */}
      {e.dry > 0.02 &&
        N(14).map((i) => (
          <path key={i} d={`M${-2000 + i * 460} ${1100 + (i % 3) * 60} l30 14 l-10 22 l34 10 M${-1970 + i * 460} ${1114 + (i % 3) * 60} l-20 24`} stroke="#a8884a" strokeWidth={3} fill="none" opacity={e.dry * 0.8} />
        ))}
    </g>
  );
};

export const Town: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly dry?: number;
  readonly rain?: number;
  readonly night?: number;
  readonly bloom?: number;
  readonly level?: number; // water tower level 0..1 (default: 1, lower when dry)
  readonly clean?: number; // the river 0 dirty … 1 sparkling (default 1)
  readonly fountain?: number; // fountain flow 0..1 (default: off when dry)
  readonly homeDoor?: number; // Max & Emma's front door 0..1
  readonly behind?: React.ReactNode; // world, behind the houses (on the hills line)
  readonly children?: React.ReactNode; // world, where actors go (in front of the houses, on the street)
  readonly front?: React.ReactNode; // world, in front of everything
  readonly overlay?: React.ReactNode; // screen space
}> = ({ t, cam, dry = 0, rain = 0, night = 0, bloom = 0, level, clean = 1, fountain, homeDoor = 0, behind, children, front, overlay }) => {
  const v = useView();
  const env = React.useMemo(() => ({ dry, rain, night, bloom }), [dry, rain, night, bloom]);
  const lit = clamp01(ramp(night, 0.25, 0.7));
  const lv = level ?? 1 - dry * 0.9;
  const fon = fountain ?? 1 - clamp01(dry * 1.6);
  return (
    <EnvCtx.Provider value={env}>
      <AbsoluteFill style={{ backgroundColor: P.sky }}>
        <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <TownDefs />
          <SkyBack t={t} cam={cam} />
          <Layer cam={cam} p={0.22}>
            <FarHills />
          </Layer>
          <Layer cam={cam} p={0.32}>
            <Birds t={t} opacity={bloom} y={60} />
          </Layer>
          <Layer cam={cam} p={0.5}>
            <NearHills t={t} />
          </Layer>
          <Layer cam={cam} p={1}>
            <Ground t={t} clean={clean} />
            {behind}
            <WaterTower t={t} x={SPOT.tower} y={772} s={0.92} level={lv} />
            {[-2300, -1320, -700, 520, 1000, 1500, 2050, 2620, 2780, 4100, 4800].map((x, i) => (
              <LollyTree key={i} x={x} y={776 + (i % 2) * 6} s={0.95 + (i % 3) * 0.12} t={t} seed={i} />
            ))}
            <TownHall x={SPOT.hall} lit={lit} t={t} />
            {HOUSES.map((h, i) => (
              <House key={i} x={h.x} wall={h.wall} roof={h.roof} w={h.w} h={h.h} t={t} lit={lit} seed={i} door={h.x === SPOT.home ? homeDoor : 0} />
            ))}
            <SchoolHouse x={SPOT.school} lit={lit * 0.5} t={t} />
            {/* the park */}
            <g>
              {N(13).map((i) => (
                <rect key={i} x={2110 + i * 38} y={800} width={14} height={34} rx={6} fill={hx(T.fence, NIGHT, night * 0.45)} {...ol("#e6c8f0", 2)} />
              ))}
              <Fountain t={t} x={SPOT.fountain} y={848} s={0.8} on={fon} />
            </g>
            {/* flowers along the front lawns */}
            {[-2000, -1450, -760, -160, 440, 980, 1460, 3400, 4150, 4700].map((x, i) => (
              <FlowerBed key={i} x0={x - 110} x1={x + 110} y={842} t={t} n={7} droop={dry} seed={`tf${i}`} s={0.9} />
            ))}
            {bloom > 0.02 &&
              [-1800, -1100, -300, 300, 1100, 1900, 2600, 3500, 4300].map((x, i) => <FlowerBed key={`b${i}`} x0={x - 160} x1={x + 160} y={1060} t={t} n={9} pop={bloom} seed={`bf${i}`} s={1.1} />)}
            {[-1300, -100, 1000, 2000, 3400, 4300].map((x, i) => (
              <Lamp key={i} x={x} y={872} lit={lit} />
            ))}
            {rain > 0.02 && [-1500, -600, 500, 1300, 2200, 3700].map((x, i) => <Puddle key={i} x={x} y={930 + (i % 3) * 24} w={70 + (i % 2) * 40} t={t} rain={rain} />)}
            {children}
            {/* front verge bushes */}
            {[-1700, -500, 700, 1700, 2600, 4000].map((x, i) => {
              const c = hx(hx("#3fcf6a", "#b8b24a", dry * 0.7), "#2fe060", bloom * 0.2);
              return (
                <g key={i} transform={`translate(${x} 1120)`}>
                  <Blob
                    c={[
                      [-40, 0, 34],
                      [0, -16, 42],
                      [42, 0, 32],
                    ]}
                    fill={hx(c, NIGHT, night * 0.45)}
                  />
                </g>
              );
            })}
            {front}
          </Layer>
          <RainFall t={t} amount={rain} />
          {overlay}
        </svg>
      </AbsoluteFill>
    </EnvCtx.Provider>
  );
};

// ---------------------------------------------------------------- BACKYARD pieces
// The big blue water tank on its stand. Origin at the ground centre under the stand. level 0..1 (shown by the gauge
// tube on the front), lid 0..1 opens the lid on top. Tank body x −230…230, y −650…−230; stand legs to y 0.
export const TANK_SIZE = { w: 460, top: -650, bottom: -230, lid: [0, -650] as const };
const WaterTankArt: React.FC<{ readonly t: number; readonly level?: number; readonly lid?: number; readonly s?: number }> = ({ t, level = 1, lid = 0, s = 1 }) => {
  const k = useK();
  const id = useUid();
  const tank = k(T.tank);
  const light = k(T.tankLight);
  const leg = k("#ff8fc8");
  const water = k(P.waterLight);
  const L = clamp01(level);
  const gy = -270 - L * 330;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={6} rx={260} ry={22} fill="#1a5a2a" opacity={0.16} />
      {/* stand */}
      {[-190, -70, 70, 190].map((x) => (
        <rect key={x} x={x - 14} y={-236} width={28} height={238} rx={8} fill={leg} {...ol(leg)} />
      ))}
      <path d="M-190 -40 L190 -200 M190 -40 L-190 -200" stroke={hx(leg, "#ffffff", 0.3)} strokeWidth={10} strokeLinecap="round" />
      <rect x={-250} y={-250} width={500} height={28} rx={10} fill={leg} {...ol(leg)} />
      {/* tank: a fat cylinder */}
      <path d="M-230 -620 L-230 -270 Q-230 -240 0 -240 Q230 -240 230 -270 L230 -620Z" fill={tank} {...ol(tank)} />
      <ellipse cx={0} cy={-620} rx={230} ry={40} fill={light} {...ol(light)} />
      {/* hoops */}
      {[-520, -380].map((y) => (
        <path key={y} d={`M-230 ${y} Q0 ${y + 30} 230 ${y}`} stroke={hx(tank, "#ffffff", 0.25)} strokeWidth={10} fill="none" />
      ))}
      <rect x={-196} y={-600} width={34} height={320} rx={17} fill="#ffffff" opacity={0.28} />
      {/* big drop logo */}
      <g transform="translate(-40 -440)">
        <path d="M0 -70 C22 -40 46 -12 46 16 A46 46 0 0 1 -46 16 C-46 -12 -22 -40 0 -70Z" fill={k("#9fe0ff")} {...ol(k("#9fe0ff"))} />
        <ellipse cx={-16} cy={0} rx={8} ry={14} fill="#ffffff" opacity={0.8} />
      </g>
      {/* level gauge */}
      <defs>
        <clipPath id={`${id}g`}>
          <rect x={120} y={-600} width={50} height={330} rx={25} />
        </clipPath>
      </defs>
      <rect x={120} y={-600} width={50} height={330} rx={25} fill={k("#e6f4ff")} {...ol(k("#e6f4ff"))} />
      <g clipPath={`url(#${id}g)`}>
        <rect x={110} y={gy} width={70} height={400} fill={water} />
        <path d={`M110 ${gy} Q128 ${gy + Math.sin(t * 3) * 6} 145 ${gy} Q162 ${gy - Math.sin(t * 3) * 6} 180 ${gy}`} stroke="#ffffff" strokeWidth={4} fill="none" />
      </g>
      {N(5).map((i) => (
        <path key={i} d={`M170 ${-330 - i * 66} l14 0`} stroke={hx(tank, "#ffffff", 0.5)} strokeWidth={4} strokeLinecap="round" />
      ))}
      {/* outlet pipe and tap */}
      <path d="M200 -280 Q260 -280 260 -230 L260 -120" stroke={k("#c6d3e3")} strokeWidth={22} fill="none" strokeLinecap="round" />
      <circle cx={260} cy={-160} r={16} fill={k("#ff5a5a")} {...ol(k("#ff5a5a"))} />
      {/* lid (hinged at its right edge) */}
      <ellipse cx={0} cy={-622} rx={84} ry={16} fill={hx(tank, "#000044", 0.45)} />
      <g transform={`rotate(${-105 * lid} 84 -630)`}>
        <ellipse cx={0} cy={-630} rx={88} ry={18} fill={k("#ffd23f")} {...ol(k("#ffd23f"))} />
        <rect x={-20} y={-656} width={40} height={20} rx={8} fill={k("#ffb21f")} {...ol(k("#ffb21f"))} />
      </g>
    </g>
  );
};
export const WaterTank = important(WaterTankArt);

// Looking down into the tank (for the "peek inside" close-up). Origin at the centre; level 0..1.
export const TankPeek: React.FC<{ readonly t: number; readonly level?: number; readonly r?: number }> = ({ t, level = 0.06, r = 380 }) => {
  const id = useUid();
  const L = clamp01(level);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}p`}>
          <stop offset="0" stopColor="#1a3f8a" />
          <stop offset="1" stopColor="#0d2560" />
        </radialGradient>
      </defs>
      <circle r={r + 40} fill={T.tankLight} {...ol(T.tankLight, 4)} />
      <circle r={r} fill={`url(#${id}p)`} {...ol("#1a3f8a", 3)} />
      {N(6).map((i) => (
        <circle key={i} r={r * (0.95 - i * 0.07)} fill="none" stroke="#2a57b0" strokeWidth={3} opacity={0.5} />
      ))}
      <ellipse cx={r * 0.05} cy={r * 0.12} rx={r * mix(0.12, 0.92, L)} ry={r * mix(0.08, 0.9, L)} fill="url(#ldWater)" {...ol(P.water, 3)} />
      {N(2).map((i) => {
        const u = (t * 0.5 + i * 0.5) % 1;
        return <ellipse key={i} cx={r * 0.05} cy={r * 0.12} rx={r * mix(0.12, 0.92, L) * u} ry={r * mix(0.08, 0.9, L) * u} fill="none" stroke="#ffffff" strokeWidth={3} opacity={1 - u} />;
      })}
      <ellipse cx={-r * 0.03} cy={r * 0.07} rx={r * mix(0.04, 0.3, L)} ry={r * mix(0.02, 0.1, L)} fill="#ffffff" opacity={0.7} />
    </g>
  );
};

// A ladder from foot to top (world points), rungs every `gap`
export const Ladder: React.FC<{ readonly foot: readonly [number, number]; readonly top: readonly [number, number]; readonly w?: number; readonly gap?: number }> = ({ foot, top, w = 76, gap = 62 }) => {
  const k = useK();
  const c = k("#ffb21f");
  const dx = top[0] - foot[0];
  const dy = top[1] - foot[1];
  const len = Math.hypot(dx, dy);
  const a = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  return (
    <g transform={`translate(${foot[0]} ${foot[1]}) rotate(${a})`}>
      {N(Math.floor(len / gap)).map((i) => (
        <rect key={i} x={-w / 2} y={-30 - i * gap} width={w} height={12} rx={5} fill={c} {...ol(c)} />
      ))}
      {[-1, 1].map((sd) => (
        <rect key={sd} x={sd * (w / 2) - 8} y={-len - 10} width={16} height={len + 10} rx={7} fill={c} {...ol(c)} />
      ))}
    </g>
  );
};

// A round wet footprint (like a little water drop). Origin at its centre; rot points it along the trail.
export const Footprint: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number; readonly s?: number; readonly t?: number; readonly opacity?: number }> = ({ x, y, rot = 0, s = 1, t = 0, opacity = 1 }) => {
  const c = "#5fc4ff";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
      <path d="M-34 0 C-18 -4 -6 -15 8 -15 A15 15 0 0 1 8 15 C-6 15 -18 4 -34 0Z" fill={c} {...ol(c, 2)} />
      <ellipse cx={8} cy={-5} rx={7} ry={3} fill="#ffffff" opacity={0.6 + 0.3 * Math.sin(t * 3 + x)} />
    </g>
  );
};

// The tiny blue door (lunchbox size: 100 × 140). Origin at the bottom centre. open 0..1 swings it open onto a glowing
// swirl; glow 0..1 lights the halo and the five words "ONLY THOSE WHO CARE MAY ENTER".
const TinyDoorArt: React.FC<{ readonly t: number; readonly open?: number; readonly glow?: number; readonly s?: number }> = ({ t, open = 0, glow = 1, s = 1 }) => {
  const door = T.door;
  const frame = "#c9b5ff";
  const words = hx("#bff6ff", "#ffffff", 0.5 + 0.5 * Math.sin(t * 3));
  const arch = "M-50 0 L-50 -90 A50 50 0 0 1 50 -90 L50 0Z";
  const sw = Math.cos(open * Math.PI * 0.48); // door width factor as it swings toward us
  return (
    <g transform={`scale(${s})`}>
      {glow > 0.01 && <ellipse cx={0} cy={-70} rx={120 + Math.sin(t * 3) * 6} ry={130} fill="url(#ldBlueGlow)" opacity={glow * (0.55 + open * 0.45)} />}
      <path d="M-62 4 L-62 -92 A62 62 0 0 1 62 -92 L62 4Z" fill={frame} {...ol(frame)} />
      {/* the swirl inside */}
      <path d={arch} fill="#0f5fd0" />
      <g opacity={open > 0.01 ? 1 : 0}>
        <g transform={`translate(0 -70) rotate(${-t * 220})`}>
          {N(4).map((i) => (
            <path key={i} transform={`rotate(${i * 90})`} d="M0 0 C20 -10 30 -34 10 -56" stroke={["#7fe6ff", "#ffffff", "#38b6ff", "#bff6ff"][i]} strokeWidth={8} fill="none" strokeLinecap="round" />
          ))}
          <circle r={12} fill="#ffffff" />
        </g>
      </g>
      {/* the door leaf, hinged on the left */}
      <g transform={`translate(-50 0) scale(${Math.max(0.04, sw)} 1) translate(50 0)`}>
        <path d={arch} fill={sw > 0 ? door : "#1a6ad8"} {...ol(door)} />
        {[-26, 26].map((x) => (
          <path key={x} d={`M${x - 16} -14 L${x - 16} -60 L${x + 16} -60 L${x + 16} -14Z`} fill="none" stroke={hx(door, "#ffffff", 0.3)} strokeWidth={3} />
        ))}
        <g opacity={0.35 + glow * 0.65}>
          {(["ONLY THOSE", "WHO CARE", "MAY ENTER"] as const).map((wd, i) => (
            <text key={wd} x={0} y={-104 + i * 20} fontFamily={FONT} fontWeight={800} fontSize={15} fill={words} stroke="#1aa0ff" strokeWidth={2.4} paintOrder="stroke" textAnchor="middle" strokeLinejoin="round">
              {wd}
            </text>
          ))}
        </g>
        <circle cx={34} cy={-46} r={6} fill={P.gold} {...ol(P.gold, 1.6)} />
      </g>
      {open > 0.3 &&
        N(8).map((i) => {
          const u = (t * 1.6 + i / 8) % 1;
          const a = (i / 8) * Math.PI * 2;
          return <circle key={`w${i}`} cx={Math.cos(a) * 40 * u * 3} cy={-70 + Math.sin(a) * 30 * u * 3} r={6 * (1 - u)} fill="#bff6ff" opacity={(open - 0.3) * (1 - u)} />;
        })}
    </g>
  );
};
export const TinyDoor = important(TinyDoorArt);

// A round bush made of two halves that part (open 0..1). Origin at the bottom centre; ~420 wide, 300 tall.
export const Bush: React.FC<{ readonly t: number; readonly open?: number; readonly s?: number; readonly half?: "both" | "left" | "right" }> = ({ t, open = 0, s = 1, half = "both" }) => {
  const k = useK();
  const e = useEnv();
  const c = k(hx(hx("#3fcf6a", "#b8b24a", e.dry * 0.7), "#2fe060", e.bloom * 0.2));
  const c2 = hx(c, "#ffffff", 0.18);
  const sway = Math.sin(t * 1.6) * 2;
  const L = (
    <g transform={`translate(${-open * 190} 0) rotate(${-open * 10 + sway} -120 0)`}>
      <Blob
        c={[
          [-150, -70, 70],
          [-90, -150, 90],
          [-40, -90, 80],
          [-120, -40, 60],
          [-10, -50, 54],
          [-60, -38, 52],
          [-20, -110, 60],
        ]}
        fill={c}
      />
      {N(4).map((i) => (
        <ellipse key={i} cx={-130 + i * 30} cy={-170 + (i % 2) * 40} rx={16} ry={9} fill={c2} transform={`rotate(-30 ${-130 + i * 30} ${-170 + (i % 2) * 40})`} />
      ))}
      <circle cx={-70} cy={-110} r={9} fill="#ff5fa2" {...ol("#ff5fa2", 1.6)} />
    </g>
  );
  const R = (
    <g transform={`translate(${open * 190} 0) rotate(${open * 10 - sway} 120 0)`}>
      <Blob
        c={[
          [150, -70, 70],
          [90, -150, 90],
          [40, -100, 80],
          [120, -40, 60],
          [10, -50, 54],
          [60, -38, 52],
          [20, -110, 60],
        ]}
        fill={c}
      />
      {N(4).map((i) => (
        <ellipse key={i} cx={40 + i * 30} cy={-190 + (i % 2) * 40} rx={16} ry={9} fill={c2} transform={`rotate(30 ${40 + i * 30} ${-190 + (i % 2) * 40})`} />
      ))}
      <circle cx={110} cy={-130} r={9} fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      {half !== "right" && L}
      {half !== "left" && R}
    </g>
  );
};

export const Kennel: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly s?: number }> = ({ t, x, y, s = 1 }) => {
  const k = useK();
  const body = k("#5cb8ff");
  const roof = k("#ff5a5a");
  const plate = k("#ffd23f");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={170} ry={18} fill="#1a5a2a" opacity={0.15} />
      <rect x={-130} y={-200} width={260} height={200} rx={12} fill={body} {...ol(body)} />
      <path d="M-160 -190 L0 -310 L160 -190 L140 -170 L0 -276 L-140 -170Z" fill={roof} {...ol(roof)} />
      <path d="M-60 0 L-60 -90 A60 60 0 0 1 60 -90 L60 0Z" fill={k("#2a3a7a")} />
      <rect x={-50} y={-246} width={100} height={36} rx={10} fill={plate} {...ol(plate)} />
      <SignText x={0} y={-218} size={26} fill="#ff5a5a" stroke="#ffffff" w={4}>
        PUP
      </SignText>
      <g transform="translate(180 -10)">
        <ellipse rx={44} ry={14} fill={k("#ff5fa2")} {...ol(k("#ff5fa2"))} />
        <path d="M-40 -2 L-34 -16 L34 -16 L40 -2Z" fill={k("#ff5fa2")} {...ol(k("#ff5fa2"))} />
      </g>
      <g transform={`translate(-190 -6) rotate(${Math.sin(t) * 2 - 10})`}>
        <path d="M-30 -5 L30 -5 L30 5 L-30 5Z M-30 -5 a8 8 0 1 0 0 10 M30 -5 a8 8 0 1 1 0 10" fill="#fff8ee" {...ol("#fff8ee", 2)} />
      </g>
    </g>
  );
};

// A hose reel on a little stand with the green hose coiled on it. Origin at the stand's foot.
export const HoseReel: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly spin?: number }> = ({ x, y, spin = 0 }) => {
  const k = useK();
  const frame = k("#ff8a3d");
  const hose = k("#3fcf5a");
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-60 0 L-30 -110 M60 0 L30 -110" stroke={frame} strokeWidth={14} strokeLinecap="round" />
      <g transform={`translate(0 -120) rotate(${spin * 360})`}>
        <circle r={74} fill={frame} {...ol(frame)} />
        {N(5).map((i) => (
          <circle key={i} r={62 - i * 8} fill="none" stroke={hose} strokeWidth={9} />
        ))}
        <circle r={16} fill={k("#ffd23f")} {...ol(k("#ffd23f"))} />
        <path d="M0 0 L50 0" stroke={k("#ffd23f")} strokeWidth={8} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- BACKYARD set
// Behind Max & Emma's yellow house. The back wall runs x ≤ 990 (back door 330, round window 720), garden bed −480…80,
// hose reel 880; the tank stands at x 1420 with its ladder on the left; round wet footprints lead to the bush at 2560
// (the tiny door hides inside it); the puppy's kennel at 3160. Grass from y 790; actors' feet y ≈ 940–1000 at scale ≈ 1.
export const YARD_S = { kid: 0.95, adult: 0.95, WALLY: 0.9 };
export const BACKDOOR = { x: 330, y: 790 };
export const HOSE = { x: 880, y: 820, nozzle: [1090, 948] as const };
export const TANK = { x: 1420, y: 905, top: 255, lid: [1420, 255] as const, gauge: [1565, 600] as const };
export const LADDER = { foot: [1130, 975] as const, top: [1196, 236] as const };
export const ladderAt = (u: number): [number, number] => [mix(LADDER.foot[0], LADDER.top[0], u), mix(LADDER.foot[1], LADDER.top[1], u)];
export const PRINTS: readonly (readonly [number, number])[] = [
  [1730, 975],
  [1860, 955],
  [1990, 975],
  [2120, 958],
];
export const BUSH = { x: 2560, y: 975 };
export const DOOR = { x: 2560, y: 968, w: 100, h: 140, words: [2560, 870] as const, center: [2560, 900] as const };
export const KENNEL = { x: 3160, y: 960 };

export const Backyard: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly tank?: number; // water level 0..1
  readonly lid?: number;
  readonly bushOpen?: number;
  readonly doorOpen?: number;
  readonly glow?: number; // the tiny door's glow 0..1 (default 1)
  readonly prints?: number; // 0..4 footprints shown (fractional pops the last one in)
  readonly backDoor?: number; // the house's back door 0..1
  readonly ladder?: boolean; // default true
  readonly night?: number;
  readonly rain?: number;
  readonly dry?: number;
  readonly bloom?: number;
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, tank = 1, lid = 0, bushOpen = 0, doorOpen = 0, glow = 1, prints = 0, backDoor = 0, ladder = true, night = 0, rain = 0, dry = 0, bloom = 0, behind, children, front, overlay }) => {
  const v = useView();
  const env = React.useMemo(() => ({ dry, rain, night, bloom }), [dry, rain, night, bloom]);
  return (
    <EnvCtx.Provider value={env}>
      <AbsoluteFill style={{ backgroundColor: P.sky }}>
        <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <TownDefs />
          <SkyBack t={t} cam={cam} sun={[1500, 170]} cloudY={-20} />
          <Layer cam={cam} p={0.3}>
            <FarHills />
          </Layer>
          <Layer cam={cam} p={1}>
            <YardWorld t={t} lit={clamp01(ramp(night, 0.25, 0.7))} backDoor={backDoor} />
            {behind}
            <HoseReel t={t} x={HOSE.x} y={HOSE.y} />
            <YardHose />
            <g transform={`translate(${TANK.x} ${TANK.y})`}>
              <WaterTank t={t} level={tank} lid={lid} />
            </g>
            {ladder && <Ladder foot={LADDER.foot} top={LADDER.top} />}
            <Kennel t={t} x={KENNEL.x} y={KENNEL.y} />
            {PRINTS.map(([x, y], i) => {
              const u = clamp01(prints - i);
              if (u <= 0) return null;
              return <Footprint key={i} x={x} y={y} rot={i % 2 ? -8 : 8} s={bo(Math.min(1, u * 1.2))} t={t} />;
            })}
            <g transform={`translate(${DOOR.x} ${DOOR.y})`}>
              <TinyDoor t={t} open={doorOpen} glow={glow * clamp01(bushOpen * 1.5)} />
            </g>
            <g transform={`translate(${BUSH.x} ${BUSH.y})`}>
              <Bush t={t} open={bushOpen} />
            </g>
            {children}
            <FlowerBed x0={-700} x1={-200} y={1060} t={t} n={8} droop={dry} pop={1} seed="yf1" s={1.2} />
            {front}
          </Layer>
          <RainFall t={t} amount={rain} />
          {overlay}
        </svg>
      </AbsoluteFill>
    </EnvCtx.Provider>
  );
};

const YardHose: React.FC = () => {
  const k = useK();
  const hose = k("#3fcf5a");
  return (
    <g>
      <path d={`M${HOSE.x + 40} ${HOSE.y - 120} C${HOSE.x + 120} ${HOSE.y - 60} ${HOSE.x - 20} ${HOSE.y + 120} ${HOSE.x + 80} ${HOSE.y + 120} S${HOSE.nozzle[0] - 60} ${HOSE.nozzle[1] - 4} ${HOSE.nozzle[0]} ${HOSE.nozzle[1]}`} stroke={hose} strokeWidth={13} fill="none" strokeLinecap="round" />
      <rect x={HOSE.nozzle[0] - 4} y={HOSE.nozzle[1] - 9} width={40} height={18} rx={7} fill={k("#ffd23f")} {...ol(k("#ffd23f"))} />
    </g>
  );
};

const YardWorld: React.FC<{ readonly t: number; readonly lit: number; readonly backDoor: number }> = ({ t, lit, backDoor }) => {
  const k = useK();
  const e = useEnv();
  const grass = k(hx(hx(T.grass, P.dryGrass, e.dry), T.grassLush, e.bloom * 0.35));
  const wall = k(T.home);
  const roof = k(T.homeRoof);
  const fence = k(T.fence);
  const door = k("#4fb0ff");
  const soil = k("#b97a52");
  return (
    <g>
      {/* behind the fence: the neighbour's roof and trees */}
      <g transform="translate(2650 600)">
        <rect x={-260} y={-120} width={520} height={160} fill={k(T.pink)} {...ol(k(T.pink))} />
        <path d="M-300 -110 L0 -300 L300 -110Z" fill={k("#7a6bff")} {...ol(k("#7a6bff"))} />
        <RoundWin x={-120} y={-40} r={34} lit={lit} />
        <RoundWin x={120} y={-40} r={34} lit={lit} />
      </g>
      {[1250, 1850, 3300, 3700, 4200].map((x, i) => (
        <LollyTree key={i} x={x} y={640} s={1.05} t={t} seed={i + 2} />
      ))}
      {/* fence */}
      <rect x={960} y={640} width={4000} height={18} rx={6} fill={fence} {...ol(fence)} />
      <rect x={960} y={720} width={4000} height={18} rx={6} fill={fence} {...ol(fence)} />
      {N(60).map((i) => {
        const cap = ["#ff8fc8", "#5cb8ff", "#ffd23f", "#7ee081", "#b98cff"][i % 5];
        return (
          <g key={i} transform={`translate(${1000 + i * 66} 800)`}>
            <path d="M-22 0 L-22 -210 L0 -236 L22 -210 L22 0Z" fill={fence} {...ol(fence)} />
            <circle cy={-212} r={8} fill={k(cap)} {...ol(k(cap), 1.6)} />
          </g>
        );
      })}
      {/* grass */}
      <rect x={-3400} y={790} width={9000} height={2000} fill={grass} />
      <path d="M-3400 790 L5600 790" stroke={ol(grass).stroke} strokeWidth={3} />
      {N(40).map((i) => (
        <path key={i} d={`M${-1500 + i * 130 + (i % 3) * 20} ${880 + (i % 4) * 60} q4 -16 8 0 q4 -12 8 0`} stroke={hx(grass, "#2a9a3a", 0.35)} strokeWidth={3} fill="none" />
      ))}
      {/* the house's back wall + roof */}
      <rect x={-3400} y={60} width={4390} height={740} fill={wall} {...ol(wall)} />
      {N(12).map((i) => (
        <path key={i} d={`M-3400 ${120 + i * 58} L990 ${120 + i * 58}`} stroke={hx(wall, "#ffffff", 0.35)} strokeWidth={5} opacity={0.6} />
      ))}
      <rect x={-3400} y={-330} width={4440} height={410} fill={roof} />
      {N(7).map((r) => N(40).map((c) => <circle key={`${r}-${c}`} cx={-3400 + c * 112 + (r % 2) * 56} cy={-300 + r * 62} r={36} fill={hx(roof, "#ffffff", 0.12)} {...ol(roof, 2)} />))}
      <rect x={-3420} y={-350} width={4480} height={36} rx={16} fill={hx(roof, "#000000", 0.12)} {...ol(hx(roof, "#000000", 0.12))} />
      <rect x={300} y={-520} width={120} height={180} rx={8} fill={k("#ff8a7a")} {...ol(k("#ff8a7a"))} />
      <rect x={-3420} y={50} width={4480} height={34} rx={14} fill={k("#ffffff")} {...ol(k("#ffffff"))} />
      <rect x={1010} y={70} width={22} height={720} rx={10} fill={k("#ffffff")} {...ol(k("#ffffff"))} />
      {/* back door */}
      <g transform={`translate(${BACKDOOR.x} ${BACKDOOR.y})`}>
        <rect x={-110} y={-350} width={220} height={350} rx={14} fill={k("#ffffff")} {...ol(k("#ffffff"))} />
        <rect x={-92} y={-334} width={184} height={334} rx={10} fill={k("#5a3a6a")} />
        {lit > 0.02 && <rect x={-92} y={-334} width={184} height={334} rx={10} fill={T.lit} opacity={lit * backDoor} />}
        <g transform={`translate(-92 0) scale(${1 - backDoor * 0.82} 1) translate(92 0)`}>
          <rect x={-92} y={-334} width={184} height={334} rx={10} fill={door} {...ol(door)} />
          <circle cx={0} cy={-240} r={44} fill={hx(k(T.window), T.lit, lit)} {...ol("#ffffff", 4)} />
          <rect x={-60} y={-150} width={120} height={110} rx={10} fill="none" stroke={hx(door, "#ffffff", 0.3)} strokeWidth={4} />
          <circle cx={66} cy={-170} r={9} fill={P.gold} {...ol(P.gold)} />
        </g>
        <rect x={-140} y={-6} width={280} height={24} rx={8} fill={k("#ffe7c7")} {...ol(k("#ffe7c7"))} />
        <rect x={-120} y={16} width={240} height={22} rx={8} fill={k("#ffe7c7")} {...ol(k("#ffe7c7"))} />
        {/* wall lamp */}
        <rect x={130} y={-300} width={30} height={46} rx={10} fill={hx("#fff8e0", T.lit, lit)} {...ol("#ffb21f", 2)} />
        {lit > 0.02 && <circle cx={145} cy={-277} r={90} fill="url(#ldGlow)" opacity={lit} />}
      </g>
      <RoundWin x={720} y={430} r={90} lit={lit} />
      <path d="M612 360 Q640 470 600 540 L620 540 Q680 450 650 350Z M828 360 Q800 470 840 540 L820 540 Q760 450 790 350Z" fill={k("#ff8fc8")} {...ol(k("#ff8fc8"))} />
      <g transform="translate(720 545)">
        {N(6).map((j) => (
          <circle key={j} cx={-75 + j * 30} cy={-12 + Math.sin(t * 2 + j) * 2} r={12} fill={FLOWER_C[j % FLOWER_C.length]} {...ol(FLOWER_C[j % FLOWER_C.length], 1.6)} />
        ))}
        <rect x={-100} y={-6} width={200} height={34} rx={8} fill={k("#ff7aa8")} {...ol(k("#ff7aa8"))} />
      </g>
      {/* garden bed */}
      <path d="M-500 860 Q-500 800 -440 800 L40 800 Q100 800 100 860Z" fill={soil} {...ol(soil)} />
      {N(6).map((i) => (
        <g key={i} transform={`translate(${-420 + i * 90} 812) rotate(${Math.sin(t * 1.8 + i) * 5})`}>
          <path d="M0 0 Q-16 -40 -6 -60 M0 0 Q4 -50 16 -64 M0 0 Q14 -30 26 -40" stroke={k("#3fb84f")} strokeWidth={8} fill="none" strokeLinecap="round" />
          {i % 2 === 0 && <path d="M-8 2 L8 2 L0 26Z" fill={k("#ff8a1f")} {...ol(k("#ff8a1f"), 2)} />}
          {i % 2 === 1 && <circle cy={-66} r={12} fill={k("#ff5a5a")} {...ol(k("#ff5a5a"), 2)} />}
        </g>
      ))}
      <FlowerBed x0={1050} x1={1200} y={800} t={t} n={3} seed="yfence" />
      <FlowerBed x0={2550} x1={3600} y={800} t={t} n={12} seed="yfence2" />
    </g>
  );
};

// ---------------------------------------------------------------- the TAP (side view) + drip
// Origin at the tap's foot on the sink deck. The spout tip is at TAP_TIP (local, scale 1). turn = handle rotation in degrees.
// flow 0..1 = water running, `fall` = how far the stream falls (px, scale 1) before splashing.
export const TAP_TIP = [58, -52] as const;
export const Tap: React.FC<{ readonly t: number; readonly turn?: number; readonly flow?: number; readonly fall?: number; readonly s?: number; readonly face?: number; readonly shine?: number }> = ({ t, turn = 0, flow = 0, fall = 90, s = 1, face = 1, shine = 0 }) => {
  const m = "#cfe0f2";
  const mD = "#9fb4cc";
  const F = clamp01(flow);
  return (
    <g transform={`scale(${s * face} ${s})`}>
      <ellipse cx={0} cy={0} rx={26} ry={8} fill={mD} {...ol(mD, 2)} />
      <rect x={-11} y={-84} width={22} height={84} rx={9} fill={m} {...ol(m, 2)} />
      <path d="M-4 -84 Q-4 -104 22 -104 L40 -104 Q64 -104 64 -78 L64 -54 L52 -54 L52 -76 Q52 -90 40 -90 L6 -90Z" fill={m} {...ol(m, 2)} />
      <rect x={-3} y={-80} width={6} height={64} rx={3} fill="#ffffff" opacity={0.7} />
      <path d="M18 -100 L40 -100" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      {/* handle: a cross knob on top that turns */}
      <g transform={`translate(0 -112) rotate(${turn})`}>
        <rect x={-32} y={-7} width={64} height={14} rx={7} fill={m} {...ol(m, 2)} />
        <rect x={-7} y={-22} width={14} height={30} rx={7} fill={m} {...ol(m, 2)} />
        <circle r={10} fill="#ff5a6a" {...ol("#ff5a6a", 2)} />
        <circle r={4} fill="#ffffff" />
      </g>
      <rect x={-6} y={-112} width={12} height={22} fill={m} />
      {shine > 0.01 && (
        <path transform={`translate(30 -120) scale(${0.6 + shine * 0.6})`} d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3Z" fill="#ffffff" opacity={shine * (0.6 + 0.4 * Math.sin(t * 6))} />
      )}
      {/* the stream */}
      {F > 0.01 && (
        <g>
          <path
            d={`M${TAP_TIP[0] - 5 * F} ${TAP_TIP[1]} Q${TAP_TIP[0] - 4 * F + Math.sin(t * 20) * 1.5} ${TAP_TIP[1] + fall * 0.5} ${TAP_TIP[0] - 3 * F} ${TAP_TIP[1] + fall} L${TAP_TIP[0] + 3 * F} ${TAP_TIP[1] + fall} Q${TAP_TIP[0] + 4 * F + Math.sin(t * 23) * 1.5} ${TAP_TIP[1] + fall * 0.5} ${TAP_TIP[0] + 5 * F} ${TAP_TIP[1]}Z`}
            fill="#8fdcff"
            opacity={0.9}
          />
          <path d={`M${TAP_TIP[0]} ${TAP_TIP[1]} L${TAP_TIP[0]} ${TAP_TIP[1] + fall}`} stroke="#ffffff" strokeWidth={2.4} strokeDasharray="10 14" strokeDashoffset={-t * 300} opacity={0.85} />
          {N(5).map((i) => {
            const u = (t * 3 + i / 5) % 1;
            const a = (i / 5) * Math.PI - Math.PI;
            return <circle key={i} cx={TAP_TIP[0] + Math.cos(a) * 26 * u * (0.6 + F)} cy={TAP_TIP[1] + fall - Math.sin(-a) * 18 * Math.sin(u * Math.PI)} r={3.5 * F} fill="#bfeaff" opacity={1 - u} />;
          })}
        </g>
      )}
    </g>
  );
};

// A single drop forming at a spout and falling every `period` seconds (starting at `at`), with a plop ring.
export const TapDrip: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly fall?: number; readonly period?: number; readonly at?: number; readonly s?: number; readonly count?: number }> = ({
  t,
  x,
  y,
  fall = 90,
  period = 2,
  at = 0,
  s = 1,
  count = 9999,
}) => {
  if (t < at) return null;
  const n = Math.floor((t - at) / period);
  if (n >= count) return null;
  const u = ((t - at) % period) / period; // 0..1: grow 0–0.55, fall 0.55–0.75, plop 0.75–1
  const grow = clamp01(u / 0.55);
  const f = clamp01((u - 0.55) / 0.2);
  const plop = clamp01((u - 0.75) / 0.25);
  const c = P.water;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {plop === 0 && (
        <g transform={`translate(0 ${f * f * fall + grow * 6})`}>
          <path d={`M0 ${-8 * grow} C${5 * grow} ${-2 * grow} ${8 * grow} ${3 * grow} ${8 * grow} ${7 * grow} A${8 * grow} ${8 * grow} 0 0 1 ${-8 * grow} ${7 * grow} C${-8 * grow} ${3 * grow} ${-5 * grow} ${-2 * grow} 0 ${-8 * grow}Z`} fill={c} {...ol(c, 1.6)} />
          <circle cx={-2.5 * grow} cy={4 * grow} r={2 * grow} fill="#ffffff" opacity={0.85} />
        </g>
      )}
      {plop > 0 && <ellipse cx={0} cy={fall + 10} rx={6 + plop * 28} ry={2 + plop * 6} fill="none" stroke="#8fdcff" strokeWidth={3} opacity={1 - plop} />}
      {plop > 0 &&
        plop < 0.6 &&
        [-1, 1].map((sd) => <circle key={sd} cx={sd * plop * 22} cy={fall + 6 - Math.sin(plop * Math.PI / 0.6) * 14} r={3} fill="#8fdcff" />)}
    </g>
  );
};

// Pedestal bathroom sink with the tap. Origin at the basin's rim centre. water 0..1 fills the bowl (swirl).
export const Sink: React.FC<{ readonly t: number; readonly turn?: number; readonly flow?: number; readonly water?: number; readonly pedestal?: boolean; readonly color?: string; readonly drip?: boolean; readonly dripAt?: number; readonly shine?: number }> = ({
  t,
  turn = 0,
  flow = 0,
  water,
  pedestal = true,
  color = "#ffffff",
  drip = false,
  dripAt = 0,
  shine = 0,
}) => {
  const c = color;
  const inner = hx(c, "#b8d8ff", 0.35);
  const w = water ?? flow * 0.6;
  return (
    <g>
      {pedestal && <path d="M-46 40 Q-30 120 -40 170 L40 170 Q30 120 46 40Z" fill={c} {...ol(c)} />}
      <path d="M-170 0 Q-170 70 -60 80 L60 80 Q170 70 170 0Z" fill={c} {...ol(c)} />
      <ellipse cx={0} cy={0} rx={176} ry={36} fill={c} {...ol(c)} />
      <ellipse cx={0} cy={4} rx={146} ry={24} fill={inner} />
      {w > 0.01 && <ellipse cx={0} cy={8} rx={120 * clamp01(w * 1.5)} ry={16 * clamp01(w * 1.5)} fill="#8fdcff" opacity={0.9} />}
      {w > 0.01 && (
        <g transform="translate(0 10) scale(1 0.2)">
          <path transform={`rotate(${t * 300})`} d="M0 0 C30 -10 50 -40 30 -70 M0 0 C-30 10 -50 40 -30 70" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.8} />
        </g>
      )}
      <ellipse cx={0} cy={12} rx={10} ry={4} fill="#7a8aa8" />
      <g transform="translate(-58 -24)">
        <Tap t={t} turn={turn} flow={flow} fall={64} shine={shine} />
        {drip && <TapDrip t={t} x={TAP_TIP[0]} y={TAP_TIP[1]} fall={60} at={dripAt} period={1.8} />}
      </g>
    </g>
  );
};
export const SINK_TAP_OFFSET = [-58 + TAP_TIP[0], -24 + TAP_TIP[1]] as const; // the spout tip relative to the Sink origin

// ---------------------------------------------------------------- shared room shell
const RoomSvg: React.FC<{ readonly bg: string; readonly cam: Cam; readonly night?: number; readonly dark?: number; readonly children: React.ReactNode; readonly overlay?: React.ReactNode }> = ({ bg, cam, night = 0, dark = 0, children, overlay }) => {
  const v = useView();
  const env = React.useMemo(() => ({ dry: 0, rain: 0, night: night * 0.1, bloom: 0 }), [night]);
  return (
    <EnvCtx.Provider value={env}>
      <AbsoluteFill style={{ backgroundColor: bg }}>
        <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <TownDefs />
          <Layer cam={cam} p={1}>
            {children}
          </Layer>
          {dark > 0.01 && <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="#141a50" opacity={dark * 0.62} style={{ mixBlendMode: "multiply" }} />}
          {overlay}
        </svg>
      </AbsoluteFill>
    </EnvCtx.Provider>
  );
};

// A little window onto the outside (day sky or night with the moon). Origin at its centre.
const OutsideWindow: React.FC<{ readonly t: number; readonly w: number; readonly h: number; readonly night: number; readonly arch?: boolean; readonly yard?: boolean; readonly frame?: string }> = ({ t, w, h, night, arch = true, yard = false, frame = "#ffffff" }) => {
  const id = useUid();
  const shape = arch ? `M${-w / 2} ${h / 2} L${-w / 2} ${-h / 2 + w / 2} A${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h / 2 + w / 2} L${w / 2} ${h / 2}Z` : `M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2}Z`;
  const sky = hx("#5ccbff", "#18236a", night);
  const sky2 = hx("#c9f0ff", "#3a4aa0", night);
  return (
    <g>
      <defs>
        <clipPath id={`${id}w`}>
          <path d={shape} />
        </clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky} />
          <stop offset="1" stopColor={sky2} />
        </linearGradient>
      </defs>
      <path d={shape} fill={frame} {...ol(frame, LW)} transform="scale(1.1 1.06)" />
      <g clipPath={`url(#${id}w)`}>
        <rect x={-w} y={-h} width={w * 2} height={h * 2} fill={`url(#${id}g)`} />
        {night < 0.5 ? (
          <g opacity={1 - night * 2}>
            <Sun t={t} x={w * 0.22} y={-h * 0.2} r={w * 0.12} />
            <Cloud x={((t * 6 + w * 0.3) % (w * 1.6)) - w * 0.8} y={-h * 0.05} s={w / 600} />
          </g>
        ) : (
          <g opacity={(night - 0.5) * 2}>
            <Moon t={t} x={w * 0.15} y={-h * 0.18} r={w * 0.13} />
            {N(10).map((i) => (
              <circle key={i} cx={(rnd(`ws${i}`) - 0.5) * w} cy={(rnd(`wy${i}`) - 0.6) * h * 0.8} r={2.4} fill="#fff6c8" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />
            ))}
          </g>
        )}
        {yard && (
          <g>
            <path d={`M${-w} ${h * 0.18} Q0 ${h * 0.08} ${w} ${h * 0.2} L${w} ${h} L${-w} ${h}Z`} fill={hx("#62d95a", "#2a5a6a", night * 0.6)} />
            <g transform={`translate(${-w * 0.12} ${h * 0.3}) scale(${w / 1500})`}>
              <WaterTankArt t={t} level={1} />
            </g>
            {N(8).map((i) => (
              <rect key={i} x={-w / 2 + i * (w / 7)} y={h * 0.26} width={10} height={h * 0.12} rx={4} fill={hx("#fff4fb", "#6a6aa0", night * 0.6)} />
            ))}
          </g>
        )}
      </g>
      <path d={`M0 ${-h / 2} L0 ${h / 2} M${-w / 2} ${h * 0.08} L${w / 2} ${h * 0.08}`} stroke={frame} strokeWidth={10} />
    </g>
  );
};

// ---------------------------------------------------------------- BATHROOM
// Window 330 · mirror + sink 1000 · towels 1330 · shower 1560–2140 (curtain on a rod at y 140). Floor at y 790;
// actors' feet y ≈ 960–1000 at scale ≈ 1 (Max ≈ 470 px: his mouth is level with the mirror's bottom edge / tap).
export const ROOM_S = { kid: 1, adult: 1, WALLY: 1 };
export const SINK = { x: 1000, y: 640, rim: 640, spout: [1000 + SINK_TAP_OFFSET[0], 640 + SINK_TAP_OFFSET[1]] as const, drain: [1000, 652] as const, mirror: [1000, 330] as const, stand: [1000, 985] as const };
export const MIRROR = { x: 1000, y: 330, rx: 150, ry: 175 };
export const BATH_WINDOW = { x: 330, y: 330 };
export const SHOWER = { x: 1850, y: 985, head: [1850, 220] as const, x0: 1560, x1: 2140 };

export const Bathroom: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly tap?: number; // water running 0..1
  readonly turn?: number; // tap handle angle (degrees)
  readonly drip?: boolean; // a slow drip from the sink tap
  readonly dripAt?: number;
  readonly showerOn?: number; // 0..1
  readonly steam?: number; // 0..1 (also fogs the mirror)
  readonly curtain?: number; // 0 = pushed aside … 1 = closed (drawn in front of actors)
  readonly night?: number;
  readonly dark?: number; // the hook's dark bathroom 0..1
  readonly shine?: number; // a twinkle on the tap 0..1
  readonly mirror?: React.ReactNode; // world coordinates, clipped to the mirror glass (e.g. Wally appears in it)
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, tap = 0, turn = 0, drip = false, dripAt = 0, showerOn = 0, steam = 0, curtain = 0.15, night = 0, dark = 0, shine = 0, mirror, behind, children, front, overlay }) => {
  const id = useUid();
  return (
    <RoomSvg bg="#a7e8ff" cam={cam} night={night} dark={dark} overlay={overlay}>
      <BathShell t={t} night={night} />
      {/* mirror */}
      <defs>
        <clipPath id={`${id}m`}>
          <ellipse cx={MIRROR.x} cy={MIRROR.y} rx={MIRROR.rx} ry={MIRROR.ry} />
        </clipPath>
      </defs>
      <ellipse cx={MIRROR.x} cy={MIRROR.y} rx={MIRROR.rx + 18} ry={MIRROR.ry + 18} fill="#ffd23f" {...ol("#ffd23f")} />
      <ellipse cx={MIRROR.x} cy={MIRROR.y} rx={MIRROR.rx} ry={MIRROR.ry} fill="#dff6ff" {...ol("#bfe6ff", 2)} />
      <g clipPath={`url(#${id}m)`}>
        <path d={`M${MIRROR.x - 140} ${MIRROR.y - 40} L${MIRROR.x - 40} ${MIRROR.y - 160} L${MIRROR.x - 10} ${MIRROR.y - 160} L${MIRROR.x - 110} ${MIRROR.y - 40}Z M${MIRROR.x - 90} ${MIRROR.y + 40} L${MIRROR.x + 40} ${MIRROR.y - 100} L${MIRROR.x + 56} ${MIRROR.y - 100} L${MIRROR.x - 74} ${MIRROR.y + 40}Z`} fill="#ffffff" opacity={0.7} />
        {mirror}
        {steam > 0.01 && <ellipse cx={MIRROR.x} cy={MIRROR.y} rx={MIRROR.rx} ry={MIRROR.ry} fill="#f4fbff" opacity={steam * 0.75} />}
      </g>
      <rect x={MIRROR.x - 120} y={MIRROR.y + MIRROR.ry + 26} width={240} height={18} rx={8} fill="#ffffff" {...ol("#ffffff")} />
      {/* toothbrush cup + soap on the shelf under the mirror */}
      <g transform={`translate(${MIRROR.x - 104} ${MIRROR.y + MIRROR.ry + 26})`}>
        <path d="M-6 -60 L-2 -110 M10 -58 L18 -106" stroke="#ff5fa2" strokeWidth={7} strokeLinecap="round" />
        <path d="M-6 -60 L-2 -110" stroke="#3fa9ff" strokeWidth={7} strokeLinecap="round" transform="translate(-6 0)" />
        <rect x={-6} y={-112} width={10} height={14} rx={3} fill="#ffffff" />
        <path d="M-22 0 L-26 -62 L26 -62 L22 0Z" fill="#7ee081" {...ol("#7ee081")} />
      </g>
      <g transform={`translate(${MIRROR.x + 80} ${MIRROR.y + MIRROR.ry + 26})`}>
        <rect x={-28} y={-26} width={56} height={26} rx={12} fill="#ff9ad5" {...ol("#ff9ad5")} />
        <circle cx={-6} cy={-36} r={7} fill="#ffffff" opacity={0.8} />
        <circle cx={10} cy={-44} r={5} fill="#ffffff" opacity={0.7} />
      </g>
      {/* towels */}
      <g transform="translate(1330 470)">
        <rect x={-110} y={-10} width={220} height={16} rx={8} fill="#cfe0f2" {...ol("#cfe0f2")} />
        <path d="M-96 0 L-96 210 Q-70 222 -44 210 L-44 0Z" fill="#ffd23f" {...ol("#ffd23f")} transform={`rotate(${Math.sin(t * 1.1) * 0.8} -70 0)`} />
        <path d="M-30 0 L-30 240 Q10 252 50 240 L50 0Z" fill="#ff8fc8" {...ol("#ff8fc8")} transform={`rotate(${Math.sin(t * 1.1 + 1) * 0.8} 10 0)`} />
        {[0, 1].map((i) => (
          <path key={i} d={`M-30 ${180 + i * 20} L50 ${180 + i * 20}`} stroke="#ffffff" strokeWidth={6} />
        ))}
      </g>
      {/* shower: the head + spray (behind actors) */}
      <ShowerBack t={t} on={showerOn} />
      {behind}
      <g transform={`translate(${SINK.x} ${SINK.rim})`}>
        <Sink t={t} turn={turn} flow={tap} drip={drip} dripAt={dripAt} shine={shine} />
      </g>
      {/* bath mat */}
      <rect x={1180} y={968} width={300} height={50} rx={24} fill="#ffb84d" {...ol("#ffb84d")} />
      {N(5).map((i) => (
        <circle key={i} cx={1215 + i * 58} cy={993} r={9} fill="#fff1c4" />
      ))}
      {children}
      <ShowerCurtain t={t} closed={curtain} />
      {showerOn > 0.01 && <ShowerSpray t={t} on={showerOn} front />}
      <Steam t={t} amount={steam} />
      {front}
    </RoomSvg>
  );
};

const BathShell: React.FC<{ readonly t: number; readonly night: number }> = ({ t, night }) => {
  const k = useK();
  const wall = k("#a7e8ff");
  const tile = k("#7fd9f2");
  const band = k("#ff9ad5");
  const floorA = k("#c9b5ff");
  const floorB = k("#f1eaff");
  return (
    <g>
      <rect x={-3000} y={-1800} width={7000} height={2300} fill={wall} />
      {N(28).map((r) => (
        <path key={r} d={`M-3000 ${-1800 + r * 80} L4000 ${-1800 + r * 80}`} stroke={hx(wall, "#ffffff", 0.35)} strokeWidth={3} />
      ))}
      <rect x={-3000} y={440} width={7000} height={360} fill={tile} />
      {N(6).map((r) => (
        <path key={r} d={`M-3000 ${500 + r * 60} L4000 ${500 + r * 60}`} stroke={hx(tile, "#ffffff", 0.4)} strokeWidth={3} />
      ))}
      {N(117).map((c) => (
        <path key={c} d={`M${-3000 + c * 60} 440 L${-3000 + c * 60} 800`} stroke={hx(tile, "#ffffff", 0.4)} strokeWidth={3} />
      ))}
      <rect x={-3000} y={428} width={7000} height={26} fill={band} {...ol(band)} />
      {/* floor: checkerboard */}
      <rect x={-3000} y={790} width={7000} height={2000} fill={floorB} />
      {N(28).map((r) => N(60).map((c) => ((r + c) % 2 ? null : <rect key={`${r}-${c}`} x={-3000 + c * 120} y={790 + r * 64} width={120} height={64} fill={floorA} opacity={0.85} />)))}
      <path d="M-3000 792 L4000 792" stroke={hx(floorA, "#6a4ac0", 0.3)} strokeWidth={5} />
      {/* skirting */}
      <rect x={-3000} y={776} width={7000} height={18} fill={k("#ffffff")} />
      {/* window */}
      <g transform={`translate(${BATH_WINDOW.x} ${BATH_WINDOW.y})`}>
        <OutsideWindow t={t} w={260} h={300} night={night} />
        <rect x={-160} y={160} width={320} height={22} rx={8} fill={k("#ffffff")} {...ol(k("#ffffff"))} />
        {/* rubber duck on the sill */}
        <g transform={`translate(80 160) rotate(${Math.sin(t * 2) * 4})`}>
          <ellipse cx={0} cy={-22} rx={30} ry={22} fill={P.duck} {...ol(P.duck)} />
          <circle cx={14} cy={-48} r={18} fill={P.duck} {...ol(P.duck)} />
          <path d="M30 -48 L44 -44 L30 -38Z" fill="#ff8a1f" {...ol("#ff8a1f", 1.6)} />
          <circle cx={20} cy={-52} r={3.5} fill={FEAT} />
        </g>
        <g transform="translate(-90 160)">
          <path d="M-22 0 L-26 -40 L26 -40 L22 0Z" fill={k("#ff8a3d")} {...ol(k("#ff8a3d"))} />
          {N(5).map((i) => (
            <path key={i} d={`M0 -40 Q${(i - 2) * 14} -70 ${(i - 2) * 22} ${-86 + Math.abs(i - 2) * 10}`} stroke={k("#3fb84f")} strokeWidth={7} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t * 1.5 + i) * 3})`} />
          ))}
        </g>
      </g>
      {/* ceiling light strip above the mirror */}
      <rect x={880} y={100} width={240} height={26} rx={13} fill="#fff8d0" {...ol("#ffe08a", 2)} />
    </g>
  );
};

const ShowerBack: React.FC<{ readonly t: number; readonly on: number }> = ({ t, on }) => {
  const k = useK();
  const tile = k("#5fc8ff");
  const tray = k("#ffffff");
  const m = "#cfe0f2";
  return (
    <g>
      <rect x={SHOWER.x0} y={140} width={SHOWER.x1 - SHOWER.x0 + 2000} height={650} fill={tile} />
      {N(12).map((r) => (
        <path key={r} d={`M${SHOWER.x0} ${140 + r * 56} L${SHOWER.x1 + 2000} ${140 + r * 56}`} stroke={hx(tile, "#ffffff", 0.35)} strokeWidth={3} />
      ))}
      {N(40).map((c) => (
        <path key={c} d={`M${SHOWER.x0 + c * 56} 140 L${SHOWER.x0 + c * 56} 790`} stroke={hx(tile, "#ffffff", 0.35)} strokeWidth={3} />
      ))}
      <rect x={SHOWER.x0 - 20} y={790} width={SHOWER.x1 - SHOWER.x0 + 2040} height={36} rx={10} fill={tray} {...ol(tray)} />
      {/* pipe + head + valve */}
      <path d={`M${SHOWER.x0 + 60} 600 L${SHOWER.x0 + 60} 180 Q${SHOWER.x0 + 60} 150 ${SHOWER.x0 + 90} 150 L${SHOWER.head[0] - 30} 150 Q${SHOWER.head[0]} 150 ${SHOWER.head[0]} 180 L${SHOWER.head[0]} 196`} stroke={m} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={`M${SHOWER.head[0] - 70} ${SHOWER.head[1] + 16} Q${SHOWER.head[0]} ${SHOWER.head[1] - 40} ${SHOWER.head[0] + 70} ${SHOWER.head[1] + 16}Z`} fill={m} {...ol(m)} />
      {N(6).map((i) => (
        <circle key={i} cx={SHOWER.head[0] - 50 + i * 20} cy={SHOWER.head[1] + 10} r={3} fill="#8fa2ba" />
      ))}
      <circle cx={SHOWER.x0 + 60} cy={560} r={30} fill={m} {...ol(m)} />
      <circle cx={SHOWER.x0 + 60} cy={560} r={14} fill={on > 0.5 ? "#ff5a6a" : "#3fa9ff"} {...ol("#3fa9ff", 2)} />
      {on > 0.01 && <ShowerSpray t={t} on={on} />}
    </g>
  );
};

const ShowerSpray: React.FC<{ readonly t: number; readonly on: number; readonly front?: boolean }> = ({ t, on, front }) => (
  <g opacity={on * (front ? 0.45 : 0.9)}>
    {N(front ? 6 : 12).map((i) => {
      const x0 = SHOWER.head[0] - 50 + (i % 6) * 20;
      const spread = (x0 - SHOWER.head[0]) * 4.4;
      return (
        <path
          key={i}
          d={`M${x0} ${SHOWER.head[1] + 14} L${SHOWER.head[0] + spread} 980`}
          stroke="#e6f8ff"
          strokeWidth={front ? 3 : 4}
          strokeDasharray="30 26"
          strokeDashoffset={-t * 900 - i * 13}
          strokeLinecap="round"
        />
      );
    })}
    {!front &&
      N(8).map((i) => {
        const u = (t * 2 + i / 8) % 1;
        return <circle key={`d${i}`} cx={SHOWER.head[0] + (rnd(`sd${i}`) - 0.5) * 420} cy={980 - Math.sin(u * Math.PI) * 30} r={4} fill="#e6f8ff" opacity={1 - u} />;
      })}
  </g>
);

const ShowerCurtain: React.FC<{ readonly t: number; readonly closed: number }> = ({ t, closed }) => {
  const k = useK();
  const c = k("#ff8fc8");
  const w = mix(140, SHOWER.x1 - SHOWER.x0 + 20, clamp01(closed));
  const x0 = SHOWER.x0 - 10;
  const folds = Math.max(3, Math.round(w / 70));
  const fw = w / folds;
  let d = `M${x0} 150`;
  for (let i = 0; i < folds; i++) d += ` Q${x0 + i * fw + fw / 2} ${170} ${x0 + (i + 1) * fw} 150`;
  d += ` L${x0 + w + Math.sin(t * 1.4) * 8} 940`;
  for (let i = folds; i > 0; i--) d += ` Q${x0 + i * fw - fw / 2 + Math.sin(t * 1.4 + i) * 6} ${960} ${x0 + (i - 1) * fw} 940`;
  d += "Z";
  return (
    <g>
      <rect x={SHOWER.x0 - 30} y={130} width={SHOWER.x1 - SHOWER.x0 + 60} height={14} rx={7} fill="#cfe0f2" {...ol("#cfe0f2")} />
      <path d={d} fill={c} {...ol(c)} />
      {N(folds).map((i) => (
        <path key={i} d={`M${x0 + (i + 0.5) * fw} 170 L${x0 + (i + 0.5) * fw + Math.sin(t * 1.4 + i) * 4} 930`} stroke={hx(c, "#ffffff", 0.3)} strokeWidth={6} opacity={0.6} />
      ))}
      {N(folds * 5).map((i) => {
        const col = i % folds;
        const row = Math.floor(i / folds);
        return <path key={`d${i}`} transform={`translate(${x0 + (col + 0.25) * fw} ${240 + row * 150 + (col % 2) * 70})`} d="M0 -12 C6 -4 10 1 10 6 A10 10 0 0 1 -10 6 C-10 1 -6 -4 0 -12Z" fill="#7fd6ff" opacity={0.9} />;
      })}
      {N(folds + 1).map((i) => (
        <circle key={`r${i}`} cx={x0 + i * fw} cy={146} r={9} fill="none" stroke="#9fb4cc" strokeWidth={4} />
      ))}
    </g>
  );
};

// Soft steam puffs drifting up from the shower and spreading across the room (amount 0..1)
export const Steam: React.FC<{ readonly t: number; readonly amount: number; readonly x?: number; readonly y?: number; readonly spread?: number }> = ({ t, amount, x = SHOWER.x, y = 700, spread = 1 }) => {
  if (amount <= 0.01) return null;
  return (
    <g opacity={amount}>
      {N(16).map((i) => {
        const u = (t * 0.12 + i / 16) % 1;
        const xx = x + (rnd(`stx${i}`) - 0.6) * 700 * spread - u * 600 * spread * amount;
        const yy = y - u * 700 + Math.sin(t + i) * 20;
        const r = 90 + u * 160;
        return <circle key={i} cx={xx} cy={yy} r={r} fill="url(#ldSteam)" opacity={Math.sin(u * Math.PI) * 0.9} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- KITCHEN
// Table 360 (left) · counter 820–1780 with the sink at 1200 under the window to the yard · fridge 1960. Floor at y 790;
// actors' feet y ≈ 960–1000 at scale ≈ 1. Mom at the sink: x ≈ 1150, y 990.
export const KITCHEN = { sink: [1200, 640] as const, spout: [1200 - 52 + TAP_TIP[0] * 1.15, 636 + TAP_TIP[1] * 1.15] as const, counter: { x0: 820, x1: 1780, top: 636 }, fridge: 1960, table: { x: 360, top: 700 }, window: [1210, 300] as const, stand: [1150, 990] as const };
export const Kitchen: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly tap?: number;
  readonly turn?: number;
  readonly night?: number;
  readonly behind?: React.ReactNode;
  readonly onCounter?: React.ReactNode; // world, on the counter (behind the actors)
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, tap = 0, turn = 0, night = 0, behind, onCounter, children, front, overlay }) => (
  <RoomSvg bg="#fff0a0" cam={cam} night={night} overlay={overlay}>
    <KitchenShell t={t} night={night} tap={tap} turn={turn} />
    {onCounter}
    {behind}
    {children}
    {front}
  </RoomSvg>
);

const KitchenShell: React.FC<{ readonly t: number; readonly night: number; readonly tap: number; readonly turn: number }> = ({ t, night, tap, turn }) => {
  const k = useK();
  const wall = k("#fff0a0");
  const tileA = k("#7fe6d8");
  const cab = k("#6fd6b8");
  const top = k("#ff8a5c");
  const floorA = k("#ffb86b");
  const floorB = k("#ffe0b3");
  const fridge = k("#bfe6ff");
  const wood = k("#ffb26b");
  const C = KITCHEN.counter;
  return (
    <g>
      <rect x={-3000} y={-1800} width={7000} height={2600} fill={wall} />
      {N(26).map((r) =>
        N(70).map((c) => <circle key={`${r}-${c}`} cx={-3000 + c * 100 + (r % 2) * 50} cy={-1800 + r * 90} r={9} fill={hx(wall, "#ffffff", 0.55)} />),
      )}
      {/* floor */}
      <rect x={-3000} y={790} width={7000} height={2000} fill={floorB} />
      {N(28).map((r) => N(60).map((c) => ((r + c) % 2 ? null : <rect key={`${r}-${c}`} x={-3000 + c * 110} y={790 + r * 64} width={110} height={64} fill={floorA} opacity={0.8} />)))}
      <rect x={-3000} y={776} width={7000} height={18} fill={k("#ffffff")} />
      {/* backsplash + window */}
      <rect x={C.x0} y={430} width={C.x1 - C.x0} height={C.top - 430} fill={tileA} />
      {N(5).map((r) => (
        <path key={r} d={`M${C.x0} ${430 + r * 42} L${C.x1} ${430 + r * 42}`} stroke={hx(tileA, "#ffffff", 0.45)} strokeWidth={3} />
      ))}
      {N(17).map((c) => (
        <path key={c} d={`M${C.x0 + c * 60} 430 L${C.x0 + c * 60} ${C.top}`} stroke={hx(tileA, "#ffffff", 0.45)} strokeWidth={3} />
      ))}
      <g transform={`translate(${KITCHEN.window[0]} ${KITCHEN.window[1]})`}>
        <OutsideWindow t={t} w={300} h={240} night={night} arch={false} yard />
        <path d="M-180 -140 Q-120 -40 -175 120 L-150 120 Q-100 0 -150 -140Z M180 -140 Q120 -40 175 120 L150 120 Q100 0 150 -140Z" fill={k("#ff6b6b")} {...ol(k("#ff6b6b"))} />
        <rect x={-190} y={-150} width={380} height={18} rx={8} fill={k("#ff6b6b")} {...ol(k("#ff6b6b"))} />
      </g>
      {/* upper cabinets */}
      {[
        [C.x0, 1010],
        [1410, C.x1],
      ].map(([a, b], i) => (
        <g key={i}>
          <rect x={a} y={120} width={b - a} height={240} rx={12} fill={cab} {...ol(cab)} />
          {N(Math.round((b - a) / 120)).map((j) => (
            <g key={j}>
              <rect x={a + 12 + j * ((b - a) / Math.round((b - a) / 120))} y={136} width={(b - a) / Math.round((b - a) / 120) - 24} height={208} rx={10} fill={hx(cab, "#ffffff", 0.2)} {...ol(cab, 2)} />
              <circle cx={a + (j + 0.5) * ((b - a) / Math.round((b - a) / 120))} cy={320} r={8} fill={P.gold} {...ol(P.gold, 1.6)} />
            </g>
          ))}
        </g>
      ))}
      {/* counter */}
      <rect x={C.x0} y={C.top + 14} width={C.x1 - C.x0} height={790 - C.top - 14} fill={cab} {...ol(cab)} />
      {N(4).map((j) => (
        <g key={j}>
          <rect x={C.x0 + 16 + j * 236} y={C.top + 34} width={210} height={110} rx={10} fill={hx(cab, "#ffffff", 0.2)} {...ol(cab, 2)} />
          <rect x={C.x0 + 91 + j * 236} y={C.top + 50} width={60} height={12} rx={6} fill={P.gold} {...ol(P.gold, 1.6)} />
        </g>
      ))}
      <rect x={C.x0 - 20} y={C.top - 6} width={C.x1 - C.x0 + 40} height={26} rx={10} fill={top} {...ol(top)} />
      {/* sink bowl in the counter + tap */}
      <ellipse cx={KITCHEN.sink[0]} cy={C.top} rx={130} ry={14} fill={k("#c6d3e3")} {...ol(k("#c6d3e3"))} />
      <ellipse cx={KITCHEN.sink[0]} cy={C.top + 1} rx={110} ry={9} fill={k("#8fa2ba")} />
      <g transform={`translate(${KITCHEN.sink[0] - 52} ${C.top - 4})`}>
        <Tap t={t} turn={turn} flow={tap} fall={46} s={1.15} />
      </g>
      {/* things on the counter */}
      <g transform={`translate(${C.x0 + 110} ${C.top - 6})`}>
        <path d="M-40 0 L-46 -80 L46 -80 L40 0Z" fill={k("#ff5fa2")} {...ol(k("#ff5fa2"))} />
        <path d="M-30 -80 L-30 -110 M0 -80 L4 -120 M28 -80 L34 -104" stroke={k("#c98a5a")} strokeWidth={8} strokeLinecap="round" />
      </g>
      <g transform={`translate(${C.x1 - 70} ${C.top - 6})`}>
        <path d="M-34 0 L-40 -54 L40 -54 L34 0Z" fill={k("#ffa53d")} {...ol(k("#ffa53d"))} />
        {N(6).map((i) => (
          <path key={i} d={`M0 -54 Q${(i - 2.5) * 16} -100 ${(i - 2.5) * 30} ${-130 + Math.abs(i - 2.5) * 16}`} stroke={k("#3fb84f")} strokeWidth={9} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t * 1.4 + i) * 3})`} />
        ))}
      </g>
      {/* fridge with the kids' drawings */}
      <g transform={`translate(${KITCHEN.fridge} 790)`}>
        <rect x={-130} y={-640} width={260} height={640} rx={24} fill={fridge} {...ol(fridge)} />
        <path d="M-130 -420 L130 -420" stroke={hx(fridge, "#4a7ab0", 0.3)} strokeWidth={5} />
        <rect x={-110} y={-600} width={14} height={130} rx={7} fill={k("#c6d3e3")} {...ol(k("#c6d3e3"))} />
        <rect x={-110} y={-380} width={14} height={180} rx={7} fill={k("#c6d3e3")} {...ol(k("#c6d3e3"))} />
        {/* drawing 1: sun + house */}
        <g transform="translate(20 -560) rotate(-4)">
          <rect x={-60} y={-46} width={120} height={92} fill="#ffffff" {...ol("#ffffff")} />
          <circle cx={30} cy={-20} r={14} fill="#ffd23f" />
          <rect x={-40} y={0} width={44} height={34} fill="#ff6b6b" />
          <path d="M-46 2 L-18 -22 L10 2Z" fill="#3fa9ff" />
          <circle cx={0} cy={-52} r={7} fill="#ff5a5a" {...ol("#ff5a5a", 1.6)} />
        </g>
        {/* drawing 2: two kids and a drop */}
        <g transform="translate(10 -300) rotate(5)">
          <rect x={-70} y={-56} width={140} height={112} fill="#fff9e6" {...ol("#fff9e6")} />
          {[-36, 0].map((x, i) => (
            <g key={x} transform={`translate(${x} 10)`}>
              <circle cy={-24} r={11} fill="none" stroke={["#ff8a1f", "#a05cff"][i]} strokeWidth={4} />
              <path d="M0 -13 L0 14 M-12 0 L12 0 M0 14 L-9 30 M0 14 L9 30" stroke={["#ff8a1f", "#a05cff"][i]} strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
          <path d="M40 -20 C48 -8 54 2 54 10 A14 14 0 0 1 26 10 C26 2 32 -8 40 -20Z" fill="#38b6ff" />
          <circle cx={0} cy={-62} r={7} fill="#3fa9ff" {...ol("#3fa9ff", 1.6)} />
        </g>
        <circle cx={60} cy={-420} r={9} fill="#7ee081" {...ol("#7ee081", 1.6)} />
      </g>
      {/* wall clock */}
      <g transform="translate(560 240)">
        <circle r={64} fill={k("#ffffff")} {...ol(k("#ff8fc8"), 8)} />
        {N(12).map((i) => (
          <circle key={i} cx={Math.sin((i * Math.PI) / 6) * 48} cy={-Math.cos((i * Math.PI) / 6) * 48} r={4} fill="#ff8fc8" />
        ))}
        <path d={`M0 0 L0 -40 M0 0 L${Math.sin(t * 0.5) * 30} ${-Math.cos(t * 0.5) * 30}`} stroke={FEAT} strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* table + chairs */}
      <g transform={`translate(${KITCHEN.table.x} 0)`}>
        {[-220, 220].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <rect x={-56} y={560} width={14} height={130} rx={6} fill={wood} {...ol(wood)} />
            <rect x={42} y={560} width={14} height={130} rx={6} fill={wood} {...ol(wood)} />
            <rect x={-64} y={520} width={128} height={110} rx={30} fill={k("#ff8fc8")} {...ol(k("#ff8fc8"))} />
            <rect x={-70} y={680} width={140} height={22} rx={10} fill={wood} {...ol(wood)} />
            <rect x={-60} y={700} width={14} height={200} rx={6} fill={wood} {...ol(wood)} />
            <rect x={46} y={700} width={14} height={200} rx={6} fill={wood} {...ol(wood)} />
          </g>
        ))}
        <rect x={-170} y={KITCHEN.table.top + 20} width={20} height={240} rx={8} fill={wood} {...ol(wood)} />
        <rect x={150} y={KITCHEN.table.top + 20} width={20} height={240} rx={8} fill={wood} {...ol(wood)} />
        <rect x={-240} y={KITCHEN.table.top} width={480} height={30} rx={12} fill={wood} {...ol(wood)} />
        {/* fruit bowl + jug */}
        <g transform={`translate(-60 ${KITCHEN.table.top})`}>
          {[
            [-30, -26, "#ff5a5a"],
            [0, -34, "#ffd23f"],
            [28, -24, "#ff8a1f"],
          ].map(([x, y, c], i) => (
            <circle key={i} cx={x as number} cy={y as number} r={20} fill={k(c as string)} {...ol(k(c as string))} />
          ))}
          <path d="M-56 -20 Q-50 6 0 6 Q50 6 56 -20Z" fill={k("#3fa9ff")} {...ol(k("#3fa9ff"))} />
        </g>
        <g transform={`translate(110 ${KITCHEN.table.top})`}>
          <path d="M-26 0 L-30 -86 L30 -86 L26 0Z" fill="#e6f8ff" opacity={0.85} {...ol("#bfe6ff")} />
          <path d="M30 -70 Q56 -60 30 -24" stroke="#bfe6ff" strokeWidth={8} fill="none" />
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- SCHOOL
// A bright corridor: coat hooks −100…300 · four low sinks at x 640, 900, 1160, 1420 (rim y 660) under the "CHECK THE TAP!"
// sign (centre 1030, 240) · posters 1700–2300 · classroom door 2500. Floor y 790; feet y ≈ 960–1000 at scale ≈ 1.
export const SCHOOL = { sinks: [640, 900, 1160, 1420] as const, rim: 660, spouts: [640, 900, 1160, 1420].map((x) => [x + SINK_TAP_OFFSET[0] * 0.8, 660 + SINK_TAP_OFFSET[1] * 0.8] as const), sign: [1030, 240] as const, door: 2500 };
export const School: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly sign?: number; // the "CHECK THE TAP!" sign 0..1 pops in
  readonly taps?: readonly number[]; // flow for each sink 0..1
  readonly turns?: readonly number[];
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, sign = 1, taps = [], turns = [], behind, children, front, overlay }) => (
  <RoomSvg bg="#c8ecff" cam={cam} overlay={overlay}>
    <SchoolShell t={t} />
    {SCHOOL.sinks.map((x, i) => (
      <g key={x} transform={`translate(${x} ${SCHOOL.rim}) scale(0.8)`}>
        <Sink t={t + i * 0.3} flow={taps[i] ?? 0} turn={turns[i] ?? 0} pedestal={false} color={["#ffffff", "#fff4fb", "#ffffff", "#fff4fb"][i]} />
        <path d="M-40 80 L-30 170 L30 170 L40 80" fill="#e6eef8" {...ol("#e6eef8")} />
      </g>
    ))}
    {sign > 0.001 && (
      <g transform={`translate(${SCHOOL.sign[0]} ${SCHOOL.sign[1]}) scale(${bo(clamp01(sign))}) rotate(${(1 - clamp01(sign)) * -12 + Math.sin(t * 2) * 1.2})`}>
        <CheckSign t={t} />
      </g>
    )}
    {behind}
    {children}
    {front}
  </RoomSvg>
);

const CheckSign: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <rect x={-470} y={-110} width={940} height={220} rx={40} fill="#ff5a5a" {...ol("#ff5a5a", 4)} />
    <rect x={-450} y={-92} width={900} height={184} rx={30} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="20 14" />
    <SignText x={70} y={34} size={100} fill="#ffe23f" stroke="#b81f3a" w={12}>
      CHECK THE TAP!
    </SignText>
    <g transform="translate(-420 40) scale(0.95)">
      <Tap t={t} flow={0} shine={1} />
      <TapDrip t={t} x={TAP_TIP[0]} y={TAP_TIP[1]} fall={50} period={1.6} />
    </g>
  </g>
);

const SchoolShell: React.FC<{ readonly t: number }> = ({ t }) => {
  const wall = "#c8ecff";
  const dado = "#ffd166";
  const floorA = "#a8e6cf";
  const floorB = "#ffffff";
  return (
    <g>
      <rect x={-3000} y={-1800} width={7000} height={2400} fill={wall} />
      {/* high windows */}
      {N(8).map((i) => (
        <g key={i} transform={`translate(${-700 + i * 520} 60)`}>
          <rect x={-150} y={-90} width={300} height={140} rx={20} fill="#ffffff" {...ol("#ffffff")} />
          <rect x={-136} y={-78} width={272} height={116} rx={14} fill="#7fd6ff" />
          <Cloud x={((t * 8 + i * 90) % 300) - 150} y={-10} s={0.4} />
          <path d="M0 -78 L0 38" stroke="#ffffff" strokeWidth={8} />
        </g>
      ))}
      <rect x={-3000} y={560} width={7000} height={240} fill={dado} />
      <rect x={-3000} y={548} width={7000} height={20} fill="#ff8fc8" {...ol("#ff8fc8")} />
      {N(70).map((c) => (
        <path key={c} d={`M${-3000 + c * 100} 568 L${-3000 + c * 100} 790`} stroke={hx(dado, "#ffffff", 0.35)} strokeWidth={4} />
      ))}
      <rect x={-3000} y={790} width={7000} height={2000} fill={floorB} />
      {N(28).map((r) => N(70).map((c) => ((r + c) % 2 ? null : <rect key={`${r}-${c}`} x={-3000 + c * 100} y={790 + r * 60} width={100} height={60} fill={floorA} opacity={0.8} />)))}
      <rect x={-3000} y={776} width={7000} height={18} fill="#ffffff" />
      {/* mirror strip over the sinks */}
      <rect x={480} y={410} width={1100} height={120} rx={20} fill="#e6f8ff" {...ol("#bfe6ff", 3)} />
      <path d="M560 500 L620 430 M600 500 L660 430 M1300 500 L1360 430" stroke="#ffffff" strokeWidth={8} opacity={0.8} strokeLinecap="round" />
      {/* coat hooks with backpacks */}
      {N(4).map((i) => {
        const c = ["#ff5a5a", "#3fa9ff", "#ffd23f", "#a05cff"][i];
        return (
          <g key={i} transform={`translate(${-120 + i * 130} 400)`}>
            <circle r={9} fill="#8fa2ba" />
            <g transform={`rotate(${Math.sin(t * 1.2 + i) * 1.5})`}>
              <rect x={-44} y={10} width={88} height={120} rx={26} fill={c} {...ol(c)} />
              <rect x={-30} y={70} width={60} height={46} rx={12} fill={hx(c, "#ffffff", 0.3)} {...ol(c, 2)} />
            </g>
          </g>
        );
      })}
      {/* posters */}
      <g transform="translate(1800 330) rotate(-3)">
        <rect x={-120} y={-150} width={240} height={300} rx={10} fill="#ffffff" {...ol("#ffffff")} />
        <path d="M0 -100 C40 -50 70 -10 70 30 A70 70 0 0 1 -70 30 C-70 -10 -40 -50 0 -100Z" fill="#38b6ff" {...ol("#38b6ff")} />
        <ellipse cx={-24} cy={14} rx={8} ry={12} fill={FEAT} />
        <ellipse cx={24} cy={14} rx={8} ry={12} fill={FEAT} />
        <path d="M-20 44 Q0 62 20 44" stroke={FEAT} strokeWidth={5} fill="none" strokeLinecap="round" />
        <SignText x={0} y={130} size={36} fill="#38b6ff" stroke="#ffffff" w={4}>
          SAVE WATER
        </SignText>
      </g>
      <g transform="translate(2120 300) rotate(4)">
        <rect x={-110} y={-120} width={220} height={240} rx={10} fill="#fff9e6" {...ol("#fff9e6")} />
        {["#ff5a5a", "#ff9a3d", "#ffd23f", "#62d95a", "#3fa9ff", "#a05cff"].map((c, i) => (
          <path key={c} d={`M${-80 + i * 8} 60 A${80 - i * 8} ${80 - i * 8} 0 0 1 ${80 - i * 8} 60`} stroke={c} strokeWidth={9} fill="none" />
        ))}
        <Cloud x={-70} y={64} s={0.3} />
        <Cloud x={70} y={64} s={0.3} />
      </g>
      <g transform="translate(1960 620)">
        <rect x={-100} y={-60} width={200} height={120} rx={10} fill="#ffffff" {...ol("#ffffff")} />
        <path d="M-60 20 Q-30 -30 0 20 Q30 -30 60 20" stroke="#3fa9ff" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={-40} cy={-30} r={14} fill="#ffd23f" />
      </g>
      {/* classroom door */}
      <g transform={`translate(${SCHOOL.door} 790)`}>
        <rect x={-130} y={-470} width={260} height={470} rx={14} fill="#ffffff" {...ol("#ffffff")} />
        <rect x={-110} y={-450} width={220} height={450} rx={10} fill="#3fa9ff" {...ol("#3fa9ff")} />
        <rect x={-70} y={-410} width={140} height={120} rx={12} fill="#d8f4ff" {...ol("#ffffff", 4)} />
        <circle cx={80} cy={-220} r={10} fill={P.gold} {...ol(P.gold)} />
        <rect x={-70} y={-520} width={140} height={44} rx={10} fill="#ffd23f" {...ol("#ffd23f")} />
        <SignText x={0} y={-486} size={30} fill="#ff4f6a" stroke="#ffffff" w={4}>
          CLASS 3
        </SignText>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- SQUARE
// The town square: the town hall behind the mayor's big blue sign (centre x 960; the board is y 300…700 when up and
// rises out of the flower planter, top y 780), a fountain at −260, benches 1700–2100, a podium for the mayor at 1560.
// Floor from y 760; actors' feet y ≈ 960–1060 at scale ≈ 0.6 (crowd), the mayor at the podium y 960.
export const SQUARE = { sign: { x: 960, y0: 300, y1: 700 }, bed: 780, podium: [1560, 960] as const, fountain: -260, crowdY: 1020 };
export const SQUARE_S = { kid: 0.6, adult: 0.6, crowd: 0.55, near: 0.7 };

const MayorSignArt: React.FC<{ readonly t: number; readonly sparkle?: number }> = ({ t, sparkle = 0 }) => {
  const blue = "#2f8cff";
  return (
    <g>
      {[-420, 420].map((x) => (
        <rect key={x} x={x - 22} y={200} width={44} height={400} rx={10} fill="#ffffff" {...ol("#ffffff")} />
      ))}
      <rect x={-580} y={-200} width={1160} height={400} rx={60} fill={blue} {...ol(blue, 5)} />
      <rect x={-552} y={-172} width={1104} height={344} rx={44} fill="none" stroke="#9fe0ff" strokeWidth={8} />
      <SignText x={0} y={-20} size={150} fill="#ffffff" stroke="#1560c8" w={16}>
        SUNNYVILLE
      </SignText>
      <SignText x={0} y={108} size={64} fill="#ffe23f" stroke="#1560c8" w={9}>
        HOME OF THE WATER-SAVING KIDS
      </SignText>
      {/* smiling drops at the corners */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 490} ${-120 + Math.sin(t * 3 + sd) * 6}) rotate(${sd * 8})`}>
          <path d="M0 -50 C16 -28 32 -8 32 12 A32 32 0 0 1 -32 12 C-32 -8 -16 -28 0 -50Z" fill="#9fe0ff" {...ol("#9fe0ff")} />
          <ellipse cx={-10} cy={6} rx={5} ry={7} fill={FEAT} />
          <ellipse cx={10} cy={6} rx={5} ry={7} fill={FEAT} />
          <path d="M-9 22 Q0 30 9 22" stroke={FEAT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {sparkle > 0.01 &&
        N(10).map((i) => {
          const u = (t * 0.8 + i / 10) % 1;
          return <path key={i} transform={`translate(${(rnd(`ms${i}`) - 0.5) * 1150} ${(rnd(`my${i}`) - 0.5) * 380}) scale(${Math.sin(u * Math.PI) * 1.6})`} d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3Z" fill="#ffffff" opacity={sparkle} />;
        })}
    </g>
  );
};
// The mayor's sign on its own (origin at the board centre; 1160 × 400, posts below to y +600)
export const MayorSign = important(MayorSignArt);

// Rainbow bunting along a sagging string from a to b
export const Bunting: React.FC<{ readonly t: number; readonly a: readonly [number, number]; readonly b: readonly [number, number]; readonly sag?: number; readonly n?: number }> = ({ t, a, b, sag = 80, n = 14 }) => {
  const k = useK();
  const pt = (u: number): [number, number] => [mix(a[0], b[0], u), mix(a[1], b[1], u) + Math.sin(u * Math.PI) * sag];
  return (
    <g>
      <path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} stroke="#ffffff" strokeWidth={4} fill="none" />
      {N(n).map((i) => {
        const [x, y] = pt((i + 0.5) / n);
        const c = k(["#ff5a5a", "#ff9a3d", "#ffd23f", "#62d95a", "#3fa9ff", "#a05cff"][i % 6]);
        return <path key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.4 + i) * 8})`} d="M-22 0 L22 0 L0 44Z" fill={c} {...ol(c, 2)} />;
      })}
    </g>
  );
};

const Bench: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => {
  const k = useK();
  const w = k("#ff8a3d");
  const m = k("#7a6bff");
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-130} y={-130} width={260} height={24} rx={10} fill={w} {...ol(w)} />
      <rect x={-130} y={-96} width={260} height={24} rx={10} fill={w} {...ol(w)} />
      <rect x={-140} y={-60} width={280} height={24} rx={10} fill={w} {...ol(w)} />
      {[-110, 110].map((xx) => (
        <rect key={xx} x={xx - 8} y={-120} width={16} height={120} rx={6} fill={m} {...ol(m)} />
      ))}
    </g>
  );
};

const Shop: React.FC<{ readonly x: number; readonly wall: string; readonly awning: string; readonly lit: number; readonly t: number }> = ({ x, wall, awning, lit, t }) => {
  const k = useK();
  const w = k(wall);
  const a = k(awning);
  return (
    <g transform={`translate(${x} 760)`}>
      <rect x={-200} y={-420} width={400} height={420} rx={14} fill={w} {...ol(w)} />
      <rect x={-210} y={-440} width={420} height={30} rx={10} fill={k("#ffffff")} {...ol(k("#ffffff"))} />
      <RoundWin x={-100} y={-330} r={40} lit={lit} />
      <RoundWin x={100} y={-330} r={40} lit={lit} />
      <path d={`M-200 -220 L200 -220 L210 -170 ${N(8)
        .map((i) => `Q${185 - i * 50} -140 ${160 - i * 50} -170`)
        .join(" ")} Z`} fill={a} {...ol(a)} transform={`translate(0 ${Math.sin(t * 1.5 + x) * 1.5})`} />
      {N(4).map((i) => (
        <path key={i} d={`M${-160 + i * 100} -220 L${-150 + i * 100} -170`} stroke="#ffffff" strokeWidth={24} opacity={0.7} />
      ))}
      <rect x={-160} y={-150} width={180} height={130} rx={12} fill={hx(k(T.window), T.lit, lit)} {...ol("#ffffff", 4)} />
      <path d="M60 0 L60 -140 A50 50 0 0 1 160 -140 L160 0Z" fill={k("#5a3a6a")} {...ol(k("#5a3a6a"))} />
    </g>
  );
};

export const Square: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly sign?: number; // the big blue sign rises 0..1
  readonly bloom?: number;
  readonly night?: number;
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, sign = 1, bloom = 0, night = 0, behind, children, front, overlay }) => {
  const v = useView();
  const id = useUid();
  const env = React.useMemo(() => ({ dry: 0, rain: 0, night, bloom }), [night, bloom]);
  const S = clamp01(sign);
  const rise = (1 - bo(S)) * 760;
  const lit = clamp01(ramp(night, 0.25, 0.7));
  return (
    <EnvCtx.Provider value={env}>
      <AbsoluteFill style={{ backgroundColor: P.sky }}>
        <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <TownDefs />
          <SkyBack t={t} cam={cam} sun={[1600, 150]} cloudY={-30} />
          <Layer cam={cam} p={0.25}>
            <FarHills />
          </Layer>
          <Layer cam={cam} p={0.35}>
            <Birds t={t} opacity={bloom} y={40} />
          </Layer>
          <Layer cam={cam} p={1}>
            <SquareGround t={t} lit={lit} />
            <Bunting t={t} a={[-600, 160]} b={[700, 140]} sag={60} />
            <Bunting t={t} a={[1220, 140]} b={[2600, 160]} sag={60} />
            {behind}
            {/* the sign rises out of the planter */}
            <defs>
              <clipPath id={`${id}c`}>
                <rect x={-2000} y={-3000} width={6000} height={3000 + SQUARE.bed + 10} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${id}c)`}>
              {S > 0.001 && (
                <g transform={`translate(${SQUARE.sign.x} ${(SQUARE.sign.y0 + SQUARE.sign.y1) / 2 + rise})`}>
                  <MayorSign t={t} sparkle={clamp01((S - 0.9) * 10)} />
                </g>
              )}
            </g>
            <Planter t={t} bloom={bloom} />
            <Fountain t={t} x={SQUARE.fountain} y={900} s={1.1} />
            <Bench x={1800} y={900} />
            <Bench x={2160} y={900} />
            <Podium />
            {children}
            {front}
          </Layer>
          {overlay}
        </svg>
      </AbsoluteFill>
    </EnvCtx.Provider>
  );
};

const SquareGround: React.FC<{ readonly t: number; readonly lit: number }> = ({ t, lit }) => {
  const k = useK();
  const pave = k("#ffe6c2");
  const pave2 = k("#ffd3a0");
  return (
    <g>
      <rect x={-3400} y={700} width={9000} height={2200} fill={k(T.grass)} />
      <Shop x={-1300} wall={T.purple} awning="#ffd23f" lit={lit} t={t} />
      <Shop x={-760} wall={T.orange} awning="#3fa9ff" lit={lit} t={t} />
      <Shop x={2700} wall={T.green} awning="#ff5a5a" lit={lit} t={t} />
      <Shop x={3240} wall={T.pink} awning="#7a6bff" lit={lit} t={t} />
      <TownHall x={SQUARE.sign.x} lit={lit} t={t} />
      {[-180, 300, 1640, 2160].map((x, i) => (
        <LollyTree key={i} x={x} y={770} s={1.1} t={t} seed={i} />
      ))}
      <rect x={-3400} y={760} width={9000} height={2200} fill={pave} />
      {N(9).map((r) => (
        <path key={r} d={`M-3400 ${790 + r * r * 14 + r * 20} L5600 ${790 + r * r * 14 + r * 20}`} stroke={pave2} strokeWidth={4} />
      ))}
      {N(41).map((c) => (
        <path key={c} d={`M${960 + (c - 20) * 120} 760 L${960 + (c - 20) * 300} 2900`} stroke={pave2} strokeWidth={4} />
      ))}
      <path d="M-3400 762 L5600 762" stroke={hx(pave, "#c8a070", 0.4)} strokeWidth={4} />
      {[-560, 340, 1580, 2480].map((x, i) => (
        <Lamp key={i} x={x} y={800} lit={lit} />
      ))}
    </g>
  );
};

const Planter: React.FC<{ readonly t: number; readonly bloom: number }> = ({ t, bloom }) => {
  const k = useK();
  const brick = k("#ff8fb0");
  const soil = k("#b97a52");
  return (
    <g>
      <rect x={300} y={SQUARE.bed - 10} width={1320} height={30} rx={12} fill={soil} />
      <FlowerBed x0={320} x1={1600} y={SQUARE.bed + 6} t={t} n={22} seed="sqp" s={1.2} />
      {bloom > 0.02 && <FlowerBed x0={330} x1={1590} y={SQUARE.bed + 14} t={t + 1} n={18} pop={bloom} seed="sqp2" s={1.4} />}
      <rect x={290} y={SQUARE.bed + 6} width={1340} height={120} rx={16} fill={brick} {...ol(brick)} />
      {N(3).map((r) =>
        N(12).map((c) => <rect key={`${r}-${c}`} x={300 + c * 110 + (r % 2) * 55} y={SQUARE.bed + 18 + r * 36} width={100} height={28} rx={6} fill={hx(brick, "#ffffff", 0.18)} />),
      )}
    </g>
  );
};

const Podium: React.FC = () => {
  const k = useK();
  const c = k("#3fa9ff");
  return (
    <g transform={`translate(${SQUARE.podium[0] + 90} ${SQUARE.podium[1] + 6})`}>
      <path d="M-60 0 L-46 -190 L46 -190 L60 0Z" fill={c} {...ol(c)} />
      <rect x={-70} y={-206} width={140} height={22} rx={8} fill={k("#ffd23f")} {...ol(k("#ffd23f"))} />
      <circle cx={0} cy={-110} r={30} fill={k("#ffffff")} {...ol(k("#ffffff"))} />
      <path d="M0 -130 C8 -118 14 -110 14 -102 A14 14 0 0 1 -14 -102 C-14 -110 -8 -118 0 -130Z" fill={c} />
      <path d="M-30 -206 Q-50 -250 -40 -270" stroke={k("#8fa2ba")} strokeWidth={5} fill="none" />
      <circle cx={-40} cy={-276} r={10} fill={k("#5a5a6a")} />
    </g>
  );
};
