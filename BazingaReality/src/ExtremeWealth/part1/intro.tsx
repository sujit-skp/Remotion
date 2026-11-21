// Section 2 — INTRO / PROMISE (0:32 – 1:08.6)
import React from "react";
import { Brain } from "../lib/Brain";
import { BrainLab, Floor, Gradient, Spot, Suburb, TechGrid, Theatre } from "../lib/backgrounds";
import { Arrow, Cam, ChapterTag, Cloud, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Everyman, YesMan } from "../lib/Figure";
import { Car, DramaMask, FoldedShirt, House, Magnifier, Monitor, Tag } from "../lib/props";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../lib/theme";

// "Because I used to think extreme wealth just meant a nicer version of my life."
export const S13NicerLife: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const upgraded = now > 34.9;
  return (
    <Stage>
      <Suburb now={now} />
      <Everyman x={480} y={FLOOR_Y} scale={1.6} talking={now < 36.2} rightArm={70 + Math.sin(now * 4) * 10} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={640 + i * 60} cy={420 - i * 55} r={(12 + i * 7) * popAt(now, 32.9 + i * 0.12)} fill={WHITE} />
      ))}
      <Cloud x={1240} y={330} scale={1.45 * popAt(now, 33.3)} />
      <g transform={`translate(1240 400) scale(${0.42 * popAt(now, 33.6)})`}>
        <House x={0} y={0} big={upgraded} color={upgraded ? "#ffd84d" : "#f3c98b"} />
      </g>
      {upgraded &&
        [0, 1, 2, 3].map((i) => (
          <Sparkle key={i} x={1070 + i * 110} y={200 + (i % 2) * 150} size={26} now={now} phase={i} color={GOLD} />
        ))}
      <Tag x={1240} y={560} text="MY LIFE 2.0" color={GREEN} size={54} scale={popAt(now, 35.2)} rotate={-3} />
      <ChapterTag now={now} at={32.2} label="A DIFFERENT OPERATING SYSTEM" color={BLUE} hold={3.2} />
    </Stage>
  );
};

// "A faster car, a bigger house, someone to fold my laundry."
export const S14Upgrades: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const carX = ramp(now, 36.4, 36.85, -500, 380);
  return (
    <Stage>
      <Suburb now={now} />
      {now > 36.4 && now < 36.95 &&
        [0, 1, 2].map((i) => <path key={i} d={`M ${carX - 300 - i * 40} ${FLOOR_Y - 60 - i * 40} L ${carX - 460 - i * 40} ${FLOOR_Y - 60 - i * 40}`} strokeWidth={6} opacity={0.5} />)}
      <Car x={carX} scale={1.05} color={RED} wheelSpin={now * 900} />
      <Tag x={380} y={620} text="faster car" size={46} scale={popAt(now, 36.9)} />
      <House x={1000} scale={0.95 * popAt(now, 37.55)} big color="#ffd84d" />
      <Tag x={1000} y={300} text="bigger house" size={46} scale={popAt(now, 37.8)} />
      <YesMan x={1600} y={FLOOR_Y} scale={1.35 * popAt(now, 38.3)} facing={-1} leftArm={95} leftItem={<FoldedShirt />} expression="happy" />
      <Tag x={1600} y={330} text="laundry folder" size={46} scale={popAt(now, 38.7)} />
    </Stage>
  );
};

// "But the more I looked into it, the clearer it became that extreme wealth isn't an upgraded version of your life."
export const S15NotUpgrade: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Suburb now={now} />
      <Cam zoom={ramp(now, 39.4, 45.6, 1, 1.1)} fx={1000} fy={600}>
        <Everyman x={520} y={FLOOR_Y} scale={1.6} rightArm={105} rightItem={<Magnifier scale={1.4} />} expression={now < 43.5 ? "neutral" : "shock"} />
        <g transform={`translate(1300 540) scale(${popAt(now, 39.7)}) rotate(2)`}>
          <rect x={-300} y={-260} width={600} height={420} rx={20} fill={WHITE} strokeWidth={7} />
          <Title x={0} y={-130} text={"EXTREME\nWEALTH"} size={96} color={GOLD} />
          {[20, 70, 120].map((ly) => (
            <path key={ly} d={`M -220 ${ly} L 220 ${ly}`} strokeWidth={5} stroke="#c9c9c9" />
          ))}
        </g>
        <Tag x={1300} y={800} text="⬆ UPGRADE" size={60} color={GREEN} scale={popAt(now, 42.8)} />
        <Draw d="M 1110 750 L 1490 850" progress={ramp(now, 43.55, 43.7)} stroke={RED} strokeWidth={16} />
        <Draw d="M 1110 850 L 1490 750" progress={ramp(now, 43.65, 43.8)} stroke={RED} strokeWidth={16} />
      </Cam>
    </Stage>
  );
};

