// PART 5, sequences G–I (8:43.3 – 9:28.7): the ten-minute deal, the escape hatch and fake breaks, real breaks
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, Cloud, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Figure } from "../../ExtremeWealth/lib/Figure";
import { Bench, Door, Tag } from "../../ExtremeWealth/lib/props";
import { BalanceScale, Battery } from "../../ExtremeWealth/lib/props2";
import { Dumbbell } from "../../ExtremeWealth/lib/props4";
import { Stopwatch, Table } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, GREEN, GREY, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { GradCap } from "../../WhenYouDie/lib/props3";
import { Hero, HERO_SHIRT } from "../lib/cast";
import { CHAIR_X, HomeOffice, MON_X } from "../lib/sets";
import {
  BallChain,
  Bars,
  Contract,
  FeedScreen,
  Hatch,
  Headband,
  Mark,
  Park,
  Pillow,
  PrisonCell,
  SpreadsheetScreen,
  Whiteboard,
  brainHand,
  headOf,
} from "./props";
import { V2_ACTIVE } from "../v2";

// G — "Make the Ten-Minute Deal. On days when you feel zero motivation, tell yourself: 'I will work on this for just ten
// minutes. If I still hate it after that, I have full permission to stop.' Nine times out of ten, you'll keep going."
export const G_Deal: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const HX = 400;
  const BX = 1220;
  const BS = 1.2;
  const pointing = now > 531.3 && now < 534.0;
  const signing = now > 533.9 && now < 534.8;
  const keepGoing = now > 536.74;
  const leaver = ramp(now, 536.8, 537.6);
  const pen = brainHand(BX, FLOOR_Y, BS, -1, 100);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [523.3, 1, 960, 540],
          [525.0, 1, 960, 540],
          [525.8, 1.3, 700, 540],
          [530.9, 1.3, 700, 540],
          [531.7, 1.3, 860, 560],
          [535.0, 1.3, 860, 560],
          [535.8, 1.6, 1395, 330],
        ]}
      >
        <Gradient id="tb5g-bg" top="#ffe08a" bottom="#fff5d1" />
        <Floor color="#d9a55b" stripe="#c99449" />
        <Whiteboard x={1420} y={290} w={680} h={340}>
          <Title x={1420} y={182} text="THE 10-MINUTE DEAL" size={54} color="#ff5a3d" scale={popAt(now, 523.85, 10)} />
          {new Array(10).fill(true).map((_, i) => {
            // v2 dropped the invented "nine times out of ten": everyone keeps going and the board says so
            const leaving = !V2_ACTIVE && i === 9;
            const fx = 1135 + i * 62 + (leaving ? leaver * 90 : 0);
            return (
              <Figure
                key={i}
                x={fx}
                y={440}
                scale={0.3 * popAt(now, 535.45 + i * 0.05)}
                shirt={keepGoing ? (leaving ? GREY : GREEN) : HERO_SHIRT}
                expression={keepGoing && !leaving ? "grin" : "neutral"}
                walkPhase={keepGoing ? now * 8 + i : undefined}
                rightArm={leaving && keepGoing ? 150 + Math.sin(now * 12) * 20 : 30}
                opacity={leaving ? 1 - leaver * 0.7 : 1}
                blinkOffset={i * 9}
              />
            );
          })}
          <Title x={1420} y={268} text={V2_ACTIVE ? "KEEP GOING!" : "9 / 10"} size={V2_ACTIVE ? 58 : 66} color={GREEN} scale={popAt(now, 535.99, 10)} />
        </Whiteboard>
        <Table x={800} w={520} />
        {/* zero motivation */}
        <Battery x={HX} y={260} s={0.7 * popAt(now, 526.19) * ramp(now, 528.2, 528.5, 1, 0)} level={0.04} label="MOTIVATION" />
        {now > 526.3 && now < 528.3 && Math.floor(now * 4) % 2 === 0 && <circle cx={HX + 125} cy={232} r={10} fill={RED} stroke="none" />}
        <Bubble x={770} y={290} w={480} h={140} tx={500} ty={420} text="Just 10 minutes." size={54} scale={popAt(now, 528.57) * ramp(now, 530.7, 531.0, 1, 0)} />
        <Contract x={800} y={650} unroll={ease(ramp(now, 531.04, 531.8))} highlight={ramp(now, 533.34, 533.7)} sign={ramp(now, 534.1, 534.6)} />
        <Stamp now={now} at={534.6} x={800} y={330} text="DEAL!" size={76} color={GREEN} rotate={-8} />
        <Hero
          x={HX}
          y={FLOOR_Y}
          scale={1.7}
          expression={now < 525.4 ? "neutral" : now < 527.5 ? "sad" : now > 534.6 ? "grin" : "happy"}
          leftArm={now < 527.5 && now > 525.4 ? 10 : 30}
          rightArm={pointing ? 85 : now > 529.8 && now < 531.2 ? 120 : now > 527.5 && now < 531.2 ? 60 : now < 527.5 && now > 525.4 ? 10 : 30}
          rightItem={now > 529.8 && now < 531.2 ? <Stopwatch x={0} y={-60} s={0.42 * popAt(now, 529.89)} t={(now - 529.89) * 0.3} /> : undefined}
        />
        <Brain
          x={BX}
          y={FLOOR_Y}
          scale={BS}
          mood={now < 525.4 ? "neutral" : now < 528.5 ? "worried" : now < 533.3 ? "neutral" : "happy"}
          lookX={-0.8}
          leftArm={signing ? 100 + Math.sin(now * 20) * 6 : now > 534.8 ? 150 : 35}
          rightArm={now > 534.8 ? 150 : 35}
        />
        {signing && <path d={`M ${pen.x} ${pen.y} l -16 -50`} stroke="#1f3fa6" strokeWidth={8} />}
      </Shot>
    </Stage>
  );
};

