// PART 5, sequences D–E (8:12.9 – 8:43.3): the brain comes back online, then do-nothing time and boredom
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Sparkle, Stage, Stamp } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery, Lightbulb } from "../../ExtremeWealth/lib/props2";
import { Dumbbell } from "../../ExtremeWealth/lib/props4";
import { Armchair } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, GREEN, PURPLE, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { GradCap } from "../../WhenYouDie/lib/props3";
import { Hero } from "../lib/cast";
import { Beanbag, Laptop, Marker, ThoughtPuff, WeekPlanner, Zzz, brainHand, headOf } from "./props";

const STARS: readonly [number, number][] = [
  [140, 120],
  [520, 80],
  [760, 210],
  [1680, 110],
  [1840, 300],
  [1010, 70],
  [300, 320],
  [1560, 250],
];

// Forehead "lights" of the prefrontal cortex, in Brain-local units
const PFC: readonly [number, number][] = [
  [-92, -262],
  [-48, -284],
  [0, -292],
  [48, -284],
  [92, -262],
];

// D — "True recovery lets the smart part of your brain, the prefrontal cortex, come back online stronger.
// It's the intellectual excuse for a nap."
export const D_Online: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const BX = 1250;
  const BS = 2.0;
  const online = ramp(now, 498.36, 499.0);
  const flex = now > 499.24;
  const pump = flex ? Math.sin(now * 7) * 12 : 0;
  const arm = flex ? 150 + pump : 35;
  const HX = 420;
  const head = headOf(HX, FLOOR_Y, 1.6, true);
  const hands = [-1, 1].map((s) => brainHand(BX, FLOOR_Y, BS, s as 1 | -1, arm));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [492.94, 1, 960, 540],
          [494.4, 1, 960, 540],
          [495.3, 1.3, 1230, 470],
          [500.3, 1.3, 1230, 470],
          [501.2, 1.3, 680, 560],
        ]}
      >
        <Gradient id="tb5d-bg" top="#2b2f6e" bottom="#6b4bb0" />
        {STARS.map(([x, y], i) => (
          <Sparkle key={i} x={x} y={y} size={18} now={now} phase={i * 1.7} color="#fff3a0" />
        ))}
        <circle cx={1700} cy={180} r={70} fill="#fff3c4" stroke="none" />
        <circle cx={1730} cy={160} r={62} fill="#2f3577" stroke="none" />
        <Floor color="#4a3a8a" stripe="#3e2f78" />
        {/* napping in the armchair, recharging */}
        <Armchair x={HX} s={0.85} />
        <Hero x={HX} y={FLOOR_Y} scale={1.6} sitting expression="asleep" leftArm={20} rightArm={20} />
        <Zzz x={head.x + 95} y={head.y - 60} now={now} />
        <GradCap x={head.x} y={head.y - head.r - 22} s={0.7 * popAt(now, 501.01)} />
        <Battery x={HX} y={330} s={0.55 * popAt(now, 493.64) * ramp(now, 500.4, 500.7, 1, 0)} level={ramp(now, 493.7, 499.5, 0.15, 1)} />
        <Tag x={HX} y={220} text="TRUE RECOVERY" size={48} color={PURPLE} scale={popAt(now, 493.4) * ramp(now, 500.4, 500.7, 1, 0)} rotate={-3} />
        <Tag x={HX + 40} y={300} text="EXCUSE FOR A NAP" size={48} color="#c2185b" scale={popAt(now, 501.67)} rotate={-3} />
        {/* the brain coming back online */}
        <Brain x={BX} y={FLOOR_Y} scale={BS} mood={online > 0.5 ? "happy" : now > 496.4 ? "neutral" : "sad"} drain={0.75 * (1 - online)} leftArm={arm} rightArm={arm} />
        <ellipse cx={BX} cy={FLOOR_Y - 268 * BS} rx={100 * BS} ry={34 * BS} fill="#ffe066" stroke="none" opacity={popAt(now, 494.62) * (0.16 + 0.08 * Math.sin(now * 5) + 0.25 * online)} />
        {PFC.map(([px, py], i) => {
          const on = ramp(now, 498.36 + i * 0.12, 498.5 + i * 0.12);
          return (
            <g key={px}>
              {on > 0 && <circle cx={BX + px * BS} cy={FLOOR_Y + py * BS} r={34} fill="#fff3a0" opacity={0.6 * on} stroke="none" />}
              <circle cx={BX + px * BS} cy={FLOOR_Y + py * BS} r={15} fill={on > 0.5 ? GOLD : "#5a5470"} strokeWidth={4} />
            </g>
          );
        })}
        {flex &&
          hands.map((h, i) => (
            <g key={i} transform={`translate(${h.x} ${h.y}) rotate(90)`}>
              <Dumbbell s={0.75 * popAt(now, 499.24)} />
            </g>
          ))}
        {flex && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={BX - 330 + i * 220} y={300 + (i % 2) * 70} size={30} now={now} phase={i} color={WHITE} />)}
        <Tag x={BX} y={230} text="PREFRONTAL CORTEX" size={50} color={PURPLE} scale={popAt(now, 496.49)} rotate={-2} />
        <Tag x={BX + 360} y={330} text="ONLINE" size={46} color={GREEN} scale={popAt(now, 498.67)} rotate={4} />
      </Shot>
    </Stage>
  );
};

