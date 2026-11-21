// PART 3 (v2), sequences E–G (4:03.0 – 4:36.1): the hedonic treadmill, the thermostat, the new number,
// the house and the jet. One continuous set per sequence.
import React from "react";
import { interpolateColors } from "remotion";
import { Suburb } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { House, Tag } from "../../ExtremeWealth/lib/props";
import { Calendar, CashBrick, StormCloud } from "../../ExtremeWealth/lib/props2";
import { ACUnit, FastForward, FlyingBus, GiantCheck, HappyMeter, Jet, Rainbow, Snowflakes, Thermostat, Treadmill } from "../../ExtremeWealth/lib/props3";
import { GOLD, GREEN, PURPLE, RED, SceneProps, WHITE, FLOOR_Y, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { GymWall, Poof, Room, Wash, Zzz } from "../lib/p3-props";

// E — "Brickman called this the hedonic treadmill. Your brain has a happiness setpoint, a kind of thermostat,
// and no matter what you throw at it, jackpot or tragedy, it slowly drags you back to that setting."
export const E_Treadmill: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hitUp = 250.4;
  const hitDown = 251.05;
  const up = now < hitUp ? 0 : 0.42 * Math.exp(-(now - hitUp) * 1.15);
  const down = now < hitDown ? 0 : 0.44 * Math.exp(-(now - hitDown) * 1.15);
  const value = 0.5 + up - down;
  const brickX = ramp(now, 250.05, hitUp, -200, 1420);
  const cloudX = ramp(now, 250.7, hitDown, 2250, 1790);
  const tagsOut = ramp(now, 251.9, 252.2, 1, 0);
  const mood = up > down + 0.05 ? "happy" : down > up + 0.05 ? "worried" : "neutral";
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [243.0, 1.4, 620, 560],
          [245.7, 1.4, 620, 560],
          [246.6, 1.2, 1200, 540],
          [247.9, 1.2, 1200, 540],
          [248.8, 1, 960, 540],
          [252.0, 1, 960, 540],
          [253.9, 1.1, 1100, 520],
        ]}
      >
        <GymWall />
        <Treadmill x={600} s={1.3} now={now} />
        <Everyman x={560} y={FLOOR_Y - 88} scale={1.6} walkPhase={now * 14} expression="worried" leftArm={40} rightArm={40} />
        <Brain x={1130} y={FLOOR_Y} scale={1.2 * popAt(now, 245.95)} mood={mood} rightArm={now > 246.4 && now < 248 ? 110 : 35} lookX={0.6} />
        <Thermostat x={1600} y={430} value={value} setpoint={now > 246.55 ? 0.5 : undefined} s={0.9 * popAt(now, 246.35)} />
        <Tag x={1600} y={700} text="HAPPINESS SETPOINT" size={46} color={GREEN} scale={popAt(now, 246.6)} />
        <Tag x={1600} y={170} text="a kind of thermostat" size={44} scale={popAt(now, 247.1) * ramp(now, 248.4, 248.7, 1, 0)} />
        {now > 250.05 && now < hitUp + 0.05 && <CashBrick x={brickX} y={430} s={1.4} />}
        <Tag x={1150} y={200} text="JACKPOT!" size={50} color={GREEN} scale={popAt(now, hitUp) * tagsOut} rotate={-4} />
        {now > 250.7 && now < 252.4 && (
          <g opacity={ramp(now, 252.0, 252.4, 1, 0)}>
            <StormCloud x={cloudX} y={150} s={0.5} now={now} />
          </g>
        )}
        <Tag x={1480} y={110} text="TRAGEDY" size={50} color={RED} scale={popAt(now, hitDown) * tagsOut} rotate={3} />
      </Shot>
      <Title x={960} y={120} text="THE HEDONIC TREADMILL" size={88} color={WHITE} scale={popAt(now, 244.4)} opacity={ramp(now, 245.6, 245.9, 1, 0)} />
      <Title x={960} y={150} text="…DRAGGED BACK" size={84} color={WHITE} scale={popAt(now, 252.3)} />
    </Stage>
  );
};

