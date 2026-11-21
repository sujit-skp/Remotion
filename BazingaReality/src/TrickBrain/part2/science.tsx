// PART 2, sequences A–D (113.06 – 163.62): threat detected, escape & guilt, the cycle, work with it.
import React from "react";
import { interpolate } from "remotion";
import { BrainLab, DoodleField, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { ChapterTag, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery, StormCloud, Weight } from "../../ExtremeWealth/lib/props2";
import { HappyMeter, Sweat } from "../../ExtremeWealth/lib/props3";
import { Gears, Phone } from "../../ExtremeWealth/lib/props4";
import { Stopwatch } from "../../ExtremeWealth/lib/props5";
import { FeedbackLoop } from "../../ExtremeWealth/lib/props7";
import { FLOOR_Y, GREEN, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { DESK_TOP, HomeOffice } from "../lib/sets";
import { SparkleRing, TaskTower } from "../part1/props";
import { AMYG, Amygdala, Beanbag, BigBrain, FeedPhone, TaskCard } from "./props";

// A — "When you face a task that triggers even mildly negative feelings, like boredom, anxiety, or a vague
// sense of dread, your brain's salience network, featuring the ever-dramatic amygdala, flags it as a threat
// to be avoided."
const BB_X = 1060;
const BB_Y = 520;
const BB_S = 2.4;
export const A_Threat: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const arrive = ease(ramp(now, 114.0, 114.8));
  const intoBrain = ease(ramp(now, 121.0, 122.2));
  // The task card and its trail of feelings drift into the brain
  const gx = (1 - intoBrain) * 0 + intoBrain * 520;
  const gy = intoBrain * 120;
  const gs = 1 - 0.6 * intoBrain;
  const gOpacity = 1 - ramp(now, 121.8, 122.3);
  const ax = BB_X + AMYG[0] * BB_S;
  const ay = BB_Y + AMYG[1] * BB_S + 30;
  const siren = now >= 125.5;
  const alarm = ramp(now, 127.16, 127.4);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [113.06, 1, 960, 540],
          [121.2, 1, 960, 540],
          [122.6, 1.35, 1060, 470],
          [124.8, 1.35, 1060, 470],
          [125.8, 1.9, 1160, 600],
        ]}
        dx={shakeAt(now, 127.16, 8, 0.4)}
      >
        <BrainLab now={now} />
        <BigBrain x={BB_X} y={BB_Y} s={BB_S} lit={ramp(now, 122.24, 122.8)} alarm={alarm} now={now} spot={0.9 * (1 - ramp(now, 125.1, 125.4))} />
        <g opacity={gOpacity} transform={`translate(${gx} ${gy}) translate(330 450) scale(${gs}) translate(-330 -450)`}>
          <TaskCard x={-300 + 620 * arrive} y={300 + Math.sin(now * 2) * 8} s={1} rot={-5} />
          <Tag x={230} y={500} text="BOREDOM" size={48} color="#5b6472" scale={popAt(now, 117.72)} rotate={-4} />
          <Tag x={330} y={620} text="ANXIETY" size={48} color="#e8590c" scale={popAt(now, 118.33)} rotate={3} />
          <StormCloud x={250} y={790} s={0.55 * popAt(now, 120.63)} now={now} rain={false} label="DREAD" />
        </g>
        <Tag x={BB_X} y={150} text="SALIENCE NETWORK" size={52} color="#b8860b" scale={popAt(now, 122.81) * ramp(now, 125.0, 125.3, 1, 0)} rotate={-2} />
        <Amygdala
          x={ax}
          y={ay}
          s={0.9 * popAt(now, 125.16)}
          now={now}
          siren={siren}
          flag={popAt(now, 126.24)}
          leftArm={siren ? 150 + Math.sin(now * 14) * 12 : 30}
          rightArm={now > 126.24 ? 140 : 30}
        />
        <Tag x={ax - 230} y={ay - 70} text="AMYGDALA" size={40} color={RED} scale={popAt(now, 125.3)} rotate={-4} />
        <Title x={ax - 170} y={ay - 330} text="THREAT!" size={86} color={RED} scale={popAt(now, 127.16, 9)} rotate={-5} />
      </Shot>
    </Stage>
  );
};

