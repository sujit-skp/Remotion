// PART 5, sequences E–G (7:07.1 – 7:57.9): Vohs' money priming, Keltner's Power Paradox, the unused muscle
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import {
  Arrow,
  Bubble,
  Cloud,
  Draw,
  HandText,
  Stage,
  Title,
} from "../../ExtremeWealth/lib/draw";
import {
  Billionaire,
  Everyman,
  Figure,
  Scientist,
} from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery } from "../../ExtremeWealth/lib/props2";
import { Clipboard } from "../../ExtremeWealth/lib/props3";
import { Dumbbell } from "../../ExtremeWealth/lib/props4";
import {
  Cobwebs,
  Dust,
  Knob,
  Switch,
  WordTiles,
} from "../../ExtremeWealth/lib/props5";
import { PaperStack } from "../../ExtremeWealth/lib/props6";
import {
  BLUE,
  FLOOR_Y,
  GOLD,
  GREEN,
  H,
  INK,
  ORANGE,
  PURPLE,
  RED,
  SceneProps,
  W,
  WHITE,
  popAt,
  ramp,
  shakeAt,
  useNow,
} from "../../ExtremeWealth/lib/theme";
import { Shot } from "../../WhenYouDie/lib/camera";
import { OfficeChair, Whiteboard, during, hopY, mv } from "../lib/p5-props";

const out = (now: number, a: number, d = 0.3) => ramp(now, a, a + d, 1, 0);

