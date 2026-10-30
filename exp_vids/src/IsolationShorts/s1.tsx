// SHORT 1 · "The Lost Month" (Siffre, 1962). Script: Stories/09 …/shorts/s1/script.txt (user-approved 2026-10-30).
// v2 (user, 2026-10-30: "script is good, the video is not good for Shorts — use creativity, highly engaging"): one journey
// with something new every 2–3 s (Shorts retention research: frame 0 decides view vs swipe, frequent visual interrupts,
// the picture must tell the story with the sound off):
//   A  a dark, living cave: lamp beam on a calendar shedding pages, crystals, a drip into a glowing pool, bats on "Why?";
//      frame 0 already carries the on-screen hook "WHAT DAY IS IT?" (different words from the spoken line)
//   B  pull-back reveal: the cave is a tiny lit pocket ~130 m inside a cut-away mountain (film: "about a hundred and thirty
//      metres below the surface"); the sun's rays stop at the rock (no sunlight), no clock
//   C  "Then the phone rang": the camera dives to the ringing phone, then rides a pulse up the cable to the surface team: "It's over."
//   D  split screen: OUTSIDE the sun and moon whirl and the dates race to SEP 14; IN HIS HEAD the calendar crawls to AUG 20
//   E  "His brain had lost 25 days": pages burst out of the brain while the counter ticks −1 … −25
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Person, Siffre } from "../Isolation/lib/cast";
import { BrainIn, EndCard, Era, FadeEnd, FlyingHost, Layer, Polaroid, Svg, cutAt, punchAt } from "./common";
import { ColorFilters, Flash, Glitch, Grain, HEAD, L, Light, P, Ring, Rise, Shake, UI, W, WE, glowText, lerp, pop, total, wi } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const CAVE = { top: "#10243b", mid: "#173a55", low: "#1d4a62", rock1: "#1f4560", rock2: "#275671", dark: "#0b1a2c", stone: "#2f6680" };

// camera over a 1080×1920 world: keys [frame, zoom, focusX, focusY], eased between keys, clamped inside the world
type Key = [number, number, number, number];
const camAt = (f: number, keys: Key[]) => {
  let k = keys[0];
  if (f >= keys[keys.length - 1][0]) k = keys[keys.length - 1];
  else {
    for (let i = 0; i < keys.length - 1; i++) {
      const [a, za, xa, ya] = keys[i];
      const [b, zb, xb, yb] = keys[i + 1];
      if (f >= a && f < b) {
        const t = lerp(f, a, b, 0, 1);
        k = [f, za + (zb - za) * t, xa + (xb - xa) * t, ya + (yb - ya) * t];
        break;
      }
    }
  }
  const z = k[1];
  const fx = Math.min(1080 - 540 / z, Math.max(540 / z, k[2]));
  const fy = Math.min(1920 - 960 / z, Math.max(960 / z, k[3]));
  return { transform: `translate(${540 - fx * z}px, ${960 - fy * z}px) scale(${z})`, transformOrigin: "0 0" } as React.CSSProperties;
};

const MONTHS = ["JUL", "AUG", "SEP"];
const DAYS_IN = [31, 31, 30];
// day n after JUL 16 → ["AUG", "20"]
const dateAfter = (n: number): [string, string] => {
  let m = 0, d = 16 + Math.max(0, Math.round(n));
  while (d > DAYS_IN[m]) { d -= DAYS_IN[m]; m = Math.min(2, m + 1); }
  return [MONTHS[m], String(d)];
};
const DAY_AUG20 = 35; // JUL 16 + 35 = AUG 20
const DAY_SEP14 = 60; // JUL 16 + 60 = SEP 14

// a wall calendar whose pages tear off one by one from `from`
const Calendar: React.FC<{ x: number; y: number; from: number; every?: number; n?: number }> = ({ x, y, from, every = 3, n = 8 }) => {
  const f = useCurrentFrame();
  const torn = Math.max(0, Math.min(n, Math.floor((f - from) / every)));
  return (
    <Svg>
      <g transform={`translate(${x} ${y})`} {...O} strokeWidth={4}>
        <rect x={-150} y={-170} width={300} height={340} rx={22} fill="#fff" />
        <rect x={-150} y={-170} width={300} height={80} rx={22} fill={P.coral} stroke="none" />
        <text x={0} y={-118} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={40} fill="#fff" stroke="none">DAY</text>
        <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={150} fill={P.navy} stroke="none">{torn + 1}</text>
        {torn > 0 && f - from < n * every && (() => {
          const d = (f - from) % every;
          const k = d / every;
          const r = random(`cal${torn}`);
          return <rect x={-140 + k * (180 + r * 120)} y={-80 - k * 220 + k * k * 260} width={280} height={240} rx={16} fill="#eef1f5" opacity={1 - k} transform={`rotate(${k * (40 + r * 60)} 0 0)`} stroke={P.navy} />;
        })()}
      </g>
    </Svg>
  );
};

