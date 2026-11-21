// The three Shorts of "The Three Little Pigs and the Big Sneezy Wolf" (each ≤ 30 s, 1080×1920, rendered --scale=2 → 2160×3840).
// Made the BazingaReality Story 07/08 way (user, 2026-10-27): a new spoken hook (scored ≥ 72) and its own voiceover
// (Stories/7 ThreeLittlePig/shorts/<short>/), ONE continuous set built for the vertical frame, opening on the whole set; the
// camera glides to each beat and pulls back to the whole set at the end. No cuts, no captions: only big stamp words in the top
// band. In every held close-up each character is fully in or fully out.
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { Barnaby, Bumble, DandelionFluff, HeldItem, Penny, Pip, Puddles, Scooter } from "./cast";
import { BrickHouse, Feather, SneezeGust, StickHouse, StrawHouse } from "./props";
import { BG, G, TITLE_FONT, hazed, ol, olBg } from "./theme";
import { AppleTree, AutumnTree, Bush, FlowerClump, Haystack, LeafPile, Pond, Sunflower, WoodPile } from "./world";
import vo1 from "../../Stories/7 ThreeLittlePig/shorts/short1-strawhouse/voiceover.json";
import vo2 from "../../Stories/7 ThreeLittlePig/shorts/short2-jamhouse/voiceover.json";
import vo3 from "../../Stories/7 ThreeLittlePig/shorts/short3-brickhouse/voiceover.json";

export const SW = 1080;
export const SH = 1920;
const FPS = 30;
type W = { w: string; s: number; e: number };
type L = { speaker: string; text: string; start: number; end: number; words: W[] };
type VO = { duration: number; lines: L[] };
export const SHORT_VO: VO[] = [vo1 as VO, vo2 as VO, vo3 as VO];
export const shortFrames = (n: number) => Math.round((SHORT_VO[n - 1].duration + 0.3) * FPS);

const ease = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ramp = (now: number, a: number, b: number) => ease(clamp01((now - a) / Math.max(0.001, b - a)));
const clean = (s: string) => s.toLowerCase().replace(/[^a-z']/g, "");
const wordIn = (vo: VO, line: number, word: string, nth = 1) => {
  let n = 0;
  for (const w of vo.lines[line].words) if (clean(w.w) === clean(word) && ++n === nth) return w.s;
  throw new Error(`"${word}" not in short line ${line}: ${vo.lines[line].text}`);
};
const talker = (vo: VO) => (now: number, who: string) => {
  for (const l of vo.lines) {
    if (now < l.start || now > l.end || l.speaker !== who) continue;
    for (const w of l.words) if (now >= w.s && now <= w.e) return 0.35 + 0.55 * Math.abs(Math.sin((now - w.s) * 17));
  }
  return 0;
};

// ---------------------------------------------------------------- camera over the 1080×1920 set: keys [t, zoom, fx, fy]
type Key = readonly [number, number, number, number];
const camAt = (now: number, keys: readonly Key[]) => {
  let [, z, fx, fy] = keys[0];
  if (now >= keys[keys.length - 1][0]) [, z, fx, fy] = keys[keys.length - 1];
  else
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i];
      const b = keys[i + 1];
      if (now >= a[0] && now < b[0]) {
        const k = ease((now - a[0]) / Math.max(0.001, b[0] - a[0]));
        z = a[1] + (b[1] - a[1]) * k;
        fx = a[2] + (b[2] - a[2]) * k;
        fy = a[3] + (b[3] - a[3]) * k;
        break;
      }
    }
  z = Math.max(1, z);
  const cl = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  return { z, fx: cl(fx, SW / 2 / z, SW - SW / 2 / z), fy: cl(fy, SH / 2 / z, SH - SH / 2 / z) };
};
const WIDE = [1, SW / 2, SH / 2] as const;
// glide to a framing over `dur` seconds starting at t, then hold
const glide = (keys: Key[], t: number, dur: number, f: readonly [number, number, number]) => {
  const last = keys[keys.length - 1];
  keys.push([t, last[1], last[2], last[3]], [t + dur, ...f]);
  return keys;
};