// B — "It's registering the negative emotion and shoving you toward literally anything else that will bring
// relief. The problem is, that sweet, sweet relief from scrolling TikTok is temporary. It's quickly replaced
// by guilt and more stress, which makes the task loom even larger next time."
const BAG_X = 330;
export const B_Escape: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shove = 131.03;
  const slide = ease(ramp(now, shove, 132.3));
  const seated = now < shove || now >= 132.3;
  const heroX = 800 + (BAG_X - 800) * slide;
  const amyX = interpolate(now, [shove, 132.3, 134.5, 135.6], [1010, 640, 640, 1010], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const amyWalk = (now > shove && now < 132.3) || (now > 134.5 && now < 135.6);
  const relief = now < 133.79 ? 0.15 : now < 138.68 ? 0.15 + 0.8 * ease(ramp(now, 133.79, 135.4)) : 0.95 - 0.85 * ease(ramp(now, 138.68, 139.6));
  const meterOn = popAt(now, 133.6) * ramp(now, 140.4, 140.7, 1, 0);
  const guiltY = now < 141.03 ? -400 : interpolate(now, [141.03 - 0.35, 141.03], [-200, 905], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stressY = interpolate(now, [141.9 - 0.35, 141.9], [-200, FLOOR_Y], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sheets = 18 + 20 * ease(ramp(now, 143.4, 144.6));
  const scroll = (now - 137.3) * 520;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [128.98, 1.25, 860, 560],
          [131.0, 1.25, 860, 560],
          [132.4, 1.25, 700, 560],
          [137.2, 1.25, 760, 520],
          [139.8, 1.0, 960, 540],
          [143.0, 1.0, 960, 540],
          [144.4, 1.15, 1000, 470],
        ]}
        dx={shakeAt(now, 141.03, 10, 0.35) + shakeAt(now, 141.9, 10, 0.35)}
      >
        <HomeOffice lamp={false} iconsOrder={1}>
          <Beanbag x={BAG_X} />
          <TaskTower x={1510} y={DESK_TOP} s={0.85} sheets={sheets} sway={Math.sin(now * 2) * 0.5} />
          <Hero
            x={heroX}
            y={FLOOR_Y}
            scale={1.6}
            sitting={seated}
            facing={1}
            walkPhase={seated ? undefined : now * 14}
            expression={now < shove ? "worried" : now < 132.3 ? "shock" : now < 138.68 ? "happy" : now < 143.6 ? "sad" : "shock"}
            leftArm={now < shove ? -80 : seated ? 30 : 150}
            rightArm={now < shove ? 100 : seated && now < 139.6 ? 130 : seated ? 30 : 150}
            rightItem={seated && now >= 132.3 && now < 139.6 ? <Phone s={0.7} /> : undefined}
          />
          <Amygdala
            x={amyX}
            y={FLOOR_Y}
            s={1.3}
            now={now}
            siren={now >= 129.25 && now < 134.0}
            walkPhase={amyWalk ? now * 12 : undefined}
            leftArm={now > 130.9 && now < 132.4 ? 95 : now < 134.0 ? 150 + Math.sin(now * 14) * 10 : 30}
            rightArm={now < 134.0 ? 150 - Math.sin(now * 14) * 10 : 30}
            lookX={-1}
          />
          <HappyMeter x={720} y={360} s={0.8 * meterOn} value={relief} label="RELIEF" />
          <FeedPhone x={1060} y={420} s={0.7 * popAt(now, 137.38) * ramp(now, 139.5, 139.8, 1, 0)} scroll={scroll} id="b-feed" />
          <Weight x={BAG_X + 30} y={guiltY} s={0.75} label="GUILT" />
          <Weight x={BAG_X + 290} y={stressY} s={0.8} label="STRESS" />
          {now > 141.9 && <Sweat x={BAG_X + 70} y={520} s={1.2} />}
          <Title x={1300} y={220} text="2× BIGGER" size={70} color={RED} scale={popAt(now, 144.72)} rotate={-6} />
        </HomeOffice>
      </Shot>
    </Stage>
  );
};