// an icon disc with a coral strike-through ("no clock", "no sunlight")
const NoIcon: React.FC<{ x: number; y: number; at: number; kind: "clock" | "sun"; s?: number }> = ({ x, y, at, kind, s = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at) * s;
  const strike = lerp(f, at + 6, at + 14, 0, 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} {...O} strokeWidth={6}>
      <circle r={110} fill="#fff" />
      {kind === "clock" ? (
        <g><circle r={62} fill="none" /><path d="M 0 0 L 0 -40 M 0 0 L 30 18" /></g>
      ) : (
        <g><circle r={34} fill={P.yellow} />{Array.from({ length: 8 }, (_, k) => <path key={k} d="M 0 -50 L 0 -72" transform={`rotate(${k * 45})`} stroke={P.yellow} strokeWidth={10} />)}</g>
      )}
      <path d="M -78 78 L 78 -78" stroke={P.coral} strokeWidth={18} strokeDasharray={222} strokeDashoffset={222 * (1 - strike)} />
    </g>
  );
};

const Crystals: React.FC<{ x: number; y: number; s?: number; hue: string; seed: string; flip?: boolean }> = ({ x, y, s = 1, hue, seed, flip }) => {
  const f = useCurrentFrame();
  const tw = 0.55 + 0.45 * Math.sin(f / 9 + random(seed) * 6);
  const shards: [number, number, number][] = [[-38, 26, 120], [-8, 30, 170], [26, 24, 110], [52, 18, 70], [-62, 18, 64]];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={-60} rx={150} ry={130} fill={`url(#glow-${hue.slice(1)})`} opacity={0.55 * tw} />
      {shards.map(([dx, w, h], k) => (
        <g key={k} transform={`rotate(${(k - 2) * 11} ${dx} 0)`}>
          <path d={`M ${dx - w / 2} 0 L ${dx - w / 2} ${-h * 0.75} L ${dx} ${-h} L ${dx + w / 2} ${-h * 0.75} L ${dx + w / 2} 0 Z`} fill={hue} stroke={P.navy} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M ${dx} ${-h} L ${dx} -6`} stroke="#ffffff" strokeWidth={4} opacity={0.35 + 0.4 * tw} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

const Bat: React.FC<{ x: number; y: number; s: number; flap: number }> = ({ x, y, s, flap }) => {
  const w = Math.sin(flap) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={CAVE.dark} stroke="#4c7fa0" strokeWidth={2} strokeLinejoin="round">
      <path d={`M 0 0 Q -30 ${-20 - w} -62 ${-6 - w} Q -48 ${4 - w * 0.3} -40 14 Q -26 6 -14 12 Q -8 4 0 8 Z`} />
      <path d={`M 0 0 Q 30 ${-20 - w} 62 ${-6 - w} Q 48 ${4 - w * 0.3} 40 14 Q 26 6 14 12 Q 8 4 0 8 Z`} />
      <ellipse cx={0} cy={4} rx={9} ry={12} />
      <path d="M -6 -6 L -4 -14 L -1 -7 M 6 -6 L 4 -14 L 1 -7" />
      <circle cx={-3} cy={2} r={1.8} fill={P.yellow} stroke="none" /><circle cx={3} cy={2} r={1.8} fill={P.yellow} stroke="none" />
    </g>
  );
};

const GlowDefs: React.FC = () => (
  <defs>
    {[P.cyan, P.coral, P.indigo, P.yellow, "#ff8fd0"].map((c) => (
      <radialGradient key={c} id={`glow-${c.slice(1)}`}><stop offset="0%" stopColor={c} stopOpacity={0.9} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient>
    ))}
    <radialGradient id="pool"><stop offset="0%" stopColor="#7ff0ff" stopOpacity={0.9} /><stop offset="100%" stopColor="#2aa8c8" stopOpacity={0.55} /></radialGradient>
  </defs>
);

/* ---------------------------------------------------------------- A · the living cave (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const LOSE = W(wi("lose"));
  const WHY = W(wi("Why"));
  const STEAL = W(wi("steal"));
  // Siffre bottom-left, lamp on his helmet (cast.tsx: lamp at x + 22·s, y − 369·s)
  const SX = 200, SY = 1890, SS = 0.8;
  const LX = SX + 22 * SS, LY = SY - 369 * SS;
  const CX = 570, CY = 960;
  const sway = Math.sin(f / 26) * 14;
  const DRIP_X = 640, DRIP_TOP = 250, POOL_Y = 1800, period = 48;
  const dt = f % period;
  const dropY = DRIP_TOP + Math.min(1, dt / 26) ** 2 * (POOL_Y - DRIP_TOP);
  const splash = dt >= 26 ? (dt - 26) / 22 : -1;
  const push = 1 + lerp(f, 0, W(wi("Why")), 0, 0.07, (x) => x); // slow push-in on the calendar
  const tag = 1 - lerp(f, WHY - 8, WHY - 2, 0, 1);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${CAVE.top} 0%, ${CAVE.mid} 45%, ${CAVE.low} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: `${CX}px ${CY}px` }}>
        <Svg>
          <GlowDefs />
          <defs>
            <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1={LX} y1={LY} x2={CX} y2={CY}>
              <stop offset="0%" stopColor="#fff6c8" stopOpacity={0.85} />
              <stop offset="100%" stopColor="#ffd43b" stopOpacity={0.28} />
            </linearGradient>
          </defs>
          {/* back walls: two rock layers with strata */}
          <path d="M -40 760 Q 120 640 260 700 Q 380 560 520 620 Q 700 520 860 640 Q 980 600 1120 680 L 1120 1920 L -40 1920 Z" fill={CAVE.rock1} />
          <path d="M -40 1000 Q 160 900 300 980 Q 470 880 640 960 Q 820 880 1120 980 L 1120 1920 L -40 1920 Z" fill={CAVE.rock2} opacity={0.85} />
          {[[90, 1180, 260], [700, 1120, 300], [380, 1360, 220], [820, 1420, 200]].map(([x, y, w], k) => (
            <path key={k} d={`M ${x} ${y} q ${w / 2} -18 ${w} 0`} fill="none" stroke={CAVE.stone} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
          ))}
          <Crystals x={70} y={1250} s={1.0} hue={P.cyan} seed="c1" />
          <Crystals x={1010} y={1120} s={0.85} hue="#ff8fd0" seed="c2" flip />
          <Crystals x={960} y={1660} s={0.7} hue={P.indigo} seed="c3" flip />
          {/* jagged stalactite ceiling, kept above the title */}
          <path d={`M -40 -10 L 1120 -10 L 1120 150 ${Array.from({ length: 23 }, (_, k) => {
            const x = 1120 - k * 52;
            const deep = k % 3 === 1 ? 70 + random(`st${k}`) * 50 : 10 + random(`st${k}`) * 25;
            return `L ${x - 18} ${150 + deep} L ${x - 34} 150`;
          }).join(" ")} L -40 150 Z`} fill={CAVE.dark} stroke="#4c7fa0" strokeWidth={3} strokeLinejoin="round" />
          <path d={`M ${DRIP_X - 22} 140 L ${DRIP_X} ${DRIP_TOP} L ${DRIP_X + 22} 140 Z`} fill={CAVE.dark} stroke="#4c7fa0" strokeWidth={3} strokeLinejoin="round" />
          {dt < 26 && <path d={`M ${DRIP_X} ${dropY - 16} Q ${DRIP_X + 9} ${dropY} ${DRIP_X} ${dropY + 6} Q ${DRIP_X - 9} ${dropY} ${DRIP_X} ${dropY - 16} Z`} fill="#bff6ff" opacity={0.9} />}
          {/* floor, stalagmites, glowing pool with ripples */}
          <path d="M -40 1760 Q 200 1700 420 1740 Q 640 1700 860 1745 Q 1000 1720 1120 1750 L 1120 1920 L -40 1920 Z" fill={CAVE.dark} />
          {[[380, 1745, 46, 120], [880, 1748, 36, 90], [1030, 1752, 30, 140], [40, 1740, 34, 110]].map(([x, y, w, h], k) => (
            <path key={k} d={`M ${x - w} ${y} Q ${x - w * 0.3} ${y - h * 0.6} ${x} ${y - h} Q ${x + w * 0.3} ${y - h * 0.6} ${x + w} ${y} Z`} fill={CAVE.stone} stroke={P.navy} strokeWidth={3} strokeLinejoin="round" />
          ))}
          <ellipse cx={DRIP_X} cy={POOL_Y} rx={200} ry={42} fill="url(#pool)" stroke={P.navy} strokeWidth={3} />
          <ellipse cx={DRIP_X} cy={POOL_Y} rx={130} ry={22} fill="#e6fdff" opacity={0.25} />
          {splash >= 0 && [0, 0.35].map((o) => {
            const q = splash - o;
            return q > 0 && q < 1 ? <ellipse key={o} cx={DRIP_X} cy={POOL_Y} rx={20 + q * 150} ry={5 + q * 30} fill="none" stroke="#ffffff" strokeWidth={4} opacity={1 - q} /> : null;
          })}
          {/* the caver and his lamp beam (on from frame 0: frame 0 must already be a picture) */}
          <Siffre x={SX} y={SY} scale={SS} expression={f > WHY ? "worried" : "neutral"} leftArm={14} rightArm={40} />
          <g style={{ mixBlendMode: "screen" }}>
            <path d={`M ${LX} ${LY - 6} L ${CX - 230 + sway} ${CY - 230} L ${CX + 220 + sway} ${CY + 240} L ${LX} ${LY + 6} Z`} fill="url(#beam)" />
            <circle cx={LX} cy={LY} r={34} fill="url(#glow-ffd43b)" />
            <ellipse cx={CX + sway * 0.5} cy={CY} rx={260} ry={250} fill="url(#glow-ffd43b)" opacity={0.6} />
          </g>
          {Array.from({ length: 18 }, (_, k) => {
            const u = (random(`du${k}`) + f / (260 + k * 7)) % 1;
            const x = LX + (CX - LX) * u + (random(`dx${k}`) - 0.5) * 220 * u;
            const y = LY + (CY - LY) * u + Math.sin(f / 20 + k) * 10;
            return <circle key={k} cx={x} cy={y} r={2 + random(`dr${k}`) * 3} fill="#fff7d0" opacity={0.35 + 0.5 * Math.sin(f / 11 + k) ** 2} />;
          })}
          {/* the nail and string the calendar hangs from */}
          <path d={`M ${CX} 760 L ${CX - 120} 792 M ${CX} 760 L ${CX + 120} 792`} stroke="#d9c7a0" strokeWidth={4} />
          <circle cx={CX} cy={758} r={9} fill="#c9c9c9" stroke={P.navy} strokeWidth={3} />
        </Svg>
        <Calendar x={CX} y={CY} from={LOSE} every={2} n={24} />
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 210, left: 50, right: 50, ...glowText(P.cyan) }}>
        <Rise text="2 months in a cave," at={[W(wi("two")), W(wi("months")), W(wi("in")), W(wi("cave"))]} size={104} color="#fff" font={HEAD} highlight={{ "2": P.cyan }} />
        <Rise text="lose 25 days." at={[LOSE, W(wi("twenty")), W(wi("days"))]} size={124} color={P.coral} font={HEAD} highlight={{ "25": P.yellow }} />
      </div>
      {/* the on-screen hook from frame 0 (different words from the voice) */}
      <div style={{ position: "absolute", top: 600, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag, transform: `rotate(-3deg) scale(${0.96 + 0.04 * Math.sin(f / 5)})` }}>
        <div style={{ padding: "12px 34px", borderRadius: 999, background: P.yellow, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 58, color: P.navy, boxShadow: `0 0 40px ${P.yellow}88` }}>WHAT DAY IS IT?</div>
      </div>
      {/* bats burst out of the dark on "Why?" */}
      <Svg>
        {f >= WHY - 2 && f < WHY + 70 && [0, 1, 2, 3, 4].map((k) => {
          const t = (f - WHY + 2 - k * 3) / 55;
          if (t < 0 || t > 1) return null;
          // between the title (ends ~y 480) and the calendar (starts ~y 790)
          return <Bat key={k} x={-120 + t * 1360} y={700 - k * 30 - Math.sin(t * Math.PI) * 90 + (k % 2) * 20} s={0.9 + (k % 3) * 0.3} flap={f * 1.4 + k} />;
        })}
      </Svg>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1200, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})`, ...glowText(P.yellow, 1.2) }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 230, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1470, left: 60, right: 60, opacity: f < STEAL - 6 ? 0 : 1, ...glowText(P.cyan, 0.6) }}>
        <Rise text="What else does isolation steal?" at={W(wi("what"))} stagger={3} size={54} color="#fff" font={HEAD} highlight={{ steal: P.coral }} />
      </div>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.35} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B + C · the mountain reveal and the phone call */
