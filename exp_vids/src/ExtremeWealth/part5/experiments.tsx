// Section 8 — THE EXPERIMENTS (5:59.2 – 7:57.9)
import React from "react";
import { CityStreet, Floor, Gradient } from "../lib/backgrounds";
import { Arrow, Bubble, Cam, ChapterTag, Cloud, Draw, HandText, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Everyman, Figure, Scientist } from "../lib/Figure";
import { Car, Tag } from "../lib/props";
import { Battery, Confetti, Trophy } from "../lib/props2";
import { Clipboard } from "../lib/props3";
import { Dumbbell, Queue } from "../lib/props4";
import {
  Bush,
  Camera,
  Candy,
  CandyJar,
  Chair,
  Cobwebs,
  Crosswalk,
  Crown,
  Die,
  Dust,
  GameBoard,
  KidsWindow,
  Knob,
  Microphone,
  PlayMoney,
  Stairs,
  Stopwatch,
  Switch,
  Table,
  TestTubes,
  WordTiles,
} from "../lib/props5";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, PURPLE, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../lib/theme";

const Lab: React.FC = () => (
  <>
    <Gradient id="p5-lab" top="#ece4ff" bottom="#d4c6ff" />
    <Floor color="#b3a2e8" />
  </>
);

// The wealthy participant: purple suit with a gold tie
const Rich: React.FC<React.ComponentProps<typeof Figure>> = (p) => <Figure shirt="#6c4ab6" outfit="suit" tie={GOLD} {...p} />;

// "Here's where the actual experiments come in, and they are not subtle."
export const P5S01Experiments: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Table x={1400} w={560} />
      <TestTubes x={1400} y={FLOOR_Y - 300} s={popAt(now, 359.8)} />
      <Everyman x={560} y={FLOOR_Y} scale={1.6} talking rightArm={100} />
      <Stamp now={now} at={362.1} x={1100} y={330} text="NOT SUBTLE" size={96} rotate={-8} />
      <ChapterTag now={now} at={359.4} label="THE EXPERIMENTS" color={PURPLE} hold={2.5} />
    </Stage>
  );
};

// "Paul Piff is a psychologist who spent his career studying what wealth does to behavior,
//  and his studies read like a horror movie with clipboards."
export const P5S02Piff: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const horror = ramp(now, 368.5, 368.9);
  const flash = now > 368.7 && now < 369.0 ? 0.8 : 0;
  return (
    <Stage>
      <Lab />
      <rect x={-80} y={-80} width={2080} height={1240} fill="#140a24" stroke="none" opacity={horror * 0.75} />
      <Scientist x={760} y={FLOOR_Y} scale={1.6 * popAt(now, 362.9)} shirt="#1f63c6" rightArm={95} rightItem={<Clipboard />} expression={horror > 0.5 ? "smug" : "happy"} />
      <Tag x={760} y={300} text="Paul Piff" size={54} scale={popAt(now, 363.2)} />
      <HandText x={760} y={372} text="psychologist" size={40} color={horror > 0.5 ? "#d9c9ff" : PURPLE} opacity={ramp(now, 363.7, 364.0)} />
      <Tag x={1400} y={500} text="what wealth does to behavior" size={44} scale={popAt(now, 366.0) * (1 - horror)} />
      {[430, 1110].map((x, i) => (
        <Scientist key={x} x={x} y={FLOOR_Y} scale={1.3 * popAt(now, 369.3 + i * 0.15)} shirt={i ? "#e8372c" : "#2f9e44"} rightArm={95} rightItem={<Clipboard />} expression="smug" />
      ))}
      <rect x={-80} y={-80} width={2080} height={1240} fill={WHITE} stroke="none" opacity={flash} />
      <Title x={1350} y={260} text={"A HORROR MOVIE…\nWITH CLIPBOARDS"} size={84} color={RED} scale={popAt(now, 369.0)} rotate={-3} />
    </Stage>
  );
};