// ---------------------------------------------------------------- shared scenery for the tall frame
const FEET = 1500; // ground line: the cast stands in the middle of the tall frame, foreground below
const Sky: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="ssky" x1={0} y1={0} x2={0} y2={1}>
        <stop offset="0" stopColor={BG.skyTop} />
        <stop offset="0.55" stopColor={BG.skyMid} />
        <stop offset="1" stopColor={BG.skyLow} />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={SW + 400} height={SH + 400} fill="url(#ssky)" />
    <circle cx={820} cy={330} r={150} fill="#fff6b0" opacity={0.4} />
    <circle cx={820} cy={330} r={82} fill={G.sun} stroke="#ffcf2e" strokeWidth={3} />
    {[[200, 260, 1], [620, 160, 0.8], [940, 560, 0.9], [330, 640, 0.75]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${((x + t * (8 + i * 3)) % 1500) - 200} ${y}) scale(${s})`}>
        <path d="M -150 30 Q -170 -20 -110 -30 Q -100 -90 -30 -80 Q 10 -130 70 -90 Q 140 -100 140 -30 Q 190 -10 160 30 Q 120 62 60 46 Q 0 68 -60 48 Q -120 62 -150 30 Z" fill="#ffffff" opacity={0.95} />
      </g>
    ))}
  </g>
);
const Hills: React.FC<{ a?: string; b?: string; base?: number }> = ({ a = BG.farA, b = BG.farB, base = 1200 }) => (
  <g>
    <path d={`M -100 ${base} Q 200 ${base - 190} 520 ${base - 60} Q 800 ${base - 210} 1180 ${base - 40} L 1180 ${SH} L -100 ${SH} Z`} fill={a} {...olBg(a)} />
    <path d={`M -100 ${base + 90} Q 300 ${base - 40} 640 ${base + 70} Q 900 ${base - 20} 1180 ${base + 60} L 1180 ${SH} L -100 ${SH} Z`} fill={b} {...olBg(b)} />
  </g>
);
const Ground: React.FC<{ col?: string; path?: boolean }> = ({ col = BG.grass, path = true }) => (
  <g>
    <path d={`M -100 ${FEET - 90} Q 540 ${FEET - 130} 1180 ${FEET - 90} L 1180 ${SH + 100} L -100 ${SH + 100} Z`} fill={BG.midA} {...olBg(BG.midA)} />
    {path && <path d={`M -100 ${FEET - 20} Q 540 ${FEET - 60} 1180 ${FEET - 20} L 1180 ${FEET + 90} Q 540 ${FEET + 60} -100 ${FEET + 90} Z`} fill={BG.path} {...olBg(BG.pathEdge)} />}
    <rect x={-100} y={FEET + 120} width={SW + 200} height={SH} fill={col} />
    {Array.from({ length: 14 }, (_, i) => (
      <path key={i} d={`M ${i * 82 + 10} ${SH - 40} l 14 -54 l 14 54 Z M ${i * 82 + 34} ${SH - 30} l 12 -40 l 12 40 Z`} fill={BG.grassDark} />
    ))}
  </g>
);

// big stamp words in the top band (the only text besides signs in the set)
const Stamp: React.FC<{ text: string; t0: number; t1: number; now: number; fill?: string; ink?: string; y?: number }> = ({ text, t0, t1, now, fill = "#ffffff", ink = "#ff3b4f", y = 260 }) => {
  if (now < t0 || now > t1) return null;
  const k = ramp(now, t0, t0 + 0.18);
  const out = 1 - ramp(now, t1 - 0.25, t1);
  const w = text.length * 46 + 110;
  return (
    <g transform={`translate(${SW / 2} ${y}) rotate(-4) scale(${(0.6 + 0.4 * k) * (1 + Math.sin(now * 9) * 0.03)})`} opacity={k * out}>
      <rect x={-w / 2} y={-70} width={w} height={140} rx={40} fill={fill} {...ol(ink, 7)} />
      <text x={0} y={26} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={80} fill={ink}>
        {text}
      </text>
    </g>
  );
};

type Cue = [number, string, number];
const Shell: React.FC<{ n: number; keys: readonly Key[]; cues: Cue[]; bg: string; stamps: (now: number) => React.ReactNode; children: (now: number) => React.ReactNode }> = ({ n, keys, cues, bg, stamps, children }) => {
  const now = useCurrentFrame() / FPS;
  const c = camAt(now, keys);
  const vo = SHORT_VO[n - 1];
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
        <g transform={`translate(${SW / 2} ${SH / 2}) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}>{children(now)}</g>
        {stamps(now)}
      </svg>
      <Html5Audio src={staticFile(`pigs/short${n}.wav`)} />
      <Html5Audio
        src={staticFile("pigs/music.mp3")}
        trimBefore={Math.round(40 * FPS)}
        volume={(f) => {
          const sec = f / FPS;
          const gap = vo.lines.reduce((m, l) => Math.min(m, sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0), 99);
          return (0.05 + 0.07 * Math.min(1, gap / 0.4)) * (1 - clamp01((sec - vo.duration + 0.4) / 0.7));
        }}
      />
      {cues.map(([at, name, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3 * FPS)}>
          <Html5Audio src={staticFile(`sfx/norm/${name}.mp3`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// ================================================================ SHORT 1 · the straw house
// Barnaby (x 200) · the straw house (x 590) · Pip on his rug beside it (x 870)
const V1 = SHORT_VO[0];
export const S1 = {
  barnaby: wordIn(V1, 1, "Barnaby"),
  fluff: wordIn(V1, 1, "landed"),
  achoo: wordIn(V1, 2, "achoo"),
  whoosh: wordIn(V1, 3, "Whoosh"),
  wig: wordIn(V1, 3, "Pip"),
  end: V1.lines[3].end,
};
const K1: Key[] = [[0, ...WIDE]];
glide(K1, S1.barnaby - 0.3, 1.2, [1.9, 284, 1180]); // to Barnaby (Pip out on the right)
glide(K1, S1.achoo + 0.05, 0.7, WIDE); // the sneeze: whole set, the house floats away into the sky
glide(K1, S1.wig - 0.2, 1.1, [1.9, 796, 1250]); // Pip with his straw wig (Barnaby out on the left)
glide(K1, S1.end + 0.1, 0.8, WIDE);
const talk1 = talker(V1);
export const Short1Scene: React.FC = () => (
  <Shell
    n={1}
    keys={K1}
    bg={BG.skyTop}
    cues={[
      [0.1, "sparkle-twinkle", 0.3],
      [S1.fluff - 0.2, "sparkle-twinkle1", 0.3],
      [wordIn(V1, 2, "Ah"), "whoosh-soft", 0.3],
      [S1.achoo, "whoosh-synth", 0.5],
      [S1.achoo + 0.3, "wind-synth", 0.4],
      [S1.whoosh, "pop-small", 0.4],
      [S1.wig, "pop-synth", 0.35],
    ]}
    stamps={(now) => (
      <>
        <Stamp now={now} text="1 SNEEZE?" t0={0.4} t1={3.6} fill="#ffe14a" ink="#3a2147" />
        <Stamp now={now} text="ACHOO!" t0={S1.achoo} t1={S1.achoo + 2.2} />
        <Stamp now={now} text="STRAW WIG!" t0={S1.wig + 0.4} t1={S1.end + 0.3} fill="#ffe14a" ink="#3a2147" />
      </>
    )}
  >
    {(now) => {
      const lift = ramp(now, S1.achoo + 0.2, S1.achoo + 3.2);
      const puff = now >= wordIn(V1, 2, "Ah") && now < S1.achoo;
      const achoo = now >= S1.achoo && now < S1.achoo + 1.5;
      const beeK = clamp01((now - (S1.fluff - 2.2)) / 3.2);
      const bx = 1180 - beeK * 1300;
      const by = 1000 + Math.sin(beeK * Math.PI) * 100;
      return (
        <>
          <Sky t={now} />
          <Hills />
          <Ground />
          <g transform="translate(0 0)">
            {[60, 130, 200].map((x) => (
              <path key={x} d={`M ${x - 9} ${FEET - 70} L ${x - 9} ${FEET - 150} L ${x} ${FEET - 162} L ${x + 9} ${FEET - 150} L ${x + 9} ${FEET - 70} Z`} fill="#fff0d6" {...olBg("#e8d6b8")} />
            ))}
            <rect x={40} y={FEET - 136} width={190} height={11} rx={5} fill="#fff0d6" {...olBg("#e8d6b8")} />
          </g>
          <AppleTree x={960} y={FEET - 120} s={0.95} t={now} />
          <Haystack x={110} y={FEET - 100} s={0.7} />
          <g transform={`translate(560 ${FEET - 4})`}>
            <StrawHouse s={1.05} t={now} lift={lift} />
          </g>
          {now >= S1.achoo + 1 &&
            Array.from({ length: 30 }, (_, i) => {
              const x = 120 + ((i * 337) % 880);
              const y = FEET + 40 + ((i * 53) % 90);
              return <path key={i} d={`M ${x} ${y} l ${16 + (i % 4) * 5} ${-5 + (i % 3) * 5}`} stroke={i % 3 ? G.straw : G.strawDark} strokeWidth={5} strokeLinecap="round" />;
            })}
          <Pond x={430} y={FEET + 260} s={1} t={now} />
          <FlowerClump x={800} y={FEET + 230} s={1.2} t={now} seed={3} />
          <Sunflower x={1010} y={FEET + 150} s={0.8} t={now} />
          <g transform={`translate(190 ${FEET + 20})`}>
            <Barnaby t={now} s={1.15} face={achoo ? "achoo" : puff ? "puff" : talk1(now, "BARNABY") ? "sniffly" : "smile"} talk={talk1(now, "BARNABY")} holdL="teacup" armL={20} tilt={puff ? -8 : achoo ? 6 : 0} cold={0.8} look={[0.8, 0]} />
            {now >= S1.fluff - 0.1 && now < S1.achoo + 0.1 && (
              <g transform="translate(0 -438)">
                <DandelionFluff s={1} t={now} />
              </g>
            )}
            {now >= S1.achoo && now < S1.achoo + 2.4 && (
              <g transform="translate(50 -390)">
                <SneezeGust p={(now - S1.achoo) / 2.4} s={1.3} t={now} dir={1} />
              </g>
            )}
          </g>
          <g transform={`translate(880 ${FEET + 30})`}>
            <Pip t={now} s={1.25} wig={now >= S1.achoo + 1.2 ? 1 : 0} mood={now >= S1.achoo ? (now >= S1.wig ? "laugh" : "wow") : now >= S1.barnaby ? "scared" : "happy"} hold={now < S1.barnaby ? "kazoo" : null} armR={now < S1.barnaby ? -120 : -20} armL={now >= S1.wig ? 120 : 20} look={[-0.8, 0]} />
          </g>
          {beeK > 0 && beeK < 1 && (
            <g transform={`translate(${bx} ${by})`}>
              <Bumble t={now} s={1.05} mood="laugh" carry={now < S1.fluff - 0.1 ? "fluff" : null} tilt={-12} />
            </g>
          )}
        </>
      );
    }}
  </Shell>
);

// ================================================================ SHORT 2 · the jam house
// Barnaby (x 200) · the stick house (x 560) with Scooter on its roof (x 700) · Puddles (x 880)
const V2 = SHORT_VO[1];
export const S2 = {
  puddles: V2.lines[1].start,
  barnaby: V2.lines[2].start,
  achoo: wordIn(V2, 2, "achoo"),
  clatter: wordIn(V2, 3, "Clatter"),
  scooter: wordIn(V2, 3, "Scooter"),
  crown: wordIn(V2, 3, "Puddles"),
  end: V2.lines[3].end,
};
const K2: Key[] = [[0, ...WIDE]];
glide(K2, wordIn(V2, 0, "feathers") - 0.4, 1.2, [3.4, 545, 1440]); // the three feathers on the jam door (Barnaby, Scooter, Puddles out)
glide(K2, S2.puddles - 0.2, 0.9, [1.9, 796, 1250]); // Puddles (Scooter on the roof above him, whole)
glide(K2, S2.barnaby - 0.2, 0.9, [1.9, 284, 1180]); // Barnaby, the feathers drifting to his nose
glide(K2, S2.achoo + 0.05, 0.7, WIDE); // the sticks fly, Scooter rides one across the whole set
glide(K2, S2.crown - 0.2, 1.0, [1.9, 796, 1250]); // Puddles' berry-jam crown (Scooter landed out on the left)
glide(K2, S2.end + 0.1, 0.8, WIDE);
const talk2 = talker(V2);
export const Short2Scene: React.FC = () => (
  <Shell
    n={2}
    keys={K2}
    bg={BG.woodsBack}
    cues={[
      [0.1, "sparkle-twinkle", 0.3],
      [wordIn(V2, 0, "feathers"), "sparkle-twinkle1", 0.3],
      [wordIn(V2, 2, "Ah"), "whoosh-soft", 0.3],
      [S2.achoo, "whoosh-synth1", 0.5],
      [S2.clatter, "clank", 0.35],
      [wordIn(V2, 3, "pop"), "pop-synth1", 0.4],
      [wordIn(V2, 3, "whoosh"), "wind-synth2", 0.4],
      [S2.scooter, "boing", 0.35],
      [S2.crown, "pop-small-synth", 0.35],
    ]}
    stamps={(now) => (
      <>
        <Stamp now={now} text="3 FEATHERS!" t0={0.4} t1={3.6} fill="#ffe14a" ink="#3a2147" />
        <Stamp now={now} text="ACHOO!" t0={S2.achoo} t1={S2.achoo + 2.2} />
        <Stamp now={now} text="JAM CROWN!" t0={S2.crown + 0.4} t1={S2.end + 0.3} fill="#b05cf0" ink="#ffffff" />
      </>
    )}
  >
    {(now) => {
      const pop = ramp(now, S2.clatter, S2.clatter + 4);
      const puff = now >= wordIn(V2, 2, "Ah") && now < S2.achoo;
      const achoo = now >= S2.achoo && now < S2.achoo + 1.5;
      // the feathers float from the door to Barnaby's nose while Puddles boasts
      const fk = ramp(now, S2.puddles + 0.6, S2.barnaby + 0.8);
      const ride = now >= S2.clatter && now < S2.crown;
      const rk = ramp(now, S2.clatter, S2.crown - 0.4);
      const ROOF = { x: 790, y: 1240 }; // his feet on the roof eave
      const LAND = { x: 420, y: FEET + 190 }; // into the leaf pile, in front
      const sx = ROOF.x + (LAND.x - ROOF.x) * rk;
      const sy = ROOF.y + (LAND.y - ROOF.y) * rk - Math.sin(rk * Math.PI) * 620;
      return (
        <>
          <rect x={-200} y={-200} width={SW + 400} height={SH + 400} fill={BG.woodsBack} />
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-40 + i * 74 + ((i * 37) % 30)} y={-100} width={26 + (i % 3) * 8} height={FEET} fill={BG.woodsTrunkFar} />)}
          {[40, 1040].map((x) => <rect key={x} x={x - 28} y={-100} width={56} height={FEET - 40} rx={20} fill={hazed("#b07a4a", 0.15)} {...olBg("#b07a4a")} />)}
          {[330, 560, 790].map((x, i) => <path key={x} d={`M ${x - 50} -100 L ${x + 50} -100 L ${x + 200} ${FEET} L ${x - 100} ${FEET} Z`} fill="#fffbe0" opacity={0.25 + 0.05 * Math.sin(now * 1.5 + i)} />)}
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-60 + i * 110} cy={60 + (i % 3) * 50 + Math.sin(now + i) * 4} r={110 + (i % 4) * 25} fill={["#ff9a1f", "#ffcf1f", "#ff4f3a", "#b05cf0", "#3ec96a"][i % 5]} {...olBg("#d07a1a")} />)}
          <Ground col={BG.woodsFloor} />
          <LeafPile x={420} y={FEET + 250} s={1.1} seed={3} />
          <LeafPile x={1000} y={FEET + 300} s={0.8} seed={8} />
          <g transform={`translate(560 ${FEET - 20})`}>
            <StickHouse s={1} t={now} pop={pop} feathers={fk > 0 ? 0 : 3} />
          </g>
          {now >= S2.clatter + 3 && <WoodPile x={560} y={FEET - 10} s={0.85} />}
          {fk > 0 && now < S2.achoo + 0.3 &&
            [0, 1, 2].map((i) => {
              const x0 = 560 - 30 + i * 28;
              const y0 = FEET - 20 - 104;
              const x = x0 + (190 + 20 + i * 22 - x0) * fk;
              const y = y0 + (FEET + 20 - 400 - y0) * fk - Math.sin(fk * Math.PI) * 120;
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${-30 + i * 25 + Math.sin(now * 3 + i) * 12})`}>
                  <Feather col={G.feathers[i]} />
                </g>
              );
            })}
          <g transform={`translate(175 ${FEET + 20})`}>
            <Barnaby t={now} s={1.15} face={achoo ? "achoo" : puff ? "puff" : talk2(now, "BARNABY") ? "sniffly" : "smile"} talk={talk2(now, "BARNABY")} holdL="teacup" armL={20} tilt={puff ? -8 : achoo ? 6 : 0} cold={0.85} look={[0.8, 0]} />
            {now >= S2.achoo && now < S2.achoo + 2.4 && (
              <g transform="translate(50 -390)">
                <SneezeGust p={(now - S2.achoo) / 2.4} s={1.4} t={now} dir={1} gold />
              </g>
            )}
          </g>
          <g transform={`translate(${now < S2.clatter ? 790 : sx} ${now < S2.clatter ? 1240 : sy})`}>
            {ride && <rect x={-80} y={-6} width={160} height={16} rx={8} fill="#b07a4a" {...ol("#b07a4a")} transform={`rotate(${Math.sin(now * 6) * 8})`} />}
            <Scooter t={now} s={0.85} mood={now >= S2.clatter ? "laugh" : "happy"} look={[-0.6, 0]} hold={now < S2.clatter ? "bucket" : null} armR={ride ? -120 : -14} armL={ride ? 120 : 20} tilt={ride ? Math.sin(now * 10) * 12 : 0} />
          </g>
          <g transform={`translate(900 ${FEET + 30})`}>
            <Puddles t={now} s={1.25} jam={now >= S2.crown - 0.3 ? 1 : 0} mood={now >= S2.achoo ? (now >= S2.crown ? "laugh" : "wow") : "happy"} talk={talk2(now, "PUDDLES")} armL={now >= S2.puddles && now < S2.barnaby ? 120 + Math.sin(now * 5) * 20 : 20} look={[-0.8, 0]} />
          </g>
        </>
      );
    }}
  </Shell>
);

// ================================================================ SHORT 3 · the brick house
// Barnaby (x 200) · the brick house (x 560, three arch bricks missing) · Penny (x 880) with her brick stack
const V3 = SHORT_VO[2];
export const S3 = {
  one: wordIn(V3, 1, "One"),
  two: wordIn(V3, 1, "Two"),
  third: wordIn(V3, 1, "Clunk"),
  achoo: wordIn(V3, 2, "achoo"),
  vane: wordIn(V3, 3, "weathervane"),
  but: wordIn(V3, 3, "But"),
  penny: V3.lines[4].start,
  end: V3.lines[4].end,
};
const ARCH_Y = FEET - 20 - 158; // the top of the arch over the door (house at scale 0.9)
const K3: Key[] = [[0, ...WIDE]];
glide(K3, S3.one - 0.6, 1.0, [3, 560, ARCH_Y + 8]); // the arch: three bricks fly in (Barnaby and Penny out of shot)
glide(K3, V3.lines[2].start - 0.2, 0.9, [1.9, 284, 1180]); // Barnaby, ah… ah…
glide(K3, S3.achoo + 0.05, 0.7, WIDE); // the biggest sneeze: the house doesn't move
glide(K3, S3.vane - 0.3, 0.9, [3.4, 575, 1010]); // the weathervane spins on the roof (Barnaby and Penny out of the shot)
glide(K3, S3.but, 0.9, WIDE); // "not one single brick wiggled!"
glide(K3, S3.penny - 0.2, 1.0, [1.35, 410, 1200]); // Penny at the open door with tea, Barnaby whole on the left
glide(K3, S3.end + 0.1, 0.8, WIDE);
const talk3 = talker(V3);
export const Short3Scene: React.FC = () => (
  <Shell
    n={3}
    keys={K3}
    bg={BG.skyTop}
    cues={[
      [0.1, "sparkle-twinkle", 0.3],
      [S3.one, "thud-synth", 0.45],
      [S3.two, "bonk", 0.4],
      [S3.third, "clank", 0.4],
      [S3.third + 0.4, "sparkle-twinkle1", 0.35],
      [wordIn(V3, 2, "Ah"), "whoosh-soft", 0.3],
      [S3.achoo, "whoosh-synth2", 0.5],
      [S3.achoo + 0.3, "wind-synth", 0.4],
      [S3.vane, "whoosh-soft-synth", 0.3],
      [S3.penny - 0.4, "creak", 0.4],
      [S3.penny + 1.5, "cheer", 0.3],
    ]}
    stamps={(now) => (
      <>
        <Stamp now={now} text="3 BRICKS!" t0={0.4} t1={3.6} fill="#ffe14a" ink="#3a2147" />
        {[
          [S3.one, "CLUNK! 1"],
          [S3.two, "CLUNK! 2"],
          [S3.third, "CLUNK! 3"],
        ].map(([t, s]) => (
          <Stamp key={s as string} now={now} text={s as string} t0={t as number} t1={(t as number) + 1.6} fill="#ff3b4f" ink="#ffffff" />
        ))}
        <Stamp now={now} text="ACHOO!" t0={S3.achoo} t1={S3.achoo + 2.2} />
        <Stamp now={now} text="STILL STANDING!" t0={S3.but + 0.3} t1={S3.penny - 0.2} fill="#3ed17a" ink="#ffffff" />
      </>
    )}
  >
    {(now) => {
      const arch = now < S3.one ? 0 : now < S3.two ? 1 : now < S3.third ? 2 : 3;
      const puff = now >= wordIn(V3, 2, "Ah") && now < S3.achoo;
      const achoo = now >= S3.achoo && now < S3.achoo + 1.5;
      const door = ramp(now, S3.penny - 0.6, S3.penny + 0.4);
      const pennyX = 900 + (610 - 900) * ramp(now, S3.penny - 1.2, S3.penny - 0.2);
      const fly = (at: number, k: number) => {
        const p = clamp01((now - (at - 0.7)) / 0.7);
        if (p <= 0 || p >= 1) return null;
        const x0 = 990;
        const y0 = FEET + 80;
        const x = x0 + (560 + (k - 2) * 32 - x0) * ease(p);
        const y = y0 + (ARCH_Y - y0) * ease(p) - Math.sin(p * Math.PI) * 160;
        return (
          <g key={k} transform={`translate(${x} ${y}) rotate(${(1 - p) * 360})`}>
            <rect x={-34} y={-24} width={68} height={48} rx={12} fill="#fff6b0" opacity={0.7} />
            <HeldItem item="brick" />
          </g>
        );
      };
      return (
        <>
          <Sky t={now} />
          <Hills a={hazed("#9be36a", 0.15)} b={BG.farB} base={1250} />
          {/* the red clay hill top */}
          <path d={`M -100 ${FEET - 80} Q 540 ${FEET - 130} 1180 ${FEET - 80} L 1180 ${SH + 100} L -100 ${SH + 100} Z`} fill={G.clay} {...olBg(G.clayDark)} />
          {[0, 1, 2].map((k) => <path key={k} d={`M -100 ${FEET + 170 + k * 80} Q 540 ${FEET + 130 + k * 80} 1180 ${FEET + 170 + k * 80}`} fill="none" stroke={k % 2 ? G.clayDark : "#ffb48a"} strokeWidth={24} />)}
          <path d={`M -100 ${FEET - 80} Q 540 ${FEET - 130} 1180 ${FEET - 80} L 1180 ${FEET + 100} Q 540 ${FEET + 60} -100 ${FEET + 100} Z`} fill={BG.grass} {...olBg(BG.grass)} />
          <path d={`M -100 ${FEET - 10} Q 540 ${FEET - 50} 1180 ${FEET - 10} L 1180 ${FEET + 70} Q 540 ${FEET + 40} -100 ${FEET + 70} Z`} fill={BG.path} {...olBg(BG.pathEdge)} />
          <AutumnTree x={70} y={FEET - 120} s={0.9} pal={2} t={now} />
          <g transform={`translate(560 ${FEET - 20})`}>
            <BrickHouse s={0.9} t={now} arch={arch} vane={now >= S3.achoo ? (1 - Math.exp(-(now - S3.achoo) * 0.5)) * 1440 : 0} shake={now >= S3.achoo + 0.4 && now < S3.achoo + 3.2 ? 1 : 0} door={door} lit={door} sparkle={ramp(now, S3.third, S3.third + 0.4) * (1 - ramp(now, S3.third + 3, S3.third + 4))} />
          </g>
          <g transform={`translate(1000 ${FEET + 120})`}>
            {Array.from({ length: Math.max(0, 3 - arch) }, (_, i) => (
              <g key={i} transform={`translate(${(i - 1) * 40} ${-i * 6})`}>
                <rect x={-34} y={-24} width={68} height={48} rx={12} fill="#fff6b0" opacity={0.5 + 0.3 * Math.sin(now * 5 + i)} />
                <HeldItem item="brick" />
              </g>
            ))}
          </g>
          {fly(S3.one, 1)}
          {fly(S3.two, 2)}
          {fly(S3.third, 3)}
          <Bush x={760} y={FEET + 300} s={0.8} />
          <FlowerClump x={330} y={FEET + 260} s={1.2} t={now} seed={6} />
          <g transform={`translate(200 ${FEET + 20})`}>
            <Barnaby t={now} s={1.15} face={achoo ? "achoo" : puff ? "puff" : now >= S3.penny ? "happy" : talk3(now, "BARNABY") ? "sniffly" : "sad"} talk={talk3(now, "BARNABY")} holdL="teacup" armL={20} tilt={puff ? -8 : achoo ? 6 : 0} cold={1} look={[0.8, 0]} />
            {now >= S3.achoo && now < S3.achoo + 2.6 && (
              <g transform="translate(50 -390)">
                <SneezeGust p={(now - S3.achoo) / 2.6} s={1.6} t={now} dir={1} gold />
              </g>
            )}
          </g>
          <g transform={`translate(${pennyX} ${FEET + 30})`}>
            <Penny t={now} s={1.25} mood={now >= S3.third ? "laugh" : "happy"} talk={talk3(now, "PENNY")} hold={now >= S3.penny - 1.2 ? "mug" : "trowel"} armR={now >= S3.penny ? -70 : -40 + Math.sin(now * 4) * 20} look={[-0.8, 0]} walk={now > S3.penny - 1.2 && now < S3.penny - 0.2 ? now * 16 : undefined} />
          </g>
        </>
      );
    }}
  </Shell>
);

export const Short1 = withWatermark(Short1Scene);
export const Short2 = withWatermark(Short2Scene);
export const Short3 = withWatermark(Short3Scene);
