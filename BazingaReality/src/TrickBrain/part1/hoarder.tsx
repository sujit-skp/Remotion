// PART 1, sequences G–H (70.54 – 113.06): the energy hoarder (savanna → living room) and the negotiation.
import React from "react";
import { interpolate } from "remotion";
import { Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Stage } from "../../ExtremeWealth/lib/draw";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery } from "../../ExtremeWealth/lib/props2";
import { Bug, Rock } from "../../ExtremeWealth/lib/props6";
import { Savanna } from "../../ExtremeWealth/lib/props7";
import { FLOOR_Y, GREEN, RED, SceneProps, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { Berry, CakeSlice, Check, Club, Doorway, HeroAs, LivingRoom, NamePlate, Plate, Pointer, Poof, SaberTiger, SoggyBroccoli, TaxMonster } from "./props";

// G — "It has a very strong bias towards conserving energy. This lovely feature goes back to our evolutionary
// past, where saving a calorie meant you didn't die. That ancient wiring is still humming away, but instead
// of helping you avoid saber-toothed tigers, it's helping you avoid your tax return. Which, to be fair, can
// feel just as threatening."
const SEAM = 1960;
const CAVE_X = 700;
const CORNER = 3250;
export const G_EnergyHoarder: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flee = 85.75;
  const running = now >= flee;
  const runX = interpolate(now, [flee, 86.9, 88.4], [CAVE_X, SEAM, CORNER], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const moving = now > flee && now < 88.4;
  const modern = runX >= SEAM;
  const tigerX = interpolate(now, [85.3, 87.0], [-450, 1640], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tigerRun = now > 85.3 && now < 87.0;
  const taxPop = 87.91;
  const taxX = interpolate(now, [88.2, 89.2], [2500, 2880], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const roarAt = 91.08;
  const roar = now > roarAt ? Math.abs(Math.sin((now - roarAt) * 5)) * ramp(now, roarAt, roarAt + 0.2) : 0;
  const berry = now >= 79.0 && now < 82.0;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [70.54, 1.25, 780, 560],
          [80.9, 1.25, 780, 560],
          [83.6, 1.0, 960, 540],
          [85.6, 1.0, 960, 540],
          [86.4, 1.0, 1500, 540],
          [87.6, 1.0, 2700, 540],
          [89.0, 1.0, 2900, 540],
          [90.6, 1.3, 3000, 560],
        ]}
        dx={shakeAt(now, roarAt, 10, 0.6)}
      >
        <Savanna now={now} />
        <LivingRoom x0={SEAM + 40} />
        <Rock x={CAVE_X} s={1.5} />
        {/* the tiger chases the caveman, then stops at the doorway, puzzled */}
        <SaberTiger x={tigerX} y={FLOOR_Y} s={0.95} run={tigerRun ? now * 14 : undefined} sit={now >= 87.0} roar={tigerRun ? 1 : 0} />
        {!running ? (
          <HeroAs
            x={CAVE_X}
            y={FLOOR_Y}
            scale={1.6}
            sitting
            facing={1}
            shirt="#c98a4b"
            expression={now < 72.9 ? "blissful" : now < 79.0 ? "happy" : now < 80.5 ? "worried" : now < 84.5 ? "happy" : "shock"}
            leftArm={berry ? 40 : 20}
            rightArm={berry ? 150 : 70}
            leftItem={<Club s={0.6} />}
            rightItem={berry ? <Berry s={0.8} /> : undefined}
          />
        ) : modern ? (
          <Hero
            x={runX}
            y={FLOOR_Y}
            scale={1.6}
            facing={now < 88.4 ? 1 : -1}
            expression="shock"
            walkPhase={moving ? now * 16 : undefined}
            leftArm={moving ? 60 : 150}
            rightArm={moving ? 60 : 150}
          />
        ) : (
          <HeroAs x={runX} y={FLOOR_Y} scale={1.6} facing={1} shirt="#c98a4b" expression="shock" walkPhase={now * 16} leftArm={60} rightArm={150} leftItem={<Club s={0.6} />} />
        )}
        <Doorway x={SEAM} />
        <Poof x={SEAM + 40} y={720} now={now} at={86.9} r={100} />
        {/* conserving energy … saving a calorie meant you didn't die */}
        <Battery x={CAVE_X} y={330} level={0.95} label="ENERGY" s={popAt(now, 72.97) * ramp(now, 78.4, 78.7, 1, 0)} />
        <Tag x={1180} y={200} text="THE STONE AGE" size={50} color="#8a5a3c" scale={popAt(now, 76.84) * ramp(now, 82.0, 82.3, 1, 0)} rotate={-3} />
        <Tag x={1020} y={470} text="1 CALORIE" size={46} color={RED} scale={popAt(now, 79.45) * ramp(now, 81.8, 82.1, 1, 0)} rotate={3} />
        <Check x={CAVE_X - 120} y={330} s={popAt(now, 80.6) * ramp(now, 81.8, 82.1, 1, 0)} />
        <Tag x={CAVE_X + 90} y={330} text="ALIVE!" size={50} color={GREEN} scale={popAt(now, 80.7) * ramp(now, 81.8, 82.1, 1, 0)} />
        {/* the modern threat */}
        <TaxMonster x={taxX} y={FLOOR_Y} s={1.05 * popAt(now, taxPop, 10)} now={now} walkPhase={now > 88.2 && now < 89.2 ? now * 12 : undefined} roar={roar} />
      </Shot>
    </Stage>
  );
};