// "In one, he brought people into a lab and left them alone with a jar of candy
//  after telling them the candy was for children in the room next door."
export const P5S03Candy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const leave = ramp(now, 372.4, 373.3, 0, 1100);
  return (
    <Stage>
      <Lab />
      <KidsWindow x={1480} y={400} s={popAt(now, 376.8)} />
      <Tag x={1480} y={660} text="the candy is for the kids" size={44} scale={popAt(now, 377.2)} />
      <Table x={760} w={520} />
      <CandyJar x={760} y={FLOOR_Y - 300} s={0.9 * popAt(now, 373.8)} />
      <Rich x={380} y={FLOOR_Y} scale={1.5 * popAt(now, 370.8)} expression="neutral" />
      <Scientist x={1100 + leave} y={FLOOR_Y} scale={1.4} shirt="#1f63c6" facing={1} walkPhase={leave > 0 && leave < 1100 ? now * 9 : undefined} />
      <Tag x={380} y={330} text="alone…" size={46} scale={popAt(now, 373.1)} />
    </Stage>
  );
};

// "The wealthier participants took roughly twice as much. The candy was for kids. Twice as much."
export const P5S04TwiceAsMuch: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const grab = ramp(now, 379.4, 381.0);
  const reach = now > 379.3 && now < 381.2 ? 70 + Math.abs(Math.sin(now * 7)) * 40 : 30;
  return (
    <Stage>
      <Lab />
      <KidsWindow x={1480} y={400} sad={now > 382.1} />
      <Table x={760} w={520} />
      <CandyJar x={760} y={FLOOR_Y - 300} s={0.9} level={1 - grab * 0.55} />
      <Rich x={440} y={FLOOR_Y} scale={1.5} expression="grin" rightArm={reach} />
      {new Array(12).fill(true).map((_, i) =>
        grab * 12 > i ? <Candy key={i} x={330 + (i % 4) * 34} y={FLOOR_Y - 18 - Math.floor(i / 4) * 30} i={i} /> : null,
      )}
      <Title x={960} y={140} text="2× AS MUCH" size={120} color={RED} scale={popAt(now, 380.3, 9)} />
      <Tag x={1480} y={700} text="…for the kids" size={46} color={RED} scale={popAt(now, 382.2)} />
    </Stage>
  );
};

// "In another, his team watched real intersections and recorded which cars cut off pedestrians at crosswalks."
export const P5S05Crosswalk: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = now > 387.2 && now < 387.4 ? 0.7 : 0;
  return (
    <Stage>
      <CityStreet now={now} />
      <Crosswalk x={1150} />
      <Figure x={1080} y={FLOOR_Y} scale={1.4} shirt={GREEN} expression="happy" walkPhase={now * 6} />
      <Scientist x={300} y={FLOOR_Y - 60} scale={0.9 * popAt(now, 386.3)} shirt="#1f63c6" rightArm={100} rightItem={<Camera s={1.2} />} />
      <Scientist x={450} y={FLOOR_Y - 60} scale={0.9 * popAt(now, 386.5)} shirt="#e8372c" rightArm={95} rightItem={<Clipboard />} />
      <Bush x={380} s={1.25} />
      <Tag x={380} y={560} text="researchers watching" size={42} scale={popAt(now, 386.9)} />
      <circle cx={330} cy={680} r={120} fill={WHITE} stroke="none" opacity={flash} />
    </Stage>
  );
};

// "Drivers of the most expensive cars were three to four times more likely to blow through and cut someone off than drivers of cheaper cars."
export const P5S06Cars: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const luxX = ramp(now, 392.8, 393.6, -600, 2500);
  const cheapX = ramp(now, 394.7, 395.6, -500, 620);
  const jumped = now > 393.0;
  return (
    <Stage>
      <CityStreet now={now} />
      <Crosswalk x={1150} />
      <Figure x={jumped ? 1180 : 1120} y={FLOOR_Y - (now > 393.0 && now < 393.5 ? 60 : 0)} scale={1.4} shirt={GREEN} expression={jumped && now < 395.6 ? "shock" : "happy"} leftArm={jumped && now < 395 ? 150 : 30} rightArm={jumped && now < 395 ? 150 : 30} />
      <Car x={luxX} y={FLOOR_Y + 60} scale={0.85} color={GOLD} wheelSpin={now * 1200} />
      <Car x={cheapX} y={FLOOR_Y + 60} scale={0.6} color={BLUE} wheelSpin={now * 500} />
      <Title x={960} y={140} text="3–4× MORE LIKELY" size={100} color={RED} scale={popAt(now, 391.1)} />
      <Tag x={500} y={320} text="expensive car → cuts you off" size={42} color={RED} scale={popAt(now, 393.3)} />
      <Tag x={620} y={640} text="cheaper car → stops" size={42} color={GREEN} scale={popAt(now, 395.7)} />
    </Stage>
  );
};

