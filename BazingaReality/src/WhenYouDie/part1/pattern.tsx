// PART 1, sequences G–K (0:54.2 – 1:29.2): the edge, the title, 1. THE PATTERN, the moment of crisis
import React from "react";
import { random } from "remotion";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import {
  Arrow,
  ChapterTag,
  Draw,
  HandText,
  Sparkle,
  Stage,
  Stamp,
  Title,
} from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { PuzzlePiece } from "../../ExtremeWealth/lib/props7";
import {
  FLOOR_Y,
  GOLD,
  H,
  INK,
  RED,
  SceneProps,
  W,
  WHITE,
  popAt,
  ramp,
  useNow,
} from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { STAGES, StageIcon } from "../lib/icons";
import { StoryCard } from "../lib/props";
import { Glow, GlowDoor, StarSky } from "../lib/spirit";
import { ERSet } from "./opening";

// G — "So what is this common pattern? What is this shared story of the first moments at the edge of
// life and death? And what does it reveal about what awaits all of us?"
const CROWD = [
  { x: 140, s: 1.35, shirt: "#ff8a3d", hair: "none" as const, hc: "#8a6a4a" },
  { x: 330, s: 1.45, shirt: "#9b59d0", hair: "long" as const, hc: "#3b2a20" },
  { x: 520, s: 1.3, shirt: "#2f9e44", hair: "short" as const, hc: "#8a6a4a" },
  { x: 720, s: 1.4, shirt: "#ff6fa1", hair: "bun" as const, hc: "#3b2a20" },
];
export const G_Edge: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const edge = 1120;
  const walk = ease(ramp(now, 54.2, 55.6));
  const walking = now > 54.2 && now < 55.6;
  const crowdIn = ease(ramp(now, 60.0, 61.6));
  const crowdWalking = now > 60.0 && now < 61.6;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [54.16, 1.35, 860, 560],
          [59.9, 1.35, 860, 560],
          [61.8, 1, 960, 540],
        ]}
      >
        <rect
          x={-80}
          y={-80}
          width={edge + 80}
          height={H + 160}
          fill="#aee3ff"
          stroke="none"
        />
        <rect
          x={-80}
          y={FLOOR_Y}
          width={edge + 80}
          height={220}
          fill="#7cc36a"
          stroke="none"
        />
        <rect
          x={edge}
          y={-80}
          width={W - edge + 80}
          height={H + 160}
          fill="#1b1446"
          stroke="none"
        />
        {new Array(16).fill(true).map((_, i) => (
          <Sparkle
            key={i}
            x={edge + 60 + random(`gx${i}`) * (W - edge - 60)}
            y={random(`gy${i}`) * 900}
            size={6 + random(`gs${i}`) * 8}
            now={now}
            phase={i}
          />
        ))}
        <Glow
          id="g-far"
          x={1600}
          y={620}
          r={380}
          color="#fff1c2"
          opacity={0.5 + 0.2 * Math.sin(now * 2)}
        />
        {now > 60.1 && (
          <g opacity={ramp(now, 60.2, 60.9)}>
            <GlowDoor
              id="g-door"
              x={1620}
              y={FLOOR_Y}
              s={1.1}
              open={0.85 + 0.1 * Math.sin(now * 2)}
            />
          </g>
        )}
        <path d={`M -80 ${FLOOR_Y} L ${edge} ${FLOOR_Y}`} strokeWidth={6} />
        <rect
          x={edge - 8}
          y={-80}
          width={16}
          height={H + 160}
          fill={GOLD}
          stroke="none"
          opacity={0.6 + 0.4 * ramp(now, 58.09, 58.4)}
        />
        {CROWD.map((p, i) => (
          <Figure
            key={p.x}
            x={p.x - 900 * (1 - crowdIn)}
            y={FLOOR_Y}
            scale={p.s}
            shirt={p.shirt}
            hair={p.hair}
            hairColor={p.hc}
            walkPhase={crowdWalking ? now * 9 + i : undefined}
            expression={now > 61.6 ? "shock" : "neutral"}
            blinkOffset={i * 20}
          />
        ))}
        <Everyman
          x={480 + 500 * walk}
          y={FLOOR_Y}
          scale={1.6}
          walkPhase={walking ? now * 9 : undefined}
          expression={now > 58.1 ? "shock" : "neutral"}
          rightArm={now > 58.1 && now < 60 ? 100 : 30}
        />
        {[
          { x: 760, y: 280, at: 55.1, s: 1 },
          { x: 1010, y: 230, at: 56.4, s: 0.8 },
          { x: 600, y: 330, at: 57.2, s: 0.7 },
        ].map((q) => (
          <Title
            key={q.x}
            x={q.x}
            y={q.y + Math.sin(now * 2 + q.x) * 10}
            text="?"
            size={150}
            color={GOLD}
            scale={q.s * popAt(now, q.at, 9) * ramp(now, 59.9, 60.3, 1, 0)}
            rotate={Math.sin(now * 2 + q.x) * 8}
          />
        ))}
        <Title
          x={420}
          y={330}
          text="LIFE"
          size={110}
          color="#2f9e44"
          scale={popAt(now, 58.42)}
        />
        <Title
          x={1420}
          y={260}
          text="DEATH"
          size={110}
          color="#c9c1e6"
          scale={popAt(now, 58.79)}
        />
      </Shot>
    </Stage>
  );
};

