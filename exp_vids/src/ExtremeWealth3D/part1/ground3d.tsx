// 3D version — Section 3: GROUND RULE (1:08.6 – 1:28.2)
import React from "react";
import { Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { ChapterTag, Draw, HandText, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { BigNo, Tag } from "../../ExtremeWealth/lib/props";
import { GREEN, INK, RED, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain3D } from "../lib/Brain3D";
import { Ball, CamKey, Glow, Scene3D, camLerp, ease, toScreen } from "../lib/core";
import { BallotBox3D, BigHead3D, BrainLab3D, Chart3D, Classroom3D, Microscope3D, Pointer3D } from "../lib/sets";
import { Everyman3D } from "../lib/Toon";

const LabSky: React.FC = () => <Gradient id="sky3d-lab3" top="#4a2f8a" bottom="#1f1646" />;
const WallSky: React.FC = () => <Gradient id="sky3d-wall" top="#c9f2e3" bottom="#a9e3cf" />;

// White chalk writing that wipes on left → right, positioned in screen space
const Chalk: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly now: number; readonly at: number; readonly size?: number; readonly id: string }> = ({
  x,
  y,
  text,
  now,
  at,
  size = 64,
  id,
}) => {
  const p = ramp(now, at, at + 0.5);
  if (p <= 0) {
    return null;
  }
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x - 700} y={y - size} width={1400 * p} height={size * 2} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <HandText x={x} y={y} text={text} size={size} color="#f4f4ea" />
      </g>
    </g>
  );
};

// "Quick ground rule before we go anywhere. This is not a video about whether billionaires should exist or who deserves what."
export const S20GroundRule3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.9, 11.5], target: [0, 2.6, 0] };
  const title = toScreen(cam, [0, 4.35, -3.0]);
  const q1 = toScreen(cam, [0.4, 3.35, -3.0]);
  const q2 = toScreen(cam, [0.4, 2.45, -3.0]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<WallSky />}
      overlay={
        <>
          <Chalk id="c3d-1" x={title[0]} y={title[1]} text="GROUND RULE" now={now} at={68.8} size={84} />
          <Draw d={`M ${title[0] - 230} ${title[1] + 55} L ${title[0] + 230} ${title[1] + 55}`} progress={ramp(now, 69.3, 69.6)} stroke="#f4f4ea" strokeWidth={6} />
          <Chalk id="c3d-2" x={q1[0]} y={q1[1]} text="Should billionaires exist?" now={now} at={72.5} size={62} />
          <Chalk id="c3d-3" x={q2[0]} y={q2[1]} text="Who deserves what?" now={now} at={74.4} size={62} />
          <Stamp now={now} at={75.25} x={(q1[0] + q2[0]) / 2 + 60} y={(q1[1] + q2[1]) / 2} text={"NOT THIS\nVIDEO"} size={84} rotate={-10} />
          <ChapterTag now={now} at={68.7} label="GROUND RULE" color={GREEN} hold={2.4} />
        </>
      }
    >
      <Classroom3D />
      <Everyman3D pos={[-4.3, 0, 0.8]} rotY={0.55} talking rightArm={[115, 40]} rightItem={<Pointer3D />} />
    </Scene3D>
  );
};

// "I don't care about the politics, and honestly neither does the data."
export const S21Politics3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.8, 11.5], target: [0, 2.3, 0] };
  const pol = toScreen(cam, [0, 3.6, -3.0]);
  const data = toScreen(cam, [3.0, 3.75, 0.3]);
  const shrug = now > 76.1;
  return (
    <Scene3D
      cam={cam}
      backdrop={<WallSky />}
      overlay={
        <>
          <Chalk id="c3d-4" x={pol[0]} y={pol[1]} text="politics?" now={now} at={76.4} size={84} />
          <Draw d={`M ${pol[0] - 170} ${pol[1]} L ${pol[0] + 170} ${pol[1]}`} progress={ramp(now, 77.2, 77.4)} stroke="#ff8a8a" strokeWidth={10} />
          <Tag x={data[0]} y={data[1]} text="the data" size={48} scale={popAt(now, 78.6)} />
        </>
      }
    >
      <Classroom3D />
      <Everyman3D pos={[-2.8, 0, 0.6]} rotY={0.35} expr="smug" leftArm={shrug ? [115, 35] : [22, 8]} rightArm={shrug ? [115, 35] : [22, 8]} />
      <BallotBox3D pos={[0.3 + ramp(now, 77.1, 77.6, 0, 10), 0, 0.5]} s={popAt(now, 75.9)} />
      <Chart3D pos={[3.0, 0, 0.3]} s={popAt(now, 78.3)} shrug={ramp(now, 78.8, 79.1)} />
    </Scene3D>
  );
};