// "And then there's the one that really got me, the Monopoly study."
export const P5S07Monopoly: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p5-game" top="#fff0d6" bottom="#ffd9a8" />
      <Floor color="#c98a52" />
      <GameBoard x={1200} y={760} s={1.1 * popAt(now, 398.8)} />
      <Everyman x={420} y={FLOOR_Y} scale={1.55} expression={now > 397.9 ? "shock" : "neutral"} rightArm={now > 397.9 ? 160 : 30} />
      <Title x={1200} y={200} text="THE MONOPOLY STUDY" size={96} color={RED} scale={popAt(now, 399.1)} />
    </Stage>
  );
};

// "Piff rigged a game so one player started with twice the money, got paid double for passing go, and rolled with two dice instead of one."
export const P5S08Rigged: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p5-game2" top="#fff0d6" bottom="#ffd9a8" />
      <Floor color="#c98a52" />
      <GameBoard x={960} y={800} s={1.0} />
      <Figure x={300} y={FLOOR_Y} scale={1.4} shirt={GOLD} expression="smug" />
      <Tag x={300} y={330} text="player A" size={44} />
      <Figure x={1620} y={FLOOR_Y} scale={1.4} shirt={BLUE} expression="neutral" facing={-1} />
      <Tag x={1620} y={330} text="player B" size={44} />
      {[0, 1, 2, 3].map((i) => (
        <PlayMoney key={i} x={470 + i * 18} y={560 - i * 22} s={0.8 * popAt(now, 402.4 + i * 0.08)} rot={-8} color={i % 2 ? "#ffe8a3" : "#ffc9de"} />
      ))}
      {[0, 1].map((i) => (
        <PlayMoney key={i} x={1440 + i * 18} y={560 - i * 22} s={0.8 * popAt(now, 402.6 + i * 0.08)} rot={8} color={i % 2 ? "#ffe8a3" : "#ffc9de"} />
      ))}
      <Tag x={520} y={455} text="2× money" size={40} color={GREEN} scale={popAt(now, 402.7)} />
      <Tag x={960} y={540} text="A gets DOUBLE for passing GO" size={46} color={RED} scale={popAt(now, 403.9)} />
      <Die x={520} y={700} face={6} s={popAt(now, 406.0)} rot={-12} />
      <Die x={620} y={720} face={5} s={popAt(now, 406.1)} rot={10} />
      <Die x={1400} y={710} face={2} s={popAt(now, 406.3)} rot={8} />
      <Tag x={960} y={250} text="rigged" size={44} color={PURPLE} scale={popAt(now, 400.2)} rotate={-4} />
    </Stage>
  );
};

// "The loaded player won every single time. Obviously the game was fixed."
export const P5S09Won: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p5-game3" top="#fff0d6" bottom="#ffd9a8" />
      <Floor color="#c98a52" />
      <Figure x={500} y={FLOOR_Y} scale={1.5} shirt={GOLD} expression="grin" leftArm={150} rightArm={150} />
      <Trophy x={820} s={0.8 * popAt(now, 408.6)} label="A" />
      <Figure x={1600} y={FLOOR_Y} scale={1.4} shirt={BLUE} expression="sad" facing={-1} />
      <g transform={`translate(1220 330) scale(${popAt(now, 408.9)})`}>
        <rect x={-260} y={-120} width={520} height={240} rx={16} fill={INK} />
        <HandText x={-150} y={-50} text="A" size={60} color={GOLD} />
        <HandText x={60} y={-50} text="✓ ✓ ✓ ✓" size={56} color={GREEN} />
        <HandText x={-150} y={50} text="B" size={60} color={BLUE} />
        <HandText x={60} y={50} text="✗ ✗ ✗ ✗" size={56} color={RED} />
      </g>
      <Confetti now={now} start={408.8} count={30} />
      <Stamp now={now} at={411.1} x={960} y={200} text="RIGGED" size={110} rotate={-8} />
    </Stage>
  );
};

