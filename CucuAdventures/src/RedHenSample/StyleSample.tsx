import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Sparkle } from "../GaneshRace/shapes";
import { FONT, FPS, OUT, bump, clamp01, ease, pop, ramp, window4 } from "../GaneshRace/theme";
import { SoftBubble, SoftQ, SoftTitle, softInk } from "./text";
import { ink } from "../GaneshRaceV2/theme";
import { Barn } from "../RedHen/world";
import { CatFront, FBASE, FPose, HenFront, PigFront, WheatBundle } from "./cast";

// 30 s style test: the thumbnail look (front-facing cast, bold outlines, blush, sunburst sky) animated.
// Notes: Stories/1 THE LITTLE RED HEN/sample/plan.md
export const STYLE_SAMPLE_DURATION = 30 * FPS;

// ---------- beats (seconds)
const B = {
  ruby: 0.8,
  pig: 1.4,
  cat: 1.9,
  hello: [2.6, 5.4],
  wheat: [6.0, 9.0],
  ask: [9.6, 13.0],
  qPig: 10.6,
  qCat: 11.1,
  pigNo: [13.6, 15.6],
  catNo: [16.0, 18.0],
  sad: [18.5, 21.0],
  myself: [21.4, 25.0],
  end: 26.0,
};
const between = (t: number, [a, b]: number[]) => t >= a && t <= b;
const talkAt = (t: number, w: number[]) => (between(t, w) ? (0.3 + 0.7 * Math.abs(Math.sin((t - w[0]) * 13))) * clamp01((w[1] - t) / 0.2) : 0);
const blinkAt = (t: number, seed: number) => {
  const per = 3.3 + seed * 0.4;
  const ph = (t + seed * 0.9) % per;
  return ph < 0.13 ? Math.abs(Math.cos((ph / 0.13) * Math.PI)) : 1;
};

// ---------- camera
type Cam = { x: number; y: number; z: number };
const KEYS: [number, Cam][] = [
  [0, { x: 960, y: 540, z: 1 }],
  [B.wheat[0], { x: 960, y: 540, z: 1 }],
  [B.wheat[0] + 0.8, { x: 1180, y: 560, z: 1.12 }],
  [B.ask[0], { x: 1180, y: 560, z: 1.12 }],
  [B.ask[0] + 0.7, { x: 960, y: 540, z: 1 }],
  [B.pigNo[0], { x: 960, y: 540, z: 1 }],
  [B.pigNo[0] + 0.6, { x: 560, y: 650, z: 1.32 }],
  [B.catNo[1], { x: 600, y: 650, z: 1.3 }],
  [B.sad[0] + 0.6, { x: 1230, y: 520, z: 1.28 }],
  [B.myself[1], { x: 1230, y: 520, z: 1.3 }],
  [B.end, { x: 960, y: 540, z: 1 }],
];
const camAt = (t: number): Cam => {
  if (t <= KEYS[0][0]) return KEYS[0][1];
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [ta, a] = KEYS[i];
    const [tb, b] = KEYS[i + 1];
    if (t <= tb) {
      const u = ease(ramp(t, ta, tb));
      return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, z: a.z + (b.z - a.z) * u };
    }
  }
  return KEYS[KEYS.length - 1][1];
};

// ---------- set pieces
const Sky: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="ssSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2f9ef0" />
        <stop offset="1" stopColor="#8fd3ff" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-400} width={2720} height={1900} fill="url(#ssSky)" />
    <g transform={`translate(1000 420) rotate(${t * 4})`} opacity={0.35}>
      {new Array(18).fill(true).map((_, i) => (
        <path key={i} transform={`rotate(${i * 20})`} d="M0 0 L-180 -2200 L180 -2200Z" fill="#ffffff" />
      ))}
    </g>
  </g>
);

const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" stroke={OUT} strokeWidth={6}>
    <path d="M-110 30 C-140 30 -140 -10 -110 -14 C-110 -60 -50 -70 -30 -40 C-10 -90 70 -80 76 -30 C120 -40 140 10 110 30Z" strokeLinejoin="round" />
  </g>
);

