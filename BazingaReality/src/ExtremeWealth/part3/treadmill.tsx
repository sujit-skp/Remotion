// Section 6 — THE TURN: the Hedonic Treadmill (3:21.0 – 4:36.1)
import React from "react";
import { Brain } from "../lib/Brain";
import { BrainLab, Floor, Gradient, Suburb } from "../lib/backgrounds";
import { Bubble, Cam, ChapterTag, HandText, Sparkle, Stage, Title } from "../lib/draw";
import { Everyman, Figure, Scientist } from "../lib/Figure";
import { House, Tag } from "../lib/props";
import { Calendar, CashBrick, Confetti, MoneyChart, StormCloud } from "../lib/props2";
import {
  ACUnit,
  Carnival,
  Clipboard,
  Coffee,
  FastForward,
  FlyingBus,
  GiantCheck,
  Gym,
  HappyMeter,
  JackpotSign,
  Jet,
  Rainbow,
  SeatedFigure,
  SkyClouds,
  Snowflakes,
  Sweat,
  Thermostat,
  Treadmill,
  Wheelchair,
} from "../lib/props3";
import { BLUE, FLOOR_Y, GOLD, GREEN, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../lib/theme";

const Lab: React.FC = () => (
  <>
    <Gradient id="p3-lab" top="#ece4ff" bottom="#d4c6ff" />
    <Floor color="#b3a2e8" />
  </>
);

// "But then something strange happens. The line flattens."
export const P3S01Flattens: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zoom = ramp(now, 202.6, 203.7, 1, 1.45);
  return (
    <Stage>
      <Gradient id="p3-yellow" top="#fff6c7" bottom="#ffe08a" />
      <Cam zoom={zoom} fx={1180} fy={430}>
        <MoneyChart x={420} y={900} w={900} h={560} progress={1} flatHighlight={ramp(now, 203.2, 203.5)} />
      </Cam>
      <Everyman x={1700} y={FLOOR_Y} scale={1.4} expression={now < 202.0 ? "neutral" : "shock"} leftArm={now < 202.0 ? 30 : 150} rightArm={now < 202.0 ? 30 : 150} />
      <Title x={960} y={120} text="THE LINE FLATTENS" size={96} color={RED} scale={popAt(now, 203.3)} />
    </Stage>
  );
};

// "There's a famous study from 1978 by a psychologist named Philip Brickman, and I want you to hear how cold this one is."
export const P3S02Brickman: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cold = now > 209.8;
  return (
    <Stage>
      <Lab />
      <Title x={1380} y={330} text="1978" size={200} color="#c9a26b" scale={popAt(now, 205.6)} rotate={-4} />
      <Scientist x={700} y={FLOOR_Y} scale={1.6 * popAt(now, 206.9)} shirt="#8d5a3b" rightArm={cold ? 40 : 95} rightItem={cold ? undefined : <Clipboard />} expression={cold ? "worried" : "happy"} />
      <Tag x={700} y={300} text="Philip Brickman" size={52} scale={popAt(now, 207.3)} />
      <HandText x={700} y={370} text="psychologist" size={40} color={PURPLE} opacity={ramp(now, 207.6, 207.9)} />
      <rect x={-80} y={-80} width={2080} height={1240} fill="#9fd3ff" stroke="none" opacity={cold ? 0.28 : 0} />
      <Snowflakes now={now} start={209.8} />
      <Title x={1380} y={640} text="COLD." size={130} color={BLUE} scale={popAt(now, 209.9, 9)} />
      <ChapterTag now={now} at={204.0} label="THE HEDONIC TREADMILL" color={PURPLE} hold={3} />
    </Stage>
  );
};

