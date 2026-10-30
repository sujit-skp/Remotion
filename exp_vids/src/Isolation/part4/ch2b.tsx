// Story 09 · Ch 2 (cont.): "One student saw a procession of squirrels…" → "…a frozen island, far in the south."
// (487.75 → ≈ 752.6 s; Part 4 = 487.75–650.57, Part 5 = 650.57–814.19). Script: script-beats.md Ch 2.
//  I   HIS VIEW: zoom into the goggle inset → a frosted world where the reported visions march past on their words
//      (squirrels with sacks · eyeglasses down a street · prehistoric animals · a tiny rocket's pellets · little yellow
//      men in black caps · only dogs · a music box · a choir) → back out: Ethan squeezes his eyes, the parade goes on
//  J   SENSE DESK (HeadDive into Ethan): the Brain's GUESS panel; real shapes stream down the SIGHT cable; they stop, the
//      GAIN knob turns to max; sparks join into a squirrel
//  K   CHARLES BONNET SYNDROME card · his grandfather's birds and buildings · the prisoner's cinema
//  L   SKIT 2 (cot): Ethan in goggles + cuffs, the Brain in a director's beret with popcorn, a squirrel on the ceiling
//  M   1954 · NIMH: Lilly's real photo (copyrighted free use), the first isolation tank, body-temperature water, the
//      outline fades, DOES THE BRAIN SWITCH OFF? → NO; a modern flotation tank photo (CC BY-SA 4.0); 1 HOUR = A BREAK
//  N   ≈ 1951 · HARVARD: John Cage in the soundproof chamber, a high and a low sound (nervous system · blood);
//      1959 · WRIGHT-PATTERSON: Ethan in a flight suit, 32 candidates, ≈ 4 hours, John Glenn's paper planes; 4 HOURS ✓ … 1 YEAR
//  O   McGILL: goggles off, a friend waves, the parade vanishes; two doors (CLOCK · REALITY); the squirrel becomes a grey
//      person; map: SOUTH GEORGIA · 1916
// Facts: review.md (Heron's reported visions; Bonnet 1760; Lilly 1954 NIMH; Cage lcdf.org; Mercury ≈ 4 h, QMUL).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import vo from "../lib/voiceover.json";
import { CH2A_END } from "../part3/ch2";
import { Chip, Speech, Svg, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, NameTag, PAL, Person, Toon } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, HEAD, HEAD_W, HeadRoom, LAB50, LAB50_W, Lab50, MCGILL, MCGILL_W, McGill, O, SkitSet } from "../lib/places";
import { HeadDive, PortalZoom } from "../lib/transitions";
import { EraBadge, HandCaption, PersonIntro, SvgImg, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";
import { LAND_PX_PER_DEG, WORLD_LAND } from "../lib/worldLand";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH2A_END;
const T = {
  squirrels: at("procession of squirrels", A0),
  squirrelsEnd: endOf("sacks over their shoulders", A0),
  glasses: at("Another saw eyeglasses", A0),
  dinos: at("prehistoric animals", A0),
  rocket: at("hit in the arm by pellets", A0),
  yellow: at("rows of little yellow men", A0),
  dogs: at("nothing but dogs", A0),
  heard: at("And some heard things too", A0),
  musicBox: at("A music box", A0),
  choir: at("A choir", A0),
  choose: at("They didn't choose", A0),
  arrived: at("They just arrived", A0),
  whyBrain: at("Why would a healthy brain", A0),
  picture: at("Here's one way to picture it", A0),
  camera: at("not a camera screen", A0),
  guessing: at("always guessing", A0),
  flood: at("a flood of real shapes", A0),
  takeShapes: at("Take the shapes away", A0),
  volume: at("turn up its own volume", A0),
  random: at("its own random activity", A0),
  fills: at("And it fills the gap", A0),
  similar: at("Something similar happens", A0),
  bonnet: at("Charles Bonnet syndrome", A0),
  notIll: at("They're not mentally ill", A0),
  filling: at("filling in the missing view", A0),
  named: at("It's named after Charles Bonnet", A0),
  grandfather: at("His own grandfather", A0),
  prisoners: at("And prisoners kept in dark cells", A0),
  cinema: at("the prisoner's cinema", A0),
  cinemaEnd: endOf("the prisoner's cinema", A0),
  lilly: at("John Lilly", A0),
  fewYears: at("A few years later", A0),
  nimh: at("National Institute of Mental Health", A0),
  floated: at("You floated in water", A0),
  matches: at("When the water matches", A0),
  noLight: at("with no light and almost no sound", A0),
  wanted: at("Lilly wanted to know", A0),
  didnt: at("It didn't", A0),
  mindKept: at("The mind kept going", A0),
  tanks: at("Floating tanks are still around", A0),
  hour: at("An hour is a break", A0),
  daysElse: at("Days are something else", A0),
  silence: at("Silence plays tricks too", A0),
  cage: at("John Cage", A0),
  around51: at("Around 1951", A0),
  expected: at("He expected to hear nothing", A0),
  twoSounds: at("he heard two sounds", A0),
  engineer: at("The engineer told him", A0),
  blood: at("his blood", A0),
  noSilence: at("no such thing as true silence", A0),
  noSilenceEnd: endOf("inside a body", A0),
  y1959: at("In 1959, America", A0),
  wright: at("At Wright-Patterson", A0),
  thirtyTwo: at("thirty-two Mercury candidates", A0),
  fourHours: at("Usually about four hours", A0),
  glenn: at("John Glenn", A0),
  planes: at("paper airplanes", A0),
  fine: at("Four hours was fine", A0),
  length: at("It's the length that changes", A0),
  comfort: at("there was one comfort", A0),
  walked: at("When they walked back out", A0),
  faded: at("the strange effects faded", A0),
  glitch: at("a temporary glitch", A0),
  plug: at("Plug the world back in", A0),
  twoDoors: at("So that's two doors", A0),
  lose: at("you lose your clock", A0),
  ownWorld: at("making up its own world", A0),
  shortInput: at("doesn't only invent squirrels", A0),
  person: at("Sometimes, it invents a person", A0),
  island: at("a frozen island", A0),
  may1916: at("In May 1916", A0),
};
export const CH2B_END = T.may1916 - 0.3;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as unknown as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 2)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const B = {
  sense: T.whyBrain - 0.3,
  bonnet: T.similar - 0.3,
  skit: SKIT.start - 0.25,
  lilly: SKIT.end + 0.25,
  mcgill: T.comfort - 0.4,
  doors: T.twoDoors - 0.3,
};
const INTO_VIEW = { at: A0 + 0.05, dur: 1.0 };
const OUT_VIEW = { at: T.choose - 0.2, dur: 1.0 };
const DIVE_SENSE = { at: T.whyBrain + 0.6, dur: 1.1 };
const INSET = { x: 1170, y: 300, r: 190 };

