// PART 1, sequences E–F (48.84 – 70.54): the plan and the title on a magic-show stage, then "you are not lazy".
import React from "react";
import { DoodleField, Floor, Gradient, Spot, Theatre } from "../../ExtremeWealth/lib/backgrounds";
import { ChapterTag, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Confetti } from "../../ExtremeWealth/lib/props2";
import { Gears } from "../../ExtremeWealth/lib/props4";
import { FLOOR_Y, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Banner } from "../../WhenYouDie/lib/props3";
import { Hero } from "../lib/cast";
import { CoinPurse, Glove, HeroAs, MenuBoard, Poof, RedX, SparkleRing, TitledBook, Wand } from "./props";

const HERO_X = 480;
const BRAIN_X = 1080;
const BRAIN_S = 1.2;

// E — "In the next few minutes, I'm going to show you exactly how this system works, and more importantly,
// how to use its own cheap tactics against it. We're not going to fight your brain. We're going to trick it
// into thinking productivity is the easiest, most rewarding choice on the menu."
export const E_MagicShow: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const open = 1.3 * ease(ramp(now, 48.95, 50.3));
  const gloves = now >= 56.67 && now < 58.55;
  const magician = now >= 59.0;
  const bookFly = ease(ramp(now, 55.44, 55.95));
  const bookOn = now >= 54.71 && now < 56.6;
  // Brain's raised right hand holds the book, then it flies to the hero's hand
  const bx = 1290 + (745 - 1290) * bookFly;
  const by = 600 + (480 - 600) * bookFly - Math.sin(bookFly * Math.PI) * 120;
  const hypno = magician && now < 61.4;
  const heroProps = {
    x: HERO_X,
    y: FLOOR_Y,
    scale: 1.65,
    facing: 1 as const,
  };
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [48.84, 1, 960, 540],
          [51.0, 1, 960, 540],
          [52.6, 1.3, 800, 580],
          [56.4, 1.3, 800, 580],
          [58.8, 1, 960, 540],
        ]}
      >
        <Theatre now={now} open={open} />
        <Spot x={HERO_X} w={220} color="#fff1c1" />
        <Spot x={BRAIN_X} w={220} color="#fff1c1" />
        <MenuBoard x={1620} s={0.85} special={popAt(now, 60.31)} easy={popAt(now, 61.07)} reward={popAt(now, 61.55)} glow={ramp(now, 61.9, 62.3)} />
        {magician ? (
          <HeroAs
            {...heroProps}
            hat="tophat"
            expression={now < 61.6 ? "smug" : "grin"}
            leftArm={40}
            rightArm={now < 60.2 ? 120 : 105}
            rightItem={<Wand s={0.65} now={now} />}
          />
        ) : (
          <Hero
            {...heroProps}
            expression={gloves ? "angry" : now >= 55.44 ? "smug" : "happy"}
            leftArm={gloves ? 150 + Math.sin(now * 12) * 6 : 30}
            rightArm={gloves ? 140 - Math.sin(now * 12) * 6 : now > 50.84 && now < 52.4 ? 100 : now >= 55.9 ? 125 : 30}
            leftItem={gloves ? <Glove s={0.8} /> : undefined}
            rightItem={gloves ? <Glove s={0.8} /> : undefined}
          />
        )}
        <Brain
          x={BRAIN_X}
          y={FLOOR_Y}
          scale={BRAIN_S}
          mood={gloves ? "scared" : hypno ? "neutral" : now > 61.4 ? "happy" : now > 54.5 && now < 56.6 ? "happy" : "neutral"}
          leftArm={gloves ? 150 : 30}
          rightArm={gloves ? 150 : bookOn && bookFly <= 0 ? 140 : 30}
          lookX={hypno ? Math.sin(now * 6) : now > 61.0 ? 1 : -1}
          lookY={hypno ? Math.cos(now * 6) : 0}
        />
        {/* how this system works */}
        <Gears x={BRAIN_X} y={470} now={now} s={0.42 * popAt(now, 51.65) * ramp(now, 54.3, 54.6, 1, 0)} speed={2} color="#ffd43b" />
        <Tag x={BRAIN_X} y={330} text="THE SYSTEM" size={46} color={PURPLE} scale={popAt(now, 51.82) * ramp(now, 54.3, 54.6, 1, 0)} rotate={-3} />
        {/* its own cheap tactics — snatched */}
        {bookOn && <TitledBook x={bx} y={by} s={0.5 * popAt(now, 54.71)} title={"CHEAP\nTRICKS"} rot={-8 + 16 * bookFly} />}
        <Poof x={745} y={480} now={now} at={56.6} r={70} />
        {/* not going to fight */}
        <RedX x={800} y={560} r={90} progress={ramp(now, 58.15, 58.5) * ramp(now, 58.9, 59.1, 1, 0)} />
        <Poof x={HERO_X} y={430} now={now} at={58.95} r={110} />
        {/* the trick */}
        <SparkleRing x={BRAIN_X} y={720} r={190} now={now} opacity={ramp(now, 59.55, 59.8) * ramp(now, 61.4, 61.7, 1, 0)} n={6} />
        <Title x={980} y={215} text={"HOW TO TRICK\nYOUR BRAIN"} size={115} color="#ffd43b" scale={popAt(now, 59.55, 11)} rotate={-2} />
        <Tag x={980} y={385} text="(into being productive)" size={44} color={RED} scale={popAt(now, 60.31)} rotate={2} />
      </Shot>
    </Stage>
  );
};

// F — "Let's get one thing straight: you are not a lazy person. Congratulations. Your brain, however, is cheap."
const F_BRAIN_X = 1380;
export const F_Congrats: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cheer = now >= 66.9 && now < 68.4;
  const nervous = now >= 68.3;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [63.08, 1, 960, 540],
          [68.1, 1, 960, 540],
          [68.9, 1.25, 1150, 560],
        ]}
      >
        <Gradient id="f-bg" top="#c3fae8" bottom="#63e6be" />
        <DoodleField now={now} color={WHITE} symbols={["★", "✓", "♥"]} opacity={0.35} seed="f" />
        <Floor color="#20c997" stripe="#12b886" />
        <Hero
          x={640}
          y={FLOOR_Y}
          scale={1.75}
          expression={now < 64.6 ? "neutral" : cheer ? "grin" : "happy"}
          leftArm={cheer ? 165 + Math.sin(now * 10) * 8 : now > 64.6 ? 60 : 30}
          rightArm={cheer ? 165 - Math.sin(now * 10) * 8 : now > 64.6 ? 60 : 30}
        />
        <Banner x={800} y={250} w={980} text="YOU ARE NOT LAZY" s={popAt(now, 64.6, 11) * ramp(now, 68.1, 68.4, 1, 0)} />
        <Brain
          x={F_BRAIN_X}
          y={FLOOR_Y}
          scale={1.3}
          mood={nervous ? "worried" : cheer ? "happy" : "neutral"}
          leftArm={nervous ? -40 : cheer ? 140 : 30}
          rightArm={nervous ? -40 : cheer ? 140 : 30}
          lookX={nervous ? Math.sin(now * 4) : -1}
        />
        {nervous && <CoinPurse x={F_BRAIN_X} y={885} s={0.62 * popAt(now, 68.4)} />}
        <Stamp now={now} at={69.48} x={F_BRAIN_X} y={420} text="CHEAP" size={80} rotate={-8} />
      </Shot>
      <Confetti now={now} start={66.9} count={50} />
      <ChapterTag now={now} at={63.1} label="WHY YOUR BRAIN STALLS" color={PURPLE} hold={3.2} />
    </Stage>
  );
};