// E — "And it's not just Piff. Kathleen Vohs ran a series of studies where she just made people think about money before
// a task. Literally having them unscramble sentences with words like cash and salary. Merely thinking about money made
// people more self-interested, less helpful, and physically more distant. When given the chance, they moved their chairs
// further away from the person they were about to meet. They didn't have money, they'd just read the word and the
// empathy was already dialing down."
const BOARD = { x: 1470, y: 300, w: 760, h: 360 };
export const E_Vohs: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const piffX = mv(now, 427.9, 428.8, 360, -260);
  const vohsX =
    now < 442.8
      ? mv(now, 429.0, 429.9, -260, 360)
      : mv(now, 442.8, 443.8, 360, -260);
  const vohsWalk = during(now, 429.0, 429.9) || during(now, 442.8, 443.8);
  const sit = now > 443.2;
  const pX = mv(now, 444.3, 445.6, 900, 560);
  const strX =
    now < 447.4
      ? mv(now, 443.0, 444.1, 2150, 1480)
      : mv(now, 447.4, 448.4, 1480, 2250);
  const strWalk = during(now, 443.0, 444.1) || during(now, 447.4, 448.4);
  const strSit = now > 444.2 && now < 447.4;
  const tiles = out(now, 437.7);
  const drain = ramp(now, 452.3, 453.6);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [427.1, 1, 960, 540],
          [433.6, 1, 960, 540],
          [434.5, 1.15, 1090, 450],
          [442.6, 1.15, 1090, 450],
          [443.6, 1, 960, 540],
          [448.4, 1, 960, 540],
          [449.3, 1.3, 760, 580],
          [453.9, 1.33, 760, 580],
        ]}
      >
        <Gradient id="ew2p5-vohs" top="#ffe8f3" bottom="#f4c6de" />
        <rect
          x={-80}
          y={FLOOR_Y - 120}
          width={W + 160}
          height={16}
          fill="#eab0cf"
          stroke="none"
        />
        <g opacity={out(now, 448.2, 0.6)}>
          <Whiteboard
            x={BOARD.x}
            y={BOARD.y}
            w={BOARD.w}
            h={BOARD.h}
            s={popAt(now, 433.8)}
          />
        </g>
        <Floor color="#d99ac0" />
        {/* The board: unscramble, then the effects */}
        {now > 433.8 && (
          <g opacity={out(now, 448.2, 0.6)}>
            <HandText
              x={BOARD.x}
              y={148}
              text="unscramble:"
              size={48}
              color={PURPLE}
              opacity={ramp(now, 434.0, 434.3) * out(now, 437.7)}
            />
            <g opacity={popAt(now, 434.3) * tiles}>
              <WordTiles
                x={BOARD.x}
                y={285}
                word="CASH"
                scramble={[2, 0, 3, 1]}
                progress={ramp(now, 435.0, 436.4)}
                color="#8ce99a"
              />
            </g>
            <g opacity={popAt(now, 436.4) * tiles}>
              <WordTiles
                x={BOARD.x}
                y={415}
                word="SALARY"
                scramble={[3, 5, 0, 4, 1, 2]}
                progress={ramp(now, 436.9, 437.6)}
                color="#8ce99a"
              />
            </g>
            <HandText
              x={BOARD.x}
              y={170}
              text="just thinking about money…"
              size={46}
              color={PURPLE}
              opacity={ramp(now, 437.9, 438.2)}
            />
            <HandText
              x={1130}
              y={260}
              text="↑ more self-interested"
              size={50}
              color={RED}
              anchor="start"
              scale={popAt(now, 440.0)}
            />
            <HandText
              x={1130}
              y={345}
              text="↓ less helpful"
              size={50}
              color={RED}
              anchor="start"
              scale={popAt(now, 440.9)}
            />
            <HandText
              x={1130}
              y={430}
              text="↔ more distant"
              size={50}
              color={RED}
              anchor="start"
              scale={popAt(now, 442.1)}
            />
          </g>
        )}
        <OfficeChair x={pX} s={1.6 * popAt(now, 443.0)} color="#3b6fb6" />
        {now > 443.3 && (
          <OfficeChair
            x={1480}
            s={1.6 * popAt(now, 443.3)}
            flip
            color={ORANGE}
          />
        )}
        <Scientist
          x={piffX}
          y={FLOOR_Y}
          scale={1.6}
          shirt={BLUE}
          facing={now > 427.9 ? -1 : 1}
          walkPhase={during(now, 427.9, 428.8) ? now * 9 : undefined}
          rightArm={95}
          rightItem={<Clipboard />}
        />
        <Scientist
          x={vohsX}
          y={FLOOR_Y}
          scale={1.65}
          shirt="#c2185b"
          hair="long"
          hairColor="#6b3f22"
          facing={now > 442.8 ? -1 : 1}
          walkPhase={vohsWalk ? now * 9 : undefined}
          rightArm={now > 434.5 && now < 442.5 ? 110 : 95}
          rightItem={now > 434.5 && now < 442.5 ? undefined : <Clipboard />}
        />
        <Figure
          x={pX}
          y={FLOOR_Y}
          scale={1.6}
          shirt={GREEN}
          hair="short"
          hairColor="#4a3020"
          sitting={sit}
          expression={
            now > 451.3 ? "neutral" : now > 440.0 ? "smug" : "neutral"
          }
          crossedArms={now > 440.0 && now < 443.2}
          heart={popAt(now, 451.9)}
          heartDrain={drain}
        />
        <Figure
          x={strX}
          y={FLOOR_Y}
          scale={1.6}
          shirt={ORANGE}
          hair="bun"
          hairColor="#3b2a20"
          facing={now > 447.4 ? 1 : -1}
          sitting={strSit}
          walkPhase={strWalk ? now * 9 : undefined}
          expression={now > 446.4 ? "sad" : "happy"}
          rightArm={now > 444.2 && now < 445.6 ? 70 : 30}
        />
        {/* Thinking about money */}
        <g opacity={out(now, 433.6)}>
          <circle
            cx={960}
            cy={420}
            r={12}
            fill={WHITE}
            opacity={popAt(now, 431.7)}
          />
          <Cloud x={1080} y={300} scale={0.6 * popAt(now, 431.8)} />
          <Title
            x={1080}
            y={305}
            text="$ $ $"
            size={64}
            color={GREEN}
            scale={popAt(now, 432.3)}
          />
        </g>
        <Tag x={360} y={360} text="Piff" size={50} scale={out(now, 427.8)} />
        <Tag
          x={360}
          y={350}
          text="KATHLEEN VOHS"
          size={50}
          scale={popAt(now, 429.3) * out(now, 431.0, 0.2)}
          rotate={-2}
        />
        <Tag
          x={400}
          y={350}
          text="made people think about money"
          size={40}
          scale={popAt(now, 431.2) * out(now, 433.4)}
          rotate={0}
        />
        <Arrow
          from={[1360, 700]}
          to={[720, 700]}
          bend={0}
          progress={ramp(now, 445.3, 445.8) * out(now, 448.2)}
          color={RED}
        />
        <Tag
          x={1020}
          y={620}
          text="further away"
          size={50}
          color={RED}
          scale={popAt(now, 445.6) * out(now, 448.2)}
        />
        {/* They didn't have money, they just read the word */}
        <Tag
          x={560}
          y={430}
          text="no actual money"
          size={44}
          scale={popAt(now, 449.2) * out(now, 451.0)}
        />
        <g
          transform={`translate(560 330) rotate(-6) scale(${popAt(now, 451.3)})`}
        >
          <rect
            x={-190}
            y={-80}
            width={380}
            height={160}
            rx={16}
            fill={WHITE}
            strokeWidth={7}
          />
          <Title x={0} y={6} text="MONEY" size={84} color={GREEN} />
        </g>
        <Knob
          x={1080}
          y={520}
          value={0.85 - drain * 0.7}
          label="EMPATHY"
          s={0.9 * popAt(now, 451.9)}
        />
      </Shot>
    </Stage>
  );
};

