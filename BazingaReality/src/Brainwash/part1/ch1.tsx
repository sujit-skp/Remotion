// Part 1b · Chapter 1 "The Wire" (after the hook → "It's funny in a cartoon", end of Part 1):
//  A  real Pavlov portrait                         "In 1904, Ivan Pavlov won the Nobel Prize…"
//  B  real photo: Pavlov's dogs                    "…drooling before the food arrived."
//  C  2D Pavlov's lab, one continuous sequence:     footsteps / bowl / assistant → "INSIDE THE DOG" board FOOD→DROOL
//                                                   → metronome + bowl ×3 → tick alone, TICK→DROOL soldered → THE WIRE
//  D  2D the 1924 flood: water rises and drains, the learned wire fades, gauge past red, "transmarginal inhibition"
//  E  2D Sargant, 1957: chalk wires wiped → THE WIPE; Ethan pockets "OVERLOAD → REWIRE"
//  F  Watson in a gold frame (real-photo portrait): "can a person be wired to fear?"
//  G  2D Johns Hopkins lab, continuous: Albert tested with six things → the steel bar → born-with fears → 7 pairings →
//     rat alone, Albert crawls → INSIDE ALBERT'S HEAD board → +5 days → rabbit, dog, coat, cotton, Santa mask
//  H  real 1920 page ("Now he fears even Santa Claus") → real 1920 film in a projector frame
//  I  2D stimulus generalization: a net over everything white and fluffy
//  J  Skit 1 (voices only, speech bubbles): Ethan in a bonnet with a cotton ball, the Brain in a helmet
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Baby, Brain, Dog, DrMid, DrSuit, DrWoman, Ethan, NameTag, PAL, Rat, toonHandAt } from "../lib/cast";
import { Cam04, Classroom, FEET, MATTRESS, PavlovLab, PAVLOV, SkitSet, Stage04, WatsonLab } from "../lib/places";
import { Bowl, Bubble, Calendar, Cotton, FearMeter, FurCoat, Gauge, Monkey, ProjectorClip, Rabbit, SantaMask, WireBoard } from "../lib/props";
import { ArchivePhoto, DoorIcon, EraBadge, GOLD, HandCaption, LabCard, PersonCard, PersonIntro, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";
import vo from "../lib/voiceover.json";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const prog = (now: number, t0: number, t1: number) => (now - t0) / (t1 - t0);
const Svg: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);
/** A paper chip with a word (centre at x, y). */
const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string }> = ({ x, y, t, p, size = 40, fill = PAL.paper }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-t.length * size * 0.32 - 30} y={-size * 0.95} width={t.length * size * 0.64 + 60} height={size * 1.75} rx={18} fill={fill} {...O} strokeWidth={3} />
      <Txt x={0} y={size * 0.33} t={t} size={size} />
    </g>
  ) : null;