// "But when the winners were asked afterward why they'd won, knowing full well it had been rigged,
//  they talked about their strategy, their decisions, their skill,"
export const P5S10Interview: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p5-int" top="#e8f4ff" bottom="#c6e0ff" />
      <Floor color="#9dbbe0" />
      <Scientist x={480} y={FLOOR_Y} scale={1.5} shirt="#1f63c6" rightArm={90} rightItem={<Microphone s={1.2} />} talking={now > 413.3 && now < 414.9} />
      <Bubble x={560} y={250} w={420} h={130} tx={520} ty={390} text="Why did you win?" size={50} scale={popAt(now, 413.6)} />
      <Figure x={1300} y={FLOOR_Y} scale={1.55} shirt={GOLD} expression="smug" facing={-1} crossedArms />
      <Tag x={960} y={470} text="(knowing it was rigged)" size={44} color={RED} scale={popAt(now, 415.1)} />
      <Bubble x={1560} y={180} w={330} h={100} tx={1370} ty={400} text="My strategy!" size={46} scale={popAt(now, 417.8)} />
      <Bubble x={1640} y={320} w={340} h={100} tx={1390} ty={420} text="My decisions!" size={46} scale={popAt(now, 418.5)} />
      <Bubble x={1640} y={460} w={260} h={100} tx={1400} ty={440} text="My skill!" size={46} scale={popAt(now, 419.3)} />
    </Stage>
  );
};

// "the wealth. Even fake wealth earned in a rigged board game over about 15 minutes had already convinced them they deserved it."
export const P5S11Deserved: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const crownDrop = ramp(now, 425.6, 425.9, -400, 0);
  return (
    <Stage>
      <Gradient id="p5-des" top="#fff3c4" bottom="#ffd66b" />
      <Floor color="#e0a94a" />
      <Figure x={760} y={FLOOR_Y} scale={1.6} shirt={GOLD} expression="smug" rightArm={100} rightItem={<g>{[0, 1, 2].map((i) => <PlayMoney key={i} x={20 + i * 14} y={-20 - i * 14} s={0.6} rot={-20 + i * 20} />)}</g>} />
      <Crown x={760} y={950 - 330 * 1.6 + crownDrop} s={popAt(now, 425.5) * 1.1} />
      <Tag x={500} y={300} text="FAKE wealth" size={48} color={PURPLE} scale={popAt(now, 420.5)} />
      <Stopwatch x={1420} y={430} t={ramp(now, 423.2, 425.2)} s={popAt(now, 423.2)} label="~15 minutes" />
      <Title x={1360} y={820} text={'"I DESERVED IT."'} size={80} color={RED} scale={popAt(now, 425.8)} />
    </Stage>
  );
};

// "And it's not just Piff. Kathleen Vohs ran a series of studies where she just made people think about money before a task."
export const P5S12Vohs: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Scientist x={520} y={FLOOR_Y} scale={1.6 * popAt(now, 427.7)} shirt="#c2185b" rightArm={95} rightItem={<Clipboard />} />
      <Tag x={520} y={300} text="Kathleen Vohs" size={52} scale={popAt(now, 428.0)} />
      <Table x={1450} w={420} />
      <Chair x={1080} s={0.6} />
      <Figure x={1080} y={FLOOR_Y} scale={1.2} shirt={GREEN} sitting expression="neutral" />
      <Cloud x={1560} y={280} scale={0.8 * popAt(now, 431.4)} />
      <Title x={1560} y={290} text="$ $ $" size={80} color={GREEN} scale={popAt(now, 431.7)} />
    </Stage>
  );
};

// "Literally having them unscramble sentences with words like cash and salary."
export const P5S13Unscramble: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p5-words" top="#f2ecff" bottom="#dcd0ff" />
      <Tag x={960} y={150} text="unscramble the words…" size={52} scale={popAt(now, 433.4)} />
      <g opacity={popAt(now, 434.0)}>
        <WordTiles x={960} y={420} word="CASH" scramble={[2, 0, 3, 1]} progress={ramp(now, 434.9, 435.9)} color="#8ce99a" />
      </g>
      <g opacity={popAt(now, 436.2)}>
        <WordTiles x={960} y={680} word="SALARY" scramble={[3, 5, 0, 4, 1, 2]} progress={ramp(now, 436.9, 437.6)} color="#8ce99a" />
      </g>
    </Stage>
  );
};