// "His team studied lottery winners, people who'd suddenly come into life-changing money,
//  and compared them to people who've been paralyzed in accidents."
export const P3S03TwoGroups: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <rect x={-80} y={-80} width={1040} height={1240} fill="#ffd6ef" stroke="none" />
      <rect x={960} y={-80} width={1040} height={1240} fill="#d6e8ff" stroke="none" />
      <defs>
        <clipPath id="p3-left">
          <rect x={-80} y={-80} width={1040} height={1240} />
        </clipPath>
      </defs>
      <g clipPath="url(#p3-left)">
        <Confetti now={now} start={212.3} count={30} />
      </g>
      <path d="M 960 -80 L 960 1160" strokeWidth={8} />
      <Floor color="#e9dcc8" />
      <HandText x={480} y={100} text="lottery winners" size={64} color="#c2185b" scale={popAt(now, 212.0)} />
      <Figure x={320} y={FLOOR_Y} scale={1.5 * popAt(now, 211.8)} shirt={GREEN} expression="grin" leftArm={150} rightArm={100} />
      <GiantCheck x={640} y={560} s={0.72 * popAt(now, 212.3)} />
      <Tag x={640} y={760} text="life-changing money" size={40} scale={popAt(now, 214.3)} />
      <HandText x={1440} y={100} text="accident victims" size={64} color={BLUE} scale={popAt(now, 216.4)} />
      <g transform={`translate(1440 ${FLOOR_Y}) scale(${popAt(now, 216.4)}) translate(-1440 ${-FLOOR_Y})`}>
        <Wheelchair x={1460} />
        <SeatedFigure x={1450} shirt="#7b4bd6" mood="sad" />
      </g>
    </Stage>
  );
};

// "What they found is one of the most uncomfortable results in psychology."
export const P3S04Uncomfortable: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shocked = now > 220.3;
  return (
    <Stage>
      <Lab />
      <Scientist x={760} y={FLOOR_Y} scale={1.65} shirt="#8d5a3b" rightArm={95} rightItem={<Clipboard />} expression={shocked ? "shock" : "neutral"} leftArm={shocked ? 150 : 30} />
      <Sweat x={850} y={430} s={popAt(now, 220.6)} />
      <Title x={1360} y={420} text={"UNCOMFORTABLE"} size={100} color={RED} scale={popAt(now, 220.8)} rotate={-4} />
      {[0, 1, 2].map((i) => (
        <Title key={i} x={1120 + i * 90} y={640} text="!" size={110} color={GOLD} scale={popAt(now, 221.1 + i * 0.12)} />
      ))}
    </Stage>
  );
};

// "A year later, the lottery winners were not meaningfully happier than they'd been before they won."
export const P3S05YearLater: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Carnival now={now} />
      <Calendar x={300} y={330} s={0.9 * popAt(now, 222.3)} text="+1" sub="year later" />
      <Figure x={720} y={FLOOR_Y} scale={1.5} shirt={GREEN} expression="neutral" />
      <HappyMeter x={1230} y={520} value={0.5} label="before winning" s={popAt(now, 223.3)} />
      <HappyMeter x={1640} y={520} value={0.52 + Math.sin(now * 3) * 0.01} label="1 year later" s={popAt(now, 223.9)} />
      <Tag x={1440} y={760} text="not meaningfully happier" size={50} color={RED} scale={popAt(now, 224.3)} />
    </Stage>
  );
};

// "Some actually reported taking less pleasure in everyday things, a warm coffee, a conversation with a friend,"
export const P3S06aLessPleasure: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Carnival now={now} />
      <Title x={960} y={170} text="LESS PLEASURE" size={96} color={WHITE} scale={popAt(now, 228.8)} />
      <Figure x={700} y={FLOOR_Y} scale={1.55} shirt={GREEN} expression={now > 231.9 ? "sad" : "neutral"} rightArm={85} rightItem={now > 230.3 ? <Coffee x={20} y={-10} s={popAt(now, 230.3)} now={now} /> : undefined} />
      <Figure x={1250} y={FLOOR_Y} scale={1.5 * popAt(now, 231.3)} shirt="#ff8a3d" facing={-1} talking={now > 231.5} expression="happy" />
      <Bubble x={470} y={360} w={200} h={110} tx={640} ty={440} text="meh." size={54} scale={popAt(now, 232.1)} />
    </Stage>
  );
};

// "because everything now had to compete with the high of winning the jackpot."
export const P3S06bCompete: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Carnival now={now} />
      <Coffee x={330} y={820} s={1.1} now={now} />
      <Figure x={560} y={FLOOR_Y} scale={0.95} shirt="#ff8a3d" expression="happy" />
      <Tag x={440} y={560} text="everyday things" size={42} />
      <Title x={960} y={560} text="VS" size={170} color={RED} scale={popAt(now, 234.5, 9)} />
      <g transform={`translate(1450 ${FLOOR_Y}) scale(${popAt(now, 233.5)}) translate(-1450 ${-FLOOR_Y})`}>
        <JackpotSign x={1450} s={1.05} now={now} />
      </g>
      <Tag x={1450} y={240} text="the high of winning" size={46} scale={popAt(now, 235.7)} />
    </Stage>
  );
};