// "What I care about is what happens inside a human brain when the world stops saying no to it."
export const S22InsideBrain3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam = camLerp({ pos: [0, 2.8, 12.5], target: [0, 2.6, 0] }, { pos: [0, 2.7, 5.6], target: [0, 2.6, 0] }, ease(ramp(now, 81.2, 82.3)));
  const xray = ramp(now, 80.3, 80.9);
  const noFade = ramp(now, 83.9, 84.4);
  return (
    <Scene3D
      cam={cam}
      backdrop={<LabSky />}
      bg="#1f1646"
      overlay={
        <>
          <g opacity={1 - noFade} transform={`translate(0 ${-noFade * 60})`}>
            <BigNo x={1560} y={250} scale={popAt(now, 82.8) * 0.55} />
          </g>
          <HandText x={1560} y={410} text="the world stops saying..." size={46} color="#e8dcff" opacity={ramp(now, 82.9, 83.2) * (1 - noFade)} />
        </>
      }
    >
      <BrainLab3D now={now} />
      <BigHead3D pos={[0, 2.6, 0]} xray={xray} />
      {[-1, 1].map((x) => (
        <Ball key={x} pos={[x * 0.7, 3.0, 2.08]} r={1} scale={[0.14, 0.2, 0.08]} color={INK} opacity={1 - xray} />
      ))}
      <Brain3D pos={[0, 1.3, 0]} scale={0.9 * popAt(now, 80.5)} mood={now < 83.4 ? "happy" : "worried"} lookX={0.4} />
    </Scene3D>
  );
};

// "That's a scientific question, and the answer is genuinely creepy."
export const S23Creepy3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.5, 10.5], target: [0, 1.8, 0] };
  const scared = now > 87.1;
  const tag = toScreen(cam, [2.0, 3.9, 0]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<LabSky />}
      bg="#1f1646"
      light={1 - ramp(now, 86.9, 87.5, 0, 0.75)}
      overlay={
        <>
          <Tag x={tag[0]} y={tag[1]} text="SCIENCE ✓" size={52} color={GREEN} scale={popAt(now, 85.3) * ramp(now, 86.9, 87.2, 1, 0)} />
          <rect x={-80} y={-80} width={2080} height={1240} fill="#0b0716" stroke="none" opacity={ramp(now, 86.9, 87.5, 0, 0.35)} />
          {scared && <Title x={960} y={200} text="CREEPY." size={150} color={RED} rotate={-3} scale={popAt(now, 87.3, 10)} />}
          <rect x={-80} y={-80} width={2080} height={1240} fill={INK} stroke="none" opacity={ramp(now, 87.9, 88.2)} />
        </>
      }
    >
      <BrainLab3D now={now} />
      <Brain3D pos={[-1.3, 0, 0.3]} rotY={0.3} scale={1.15} mood={scared ? "scared" : "happy"} rightArm={scared ? 150 : 70} leftArm={scared ? 150 : 30} lookX={scared ? 0 : 0.8} />
      <Microscope3D pos={[2.0, 0, 0]} s={1.4 * popAt(now, 84.9)} />
      {scared &&
        [
          [-5, 3.5, -4],
          [5.2, 3.0, -4.5],
          [4.4, 1.2, -3],
        ].map(([x, y, z], i) => (
          <group key={i} visible={Math.sin(now * 3 + i) > -0.3}>
            <Glow pos={[x - 0.18, y, z]} r={0.1} color="#ffe066" intensity={3} />
            <Glow pos={[x + 0.18, y, z]} r={0.1} color="#ffe066" intensity={3} />
          </group>
        ))}
    </Scene3D>
  );
};