// H — "Today we're piecing together the puzzle of the near death experience to understand what it tells
// us about consciousness, life, and the final frontier."
const PIECES = [
  { x: 860, y: 330, from: [-300, -200], color: "#6fd3ff", at: 63.3 },
  { x: 1060, y: 330, from: [2200, -200], color: GOLD, at: 63.7 },
  { x: 860, y: 530, from: [-300, 1300], color: "#ff8fb1", at: 64.1 },
  { x: 1060, y: 530, from: [2200, 1300], color: "#9c7cff", at: 64.5 },
] as const;
export const H_Title: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const titleIn = 65.6;
  const dim = ramp(now, titleIn - 0.2, titleIn + 0.3, 1, 0.35);
  return (
    <Stage>
      <StarSky now={now} id="h-sky" top="#1a1446" bottom="#4a2f8a" />
      <Glow
        id="h-glow"
        x={960}
        y={430}
        r={560}
        color="#b59cff"
        opacity={0.45}
      />
      <g opacity={dim}>
        {PIECES.map((p) => {
          const k = ease(ramp(now, p.at, p.at + 0.6));
          return (
            <PuzzlePiece
              key={p.color}
              x={p.from[0] + (p.x - p.from[0]) * k}
              y={p.from[1] + (p.y - p.from[1]) * k}
              s={1}
              color={p.color}
            />
          );
        })}
      </g>
      <Title
        x={W / 2}
        y={420}
        text="WHEN YOU DIE"
        size={180}
        color={WHITE}
        scale={popAt(now, titleIn, 11)}
      />
      <Tag
        x={W / 2}
        y={610}
        text="THE NEAR-DEATH EXPERIENCE"
        size={56}
        color="#4a2f8a"
        scale={popAt(now, 66.3)}
      />
      <Tag
        x={470}
        y={860}
        text="CONSCIOUSNESS"
        size={54}
        color="#1f63c6"
        scale={popAt(now, 68.75)}
        rotate={-3}
      />
      <Tag
        x={960}
        y={860}
        text="LIFE"
        size={54}
        color="#2f9e44"
        scale={popAt(now, 69.45)}
        rotate={2}
      />
      <Tag
        x={1450}
        y={860}
        text="THE FINAL FRONTIER"
        size={54}
        color={RED}
        scale={popAt(now, 71.0)}
        rotate={-2}
      />
    </Stage>
  );
};