// "Merely thinking about money made people more self-interested, less helpful, and physically more distant."
export const P5S14Effects: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Figure x={560} y={FLOOR_Y} scale={1.6} shirt={GREEN} expression="smug" crossedArms={now > 440.0} />
      <Title x={960} y={130} text="JUST THINKING ABOUT MONEY…" size={80} color={PURPLE} scale={popAt(now, 437.8)} />
      <Tag x={1320} y={400} text="↑ more self-interested" size={52} color={RED} scale={popAt(now, 440.0)} />
      <Tag x={1320} y={540} text="↓ less helpful" size={52} color={RED} scale={popAt(now, 440.8)} />
      <Tag x={1320} y={680} text="↔ more distant" size={52} color={RED} scale={popAt(now, 441.5)} />
    </Stage>
  );
};

// "When given the chance, they move their chairs further away from the person they were about to meet."
export const P5S15Chairs: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const away = ramp(now, 444.5, 445.9, 0, 420);
  return (
    <Stage>
      <Lab />
      <Chair x={760 - away} s={0.6} />
      <Figure x={760 - away} y={FLOOR_Y} scale={1.2} shirt={GREEN} sitting expression="smug" facing={-1} />
      <Chair x={1200} s={0.6} flip />
      <Figure x={1280} y={FLOOR_Y} scale={1.4} shirt="#ff8a3d" expression={away > 300 ? "sad" : "happy"} facing={-1} rightArm={70} />
      <Arrow from={[800 - away, 560]} to={[1150, 560]} bend={0} progress={ramp(now, 445.4, 445.8)} color={RED} />
      <Tag x={960} y={440} text="further away" size={50} color={RED} scale={popAt(now, 445.6)} />
    </Stage>
  );
};

// "They didn't have money, they'd just read the word and the empathy was already dialing down."
export const P5S16DialDown: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const down = ramp(now, 451.8, 453.8);
  return (
    <Stage>
      <Lab />
      <g transform={`translate(360 360) rotate(-6) scale(${popAt(now, 448.4)})`}>
        <rect x={-200} y={-90} width={400} height={180} rx={16} fill={WHITE} strokeWidth={7} />
        <Title x={0} y={6} text="MONEY" size={90} color={GREEN} />
      </g>
      <Tag x={360} y={560} text="they just READ the word" size={42} scale={popAt(now, 450.6)} />
      <Figure x={900} y={FLOOR_Y} scale={1.6} shirt={GREEN} heart={1} heartDrain={down} expression={down > 0.5 ? "neutral" : "happy"} />
      <Knob x={1470} y={470} value={0.85 - down * 0.7} label="EMPATHY" s={1.1} />
    </Stage>
  );
};

// "Dacher Keltner, another psychologist who studied this for decades, gave the whole thing a name, The Power Paradox."
export const P5S17Keltner: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Cam dx={shakeAt(now, 459.3, 12)}>
        <Lab />
        <Scientist x={560} y={FLOOR_Y} scale={1.6 * popAt(now, 454.1)} shirt="#2f9e44" rightArm={95} rightItem={<Clipboard />} />
        <Tag x={560} y={300} text="Dacher Keltner" size={52} scale={popAt(now, 454.5)} />
        <Tag x={1350} y={420} text="decades of research" size={46} scale={popAt(now, 456.8)} />
        <Title x={1300} y={640} text={"THE POWER\nPARADOX"} size={130} color={PURPLE} scale={popAt(now, 459.2, 9)} rotate={-3} />
      </Cam>
    </Stage>
  );
};