// Pillar of power the climber ends up on
const STEP_W = 280;
const STEP_H = 110;
const STEPS = ["empathy", "listening", "reading a room"];
const STEP_COLORS = ["#ffd43b", "#69db7c", "#4dabf7"];

// F — "Dacher Keltner, another psychologist who studied this for decades, gave the whole thing a name: The Power Paradox.
// The qualities that help people rise — empathy, listening, reading a room — are the exact qualities that power then
// erodes. The higher you climb, the less you need to read anyone."
export const F_Paradox: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stepAt = [462.25, 462.9, 463.6];
  const shown = stepAt.filter((t) => now > t).length;
  const crumble = ramp(now, 466.3, 467.0);
  const pillarUp = ramp(now, 464.6, 465.2);
  const pillarH = 4 * STEP_H * pillarUp + 360 * ramp(now, 467.4, 468.5);
  const pillarTop = FLOOR_Y - pillarH;
  // Where the climber stands: walk in, then hop up each step and onto the pillar
  const spots: [number, number, number][] = [
    [462.3, 700, FLOOR_Y - STEP_H],
    [462.95, 980, FLOOR_Y - 2 * STEP_H],
    [463.65, 1260, FLOOR_Y - 3 * STEP_H],
    [465.9, 1540, FLOOR_Y - 4 * STEP_H],
  ];
  let cx = mv(now, 460.3, 461.3, -260, 440);
  let cy = FLOOR_Y;
  let hop = 0;
  for (const [t, x, y] of spots) {
    if (now > t) {
      const k = ramp(now, t, t + 0.35);
      cx = cx + (x - cx) * k;
      cy = cy + (y - cy) * k;
      hop = hopY(now, t, t + 0.35, 80);
    }
  }
  if (now > 466.3) {
    cy = Math.min(cy, pillarTop);
  }
  const titleK = ramp(now, 460.2, 461.0);
  const people = [
    { x: 180, c: RED },
    { x: 420, c: GREEN },
    { x: 660, c: PURPLE },
    { x: 900, c: ORANGE },
    { x: 1140, c: "#c2185b" },
  ];
  const peopleIn = mv(now, 467.6, 468.6, -1500, 0);
  return (
    <Stage>
      <Shot
        now={now}
        dx={shakeAt(now, 459.3, 12)}
        keys={[
          [453.9, 1.3, 700, 560],
          [459.9, 1.3, 700, 560],
          [460.9, 1, 960, 540],
          [467.3, 1, 960, 540],
          [468.5, 0.72, 960, 400],
          [470.1, 0.72, 960, 400],
        ]}
      >
        {/* An extra-tall sky so the camera can pull back */}
        <defs>
          <linearGradient id="ew2p5-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7cc4ff" />
            <stop offset="100%" stopColor="#e3f3ff" />
          </linearGradient>
        </defs>
        <rect
          x={-700}
          y={-800}
          width={W + 1400}
          height={FLOOR_Y + 800}
          fill="url(#ew2p5-sky)"
          stroke="none"
        />
        <Cloud x={-200} y={-150} scale={0.7} fill="#f4fbff" stroke="none" />
        <Cloud x={2150} y={-60} scale={0.8} fill="#f4fbff" stroke="none" />
        <Cloud
          x={300 + ((now * 10) % 200)}
          y={160}
          scale={0.5}
          fill="#f4fbff"
          stroke="none"
        />
        <Cloud
          x={1650 - ((now * 8) % 200)}
          y={220}
          scale={0.45}
          fill="#f4fbff"
          stroke="none"
        />
        <rect
          x={-700}
          y={FLOOR_Y}
          width={W + 1400}
          height={H}
          fill="#8fcf7a"
          stroke="none"
        />
        <path d={`M -700 ${FLOOR_Y} L ${W + 700} ${FLOOR_Y}`} strokeWidth={6} />
        {/* The steps that help you rise */}
        {STEPS.map((label, i) => {
          if (i >= shown) {
            return null;
          }
          const fall = Math.max(0, Math.min(1, crumble * 3 - i));
          const sx = 560 + i * STEP_W;
          const sy = FLOOR_Y - (i + 1) * STEP_H;
          const k = popAt(now, stepAt[i]);
          return (
            <g
              key={label}
              transform={`translate(0 ${fall * 500 + (1 - k) * 60}) rotate(${fall * 20} ${sx + 140} ${sy})`}
              opacity={(1 - fall) * Math.min(1, k)}
            >
              <rect
                x={sx}
                y={sy}
                width={STEP_W}
                height={(i + 1) * STEP_H}
                fill={STEP_COLORS[i]}
                strokeWidth={6}
              />
              <HandText x={sx + 140} y={sy + 50} text={label} size={40} />
            </g>
          );
        })}
        {pillarUp > 0 && (
          <g>
            <rect
              x={1400}
              y={pillarTop}
              width={STEP_W}
              height={pillarH}
              fill={GOLD}
              strokeWidth={6}
            />
            <HandText x={1540} y={pillarTop + 55} text="POWER" size={50} />
          </g>
        )}
        <PaperStack
          x={590}
          s={1.15 * popAt(now, 456.9) * out(now, 460.3)}
          label="decades"
        />
        <Scientist
          x={mv(now, 453.9, 454.7, -260, 300)}
          y={FLOOR_Y}
          scale={1.7}
          shirt={GREEN}
          walkPhase={during(now, 453.9, 454.7) ? now * 9 : undefined}
          rightArm={95}
          rightItem={<Clipboard />}
          expression={now > 466.3 ? "worried" : "happy"}
        />
        {now > 467.5 &&
          people.map((p, i) => (
            <Figure
              key={p.x}
              x={p.x + peopleIn}
              y={FLOOR_Y}
              scale={1.3}
              shirt={p.c}
              hair={i % 2 ? "short" : "none"}
              walkPhase={during(now, 467.6, 468.6) ? now * 9 + i : undefined}
              expression={now > 469.3 ? "sad" : "happy"}
              rightArm={
                now > 468.7 && i % 2 === 0
                  ? 160 + Math.sin(now * 10 + i) * 10
                  : 30
              }
              blinkOffset={i * 17}
            />
          ))}
        <Everyman
          x={cx}
          y={cy + hop}
          scale={1.35}
          walkPhase={during(now, 460.3, 461.3) ? now * 9 : undefined}
          expression={now > 466.3 ? "smug" : "happy"}
          crossedArms={now > 469.2}
          shades={now > 469.3}
          leftArm={now > 465.9 && now < 469.2 ? 150 : 30}
        />
        <Tag
          x={300}
          y={340}
          text="DACHER KELTNER"
          size={50}
          scale={popAt(now, 454.6) * out(now, 460.2)}
          rotate={-2}
        />
        <Title
          x={820 + 140 * titleK}
          y={300 - 190 * titleK}
          text={"THE POWER\nPARADOX"}
          size={110}
          color={PURPLE}
          scale={popAt(now, 459.2, 9) * (1 - 0.4 * titleK) * out(now, 467.2)}
          rotate={-3}
        />
        <Tag
          x={720}
          y={330}
          text="what helps you RISE"
          size={46}
          color={GREEN}
          scale={popAt(now, 461.5) * out(now, 465.6)}
        />
        <Tag
          x={840}
          y={400}
          text="POWER ERODES THEM"
          size={52}
          color={RED}
          scale={popAt(now, 466.5) * out(now, 467.3)}
          rotate={-2}
        />
        <Bubble
          x={560}
          y={420}
          w={260}
          h={110}
          tx={440}
          ty={520}
          text="hello?"
          size={48}
          scale={popAt(now, 468.8)}
        />
        <Tag
          x={900}
          y={-40}
          text="no need to read anyone"
          size={66}
          color={RED}
          scale={popAt(now, 469.4)}
          rotate={-2}
        />
      </Shot>
    </Stage>
  );
};