// ================================================================ shared: the McGill cubicle (camera on the cot)
const COT_HEAD = { x: MCGILL.cot + 300, y: FEET - 205 };
const ETHAN_HEAD = { x: MCGILL.cot - 120 - 2640 + 960, y: FEET - 215 };
const CubicleView: React.FC<{ readonly now: number; readonly lying?: boolean; readonly expression?: "worried" | "shock" | "neutral" | "happy" | "grin"; readonly children?: React.ReactNode; readonly hostMood?: "happy" | "worried" | "surprised" | "thinking" }> = ({
  now,
  lying = true,
  expression = "worried",
  children,
  hostMood = "surprised",
}) => (
  <SafeShot now={now} keys={[[0, 1, 2640, 540]]} worldW={MCGILL_W}>
    <McGill hum={1}>
      {lying && (
        <g transform={`rotate(-90 ${COT_HEAD.x} ${COT_HEAD.y})`}>
          <Ethan x={COT_HEAD.x} y={COT_HEAD.y} scale={1.3} outfit="sweater" goggles cuffs expression={expression} leftArm={8} rightArm={8} />
        </g>
      )}
      <HostLive now={now} x={2380} y={FEET} scale={0.64} mood={hostMood} />
      {children}
    </McGill>
  </SafeShot>
);