// "The qualities that help people rise, empathy, listening, reading a room, are the exact qualities that power then erodes."
export const P5S18Rise: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const labels = ["empathy", "listening", "reading a room"];
  const shown = now > 463.0 ? 3 : now > 462.4 ? 2 : now > 461.9 ? 1 : 0;
  const onTop = now > 464.7;
  const crumble = ramp(now, 465.4, 466.4);
  const step = Math.max(0, shown - 1);
  const fx = onTop ? 300 + 3 * 280 + 140 : 300 + step * 280 + 140;
  const fy = onTop ? FLOOR_Y - 4 * 130 : shown ? FLOOR_Y - shown * 130 : FLOOR_Y;
  return (
    <Stage>
      <Gradient id="p5-rise" top="#e3f0ff" bottom="#bcd8ff" />
      <Floor color="#9ab8e0" />
      <Stairs x={300} labels={labels} shown={shown} crumble={crumble} />
      {onTop && (
        <g>
          <rect x={300 + 3 * 280} y={FLOOR_Y - 4 * 130} width={280} height={4 * 130} fill={GOLD} strokeWidth={6} />
          <HandText x={300 + 3 * 280 + 140} y={FLOOR_Y - 4 * 130 + 50} text="POWER" size={46} />
        </g>
      )}
      <Everyman x={fx} y={fy} scale={1.0} expression={crumble > 0.3 ? "smug" : "happy"} />
      <Tag x={700} y={170} text="what helps people RISE" size={46} color={GREEN} scale={popAt(now, 461.1)} />
      <Title x={640} y={420} text="POWER ERODES THEM" size={80} color={RED} scale={popAt(now, 465.5)} />
    </Stage>
  );
};

// "The higher you climb, the less you need to read anyone."
export const P5S19Higher: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const climb = ramp(now, 466.5, 467.9);
  const top = FLOOR_Y - 180 - climb * 400;
  return (
    <Stage>
      <Gradient id="p5-sky" top="#9fd6ff" bottom="#e8f6ff" />
      <Floor color="#8fbf7a" />
      <rect x={1100} y={top} width={260} height={FLOOR_Y - top} fill="#c9b8ff" strokeWidth={6} />
      <Billionaire x={1230} y={top} scale={0.8} expression="smug" crossedArms />
      <g transform="translate(-40 0)">
        <Queue x={200} count={5} gap={120} s={0.55} />
      </g>
      <Tag x={500} y={460} text="the people below" size={42} scale={popAt(now, 467.2)} />
      <Tag x={760} y={220} text="no need to read anyone" size={42} color={RED} scale={popAt(now, 469.2)} />
    </Stage>
  );
};

// "So you stop, and the skill atrophies like any unused muscle."
export const P5S20Unused: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p5-dusty" top="#d9d4cc" bottom="#b9b2a6" />
      <Floor color="#8f877a" />
      <g transform={`translate(760 ${FLOOR_Y - 40})`}>
        <Dumbbell s={2.2} />
      </g>
      <HandText x={760} y={FLOOR_Y - 150} text="empathy" size={50} color={INK} />
      <Cobwebs x={200} y={150} s={1.5} opacity={ramp(now, 470.6, 471.4)} />
      <Dust x={760} y={FLOOR_Y - 100} now={now} />
      <Battery x={1420} y={420} level={ramp(now, 471.6, 473.2, 0.9, 0.08)} label="empathy skill" s={1.05} />
      <Tag x={1420} y={680} text="like an unused muscle" size={46} scale={popAt(now, 472.7)} />
    </Stage>
  );
};

// "That's not a moral failing. It's closer to a reflex shutting off."
export const P5S21Reflex: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const off = now > 476.8;
  return (
    <Stage>
      <Gradient id="p5-ref" top="#eef2ff" bottom="#cfd8ff" />
      <rect x={-80} y={-80} width={2080} height={1240} fill="#0d0a1c" stroke="none" opacity={off ? ramp(now, 476.8, 477.2, 0, 0.55) : 0} />
      <Tag x={560} y={420} text="a moral failing?" size={56} scale={popAt(now, 474.0)} />
      <Draw d="M 330 420 L 790 420" progress={ramp(now, 474.6, 474.9)} stroke={RED} strokeWidth={12} />
      <Switch x={1350} y={500} on={!off} s={1.2 * popAt(now, 475.3)} />
      <Title x={960} y={880} text="A REFLEX, SHUTTING OFF" size={90} color={off ? RED : INK} scale={popAt(now, 476.4)} />
    </Stage>
  );
};
