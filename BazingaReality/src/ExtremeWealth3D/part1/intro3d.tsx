// 3D version — Section 2: INTRO / PROMISE (0:32 – 1:08.6)
import React from "react";
import { Gradient, TechGrid } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, ChapterTag, Draw, HandText, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { BLUE, GREEN, INK, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain3D } from "../lib/Brain3D";
import { Ball, CamKey, Floor, Glow, Limb, RBox, Scene3D, camLerp, ease, toScreen } from "../lib/core";
import {
  BrainLab3D,
  Car3D,
  Cloud3D,
  DramaMask3D,
  FoldedShirt3D,
  House3D,
  Magnifier3D,
  MoneyPile3D,
  Monitor3D,
  Smiley3D,
  Sparkles3D,
  Suburb3D,
  Theatre3D,
  Wire3D,
} from "../lib/sets";
import { Billionaire3D, Everyman3D, YesMan3D } from "../lib/Toon";

const BlueSky: React.FC = () => (
  <>
    <Gradient id="sky3d-blue" top="#6fc2ff" bottom="#dff3ff" />
    <circle cx={300} cy={190} r={100} fill="#fff4b0" stroke="none" />
  </>
);

// "Because I used to think extreme wealth just meant a nicer version of my life."
export const S13NicerLife3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.7, 11.5], target: [0, 2.1, 0] };
  const upgraded = now > 34.9;
  const tag = toScreen(cam, [2.3, 2.15, 0.4]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<BlueSky />}
      overlay={
        <>
          <Tag x={tag[0]} y={tag[1]} text="MY LIFE 2.0" color={GREEN} size={54} scale={popAt(now, 35.2)} rotate={-3} />
          <ChapterTag now={now} at={32.2} label="A DIFFERENT OPERATING SYSTEM" color={BLUE} hold={3.2} />
        </>
      }
    >
      <Suburb3D now={now} />
      <Everyman3D pos={[-2.9, 0, 0.6]} rotY={0.35} talking={now < 36.2} rightArm={[70 + Math.sin(now * 4) * 10, 50]} />
      {[0, 1, 2].map((i) => (
        <Ball key={i} pos={[-1.9 + i * 0.55, 3.2 + i * 0.45, 0.4]} r={(0.1 + i * 0.06) * popAt(now, 32.9 + i * 0.12)} color="#ffffff" shadow={false} />
      ))}
      <group position={[2.3, 3.9, -0.4]} scale={popAt(now, 33.3)}>
        <Cloud3D pos={[0, 0, 0]} s={1.9} />
      </group>
      <House3D pos={[2.3, 3.35, 0.7]} s={(upgraded ? 0.42 : 0.4) * popAt(now, 33.6)} big={upgraded} color={upgraded ? "#ffd84d" : "#f3c98b"} />
      {upgraded && <Sparkles3D now={now} count={10} spread={[3, 2, 1]} color="#ffe066" />}
    </Scene3D>
  );
};

// "A faster car, a bigger house, someone to fold my laundry."
export const S14Upgrades3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.8, 12.5], target: [0, 1.8, 0] };
  const carX = ramp(now, 36.4, 36.85, -15, -3.7) + Math.sin(ramp(now, 36.85, 37.2) * Math.PI) * 0.15;
  const car = toScreen(cam, [-3.7, 2.2, 0.6]);
  const house = toScreen(cam, [0.4, 5.1, -1]);
  const butler = toScreen(cam, [3.9, 3.7, 0.3]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<BlueSky />}
      overlay={
        <>
          <Tag x={car[0]} y={car[1]} text="faster car" size={46} scale={popAt(now, 36.9)} />
          <Tag x={house[0]} y={house[1]} text="bigger house" size={46} scale={popAt(now, 37.8)} />
          <Tag x={butler[0]} y={butler[1]} text="laundry folder" size={46} scale={popAt(now, 38.7)} />
        </>
      }
    >
      <Suburb3D now={now} />
      <Car3D pos={[carX, 0, 0.6]} wheelSpin={-now * 25} />
      <House3D pos={[0.4, 0, -1]} s={1.0 * popAt(now, 37.55)} big color="#ffd84d" />
      <YesMan3D pos={[3.9, 0, 0.3]} rotY={-0.4} scale={popAt(now, 38.3)} expr="happy" leftArm={[80, 80]} rightArm={[80, 80]} rightItem={<FoldedShirt3D />} />
    </Scene3D>
  );
};