// world coordinates (1080×1920): mountain shifted down 140 px so the title has the sky
const DY = 140;
const slopeR = (x: number) => (x < 820 ? 380 + ((x - 600) / 220) * 240 : 620 + ((x - 820) / 300) * 140) + DY;
const SHAFT: [number, number][] = [[900, 657 + DY], [860, 820 + DY], [940, 1000 + DY], [800, 1200 + DY], [700, 1380 + DY], [640, 1500 + DY]];
const CHAMBER = { x: 540, y: 1540 + DY };
const PHONE = { x: 700, y: 1600 + DY };
const MATE = { x: 860, y: slopeR(860) };
const pathOf = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
const along = (pts: [number, number][], u: number): [number, number] => {
  const seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
  const t = u * (pts.length - 1) - seg;
  return [pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * t, pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * t];
};

const Mountain: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const SIF = W(wi("Siffre"));
  const CLOCK = W(wi("clock"));
  const SUN = W(wi("sunlight"));
  const RANG = W(wi("rang"));
  const ITS = W(wi("its"));
  const ring = f >= RANG && f < ITS + 4;
  const jx = ring ? Math.sin(f * 2.6) * 3 : 0;
  // cable from the team's handset down the shaft to the phone; a pulse rides UP it when the team speaks
  const CABLE: [number, number][] = [[MATE.x + 16, MATE.y - 58], ...SHAFT, [PHONE.x, PHONE.y - 10]];
  const pulse = lerp(f, ITS - 14, ITS - 2, 1, 0, (x) => x);
  const [px, py] = along(CABLE, pulse);
  const cam = camAt(f, [
    [A, 5.5, CHAMBER.x, CHAMBER.y + 40],
    [A + 42, 1, 540, 960],
    // 18–22 s kept calm (user: "many things happening … make it smoother"): one slow push towards the ringing phone,
    // one gentle pull back to the whole mountain for the team's "It's over.", then a crossfade into the split screen
    [RANG - 26, 1, 540, 960],
    [RANG + 6, 1.7, 600, 1560],
    [ITS - 8, 1.7, 600, 1560],
    [ITS + 18, 1, 540, 960],
  ]);
  const sunRays = lerp(f, SUN - 10, SUN + 4, 0, 1);
  const textOut = 1 - lerp(f, RANG - 14, RANG - 6, 0, 1);
  return (
    <AbsoluteFill style={{ background: "#7fd6ff", overflow: "hidden" }}>
      <AbsoluteFill style={cam}>
        <Svg>
          <GlowDefs />
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5cc8ff" /><stop offset="100%" stopColor="#d8f6ff" /></linearGradient>
            <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9c7457" /><stop offset="55%" stopColor="#6e4c38" /><stop offset="100%" stopColor="#3f2a1f" /></linearGradient>
          </defs>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#sky)" />
          {/* drifting clouds */}
          {[[200, 600, 1], [760, 470, 0.8]].map(([x, y, s], k) => (
            <g key={k} transform={`translate(${((x + f * (0.6 + k * 0.3)) % 1300) - 110} ${y}) scale(${s})`} fill="#fff" stroke={P.navy} strokeWidth={3}>
              <path d="M -90 20 Q -100 -20 -55 -22 Q -40 -60 0 -50 Q 40 -70 60 -30 Q 105 -30 95 20 Z" />
            </g>
          ))}
          {/* the sun; its rays reach down and stop at the rock */}
          <circle cx={930} cy={560} r={95} fill="url(#glow-ffd43b)" />
          <circle cx={930} cy={560} r={58} fill={P.yellow} stroke={P.navy} strokeWidth={4} />
          {sunRays > 0 && [[700, 760], [800, 720], [600, 830]].map(([tx, ty], k) => {
            const ex = 930 + (tx - 930) * sunRays, ey = 560 + (ty + DY - 120 - 560) * sunRays;
            return <path key={k} d={`M 930 560 L ${ex} ${ey}`} stroke={P.yellow} strokeWidth={14} strokeLinecap="round" opacity={0.85} strokeDasharray="4 22" />;
          })}
          {/* the mountain in cut-away */}
          <g transform={`translate(0 ${DY})`}>
            <path d="M -40 1920 L -40 900 L 260 560 L 420 640 L 600 380 L 820 620 L 1120 760 L 1120 1920 Z" fill="url(#rock)" stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
            {[[0, 1020, 420], [520, 1100, 520], [80, 1300, 380], [600, 1360, 440], [40, 1560, 300]].map(([x, y, w], k) => (
              <path key={k} d={`M ${x} ${y} q ${w / 3} -26 ${w / 1.6} 0 t ${w / 2.6} 4`} fill="none" stroke="#b48a6a" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
            ))}
            <path d="M 520 495 L 600 380 L 690 478 Q 650 500 620 470 Q 590 510 560 480 Q 540 505 520 495 Z" fill="#fff" stroke={P.navy} strokeWidth={4} strokeLinejoin="round" />
            <path d="M 216 610 L 260 560 L 340 600 Q 300 615 280 598 Q 250 620 216 610 Z" fill="#fff" stroke={P.navy} strokeWidth={4} strokeLinejoin="round" />
          </g>
          {/* the shaft down to the chamber, the cable inside it */}
          <path d={pathOf(SHAFT)} fill="none" stroke="#1b120c" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathOf(SHAFT)} fill="none" stroke="#2d1f16" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathOf(CABLE)} fill="none" stroke={P.yellow} strokeWidth={5} strokeLinejoin="round" />
          {f >= ITS - 14 && f < ITS + 6 && <circle cx={px} cy={py} r={14} fill="#fff" stroke={P.yellow} strokeWidth={6} />}
          {/* the chamber: darker cave pocket, underground glacier floor, lamp glow, tent, Siffre, phone */}
          <ellipse cx={CHAMBER.x} cy={CHAMBER.y + 40} rx={290} ry={160} fill={CAVE.mid} stroke={P.navy} strokeWidth={5} />
          <ellipse cx={CHAMBER.x + 20} cy={CHAMBER.y + 30} rx={220} ry={120} fill="url(#glow-ffd43b)" opacity={0.55} />
          <ellipse cx={CHAMBER.x} cy={CHAMBER.y + 140} rx={260} ry={46} fill="#c9f2ff" stroke={P.navy} strokeWidth={4} />
          <Crystals x={CHAMBER.x - 230} y={CHAMBER.y + 110} s={0.35} hue={P.cyan} seed="m1" />
          <Crystals x={CHAMBER.x + 250} y={CHAMBER.y + 100} s={0.3} hue="#ff8fd0" seed="m2" flip />
          <path d={`M ${CHAMBER.x - 150} ${CHAMBER.y + 140} L ${CHAMBER.x - 90} ${CHAMBER.y + 40} L ${CHAMBER.x - 30} ${CHAMBER.y + 140} Z`} fill={P.coral} stroke={P.navy} strokeWidth={4} strokeLinejoin="round" />
          <Siffre x={CHAMBER.x + 60} y={CHAMBER.y + 150} scale={0.3} expression={f >= RANG ? "shock" : "neutral"} leftArm={14} rightArm={f >= RANG ? 120 : 30} />
          <g transform={`translate(${PHONE.x + jx} ${PHONE.y})`} {...O} strokeWidth={3}>
            <rect x={-26} y={-18} width={52} height={34} rx={7} fill="#6b4a2e" />
            <circle cx={0} cy={0} r={10} fill="#e9dcc2" />
            <path d="M -22 -18 Q -22 -30 -10 -30 L 10 -30 Q 22 -30 22 -18" fill="#3a2a1e" />
          </g>
          {ring && [0, 1, 2].map((k) => {
            const p = ((f - RANG) / 10 + k / 3) % 1;
            return <circle key={k} cx={PHONE.x} cy={PHONE.y} r={30 + p * 60} fill="none" stroke={P.yellow} strokeWidth={5} opacity={1 - p} />;
          })}
          {/* depth ruler: about 130 m (said in the film) */}
          <path d={`M 1000 ${slopeR(1000) + 10} L 1000 ${CHAMBER.y}`} stroke="#fff" strokeWidth={5} strokeDasharray="14 12" />
          <path d={`M 985 ${slopeR(1000) + 10} L 1015 ${slopeR(1000) + 10} M 985 ${CHAMBER.y} L 1015 ${CHAMBER.y}`} stroke="#fff" strokeWidth={5} />
          <g transform={`translate(960 ${(slopeR(1000) + CHAMBER.y) / 2})`} opacity={lerp(f, W(wi("deep")) - 4, W(wi("deep")) + 6, 0, 1)}>
            <rect x={-62} y={-30} width={124} height={60} rx={14} fill="#fff" stroke={P.navy} strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={34} fill={P.navy} stroke="none">≈130 m</text>
          </g>
          {/* the surface team: tent + teammate with the handset */}
          <path d={`M 740 ${slopeR(740) + 4} L 790 ${slopeR(790) - 70} L 840 ${slopeR(840) + 8} Z`} fill="#2a8c7f" stroke={P.navy} strokeWidth={4} strokeLinejoin="round" />
          <Person x={MATE.x} y={MATE.y + 4} scale={0.3} n={2} expression={f >= ITS ? "happy" : "neutral"} leftArm={14} rightArm={150} />
          {f >= ITS && (
            <g transform={`translate(${MATE.x - 150} ${MATE.y - 235}) scale(${pop(f, ITS)})`}>
              <rect x={-150} y={-56} width={300} height={104} rx={28} fill="#fff" stroke={P.navy} strokeWidth={5} />
              <path d="M 90 46 L 132 80 L 120 44" fill="#fff" stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
              <text x={0} y={14} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={50} fill={P.navy} stroke="none">“It's over.”</text>
            </g>
          )}
          {/* NO CLOCK · NO SUNLIGHT, inside the rock */}
          <NoIcon x={200} y={1160} at={CLOCK - 4} kind="clock" s={0.75} />
          <NoIcon x={200} y={1420} at={SUN - 4} kind="sun" s={0.75} />
          {f >= CLOCK && <text x={200} y={1270} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={34} fill="#fff" stroke="none" letterSpacing="2">NO CLOCK</text>}
          {f >= SUN && <text x={200} y={1530} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={34} fill="#fff" stroke="none" letterSpacing="2">NO SUNLIGHT</text>}
        </Svg>
      </AbsoluteFill>
      {/* screen-space text (fades before the dive) */}
      <div style={{ opacity: textOut }}>
        <Era text="1962 · FRANCE–ITALY" at={W(L(1))} />
        <div style={{ position: "absolute", top: 230, left: 50, right: 50 }}>
          <Rise text="Michel Siffre" at={[W(wi("Michel")), SIF]} size={100} color={P.navy} font={HEAD} highlight={{ Siffre: P.coral }} />
          <Rise text="alone on a glacier," at={[W(wi("alone")), W(wi("on", wi("alone"))), W(wi("a", wi("alone"))), W(wi("glacier"))]} size={62} color={P.indigo} font={HEAD} />
          <Rise text="deep under a mountain." at={[W(wi("deep")), W(wi("under")), W(wi("a", wi("under"))), W(wi("mountain"))]} size={62} color={P.indigo} font={HEAD} />
        </div>
        <Polaroid src="isolation/archival/siffre-portrait.jpg" x={50} y={760} w={220} h={190} at={SIF - 2} out={W(wi("deep")) + 10} caption="Michel Siffre" credit="photo 2009 · JYB Devot · CC BY-SA 4.0" tilt={-4} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · split: outside vs in his head */