// G — "So you stop, and the skill atrophies like any unused muscle. That's not a moral failing. It's closer to a reflex
// shutting off."
export const G_Reflex: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const off = now > 476.6;
  const dim = ramp(now, 476.7, 477.2) * 0.45;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [470.1, 1.25, 760, 560],
          [473.9, 1.25, 760, 560],
          [474.8, 1.25, 1160, 540],
          [477.9, 1.28, 1160, 540],
        ]}
      >
        <Gradient id="ew2p5-dusty" top="#e2dccf" bottom="#bdb4a4" />
        <rect
          x={-80}
          y={FLOOR_Y - 120}
          width={W + 160}
          height={16}
          fill="#a89f8f"
          stroke="none"
        />
        <Floor color="#8f877a" />
        <g transform={`translate(480 ${FLOOR_Y - 42})`}>
          <Dumbbell s={2.4} />
        </g>
        <HandText
          x={480}
          y={FLOOR_Y - 150}
          text="EMPATHY"
          size={52}
          color={INK}
        />
        <Cobwebs
          x={250}
          y={FLOOR_Y - 160}
          s={1.2}
          opacity={ramp(now, 471.3, 472.0)}
        />
        <Cobwebs x={-60} y={-60} s={2} opacity={ramp(now, 471.0, 471.8)} />
        <Dust x={480} y={FLOOR_Y - 80} now={now} />
        <Battery
          x={430}
          y={400}
          level={ramp(now, 471.6, 473.2, 0.9, 0.08)}
          label="empathy skill"
          s={popAt(now, 471.2)}
        />
        <Tag
          x={480}
          y={700}
          text="unused muscle"
          size={50}
          scale={popAt(now, 472.8) * out(now, 474.4)}
          rotate={-3}
        />
        <Switch x={1600} y={540} on={!off} s={popAt(now, 475.5)} />
        <Billionaire
          x={900}
          y={FLOOR_Y}
          scale={1.7}
          facing={now > 470.5 ? 1 : -1}
          crossedArms={now > 470.5}
          expression={off ? "neutral" : "smug"}
          heartDrain={ramp(now, 476.6, 477.3)}
        />
        {dim > 0 && (
          <rect
            x={-80}
            y={-80}
            width={W + 160}
            height={H + 160}
            fill="#0d0a1c"
            stroke="none"
            opacity={dim}
          />
        )}
        <Tag
          x={1250}
          y={300}
          text="a moral failing?"
          size={56}
          scale={popAt(now, 474.0) * out(now, 475.6)}
        />
        <Draw
          d="M 1020 300 L 1480 300"
          progress={ramp(now, 474.8, 475.1) * out(now, 475.6)}
          stroke={RED}
          strokeWidth={12}
        />
        <Title
          x={1160}
          y={180}
          text="A REFLEX, SHUTTING OFF"
          size={64}
          color={off ? RED : WHITE}
          scale={popAt(now, 476.0)}
        />
      </Shot>
    </Stage>
  );
};