// E — "Here's how to practice strategic laziness. Schedule 'do-nothing' time. Put it in your calendar. This is time where
// your only job is to not be productive. Nap, stare at a wall, let your mind wander. Allowing for boredom can actually make
// focused work feel more novel and engaging later."
export const E_DoNothing: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walkIn = ease(ramp(now, 503.3, 505.2));
  const walkBack = ease(ramp(now, 512.85, 513.7));
  const seated = now >= 513.8;
  const HX = now < 512.85 ? -150 + (1000 - -150) * walkIn : 1000 + (600 - 1000) * walkBack;
  const walking = (now > 503.3 && now < 505.2) || (now > 512.85 && now < 513.7);
  const writing = now > 506.2 && now < 508.2;
  const scribble = writing ? Math.sin(now * 20) * 6 : 0;
  const HY = seated ? FLOOR_Y - 30 + -Math.abs(Math.sin((now - 513.8) * 9)) * ramp(now, 513.8, 514.3, 30, 0) : FLOOR_Y;
  const head = headOf(HX, HY, 1.7, seated);
  const working = now > 519.57;
  const yawn = now > 518.0 && now < 518.7;
  const expression = working
    ? "happy"
    : yawn
      ? "shock"
      : seated
        ? now < 514.4
          ? "asleep"
          : "neutral"
        : now > 508.9 && now < 512.8
          ? "smug"
          : "happy";
  const typing = working ? Math.sin(now * 18) * 6 : 0;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [503.25, 1, 960, 540],
          [505.8, 1, 960, 540],
          [506.5, 1.35, 1200, 430],
          [512.8, 1.35, 1200, 430],
          [513.7, 1.1, 820, 540],
          [517.0, 1.1, 820, 540],
          [517.9, 1.4, 720, 540],
        ]}
      >
        <Gradient id="tb5e-bg" top="#9ef0d0" bottom="#e8fff6" />
        <Floor color="#7fcfae" stripe="#6cbd9c" />
        <WeekPlanner block={ramp(now, 506.5, 507.75)} pinned={popAt(now, 509.13)} />
        <Tag x={1270} y={705} text="YOUR ONLY JOB" size={46} color={PURPLE} scale={popAt(now, 511.13) * ramp(now, 513.0, 513.3, 1, 0)} rotate={-2} />
        <Stamp now={now} at={512.17} x={1560} y={420} text={"NOT\nPRODUCTIVE"} size={58} rotate={-8} />
        <Beanbag x={600} s={0.9 * popAt(now, 513.2)} squash={seated ? ramp(now, 513.8, 514.0) * ramp(now, 514.0, 514.4, 1, 0.4) : 0} />
        <Hero
          x={HX}
          y={HY}
          scale={1.7}
          sitting={seated}
          facing={now > 512.85 && now < 513.8 ? -1 : 1}
          walkPhase={walking ? now * 9 : undefined}
          expression={expression}
          leftArm={working ? 70 + typing : seated ? 25 : 30}
          rightArm={writing ? 115 + scribble : working ? 70 - typing : now > 508.9 && now < 510.5 ? 160 : 30}
          rightItem={writing || (now > 505.8 && now < 508.9) ? <Marker /> : undefined}
        />
        <Zzz x={head.x + 60} y={head.y - 70} now={now} s={now > 513.83 && now < 514.4 ? 1 : 0} />
        {[0, 1, 2].map((i) => {
          const born = 515.63 + i * 0.35;
          const drift = Math.max(0, now - born);
          return (
            <ThoughtPuff
              key={i}
              x={head.x - 130 + i * 130 - drift * 10}
              y={head.y - 170 - (i % 2) * 40 - drift * 35}
              s={0.95 * popAt(now, born) * ramp(now, 517.3, 517.7, 1, 0)}
              kind={i as 0 | 1 | 2}
            />
          );
        })}
        <Tag x={head.x + 20} y={300} text="BOREDOM" size={50} color="#6b7a8f" scale={popAt(now, 517.88) * ramp(now, 519.1, 519.35, 1, 0)} rotate={-3} />
        <Lightbulb x={head.x} y={330} s={0.6 * popAt(now, 519.3)} on={1} />
        <Laptop x={head.x + 95} y={HY - 95} s={0.8 * popAt(now, 519.57)} />
        {working && [0, 1, 2].map((i) => <Sparkle key={i} x={head.x + 10 + i * 110} y={680 - (i % 2) * 60} size={26} now={now} phase={i} color={GOLD} />)}
        <Tag x={head.x - 300} y={400} text="NOVEL" size={56} color={GOLD} scale={popAt(now, 521.17)} rotate={-4} />
        <Tag x={head.x - 300} y={510} text="ENGAGING" size={56} color="#1f63c6" scale={popAt(now, 521.88)} rotate={3} />
      </Shot>
    </Stage>
  );
};