// C — "A truly vicious, and truly effective, cycle. The good news is, you don't have to find more willpower.
// That's exhausting. You just need a better system."
const LOOP_X = 760;
const LOOP_Y = 540;
export const C_Cycle: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drawn = ramp(now, 146.05, 148.4);
  const a = now * 2.2 - Math.PI / 2;
  const unroll = ease(ramp(now, 154.35, 155.1));
  const drain = ease(ramp(now, 152.36, 153.5));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [146.01, 1.1, 900, 540],
          [151.0, 1.1, 900, 540],
          [152.0, 1.15, 1100, 520],
          [153.9, 1.15, 1100, 520],
          [154.8, 1.3, 1250, 600],
        ]}
      >
        <Gradient id="c-bg" top="#ffc9c9" bottom="#ff8787" />
        <DoodleField now={now} color={WHITE} symbols={["↻", "!", "~"]} opacity={0.3} seed="c2" />
        <Floor color="#f76707" stripe="#e8590c" />
        <FeedbackLoop x={LOOP_X} y={LOOP_Y} r={300} drawn={drawn} labels={["TASK", "BAD FEELING", "ESCAPE", "GUILT"]} />
        {drawn >= 1 && (
          <g transform={`translate(${LOOP_X + Math.cos(a) * 300} ${LOOP_Y + Math.sin(a) * 300}) rotate(${(a * 180) / Math.PI + 90})`}>
            <path d="M -26 14 L 0 -22 L 26 14 Z" fill={RED} strokeWidth={5} />
          </g>
        )}
        {/* the hero, running in circles inside the loop */}
        <Hero
          x={LOOP_X}
          y={LOOP_Y + 160}
          scale={0.95}
          facing={1}
          walkPhase={now * 14}
          expression={now < 152.3 ? "worried" : now < 153.74 ? "sad" : "happy"}
          leftArm={60}
          rightArm={60}
        />
        {now > 152.6 && now < 153.8 && <Sweat x={LOOP_X + 50} y={LOOP_Y - 200} s={1} />}
        <Tag x={1500} y={190} text="VICIOUS" size={52} color={RED} scale={popAt(now, 146.59)} rotate={-4} />
        <Tag x={1520} y={290} text="EFFECTIVE" size={52} color="#5f3dc4" scale={popAt(now, 147.93)} rotate={3} />
        <Battery x={1520} y={470} level={1 - 0.92 * drain} label="WILLPOWER" s={0.9 * popAt(now, 151.45)} />
        <Tag x={1520} y={650} text="EXHAUSTING" size={42} color="#5b6472" scale={popAt(now, 152.61) * ramp(now, 154.2, 154.5, 1, 0)} rotate={-3} />
        {/* the blueprint unrolls */}
        {unroll > 0 && (
          <g transform={`translate(1500 790) scale(${unroll} 1)`}>
            <rect x={-300} y={-150} width={600} height={300} rx={10} fill="#1f4f9e" strokeWidth={7} />
            <g stroke="#7aa7ec" strokeWidth={2} opacity={0.7}>
              {[-240, -180, -120, -60, 0, 60, 120, 180, 240].map((gx) => (
                <path key={gx} d={`M ${gx} -150 L ${gx} 150`} />
              ))}
              {[-100, -50, 0, 50, 100].map((gy) => (
                <path key={gy} d={`M -300 ${gy} L 300 ${gy}`} />
              ))}
            </g>
            <circle cx={-190} cy={40} r={60} stroke={WHITE} strokeWidth={5} strokeDasharray="12 8" />
            <rect x={-80} y={0} width={160} height={90} stroke={WHITE} strokeWidth={5} />
            <path d="M 110 90 L 230 90 L 170 -10 Z" stroke={WHITE} strokeWidth={5} />
            <rect x={-310} y={-160} width={22} height={320} rx={10} fill="#163a78" strokeWidth={6} />
            <rect x={288} y={-160} width={22} height={320} rx={10} fill="#163a78" strokeWidth={6} />
          </g>
        )}
        <Title x={1500} y={700} text="BETTER SYSTEM" size={64} color={WHITE} scale={popAt(now, 154.74)} rotate={-2} />
        <SparkleRing x={1500} y={790} r={330} now={now} opacity={ramp(now, 154.74, 155.0)} n={5} color="#ffe066" />
      </Shot>
    </Stage>
  );
};

// D — "We're going to work with your brain's programming, not against it. Let's get into the hacks.
// Trick number one: the Two-Minute Gateway."
export const D_WorkWith: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ease(ramp(now, 156.0, 157.4));
  const heroX = 470 + (700 - 470) * walk;
  const brainX = 1420 + (1165 - 1420) * walk;
  const walking = now > 156.0 && now < 157.4;
  const shake = now > 157.5 && now < 159.4 ? Math.sin(now * 16) * 7 : 0;
  const shaking = now > 157.45;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [155.93, 1.05, 960, 560],
          [157.5, 1.3, 940, 600],
          [160.5, 1.3, 940, 600],
          [161.3, 1.05, 960, 540],
        ]}
      >
        <Gradient id="d2-bg" top="#d3f9d8" bottom="#8ce99a" />
        <DoodleField now={now} color={WHITE} symbols={["⚙", "+", "♥"]} opacity={0.35} seed="d2" />
        <Floor color="#51cf66" stripe="#40c057" />
        <Hero
          x={heroX}
          y={FLOOR_Y}
          scale={1.6}
          facing={1}
          walkPhase={walking ? now * 9 : undefined}
          expression={shaking ? "grin" : "happy"}
          rightArm={shaking ? 75 + shake : 30}
          leftArm={now > 162.0 ? 150 : 30}
        />
        <Brain
          x={brainX}
          y={FLOOR_Y}
          scale={1.3}
          mood={shaking ? "happy" : "neutral"}
          walkPhase={walking ? now * 9 : undefined}
          leftArm={shaking ? 114 - shake : 30}
          rightArm={now > 162.0 ? 150 : 30}
          lookX={-1}
        />
        <Gears x={930} y={300} now={now} s={0.6 * popAt(now, 159.52) * ramp(now, 161.6, 161.9, 1, 0)} speed={1.5} color="#ffd43b" />
        <Stopwatch x={930} y={330} s={0.85 * popAt(now, 162.02)} t={ramp(now, 162.2, 163.6) * 0.5} label="2:00" />
        <SparkleRing x={930} y={330} r={170} now={now} opacity={ramp(now, 162.47, 162.7)} n={5} color={GREEN} />
      </Shot>
      <ChapterTag now={now} at={160.91} label="TRICK #1: THE 2-MINUTE GATEWAY" color={GREEN} hold={2.5} />
    </Stage>
  );
};
