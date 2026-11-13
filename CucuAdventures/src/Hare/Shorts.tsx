// The three Shorts of "The Tortoise and the Hare" (≈ 28–32 s, 1080×1920, rendered --scale=2 → 2160×3840).
// The Story 8 way: a NEW spoken hook (hookscore STRONG: 77 / 75 / 74) with its own short voiceover
// (Stories/9 …/shorts/<short>/, WAV in media/audio/shorts/<short>/ → public/hare/shortN.wav), one place of the film's own
// world (the hill, the bridge, the finish line), held framings with glides. The vertical camera keeps the ground at the
// bottom (fy = 1080 − 960/z); the film's sky already reaches y −1200. No captions: big stamp words where nobody stands.
// Every held framing keeps each character fully in or fully out (extents noted per framing).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../brand/Watermark";
import vo1 from "../../Stories/9 TheTortoiseAndTheHare/shorts/short1-threenaps/voiceover.json";
import vo2 from "../../Stories/9 TheTortoiseAndTheHare/shorts/short2-rainbowstones/voiceover.json";
import vo3 from "../../Stories/9 TheTortoiseAndTheHare/shorts/short3-sharecup/voiceover.json";
import { AntPopDefs, Bramble, Pebble } from "../characters/cast";
import { Dash } from "../characters/Dash";
import { TITLE_FONT } from "../characters/theme";
import { Cup, HILL, PATH_Y, SPOT, World as Place, pathY } from "./sets";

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
const cam = (now: number, first: readonly [number, number], moves: readonly Mv[], bottom = 1000) => {
  let [z, fx] = first;
  for (const [t, d, z1, fx1] of moves) {
    if (now < t) break;
    const k = ease(clamp01((now - t) / d));
    z = lerp(z, z1, k);
    fx = lerp(fx, fx1, k);
  }
  return { z, fx, fy: bottom - 960 / z };
};
const View: React.FC<{ c: { z: number; fx: number; fy: number }; children: React.ReactNode }> = ({ c, children }) => (
  <g transform={`translate(540 960) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}>{children}</g>
);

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
const Zs: React.FC<{ x: number; y: number; now: number; s?: number }> = ({ x, y, now, s = 1 }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = (((now * 0.45 + i / 3) % 1) + 1) % 1;
      return (
        <text key={i} x={x - k * 90 * s} y={y - k * 200 * s} fontFamily={TITLE_FONT} fontWeight={800} fontSize={(46 + i * 14) * s} fill="#5a8cff" stroke="#ffffff" strokeWidth={6 * s} paintOrder="stroke" opacity={Math.sin(k * Math.PI)}>
          Z
        </text>
      );
    })}
  </g>
);

const Audio: React.FC<{ n: number; cues: [number, string, number][] }> = ({ n, cues }) => {
  const vo = SHORT_VO[n - 1];
  return (
    <>
      <Html5Audio src={staticFile(`hare/short${n}.wav`)} />
      <Html5Audio
        src={staticFile("hare/music.mp3")}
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
const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: "#7cc8ff" }}>
    <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
      <AntPopDefs />
      {children}
    </svg>
  </AbsoluteFill>
);

// ================================================================ SHORT 1 · Three naps (Big Berry Hill)
// Dash asleep on the mossy rock (feet 11930 / 465, lying head-left, ~11550–11980) · Pebble tiptoes 11250 → 11420 · Dash
// stands at 11700 when his ears pop, then runs off right.
const s1v = SHORT_VO[0];
const S1T = { shh: s1v.lines[1].start, chant: s1v.lines[3].start, chantEnd: s1v.lines[3].end, popped: wordIn(s1v, 4, "popped"), up: s1v.lines[5].start - 0.1, run: wordIn(s1v, 6, "run") - 0.2 };
const ROCK: [number, number] = [HILL.rock + 150, HILL.topY - 175];
const SHORT1_KEYS: Mv[] = [
  [s1v.lines[2].start - 0.1, 0.02, 1.3, 11600], // cut · 11185–12015: Pebble (from 11250) + Dash asleep on the rock
  [S1T.popped - 0.4, 0.02, 2.0, 11800], // cut · 11530–12070: Dash's ears pop up (Pebble, to 11520, out)
  [S1T.up, 0.02, 1.8, 11830], // cut · 11530–12130: Dash standing at 11800 (Pebble, 11320–11520, out)
];
export const Short1: React.FC<{ clean?: boolean }> = ({ clean = false }) => {
  const now = useCurrentFrame() / FPS;
  const c = cam(now, [2.0, 11765], SHORT1_KEYS); // open 11495–12035: Dash asleep, close
  const talk = talker(s1v);
  const px = lerp(11310, 11420, ramp(now, S1T.chant, S1T.chantEnd));
  const tiptoe = now > S1T.chant && now < S1T.chantEnd;
  const awake = now >= S1T.popped;
  const up = now >= S1T.up;
  const dx = now < S1T.run ? 11800 : lerp(11800, 12500, clamp01((now - S1T.run) / 1.2));
  return (
    <Frame>
      <View c={c}>
        <Place t={now} only={["hill", "finish"]} />
        {!up && at(ROCK[0], ROCK[1] + Math.sin(now * 1.6) * 3, <Dash s={0.95} t={now} sleep={!awake} shock={awake ? 1 : 0} berry={1} droop={awake ? 1 - ramp(now, S1T.popped, S1T.popped + 0.25) : 1} />, " rotate(-84)")}
        {!awake && <Zs x={ROCK[0] - 330} y={ROCK[1] - 90} now={now} />}
        {up && at(dx, pathY(dx) + 30 - (now > S1T.run ? Math.abs(Math.sin(now * 7)) * 110 : 0), <Dash s={1.25} t={now} talk={talk(now, "DASH")} berry={1} shock={now < S1T.run ? 1 : 0} look={[0.9, 0.1]} armL={now > S1T.run ? 50 : 70} armR={now > S1T.run ? -6 : 80} stride={now > S1T.run ? Math.sin(now * 16) : 0} />, now > S1T.run ? " rotate(10)" : "")}
        {now > s1v.lines[2].start - 0.4 && at(px, pathY(px) + 10 - (tiptoe ? Math.abs(Math.sin(now * 4)) * 14 : 0), <Pebble s={0.95} t={now} talk={talk(now, "PEBBLE")} look={awake ? [1, -0.4] : [0.8, -0.2]} />, tiptoe ? ` rotate(${Math.sin(now * 4) * 4})` : "")}
      </View>
      <Stamp off={clean} now={now} a={0} b={2.2} text="3 NAPS?!" y={330} size={150} />
      <Stamp off={clean} now={now} a={S1T.shh} b={S1T.shh + 1.6} text="SHH!" y={330} size={150} fill="#ffffff" drop="#5a8cff" />
      <Stamp off={clean} now={now} a={S1T.chant - 0.6} b={S1T.chantEnd} text="CLAP + SAY IT!" y={330} size={100} fill="#ffffff" drop="#ff8fb0" />
      <Stamp off={clean} now={now} a={S1T.popped} b={S1T.popped + 1.4} text="UH-OH!" y={330} size={150} />
      <Stamp off={clean} now={now} a={S1T.run} b={s1v.duration + 0.3} text="RUN, DASH!" y={330} size={130} fill="#ffffff" drop="#ff6a2a" />
    </Frame>
  );
};

// ================================================================ SHORT 2 · Rainbow stones (Muddy Puddle Bridge)
// Bramble on the near bank 6990 · Pebble at the mud 7400, hops stone by stone (7560 … 8130) on each colour, then the far
// bank 8350 · Dash asleep on the hay bale (9150 / 630, lying head-right).
const s2v = SHORT_VO[1];
const COLOURS = ["red", "yellow", "blue", "green", "purple"].map((w) => wordIn(s2v, 2, w));
const S2_HOORAY = s2v.lines[3].start;
const S2_HAY = s2v.lines[4].start;
const STONE_COLS = ["#ff4a4a", "#ffd21f", "#3a8cff", "#3fcf5a", "#a85cf0"];
const SHORT2_KEYS: Mv[] = [
  [s2v.lines[1].start - 0.1, 0.02, 1.6, 7195], // cut · 6858–7533: Bramble + Pebble at the mud
  [s2v.lines[2].start, 0.02, 1.6, 7660], // cut · 7323–7998: Pebble + red, yellow, blue (Bramble out)
  [COLOURS[3] - 0.2, 0.02, 1.6, 7960], // cut · 7623–8298: green + purple
  [S2_HOORAY - 0.7, 0.02, 1.6, 8180], // cut · 7843–8518: Pebble hops onto the far bank (8350)
  [S2_HAY - 0.1, 0.02, 2.0, 9210], // cut · 8940–9480: Dash asleep on the hay bale, close
];
export const Short2: React.FC<{ clean?: boolean }> = ({ clean = false }) => {
  const now = useCurrentFrame() / FPS;
  const c = cam(now, [1.6, 7600], SHORT2_KEYS, 1075); // open 7263–7938: Pebble at the squishy mud + the first stones (ground lower: the stones sit at y 960–1030)
  const talk = talker(s2v);
  const HOP = 0.45;
  let pos: [number, number] = [7400, PATH_Y + 10];
  let on = -1;
  const sf = (i: number): [number, number] => [SPOT.stones[i][0], SPOT.stones[i][1] - 18];
  const hop = (a: [number, number], b: [number, number], k: number): [number, number] => [lerp(a[0], b[0], ease(k)), lerp(a[1], b[1], ease(k)) - Math.sin(clamp01(k) * Math.PI) * 60];
  for (let i = 0; i < 5; i++) {
    if (now < COLOURS[i]) break;
    pos = now < COLOURS[i] + HOP ? hop(i ? sf(i - 1) : [7400, PATH_Y + 10], sf(i), (now - COLOURS[i]) / HOP) : sf(i);
    on = i;
  }
  const bank = S2_HOORAY - 0.6;
  if (now >= bank) {
    pos = now < bank + HOP ? hop(sf(4), [8350, PATH_Y + 10], (now - bank) / HOP) : [8350, PATH_Y + 10];
    on = -1;
  }
  const cheer = now > S2_HOORAY && now < S2_HOORAY + 1.4 ? Math.abs(Math.sin(now * 8)) * 24 : 0;
  return (
    <Frame>
      <View c={c}>
        <Place t={now} only="bridge" stoneGlow={on} />
        {at(9150, 630 + Math.sin(now * 1.6) * 2, <Dash s={0.95} t={now} sleep droop={1} />, " rotate(84)")}
        <Zs x={9500} y={500} now={now} s={0.9} />
        {at(6990, PATH_Y + 20, <Bramble s={0.8} berry={false} talk={talk(now, "BRAMBLE")} look={[0.8, 0.2]} />)}
        {at(pos[0], pos[1] - cheer, <Pebble s={0.95} t={now} talk={talk(now, "PEBBLE")} look={[0.6, 0.7]} />)}
      </View>
      <Stamp off={clean} now={now} a={0} b={2.2} text="SAY THE COLOURS!" y={330} size={96} fill="#ffffff" drop="#a85cf0" />
      {COLOURS.map((t, i) => (
        <Stamp key={i} off={clean} now={now} a={t - 0.1} b={Math.min(t + 1.8, S2_HOORAY - 0.05)} text={["RED!", "YELLOW!", "BLUE!", "GREEN!", "PURPLE!"][i]} y={330} size={150} fill={STONE_COLS[i]} drop="#ffffff" />
      ))}
      <Stamp off={clean} now={now} a={S2_HOORAY} b={S2_HOORAY + 1.8} text="HOORAY!" y={330} size={150} />
      <Stamp off={clean} now={now} a={S2_HAY + 0.6} b={s2v.duration + 0.3} text="STILL SNORING!" y={330} size={110} fill="#ffffff" drop="#5a8cff" />
    </Frame>
  );
};

// ================================================================ SHORT 3 · Share the cup (the finish line)
// Dash 14300 (sad, ears down → happy), Pebble 14640, the cup between them at 14470 (lifted together at the end).
const s3v = SHORT_VO[2];
const S3T = { idea: s3v.lines[2].start, hold: s3v.lines[3].start, really: s3v.lines[4].start, moral: s3v.lines[5].start };
export const Short3: React.FC<{ clean?: boolean }> = ({ clean = false }) => {
  const now = useCurrentFrame() / FPS;
  const c = cam(now, [2.1, 14280], [[S3T.idea - 0.1, 0.02, 1.6, 14415]]); // open 14073–14587: sad Dash close (Pebble out) · cut 14142–14778: Dash + Pebble + the cup
  const talk = talker(s3v);
  const happy = ramp(now, S3T.really, S3T.really + 0.8);
  const cupOn = now >= S3T.idea + 0.5;
  const lift = ramp(now, S3T.really + 2.5, S3T.really + 3.5);
  return (
    <Frame>
      <View c={c}>
        <Place t={now} only="finish" ribbonBroken={1} cup={!cupOn} />
        {at(14300, PATH_Y + 30, <Dash s={1.25} t={now} talk={talk(now, "DASH")} berry={1} droop={1 - happy} look={now < S3T.hold ? [0.3, 0.8] : [0.9, 0]} armL={lift > 0 ? 40 : 10} armR={lift > 0 ? 100 : 10 + happy * 40} />)}
        {at(14640, PATH_Y + 10 - (now > S3T.moral ? Math.abs(Math.sin(now * 7)) * 16 : 0), <Pebble s={0.95} t={now} talk={talk(now, "PEBBLE")} look={[-0.9, 0.1]} />)}
        {cupOn && <g opacity={ramp(now, S3T.idea + 0.5, S3T.idea + 0.9)}><Cup x={14470} y={PATH_Y - 110 - lift * 120} s={0.6} berries /></g>}
      </View>
      <Stamp off={clean} now={now} a={0} b={2.2} text="WHO GETS THE CUP?" y={330} size={92} />
      <Stamp off={clean} now={now} a={S3T.idea} b={S3T.idea + 1.8} text="A KIND IDEA!" y={330} size={120} fill="#ffffff" drop="#2fa84f" />
      <Stamp off={clean} now={now} a={S3T.moral} b={s3v.duration + 0.3} text="SHARE THE CUP!" y={330} size={110} />
    </Frame>
  );
};

// ---------------------------------------------------------------- the compositions (watermarked) + sound
const S1A: React.FC = () => (
  <>
    <Short1 />
    <Audio n={1} cues={[[0.1, "snore-synth", 0.22], [S1T.shh, "sparkle-twinkle", 0.16], [S1T.chant, "clap-synth", 0.45], [S1T.chant + 1.4, "clap-synth1", 0.45], [S1T.chant + 2.8, "clap-synth2", 0.45], [S1T.chant + 4.2, "clap-synth", 0.45], [S1T.popped, "boing-synth2", 0.25], [S1T.run, "whoosh-synth2", 0.35], [S1T.run + 0.2, "tap-run", 0.3]]} />
  </>
);
const S2A: React.FC = () => (
  <>
    <Short2 />
    <Audio n={2} cues={[[0.1, "ollie-snore", 0.2], ...COLOURS.map((t, i): [number, string, number] => [t, ["pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4"][i], 0.3]), [S2_HOORAY, "cheer", 0.2], [S2_HOORAY + 0.1, "sparkle-twinkle1", 0.17], [S2_HAY + 0.3, "snore-synth", 0.22]]} />
  </>
);
const S3A: React.FC = () => (
  <>
    <Short3 />
    <Audio n={3} cues={[[S3T.idea + 0.5, "sparkle-twinkle2", 0.17], [S3T.really, "boing-synth1", 0.22], [S3T.really + 2.5, "claps", 0.3], [S3T.moral, "cheer1", 0.2]]} />
  </>
);
/** cover frames: Pebble tiptoeing past sleeping Dash · Pebble on the blue stone · the cup held up together */
export const COVER_FRAMES = [Math.round((S1T.chant + 3) * FPS), Math.round((COLOURS[2] + 0.8) * FPS), Math.round((S3T.moral + 0.5) * FPS)];
export const HareShort1 = withWatermark(S1A);
export const HareShort2 = withWatermark(S2A);
export const HareShort3 = withWatermark(S3A);