// H — "But giving yourself an escape hatch makes starting feel less like a prison sentence. Take real breaks. A break isn't
// switching from a spreadsheet to your social media feed. That's just procrastinating on your break."
const OX = 1800; // the home office sits to the right of the prison cell
export const H_Hatch: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lift = ease(ramp(now, 541.61, 542.2));
  const exitWalk = ease(ramp(now, 541.75, 542.6));
  const PX = 760 + (1150 - 760) * exitWalk;
  const inCell = now < 542.7;
  const feed = now >= 546.04;
  const SX = OX + CHAIR_X + 40;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [537.7, 1.1, 820, 520],
          [542.4, 1.1, 820, 520],
          [543.3, 1, 2760, 540],
          [544.7, 1, 2760, 540],
          [545.5, 1.45, 2900, 470],
        ]}
      >
        <g transform={`translate(${OX} 0)`}>
          <HomeOffice screen={feed ? <FeedScreen scroll={(now - 546.04) * 1.2} /> : <SpreadsheetScreen />} />
        </g>
        <PrisonCell />
        <Hatch x={1150} open={ramp(now, 539.32, 539.7)} />
        {inCell && <BallChain ax={PX + 60} ay={FLOOR_Y - 8} broken={ramp(now, 541.8, 542.0)} />}
        {inCell && (
          <Hero
            x={PX}
            y={FLOOR_Y}
            scale={1.7 * (1 - ramp(now, 542.35, 542.7) * 0.3)}
            facing={1}
            walkPhase={now > 541.75 && now < 542.6 ? now * 12 : undefined}
            expression={now < 539.5 ? "sad" : now < 541.6 ? "happy" : "grin"}
            leftArm={now > 539.9 && now < 541.5 ? 140 : 25}
            rightArm={now > 539.9 && now < 541.5 ? 140 : 25}
            opacity={ramp(now, 542.4, 542.7, 1, 0)}
          />
        )}
        <Bars lift={lift} />
        <Tag x={1150} y={450} text="ESCAPE HATCH" size={46} color={GREEN} scale={popAt(now, 539.32) * ramp(now, 541.5, 541.8, 1, 0)} rotate={-3} />
        {/* back at the desk: spreadsheet -> social feed */}
        <Hero x={SX} y={FLOOR_Y} scale={1.6} sitting facing={1} expression={now > 548.2 ? "worried" : feed ? "grin" : "neutral"} leftArm={25} rightArm={feed ? 80 : 70} />
        <Tag x={OX + MON_X} y={270} text="SPREADSHEET" size={46} color={GREEN} scale={popAt(now, 545.16) * ramp(now, 545.9, 546.1, 1, 0)} rotate={-2} />
        <Tag x={OX + MON_X} y={270} text="SOCIAL FEED" size={46} color="#c2185b" scale={popAt(now, 546.4)} rotate={2} />
        <Stamp now={now} at={548.23} x={OX + MON_X} y={470} text="NOT A BREAK" size={66} rotate={-8} />
      </Shot>
    </Stage>
  );
};