// "But the more I looked into it, the clearer it became that extreme wealth isn't an upgraded version of your life."
export const S15NotUpgrade3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam = camLerp({ pos: [0.4, 2.6, 11], target: [0.6, 2.0, 0] }, { pos: [0.8, 2.5, 9.4], target: [0.9, 2.0, 0] }, ease(ramp(now, 39.4, 45.6)));
  const title = toScreen(cam, [2.1, 3.05, 0]);
  const up = toScreen(cam, [2.1, 0.75, 0.4]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<BlueSky />}
      overlay={
        <>
          <Title x={title[0]} y={title[1]} text={"EXTREME\nWEALTH"} size={84} color="#f5b700" scale={popAt(now, 39.8)} />
          <Tag x={up[0]} y={up[1]} text="⬆ UPGRADE" size={56} color={GREEN} scale={popAt(now, 42.8)} />
          <Draw d={`M ${up[0] - 190} ${up[1] - 45} L ${up[0] + 190} ${up[1] + 45}`} progress={ramp(now, 43.55, 43.7)} stroke={RED} strokeWidth={16} />
          <Draw d={`M ${up[0] - 190} ${up[1] + 45} L ${up[0] + 190} ${up[1] - 45}`} progress={ramp(now, 43.65, 43.8)} stroke={RED} strokeWidth={16} />
        </>
      }
    >
      <Suburb3D now={now} />
      <Everyman3D pos={[-2.3, 0, 0.5]} rotY={0.45} expr={now < 43.5 ? "neutral" : "shock"} rightArm={[85, 55]} rightItem={<Magnifier3D />} />
      <group position={[2.1, 0, 0]} scale={popAt(now, 39.7)}>
        <Limb from={[-1.0, 0, 0.2]} to={[-0.8, 2.4, -0.1]} radius={0.06} color="#8a5a3c" />
        <Limb from={[1.0, 0, 0.2]} to={[0.8, 2.4, -0.1]} radius={0.06} color="#8a5a3c" />
        <RBox pos={[0, 2.6, 0]} size={[3.3, 2.5, 0.12]} color="#ffffff" radius={0.08} />
        {[2.15, 1.9, 1.65].map((y) => (
          <RBox key={y} pos={[0, y, 0.07]} size={[2.4, 0.05, 0.02]} color="#cfcfcf" radius={0.01} />
        ))}
      </group>
    </Scene3D>
  );
};

// "It's a different operating system. It changes how you think, how you feel, and"
export const S16OperatingSystem3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam = camLerp({ pos: [0, 2.6, 10], target: [0, 2.4, 0] }, { pos: [0, 2.55, 8.6], target: [0, 2.45, 0] }, ease(ramp(now, 45.6, 49.9)));
  const center = toScreen(cam, [0, 2.55, 0.64]);
  const right = toScreen(cam, [2.0, 2.55, 0.64]);
  const k = (right[0] - center[0]) / 380; // screen scale relative to the 2D layout
  const glitching = now > 45.9 && now < 46.5;
  const jx = glitching ? Math.sin(now * 150) * 14 : 0;
  const load = ramp(now, 46.4, 49.6);
  return (
    <Scene3D
      cam={cam}
      backdrop={<TechGrid now={now} />}
      bg="#0c1433"
      overlay={
        <>
          <g transform={`translate(${center[0]} ${center[1]}) scale(${k})`}>
            {glitching && <Title x={jx - 8} y={-70} text={"BILLIONAIRE\nOS"} size={100} color="#ff3b6b" opacity={0.7} />}
            {glitching && <Title x={-jx + 8} y={-70} text={"BILLIONAIRE\nOS"} size={100} color="#3bf0ff" opacity={0.7} />}
            <Title x={jx} y={-70} text={"BILLIONAIRE\nOS"} size={100} color="#7dffb2" scale={popAt(now, 45.8)} />
            <rect x={-270} y={95} width={540} height={38} rx={12} stroke="#7dffb2" strokeWidth={5} />
            <rect x={-262} y={103} width={524 * load} height={22} rx={8} fill="#7dffb2" stroke="none" />
            <HandText x={0} y={165} text={`installing... ${Math.round(load * 100)}%`} size={40} color="#bfffe0" />
          </g>
          <Tag x={230} y={430} text="🧠 how you THINK" size={46} scale={popAt(now, 47.9)} rotate={-5} />
          <Tag x={1690} y={430} text="❤ how you FEEL" size={46} scale={popAt(now, 48.9)} rotate={5} />
        </>
      }
    >
      <Floor color="#13204a" />
      <Monitor3D pos={[0, 2.5, 0]} />
    </Scene3D>
  );
};