// F — "The thermostat is ruthless. Win the lottery, and your brain just turns the air conditioning on.
// So money does make you happy, but only until your brain gets used to the new number, which happens faster than you'd believe."
export const F_NewNumber: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const win = now >= 255.9 && now < 257.8;
  const cold = ramp(now, 257.85, 258.2) * ramp(now, 259.2, 259.7, 1, 0);
  const shiver = cold > 0.3 ? Math.sin(now * 55) * 5 : 0;
  const rich = now >= 259.35 && now < 263.6;
  const jump = win ? Math.abs(Math.sin((now - 255.9) * 5.5)) * 36 : rich ? Math.abs(Math.sin((now - 259.35) * 5)) * 26 : 0;
  const drop = ease(ramp(now, 263.6, 265.2));
  const meter = now < 259.4 ? 0.5 : 0.5 + 0.42 * ease(ramp(now, 259.4, 260.3)) - 0.42 * drop;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [253.9, 1.5, 1360, 460],
          [255.6, 1.5, 1360, 460],
          [256.4, 1, 960, 540],
          [257.7, 1, 960, 540],
          [258.4, 1.15, 900, 480],
          [259.2, 1.15, 900, 480],
          [259.9, 1, 960, 540],
        ]}
      >
        <Room id="ew2p3-pink" top="#fff0f6" bottom="#ffd8e8" floor="#e8b4c8" stripe="#d9a0b8" />
        <Thermostat x={1520} y={400} value={0.5 + Math.sin(now * 3) * 0.01} setpoint={0.5} angry s={0.85 * popAt(now, 254.1)} />
        <Tag x={1520} y={660} text="RUTHLESS" size={56} color={RED} scale={popAt(now, 254.95) * ramp(now, 259.0, 259.3, 1, 0)} rotate={-3} />
        <ACUnit x={560} y={180} s={0.9 * popAt(now, 256.75)} on={cold > 0} now={now} />
        {rich &&
          new Array(9).fill(true).map((_, i) => <CashBrick key={i} x={170 + i * 190} y={((now - 259.35) * 520 + i * 137) % 1000 - 60} s={0.6} />)}
        <Figure
          x={560 + shiver}
          y={FLOOR_Y - jump}
          scale={1.65}
          shirt={GREEN}
          expression={cold > 0.3 ? "worried" : win || (rich && drop < 0.4) ? "grin" : drop > 0.5 ? "neutral" : "happy"}
          leftArm={win || (rich && drop < 0.4) ? 150 : 30}
          rightArm={win || (rich && drop < 0.4) ? 150 : 30}
          crossedArms={cold > 0.3}
        />
        <GiantCheck x={1000} y={640} s={0.55 * popAt(now, 256.1)} />
        <Stamp now={now} at={262.9} x={1000} y={640} text="NEW NORMAL" size={40} color={PURPLE} rotate={8} />
        <HappyMeter x={1520} y={820} value={meter} baseline={0.5} s={0.85 * popAt(now, 259.4)} />
        <FastForward x={1040} y={330} s={0.9 * popAt(now, 264.3)} />
        <Tag x={1040} y={460} text="faster than you'd believe" size={42} color={RED} scale={popAt(now, 264.55)} />
        <Wash color="#bfe6ff" opacity={0.3 * cold} />
      </Shot>
      {cold > 0 && (
        <g opacity={cold}>
          <Snowflakes now={now} start={257.9} count={20} />
        </g>
      )}
    </Stage>
  );
};

// G — "A new house feels like magic for a few weeks, then it's just the place where you sleep.
// A private jet feels like a miracle on the first flight, then it's just a very expensive bus."
export const G_HouseJet: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const magic = ramp(now, 266.5, 266.9) * ramp(now, 268.95, 269.4, 1, 0);
  const cheer = now >= 266.4 && now < 268.95;
  const sleepy = now >= 269.0 && now < 270.9;
  const jetIn = ease(ramp(now, 270.95, 271.8));
  const bus = now >= 274.15;
  const jx = -500 + (1100 + 500) * jetIn + (bus ? 0 : Math.sin(now * 1.3) * 12);
  const jy = 300 + Math.sin(now * 2) * 10;
  const houseColor = interpolateColors(ramp(now, 269.0, 269.6), [0, 1], ["#ffd84d", "#d8cda8"]);
  const lookUp = now >= 271.2;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [265.8, 1.25, 1000, 600],
          [268.9, 1.25, 1000, 600],
          [269.7, 1.4, 700, 560],
          [270.5, 1.4, 700, 560],
          [271.3, 1.3, 1100, 335],
        ]}
      >
        <Suburb now={now} />
        <Rainbow x={1300} y={FLOOR_Y - 120} r={560} opacity={magic} />
        <House x={1300} scale={0.9} big color={houseColor} />
        {magic > 0 && [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={1010 + i * 145} y={330 + (i % 2) * 150} size={30} now={now} phase={i} color={GOLD} />)}
        <Tag x={1300} y={330} text="MAGIC!" size={56} color={PURPLE} scale={popAt(now, 267.3) * magic} rotate={-3} />
        <g opacity={ramp(now, 269.3, 269.6, 1, 0)}>
          <Calendar x={200} y={250} s={0.8 * popAt(now, 267.95)} text="+3" sub="weeks later" />
        </g>
        <Everyman
          x={560}
          y={FLOOR_Y - (cheer ? Math.abs(Math.sin((now - 266.4) * 5)) * 26 : 0)}
          scale={1.7}
          expression={cheer ? "grin" : sleepy ? (now > 269.9 ? "asleep" : "neutral") : bus ? "neutral" : lookUp ? "happy" : "neutral"}
          leftArm={cheer ? 150 : 30}
          rightArm={cheer ? 150 : lookUp && !bus ? 160 : 30}
        />
        <Zzz x={660} y={380} now={now} opacity={ramp(now, 269.9, 270.1) * ramp(now, 270.8, 271.1, 1, 0)} />
        <Tag x={700} y={250} text="…just where you sleep" size={46} scale={popAt(now, 269.8) * ramp(now, 270.5, 270.8, 1, 0)} />
        {!bus && jetIn > 0 && <Jet x={jx} y={jy} s={0.75} now={now} />}
        {!bus && now > 271.9 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={800 + i * 200} y={170 + (i % 2) * 280} size={30} now={now} phase={i} color={GOLD} />)}
        {bus && <FlyingBus x={jx} y={jy} s={0.8 * popAt(now, 274.15, 10)} now={now} />}
        <Poof x={1100} y={300} s={1.1} t={ramp(now, 274.05, 274.75)} />
      </Shot>
      <Title x={960} y={110} text="A MIRACLE!" size={100} color={GOLD} scale={popAt(now, 271.95)} opacity={ramp(now, 273.8, 274.1, 1, 0)} />
      <Tag x={960} y={930} text="…a very expensive bus" size={56} scale={popAt(now, 274.8)} />
    </Stage>
  );
};