// I — "When you look at thousands of accounts, a common narrative emerges. Researchers have identified a
// recurring sequence that many people report when they are near death."
// The common story card rises out of the pile and grows into the whiteboard.
const STEP_AT = [75.8, 76.45, 77.05, 77.65, 78.25, 78.85];
const BOARD = { x: 1030, y: 450, w: 1600, h: 640 };
export const I_Sequence: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rise = ease(ramp(now, 74.0, 74.9));
  const grow = ease(ramp(now, 74.99, 75.6));
  const board = ramp(now, 75.35, 75.7);
  const pileDown = 700 * ease(ramp(now, 75.0, 75.6));
  const wall = ramp(now, 75.1, 75.8);
  const sciX = ramp(now, 75.3, 76.1, -250, 60);
  const drawing = STEP_AT.findIndex(
    (t, i) => now >= t && now < (STEP_AT[i + 1] ?? t + 0.6),
  );
  const pile = new Array(26).fill(true).map((_, i) => {
    const row = i < 9 ? 0 : i < 16 ? 1 : i < 21 ? 2 : i < 24 ? 3 : 4;
    const first = [0, 9, 16, 21, 24][row];
    const n = [9, 7, 5, 3, 2][row];
    return {
      x: 960 + (i - first - (n - 1) / 2) * 190 + (random(`p${i}`) - 0.5) * 40,
      y: 900 - row * 85 + (random(`q${i}`) - 0.5) * 20,
      r: (random(`r${i}`) - 0.5) * 30,
      at: 71.8 + i * 0.03,
    };
  });
  const cardX = 960 + (BOARD.x - 960) * grow;
  const cardY = 560 - 200 * rise + (BOARD.y - 360) * grow;
  return (
    <Stage>
      <Gradient id="i-bg" top="#4a3a9a" bottom="#231c52" />
      {wall > 0 && (
        <g opacity={wall}>
          <Gradient id="i-wall" top="#dfe8ff" bottom="#c4d3f5" />
          <Floor color="#8e9ab8" />
        </g>
      )}
      <g transform={`translate(0 ${pileDown})`}>
        {pile.map((p, i) => (
          <StoryCard
            key={i}
            x={p.x}
            y={p.y + 400 * (1 - popAt(now, p.at, 14))}
            s={0.42}
            rotate={p.r}
          />
        ))}
        <Draw
          d="M 160 880 Q 400 760 640 830 T 1120 780 T 1560 850 Q 1700 700 1100 600"
          progress={ramp(now, 73.46, 74.1)}
          opacity={ramp(now, 74.9, 75.1, 1, 0)}
          stroke={GOLD}
          strokeWidth={10}
        />
      </g>
      {board < 1 && (
        <StoryCard
          x={cardX}
          y={cardY}
          s={(1.1 + 2.3 * grow) * rise}
          glow={1 - grow}
          title={grow < 0.3 ? "the common story" : undefined}
        />
      )}
      {board > 0 && (
        <g opacity={board}>
          <rect
            x={BOARD.x - BOARD.w / 2}
            y={BOARD.y - BOARD.h / 2}
            width={BOARD.w}
            height={BOARD.h}
            rx={16}
            fill={WHITE}
            strokeWidth={8}
          />
          <rect
            x={260}
            y={770}
            width={1540}
            height={24}
            rx={6}
            fill="#a8b3c8"
            strokeWidth={5}
          />
        </g>
      )}
      <HandText
        x={BOARD.x}
        y={200}
        text="THE SEQUENCE"
        size={72}
        color="#7b4bd6"
        scale={popAt(now, 75.5)}
      />
      {STAGES.map((st, i) => {
        const x = 400 + i * 255;
        return (
          <g key={st.key}>
            <StageIcon
              stage={st.key}
              x={x}
              y={420}
              s={0.95 * popAt(now, STEP_AT[i])}
            />
            <HandText
              x={x}
              y={590}
              text={st.label.replace(" ", "\n")}
              size={40}
              color={INK}
              scale={popAt(now, STEP_AT[i] + 0.15)}
            />
            {i < STAGES.length - 1 && (
              <Arrow
                from={[x + 95, 420]}
                to={[x + 160, 420]}
                bend={0}
                progress={ramp(now, STEP_AT[i] + 0.3, STEP_AT[i] + 0.5)}
                width={6}
                color="#8a8f98"
              />
            )}
          </g>
        );
      })}
      <Tag
        x={500}
        y={250}
        text="1000s of accounts"
        size={56}
        scale={popAt(now, 72.3) * ramp(now, 73.9, 74.1, 1, 0)}
        rotate={-4}
      />
      {now > 75.25 && (
        <Scientist
          x={sciX}
          y={FLOOR_Y}
          scale={1.6}
          walkPhase={now > 75.3 && now < 76.1 ? now * 9 : undefined}
          rightArm={drawing >= 0 ? 115 : 40}
          expression="happy"
        />
      )}
      <ChapterTag
        now={now}
        at={71.7}
        label="1. THE PATTERN"
        color="#7b4bd6"
        hold={3.1}
      />
    </Stage>
  );
};

