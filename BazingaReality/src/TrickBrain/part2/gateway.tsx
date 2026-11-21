// PART 2, sequences E–G (163.62 – 205.28): the wall, the Two-Minute Rule, the four swaps.
import React from "react";
import { interpolate } from "remotion";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Figure } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Stopwatch } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GREEN, RED, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { SparkleRing, TitledBook, WideBg, WideFloor } from "../part1/props";
import {
  BookPileArt,
  BrainHat,
  BrickWall,
  DishPileArt,
  NotesArt,
  OneDishArt,
  RoadArt,
  SentenceArt,
  ShoesArt,
  SpeedBump,
  StudyArt,
  SwapCard,
  TaskCard,
} from "./props";

// E — "We all know the hardest part of any task is just starting. Your brain builds up the effort needed to
// begin into this huge, imaginary wall. The first trick is to make that wall so small it's basically a speed bump."
const WALL_X = 980;
const BUILDER_X = 1490;
export const E_Wall: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const approach = ease(ramp(now, 164.0, 165.6));
  const grow = ease(ramp(now, 168.1, 171.6));
  const shrink = ease(ramp(now, 174.83, 175.9));
  const h = 800 * grow * (1 - shrink);
  const ghost = ramp(now, 171.23, 171.7);
  const step = ramp(now, 176.0, 177.4);
  const heroX = now < 176.0 ? 300 + 300 * approach : 600 + 600 * step;
  const walking = (now > 164.0 && now < 165.6) || (now > 176.0 && now < 177.4);
  const hop = heroX > WALL_X - 130 && heroX < WALL_X + 130 ? Math.sin(((heroX - (WALL_X - 130)) / 260) * Math.PI) * 60 : 0;
  const building = now > 168.0 && now < 171.6;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [163.62, 1, 960, 540],
          [171.6, 1, 960, 540],
          [172.4, 1.35, 760, 470],
          [174.3, 1.35, 760, 470],
          [175.2, 1.0, 960, 540],
          [176.2, 1.0, 960, 540],
          [177.6, 1.2, 1000, 600],
        ]}
      >
        <Gradient id="e2-bg" top="#e5dbff" bottom="#ffdeeb" />
        <Floor color="#b2f2bb" stripe="#8ce99a" />
        {/* the task waiting on a pedestal */}
        <rect x={1610} y={FLOOR_Y - 260} width={180} height={260} rx={10} fill="#ced4da" strokeWidth={7} />
        <TaskCard x={1700} y={FLOOR_Y - 360} s={0.8} rot={4} />
        <BrickWall x={WALL_X} w={300} h={h} ghost={ghost} id="e2-wall" />
        <Tag x={WALL_X} y={FLOOR_Y - Math.max(120, h * 0.55)} text="EFFORT TO START" size={44} color={RED} scale={popAt(now, 168.71) * ramp(now, 174.6, 174.9, 1, 0)} rotate={-3} />
        <Tag x={WALL_X} y={150} text="imaginary" size={40} color="#7b4bd6" scale={popAt(now, 171.23) * ramp(now, 174.6, 174.9, 1, 0)} rotate={4} />
        <SpeedBump x={WALL_X} s={popAt(now, 176.4)} />
        <Tag x={700} y={800} text="SPEED BUMP" size={44} color="#e67700" scale={popAt(now, 177.03)} rotate={2} />
        {/* the brain, in a hard hat, builds the wall */}
        <Brain
          x={BUILDER_X}
          y={FLOOR_Y}
          scale={0.8}
          mood={shrink > 0 ? "shock" : "happy"}
          leftArm={building ? 120 + Math.sin(now * 10) * 40 : shrink > 0 ? 150 : 30}
          rightArm={building ? 120 - Math.sin(now * 10) * 40 : shrink > 0 ? 150 : 30}
          lookX={-1}
        />
        <BrainHat x={BUILDER_X} y={FLOOR_Y} scale={0.8} kind="hard" />
        <Hero
          x={heroX}
          y={FLOOR_Y - hop}
          scale={1.7}
          facing={1}
          walkPhase={walking ? now * 9 : undefined}
          expression={now < 166.4 ? "happy" : now < 172.0 ? "worried" : now < 174.83 ? "shock" : "happy"}
          leftArm={now > 172.0 && now < 174.8 ? 150 : 30}
          rightArm={now > 172.0 && now < 174.8 ? 150 : 30}
        />
        <Tag x={300} y={330} text="JUST STARTING" size={44} scale={popAt(now, 166.1) * ramp(now, 167.6, 167.9, 1, 0)} rotate={-3} />
      </Shot>
    </Stage>
  );
};