// "Meanwhile, the accident victims had, against all intuition, largely drifted back to their old baseline, too."
export const P3S07Baseline: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const recover = ramp(now, 239.6, 241.6);
  return (
    <Stage>
      <Gradient id="p3-blue" top="#e3f0ff" bottom="#bcd8ff" />
      <Floor color="#9ab8e0" />
      <Wheelchair x={640} />
      <SeatedFigure x={630} shirt="#7b4bd6" mood={recover > 0.6 ? "happy" : "sad"} />
      <HappyMeter x={1340} y={560} value={0.18 + recover * 0.32} baseline={now > 241.2 ? 0.5 : undefined} s={1.2} />
      <Tag x={1340} y={260} text="against all intuition" size={48} scale={popAt(now, 238.8)} />
      <Tag x={1340} y={740} text="back to baseline" size={52} color={BLUE} scale={popAt(now, 241.6)} />
    </Stage>
  );
};

// "Brickman called this the hedonic treadmill."
export const P3S08Treadmill: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gym />
      <Treadmill x={960} s={1.25} now={now} />
      <Everyman x={940} y={FLOOR_Y - 70} scale={1.35} walkPhase={now * 14} expression="worried" />
      <Title x={960} y={150} text="THE HEDONIC TREADMILL" size={96} color={WHITE} scale={popAt(now, 243.6)} />
      <Tag x={960} y={290} text="running… but going nowhere" size={46} scale={popAt(now, 244.0)} />
    </Stage>
  );
};

// "Your brain has a happiness setpoint, a kind of thermostat,"
export const P3S09aSetpoint: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <BrainLab now={now} />
      <Brain x={560} y={FLOOR_Y} scale={1.4} mood="happy" rightArm={100} />
      <Thermostat x={1320} y={470} value={0.5} setpoint={now > 245.5 ? 0.5 : undefined} s={1.25 * popAt(now, 244.9)} />
      <Tag x={1320} y={800} text="HAPPINESS SET POINT" size={50} color={GREEN} scale={popAt(now, 245.6)} />
      <Title x={1320} y={120} text="A THERMOSTAT" size={90} color={WHITE} scale={popAt(now, 247.1)} />
    </Stage>
  );
};

// "and no matter what you throw at it, jackpot or tragedy, it slowly drags you back to that setting."
export const P3S09bDragsBack: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const up = now < 250.3 ? 0 : 0.45 * Math.exp(-(now - 250.3) * 1.3);
  const down = now < 251.0 ? 0 : 0.4 * Math.exp(-(now - 251.0) * 1.3);
  const bagX = ramp(now, 249.9, 250.3, -200, 1120);
  const cloudX = ramp(now, 250.6, 251.0, 2200, 1520);
  return (
    <Stage>
      <BrainLab now={now} />
      <Brain x={420} y={FLOOR_Y} scale={1.2} mood={up > down ? "happy" : down > 0.05 ? "worried" : "neutral"} />
      <Thermostat x={1320} y={500} value={0.5 + up - down} setpoint={0.5} s={1.2} />
      {now > 249.9 && now < 250.5 && <CashBrick x={bagX} y={380} s={1.4} />}
      {now > 249.9 && <Tag x={1000} y={210} text="jackpot" size={48} color={GREEN} scale={popAt(now, 250.2)} />}
      {now > 250.6 && now < 251.5 && <StormCloud x={cloudX} y={330} s={0.6} now={now} rain={false} />}
      {now > 250.7 && <Tag x={1640} y={210} text="tragedy" size={48} color={RED} scale={popAt(now, 250.9)} />}
      <Title x={1320} y={880} text="…DRAGGED BACK" size={80} color={WHITE} scale={popAt(now, 252.3)} />
    </Stage>
  );
};