// ================================================================ I · his view: the parade
const FROST = "#eef3fa";
export const Squirrel: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly phase: number }> = ({ x, y, s = 1, phase }) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(phase)) * 10}) scale(${s})`} {...O}>
    <path d="M -30 10 Q -66 -6 -52 -40 Q -36 -54 -30 -30 Q -40 -14 -22 -2" fill="#b5793f" />
    <ellipse cx={0} cy={6} rx={28} ry={20} fill="#c98a4b" />
    <circle cx={26} cy={-12} r={14} fill="#c98a4b" />
    <path d="M 22 -24 L 26 -36 L 32 -24" fill="#c98a4b" />
    <circle cx={30} cy={-14} r={2.5} fill={INK} stroke="none" />
    <path d="M -20 -12 Q -10 -36 10 -16 Z" fill="#e9d9a6" />
    <path d={`M -10 24 L ${-14 + Math.sin(phase) * 6} 38 M 12 24 L ${16 - Math.sin(phase) * 6} 38`} fill="none" />
  </g>
);
const Specs: React.FC<{ readonly x: number; readonly y: number; readonly phase: number }> = ({ x, y, phase }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <circle cx={-26} cy={0} r={20} fill="#dff4ff" strokeWidth={4} />
    <circle cx={26} cy={0} r={20} fill="#dff4ff" strokeWidth={4} />
    <path d="M -6 0 Q 0 -8 6 0" fill="none" strokeWidth={4} />
    <path d={`M -14 18 L ${-18 + Math.sin(phase) * 10} 54 M 14 18 L ${18 - Math.sin(phase) * 10} 54`} fill="none" strokeWidth={4} />
  </g>
);
const Dino: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c: string; readonly phase: number }> = ({ x, y, s, c, phase }) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(phase)) * -6}) scale(${s})`} {...O}>
    <path d="M -120 0 Q -60 -60 20 -40 Q 60 -140 90 -150 Q 110 -150 108 -130 Q 80 -120 70 -40 Q 120 -20 160 20 Q 100 10 60 20 L 60 60 L 40 60 L 36 24 L -40 24 L -44 60 L -64 60 L -60 18 Q -100 20 -120 0 Z" fill={c} />
    <circle cx={98} cy={-138} r={4} fill={INK} stroke="none" />
  </g>
);
const YellowMan: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <rect x={-14} y={-20} width={28} height={50} rx={10} fill="#ffd166" />
    <circle cx={0} cy={-34} r={14} fill="#ffd166" />
    <path d="M -15 -38 Q 0 -60 15 -38 Z" fill={INK} />
  </g>
);
const Dog: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c: string; readonly f: 1 | -1 }> = ({ x, y, s, c, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`} {...O}>
    <path d="M -40 0 Q -40 -26 -10 -26 L 26 -26 Q 34 -44 50 -40 L 58 -26 Q 62 -14 46 -12 L 40 0 L 40 20 L 30 20 L 28 4 L -26 4 L -28 20 L -38 20 Z" fill={c} />
    <path d="M -40 -12 Q -56 -24 -52 -36" fill="none" strokeWidth={4} />
    <circle cx={46} cy={-30} r={3} fill={INK} stroke="none" />
  </g>
);
const GoggleWorld: React.FC<{ readonly now: number }> = ({ now }) => {
  const frame = useCurrentFrame();
  const t = now;
  const vis = (a: number, b: number) => win(now, a, b, 0.35, 0.35);
  const sq = vis(T.squirrels, T.glasses);
  const gl = vis(T.glasses, T.dinos);
  const di = vis(T.dinos, T.rocket);
  const ro = vis(T.rocket, T.yellow);
  const ye = vis(T.yellow, T.dogs);
  const dg = vis(T.dogs, T.heard + 0.3);
  const mu = vis(T.musicBox - 0.2, T.choose + 2.5);
  const ch = vis(T.choir - 0.1, T.choose + 2.5);
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={FROST} stroke="none" />
      {/* soft frosted blotches */}
      {Array.from({ length: 9 }, (_, k) => (
        <circle key={k} cx={(k * 241) % 1920} cy={(k * 137) % 1080} r={160 + (k % 3) * 60} fill="#ffffff" opacity={0.5} stroke="none" />
      ))}
      {sq > 0 && (
        <g opacity={sq}>
          <path d="M -20 760 L 1940 760" stroke="#c9d6e3" strokeWidth={6} />
          {Array.from({ length: 7 }, (_, k) => (
            <Squirrel key={k} x={((t - T.squirrels) * 220 + k * 280) % 2200 - 140} y={720} s={1.4} phase={t * 10 + k} />
          ))}
        </g>
      )}
      {gl > 0 && (
        <g opacity={gl}>
          <path d="M 860 1100 L 1060 1100 L 990 360 L 930 360 Z" fill="#c9ced6" {...O} />
          <path d="M 960 1080 L 960 380" stroke={PAL.paper} strokeWidth={6} strokeDasharray="30 30" />
          {Array.from({ length: 6 }, (_, k) => {
            const u = (((t - T.glasses) * 0.25 + k / 6) % 1 + 1) % 1;
            return (
              <g key={k} transform={`translate(${960 + Math.sin(k) * 20 * (1 - u)} ${1000 - u * 620}) scale(${1.4 - u * 1.0})`}>
                <Specs x={0} y={0} phase={t * 9 + k} />
              </g>
            );
          })}
        </g>
      )}
      {di > 0 && (
        <g opacity={di}>
          {[160, 520, 1500, 1800].map((lx, k) => (
            <path key={lx} d={`M ${lx} 1100 Q ${lx - 80} 700 ${lx + 40 * (k % 2 ? 1 : -1)} 420 Q ${lx + 120} 640 ${lx + 60} 1100 Z`} fill={k % 2 ? "#7fbf7f" : "#5fa86a"} {...O} />
          ))}
          <Dino x={((t - T.dinos) * 120) % 2300 - 200} y={760} s={1.6} c="#8fbf6a" phase={t * 6} />
          <Dino x={((t - T.dinos) * 120 + 900) % 2300 - 200} y={800} s={1.1} c="#c9a46a" phase={t * 6 + 2} />
        </g>
      )}
      {ro > 0 && (
        <g opacity={ro}>
          {/* his cuffed arm at the bottom; a toy rocket fires little pellets at it */}
          <path d="M 900 1120 L 1260 820" stroke={INK} strokeWidth={84} strokeLinecap="round" />
          <path d="M 900 1120 L 1260 820" stroke="#c9a46a" strokeWidth={76} strokeLinecap="round" />
          <g transform={`translate(${400 + ((t - T.rocket) * 260) % 900} ${360 + Math.sin(t * 3) * 40}) rotate(20)`} {...O}>
            <path d="M -60 -18 L 40 -18 Q 80 0 40 18 L -60 18 Z" fill={PAL.coral} />
            <path d="M -60 -18 L -84 -40 L -70 0 L -84 40 L -60 18 Z" fill={PAL.mustard} />
            <circle cx={10} cy={0} r={8} fill={PAL.skyLight} />
          </g>
          {Array.from({ length: 6 }, (_, k) => {
            const u = (((t - T.rocket) * 1.4 + k / 6) % 1 + 1) % 1;
            return <circle key={k} cx={lerp(560, 1090, u)} cy={lerp(420, 960, u)} r={9} fill={INK} opacity={1 - u * 0.4} stroke="none" />;
          })}
          {frame % 8 < 4 && <Txt x={1180} y={900} t="tik" size={40} color={PAL.coral} />}
        </g>
      )}
      {ye > 0 && (
        <g opacity={ye}>
          {Array.from({ length: 21 }, (_, k) => (
            <YellowMan key={k} x={560 + (k % 7) * 130} y={460 + Math.floor(k / 7) * 170} />
          ))}
        </g>
      )}
      {dg > 0 && (
        <g opacity={dg}>
          {Array.from({ length: 12 }, (_, k) => (
            <Dog key={k} x={260 + (k % 4) * 460 + ((t - T.dogs) * 60) % 100} y={360 + Math.floor(k / 4) * 230} s={1.5} c={[PAL.mustard, "#c98a4b", "#8d949c"][k % 3]} f={k % 2 ? 1 : -1} />
          ))}
        </g>
      )}
      {mu > 0 && (
        <g opacity={mu} {...O}>
          <rect x={560} y={560} width={300} height={170} rx={14} fill="#c98a4b" />
          <path d="M 560 560 L 600 470 L 900 470 L 860 560 Z" fill="#d9a066" />
          {[0, 1, 2].map((k) => {
            const u = (((t - T.musicBox) * 0.5 + k / 3) % 1 + 1) % 1;
            return <Txt key={k} x={720 + k * 40 + u * 60} y={440 - u * 200} t="♪" size={56} color={PAL.navy} />;
          })}
        </g>
      )}
      {ch > 0 && (
        <g opacity={ch} {...O}>
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k} transform={`translate(${1120 + k * 120} ${620 + (k % 2) * 30})`}>
              <ellipse cx={0} cy={0} rx={40} ry={30 + Math.abs(Math.sin(t * 4 + k)) * 14} fill="#7a3030" />
              <path d="M -30 -8 Q 0 -20 30 -8" fill="none" stroke={PAL.paper} strokeWidth={6} />
            </g>
          ))}
        </g>
      )}
      <HandCaption now={now} text="squirrels with sacks (Heron)" start={T.squirrels + 0.3} end={T.squirrelsEnd} hide={T.glasses} x={960} y={200} size={58} light={false} />
      <HandCaption now={now} text="little yellow men in black caps" start={T.yellow + 0.2} end={T.yellow + 2.4} hide={T.dogs} x={960} y={200} size={58} light={false} />
    </g>
  );
};
const ViewScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const inside = <GoggleWorld now={now} />;
  const outside = (
    <g>
      <CubicleView now={now} expression={now > T.choose ? "worried" : "shock"} />
      {/* the round inset, still showing the parade (a small copy of the inside) */}
      <g>
        <defs>
          <clipPath id="parade-inset">
            <circle cx={INSET.x} cy={INSET.y} r={INSET.r} />
          </clipPath>
        </defs>
        <circle cx={INSET.x} cy={INSET.y} r={INSET.r + 12} fill={PAL.navy} {...O} strokeWidth={3} />
        <g clipPath="url(#parade-inset)">
          <g transform={`translate(${INSET.x - 960 * 0.2} ${INSET.y - 540 * 0.2}) scale(0.2)`}>{inside}</g>
        </g>
        <Txt x={INSET.x} y={INSET.y + INSET.r + 50} t="HIS VIEW" size={26} color={PAL.navy} />
      </g>
    </g>
  );
  return (
    <AbsoluteFill>
      <Svg>
        {now < OUT_VIEW.at ? (
          <PortalZoom now={now} start={INTO_VIEW.at} dur={INTO_VIEW.dur} portal={{ kind: "circle", ...INSET }} outer={outside} inner={inside} innerBg={FROST} />
        ) : (
          <PortalZoom now={now} start={OUT_VIEW.at} dur={OUT_VIEW.dur} reverse portal={{ kind: "circle", ...INSET }} outer={outside} inner={inside} innerBg={FROST} />
        )}
        <EraBadge text="EARLY 1950s · McGILL, MONTREAL" pop={1} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ J · the sense desk
const SENSE_KEYS: readonly CamKey[] = [[0, 1, 2640, 540]];
const sx = (x: number) => x - 2640 + 960;
const SIGHT_X = HEAD.amp - 160;
const SenseView: React.FC<{ readonly now: number }> = ({ now }) => {
  const frame = useCurrentFrame();
  const flood = smooth(ramp(now, T.flood, T.flood + 0.5)) * (1 - smooth(ramp(now, T.takeShapes, T.takeShapes + 0.5)));
  const gain = lerp(0.25, 1, smooth(ramp(now, T.volume, T.volume + 2.2)));
  const turning = now > T.volume - 0.3 && now < T.volume + 2.4;
  return (
    <SafeShot now={now} keys={SENSE_KEYS} worldW={HEAD_W}>
      <HeadRoom gain={gain}>
        {/* the SIGHT cable: real shapes stream down it, then it goes plain white */}
        {now > T.takeShapes && <path d={`M ${SIGHT_X} -80 L ${SIGHT_X} 146 M ${SIGHT_X} 198 L ${SIGHT_X} 470`} stroke="#ffffff" strokeWidth={11} opacity={smooth(ramp(now, T.takeShapes, T.takeShapes + 0.5))} />}
        {flood > 0 &&
          Array.from({ length: 6 }, (_, k) => {
            const u = ((frame / 40 + k / 6) % 1 + 1) % 1;
            const y = -60 + u * 520;
            return (
              <g key={k} transform={`translate(${SIGHT_X} ${y})`} opacity={flood} {...O}>
                {k % 3 === 0 ? <circle cx={0} cy={0} r={18} fill={PAL.coral} /> : k % 3 === 1 ? <path d="M -18 14 L 0 -18 L 18 14 Z" fill={PAL.sky} /> : <rect x={-16} y={-16} width={32} height={32} fill={PAL.mustard} />}
              </g>
            );
          })}
        <Brain x={2600} y={FEET} scale={1.0} mood={now > T.random ? "shock" : now > T.takeShapes ? "worried" : "happy"} leftArm={25} rightArm={turning ? 100 + 10 * Math.sin(frame / 3) : 30} />
        <HostLive now={now} x={1900} y={FEET} scale={0.62} mood={now > T.fills ? "surprised" : "thinking"} />
      </HeadRoom>
    </SafeShot>
  );
};
/** The Brain's GUESS panel (screen space): guesses, matched shapes, then sparks that join into a squirrel. */
const GuessPanel: React.FC<{ readonly now: number }> = ({ now }) => {
  const frame = useCurrentFrame();
  const p = popAt(now, T.camera);
  if (p <= 0.01) return null;
  const guesses = smooth(ramp(now, T.guessing, T.guessing + 0.5));
  const matched = smooth(ramp(now, T.flood, T.flood + 0.6)) * (1 - smooth(ramp(now, T.takeShapes, T.takeShapes + 0.5)));
  const sparks = smooth(ramp(now, T.random, T.random + 0.5));
  const join = smooth(ramp(now, T.fills - 0.5, T.fills + 0.6));
  const SQ: readonly (readonly [number, number])[] = [[-80, 40], [-110, 0], [-96, -40], [-60, -50], [-30, -20], [0, -10], [40, -10], [60, -40], [80, -20], [70, 10], [40, 30], [0, 34], [-40, 36]];
  return (
    <g transform={`translate(420 290) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-300} y={-200} width={600} height={400} rx={20} fill="#2d2f45" {...O} strokeWidth={4} />
      <Txt x={0} y={-150} t="THE BRAIN'S GUESS" size={30} color="#9ff3e8" />
      <g opacity={guesses * (1 - sparks)} {...O}>
        <circle cx={-120} cy={30} r={46} fill="none" stroke={matched > 0.5 ? PAL.coral : "#7fe0e0"} strokeWidth={5} strokeDasharray={matched > 0.5 ? undefined : "10 8"} />
        <path d="M -20 70 L 30 -20 L 80 70 Z" fill="none" stroke={matched > 0.5 ? PAL.sky : "#7fe0e0"} strokeWidth={5} strokeDasharray={matched > 0.5 ? undefined : "10 8"} />
        <rect x={130} y={-10} width={80} height={80} fill="none" stroke={matched > 0.5 ? PAL.mustard : "#7fe0e0"} strokeWidth={5} strokeDasharray={matched > 0.5 ? undefined : "10 8"} />
      </g>
      {sparks > 0 &&
        SQ.map(([dx, dy], k) => {
          const rx = Math.sin(k * 7.3 + frame / 9) * 220;
          const ry = Math.cos(k * 3.1 + frame / 11) * 140;
          return <circle key={k} cx={lerp(rx, dx * 1.6, join)} cy={lerp(ry, dy * 1.6 + 30, join)} r={8} fill="#ffe58a" opacity={sparks} stroke="none" />;
        })}
      {join > 0.6 && <path d={`M ${SQ.map(([x, y]) => `${x * 1.6} ${y * 1.6 + 30}`).join(" L ")} Z`} fill="none" stroke="#ffe58a" strokeWidth={4} opacity={smooth(ramp(join, 0.6, 1))} />}
    </g>
  );
};
const SenseScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive now={now} start={DIVE_SENSE.at} dur={DIVE_SENSE.dur} head={{ x: ETHAN_HEAD.x, y: ETHAN_HEAD.y, r: 64 }} outside={<CubicleView now={now} expression="worried" />} inside={<SenseView now={now} />} />
        <GuessPanel now={now} />
        <Chip x={560} y={545} t="NOT A CAMERA" p={popAt(now, T.camera + 0.2) * (1 - smooth(ramp(now, T.flood - 0.3, T.flood)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <Chip x={sx(SIGHT_X) - 230} y={400} t="REAL SHAPES" p={popAt(now, T.flood + 0.3) * (1 - smooth(ramp(now, T.takeShapes, T.takeShapes + 0.4)))} size={30} />
        <Chip x={sx(HEAD.amp) + 10} y={820} t="VOLUME: MAX" p={popAt(now, T.volume + 1.6) * (1 - smooth(ramp(now, B.bonnet - 0.4, B.bonnet)))} size={34} color={PAL.paper} fill={PAL.orange} />
        <Chip x={560} y={545} t="THE BRAIN FILLS THE GAP" p={popAt(now, T.fills + 0.3)} size={30} color={PAL.paper} fill={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ K · Charles Bonnet + the prisoner's cinema
const BonnetScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const grand = smooth(ramp(now, T.grandfather - 0.3, T.grandfather + 0.3)) * (1 - smooth(ramp(now, T.prisoners - 0.3, T.prisoners + 0.1)));
  const cell = smooth(ramp(now, T.prisoners, T.prisoners + 0.5));
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.bonnet, B.bonnet + 0.35))}>
          <rect x={-20} y={FEET} width={1960} height={200} fill="#e2d8c3" {...O} />
          <g transform={`translate(760 330) scale(${Math.min(1.06, popAt(now, T.similar + 0.4))})`} opacity={1 - grand * 0.0 - cell}>
            <rect x={-420} y={-170} width={840} height={300} rx={24} fill={PAL.paper} {...O} strokeWidth={4} />
            <rect x={-420} y={-170} width={840} height={70} rx={24} fill={PAL.teal} {...O} strokeWidth={4} />
            <Txt x={0} y={-122} t="CHARLES BONNET SYNDROME" size={38} color={PAL.paper} />
            <g {...O}>
              <path d="M -300 10 Q -240 -40 -180 10 Q -240 60 -300 10 Z" fill={PAL.paper} strokeWidth={4} />
              <circle cx={-240} cy={10} r={16} fill="#c9ced6" />
              <path d="M -320 50 L -160 -30" stroke={PAL.coral} strokeWidth={8} />
            </g>
            <Txt x={110} y={0} t="losing sight →" size={34} color={PAL.navy} />
            <Txt x={110} y={60} t="seeing things that aren't there" size={30} color={PAL.navy} />
          </g>
          <Chip x={760} y={540} t="NOT MENTALLY ILL" p={popAt(now, T.notIll) * (1 - cell)} size={36} tick />
          {/* his grandfather in an armchair, faint birds and a building drifting round him */}
          {grand > 0 && (
            <g opacity={grand}>
              <g {...O}>
                <rect x={1040} y={FEET - 300} width={300} height={300} rx={40} fill="#b5523b" />
                <rect x={1010} y={FEET - 180} width={70} height={180} rx={24} fill="#a8452f" />
                <rect x={1300} y={FEET - 180} width={70} height={180} rx={24} fill="#a8452f" />
              </g>
              <Toon x={1190} y={FEET - 40} scale={1.15} body="shirt" color="#8a94a6" trousers="#5c6672" hair="bald" hairColor="#e6e6e6" glasses sitting expression="neutral" leftArm={20} rightArm={20} />
              {[0, 1, 2].map((k) => (
                <path key={k} d={`M ${1300 + k * 110 + Math.sin(frame / 20 + k) * 30} ${420 + k * 40} q 20 -20 40 0 q 20 -20 40 0`} fill="none" stroke={PAL.navy} strokeWidth={5} opacity={0.5} />
              ))}
              <g opacity={0.45} {...O}>
                <rect x={1460} y={240} width={160} height={180} fill="#c9ced6" />
                <path d="M 1440 240 L 1540 170 L 1640 240 Z" fill="#c9ced6" />
                <rect x={1520} y={340} width={40} height={80} fill={PAL.paper} />
              </g>
              <Chip x={1290} y={100} t="CHARLES BONNET'S GRANDFATHER · 1700s" p={popAt(now, T.grandfather + 0.3)} size={26} />
            </g>
          )}
          {/* the prisoner's cinema */}
          {cell > 0 && (
            <g opacity={cell}>
              <rect x={460} y={160} width={1000} height={640} rx={14} fill="#1d1f2b" {...O} strokeWidth={4} />
              <rect x={560} y={240} width={800} height={420} rx={10} fill="#2a2d40" {...O} />
              {Array.from({ length: 14 }, (_, k) => (
                <circle key={k} cx={620 + ((k * 137 + frame * 2) % 680)} cy={280 + ((k * 89) % 340)} r={14 + (k % 4) * 6} fill={[PAL.coral, PAL.sky, PAL.mustard, PAL.lavender][k % 4]} opacity={0.4 + 0.4 * Math.sin(frame / 7 + k)} stroke="none" />
              ))}
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <path key={k} d={`M ${520 + k * 170} 160 L ${520 + k * 170} 800`} stroke="#5c6672" strokeWidth={12} opacity={0.9} />
              ))}
              <HandCaption now={now} text="the prisoner's cinema" start={T.cinema} end={T.cinemaEnd} x={960} y={900} size={60} light={false} />
            </g>
          )}
          <HostLive now={now} x={1720} y={FEET} scale={0.66} mood={cell > 0 ? "worried" : "thinking"} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ L · Skit 2