// F — "This is often called the Two-Minute Rule, a concept from James Clear's book, Atomic Habits.
// The rule is insultingly simple: a new habit should take less than two minutes to do."
const JC_X = 560;
const ME_X = 1400;
export const F_Rule: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const book = popAt(now, 181.47);
  const insulted = now >= 183.72 && now < 185.4;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [177.67, 1.2, 800, 560],
          [182.7, 1.2, 800, 560],
          [183.7, 1.1, 1000, 540],
          [188.0, 1.12, 1000, 540],
        ]}
      >
        <Gradient id="f2-bg" top="#e7f5ff" bottom="#a5d8ff" />
        {/* a tall bookcase behind */}
        <rect x={120} y={180} width={220} height={770} rx={8} fill="#8a5a3c" strokeWidth={7} />
        {[300, 480, 660, 840].map((sy) => (
          <g key={sy}>
            <path d={`M 120 ${sy} L 340 ${sy}`} strokeWidth={8} />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={140 + k * 48} y={sy - 100 + (k % 2) * 12} width={38} height={100 - (k % 2) * 12} rx={4} fill={["#e8372c", "#1f63c6", "#f5b700", "#2f9e44"][(k + sy / 60) % 4]} strokeWidth={4} />
            ))}
          </g>
        ))}
        <Floor color="#4dabf7" stripe="#339af0" />
        <Title x={960} y={205} text="THE 2-MINUTE RULE" size={88} color="#ffd43b" scale={popAt(now, 178.67)} rotate={-2} />
        <Figure
          x={JC_X}
          y={FLOOR_Y}
          scale={1.7}
          shirt="#495057"
          hair="short"
          hairColor="#2b2b2b"
          facing={1}
          expression="happy"
          rightArm={book > 0.05 ? 140 : 30}
          leftArm={now > 185.4 ? 120 : 30}
        />
        <Tag x={JC_X - 130} y={320} text="JAMES CLEAR" size={46} color="#495057" scale={popAt(now, 180.47)} rotate={-3} />
        <TitledBook x={765} y={440} s={0.7 * book} title={"ATOMIC\nHABITS"} color="#f5b700" rot={8} />
        <Hero
          x={ME_X}
          y={FLOOR_Y}
          scale={1.7}
          facing={-1}
          crossedArms={insulted}
          expression={now < 183.6 ? "neutral" : insulted ? "angry" : now < 186.9 ? "worried" : "happy"}
        />
        <Tag x={ME_X} y={320} text="INSULTINGLY SIMPLE" size={44} color={RED} scale={popAt(now, 183.72) * ramp(now, 186.3, 186.6, 1, 0)} rotate={3} />
        <Stopwatch x={980} y={500} s={0.85 * popAt(now, 186.92)} t={ramp(now, 187.0, 188.7) * 0.4} label="< 2 MIN" />
        <SparkleRing x={980} y={500} r={150} now={now} opacity={ramp(now, 187.22, 187.5)} n={4} color={GREEN} />
      </Shot>
    </Stage>
  );
};