// J — "It doesn't happen to everyone, and not every story includes every stage, but the similarities are undeniable."
const GRID = [
  [1, 1, 1, 0, 1, 1],
  [1, 0, 1, 1, 1, 0],
  [1, 1, 1, 1, 0, 1],
  [0, 1, 1, 1, 1, 1],
];
export const J_Undeniable: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cols = ramp(now, 84.0, 84.6);
  return (
    <Stage>
      <Gradient id="j-bg" top="#efe8ff" bottom="#d6c9fb" />
      {STAGES.map((st, c) => (
        <g key={st.key}>
          <rect
            x={640 + c * 200 - 80}
            y={150}
            width={160}
            height={800}
            rx={40}
            fill={st.color}
            stroke="none"
            opacity={0.28 * cols}
          />
          <StageIcon
            stage={st.key}
            x={640 + c * 200}
            y={230}
            s={0.62 * popAt(now, 80.2 + c * 0.08)}
          />
        </g>
      ))}
      {GRID.map((row, r) => (
        <g key={r}>
          <HandText
            x={330}
            y={400 + r * 150}
            text={`story ${r + 1}`}
            size={50}
            color="#6a5a8a"
            scale={popAt(now, 80.9 + r * 0.55)}
          />
          {row.map((v, c) => {
            const appear = popAt(now, 80.95 + r * 0.55 + c * 0.07, 14);
            const cx = 640 + c * 200;
            const cy = 400 + r * 150;
            return v ? (
              <path
                key={c}
                d={`M ${cx - 34} ${cy} L ${cx - 8} ${cy + 26} L ${cx + 38} ${cy - 30}`}
                stroke="#2f9e44"
                strokeWidth={14}
                transform={`translate(${cx} ${cy}) scale(${appear}) translate(${-cx} ${-cy})`}
              />
            ) : (
              <circle
                key={c}
                cx={cx}
                cy={cy}
                r={30 * appear}
                stroke="#b6a9d6"
                strokeWidth={5}
                strokeDasharray="8 8"
              />
            );
          })}
        </g>
      ))}
      <Tag
        x={1560}
        y={95}
        text="not every stage"
        size={44}
        color="#6a5a8a"
        scale={popAt(now, 83.0) * ramp(now, 84.9, 85.1, 1, 0)}
        rotate={3}
      />
      <Stamp
        now={now}
        at={85.25}
        x={960}
        y={620}
        text="UNDENIABLE"
        size={110}
      />
    </Stage>
  );
};

// K — "It all seems to begin at the moment of crisis." Back in the same ER, heart racing.
export const K_Crisis: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [86.48, 1, 960, 540],
          [87.6, 1.1, 1200, 520],
          [89.2, 1.6, 1400, 420],
        ]}
      >
        <ERSet
          now={now}
          alarm={ramp(now, 87.2, 88.4, 0.2, 1)}
          expression={now < 88.2 ? "worried" : "shock"}
          rate={ramp(now, 86.5, 88.2, 1.2, 2.4)}
          flatAt={88.5}
        />
      </Shot>
      {now > 88.39 && (
        <rect
          x={-80}
          y={-80}
          width={W + 160}
          height={H + 160}
          fill={WHITE}
          stroke="none"
          opacity={ramp(now, 88.39, 88.5) * ramp(now, 88.5, 89.2, 0.7, 0)}
        />
      )}
    </Stage>
  );
};
