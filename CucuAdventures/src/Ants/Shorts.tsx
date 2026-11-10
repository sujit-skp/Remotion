// The three Shorts of "The Ant and the Grasshopper: 100 Golden Berries" (≤ 31 s, 1080×1920, rendered --scale=2 → 2160×3840).
// The Story 7 way: a NEW spoken hook (hookscore STRONG) with its own short voiceover (Stories/8 …/shorts/<short>/), one
// continuous set (the film's own world: the berry tree, Giggle Brook, the hilltop by Cozy Hill), the camera gliding between
// held framings. The vertical camera keeps the ground at the bottom of the frame (fy = 1080 − 960/z); wider framings show extra
// sky drawn above the world. No captions: big stamp words where nobody stands. Every held framing keeps each character fully
// in or fully out (extents noted per framing).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../brand/Watermark";
import vo1 from "../../Stories/8 TheAntAndTheGrasshopper/shorts/short1-superboing/voiceover.json";
import vo2 from "../../Stories/8 TheAntAndTheGrasshopper/shorts/short2-sleepyowl/voiceover.json";
import vo3 from "../../Stories/8 TheAntAndTheGrasshopper/shorts/short3-share/voiceover.json";
import { AntPopDefs, Berry, Milo, Ollie, Pebble, Rosie, Sunny } from "./cast";
import { BROOK2, BerryTree, BrookSide, SHIVER2, ShiverPath, Snow, Wagon, shiverFeet } from "./sets";
import { TITLE_FONT } from "./theme";

export const SW = 1080;
export const SH = 1920;
const FPS = 30;
type Wd = { w: string; s: number; e: number };
type Ln = { speaker: string; text: string; start: number; end: number; words: Wd[] };
type VO = { duration: number; lines: Ln[] };
export const SHORT_VO: VO[] = [vo1 as VO, vo2 as VO, vo3 as VO];
export const shortFrames = (n: number) => Math.round((SHORT_VO[n - 1].duration + 0.3) * FPS);