// "It's a different operating system. It changes how you think, how you feel, and"
export const S16OperatingSystem: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glitching = now > 45.9 && now < 46.5;
  const jx = glitching ? Math.sin(now * 150) * 14 : 0;
  const load = ramp(now, 46.4, 49.6);
  return (
    <Stage>
      <TechGrid now={now} />
      <Monitor x={960} y={470} scale={1.05}>
        {glitching && <Title x={jx - 8} y={-110} text={"BILLIONAIRE\nOS"} size={110} color="#ff3b6b" opacity={0.7} />}
        {glitching && <Title x={-jx + 8} y={-110} text={"BILLIONAIRE\nOS"} size={110} color="#3bf0ff" opacity={0.7} />}
        <Title x={jx} y={-110} text={"BILLIONAIRE\nOS"} size={110} color="#7dffb2" scale={popAt(now, 45.8)} />
        <rect x={-280} y={90} width={560} height={40} rx={12} stroke="#7dffb2" strokeWidth={5} />
        <rect x={-272} y={98} width={544 * load} height={24} rx={8} fill="#7dffb2" stroke="none" />
        <HandText x={0} y={165} text={`installing... ${Math.round(load * 100)}%`} size={40} color="#bfffe0" />
      </Monitor>
      <Tag x={260} y={420} text="🧠 how you THINK" size={46} scale={popAt(now, 47.9)} rotate={-5} />
      <Tag x={1660} y={420} text="❤ how you FEEL" size={46} scale={popAt(now, 48.9)} rotate={5} />
    </Stage>
  );
};