// G — "Write a book" becomes "write one sentence." "Clean the entire disaster zone of a kitchen" becomes
// "put one dish in the dishwasher." "Run three miles" becomes "put on your running shoes."
// And "study for my exam" becomes "open my notes."
const G_W = 4000;
const CARD_Y = 430;
const CARDS = [700, 1600, 2500, 3400];
export const G_Swaps: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flip = (a: number) => ease(ramp(now, a, a + 0.55));
  // camera focus and hero position per card
  const fx = interpolate(now, [188.73, 191.3, 192.1, 196.4, 197.3, 200.0, 200.9], [690, 690, 1450, 1450, 2350, 2350, 3250], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroX = interpolate(now, [191.3, 192.1, 196.4, 197.3, 200.0, 200.9], [CARDS[0] - 470, CARDS[1] - 470, CARDS[1] - 470, CARDS[2] - 470, CARDS[2] - 470, CARDS[3] - 470], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walking = (now > 191.3 && now < 192.1) || (now > 196.4 && now < 197.3) || (now > 200.0 && now < 200.9);
  const flips = [189.5, 194.46, 198.6, 202.56];
  const current = now < 192.1 ? 0 : now < 197.3 ? 1 : now < 200.9 ? 2 : 3;
  const relieved = now > flips[current] + 0.4;
  const mess = now > 192.96 && now < 194.4 ? Math.sin(now * 30) * 3 : 0;
  return (
    <Stage>
      <Shot now={now} keys={[[now, 1.25, fx, 520]]}>
        <WideBg id="g2-bg" top="#fff3bf" bottom="#ffd8a8" x1={G_W} />
        {[300, 1150, 2050, 2950, 3800].map((cx, i) => (
          <g key={cx} opacity={0.5}>
            <circle cx={cx} cy={160 + (i % 2) * 40} r={60} fill="#ffffff" stroke="none" />
            <circle cx={cx + 70} cy={170 + (i % 2) * 40} r={45} fill="#ffffff" stroke="none" />
          </g>
        ))}
        <WideFloor color="#ffa94d" stripe="#ff922b" x1={G_W} />
        <g transform={`rotate(${mess} ${CARDS[1]} ${CARD_Y})`}>
          <SwapCard x={CARDS[1]} y={CARD_Y} s={popAt(now, 192.11)} flip={flip(flips[1])} front="CLEAN THE KITCHEN" back="ONE DISH" frontArt={<DishPileArt now={now} />} backArt={<OneDishArt drop={ease(ramp(now, 195.45, 196.0))} />} />
        </g>
        <SwapCard x={CARDS[0]} y={CARD_Y} s={popAt(now, 188.8)} flip={flip(flips[0])} front="WRITE A BOOK" back="ONE SENTENCE" frontArt={<BookPileArt />} backArt={<SentenceArt progress={ramp(now, 190.54, 191.3)} />} />
        <SwapCard x={CARDS[2]} y={CARD_Y} s={popAt(now, 197.6)} flip={flip(flips[2])} front="RUN 3 MILES" back="PUT ON SHOES" frontArt={<RoadArt />} backArt={<ShoesArt />} />
        <SwapCard x={CARDS[3]} y={CARD_Y} s={popAt(now, 201.29)} flip={flip(flips[3])} front="STUDY FOR EXAM" back="OPEN NOTES" frontArt={<StudyArt />} backArt={<NotesArt open={ease(ramp(now, 203.56, 204.1))} />} />
        {CARDS.map((cx, i) => (
          <SparkleRing key={cx} x={cx} y={CARD_Y} r={300} now={now} n={4} color={GREEN} opacity={ramp(now, flips[i] + 0.5, flips[i] + 0.7) * ramp(now, flips[i] + 1.6, flips[i] + 1.9, 1, 0)} />
        ))}
        <Hero
          x={heroX}
          y={FLOOR_Y}
          scale={1.6}
          facing={1}
          walkPhase={walking ? now * 12 : undefined}
          expression={walking ? "happy" : relieved ? "grin" : "worried"}
          rightArm={!walking && relieved ? 150 : 40}
          leftArm={!walking && relieved && now > 204.1 ? 150 : 30}
        />
      </Shot>
    </Stage>
  );
};