const ease = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ramp = (now: number, a: number, b: number) => ease(clamp01((now - a) / Math.max(0.001, b - a)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const at = (x: number, y: number, el: React.ReactNode, extra = "") => <g transform={`translate(${x} ${y})${extra}`}>{el}</g>;
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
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

// ---------------------------------------------------------------- the vertical camera: [start, seconds, zoom, fx]
type Mv = readonly [number, number, number, number];
const cam = (now: number, first: readonly [number, number], moves: readonly Mv[], bottom = 1080) => {
  let [z, fx] = first;
  for (const [t, d, z1, fx1] of moves) {
    if (now < t) break;
    const k = ease(clamp01((now - t) / d));
    z = lerp(z, z1, k);
    fx = lerp(fx, fx1, k);
  }
  return { z, fx, fy: bottom - 960 / z };
};
const World: React.FC<{ c: { z: number; fx: number; fy: number }; children: React.ReactNode }> = ({ c, children }) => (
  <g transform={`translate(540 960) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}>{children}</g>
);
/** the sky continued above the world's top (y < 0), in the sky's top colour */
const SkyAbove: React.FC<{ x0: number; x1: number; col: string; snow?: number }> = ({ x0, x1, col, snow }) => (
  <g>
    <rect x={x0} y={-1400} width={x1 - x0} height={1402} fill={col} />
    {snow !== undefined &&
      [0, 1].map((i) => (
        <g key={i} transform={`translate(${x0 + i * 1960} -1200)`}>
          <Snow t={snow} n={50} seed={9 + i} wind={-40} />
        </g>
      ))}
  </g>
);

// big kids' stamp word: pops in, holds, fades
const INK = "#2a1a5e";
const Stamp: React.FC<{ now: number; a: number; b: number; text: string; y: number; size?: number; fill?: string; drop?: string; off?: boolean }> = ({ now, a, b, text, y, size = 120, fill = "#ffe14a", drop = "#ff4f7a", off = false }) => {
  if (off || now < a || now > b) return null;
  const k = clamp01((now - a) / 0.3);
  const sc = 0.4 + 0.6 * k + Math.sin(k * Math.PI) * 0.15;
  const op = 1 - ramp(now, b - 0.3, b);
  return (
    <g transform={`translate(540 ${y}) scale(${sc}) rotate(-4)`} opacity={op}>
      <text x={0} y={size * 0.09} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={drop} stroke={INK} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke fill">
        {text}
      </text>
      <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.13} strokeLinejoin="round" paintOrder="stroke fill">
        {text}
      </text>
    </g>
  );
};

const Audio: React.FC<{ n: number; cues: [number, string, number][] }> = ({ n, cues }) => {
  const vo = SHORT_VO[n - 1];
  return (
    <>
      <Html5Audio src={staticFile(`ants/short${n}.wav`)} />
      <Html5Audio
        src={staticFile("ants/music.mp3")}
        trimBefore={Math.round(20 * FPS)}
        volume={(f) => {
          const sec = f / FPS;
          const gap = vo.lines.reduce((m, l) => Math.min(m, sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0), 99);
          return (0.05 + 0.08 * Math.min(1, gap / 0.4)) * (1 - ramp(sec, vo.duration - 0.2, vo.duration + 0.3));
        }}
      />
      {cues.map(([t, name, v], i) => (
        <Sequence key={i} from={Math.round(t * FPS)} durationInFrames={Math.round(3 * FPS)}>
          <Html5Audio src={staticFile(`sfx/norm/${name}.mp3`)} volume={(f) => v * Math.min(1, (3 * FPS - f) / 12)} />
        </Sequence>
      ))}
    </>
  );
};
const Frame: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
      <AntPopDefs />
      {children}
    </svg>
  </AbsoluteFill>
);

// ================================================================ SHORT 1 · Super boing (the berry tree, snowy twilight)
// Pebble 8660 (8590–8730, top 702) · wagon 8860 (8764–8956) · Milo 9080 (8938–9222, top 550) · Sunny 9560 (9394–9750, top 470)
// The 100th berry at 9390 / 280. Sunny jumps facing left (flip −1), so his fiddle hand (−88, −363 from his feet) meets it.
const TX = 8400;
const S1 = { peb: 8660, wagon: 8860, milo: 9080, sunny: 9560 };
const s1v = SHORT_VO[0];
const S1T = {
  one: wordIn(s1v, 1, "one"),
  two: wordIn(s1v, 1, "two"),
  three: wordIn(s1v, 1, "three"),
  jump: s1v.lines[2].start + 0.05,
};
const S1_PEAK: [number, number] = [TX + 990 + 88, 280 + 363];
const S1_UP = S1T.jump + 1.3;
const S1_DOWN = S1_UP + 0.9;
const S1_IN = S1_DOWN + 0.6; // the berry lands in the wagon, just before PEBBLE "One hundred!"
const SHORT1_KEYS: Mv[] = [
  [S1T.jump - 0.3, 0.8, 1.8, 9560], // 9260–9860 / 13–1080: the whole jump (his fiddle at the peak ≥ 28 in, antennae ≥ 190 px down); Milo out
  [S1_DOWN, 0.9, 1.45, 8916], // 8544–9288: Pebble, wagon, Milo for "One hundred!" + "Thank you, Sunny!"; Sunny (landed 9560) out
];
export const Short1: React.FC<{ clean?: boolean }> = ({ clean = false }) => {
  const now = useCurrentFrame() / FPS;
  const c = cam(now, [2.0, 9572], SHORT1_KEYS); // open: 9302–9842 / 120–1080: Sunny + the 100th berry; Milo out
  const talk = talker(s1v);
  const crouch = ramp(now, S1T.one, S1T.three + 0.4) * (1 - ramp(now, S1T.jump, S1T.jump + 0.15));
  let sx = S1.sunny + (now < S1T.jump ? Math.sin(now * 47) * 2.5 : 0);
  let sy = 990;
  if (now >= S1T.jump && now < S1_UP) {
    const k = (now - S1T.jump) / (S1_UP - S1T.jump);
    sx = lerp(S1.sunny, S1_PEAK[0], ease(k));
    sy = lerp(990, S1_PEAK[1], ease(k)) - Math.sin(k * Math.PI) * 160;
  } else if (now >= S1_UP && now < S1_DOWN) {
    const k = (now - S1_UP) / (S1_DOWN - S1_UP);
    sx = lerp(S1_PEAK[0], S1.sunny, ease(k));
    sy = lerp(S1_PEAK[1], 990, ease(k)) - Math.sin(k * Math.PI) * 40;
  }
  const air = now >= S1T.jump && now < S1_DOWN;
  const lit = [S1T.one, S1T.two, S1T.three].filter((t) => now >= t).length;
  const landed = now >= S1_IN;
  const wTop = 990 - 70;
  const k2 = clamp01((now - S1_DOWN) / (S1_IN - S1_DOWN));
  return (
    <Frame bg="#6a5cf0">
      <World c={c}>
        <SkyAbove x0={TX - 40} x1={TX + 1960} col="#6a5cf0" snow={now} />
        <g transform={`translate(${TX} 0)`}>
          <BerryTree t={now} snow={1} goldTaken midTaken topTaken={now >= S1_UP} />
        </g>
        {/* the jump-power meter */}
        {now > S1T.one - 0.6 && now < S1T.jump + 0.5 && (
          <g opacity={1 - ramp(now, S1T.jump + 0.2, S1T.jump + 0.5)}>
            <rect x={9768} y={640} width={46} height={270} rx={23} fill="#ffffff" stroke="#b45ad8" strokeWidth={5} />
            {["#2fa84f", "#ffc21f", "#e8541f"].map((col, i) => (
              <rect key={col} x={9776} y={830 - i * 84} width={30} height={70} rx={14} fill={i < lit ? col : "#e8e4f0"} />
            ))}
          </g>
        )}
        {at(S1.peb, 990, <Pebble s={0.72} t={now} talk={talk(now, "PEBBLE")} look={landed ? [0.6, 0] : [0.6, -0.8]} />)}
        <Wagon x={S1.wagon} y={996} s={0.8} berries={landed ? 10 : 9} />
        {at(S1.milo, 990, <Milo s={1.1} t={now} talk={talk(now, "MILO")} armL={-30} armR={talk(now, "MILO") > 0 ? 40 : -30} look={[0.6, -0.8]} />)}
        {at(sx, sy, <Sunny s={1.3} t={now} talk={talk(now, "SUNNY")} armR={air ? 60 : 0} look={[-0.3, -0.7]} />, ` scale(${air ? -1 : 1} ${1 - 0.14 * crouch})`)}
        {now >= S1_UP && now < S1_DOWN && at(sx - 88, sy - 407, <Berry r={36} glow={1} />)}
        {now >= S1_DOWN && now < S1_IN && at(lerp(S1.sunny - 88, S1.wagon, k2), lerp(990 - 407, wTop, k2) - Math.sin(k2 * Math.PI) * 220, <Berry r={34} glow={1} />)}
        {landed &&
          now < S1_IN + 1.4 &&
          Array.from({ length: 12 }, (_, i) => {
            const k = clamp01((now - S1_IN) / 1.4);
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={S1.wagon + Math.cos(a) * 180 * k} cy={wTop - 40 + Math.sin(a) * 140 * k} r={10} fill={["#ffd21f", "#ffe680", "#ffb52e"][i % 3]} opacity={1 - k} />;
          })}
      </World>
      {/* stamps: the sky band (top) while Sunny is on the ground; the ground band (bottom) while he is up in the air */}
      <Stamp off={clean} now={now} a={0} b={2.2} text="TOO HIGH!" y={300} />
      <Stamp off={clean} now={now} a={S1T.one} b={S1T.two} text="1" y={330} size={200} fill="#ffffff" drop="#2fa84f" />
      <Stamp off={clean} now={now} a={S1T.two} b={S1T.three} text="2" y={330} size={200} fill="#ffffff" drop="#ffc21f" />
      <Stamp off={clean} now={now} a={S1T.three} b={S1T.jump} text="3" y={330} size={200} fill="#ffffff" drop="#e8541f" />
      <Stamp off={clean} now={now} a={S1T.jump + 0.2} b={S1_DOWN} text="SUPER BOING!" y={1640} size={110} />
      <Stamp off={clean} now={now} a={S1_IN} b={s1v.duration + 0.3} text="100!" y={300} size={190} />
    </Frame>
  );
};

// ================================================================ SHORT 2 · The sleepy owl (Giggle Brook, the log bridge)
// Sunny on the log 6110 (5944–6276, top 465) · Ollie s 1.15 at 6650 (6380–6920, top 529)
const s2v = SHORT_VO[1];
const S2T = {
  sing: s2v.lines[2].start,
  tuft: wordIn(s2v, 3, "wiggled"),
  eyeL: wordIn(s2v, 3, "one"),
  eyeR: wordIn(s2v, 3, "other"),
  wing: wordIn(s2v, 5, "look"),
  berries: wordIn(s2v, 5, "two"),
};
const OX = BROOK2.ollie;
const OY = BROOK2.logTop + 4;
const SHORT2_KEYS: Mv[] = [
  [s2v.lines[1].start - 0.2, 0.9, 2.0, 6090], // 5820–6360 / 120–1080: Sunny alone (the song; the notes fly off right to Ollie); Ollie out
  [S2T.tuft - 0.5, 0.9, 1.6, 6650], // 6312–6987: Ollie wakes, talks, finds the berries; Sunny out
];
export const Short2: React.FC<{ clean?: boolean }> = ({ clean = false }) => {
  const now = useCurrentFrame() / FPS;
  const c = cam(now, [1.6, 6650], SHORT2_KEYS); // open: Ollie asleep, Sunny out
  const talk = talker(s2v);
  const asleep = now < S2T.eyeL;
  const ok = (1.15 * 400) / 1450; // Ollie's ref px -> world
  const tufts: [number, number][] = [[OX + (590 - 965) * ok, OY + (300 - 1700) * ok], [OX + (1340 - 965) * ok, OY + (300 - 1700) * ok]];
  const fid: [number, number] = [6110 + 120, BROOK2.logTop - 240];
  const singing = now > S2T.sing && now < S2T.tuft + 1.0;
  const bk = ramp(now, S2T.wing + 0.3, S2T.berries);
  return (
    <Frame bg="#38b6ff">
      <World c={c}>
        <SkyAbove x0={4840} x1={8440} col="#38b6ff" />
        <BrookSide t={now} />
        {at(6110, BROOK2.logTop, <Sunny s={1.3} t={now} play={singing ? 1 : 0} talk={talk(now, "SUNNY")} look={[0.8, 0.1]} />)}
        {at(OX, OY, <Ollie s={1.15} t={now} eyes={[now > S2T.eyeL ? 1 : 0, now > S2T.eyeR ? 1 : 0]} breathe={asleep ? 1 : 0} talk={talk(now, "OLLIE")} tuft={ramp(now, S2T.tuft, S2T.tuft + 0.3) * (1 - ramp(now, S2T.eyeR + 1.2, S2T.eyeR + 1.6))} wingUp={ramp(now, S2T.wing, S2T.wing + 0.5) * 35} />)}
        {asleep &&
          [0, 1, 2].map((i) => {
            const kk = (now * 0.35 + i / 3) % 1;
            return (
              <text key={i} x={OX - 190 - kk * 110} y={OY - 470 - kk * 110} fontFamily={TITLE_FONT} fontWeight={800} fontSize={44 + kk * 30} fill="#7a6ad8" opacity={Math.max(0, 1 - kk * 1.25)} stroke="#ffffff" strokeWidth={5} paintOrder="stroke">
                z
              </text>
            );
          })}
        {/* the tickle-tune notes swirl from the fiddle to his ear tufts */}
        {singing &&
          Array.from({ length: 8 }, (_, i) => {
            const kk = ((now - S2T.sing) * 0.45 + i / 8) % 1;
            const [tx, ty] = tufts[i % 2];
            return (
              <text key={i} x={lerp(fid[0], tx, kk) + Math.sin(kk * 9 + i) * 30} y={lerp(fid[1], ty, kk) - Math.sin(kk * Math.PI) * 120} fontSize={52} fill={i % 2 ? "#ffd84a" : "#ff8fd0"} opacity={Math.sin(kk * Math.PI)} fontFamily={TITLE_FONT}>
                ♪
              </text>
            );
          })}
        {bk > 0 && [0, 1].map((i) => at(lerp(OX + 230, OX + 180 + i * 60, bk), lerp(OY - 260, BROOK2.logTop - 26, bk) - Math.sin(bk * Math.PI) * 40, <Berry r={26} glow={1} />, ""))}
      </World>
      <Stamp off={clean} now={now} a={0} b={2.2} text="SHHH… ZZZ!" y={300} fill="#ffffff" drop="#7a6ad8" />
      <Stamp off={clean} now={now} a={S2T.sing} b={S2T.tuft} text="LA LA HEE HEE!" y={300} size={100} fill="#ffffff" drop="#b45ad8" />
      <Stamp off={clean} now={now} a={S2T.eyeR} b={S2T.eyeR + 1.8} text="HE'S AWAKE!" y={300} size={110} />
      <Stamp off={clean} now={now} a={S2T.berries} b={s2v.duration + 0.3} text="2 BERRIES!" y={300} size={120} />
    </Frame>
  );
};

// ================================================================ SHORT 3 · Should Milo share? (the snowy hilltop by Cozy Hill)
// Sunny 14450 (14280–14640, top 240) · Milo out of the door to 14130 (13988–14272) · Rosie s 0.5 at the door 13870 (13755–13985)
const s3v = SHORT_VO[2];
const S3T = { ask: s3v.lines[1].start, milo: s3v.lines[2].start, half: wordIn(s3v, 2, "half"), sunny: s3v.lines[3].start, moral: s3v.lines[4].start };
const D = SHIVER2.door;
const SHORT3_KEYS: Mv[] = [
  [S3T.milo - 0.8, 1.0, 1.3, 14280], // 13865–14695: Milo comes out of the door + Sunny
  [S3T.moral + 0.4, 1.2, 1.05, 14190], // 13676–14705: Rosie in the doorway with the cocoa, Milo, Sunny
];
export const Short3: React.FC<{ clean?: boolean }> = ({ clean = false }) => {
  const now = useCurrentFrame() / FPS;
  const c = cam(now, [1.6, 14420], SHORT3_KEYS, 880); // open: 14082–14757: Sunny alone in the snow (frame bottom at y 880: the hilltop sits high)
  const talk = talker(s3v);
  const top = SHIVER2.topY;
  const kM = ramp(now, S3T.milo - 0.6, S3T.milo + 0.8);
  const mx = lerp(D, 14130, kM);
  const sx = lerp(14420, 14450, ramp(now, 0, 4));
  const turned = now > S3T.milo + 0.3;
  const wrap = ramp(now, S3T.half - 0.2, S3T.half + 0.5);
  const kR = ramp(now, S3T.moral + 0.4, S3T.moral + 1.4);
  return (
    <Frame bg="#6a5cf0">
      <World c={c}>
        <SkyAbove x0={SHIVER2.x0 - 40} x1={SHIVER2.W + 40} col="#6a5cf0" snow={now} />
        <ShiverPath t={now} />
        <g transform={`translate(${D} ${top}) scale(0.85)`}>
          <path d="M -105 0 L -105 -120 A 105 105 0 0 1 105 -120 L 105 0 Z" fill="#5a3a2a" stroke="#8a5a2a" strokeWidth={14} />
          <ellipse cx={0} cy={-90} rx={80} ry={70} fill="#ffcf6a" opacity={0.75} />
          <g transform="translate(-105 0) scale(0.15 1)">
            <path d="M 0 0 L 0 -120 A 105 105 0 0 1 210 -120 L 210 0 Z" fill="#c9763a" stroke="#8a4a1e" strokeWidth={3} />
          </g>
        </g>
        {kR > 0 && (
          <g>
            {at(D - 30, top - 40 + Math.sin(now * 3) * 6, <Rosie s={lerp(0.35, 0.5, kR)} t={now} look={[0.6, 0.1]} />)}
            <ShortMug x={D - 90} y={top - 60} t={now} />
            <ShortMug x={D + 30} y={top - 60} t={now} />
          </g>
        )}
        {at(sx, shiverFeet(sx), <Sunny s={1.3} t={now} talk={talk(now, "SUNNY")} look={turned ? [-0.8, 0.1] : [0.6, 0.1]} />, ` translate(${Math.sin(now * 47) * 2 * (1 - wrap)} 0) scale(${turned ? -1 : 1} 1)`)}
        {wrap > 0 && <ShortBlanket x={sx} y={shiverFeet(sx)} k={wrap} />}
        {kM > 0 && at(mx, shiverFeet(mx), <Milo s={1.1 * lerp(0.82, 1, kM)} t={now} walk={kM < 1 ? now * 12 : undefined} talk={talk(now, "MILO")} armL={-30} armR={wrap > 0 && wrap < 1 ? 60 : -30} look={[1, 0.1]} />)}
      </World>
      <Stamp off={clean} now={now} a={0} b={2.2} text="SO COLD!" y={300} fill="#ffffff" drop="#4fb3ff" />
      <Stamp off={clean} now={now} a={S3T.ask + 1.2} b={S3T.milo} text="SAY YES!" y={300} size={140} fill="#ffffff" drop="#2fa84f" />
      <Stamp off={clean} now={now} a={S3T.moral + 2.0} b={s3v.duration + 0.3} text="FRIENDS SHARE!" y={300} size={110} />
    </Frame>
  );
};
const ShortMug: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-20} y={-34} width={40} height={36} rx={8} fill="#ffffff" stroke="#c9864a" strokeWidth={4} />
    <path d="M 20 -24 q 16 6 0 18" fill="none" stroke="#c9864a" strokeWidth={4} />
    <path d={`M -6 -40 q ${6 + Math.sin(t * 3) * 3} -12 0 -24 M 8 -40 q ${6 + Math.sin(t * 3 + 1) * 3} -12 0 -24`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
  </g>
);
const ShortBlanket: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y}) translate(0 ${(1 - k) * -60})`} opacity={k}>
    <path d="M -120 -300 Q 0 -340 120 -300 L 140 -120 Q 0 -90 -140 -120 Z" fill="#ff6a5a" stroke="#c8443a" strokeWidth={5} strokeLinejoin="round" />
    {[-100, -60, -20, 20, 60, 100].map((dx) => (
      <path key={dx} d={`M ${dx} -310 L ${dx * 1.15} -112`} stroke="#ffd0c8" strokeWidth={6} strokeDasharray="12 10" />
    ))}
    <path d="M -132 -170 Q 0 -150 132 -170" fill="none" stroke="#ffe14a" strokeWidth={10} />
  </g>
);

// ---------------------------------------------------------------- the compositions (watermarked) + sound
const S1A: React.FC = () => (
  <>
    <Short1 />
    <Audio n={1} cues={[[S1T.one, "pop-v", 0.25], [S1T.two, "pop-v1", 0.25], [S1T.three, "pop-v2", 0.25], [S1T.jump - 0.05, "boing-synth2", 0.29], [S1T.jump + 0.15, "whoosh-synth1", 0.35], [S1_UP, "sparkle-twinkle1", 0.18], [S1_IN, "dingdong-synth", 0.12]]} />
  </>
);
const S2A: React.FC = () => (
  <>
    <Short2 />
    <Audio n={2} cues={[[0.1, "ollie-snore", 0.2], [S2T.sing, "fiddle-synth", 0.28], [S2T.eyeL, "click-synth", 0.3], [S2T.eyeR, "click-synth1", 0.3], [S2T.wing, "swipe-synth", 0.3], [S2T.berries, "sparkle-twinkle2", 0.18]]} />
  </>
);
const S3A: React.FC = () => (
  <>
    <Short3 />
    <Audio n={3} cues={[[0.2, "wind-synth", 0.18], [S3T.ask + 1.2, "pop-small-v", 0.25], [S3T.milo - 0.6, "footsteps", 0.6], [S3T.half, "sparkle-twinkle", 0.18], [S3T.moral + 0.4, "creak1", 0.25]]} />
  </>
);
/** cover stills (frame numbers): Sunny at the top of his jump with the berry · Ollie asleep · Milo + Sunny in the blanket */
export const COVER_FRAMES = [Math.round((S1_UP + 0.45) * FPS), Math.round(4 * FPS), Math.round((S3T.half + 1.6) * FPS)];
export const AntShort1 = withWatermark(S1A);
export const AntShort2 = withWatermark(S2A);
export const AntShort3 = withWatermark(S3A);
