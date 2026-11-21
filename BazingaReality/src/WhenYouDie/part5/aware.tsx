// PART 5, sequences A–B (8:04.0 – 8:37.1): 9. THE AWARE STUDY
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { ChapterTag, Cloud, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Lightbulb, WallClock } from "../../ExtremeWealth/lib/props2";
import { FLOOR_Y, GOLD, H, RED, SceneProps, W, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot } from "../lib/camera";
import { HeartMonitor } from "../lib/hospital";
import { StageIcon } from "../lib/icons";
import { Glow, Soul } from "../lib/spirit";

const SURVIVORS = ["#ff8a3d", "#9b59d0", "#2f9e44", "#ff6fa1", "#f5b700", "#4aa3a0", "#1f63c6", "#b0413e", "#8a8f98", "#51cf66"];

// A — "Doctor Sam Parnia, who leads the AWARE studies on cardiac arrest, has found that a small percentage of survivors
// report memories and awareness from when they were clinically unresponsive. His team has also detected spikes of brain
// wave activity, like gamma waves, deep into CPR, sometimes up to an hour in. These signals could be markers of lucid
// thought, suggesting consciousness might be more resilient than we think."
export const A_Aware: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const part1 = ramp(now, 494.4, 494.9, 1, 0);
  const part2 = ramp(now, 494.6, 495.1) * ramp(now, 502.6, 503.0, 1, 0);
  const part3 = ramp(now, 502.8, 503.3);
  const minutes = Math.round(ramp(now, 500.6, 502.0, 5, 60));
  const spikes = [496.3, 496.9, 497.5, 498.4, 499.1, 499.8, 500.6, 501.4, 502.2, 503.0, 503.8, 504.6, 505.4, 506.2, 507.0, 507.8];
  return (
    <Stage>
      <Gradient id="p5a-bg" top="#d8f3e6" bottom="#a9dcc6" />
      <Floor color="#7fb8a0" />
      <Scientist x={260} y={FLOOR_Y} scale={1.7} shirt="#2f9e44" expression="happy" talking={now > 484.2 && now < 487.2} rightArm={now > 488.6 && now < 494 ? 110 : 40} />
      <Tag x={260} y={220} text="DR. SAM PARNIA" size={52} color="#2f9e44" scale={popAt(now, 484.4)} rotate={-3} />
      {/* The study and its survivors */}
      <g opacity={part1}>
        <Tag x={1000} y={130} text="AWARE STUDY" size={60} color="#1f63c6" scale={popAt(now, 485.8)} rotate={2} />
        <Tag x={1000} y={240} text="cardiac arrest" size={46} color={RED} scale={popAt(now, 486.7)} rotate={-2} />
        {SURVIVORS.map((c, i) => {
          const lit = i === 3 || i === 7;
          const x = 640 + i * 125;
          return (
            <g key={c}>
              {lit && <Glow id={`p5a-g${i}`} x={x} y={FLOOR_Y - 220} r={200 * ramp(now, 489.1, 489.6)} color="#fff1a8" />}
              <Figure x={x} y={FLOOR_Y} scale={0.95 * popAt(now, 488.9 + i * 0.05)} shirt={c} hair={i % 3 === 1 ? "long" : i % 3 === 2 ? "short" : "none"} hairColor="#5a3a22" expression={lit && now > 490.8 ? "shock" : "neutral"} blinkOffset={i * 11} />
              {lit && (
                <>
                  <Cloud x={x} y={430} scale={0.42 * popAt(now, 490.8)} />
                  <StageIcon stage={i === 3 ? "body" : "light"} x={x} y={430} s={0.45 * popAt(now, 491.0)} />
                </>
              )}
            </g>
          );
        })}
        <Tag x={1200} y={980} text="a small percentage remember" size={46} color="#b8860b" scale={popAt(now, 489.3)} rotate={2} />
      </g>
      {/* Brain-wave spikes, deep into CPR */}
      <g opacity={part2}>
        <HeartMonitor x={1060} s={1.1} now={now} label="BRAIN WAVES" flatAt={0} bpm="" spikes={spikes} />
        <Tag x={1060} y={110} text="GAMMA SPIKES" size={56} color="#7b4bd6" scale={popAt(now, 498.4)} rotate={-2} />
        <WallClock x={1650} y={430} r={120 * popAt(now, 500.0)} hour={0} minute={minutes} />
        <Tag x={1650} y={620} text={`${minutes} min of CPR`} size={46} color={RED} scale={popAt(now, 500.2)} rotate={3} />
      </g>
      {/* Lucid thought — a resilient consciousness */}
      <g opacity={part3}>
        <Lightbulb x={1060} y={250} s={1.3 * popAt(now, 504.4)} on={1} />
        <Glow id="p5a-bulb" x={1060} y={250} r={200 * ramp(now, 504.4, 504.9)} color="#fff1a8" />
        <Tag x={1060} y={80} text="LUCID THOUGHT?" size={52} color="#b8860b" scale={popAt(now, 504.5)} rotate={2} />
        <Brain x={1560} y={FLOOR_Y} scale={1.3 * popAt(now, 505.9)} mood="happy" leftArm={170} rightArm={170} />
        <Title x={1560} y={330} text="RESILIENT" size={90} color="#2f9e44" scale={popAt(now, 507.2, 10)} rotate={-4} />
      </g>
      <ChapterTag now={now} at={484.1} label="9. THE AWARE STUDY" color="#2f9e44" hold={3.2} />
    </Stage>
  );
};

// B — "This research doesn't prove consciousness survives death, but it does suggest the line between life and death is
// far blurrier than we ever imagined."
export const B_Blurry: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const blur = ramp(now, 514.9, 516.2);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [508.9, 1, 960, 540],
          [513.2, 1, 960, 540],
          [514.8, 1.25, 960, 560],
          [517.06, 1.3, 960, 560],
        ]}
      >
        <defs>
          <linearGradient id="p5b-split" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#aee3ff" />
            <stop offset={`${50 - 25 * blur}%`} stopColor="#aee3ff" />
            <stop offset={`${50 + 25 * blur}%`} stopColor="#1b1446" />
            <stop offset="100%" stopColor="#1b1446" />
          </linearGradient>
          <filter id="p5b-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={2 + 60 * blur} />
          </filter>
        </defs>
        <rect x={-80} y={-80} width={W + 160} height={H + 160} fill="url(#p5b-split)" stroke="none" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Sparkle key={i} x={1100 + i * 110} y={120 + (i * 97) % 700} size={9} now={now} phase={i} />
        ))}
        <rect x={948} y={-80} width={24} height={H + 160} fill={GOLD} stroke="none" filter="url(#p5b-soft)" opacity={1 - 0.4 * blur} />
        <Title x={560} y={300} text="LIFE" size={110} color="#2f9e44" scale={popAt(now, 513.9)} />
        <Title x={1360} y={300} text="DEATH" size={110} color="#c9c1e6" scale={popAt(now, 514.3)} />
        <Soul id="p5b-soul" x={960} y={FLOOR_Y} scale={1.4} expression={blur > 0.5 ? "shock" : "neutral"} glow={0.8} />
      </Shot>
      <Tag x={W / 2} y={980} text="FAR BLURRIER" size={56} color="#7b4bd6" scale={popAt(now, 515.3)} rotate={-2} />
      <g opacity={ramp(now, 512.8, 513.2, 1, 0)}>
        <Stamp now={now} at={510.1} x={960} y={440} text="NOT PROOF" size={90} />
      </g>
    </Stage>
  );
};