const DateTile: React.FC<{ mon: string; day: string; w: number; hot?: boolean; struck?: number }> = ({ mon, day, w, hot, struck = 0 }) => (
  <div style={{ position: "relative", width: w, height: w * 1.12, borderRadius: w * 0.09, background: "#fff", border: `6px solid ${hot ? P.coral : P.navy}`, boxShadow: hot ? `0 0 50px ${P.coral}99` : "0 16px 40px rgba(0,0,0,.25)", overflow: "hidden" }}>
    <div style={{ height: w * 0.3, background: hot ? P.coral : P.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: w * 0.2 }}>{mon}</div>
    <div style={{ textAlign: "center", fontFamily: HEAD, fontWeight: 800, fontSize: w * 0.52, lineHeight: 1.35, color: P.navy }}>{day}</div>
    {struck > 0 && <svg width={w} height={w * 1.12} style={{ position: "absolute", inset: 0 }}><path d={`M ${w * 0.1} ${w * 1.02} L ${w * 0.9} ${w * 0.15}`} stroke={P.coral} strokeWidth={w * 0.06} strokeLinecap="round" strokeDasharray={w * 1.3} strokeDashoffset={w * 1.3 * (1 - struck)} /></svg>}
  </div>
);

const Split: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(3);
  const AUG = W(wi("August"));
  const SEP = W(wi("September"));
  const BUT = W(wi("But"));
  // outside: the days race (JUL 16 → SEP 14 by "September"); in his head they crawl (→ AUG 20 by "August")
  const outN = lerp(f, A, SEP, 0, DAY_SEP14, (x) => x);
  const inN = lerp(f, A, AUG, DAY_AUG20 - 4, DAY_AUG20, (x) => x);
  const [om, od] = dateAfter(outN);
  const [im, idd] = dateAfter(inN);
  const spin = (f - A) / 7; // one day-night cycle every ~7 frames until "September"
  const ang = (f < SEP ? spin : (SEP - A) / 7) * Math.PI * 2;
  const day = 0.5 + 0.5 * Math.cos(ang);
  const sky = `rgb(${Math.round(43 + (143 - 43) * day)}, ${Math.round(63 + (224 - 63) * day)}, ${Math.round(122 + (255 - 122) * day)})`;
  const strike = lerp(f, SEP + 4, SEP + 14, 0, 1);
  return (
    <AbsoluteFill style={{ background: CAVE.mid, overflow: "hidden" }}>
      {/* top: OUTSIDE */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 960, background: sky, overflow: "hidden" }}>
        <Svg>
          <g transform="translate(540 820)">
            <g transform={`rotate(${(ang * 180) / Math.PI})`}>
              <circle cx={0} cy={-560} r={70} fill={P.yellow} stroke={P.navy} strokeWidth={5} />
              <circle cx={0} cy={560} r={52} fill="#f2f4ff" stroke={P.navy} strokeWidth={5} />
              <circle cx={-14} cy={548} r={9} fill="#cfd5ee" stroke="none" />
            </g>
          </g>
          <path d="M -40 960 L -40 860 Q 160 800 320 850 Q 520 790 720 850 Q 900 800 1120 850 L 1120 960 Z" fill="#7cc576" stroke={P.navy} strokeWidth={4} />
        </Svg>
        <div style={{ position: "absolute", top: 130, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "10px 30px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 36, letterSpacing: "0.14em", color: P.navy }}>OUTSIDE</div>
        </div>
        <Shake hits={[SEP]} amp={18}>
          <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${f >= SEP ? pop(f, SEP, { damping: 8 }) * 0.15 + 0.95 : 1}) rotate(3deg)` }}>
            <DateTile mon={om} day={od} w={300} hot={f >= SEP} />
          </div>
        </Shake>
        <div style={{ position: "absolute", top: 615, left: 60, right: 60, opacity: f < BUT ? 0 : 1 }}>
          <div style={{ display: "inline-block", width: "100%", textAlign: "center" }}>
            <span style={{ display: "inline-block", padding: "10px 26px", borderRadius: 24, background: "#ffffffe6", border: `4px solid ${P.navy}` }}>
              <Rise text="But it was September 14." at={[BUT, W(wi("it", wi("But"))), W(wi("was", wi("But"))), SEP, W(wi("fourteenth"))]} size={56} color={P.navy} font={HEAD} highlight={{ September: P.coral, "14.": P.coral }} />
            </span>
          </div>
        </div>
      </div>
      {/* the jagged rock seam between the worlds */}
      <Svg>
        <path d={`M -40 960 ${Array.from({ length: 23 }, (_, k) => `L ${k * 50} ${960 + (k % 2 ? 22 : -10)}`).join(" ")} L 1120 960 L 1120 990 L -40 990 Z`} fill={CAVE.dark} stroke={P.navy} strokeWidth={4} />
      </Svg>
      {/* bottom: IN HIS HEAD */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 990, bottom: 0, background: `linear-gradient(180deg, ${CAVE.mid}, ${CAVE.low})`, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 30, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "10px 30px", borderRadius: 999, background: CAVE.dark, border: `4px solid ${P.cyan}`, fontFamily: UI, fontWeight: 700, fontSize: 36, letterSpacing: "0.14em", color: "#fff" }}>IN HIS HEAD</div>
        </div>
        <div style={{ position: "absolute", top: 120, left: 50, right: 50, ...glowText(P.cyan, 0.6) }}>
          <Rise text="He was sure it was…" at={W(L(3))} stagger={4} size={70} color="#fff" font={HEAD} />
        </div>
      </div>
      <Svg>
        {/* thought bubble from Siffre's head */}
        <circle cx={430} cy={1490} r={14} fill="#fff" stroke={P.navy} strokeWidth={4} />
        <circle cx={480} cy={1430} r={22} fill="#fff" stroke={P.navy} strokeWidth={4} />
        <ellipse cx={700} cy={1360} rx={230} ry={190} fill="#fff" stroke={P.navy} strokeWidth={5} />
        <Siffre x={300} y={1860} scale={0.85} expression={f >= SEP ? "shock" : "happy"} leftArm={14} rightArm={f >= SEP ? 130 : 30} />
      </Svg>
      <div style={{ position: "absolute", left: 700 - 110, top: 1360 - 125, transform: "rotate(-3deg)" }}>
        <DateTile mon={im} day={idd} w={220} struck={strike} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- E · pages burst out of the brain, the counter ticks to −25 */
const Lost: React.FC = () => {
  const f = useCurrentFrame();
  const A = W(L(4));
  const NUM = W(wi("twenty", L(4)));
  const t0 = NUM - 10;
  const emitted = Math.max(0, Math.min(25, Math.floor((f - t0) / 1.1) + 1));
  const BX = 700, BY = 1500;
  return (
    <AbsoluteFill>
      <Light glows={[[540, 760, P.yellow], [200, 1500, P.cyan]]} />
      <div style={{ position: "absolute", top: 200, left: 50, right: 50 }}>
        <Rise text="His brain had lost" at={[A, W(L(4) + 1), W(L(4) + 2), W(L(4) + 3)]} size={96} color={P.navy} font={HEAD} highlight={{ lost: P.coral }} />
      </div>
      <Svg>
        {f >= t0 && Array.from({ length: emitted }, (_, k) => {
          const born = t0 + k * 1.1;
          const p = Math.min(1, (f - born) / 26);
          const ang = -Math.PI / 2 + (random(`pa${k}`) - 0.5) * 2.6;
          const dist = 380 + random(`pd${k}`) * 520;
          const x = BX + Math.cos(ang) * dist * p;
          const y = BY - 120 + Math.sin(ang) * dist * p + p * p * 160;
          return (
            <g key={k} transform={`translate(${x} ${y}) rotate(${(random(`pr${k}`) - 0.5) * 300 * p}) scale(${0.6 + 0.4 * p})`} opacity={1 - Math.max(0, (f - born - 30) / 14)}>
              <rect x={-46} y={-54} width={92} height={108} rx={10} fill="#fff" stroke={P.navy} strokeWidth={4} />
              <rect x={-46} y={-54} width={92} height={26} rx={10} fill={P.coral} stroke="none" />
              <text x={0} y={34} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={44} fill={P.navy} stroke="none">{k + 1}</text>
            </g>
          );
        })}
      </Svg>
      <div style={{ position: "absolute", top: 480, left: 0, right: 0, textAlign: "center", opacity: f < t0 ? 0 : 1, transform: `scale(${pop(f, t0, { damping: 9 })}) rotate(-4deg)` }}>
        <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 300, color: P.yellow, WebkitTextStroke: `10px ${P.navy}`, paintOrder: "stroke fill" }}>−{emitted}</span>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 140, marginTop: -60, color: P.navy }}>DAYS</div>
      </div>
      <Ring x={540} y={760} at={NUM + 18} color={P.yellow} size={1200} />
      <BrainIn x={BX} y={BY + 220} scale={1.0} mood="shock" at={A + 2} leftArm={130} rightArm={130} />
      <Flash at={NUM + 18} len={6} color="#fff" peak={0.4} />
    </AbsoluteFill>
  );
};

export const Short1: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { mountain: cutAt(1), split: cutAt(3), lost: cutAt(4), end: cutAt(5) };
  const punch = [W(wi("Why")), W(wi("September")), W(wi("twenty", L(4))) + 18];
  return (
    <AbsoluteFill style={{ background: "#e6f9fb" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.mountain} exit="zoom"><Hook /></Layer>
        <Layer id="mountain" a={CUTS.mountain} b={CUTS.split + 14}><Mountain /></Layer>
        <Layer id="split" a={CUTS.split} b={CUTS.lost} enter="fade" exit="zoom"><Split /></Layer>
        <Layer id="lost" a={CUTS.lost} b={CUTS.end} enter="zoom" exit="up"><Lost /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        {/* the host flies on his hover-plate from spot to spot, pointing at what the narrator talks about */}
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1150, face: -1, mood: "thinking", ra: 70, wand: "up" },
          { at: 10, x: 910, y: 1170, face: -1, mood: "thinking", ra: 70, wand: "up" },
          { at: W(wi("Why")), x: 910, y: 1170, face: -1, mood: "surprised", la: 60, ra: 80, wand: "up" },
          { at: CUTS.mountain + 6, x: 450, y: 1260, face: 1, mood: "thinking", ra: 125 },
          { at: W(wi("deep")) + 14, x: 560, y: 1100, face: 1, mood: "thinking", ra: 120 },
          { at: W(wi("rang")), x: 560, y: 1100, face: 1, mood: "surprised", ra: 130 },
          { at: CUTS.split + 18, x: 900, y: 1040, s: 0.5, face: -1, mood: "thinking", ra: 120 },
          { at: W(wi("September")), x: 900, y: 1040, s: 0.5, face: -1, mood: "surprised", la: 70, ra: 140 },
          { at: CUTS.lost + 8, x: 210, y: 1340, face: 1, mood: "worried", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 70 },
          { at: W(wi("story")) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(1)} />
    </AbsoluteFill>
  );
};

export { WE };