const wrap = (t: string, max = 40): string[] => {
  const out: string[] = [];
  let cur = "";
  for (const w of t.split(" ")) {
    if ((cur + " " + w).trim().length > max && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
};
const SKIT_COT = { x: 760, head: { x: 760 + 260, y: FEET - 195 } };
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const l1 = SKIT_LINES[1]?.start ?? SKIT.end;
  const l3 = SKIT_LINES[3]?.start ?? SKIT.end;
  const ethanHead = { x: SKIT_COT.head.x - 420, y: FEET - 205 };
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.skit, B.skit + 0.35))}>
          <SkitSet back="cot">
            {/* a squirrel with a backpack, upside down on the ceiling */}
            <g transform={`translate(${520 + ((now - B.skit) * 40) % 300} 120) scale(1.4 -1.4)`}>
              <Squirrel x={0} y={0} phase={frame / 3} />
            </g>
            <g {...O}>
              <rect x={SKIT_COT.x - 360} y={FEET - 150} width={720} height={110} rx={10} fill={PAL.paper} />
              <rect x={SKIT_COT.x - 360} y={FEET - 168} width={720} height={60} rx={18} fill="#e9edf2" />
              <rect x={SKIT_COT.x - 360} y={FEET - 40} width={24} height={40} fill="#9aa3ad" />
              <rect x={SKIT_COT.x + 336} y={FEET - 40} width={24} height={40} fill="#9aa3ad" />
            </g>
            <g transform={`rotate(-90 ${SKIT_COT.head.x} ${SKIT_COT.head.y})`}>
              <Ethan x={SKIT_COT.head.x} y={SKIT_COT.head.y} scale={1.25} outfit="sweater" goggles cuffs expression={now > (SKIT_LINES[2]?.start ?? 0) ? "worried" : "neutral"} leftArm={8} rightArm={8} />
            </g>
            <Brain x={1380} y={FEET} scale={1.15} mood={now > l3 ? "happy" : "neutral"} leftArm={now > l1 ? 70 : 25} rightArm={100} />
            <BrainGear x={1380} y={FEET} scale={1.15} kit="beret" />
            {/* the popcorn bucket in the Brain's right hand */}
            <g transform={`translate(${1380 + 150} ${FEET - 300})`} {...O}>
              <path d="M -30 -20 L 30 -20 L 22 50 L -22 50 Z" fill="#ffffff" />
              {[-20, -6, 8, 22].map((k) => (
                <path key={k} d={`M ${k - 4} -20 L ${k - 2} 50`} stroke={PAL.coral} strokeWidth={6} />
              ))}
              {[-18, 0, 18, -8, 10].map((k, i) => (
                <circle key={i} cx={k} cy={-28 - (i > 2 ? 12 : 0)} r={11} fill="#fff3b0" />
              ))}
            </g>
            <HostLive now={now} x={1780} y={FEET} scale={0.58} mood={now > l3 ? "wink" : "surprised"} mute />
          </SkitSet>
        </g>
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 0.6;
          const p = popAt(now, l.start) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 700 : 1220} y={isE ? 470 : 360} lines={wrap(l.text)} tx={isE ? ethanHead.x + 40 : 1340} ty={isE ? ethanHead.y - 90 : FEET - 400} p={p} size={32} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ M · Lilly's tank · N · Cage + Mercury
