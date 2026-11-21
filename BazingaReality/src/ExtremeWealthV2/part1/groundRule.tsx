// PART 1, section 3 — GROUND RULE (1:08.3 – 1:28.2). The classroom, then a zoom into Everyman's head.
import React from "react";
import { random } from "remotion";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { BrainLab, Classroom, Spot } from "../../ExtremeWealth/lib/backgrounds";
import { Bubble, ChapterTag, Draw, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman } from "../../ExtremeWealth/lib/Figure";
import { BallotBox, ChartBuddy, Globe, Microscope, Tag } from "../../ExtremeWealth/lib/props";
import { FLOOR_Y, GREEN, H, INK, RED, SceneProps, W, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot } from "../../WhenYouDie/lib/camera";
import { Chalk, Eraser, FULL, HeadProfile, track } from "../lib/p1-props";

const Pointer: React.FC = () => <path d="M 0 0 L 90 -120" stroke="#8a5a3c" strokeWidth={9} />;

// I — "Quick ground rule before we go anywhere. This is not a video about whether billionaires should exist or who
// deserves what. I don't care about the politics, and honestly neither does the data. What I care about is what
// happens inside..." — then the camera flies into Everyman's head.
export const I_GroundRule: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const wipe = ramp(now, 75.45, 75.85, 1, 0);
  const eraserX = ramp(now, 75.35, 75.95, 250, 1700);
  const push = ramp(now, 77.1, 77.6);
  const me = track(now, [
    [79.3, 210],
    [80.1, 900],
  ]);
  const shoo = now > 76.9 && now < 77.5;
  const tap = now > 80.2;
  const dataOut = ramp(now, 79.2, 79.6);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [68.3, 1, 960, 540],
          [80.3, 1, 960, 540],
          [81.0, 4.5, 905, 504],
        ]}
      >
        <Classroom>
          <g opacity={wipe}>
            <Chalk id="ew2p1-ch1" x={960} y={215} text="GROUND RULE" now={now} at={68.92} size={96} />
            <Draw d="M 720 275 L 1200 275" progress={ramp(now, 69.4, 69.7)} stroke="#f4f4ea" strokeWidth={6} />
            <Chalk id="ew2p1-ch2" x={960} y={400} text="Should billionaires exist?" now={now} at={72.67} size={70} />
            <Chalk id="ew2p1-ch3" x={960} y={540} text="Who deserves what?" now={now} at={74.18} size={70} />
          </g>
          <g opacity={ramp(now, 79.1, 79.4, 1, 0)}>
            <Chalk id="ew2p1-ch4" x={960} y={300} text="politics?" now={now} at={76.46} size={90} />
            <Draw d="M 780 300 L 1140 300" progress={ramp(now, 77.2, 77.4)} stroke="#ff8a8a" strokeWidth={10} />
          </g>
        </Classroom>
        <g opacity={wipe}>
          <Stamp now={now} at={74.9} x={1100} y={470} text={"NOT THIS\nVIDEO"} size={90} rotate={-10} />
        </g>
        {now > 75.3 && now < 76.0 && <Eraser x={eraserX} y={400 + Math.sin(now * 30) * 90} />}
        <g transform={`translate(${push * 1300} ${-push * 200}) rotate(${push * 90} 1000 850)`}>
          <BallotBox x={1000} scale={1.2 * popAt(now, 76.4)} />
        </g>
        <g opacity={1 - dataOut} transform={`translate(${dataOut * 400} 0)`}>
          <ChartBuddy x={1250} scale={1.15 * popAt(now, 78.12)} shrug={ramp(now, 78.5, 78.8)} />
          <Tag x={1250} y={470} text="the data" size={48} scale={popAt(now, 78.3)} />
        </g>
        <Everyman
          x={me.v}
          y={FLOOR_Y}
          scale={1.65}
          walkPhase={me.moving ? now * 9 : undefined}
          talking={now < 79.3}
          expression={shoo ? "smug" : tap ? "happy" : "neutral"}
          rightArm={tap ? 165 : shoo ? 110 : me.moving ? 30 : 120}
          leftArm={shoo ? 110 : 30}
          rightItem={now < 79.3 ? <Pointer /> : undefined}
        />
      </Shot>
      <ChapterTag now={now} at={68.66} label="GROUND RULE" color={GREEN} hold={2.4} />
      {FULL("#4a2f8a", ramp(now, 80.7, 81.0))}
    </Stage>
  );
};

// J — "...a human brain when the world stops saying no to it. That's a scientific question, and the answer is genuinely creepy."
const EYES = [
  [1790, 190],
  [1830, 560],
  [1840, 860],
  [1480, 120],
] as const;
export const J_Creepy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const scared = now > 87.14;
  const world = popAt(now, 83.11) * ramp(now, 85.6, 85.9, 1, 0);
  const noOut = ramp(now, 83.92, 84.3);
  const ego = ramp(now, 84.7, 85.3);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [81.0, 2.4, 760, 481],
          [82.0, 1, 960, 540],
          [85.6, 1, 960, 540],
          [86.3, 1.15, 1100, 560],
          [88.2, 1.2, 1100, 560],
        ]}
      >
        <BrainLab now={now} />
        <Spot x={760} w={460} />
        <HeadProfile x={760} y={520} s={1.3} xray={1}>
          <Brain
            x={0}
            y={120}
            scale={0.85 + 0.08 * ego}
            mood={scared ? "scared" : "happy"}
            leftArm={scared ? 150 : ego > 0 ? 150 : 40}
            rightArm={scared ? 150 : ego > 0 ? 150 : 40}
            lookX={scared ? 0 : 0.8}
          />
        </HeadProfile>
        {world > 0.01 && (
          <g>
            <Globe x={1620} y={660} scale={0.45 * world} now={now} id="ew2p1-globe2" />
            <Tag x={1620} y={830} text="the world" size={44} scale={world} />
            <Bubble x={1620} y={330} w={240} h={150} tx={1620} ty={520} text="NO!" size={90} color={RED} bold scale={popAt(now, 83.15) * (1 - noOut) * world} />
            <Bubble x={1620} y={330} w={260} h={150} tx={1620} ty={520} text="YES!" size={84} color={GREEN} bold scale={popAt(now, 84.67) * world} />
          </g>
        )}
        <Microscope x={1620} scale={1.5 * popAt(now, 86.05)} />
        <Tag x={1620} y={420} text="SCIENCE ✓" size={52} color={GREEN} scale={popAt(now, 86.36)} />
      </Shot>
      {FULL("#4a2f8a", ramp(now, 81.0, 81.35, 1, 0))}
      {FULL("#0b0716", ramp(now, 86.95, 87.35, 0, 0.62))}
      {scared && (
        <g opacity={ramp(now, 87.2, 87.5)}>
          {EYES.map(([x, y], i) => (
            <g key={i} opacity={Math.sin(now * 3 + i + random(`ew2p1-e${i}`)) > -0.3 ? 1 : 0}>
              <ellipse cx={x - 22} cy={y} rx={14} ry={9} fill="#ffe066" stroke="none" />
              <ellipse cx={x + 22} cy={y} rx={14} ry={9} fill="#ffe066" stroke="none" />
            </g>
          ))}
          <Title x={W / 2} y={190} text="CREEPY." size={150} color={RED} rotate={-3} scale={popAt(now, 87.42, 10)} />
        </g>
      )}
      <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={INK} stroke="none" opacity={ramp(now, 87.9, 88.2)} />
    </Stage>
  );
};