const C1 = at("In 1904, Ivan Pavlov");
const T = {
  p1904: C1,
  nobel: at("Nobel Prize", C1),
  nobelEnd: endOf("Nobel Prize", C1),
  butLab: at("But in his lab", C1),
  drool: at("drooling before", C1),
  droolEnd: endOf("food arrived", C1),
  footsteps: at("At the sound of footsteps", C1),
  rattle: at("rattle of a bowl", C1),
  sight: at("At the sight", C1),
  why: at("Here's why that matters", C1),
  reflex: at("It's a reflex", C1),
  tested: at("So Pavlov tested it", C1),
  neutral: at("a neutral sound", C1),
  withFood: at("with food", C1),
  again: at("again and again", C1),
  soon: at("Soon the tick alone", C1),
  soldered: at("soldered a new wire", C1),
  reflexEnd: endOf("into a body reflex", C1),
  whoever: at("Whoever controls the signal", C1),
  reaction: endOf("controls the reaction", C1),
  twenty: at("Twenty years later", C1),
  sept: at("In September 1924", C1),
  poured: at("Water poured into", C1),
  pulled: at("Lab workers pulled", C1),
  gone: at("were gone", C1),
  explanation: at("Pavlov's explanation", C1),
  shuts: at("shuts down", C1),
  trans: at("transmarginal inhibition", C1),
  transEnd: endOf("transmarginal inhibition", C1),
  decades: at("Decades later", C1),
  sargant: at("William Sargant", C1),
  overload: at("Overload the nervous system", C1),
  loosens: at("old wiring loosens", C1),
  pocket: at("Keep that in your pocket", C1),
  rewire: at("Overload, then rewire", C1),
  ocean: at("across the ocean", C1),
  w1920: at("In 1920, at Johns Hopkins", C1),
  canPerson: at("can a person be wired", C1),
  fearEnd: endOf("wired to fear", C1),
  student: at("He and his graduate student", C1),
  rayner: at("Rosalie Rayner", C1),
  albertB: at("Albert B", C1),
  little: at("History calls him Little Albert", C1),
  showed: at("First they showed him things", C1),
  wRat: at("A white rat", C1),
  wRabbit: at("A rabbit", C1),
  wDog: at("A dog", C1),
  wMonkey: at("A monkey", C1),
  wMasks: at("Masks", C1),
  wCotton: at("Cotton wool", C1),
  notAfraid: at("Albert wasn't afraid", C1),
  toy: at("like it was a toy", C1),
  eleven: at("at around eleven months", C1),
  reached: at("Each time Albert reached", C1),
  struck: at("struck a steel bar", C1),
  whyLoud: at("Why a loud noise", C1),
  sudden: at("sudden loud sounds", C1),
  falling: at("and falling", C1),
  seven: at("seven times", C1),
  alone: at("the rat on its own", C1),
  cried: at("Albert cried", C1),
  crawled: at("crawled away", C1),
  catch: at("had to catch him", C1),
  inside: at("Inside his head", C1),
  terror: at("straight to terror", C1),
  five: at("Five days later came", C1),
  showedRabbit: at("Watson showed Albert a rabbit", C1),
  gDog: at("A dog. He cried", C1),
  gCoat: at("A sealskin coat", C1),
  gCotton: at("Cotton wool. And finally", C1),
  santa: at("wearing a Santa Claus mask", C1),
  report: at("Watson's own report", C1),
  captionSays: at("The caption says", C1),
  psych: at("Psychologists call this", C1),
  stim: at("stimulus generalization", C1),
  stimEnd: endOf("stimulus generalization", C1),
  spreads: at("It spreads to anything", C1),
  funny: at("It's funny in a cartoon", C1),
};
const SKIT = (vo as { skits: { skit: number; start: number; end: number }[] }).skits[0];
const SKIT_LINES = (vo as { skitLines: { speaker: string; text: string; start: number; end: number }[] }).skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);
export const CH1_START = T.p1904;
export const PART1_END = T.funny;

// ---------- A, B: real photos
const PavlovPhoto: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch1-pavlov-portrait.jpg" fit="contain" p={prog(now, t0, t1)} from={{ z: 1.02, x: 180, y: 0 }} to={{ z: 1.12, x: 190, y: 10 }} caption="U.S. National Library of Medicine · public domain" />
      <Svg>
        <EraBadge text="1904 · ST PETERSBURG" pop={popAt(now, t0 + 0.1)} />
        <HandCaption now={now} text="Nobel Prize, 1904" start={T.nobel} end={T.nobelEnd} x={420} y={560} size={60} />
      </Svg>
    </AbsoluteFill>
  );
};
const DogsPhoto: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch1-pavlov-five-dogs.jpg" p={prog(now, t0, t1)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.12, x: -40, y: 0 }} caption="Pavlov's laboratory · Wellcome Collection · CC BY 4.0" />
      <Svg>
        <HandCaption now={now} text="drooling before the food arrived" start={T.drool} end={T.droolEnd} x={960} y={1000} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- C: the lab, one continuous sequence