const LAB_KEYS: readonly CamKey[] = [
  [B.lilly, 1, 960, 540],
  [T.silence, 1, 960, 540],
  [T.around51 - 0.2, 1, 2240, 540],
];
const lx = (x: number, now: number) => (now < T.silence ? x - 960 + 960 : x - 2240 + 960);
const LabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const ripple = smooth(ramp(now, T.floated, T.floated + 0.6));
  const outline = 1 - smooth(ramp(now, T.matches + 0.5, T.matches + 2.5));
  const dim = smooth(ramp(now, T.noLight, T.noLight + 0.8)) * (1 - smooth(ramp(now, T.tanks - 0.4, T.tanks)));
  const swirl = smooth(ramp(now, T.mindKept, T.mindKept + 0.6)) * (1 - smooth(ramp(now, T.tanks - 0.4, T.tanks)));
  const cageOn = now > T.around51 - 0.2 && now < T.y1959 + 0.4;
  const mercury = now > T.y1959 + 0.2;
  const tankHead = { x: LAB50.tank, y: LAB50.tankTop + 46 };
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.lilly, B.lilly + 0.35))}>
          <SafeShot now={now} keys={LAB_KEYS} worldW={LAB50_W}>
            <Lab50 ripple={ripple}>
              {now > T.nimh && now < T.wanted && (
                <g transform={`translate(${LAB50.tank} 260) scale(${Math.min(1.06, popAt(now, T.nimh))}) translate(${-LAB50.tank} -260)`}>
                  <NameTag x={LAB50.tank} y={260} name="John C. Lilly" sub="NIMH, 1954 · in the tank" />
                </g>
              )}
              {outline > 0.01 && now > T.matches && <ellipse cx={tankHead.x} cy={tankHead.y} rx={90} ry={66} fill="none" stroke={PAL.mustard} strokeWidth={6} strokeDasharray="14 10" opacity={outline} />}
              {cageOn && (
                <g opacity={smooth(ramp(now, T.around51, T.around51 + 0.4)) * (1 - smooth(ramp(now, T.y1959, T.y1959 + 0.4)))}>
                  <Toon x={LAB50.chair} y={FEET} scale={1.3} body="shirt" color="#e9edf2" trousers="#4a4e69" hair="messy" hairColor="#5a4030" headShape="oval" sitting expression={now > T.twoSounds ? "shock" : "neutral"} leftArm={20} rightArm={20} />
                  <NameTag x={LAB50.chair} y={300} name="John Cage" sub="composer" />
                </g>
              )}
              {mercury && (
                <g opacity={smooth(ramp(now, T.y1959 + 0.2, T.y1959 + 0.6))}>
                  <Ethan x={LAB50.chair} y={FEET} scale={1.3} outfit="flight" sitting expression={now > T.glenn ? "happy" : "neutral"} leftArm={20} rightArm={now > T.planes ? 80 : 20} />
                  <Person x={LAB50.tech - 30} y={FEET} scale={1.3} n={0} facing={-1} expression="neutral" leftArm={14} rightArm={14} />
                </g>
              )}
              {/* a paper plane glides across the dark chamber */}
              {now > T.planes - 0.4 && now < T.length && (
                <g transform={`translate(${lerp(LAB50.chair + 40, LAB50.chair + 330, clamp01((now - T.planes + 0.4) / 2.6))} ${lerp(FEET - 360, FEET - 520, clamp01((now - T.planes + 0.4) / 2.6))}) rotate(-12)`} {...O}>
                  <path d="M -40 0 L 40 -10 L -20 14 Z" fill={PAL.paper} />
                  <path d="M -40 0 L 40 -10 L -14 -2 Z" fill="#e3e8f0" />
                </g>
              )}
              <HostLive now={now} x={now < T.silence ? 1460 : 1760} y={FEET} scale={0.66} mood={dim > 0.5 ? "worried" : "happy"} opacity={1} />
            </Lab50>
          </SafeShot>
          {dim > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#0d1020" opacity={0.55 * dim} stroke="none" />}
          {swirl > 0 && (
            <g opacity={swirl}>
              {Array.from({ length: 10 }, (_, k) => {
                const a = frame / 20 + (k / 10) * Math.PI * 2;
                return <circle key={k} cx={lx(tankHead.x, now) + Math.cos(a) * 140} cy={tankHead.y - 170 + Math.sin(a) * 60} r={12} fill={[PAL.mustard, PAL.sky, PAL.coral][k % 3]} stroke="none" />;
              })}
            </g>
          )}
        </g>
        <EraBadge text={now < T.silence ? "1954 · NIMH, MARYLAND" : now < T.y1959 ? "≈ 1951 · HARVARD" : "1959 · WRIGHT-PATTERSON, OHIO"} pop={smooth(ramp(now, B.lilly + 0.3, B.lilly + 0.7))} />
        <PersonIntro now={now} at={T.lilly} dur={3.4} src="isolation/archival/lilly-portrait.jpg" name="John C. Lilly" sub="scientist" credit="Photo: J. C. Lilly obituary · Wikimedia Commons · copyrighted free use" />
        <Chip x={1180} y={180} t="THE FIRST ISOLATION TANK" p={popAt(now, T.nimh + 1.2) * (1 - smooth(ramp(now, T.floated - 0.3, T.floated)))} size={34} />
        <Chip x={1180} y={180} t="≈ BODY-TEMPERATURE WATER" p={popAt(now, T.floated + 1.0) * (1 - smooth(ramp(now, T.noLight - 0.3, T.noLight)))} size={34} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={170} t="DOES THE BRAIN SWITCH OFF?" p={popAt(now, T.wanted + 0.4) * (1 - smooth(ramp(now, T.tanks - 0.4, T.tanks)))} size={40} />
        <Chip x={960} y={265} t="NO" p={popAt(now, T.didnt) * (1 - smooth(ramp(now, T.tanks - 0.4, T.tanks)))} size={48} color={PAL.paper} fill={PAL.coral} />
        {now > T.tanks && now < T.silence + 0.3 && (
          <g transform={`translate(860 340) scale(${Math.min(1.06, popAt(now, T.tanks))})`} opacity={1 - smooth(ramp(now, T.silence - 0.3, T.silence))}>
            <rect x={-300} y={-210} width={600} height={430} rx={12} fill={PAL.paper} {...O} strokeWidth={4} />
            <SvgImg src="isolation/archival/flotation-tank.jpg" x={-280} y={-190} w={560} h={350} />
            <rect x={-280} y={-190} width={560} height={350} fill="none" {...O} />
            <Txt x={0} y={196} t="a flotation tank today" size={26} color={PAL.navy} />
          </g>
        )}
        {now > T.tanks && now < T.silence + 0.3 && <Txt x={1880} y={1050} t="Photo: Trogain · CC BY-SA 4.0 · Wikimedia Commons" size={20} color={PAL.paper} anchor="end" />}
        <Chip x={1500} y={180} t="1 HOUR = A BREAK" p={popAt(now, T.hour) * (1 - smooth(ramp(now, T.silence - 0.3, T.silence)))} size={34} tick />
        <Chip x={1500} y={270} t="DAYS = SOMETHING ELSE" p={popAt(now, T.daysElse) * (1 - smooth(ramp(now, T.silence - 0.3, T.silence)))} size={34} color={PAL.paper} fill={PAL.coral} />
        {/* Cage: two sounds at his ears, the heart + nerve inset */}
        {now > T.twoSounds && now < T.y1959 && (
          <g opacity={smooth(ramp(now, T.twoSounds, T.twoSounds + 0.4)) * (1 - smooth(ramp(now, T.y1959 - 0.4, T.y1959)))}>
            <path d={`M ${lx(LAB50.chair, now) - 160} 420 l 16 -18 l 16 18 l 16 -18 l 16 18 l 16 -18 l 16 18`} fill="none" stroke={PAL.sky} strokeWidth={6} />
            <path d={`M ${lx(LAB50.chair, now) + 80} 430 q 25 -30 50 0 q 25 30 50 0`} fill="none" stroke={PAL.coral} strokeWidth={8} />
          </g>
        )}
        <Chip x={560} y={180} t="HIGH: NERVOUS SYSTEM" p={popAt(now, T.engineer + 1.2) * (1 - smooth(ramp(now, T.y1959 - 0.4, T.y1959)))} size={30} color={PAL.paper} fill={PAL.blue} />
        <Chip x={560} y={265} t="LOW: BLOOD" p={popAt(now, T.blood) * (1 - smooth(ramp(now, T.y1959 - 0.4, T.y1959)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <HandCaption now={now} text="no such thing as silence" start={T.noSilence} end={T.noSilenceEnd} hide={T.y1959} x={960} y={1000} size={56} light={false} />
        <Chip x={560} y={180} t="32 MERCURY CANDIDATES" p={popAt(now, T.thirtyTwo) * (1 - smooth(ramp(now, T.fine - 0.3, T.fine)))} size={30} />
        <Chip x={560} y={265} t="≈ 4 HOURS EACH" p={popAt(now, T.fourHours) * (1 - smooth(ramp(now, T.fine - 0.3, T.fine)))} size={30} color={PAL.paper} fill={PAL.blue} />
        <HandCaption now={now} text="John Glenn: poetry + paper planes" start={T.glenn + 0.3} end={T.planes + 0.6} hide={T.fine} x={960} y={1000} size={50} light={false} />
        {["4 HOURS", "3 DAYS", "3 MONTHS", "1 YEAR"].map((t, k) => (
          <Chip key={t} x={420 + k * 360} y={170} t={t} p={popAt(now, T.fine + 0.2 + k * 0.5) * (1 - smooth(ramp(now, B.mcgill - 0.3, B.mcgill)))} size={32} color={k ? PAL.paper : INK} fill={k === 0 ? PAL.paper : ["", "#c9a46a", "#a8452f", "#4a1f1f"][k]} tick={k === 0} />
        ))}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ O · back to McGill · two doors · the island
const SOUTH_GEORGIA = { lon: -36.5, lat: -54.3 };
export const MiniDoor: React.FC<{ readonly x: number; readonly y: number; readonly label: string; readonly c: string; readonly icon?: React.ReactNode; readonly shut: number; readonly dim?: boolean }> = ({ x, y, label, c, icon, shut, dim }) => (
  <g opacity={dim ? 0.35 : 1}>
    <rect x={x - 80} y={y - 130} width={160} height={250} rx={8} fill="#6d5a8a" {...O} strokeWidth={3} />
    <rect x={x - 68} y={y - 118} width={136} height={238} fill="#fff3c4" {...O} />
    <g transform={`translate(${x - 68} 0) scale(${0.18 + 0.82 * shut} 1) translate(${-(x - 68)} 0)`}>
      <rect x={x - 68} y={y - 118} width={136} height={238} fill={c} {...O} strokeWidth={3} />
    </g>
    {icon && shut > 0.5 && <g transform={`translate(${x} ${y})`}>{icon}</g>}
    <Txt x={x} y={y + 170} t={label} size={28} color={PAL.navy} />
  </g>
);
const BackScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const doors = smooth(ramp(now, B.doors, B.doors + 0.4));
  const morph = smooth(ramp(now, T.person, T.person + 0.8));
  const map = smooth(ramp(now, T.island - 0.1, T.island + 0.6));
  const sg = { x: (SOUTH_GEORGIA.lon + 180) * LAND_PX_PER_DEG, y: (85 - SOUTH_GEORGIA.lat) * LAND_PX_PER_DEG };
  const friend = popAt(now, T.walked + 0.6);
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        {/* McGill, goggles off */}
        <g opacity={smooth(ramp(now, B.mcgill, B.mcgill + 0.35)) * (1 - doors)}>
          <CubicleView now={now} lying={false} hostMood="happy">
            <Ethan x={MCGILL.cot - 120} y={FEET} scale={1.3} outfit="sweater" facing={1} expression={now > T.walked ? "happy" : "neutral"} leftArm={14} rightArm={now > T.walked + 0.6 ? 120 : 14} />
            {friend > 0.01 && <Person x={MCGILL.cot + 420} y={FEET} scale={1.3 * Math.min(1.04, friend)} n={3} facing={1} expression="happy" leftArm={14} rightArm={120} />}
          </CubicleView>
          <Chip x={1080} y={190} t="A TEMPORARY GLITCH?" p={popAt(now, T.glitch)} size={36} />
          <Chip x={1080} y={290} t="WORLD BACK IN → BACK TO NORMAL" p={popAt(now, T.plug + 0.3)} size={30} tick />
        </g>
        {/* two doors shut; the squirrel becomes a grey person */}
        {doors > 0 && (
          <g opacity={doors * (1 - map)}>
            <MiniDoor x={300} y={420} label="CLOCK" c={PAL.blue} shut={smooth(ramp(now, T.lose, T.lose + 0.5))} icon={<circle cx={0} cy={0} r={34} fill={PAL.paper} {...O} />} />
            <MiniDoor
              x={520}
              y={420}
              label="REALITY"
              c={PAL.mustard}
              shut={smooth(ramp(now, T.ownWorld, T.ownWorld + 0.5))}
              icon={
                <g>
                  <g opacity={1 - morph}>
                    <Squirrel x={0} y={0} phase={0} />
                  </g>
                  <g opacity={morph} {...O}>
                    <circle cx={0} cy={-40} r={22} fill="#8d949c" strokeDasharray="8 6" />
                    <path d="M -26 60 L -24 -14 Q 0 -26 24 -14 L 26 60 Z" fill="#8d949c" strokeDasharray="8 6" />
                  </g>
                </g>
              }
            />
            {["EDGES", "MAP", "DEFENCES", "RADAR", "PEACE"].map((l, k) => (
              <MiniDoor key={l} x={740 + k * 220} y={420} label={l} c={[PAL.teal, PAL.coral, PAL.plum, PAL.orange, "#3f8a5f"][k]} shut={1} dim />
            ))}
            <HandCaption now={now} text="Sometimes, it invents a person." start={T.person} end={T.person + 1.6} x={960} y={780} size={56} light={false} />
            <HostLive now={now} x={1760} y={FEET + 60} scale={0.6} mood="surprised" />
          </g>
        )}
        {/* the island */}
        {map > 0 && (
          <g opacity={map}>
            <rect x={-20} y={-20} width={1960} height={1120} fill="#bfe3f5" stroke="none" />
            <g transform={`translate(${960 - sg.x * 2} ${540 - sg.y * 2}) scale(2)`}>
              {WORLD_LAND.map((d, i) => (
                <path key={i} d={d} fill={parseFloat(d.slice(1).split(" ")[1]) > 1450 ? "#f2f8fc" : "#9fd49a"} stroke={INK} strokeWidth={1.1} strokeLinejoin="round" />
              ))}
            </g>
            {/* South Georgia is too small for the 1:110m data: a hand-drawn island (≈ 38.0–35.8 °W, 54.0–54.9 °S) */}
            <path d="M 880 520 Q 920 500 960 510 Q 1010 520 1050 560 Q 1060 580 1030 575 Q 990 560 950 552 Q 905 545 875 535 Z" fill="#9fd49a" stroke={INK} strokeWidth={2.2} />
            <g transform={`translate(960 540) scale(${Math.min(1.1, popAt(now, T.island + 0.4))})`}>
              <path d="M 0 0 L -14 -26 A 16 16 0 1 1 14 -26 Z" fill={PAL.coral} {...O} />
              <circle cx={0} cy={-34} r={6} fill={PAL.paper} {...O} strokeWidth={1.6} />
            </g>
            <Chip x={960} y={420} t="SOUTH GEORGIA · 1916" p={popAt(now, T.island + 0.6)} size={36} />
            <HostLive now={now} x={1720} y={1000} scale={0.6} mood="thinking" />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

export const CH2B_SCENES: SceneDef[] = [
  { from: A0, to: B.sense, C: ViewScene },
  { from: B.sense, to: B.bonnet, C: SenseScene },
  { from: B.bonnet, to: B.skit, C: BonnetScene },
  { from: B.skit, to: B.lilly, C: SkitScene },
  { from: B.lilly, to: B.mcgill, C: LabScene },
  { from: B.mcgill, to: CH2B_END, C: BackScene },
];

export const CH2B_SFX: SfxCue[] = [
  { at: INTO_VIEW.at, name: "whoosh-soft" },
  { at: T.squirrels, name: "pop-small" },
  { at: T.glasses, name: "pop-small" },
  { at: T.dinos, name: "stone-grind", len: 1.2, gain: 0.3 },
  { at: T.rocket, name: "whoosh" },
  { at: T.yellow, name: "pop" },
  { at: T.dogs, name: "woof", len: 0.8, gain: 0.4 },
  { at: T.musicBox, name: "sparkle-twinkle" },
  { at: OUT_VIEW.at, name: "whoosh-soft" },
  { at: DIVE_SENSE.at, name: "whoosh" },
  { at: T.camera, name: "pop" },
  { at: T.flood, name: "click" },
  { at: T.volume, name: "click" },
  { at: T.random, name: "neuron-zap", len: 1.0, gain: 0.2 },
  { at: T.fills + 0.3, name: "ding", gain: 0.7 },
  { at: B.bonnet, name: "swipe" },
  { at: T.notIll, name: "pop-small" },
  { at: T.grandfather, name: "whoosh-soft" },
  { at: T.prisoners, name: "door-light", len: 1.0, gain: 0.07 },
  { at: B.skit, name: "swipe" },
  ...SKIT_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: B.lilly, name: "swipe" },
  { at: T.lilly, name: "camera-shutter" },
  { at: T.floated, name: "drip", len: 1.0, gain: 0.5 },
  { at: T.wanted + 0.4, name: "pop" },
  { at: T.didnt, name: "marker" },
  { at: T.tanks, name: "camera-shutter" },
  { at: T.hour, name: "pop-small" },
  { at: T.daysElse, name: "pop-small" },
  { at: T.silence, name: "whoosh-soft" },
  { at: T.twoSounds, name: "heartbeat", len: 2.4, gain: 0.5 },
  { at: T.y1959, name: "swipe" },
  { at: T.thirtyTwo, name: "pop" },
  { at: T.planes, name: "whoosh-soft" },
  { at: T.fine + 0.2, name: "click" },
  { at: B.mcgill, name: "swipe" },
  { at: T.walked + 0.6, name: "pop-small" },
  { at: T.plug + 0.3, name: "ding", gain: 0.7 },
  { at: T.lose, name: "click" },
  { at: T.ownWorld, name: "click" },
  { at: T.person, name: "sparkle-twinkle" },
  { at: T.island, name: "whoosh" },
];