// H — "Think of it this way: your brain is in a constant, dramatic negotiation. On one side, you have instant
// gratification: a delicious slice of cake. On the other, your important task: a plate of soggy broccoli.
// We know which one is good for us in the long run, but the cake is right here, right now.
// Here's the science, made simple."
const TABLE_TOP = 650;
const BRAIN_Y = 740;
export const H_Negotiation: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const slide = ease(ramp(now, 108.34, 109.2));
  const cakeX = 560 + (650 - 560) * slide;
  const cakeY = 640 + 30 * slide;
  const cakeS = 1 + 0.2 * slide;
  const sciWalk = ramp(now, 110.45, 111.6);
  const sciX = 2350 + (1720 - 2350) * ease(sciWalk);
  const look = now < 96.5 ? 0 : now < 101.0 ? -1 : now < 105.4 ? 1 : now < 108.3 ? 0 : -0.6;
  const tagsOut = ramp(now, 107.9, 108.3, 1, 0);
  const dramatic = now >= 94.5 && now < 95.6;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [92.07, 1, 960, 540],
          [96.3, 1, 960, 540],
          [97.1, 1.3, 740, 500],
          [100.8, 1.3, 740, 500],
          [101.7, 1.3, 1180, 500],
          [105.3, 1.3, 1180, 500],
          [106.2, 1, 960, 540],
          [108.1, 1, 960, 540],
          [109.0, 1.6, 820, 540],
          [110.3, 1.6, 820, 540],
          [111.3, 1, 960, 540],
        ]}
      >
        <Gradient id="h-bg" top="#ffe8cc" bottom="#ffa94d" />
        {/* wood panelling and two hanging lamps */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <path key={i} d={`M ${-40 + i * 200} 460 L ${-40 + i * 200} ${FLOOR_Y}`} stroke="#e8590c" strokeWidth={4} opacity={0.35} />
        ))}
        <path d={`M -80 460 L 2000 460`} stroke="#d9480f" strokeWidth={8} opacity={0.5} />
        {[560, 1360].map((lx) => (
          <g key={lx}>
            <path d={`M ${lx} -80 L ${lx} 180`} strokeWidth={5} />
            <path d={`M ${lx - 80} 250 L ${lx + 80} 250 L ${lx + 45} 180 L ${lx - 45} 180 Z`} fill="#2f9e44" strokeWidth={6} />
            <path d={`M ${lx - 70} 252 L ${lx - 170} 600 L ${lx + 170} 600 L ${lx + 70} 252 Z`} fill="#fff3bf" stroke="none" opacity={0.35} />
          </g>
        ))}
        {/* tall chair back behind the brain */}
        <rect x={830} y={270} width={260} height={400} rx={40} fill="#5f3dc4" strokeWidth={7} />
        <Brain
          x={960}
          y={BRAIN_Y}
          scale={1.3}
          mood={dramatic ? "shock" : now > 103.3 && now < 105.4 ? "sad" : now > 99.3 && now < 101 ? "happy" : now > 108.3 ? "happy" : "neutral"}
          leftArm={dramatic ? 150 : 60}
          rightArm={dramatic ? 150 : 60}
          lookX={look}
          lookY={now > 108.3 ? 0.6 : 0}
        />
        {/* the negotiation table, with a front panel */}
        <rect x={250} y={TABLE_TOP} width={1420} height={40} rx={10} fill="#8a5a3c" strokeWidth={7} />
        <rect x={290} y={TABLE_TOP + 40} width={1340} height={FLOOR_Y - TABLE_TOP - 40} fill="#a0673a" strokeWidth={7} />
        <NamePlate x={960} y={860} text="NEGOTIATOR" s={1.1} />
        {/* soggy broccoli on the right */}
        <Plate x={1360} y={640} s={popAt(now, 103.31)}>
          <SoggyBroccoli now={now} />
        </Plate>
        {now > 104.24 && <Bug x={1360} y={470} now={now} r={70} />}
        {now > 104.6 && <Bug x={1330} y={490} now={now + 1.3} r={55} />}
        {/* cake on the left — then right here, right now */}
        <Plate x={cakeX} y={cakeY} s={cakeS * popAt(now, 99.35)}>
          <CakeSlice now={now} glow={ramp(now, 99.93, 100.3) * (now < 101.0 ? 1 : 0) + ramp(now, 109.0, 109.4)} />
        </Plate>
        <Tag x={960} y={150} text="NEGOTIATION" size={60} color="#5f3dc4" scale={popAt(now, 95.03) * ramp(now, 96.4, 96.8, 1, 0)} rotate={-2} />
        <Tag x={560} y={330} text="INSTANT GRATIFICATION" size={44} color="#c2185b" scale={popAt(now, 97.81) * tagsOut} rotate={-3} />
        <Tag x={1360} y={330} text="IMPORTANT TASK" size={44} color="#2f9e44" scale={popAt(now, 101.97) * tagsOut} rotate={3} />
        <Check x={1560} y={470} s={0.7 * popAt(now, 106.42) * tagsOut} />
        {/* the scientist walks in */}
        <Scientist
          x={sciX}
          y={FLOOR_Y}
          scale={1.6}
          facing={-1}
          walkPhase={sciWalk > 0 && sciWalk < 1 ? now * 9 : undefined}
          leftArm={sciWalk >= 1 ? 110 : 30}
          leftItem={<Pointer s={0.8} />}
        />
        <Tag x={1720} y={280} text="THE SCIENCE" size={50} color="#7b4bd6" scale={popAt(now, 110.87)} rotate={-3} />
        <Tag x={1720} y={355} text="made simple" size={38} scale={popAt(now, 112.19)} rotate={2} />
      </Shot>
    </Stage>
  );
};