const DOG_HEAD = { x: PAVLOV.stand + 155, y: 555 };
const LabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, T.footsteps, T.footsteps + 1.6);
  const asstX = 2050 - 520 * walk;
  // drool: on each cue, and with the tick alone
  const cue = (t: number) => ramp(now, t, t + 0.5) * ramp(now, t + 1.8, t + 2.6, 1, 0);
  const bowlIn = (t: number) => ramp(now, t, t + 0.6) * ramp(now, t + 1.4, t + 1.9, 1, 0);
  const pairs = [T.neutral, T.withFood, T.again];
  const drool = Math.max(cue(T.footsteps + 0.6), cue(T.rattle), cue(T.sight), ...pairs.map((t) => cue(t + 0.3)), ramp(now, T.soon + 0.6, T.soon + 1.2) * ramp(now, T.twenty - 0.6, T.twenty, 1, 0.6));
  const bowlX = PAVLOV.stand + 60;
  const showBoard1 = ramp(now, T.why + 0.2, T.why + 0.7) * ramp(now, T.tested - 0.3, T.tested + 0.2, 1, 0);
  const showBoard2 = ramp(now, T.soon + 0.3, T.soon + 0.8);
  const bowlShown = Math.max(bowlIn(T.rattle), ...pairs.map(bowlIn));
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04
          now={now}
          keys={[
            [t0, 1.15, 1150, 560],
            [T.why, 1.15, 1150, 560],
            [T.why + 0.8, 1.35, DOG_HEAD.x - 120, 450],
            [T.tested - 0.2, 1.35, DOG_HEAD.x - 120, 450],
            [T.tested + 0.6, 1, 960, 540],
            [T.whoever - 0.2, 1, 960, 540],
          ]}
        >
          <PavlovLab drool={drool}>
            {bowlShown > 0.01 && <Bowl x={bowlX + 230 * (1 - bowlShown)} y={700} s={1.1} />}
            <DrMid x={asstX} y={FEET} expression="happy" walkPhase={walk > 0 && walk < 1 ? now * 9 : undefined} facing={-1} leftArm={14} rightArm={14} />
            {now >= T.footsteps && <NameTag x={asstX} y={330} name="lab assistant" />}
          </PavlovLab>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1904 · ST PETERSBURG" />
        {showBoard1 > 0.01 && (
          <g opacity={showBoard1}>
            <WireBoard x={1000} y={240} s={0.82} title="INSIDE THE DOG" from="FOOD" to="DROOL" p={1} />
            <Chip x={1000} y={420} t="BORN WITH IT" p={popAt(now, T.reflex)} size={34} fill={GOLD} />
          </g>
        )}
        {[0, 1, 2].map((k) => (
          <Chip key={k} x={1450 + k * 130} y={170} t={`×${k + 1}`} p={popAt(now, pairs[k] + 0.3) * ramp(now, T.soon, T.soon + 0.3, 1, 0)} size={44} />
        ))}
        {showBoard2 > 0.01 && (
          <g opacity={showBoard2}>
            <WireBoard x={1000} y={240} s={0.82} title="INSIDE THE DOG" from="TICK" to="DROOL" p={ramp(now, T.soldered, T.reflexEnd)} spark={ramp(now, T.soldered, T.soldered + 0.3) * ramp(now, T.reflexEnd, T.reflexEnd + 0.4, 1, 0)} />
          </g>
        )}
        {now >= T.whoever && (
          <g transform={`translate(330 650) scale(${popAt(now, T.whoever + 0.3)})`}>
            <rect x={-170} y={-150} width={340} height={300} rx={26} fill={PAL.orange} {...O} strokeWidth={3} />
            <DoorIcon i={0} x={0} y={-40} s={1.6} />
            <Txt x={0} y={100} t="THE WIRE" size={52} />
          </g>
        )}
        <HandCaption now={now} text="whoever controls the signal…" start={T.whoever} end={T.reaction} x={960} y={1010} size={54} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- D: the flood
const FloodScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const water = ramp(now, T.poured, T.poured + 3.5, 0, 0.62) * ramp(now, T.pulled + 0.3, T.pulled + 2.5, 1, 0);
  const bob = water > 0.05 ? Math.sin(now * 3) * 8 : 0;
  const board = ramp(now, T.gone - 1.2, T.gone - 0.6);
  const needle = ramp(now, T.shuts, T.shuts + 1.2, 0.35, 1.05);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540], [T.explanation, 1, 960, 540]]}>
          <PavlovLab water={water} drool={0} dogs={false}>
            <g transform={`translate(0 ${-water * 40 + bob})`}>
              <Dog x={PAVLOV.stand - 20} y={700} s={1.25} />
            </g>
          </PavlovLab>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1924 · LENINGRAD" pop={popAt(now, T.sept)} />
        {board > 0.01 && (
          <g opacity={board * ramp(now, T.explanation - 0.3, T.explanation + 0.2, 1, 0)}>
            <WireBoard x={1000} y={240} s={0.82} title="INSIDE THE DOG" from="TICK" to="DROOL" p={1} fade={ramp(now, T.gone, T.gone + 1)} />
          </g>
        )}
        {now >= T.explanation && (
          <g opacity={ramp(now, T.explanation, T.explanation + 0.4)}>
            <rect x={600} y={90} width={720} height={330} rx={26} fill={PAL.paper} {...O} strokeWidth={3} />
            <Gauge x={960} y={330} v={needle} label="NERVOUS SYSTEM" s={0.95} />
          </g>
        )}
        <HandCaption now={now} text="transmarginal inhibition" start={T.trans} end={T.transEnd} x={960} y={500} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- E: Sargant and the Wipe
const SargantScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const wipe = ramp(now, T.overload + 0.4, T.loosens + 1.0);
  const ethan = ramp(now, T.pocket - 0.2, T.pocket + 1.2);
  const chalk = (
    <g clipPath="url(#sargantBoard)">
      <defs>
        <clipPath id="sargantBoard">
          <rect x={140 + 760 * wipe} y={120} width={760} height={360} />
        </clipPath>
      </defs>
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M 220 ${260 + k * 60} C 380 ${200 + k * 60} 560 ${330 + k * 60} 820 ${250 + k * 60}`} stroke={PAL.paper} strokeWidth={6} fill="none" />
      ))}
    </g>
  );
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <Classroom easel={false} board="OLD WIRING" chalk={chalk}>
            {wipe > 0 && wipe < 1 && <rect x={140 + 760 * wipe - 60} y={250} width={110} height={60} rx={12} fill={PAL.mustard} {...O} />}
            <DrSuit x={1280} y={FEET} expression="neutral" leftArm={20} rightArm={60} />
            <NameTag x={1280} y={300} name="William Sargant" sub="psychiatrist · 1957" />
            <g transform="translate(1520 690) rotate(-6)">
              <rect x={-110} y={-140} width={220} height={140} rx={8} fill={PAL.coral} {...O} />
              <Txt x={0} y={-88} t="BATTLE FOR" size={28} color={PAL.paper} />
              <Txt x={0} y={-48} t="THE MIND" size={28} color={PAL.paper} />
            </g>
            <Ethan x={-120 + 380 * ethan} y={FEET} expression="happy" walkPhase={ethan > 0 && ethan < 1 ? now * 9 : undefined} leftArm={14} rightArm={60} opacity={ethan > 0 ? 1 : 0} />
          </Classroom>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1957 · LONDON" pop={popAt(now, T.sargant)} />
        <PersonIntro now={now} at={T.sargant} src="brainwash/archival/person-sargant.jpg" name="William Sargant" sub="psychiatrist · London" credit="William Sargant, 1947 · Wellcome Collection · CC BY 4.0" />
        {now >= T.loosens && (
          <g transform={`translate(1720 300) scale(${popAt(now, T.loosens)})`}>
            <rect x={-150} y={-120} width={300} height={240} rx={24} fill={PAL.sky} {...O} strokeWidth={3} />
            <DoorIcon i={1} x={0} y={-30} s={1.5} />
            <Txt x={0} y={80} t="THE WIPE" size={46} />
          </g>
        )}
        {now >= T.rewire && (
          <g transform={`translate(${-120 + 380 * ethan + 170} 640) scale(${popAt(now, T.rewire)}) rotate(-4)`}>
            <rect x={-170} y={-50} width={340} height={100} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={0} y={14} t="OVERLOAD → REWIRE" size={34} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- F: Watson
const WatsonFrame: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <Svg>
        <PersonCard x={620} y={500} src="brainwash/archival/ch1-watson-portrait.jpg" name="John B. Watson" sub="Johns Hopkins · 1920" s={1.3 + 0.04 * ramp(now, t0, t0 + 6)} />
        <Txt x={1880} y={1050} t="John B. Watson, before 1923 · public domain" size={22} color={PAL.paper} anchor="end" />
        <EraBadge text="1920 · BALTIMORE" pop={popAt(now, t0 + 0.1)} />
        <HandCaption now={now} text="can a person be wired to fear?" start={T.canPerson} end={T.fearEnd} x={1380} y={540} size={60} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- G: Little Albert, one continuous sequence
const ITEMS1: readonly { readonly t: () => number; readonly k: string }[] = [
  { t: () => T.wRat, k: "rat" },
  { t: () => T.wRabbit, k: "rabbit" },
  { t: () => T.wDog, k: "dog" },
  { t: () => T.wMonkey, k: "monkey" },
  { t: () => T.wMasks, k: "mask" },
  { t: () => T.wCotton, k: "cotton" },
];
const ITEMS2: readonly { readonly t: () => number; readonly k: string; readonly fear: number }[] = [
  { t: () => T.showedRabbit, k: "rabbit", fear: 0.8 },
  { t: () => T.gDog, k: "dog", fear: 0.85 },
  { t: () => T.gCoat, k: "coat", fear: 0.9 },
  { t: () => T.gCotton, k: "cotton", fear: 0.92 },
];
const ITEM_X = MATTRESS.x + 170;
const Item: React.FC<{ readonly k: string; readonly p: number }> = ({ k, p }) => {
  if (p <= 0.01) return null;
  const y = MATTRESS.top;
  return (
    <g transform={`translate(0 ${(1 - p) * -40})`} opacity={Math.min(1, p * 1.5)}>
      {k === "rat" && <Rat x={ITEM_X} y={y} s={1.6} facing={-1} />}
      {k === "rabbit" && <Rabbit x={ITEM_X} y={y} s={1.45} facing={-1} />}
      {k === "dog" && <Dog x={ITEM_X + 90} y={y} s={0.9} facing={-1} color="#e9dcc5" />}
      {k === "monkey" && <Monkey x={ITEM_X} y={y} s={1.35} />}
      {k === "mask" && <SantaMask x={ITEM_X} y={y - 110} s={1.1} />}
      {k === "cotton" && <Cotton x={ITEM_X} y={y} s={1.9} />}
      {k === "coat" && <FurCoat x={ITEM_X} y={y} s={1.15} />}
    </g>
  );
};
const window1 = (now: number, a: number, b: number) => ramp(now, a, a + 0.35) * ramp(now, b - 0.25, b, 1, 0);
const AlbertScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // which test object is on the mattress, and Albert's fear
  const show1 = ITEMS1.map((it, i) => window1(now, it.t(), i + 1 < ITEMS1.length ? ITEMS1[i + 1].t() : T.notAfraid));
  const ratBack = window1(now, T.notAfraid, T.whyLoud) + window1(now, T.alone, T.inside);
  const show2 = ITEMS2.map((it, i) => window1(now, it.t(), i + 1 < ITEMS2.length ? ITEMS2[i + 1].t() : T.santa));
  const ring = ramp(now, T.struck + 0.1, T.struck + 0.9) * ramp(now, T.struck + 0.9, T.struck + 1.2, 1, 0);
  const pairing = Math.floor(ramp(now, T.seven, T.seven + 2.4, 0, 7.99));
  const pulse = now >= T.seven && now < T.seven + 2.5 ? ramp((now - T.seven) % (2.4 / 7), 0, 0.15) * ramp((now - T.seven) % (2.4 / 7), 0.15, 0.3, 1, 0) : 0;
  let fear = 0;
  fear = Math.max(fear, ramp(now, T.struck + 0.1, T.struck + 0.4) * ramp(now, T.whyLoud, T.whyLoud + 0.6, 1, 0.2));
  fear = Math.max(fear, pulse * 0.9);
  fear = Math.max(fear, ramp(now, T.cried, T.cried + 0.4) * ramp(now, T.five, T.five + 0.6, 1, 0.3));
  ITEMS2.forEach((it, i) => (fear = Math.max(fear, show2[i] * it.fear)));
  fear = Math.max(fear, ramp(now, T.santa, T.santa + 0.4));
  const crawl = ramp(now, T.crawled, T.catch + 0.4) * ramp(now, T.five, T.five + 0.8, 1, 0);
  const babyX = MATTRESS.x - 60 - 150 * crawl;
  const watsonX = 470;
  const hammerUp = now >= T.reached && now < T.whyLoud;
  const caught = now >= T.catch && now < T.catch + 1.6;
  const santaOn = ramp(now, T.santa, T.santa + 0.5);
  const board = ramp(now, T.inside, T.inside + 0.5) * ramp(now, T.five - 0.3, T.five + 0.2, 1, 0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04
          now={now}
          keys={[
            [t0, 1, 960, 540],
            [T.eleven - 0.2, 1, 960, 540],
            [T.eleven + 0.8, 1.15, 900, 520],
            [T.whyLoud - 0.2, 1.15, 900, 520],
            [T.whyLoud + 0.6, 1, 960, 540],
          ]}
        >
          <WatsonLab ring={ring} rat={false}>
            {ITEMS1.map((it, i) => (
              <Item key={`a${i}`} k={it.k} p={show1[i]} />
            ))}
            <Item k="rat" p={Math.min(1, ratBack)} />
            {ITEMS2.map((it, i) => (
              <Item key={`b${i}`} k={it.k} p={show2[i]} />
            ))}
            <Baby x={babyX} y={MATTRESS.top} s={1.4} fear={fear} reach={now >= T.toy && now < T.eleven + 2 ? 1 : ratBack > 0.5 && now < T.struck ? 1 : 0} />
            <DrMid x={watsonX} y={FEET} expression={fear > 0.8 ? "neutral" : "happy"} leftArm={20} rightArm={hammerUp ? 150 : 20} />
            {hammerUp && (() => {
              const h = toonHandAt(watsonX, FEET, 1.5, 1, 150);
              return (
                <g transform={`translate(${h.x} ${h.y}) rotate(${now >= T.struck && now < T.struck + 0.25 ? 40 : -10})`} {...O}>
                  <path d="M 0 0 L 0 -90" stroke={PAL.woodDark} strokeWidth={10} />
                  <rect x={-34} y={-118} width={68} height={32} rx={6} fill="#9aa3ad" />
                </g>
              );
            })()}
            {santaOn > 0.01 && <SantaMask x={watsonX} y={FEET - 1.5 * 318} s={1.05 * santaOn} />}
            <NameTag x={watsonX} y={290} name="John B. Watson" />
            <DrWoman x={1560} y={FEET} expression={caught ? "shock" : now >= T.catch ? "worried" : "neutral"} facing={-1} leftArm={caught ? 70 : 12} rightArm={caught ? 70 : 12} />
            <NameTag x={1560} y={290} name="Rosalie Rayner" />
          </WatsonLab>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1920 · JOHNS HOPKINS" />
        {now >= T.little && now < T.eleven && (
          <g opacity={ramp(now, T.little, T.little + 0.4) * ramp(now, T.showed - 0.2, T.showed + 0.3, 1, 0)}>
            <LabCard x={960} y={170} n={1} badge="1920 · WATSON & RAYNER" title="CONDITIONED EMOTIONAL REACTIONS" line="a baby they called Albert B." accent={PAL.orange} w={980} />
          </g>
        )}
        <FearMeter x={1820} y={840} v={fear} s={0.9} />
        <PersonIntro now={now} at={T.rayner} src="brainwash/archival/person-rayner.jpg" name="Rosalie Rayner" sub="graduate student · 1920" credit="Rosalie Rayner · public domain" />
        {now >= T.notAfraid && now < T.eleven && <Chip x={1180} y={200} t="FEAR: ZERO" p={popAt(now, T.notAfraid + 0.3)} size={38} />}
        {now >= T.whyLoud && now < T.seven + 0.5 && (
          <g opacity={ramp(now, T.seven, T.seven + 0.4, 1, 0)}>
            <g transform={`translate(1090 250) scale(${popAt(now, T.sudden)})`} {...O}>
              <circle r={70} fill={PAL.paper} />
              <path d="M -30 -18 L -10 -18 L 14 -38 L 14 38 L -10 18 L -30 18 Z" fill={PAL.navy} />
              <path d="M 28 -22 Q 44 0 28 22 M 40 -34 Q 64 0 40 34" fill="none" strokeWidth={4} />
            </g>
            <g transform={`translate(1270 250) scale(${popAt(now, T.falling)})`} {...O}>
              <circle r={70} fill={PAL.paper} />
              <path d="M 0 -40 L 0 30 M -22 10 L 0 34 L 22 10" fill="none" strokeWidth={8} />
            </g>
            <Chip x={1180} y={380} t="BORN WITH IT" p={popAt(now, T.falling + 0.4)} size={34} fill={GOLD} />
          </g>
        )}
        {now >= T.seven && now < T.alone && <Chip x={1180} y={200} t={`PAIRING ${Math.max(1, pairing)} / 7`} p={popAt(now, T.seven)} size={44} />}
        {board > 0.01 && (
          <g opacity={board}>
            <WireBoard x={960} y={230} s={0.82} title="INSIDE ALBERT'S HEAD" from="WHITE FUR" to="FEAR" p={ramp(now, T.inside + 0.6, T.terror + 0.4)} spark={ramp(now, T.terror - 0.4, T.terror) * ramp(now, T.terror + 0.6, T.terror + 1.2, 1, 0)} color={PAL.orange} />
            <Brain x={1290} y={480} scale={0.4} mood="worried" leftArm={30} rightArm={100} />
          </g>
        )}
        {now >= T.five && now < T.showedRabbit + 0.8 && (
          <g opacity={ramp(now, T.showedRabbit + 0.2, T.showedRabbit + 0.8, 1, 0)}>
            <Calendar x={1180} y={300} top="FIVE DAYS LATER" big="+5" s={popAt(now, T.five)} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- H: the real 1920 page and film
const PageScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch1-little-albert.jpg" fit="contain" p={prog(now, t0, t1)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.15, x: 60, y: -40 }} ring={{ x: 330, y: 330, r: 150, label: "SANTA CLAUS MASK" }} ringAt={0.15} caption="Watson & Rayner, 1920 · public domain" />
    </AbsoluteFill>
  );
};
const FilmScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ProjectorClip src="brainwash/video/vid-little-albert-1920.webm" startFrom={30 * 150} credit="Watson's 1920 film · public domain" />
      <Svg>
        <HandCaption now={now} text="now he fears even Santa Claus" start={T.captionSays + 0.6} end={T.captionSays + 2.6} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- I: stimulus generalization
const NetScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const net = ramp(now, T.spreads, T.spreads + 1.2);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <WatsonLab rat={false}>
            <Baby x={MATTRESS.x - 60} y={MATTRESS.top} s={1.4} fear={0.7} />
            {[
              <Rat key="r" x={1210} y={FEET} s={1.6} />,
              <Rabbit key="b" x={1420} y={FEET} s={1.4} />,
              <Cotton key="c" x={1600} y={FEET} s={2} />,
              <SantaMask key="s" x={1770} y={FEET - 130} s={1.05} />,
            ].map((el, k) => (
              <g key={k} opacity={popAt(now, t0 + 0.2 + k * 0.25)}>
                {el}
              </g>
            ))}
            {net > 0.01 && (
              <g opacity={net}>
                <ellipse cx={1490} cy={FEET - 90} rx={400 * net} ry={200 * net} fill="none" stroke={PAL.orange} strokeWidth={8} strokeDasharray="18 14" />
                <rect x={1150} y={FEET - 400} width={680} height={78} rx={18} fill={PAL.paper} stroke={INK} strokeWidth={3} />
                <Txt x={1490} y={FEET - 348} t="WHITE + FLUFFY = DANGER" size={44} color={PAL.orange} />
              </g>
            )}
          </WatsonLab>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1920 · JOHNS HOPKINS" />
        <HandCaption now={now} text="stimulus generalization" start={T.stim} end={T.stimEnd} x={960} y={160} size={64} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- J: Skit 1 (voices only; the lines appear as speech bubbles, no mouth movement)
const BONNET = "M -58 -326 Q -64 -408 0 -412 Q 64 -408 58 -326 Q 32 -356 0 -358 Q -32 -356 -58 -326 Z";
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ex = 700;
  const bx = 1230;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <Ethan x={ex} y={FEET} expression={now > SKIT_LINES[1]?.start ? "worried" : "neutral"} leftArm={14} rightArm={50} />
          <g transform={`translate(${ex} ${FEET}) scale(1.5)`} {...O}>
            <path d={BONNET} fill="#fbeff5" />
            {[-58, 58].map((fx) => (
              <circle key={fx} cx={fx} cy={-326} r={11} fill="#fbeff5" />
            ))}
            <path d="M -54 -320 Q -40 -276 0 -268 Q 40 -276 54 -320" fill="none" stroke={PAL.coral} strokeWidth={3} />
          </g>
          <Cotton x={toonHandAt(ex, FEET, 1.5, 1, 50).x} y={toonHandAt(ex, FEET, 1.5, 1, 50).y} s={0.8} />
          <Brain x={bx} y={FEET} scale={1.05} mood={now > SKIT_LINES[1]?.start ? "scared" : "worried"} leftArm={30} rightArm={now > SKIT_LINES[3]?.start ? 140 : 60} />
          <g transform={`translate(${bx} ${FEET - 1.05 * 250})`} {...O}>
            <path d="M -118 -10 Q -120 -90 0 -96 Q 120 -90 118 -10 Z" fill="#7d8a55" />
            <rect x={-130} y={-16} width={260} height={18} rx={8} fill="#5f6b40" />
          </g>
        </SkitSet>
      </Stage04>
      <Svg>
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const words = l.text.split(" ");
          const lines: string[] = [];
          for (const w of words) {
            const cur = lines[lines.length - 1];
            if (cur && (cur + " " + w).length <= 24) lines[lines.length - 1] = cur + " " + w;
            else lines.push(w);
          }
          const p = popAt(now, l.start) * ramp(now, (SKIT_LINES[i + 1]?.start ?? l.end + 1.2) - 0.05, (SKIT_LINES[i + 1]?.start ?? l.end + 1.2) + 0.15, 1, 0);
          return (
            <Bubble
              key={i}
              x={isE ? 520 : 1400}
              y={210}
              w={isE ? 760 : 820}
              lines={lines}
              tx={isE ? ex + 30 : bx - 20}
              ty={isE ? 370 : 520}
              p={p}
              size={42}
            />
          );
        })}
      </Svg>
    </AbsoluteFill>
  );
};

export const CH1_SCENES = [
  { from: T.p1904, to: T.butLab, C: PavlovPhoto },
  { from: T.butLab, to: T.footsteps, C: DogsPhoto },
  { from: T.footsteps, to: T.twenty, C: LabScene },
  { from: T.twenty, to: T.decades, C: FloodScene },
  { from: T.decades, to: T.w1920, C: SargantScene },
  { from: T.w1920, to: T.student, C: WatsonFrame },
  { from: T.student, to: T.report, C: AlbertScene },
  { from: T.report, to: T.captionSays, C: PageScene },
  { from: T.captionSays, to: T.psych, C: FilmScene },
  { from: T.psych, to: SKIT.start - 0.45, C: NetScene },
  { from: SKIT.start - 0.45, to: T.funny, C: SkitScene },
];

export const CH1_SFX: readonly SfxCue[] = [
  { at: T.p1904, name: "camera-shutter" },
  { at: T.nobel, name: "marker" },
  { at: T.butLab, name: "camera-shutter" },
  { at: T.drool, name: "marker" },
  { at: T.footsteps, name: "footsteps", len: 1.6 },
  { at: T.rattle, name: "clank" },
  { at: T.sight + 0.3, name: "pop-small" },
  { at: T.why, name: "whoosh-soft" },
  { at: T.reflex, name: "ding" },
  { at: T.tested, name: "whoosh-soft" },
  { at: T.neutral, name: "clock-tick", len: 1.4 },
  { at: T.withFood, name: "pop-small" },
  { at: T.again, name: "pop-small" },
  { at: T.soon, name: "clock-tick", len: 1.4 },
  { at: T.soldered, name: "neuron-zap", len: 0.8 },
  { at: T.whoever + 0.3, name: "pop" },
  { at: T.twenty, name: "whoosh" },
  { at: T.poured, name: "splash" },
  { at: T.pulled + 0.3, name: "drip" },
  { at: T.gone, name: "power-down", len: 1.2 },
  { at: T.shuts, name: "click" },
  { at: T.trans, name: "marker" },
  { at: T.decades, name: "whoosh-soft" },
  { at: T.sargant, name: "pop-small" },
  { at: T.overload + 0.4, name: "scrub", len: 1.6 },
  { at: T.loosens, name: "ding" },
  { at: T.pocket, name: "footsteps", len: 1.2 },
  { at: T.rewire, name: "pop" },
  { at: T.ocean, name: "whoosh" },
  { at: T.w1920, name: "camera-shutter" },
  { at: T.canPerson, name: "marker" },
  { at: T.student, name: "whoosh-soft" },
  { at: T.little, name: "swipe" },
  ...ITEMS1.map((it) => ({ at: it.t(), name: "pop-small" as const })),
  { at: T.notAfraid + 0.3, name: "ding" },
  { at: T.toy, name: "squeak" },
  { at: T.struck + 0.1, name: "clank", gain: 1.6 },
  { at: T.sudden, name: "pop" },
  { at: T.falling, name: "pop" },
  ...Array.from({ length: 7 }, (_, k) => ({ at: T.seven + (k * 2.4) / 7, name: "click" as const })),
  { at: T.cried, name: "heartbeat", len: 2.0 },
  { at: T.crawled, name: "swipe" },
  { at: T.inside, name: "whoosh-soft" },
  { at: T.terror - 0.3, name: "neuron-zap", len: 0.8 },
  { at: T.five, name: "swipe" },
  ...ITEMS2.map((it) => ({ at: it.t(), name: "pop-small" as const })),
  { at: T.santa, name: "pop" },
  { at: T.report, name: "camera-shutter" },
  { at: T.captionSays, name: "camera-shutter" },
  { at: T.psych, name: "whoosh-soft" },
  { at: T.spreads, name: "marker" },
  { at: SKIT.start - 0.45, name: "whoosh" },
  ...SKIT_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
];