// "This is the part that genuinely unsettled me. It physically rewires the organ doing all of that."
export const S17Rewires: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zapping = now > 52.5;
  const wires = ramp(now, 52.6, 54.2);
  return (
    <Stage>
      <BrainLab now={now} />
      <Spot x={480} />
      <Spot x={1300} w={340} />
      <Everyman x={480} y={FLOOR_Y} scale={1.5} expression={now < 51.2 ? "worried" : "shock"} leftArm={now < 51.2 ? 30 : 150} rightArm={now < 51.2 ? 30 : 150} />
      <path d="M 560 430 Q 575 455 565 470 Q 550 480 543 465 Q 540 450 560 430 Z" fill="#8fd3ff" strokeWidth={4} opacity={ramp(now, 50.6, 50.9)} />
      <g transform={`translate(${zapping ? Math.sin(now * 80) * 4 : 0} 0)`}>
        <Brain x={1300} y={FLOOR_Y} scale={1.4 * popAt(now, 50.2)} mood={zapping ? "shock" : "neutral"} />
      </g>
      <g stroke="#ffe066" strokeWidth={7}>
        <Draw d="M 1080 420 C 1180 300 1250 520 1320 380 S 1480 300 1520 430" progress={wires} stroke="#ffe066" strokeWidth={7} />
        <Draw d="M 1100 560 C 1200 470 1290 650 1380 520 S 1500 560 1530 600" progress={ramp(now, 52.9, 54.4)} stroke="#6fd3ff" strokeWidth={7} />
        <Draw d="M 1150 330 C 1250 250 1340 420 1420 300" progress={ramp(now, 53.2, 54.6)} stroke="#ff7ab6" strokeWidth={7} />
      </g>
      {zapping &&
        [0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M ${1180 + i * 120} ${300 + (i % 2) * 40} l 20 -40 l -12 0 l 22 -44`}
            stroke="#ffe066"
            strokeWidth={6}
            opacity={Math.sin(now * 30 + i * 2) > 0 ? 1 : 0}
          />
        ))}
      <Tag x={1300} y={170} text="THE ORGAN" size={54} scale={popAt(now, 53.6)} />
      <Arrow from={[1300, 210]} to={[1300, 300]} bend={0} progress={ramp(now, 53.8, 54.0)} color={WHITE} />
    </Stage>
  );
};

// "So the question isn't whether money makes you happy,"
export const S18aWrongQuestion: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="q-bg" top="#fff3b0" bottom="#ffd166" />
      <Floor color="#f4a261" />
      <Title x={960} y={380} text={"DOES MONEY MAKE\nYOU HAPPY?"} size={120} color={WHITE} scale={popAt(now, 56.2)} />
      <Draw d="M 380 300 L 1540 470" progress={ramp(now, 57.75, 57.95)} stroke={RED} strokeWidth={20} />
      <Everyman x={260} y={FLOOR_Y} scale={1.3} expression="neutral" talking />
      <Tag x={960} y={700} text="wrong question" color={RED} size={56} scale={popAt(now, 57.9)} rotate={-3} />
    </Stage>
  );
};

// "it's whether enough money quietly deletes the parts of you that made you a decent person to begin with."
const PARTS = [
  { text: "kindness", x: 560, y: 330, del: 59.7 },
  { text: "patience", x: 1360, y: 300, del: 60.3 },
  { text: "empathy", x: 520, y: 620, del: 60.9 },
  { text: "humility", x: 1400, y: 620, del: 61.5 },
];

export const S18bDeletes: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const progress = ramp(now, 59.6, 63.4);
  return (
    <Stage>
      <GradientSoft />
      <Floor color="#9aa7c7" />
      <Billionaire x={960} y={FLOOR_Y} scale={1.6} heart={1 - progress * 0.45} heartDrain={progress * 0.6} expression={now < 61 ? "smug" : "neutral"} />
      {PARTS.map((p, i) => {
        const gone = ramp(now, p.del, p.del + 0.25);
        return (
          <g key={p.text}>
            <Tag x={p.x} y={p.y} text={p.text} size={52} color={GREEN} scale={popAt(now, 58.2 + i * 0.2) * (1 - gone)} rotate={i % 2 ? 4 : -4} />
            {gone > 0 && gone < 1 && <Title x={p.x} y={p.y} text="POOF" size={60} color={WHITE} opacity={1 - gone} />}
          </g>
        );
      })}
      <g transform={`translate(960 110) scale(${popAt(now, 59.5)})`}>
        <rect x={-330} y={-45} width={660} height={90} rx={16} fill={WHITE} strokeWidth={6} />
        <rect x={-310} y={-25} width={620 * progress} height={50} rx={10} fill={RED} stroke="none" />
        <HandText x={0} y={2} text={`DELETING: decent person... ${Math.round(progress * 100)}%`} size={40} color={INK} />
      </g>
    </Stage>
  );
};

const GradientSoft: React.FC = () => <Gradient id="del-bg" top="#dfe7ff" bottom="#b8c6f0" />;

// "And if that sounds dramatic, stick around, because the science is worse than the drama."
export const S19Drama: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 67.2;
  const drama = popAt(now, 64.7) * ramp(now, hit, hit + 0.3, 1, 0.55);
  return (
    <Stage>
      <Cam dx={shakeAt(now, hit, 12)}>
        <Theatre now={now} open={ramp(now, 63.7, 64.4, 0.2, 1)} />
        <Everyman
          x={760}
          y={FLOOR_Y}
          scale={1.6}
          rightArm={now > 65.3 && now < 66.3 ? 130 + Math.sin(now * 14) * 20 : 100}
          rightItem={now < 65.3 ? <DramaMask /> : undefined}
          expression={now < hit ? "happy" : "shock"}
        />
        <Title x={420} y={320} text="DRAMA" size={100} color="#ff9ecb" scale={drama} rotate={-6} />
        <Title x={1340} y={330} text="SCIENCE" size={170} color="#6fe3ff" scale={popAt(now, hit, 9)} rotate={4} />
        <HandText x={870} y={260} text="<" size={160} color={WHITE} opacity={ramp(now, hit + 0.2, hit + 0.4)} />
        <Stamp now={now} at={hit + 0.35} x={1340} y={520} text="WORSE" size={70} />
      </Cam>
    </Stage>
  );
};