const WIRE_A: [number, number, number][] = [
  [0.6, 3.4, 0.6],
  [1.2, 3.9, 0.9],
  [1.9, 3.3, 1.0],
  [2.5, 3.9, 0.8],
  [3.1, 3.2, 0.6],
];
const WIRE_B: [number, number, number][] = [
  [0.5, 2.3, 0.7],
  [1.1, 1.7, 1.0],
  [1.8, 2.5, 1.1],
  [2.6, 1.8, 1.0],
  [3.2, 2.6, 0.6],
];
const WIRE_C: [number, number, number][] = [
  [0.9, 4.1, 0.2],
  [1.6, 4.5, 0.5],
  [2.3, 4.0, 0.6],
  [2.9, 4.4, 0.3],
];

// "This is the part that genuinely unsettled me. It physically rewires the organ doing all of that."
export const S17Rewires3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.5, 10.8], target: [0, 1.9, 0] };
  const zapping = now > 52.5;
  const organ = toScreen(cam, [1.85, 5.0, 0]);
  const top = toScreen(cam, [1.85, 3.9, 0]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<Gradient id="sky3d-lab2" top="#4a2f8a" bottom="#1f1646" />}
      overlay={
        <>
          <Tag x={organ[0]} y={organ[1]} text="THE ORGAN" size={54} scale={popAt(now, 53.6)} />
          <Arrow from={[organ[0], organ[1] + 40]} to={[top[0], top[1] - 10]} bend={0} progress={ramp(now, 53.8, 54.0)} color={WHITE} />
        </>
      }
    >
      <BrainLab3D now={now} />
      <Everyman3D pos={[-2.6, 0, 0.4]} rotY={0.4} expr={now < 51.2 ? "worried" : "shock"} leftArm={now < 51.2 ? [22, 8] : [150, 20]} rightArm={now < 51.2 ? [22, 8] : [150, 20]} />
      {now > 50.6 && <Ball pos={[-2.05, 3.05, 0.7]} r={1} scale={[0.07, 0.11, 0.07]} color="#8fd3ff" />}
      <Brain3D pos={[1.85 + (zapping ? Math.sin(now * 80) * 0.03 : 0), 0, 0]} scale={1.15 * popAt(now, 50.2)} mood={zapping ? "shock" : "neutral"} rotY={-0.25} />
      <Wire3D points={WIRE_A} progress={ramp(now, 52.6, 54.2)} color="#ffe066" />
      <Wire3D points={WIRE_B} progress={ramp(now, 52.9, 54.4)} color="#6fd3ff" />
      <Wire3D points={WIRE_C} progress={ramp(now, 53.2, 54.6)} color="#ff7ab6" />
      {zapping &&
        [0, 1, 2, 3].map((i) => (
          <Glow key={i} pos={[1.0 + i * 0.6, 3.6 + (i % 2) * 0.5, 0.9]} r={0.07} color="#ffe066" intensity={3} opacity={Math.sin(now * 30 + i * 2) > 0 ? 1 : 0} />
        ))}
    </Scene3D>
  );
};

// "So the question isn't whether money makes you happy,"
export const S18aWrongQuestion3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.5, 10.8], target: [0, 1.8, 0] };
  return (
    <Scene3D
      cam={cam}
      backdrop={<Gradient id="sky3d-yellow" top="#fff3b0" bottom="#ffd166" />}
      overlay={
        <>
          <Title x={960} y={230} text={"DOES MONEY MAKE\nYOU HAPPY?"} size={110} color={WHITE} scale={popAt(now, 56.2)} />
          <Draw d="M 420 160 L 1500 310" progress={ramp(now, 57.75, 57.95)} stroke={RED} strokeWidth={20} />
          <Tag x={960} y={430} text="wrong question" color={RED} size={56} scale={popAt(now, 57.9)} rotate={-3} />
        </>
      }
    >
      <Floor color="#f4a261" />
      <Everyman3D pos={[-3.4, 0, 0.5]} rotY={0.45} talking />
      <MoneyPile3D pos={[0.6, 0, 0]} s={1.5 * popAt(now, 55.3)} />
      <Smiley3D pos={[3.1, 1.6, -0.3]} s={popAt(now, 55.7)} />
    </Scene3D>
  );
};

