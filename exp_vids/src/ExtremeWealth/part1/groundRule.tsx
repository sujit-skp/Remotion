// Section 3 — GROUND RULE (1:08.6 – 1:28.2)
import React from "react";
import { Brain } from "../lib/Brain";
import { BrainLab, Classroom, Spot } from "../lib/backgrounds";
import { Cam, ChapterTag, Draw, HandText, Stage, Stamp, Title } from "../lib/draw";
import { Everyman } from "../lib/Figure";
import { BallotBox, BigNo, ChartBuddy, Microscope, Tag } from "../lib/props";
import { FLOOR_Y, GREEN, INK, RED, SceneProps, popAt, ramp, useNow } from "../lib/theme";

const Pointer: React.FC = () => <path d="M 0 0 L 90 -120" stroke="#8a5a3c" strokeWidth={9} />;

// Chalk-style text: white hand lettering that fades on like it's being written
const Chalk: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly now: number; readonly at: number; readonly size?: number }> = ({
  x,
  y,
  text,
  now,
  at,
  size = 64,
}) => {
  const p = ramp(now, at, at + 0.5);
  if (p <= 0) {
    return null;
  }
  return (
    <g>
      <defs>
        <clipPath id={`chalk-${at}`}>
          <rect x={x - 700} y={y - size} width={1400 * p} height={size * 2} />
        </clipPath>
      </defs>
      <g clipPath={`url(#chalk-${at})`}>
        <HandText x={x} y={y} text={text} size={size} color="#f4f4ea" />
      </g>
    </g>
  );
};

// "Quick ground rule before we go anywhere. This is not a video about whether billionaires should exist or who deserves what."
export const S20GroundRule: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Classroom>
        <Chalk x={960} y={215} text="GROUND RULE" now={now} at={68.8} size={96} />
        <Draw d="M 720 275 L 1200 275" progress={ramp(now, 69.3, 69.6)} stroke="#f4f4ea" strokeWidth={6} />
        <Chalk x={960} y={400} text="Should billionaires exist?" now={now} at={72.5} size={70} />
        <Chalk x={960} y={540} text="Who deserves what?" now={now} at={74.4} size={70} />
      </Classroom>
      <Everyman x={250} y={FLOOR_Y} scale={1.55} talking rightArm={120} rightItem={<Pointer />} />
      <Stamp now={now} at={75.25} x={1100} y={480} text={"NOT THIS\nVIDEO"} size={90} rotate={-10} />
      <ChapterTag now={now} at={68.7} label="GROUND RULE" color={GREEN} hold={2.4} />
    </Stage>
  );
};

// "I don't care about the politics, and honestly neither does the data."
export const S21Politics: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const push = ramp(now, 77.1, 77.6, 0, 1300);
  return (
    <Stage>
      <Classroom>
        <Chalk x={960} y={300} text="politics?" now={now} at={76.4} size={90} />
        <Draw d="M 780 300 L 1140 300" progress={ramp(now, 77.2, 77.4)} stroke="#ff8a8a" strokeWidth={10} />
      </Classroom>
      <Everyman x={420} y={FLOOR_Y} scale={1.6} expression="smug" leftArm={now > 76.1 ? 125 : 30} rightArm={now > 76.1 ? 125 : 30} />
      <g transform={`translate(${push} 0)`}>
        <BallotBox x={900} scale={popAt(now, 75.9)} />
      </g>
      <ChartBuddy x={1450} scale={1.05 * popAt(now, 78.3)} shrug={ramp(now, 78.8, 79.1)} />
      <Tag x={1450} y={430} text="the data" size={48} scale={popAt(now, 78.6)} />
    </Stage>
  );
};

// "What I care about is what happens inside a human brain when the world stops saying no to it."
export const S22InsideBrain: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zoom = ramp(now, 81.2, 82.2, 1, 2.1);
  const noFade = ramp(now, 83.9, 84.4);
  return (
    <Stage>
      <BrainLab now={now} />
      <Cam zoom={zoom} fx={960} fy={460}>
        {/* Big side-profile head with an x-ray window */}
        <path
          d="M 700 900 L 700 760 Q 560 700 560 470 Q 560 180 900 160 Q 1260 150 1300 430 L 1380 560 L 1310 590 L 1320 680 Q 1320 760 1200 760 L 1150 760 L 1150 900 Z"
          fill="#ffe0c7"
          strokeWidth={8}
        />
        <circle cx={930} cy={430} r={210} fill="#d7ecff" strokeWidth={6} opacity={ramp(now, 80.4, 80.8)} />
        <Brain x={930} y={560} scale={0.72 * popAt(now, 80.6)} mood={now < 83.4 ? "happy" : "worried"} lookX={0.5} />
      </Cam>
      <g opacity={1 - noFade} transform={`translate(0 ${-noFade * 60})`}>
        <BigNo x={1560} y={260} scale={popAt(now, 82.8) * 0.55} />
      </g>
      <HandText x={1560} y={420} text="the world stops saying..." size={46} color="#e8dcff" opacity={ramp(now, 82.9, 83.2) * (1 - noFade)} />
    </Stage>
  );
};

// "That's a scientific question, and the answer is genuinely creepy."
export const S23Creepy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dark = ramp(now, 86.9, 87.5, 0, 0.62);
  const scared = now > 87.1;
  return (
    <Stage>
      <BrainLab now={now} />
      <Spot x={760} w={330} />
      <Microscope x={1260} scale={1.5 * popAt(now, 84.9)} />
      <Brain x={760} y={FLOOR_Y} scale={1.45} mood={scared ? "scared" : "happy"} rightArm={scared ? 150 : 70} leftArm={scared ? 150 : 30} lookX={scared ? 0 : 0.8} />
      <Tag x={1250} y={380} text="SCIENCE ✓" size={52} color={GREEN} scale={popAt(now, 85.3)} />
      <rect x={-80} y={-80} width={2080} height={1240} fill="#0b0716" stroke="none" opacity={dark} />
      {scared && (
        <g opacity={ramp(now, 87.2, 87.5)}>
          <Title x={960} y={240} text="CREEPY." size={150} color={RED} rotate={-3} scale={popAt(now, 87.3, 10)} />
          {[
            [300, 420],
            [1620, 380],
            [1500, 780],
          ].map(([x, y], i) => (
            <g key={i} opacity={Math.sin(now * 3 + i) > -0.3 ? 1 : 0}>
              <ellipse cx={x - 22} cy={y} rx={14} ry={9} fill="#ffe066" stroke="none" />
              <ellipse cx={x + 22} cy={y} rx={14} ry={9} fill="#ffe066" stroke="none" />
            </g>
          ))}
        </g>
      )}
      <rect x={-80} y={-80} width={2080} height={1240} fill={INK} stroke="none" opacity={ramp(now, 87.9, 88.2)} />
    </Stage>
  );
};