// I — "A real break means changing your state. Get up, stretch, walk outside for five minutes. Think of it like an
// athlete: you're managing your energy. Recovery is just as important as performance. When you're intentional about
// downtime, you're not being lazy. You're being smart."
export const I_RealBreak: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const out1 = ease(ramp(now, 550.8, 551.6));
  const walk2 = ease(ramp(now, 554.35, 556.7));
  const walk3 = ease(ramp(now, 563.6, 565.0));
  const HX = now < 554.35 ? 380 + (700 - 380) * out1 : now < 563.6 ? 700 + (1450 - 700) * walk2 : 1450 + (2300 - 1450) * walk3;
  const walking = (now > 550.8 && now < 551.6) || (now > 554.35 && now < 556.7) || (now > 563.6 && now < 565.0);
  const seated = now >= 565.0;
  const hop = now > 553.0 && now < 553.45 ? -Math.sin(((now - 553.0) / 0.45) * Math.PI) * 60 : 0;
  const stretch = now > 553.56 && now < 554.35;
  const head = headOf(HX, FLOOR_Y + hop, 1.7, seated);
  const state = now >= 552.14;
  const tilt = ramp(now, 561.3, 562.3, -14, 0);
  const SX = 1950;
  const SS = 0.9;
  const scaleIn = popAt(now, 560.17) * ramp(now, 563.5, 563.8, 1, 0);
  const pivot = { x: SX, y: FLOOR_Y - 380 * SS };
  const pan = (side: 1 | -1) => ({
    x: pivot.x + side * 250 * SS * Math.cos((tilt * Math.PI) / 180),
    y: pivot.y + side * 250 * SS * Math.sin((tilt * Math.PI) / 180) + 140 * SS,
  });
  const L = pan(-1);
  const R = pan(1);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [550.23, 1.2, 760, 560],
          [554.3, 1.2, 760, 560],
          [556.8, 1.2, 1420, 540],
          [560.0, 1.2, 1420, 540],
          [560.9, 1.1, 1700, 540],
          [563.6, 1.1, 1700, 540],
          [565.2, 1.2, 2120, 560],
        ]}
      >
        <Park now={now} />
        <Door x={380} scale={0.9} open={ramp(now, 550.56, 550.9)} />
        <Bench x={2300} scale={0.8} />
        {/* recovery = performance */}
        {scaleIn > 0.01 && (
          <g>
            <g transform={`translate(${SX} ${FLOOR_Y}) scale(${scaleIn}) translate(${-SX} ${-FLOOR_Y})`}>
              <BalanceScale x={SX} s={SS} tilt={tilt} />
              <Pillow x={L.x} y={L.y - 10} s={0.45} />
              <g transform={`translate(${R.x} ${R.y - 20})`}>
                <Dumbbell s={0.8} />
              </g>
            </g>
            <Tag x={1740} y={470} text="RECOVERY" size={46} color={PURPLE} scale={popAt(now, 560.3) * ramp(now, 563.5, 563.8, 1, 0)} rotate={-3} />
            <Tag x={2190} y={470} text="PERFORMANCE" size={46} color={RED} scale={popAt(now, 562.3) * ramp(now, 563.5, 563.8, 1, 0)} rotate={3} />
          </g>
        )}
        <Hero
          x={HX}
          y={FLOOR_Y + hop}
          scale={1.7}
          sitting={seated}
          facing={1}
          walkPhase={walking ? now * 10 : undefined}
          expression={seated ? (now > 567.6 ? "grin" : "happy") : state ? "happy" : "neutral"}
          leftArm={stretch ? 172 : seated ? 25 : 30}
          rightArm={stretch ? 172 : seated ? 25 : 30}
          opacity={ramp(now, 550.6, 550.8)}
        />
        {/* a grey mood that lifts */}
        <Cloud x={head.x} y={head.y - 150} scale={0.42 * ramp(now, 550.9, 551.1) * ramp(now, 552.0, 552.3, 1, 0)} fill="#9aa3b2" />
        {now > 552.14 && now < 553.2 && [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={head.x + Math.cos(i * 1.25) * 150} y={head.y + Math.sin(i * 1.25) * 140} size={30} now={now} phase={i} color={GOLD} />)}
        <Tag x={720} y={250} text="CHANGE YOUR STATE" size={48} color="#1f63c6" scale={popAt(now, 552.31) * ramp(now, 554.2, 554.5, 1, 0)} rotate={-3} />
        <Stopwatch x={1180} y={300} s={0.5 * popAt(now, 555.6) * ramp(now, 557.0, 557.3, 1, 0)} t={(now - 555.6) * 0.4} label="5 MIN" />
        <Headband hx={head.x} hy={head.y} r={48 * 1.7} color={RED} s={popAt(now, 557.56)} />
        <Tag x={1450} y={230} text="LIKE AN ATHLETE" size={48} color={RED} scale={popAt(now, 557.4) * ramp(now, 558.4, 558.7, 1, 0)} rotate={-2} />
        <Battery x={1450} y={270} s={0.6 * popAt(now, 558.69) * ramp(now, 563.4, 563.7, 1, 0)} level={ramp(now, 559.0, 560.0, 0.3, 1)} label="ENERGY" />
        {/* downtime on the bench */}
        <Tag x={2300} y={300} text="LAZY?" size={52} color={GREY} scale={popAt(now, 566.27) * ramp(now, 567.3, 567.6, 1, 0)} rotate={-3} />
        <Mark x={2300} y={300} s={0.8 * popAt(now, 566.5) * ramp(now, 567.3, 567.6, 1, 0)} kind="cross" />
        <GradCap x={head.x} y={head.y - 48 * 1.7 - 20} s={0.75 * popAt(now, 567.9)} />
        <Title x={2300} y={250} text="SMART!" size={110} color={GOLD} scale={popAt(now, 567.9, 10)} rotate={-4} />
        {now > 567.9 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={2060 + i * 160} y={360 + (i % 2) * 60} size={28} now={now} phase={i} color={WHITE} />)}
      </Shot>
    </Stage>
  );
};