// "it's whether enough money quietly deletes the parts of you that made you a decent person to begin with."
const PARTS_3D = [
  { text: "kindness", p: [-2.9, 3.6, 0] as [number, number, number], del: 59.7 },
  { text: "patience", p: [2.9, 3.5, 0] as [number, number, number], del: 60.3 },
  { text: "empathy", p: [-3.0, 1.5, 0.4] as [number, number, number], del: 60.9 },
  { text: "humility", p: [3.0, 1.5, 0.4] as [number, number, number], del: 61.5 },
];

export const S18bDeletes3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.5, 10.5], target: [0, 2.0, 0] };
  const progress = ramp(now, 59.6, 63.4);
  return (
    <Scene3D
      cam={cam}
      backdrop={<Gradient id="sky3d-del" top="#dfe7ff" bottom="#b8c6f0" />}
      overlay={
        <>
          {PARTS_3D.map((part, i) => {
            const gone = ramp(now, part.del, part.del + 0.25);
            const s = toScreen(cam, [part.p[0], part.p[1] - 0.75, part.p[2]]);
            return (
              <g key={part.text}>
                <Tag x={s[0]} y={s[1]} text={part.text} size={48} color={GREEN} scale={popAt(now, 58.2 + i * 0.2) * (1 - gone)} rotate={i % 2 ? 4 : -4} />
                {gone > 0 && gone < 1 && <Title x={s[0]} y={s[1] - 90} text="POOF" size={60} color={WHITE} opacity={1 - gone} />}
              </g>
            );
          })}
          <g transform={`translate(960 90) scale(${popAt(now, 59.5)})`}>
            <rect x={-330} y={-45} width={660} height={90} rx={16} fill={WHITE} strokeWidth={6} />
            <rect x={-310} y={-25} width={620 * progress} height={50} rx={10} fill={RED} stroke="none" />
            <HandText x={0} y={2} text={`DELETING: decent person... ${Math.round(progress * 100)}%`} size={40} color={INK} />
          </g>
        </>
      }
    >
      <Floor color="#9aa7c7" />
      <Billionaire3D pos={[0, 0, 0]} scale={1.1} heart={1 - progress * 0.45} heartDrain={progress * 0.6} expr={now < 61 ? "smug" : "neutral"} />
      {PARTS_3D.map((part, i) => {
        const gone = ramp(now, part.del, part.del + 0.25);
        return <Glow key={part.text} pos={part.p} r={0.35 * popAt(now, 58.2 + i * 0.2) * (1 - gone)} color="#5fe08a" intensity={0.8} />;
      })}
    </Scene3D>
  );
};

// "And if that sounds dramatic, stick around, because the science is worse than the drama."
export const S19Drama3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 67.2;
  const cam: CamKey = { pos: [0, 2.7, 11.5], target: [0, 2.2, 0] };
  const drama = popAt(now, 64.7) * ramp(now, hit, hit + 0.3, 1, 0.55);
  const waving = now > 65.3 && now < 66.3;
  return (
    <Scene3D
      cam={cam}
      bg="#1c0710"
      shake={shakeAt(now, hit, 0.08)}
      light={0.75}
      overlay={
        <>
          <Title x={450} y={300} text="DRAMA" size={100} color="#ff9ecb" scale={drama} rotate={-6} />
          <Title x={1350} y={310} text="SCIENCE" size={170} color="#6fe3ff" scale={popAt(now, hit, 9)} rotate={4} />
          <HandText x={880} y={250} text="<" size={160} color={WHITE} opacity={ramp(now, hit + 0.2, hit + 0.4)} />
          <Stamp now={now} at={hit + 0.35} x={1350} y={500} text="WORSE" size={70} />
        </>
      }
    >
      <Theatre3D open={ramp(now, 63.7, 64.4, 0.1, 1)} now={now} />
      <Everyman3D
        pos={[-0.6, 0, 0.6]}
        rotY={0.2}
        expr={now < hit ? "happy" : "shock"}
        rightArm={waving ? [150 + Math.sin(now * 14) * 20, 20] : [95, 60]}
        rightItem={now < 65.3 ? <DramaMask3D /> : undefined}
      />
    </Scene3D>
  );
};