const BigTree: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t * 0.9) * 0.8} 60 760)`}>
    <path d="M20 780 C30 620 30 520 50 380 L110 380 C120 520 110 640 130 780Z" fill="#8b5a2b" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    {[
      [-60, 330, 150],
      [130, 260, 140],
      [20, 170, 160],
      [190, 420, 110],
      [-90, 470, 110],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#3fa04f" : "#4cb35c"} stroke={OUT} strokeWidth={8} />
    ))}
    {[
      [-60, 330, 140],
      [130, 260, 130],
      [20, 170, 150],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#3fa04f" : "#4cb35c"} />
    ))}
    {[
      [-20, 120, 40],
      [140, 210, 32],
      [-90, 300, 30],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#7fd36e" opacity={0.7} />
    ))}
  </g>
);

const Fence: React.FC = () => (
  <g>
    {new Array(22).fill(true).map((_, i) => {
      const x = 120 + i * 78;
      return <path key={i} d={`M${x - 13} 790 L${x - 13} 640 L${x} 624 L${x + 13} 640 L${x + 13} 790Z`} fill="#b97a45" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />;
    })}
    {[668, 730].map((y) => (
      <g key={y}>
        <path d={`M80 ${y} L1800 ${y}`} stroke={OUT} strokeWidth={26} strokeLinecap="round" />
        <path d={`M80 ${y} L1800 ${y}`} stroke="#c98a4b" strokeWidth={14} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

const DAISIES = new Array(34).fill(true).map((_, i) => ({ x: random(`dx${i}`) * 1920, y: 820 + random(`dy${i}`) * 260, s: 0.7 + random(`ds${i}`) * 0.7, c: i % 4 === 0 ? "#ffd23f" : "#ffffff" }));
const Meadow: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d="M-400 780 C300 760 1200 800 2400 770 L2400 1500 L-400 1500Z" fill="#6cc04a" stroke={OUT} strokeWidth={8} />
    <path d="M-400 880 C400 860 1400 900 2400 870 L2400 1500 L-400 1500Z" fill="#62b442" />
    {DAISIES.map((d, i) => (
      <g key={i} transform={`translate(${d.x} ${d.y}) scale(${d.s}) rotate(${Math.sin(t * 1.8 + i) * 8})`}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} transform={`rotate(${a}) translate(0 -12)`} rx={7} ry={12} fill={d.c} stroke={OUT} strokeWidth={2.5} />
        ))}
        <circle r={7} fill="#ffb52e" stroke={OUT} strokeWidth={2.5} />
      </g>
    ))}
  </g>
);

const HayBale: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-90} width={180} height={90} rx={22} fill="#f2c14e" stroke={OUT} strokeWidth={7} />
    {[-50, -10, 30, 70].map((dx) => (
      <path key={dx} d={`M${dx} -80 q10 35 0 70`} stroke="#d89b2a" strokeWidth={5} fill="none" />
    ))}
  </g>
);

const Basket: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    {[-130, -60, 10, 80, 140].map((dx, i) => (
      <g key={dx} transform={`translate(${dx} -30) rotate(${-70 + i * 32})`}>
        <WheatBundle s={0.55} sway={Math.sin(t * 2 + i) * 2} />
      </g>
    ))}
    <path d="M-250 -40 L250 -40 L210 150 L-210 150Z" fill="#c98a4b" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    {new Array(5).fill(true).map((_, r) =>
      new Array(9).fill(true).map((__, c) => (
        <rect key={`${r}${c}`} x={-232 + r * 8 + c * 52 + (r % 2) * 26} y={-24 + r * 34} width={44} height={26} rx={8} fill="#b97a45" stroke="#8b5a2b" strokeWidth={3} />
      )),
    )}
    <rect x={-262} y={-62} width={524} height={38} rx={18} fill="#a86d36" stroke={OUT} strokeWidth={8} />
  </g>
);

// ---------- sound
const SFX: { at: number; name: string; len?: number; vol?: number }[] = [
  { at: 0.3, name: "pop" },
  { at: B.ruby, name: "boing", len: 0.8 },
  { at: B.pig, name: "pop-small" },
  { at: B.cat, name: "pop-small" },
  { at: B.hello[0], name: "pop-small" },
  { at: B.wheat[0], name: "heavenly-shimmer1", len: 2.5 },
  { at: B.wheat[0], name: "whoosh-soft", len: 1, vol: 0.6 },
  { at: B.ask[0], name: "pop-small" },
  { at: B.qPig, name: "boing", len: 0.6, vol: 0.6 },
  { at: B.qCat, name: "boing", len: 0.6, vol: 0.6 },
  { at: B.pigNo[0], name: "pop" },
  { at: B.catNo[0], name: "pop" },
  { at: B.sad[0], name: "sad-trombone", len: 2, vol: 0.4 },
  { at: B.myself[0], name: "ding" },
  { at: B.myself[0] + 0.5, name: "boing", len: 0.8 },
  { at: B.end, name: "heavenly-shimmer", len: 3 },
  { at: B.end + 0.1, name: "pop" },
];

export const StyleSample: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cam = camAt(t);
  const S = (at: number) => pop(t, at, 0.45);

  // ---------- acting
  const wave = between(t, B.hello) ? 120 + Math.sin(t * 12) * 26 : 18;
  const lift = ease(ramp(t, B.wheat[0], B.wheat[0] + 0.5)) * (1 - ease(ramp(t, B.wheat[1], B.wheat[1] + 0.5)));
  const sad = window4(t, B.sad[0], B.sad[0] + 0.3, B.sad[1], B.sad[1] + 0.3);
  const myself = between(t, [B.myself[0], 30]);
  const hen: FPose = {
    ...FBASE,
    open: blinkAt(t, 1),
    talk: talkAt(t, B.hello) + talkAt(t, [B.wheat[0] + 0.3, B.wheat[1] - 0.4]) + talkAt(t, B.ask) + talkAt(t, B.myself),
    mood: sad > 0.5 ? "worried" : myself && t < B.end ? "determined" : t > B.end ? "grin" : "happy",
    armL: wave,
    armR: 40 + lift * 50,
    look: between(t, B.ask) || between(t, [B.pigNo[0], B.catNo[1]]) ? [-1, 0.2] : sad > 0.5 ? [0, 0.6] : [0, 0],
    hop: bump(t, B.ruby, B.ruby + 0.5) * 60 + bump(t, B.myself[0] + 0.5, B.myself[0] + 1) * 70 + (t > B.end ? Math.abs(Math.sin((t - B.end) * 5)) * 30 : 0),
    tilt: sad * -8 + (between(t, B.ask) ? Math.sin(t * 3) * 4 : 0),
    squash: sad * 0.03,
  };
  const puzzled = (seed: number, q: number, no: number[]): FPose => ({
    ...FBASE,
    open: blinkAt(t, seed),
    mood: t > q && t < no[0] ? "worried" : between(t, no) ? "determined" : t > B.end ? "grin" : "happy",
    chin: t > q && t < no[0],
    look: t > q && t < no[0] ? [0.4, -0.8] : t > no[1] && t < B.end ? [1, 0] : [0.6, 0],
    talk: talkAt(t, no),
    tilt: between(t, no) ? Math.sin((t - no[0]) * 14) * 9 : t > q && t < no[0] ? 6 : 0,
    armR: between(t, no) ? 70 : 10,
    hop: (seed === 2 ? bump(t, B.pig, B.pig + 0.45) : bump(t, B.cat, B.cat + 0.45)) * 50 + (t > B.end ? Math.abs(Math.sin((t - B.end) * 5 + seed)) * 24 : 0),
  });
  const pig = puzzled(2, B.qPig, B.pigNo);
  const cat = puzzled(3, B.qCat, B.catNo);
  const sway = Math.sin(t * 2.2) * 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#8fd3ff" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <Sky t={t} />
          <Cloud x={((1500 + t * 12) % 2400) - 200} y={150} s={1.1} />
          <Cloud x={((400 + t * 8) % 2400) - 200} y={110} s={0.75} />
          <BigTree t={t} />
          <g transform="translate(1880 760) scale(0.95) translate(-1900 -770)">
            <Barn t={t} />
          </g>
          <Fence />
          <HayBale x={1610} y={800} s={1} />
          <HayBale x={1790} y={810} s={1.05} />
          <Meadow t={t} />
          {/* the cast pops in */}
          <g transform={`translate(330 1010) scale(${1.32 * S(B.pig)})`}>
            <PigFront t={t} p={pig} />
          </g>
          <g transform={`translate(720 1010) scale(${1.25 * S(B.cat)})`}>
            <CatFront t={t} p={cat} />
          </g>
          <g transform={`translate(1240 1035) scale(${1.42 * S(B.ruby)})`}>
            <HenFront t={t} p={hen} holdR={<g transform="translate(20 -30) rotate(18)"><WheatBundle s={0.95} sway={sway} /></g>} />
          </g>
          <Basket x={1700} y={960} t={t} />
          {/* golden sparkles when she shows the wheat, and when she decides */}
          {[0, 1, 2, 3, 4].map((i) => {
            const a = t * 2 + (i * Math.PI * 2) / 5;
            return <Sparkle key={i} x={1480 + Math.cos(a) * 140} y={430 + Math.sin(a) * 90} s={lift * (0.8 + Math.sin(t * 6 + i) * 0.3)} rot={t * 90} />;
          })}
          {[0, 1, 2, 3].map((i) => (
            <Sparkle key={`m${i}`} x={1080 + i * 110} y={150 + (i % 2) * 40} s={window4(t, B.myself[0] + 0.4, B.myself[0] + 0.7, B.myself[1], B.myself[1] + 0.4) * 0.9} rot={t * 120} />
          ))}
          {/* "?" over the puzzled friends */}
          {t > B.qPig && t < B.pigNo[0] + 0.2 && <SoftQ x={340} y={430 + Math.sin(t * 4) * 10} s={0.85 * pop(t, B.qPig, 0.4)} rot={-12} />}
          {t > B.qCat && t < B.catNo[0] + 0.2 && <SoftQ x={730} y={470 + Math.sin(t * 4 + 1) * 10} s={0.8 * pop(t, B.qCat, 0.4)} rot={10} />}
          {/* speech bubbles */}
          <SoftBubble x={1000} y={260} s={window4(t, B.hello[0], B.hello[0] + 0.25, B.hello[1], B.hello[1] + 0.25)} text="Hello, friends! 👋" size={60} tail={1} color="#e8304f" />
          <SoftBubble x={980} y={250} s={window4(t, B.wheat[0] + 0.2, B.wheat[0] + 0.45, B.wheat[1], B.wheat[1] + 0.25)} text="Look! Golden wheat!" size={58} tail={1} color="#d99a1e" />
          <SoftBubble x={1000} y={250} s={window4(t, B.ask[0], B.ask[0] + 0.25, B.ask[1], B.ask[1] + 0.25)} text="Who will help me?" size={64} tail={1} color="#2f6fe0" />
          <SoftBubble x={420} y={420} s={window4(t, B.pigNo[0], B.pigNo[0] + 0.2, B.pigNo[1], B.pigNo[1] + 0.25)} text="NOT ME!" size={80} tail={-1} />
          <SoftBubble x={820} y={450} s={window4(t, B.catNo[0], B.catNo[0] + 0.2, B.catNo[1], B.catNo[1] + 0.25)} text="NOT ME!" size={80} tail={-1} />
          <SoftBubble x={1000} y={240} s={window4(t, B.myself[0], B.myself[0] + 0.25, B.myself[1], B.myself[1] + 0.25)} text="Then I'll do it myself!" size={56} tail={1} color="#7d3cff" />
        </g>
        {/* title (screen space) */}
        <g opacity={1 - ramp(t, 5.6, 6.0)} transform={`translate(0 ${-ramp(t, 5.6, 6.0) * 120})`}>
          <g transform={`translate(560 0) scale(${S(0.3)}) translate(-560 0)`}>
            <SoftTitle x={560} y={230} size={190} text="WHO WILL" fill="#ffd23f" rot={-3} />
            <SoftTitle x={560} y={440} size={220} text="HELP?" fill="#ffd23f" rot={-3} />
          </g>
        </g>
      </svg>
      {/* end card */}
      {t > B.end && (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 60 }}>
          <div style={{ transform: `scale(${pop(t, B.end, 0.5)}) rotate(-2deg)`, fontFamily: FONT, fontWeight: 800, fontSize: 130, color: "#ff4b3e", ...softInk("#ff4b3e", 4) }}>
            The Little Red Hen
          </div>
          <div style={{ marginTop: 14, transform: `scale(${pop(t, B.end + 0.4, 0.4)})`, padding: "6px 36px 12px", borderRadius: 50, background: "#ffd23f", border: `3px solid ${ink("#ffd23f")}`, fontFamily: FONT, fontWeight: 800, fontSize: 50, color: "#8a4b12", boxShadow: `0 6px 0 ${ink("#ffd23f")}66` }}>
            Coming soon on Cucu Adventures! 🐔
          </div>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ backgroundColor: "#fffaf0", opacity: 1 - ramp(t, 0, 0.4) + ramp(t, 29.4, 30) }} />
      <Html5Audio src={staticFile("redhen/music.mp3")} volume={(f) => 0.16 * clamp01(1 - (f / FPS - 27) / 3)} />
      {SFX.map((c, i) => {
        const frames = Math.round((c.len ?? 2) * FPS);
        return (
          <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={frames} layout="none">
            <Html5Audio src={staticFile(`sfx/${c.name}.mp3`)} volume={(f) => (c.vol ?? 1) * 0.8 * interpolate(f, [frames - 5, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