// "The thermostat is ruthless. Win the lottery, and your brain just turns the air conditioning on."
export const P3S10Ruthless: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cold = now > 258.0;
  return (
    <Stage>
      <Gradient id="p3-room" top="#fff0f6" bottom="#ffd8e8" />
      <Floor color="#e8b4c8" />
      <Thermostat x={1500} y={400} value={0.5} setpoint={0.5} angry s={0.95 * popAt(now, 254.0)} />
      <Tag x={1500} y={680} text="RUTHLESS" size={56} color={RED} scale={popAt(now, 254.8)} />
      <ACUnit x={620} y={170} s={popAt(now, 256.5)} on={cold} now={now} />
      <Figure
        x={620}
        y={FLOOR_Y + (now > 255.3 && now < 257 ? -Math.abs(Math.sin(now * 8)) * 40 : 0)}
        scale={1.5}
        shirt={GREEN}
        expression={cold ? "worried" : "grin"}
        leftArm={cold ? 20 : 150}
        rightArm={cold ? 20 : 150}
      />
      <GiantCheck x={1000} y={620} s={0.5 * popAt(now, 255.3) * (1 - ramp(now, 258.2, 258.6))} />
      <rect x={-80} y={-80} width={2080} height={1240} fill="#bfe6ff" stroke="none" opacity={cold ? 0.25 : 0} />
      <Snowflakes now={now} start={258.1} count={18} />
    </Stage>
  );
};

// "So money does make you happy, but only until your brain gets used to the new number, which happens faster than you'd believe."
export const P3S11NewNumber: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drop = ramp(now, 263.6, 265.3);
  return (
    <Stage>
      <Gradient id="p3-gold" top="#fff3c4" bottom="#ffd66b" />
      <Floor color="#e0a94a" />
      {now < 263 &&
        new Array(8).fill(true).map((_, i) => <CashBrick key={i} x={200 + i * 110} y={((now - 259.3) * 500 + i * 130) % 900} s={0.6} />)}
      <Everyman x={520} y={FLOOR_Y} scale={1.6} expression={drop > 0.5 ? "neutral" : "grin"} leftArm={drop > 0.5 ? 30 : 150} rightArm={drop > 0.5 ? 30 : 150} />
      <HappyMeter x={1340} y={560} value={0.92 - drop * 0.42} s={1.2} baseline={0.5} />
      <Tag x={1340} y={260} text="the new number = normal" size={46} scale={popAt(now, 263.4)} />
      <FastForward x={1700} y={420} s={popAt(now, 264.9)} />
      <Tag x={1340} y={760} text="faster than you'd believe" size={46} color={RED} scale={popAt(now, 265.1)} />
    </Stage>
  );
};

// "A new house feels like magic for a few weeks, then it's just the place where you sleep."
export const P3S12NewHouse: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const magic = ramp(now, 266.6, 267.0) * ramp(now, 269.0, 269.5, 1, 0);
  const sleepy = now > 269.6;
  return (
    <Stage>
      <Suburb now={now} />
      <Rainbow x={1200} y={FLOOR_Y - 200} r={520} opacity={magic} />
      <House x={1200} scale={1.05} big color="#ffd84d" />
      {magic > 0 &&
        [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={900 + i * 150} y={300 + (i % 2) * 120} size={30} now={now} phase={i} color={GOLD} />)}
      <Tag x={1200} y={200} text="MAGIC ✨" size={56} color={PURPLE} scale={popAt(now, 267.5) * magic} />
      <Calendar x={260} y={260} s={0.75 * popAt(now, 268.2)} text="3" sub="weeks later" />
      <Everyman x={560} y={FLOOR_Y} scale={1.55} expression={sleepy ? "neutral" : "grin"} leftArm={sleepy ? 30 : 150 + Math.sin(now * 10) * 12} rightArm={sleepy ? 30 : 150 - Math.sin(now * 10) * 12} />
      {sleepy && <HandText x={700} y={380} text="z z z" size={60} color={BLUE} opacity={ramp(now, 269.6, 269.9)} />}
      <Tag x={560} y={1020} text="…just where you sleep" size={46} scale={popAt(now, 270.1)} />
    </Stage>
  );
};

// "A private jet feels like a miracle on the first flight, then it's just a very expensive bus."
export const P3S13Jet: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const bus = now > 274.1;
  return (
    <Stage>
      <SkyClouds now={now} />
      {!bus && <Jet x={960 + Math.sin(now) * 20} y={520 + Math.sin(now * 2) * 12} s={0.95 * popAt(now, 271.0)} now={now} />}
      {!bus && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={560 + i * 280} y={300 + (i % 2) * 400} size={34} now={now} phase={i} color={GOLD} />)}
      {!bus && <Title x={960} y={170} text="A MIRACLE!" size={110} color={GOLD} scale={popAt(now, 272.4)} />}
      {bus && <FlyingBus x={960} y={540 + Math.sin(now * 2) * 12} s={popAt(now, 274.1)} now={now} />}
      {bus && <Tag x={960} y={860} text="…a very expensive bus" size={56} scale={popAt(now, 274.9)} />}
    </Stage>
  );
};
