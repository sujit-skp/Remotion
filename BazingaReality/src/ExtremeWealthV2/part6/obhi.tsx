// PART 6, sequences D–G (8:33.2 – 9:40.6): Obhi's power prime, the mirroring drop, brain structure,
// and correlation vs causation
import React from "react";
import { BrainLab, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import {
  Arrow,
  Draw,
  HandText,
  Sparkle,
  Stage,
  Stamp,
  Title,
} from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Clipboard } from "../../ExtremeWealth/lib/props3";
import {
  Crown,
  Knob,
  Stopwatch,
  Switch,
  Table,
} from "../../ExtremeWealth/lib/props5";
import {
  ActivityScreen,
  BrainScan,
  CautionSign,
  EEGCap,
  Paper,
  Pencil,
  Tangle,
} from "../../ExtremeWealth/lib/props6";
import {
  FLOOR_Y,
  GOLD,
  GREEN,
  H,
  PURPLE,
  RED,
  SceneProps,
  W,
  WHITE,
  popAt,
  ramp,
  useNow,
} from "../../ExtremeWealth/lib/theme";
import { Shot } from "../../WhenYouDie/lib/camera";
import { LabShelf, during, mv } from "../lib/p5-props";

const out = (now: number, a: number, d = 0.3) => ramp(now, a, a + d, 1, 0);
const PINK_BRAIN = "#ff6fa5";
const OBHI = "#ff8a3d";

// D — "A neuroscientist named Sukhvinder Obhi found something wild: you can shut that system down just by making someone
// feel powerful. In his experiments, he'd prime people with a sense of power — something as simple as having them write
// about a time they had control over someone else — and then measure their brain's response to watching another
// person's hand move."
export const D_Obhi: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const obhiX = mv(now, 513.2, 514.1, -260, 360);
  const pX = mv(now, 517.2, 518.3, 2150, 820);
  const headTop = FLOOR_Y - 330 * 1.7;
  const crown1 = popAt(now, 519.8) * out(now, 521.0, 0.4);
  const crown1Y =
    ramp(now, 519.8, 520.1, -300, 0) + ramp(now, 521.0, 521.4, 0, -160);
  const crown2 =
    ramp(now, 528.4, 528.8) * (now < 529.4 ? 0.45 : 1) * out(now, 530.3);
  const crown2Y =
    now < 529.4
      ? -120 + Math.sin(now * 3) * 8
      : ramp(now, 529.4, 529.6, -120, 0);
  const writing = during(now, 527.1, 530.0);
  const desk = popAt(now, 521.3) * out(now, 530.3, 0.4);
  const switchOn = now < 518.5 || now > 521.0;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [513.2, 1.3, 700, 560],
          [517.2, 1.3, 700, 560],
          [518.2, 1, 960, 540],
          [533.2, 1, 960, 540],
          [534.1, 1.6, 1400, 440],
        ]}
      >
        <Gradient id="ew2p6-obhi" top="#fff1e0" bottom="#ffd9b8" />
        <rect
          x={-80}
          y={FLOOR_Y - 120}
          width={W + 160}
          height={16}
          fill="#f3c49a"
          stroke="none"
        />
        <LabShelf x={560} y={170} s={1} />
        <Floor color="#e0a878" />
        <g opacity={popAt(now, 517.5) * out(now, 530.3, 0.4)}>
          <Switch x={1600} y={480} on={switchOn} />
        </g>
        <g opacity={desk}>
          <Table x={1200} w={520} />
          <Paper
            x={1200}
            y={540}
            s={0.9 * popAt(now, 521.6)}
            text={"The time I was\nin charge of…"}
            progress={ramp(now, 527.1, 530.0)}
          />
        </g>
        <ActivityScreen
          x={1400}
          y={440}
          s={popAt(now, 531.0)}
          level={1}
          hand={now > 532.6 ? now : undefined}
          label="another person's hand"
        />
        <Scientist
          x={obhiX}
          y={FLOOR_Y}
          scale={1.7}
          shirt={OBHI}
          walkPhase={during(now, 513.2, 514.1) ? now * 9 : undefined}
          expression={now > 516.2 ? "grin" : "happy"}
          rightArm={now > 516.2 && now < 517.4 ? 150 : 95}
          rightItem={now > 516.2 && now < 517.4 ? undefined : <Clipboard />}
        />
        <Figure
          x={pX}
          y={FLOOR_Y}
          scale={1.7}
          shirt={GREEN}
          hair="short"
          hairColor="#4a3020"
          facing={now > 518.3 && now < 530.3 ? 1 : -1}
          walkPhase={during(now, 517.2, 518.3) ? now * 9 : undefined}
          expression={
            now > 529.4 || (now > 519.9 && now < 521.0) ? "smug" : "neutral"
          }
          rightArm={
            writing
              ? 80 + Math.sin(now * 14) * 8
              : now > 521.6 && now < 530.3
                ? 70
                : 30
          }
          rightItem={
            now > 521.6 && now < 530.3 ? <Pencil s={1.1} /> : undefined
          }
        />
        <Crown x={pX} y={headTop + 10 + crown1Y} s={1.1 * crown1} />
        {crown2 > 0 && (
          <g opacity={crown2}>
            <Crown x={pX} y={headTop + 10 + crown2Y} s={1.1} />
          </g>
        )}
        <g opacity={ramp(now, 530.7, 530.9)}>
          <EEGCap x={pX} y={FLOOR_Y - 60 * (1 - popAt(now, 530.7))} s={1.7} />
        </g>
        {now > 516.2 &&
          now < 517.4 &&
          [0, 1, 2, 3].map((i) => (
            <Sparkle
              key={i}
              x={640 + i * 170}
              y={260 + (i % 2) * 330}
              size={32}
              now={now}
              phase={i}
              color={GOLD}
            />
          ))}
        <HandText
          x={360}
          y={275}
          text="neuroscientist"
          size={42}
          color="#c2551a"
          opacity={ramp(now, 515.2, 515.5) * out(now, 517.2)}
        />
        <Tag
          x={360}
          y={350}
          text="SUKHVINDER OBHI"
          size={48}
          scale={popAt(now, 514.8) * out(now, 517.2)}
          rotate={-2}
        />
        <Title
          x={900}
          y={430}
          text={"SOMETHING\nWILD"}
          size={110}
          color={PURPLE}
          scale={popAt(now, 516.2, 9) * out(now, 517.3)}
          rotate={-4}
        />
        <Tag
          x={1600}
          y={250}
          text="mirror system"
          size={46}
          scale={popAt(now, 517.7) * out(now, 530.3)}
        />
        <Tag
          x={820}
          y={250}
          text="feels powerful"
          size={48}
          color="#b8860b"
          scale={popAt(now, 520.1) * out(now, 521.0)}
        />
        <Tag
          x={1180}
          y={250}
          text="the POWER PRIME"
          size={50}
          color={PURPLE}
          scale={popAt(now, 524.3) * out(now, 530.3)}
          rotate={-2}
        />
      </Shot>
    </Stage>
  );
};

// E — "The mirroring activity dropped. Measurably. Significantly. A few minutes of feeling powerful, and the brain
// became physically less able to simulate another person's experience. It's not that powerful people choose not to
// empathize. It's that their brains have gotten worse at it."
export const E_Dropped: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const k = ramp(now, 536.7, 537.5);
  const sx = 960 + (1400 - 960) * k;
  const sy = 540 + (400 - 540) * k;
  const ss = 1.6 + (0.9 - 1.6) * k;
  const brainX = mv(now, 536.7, 537.6, -300, 560);
  const drain = ramp(now, 538.5, 540.5, 0, 0.75);
  const navy = ramp(now, 547.0, 547.4);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [534.1, 1, 960, 540],
          [546.8, 1, 960, 540],
          [547.4, 2.6, 560, 760],
        ]}
      >
        <BrainLab now={now} />
        <Floor color="#2a1f5c" />
        <ActivityScreen
          x={sx}
          y={sy}
          s={ss}
          level={ramp(now, 534.4, 535.2, 1, 0.22)}
        />
        <Brain
          x={brainX}
          y={FLOOR_Y}
          scale={1.5}
          mood={now > 546.3 ? "scared" : now > 538.5 ? "sad" : "happy"}
          walkPhase={during(now, 536.7, 537.6) ? now * 9 : undefined}
          drain={drain}
          cracks={ramp(now, 546.3, 546.9, 0, 0.7)}
        />
        <Crown x={brainX} y={FLOOR_Y - 470} s={popAt(now, 537.4)} />
        <Stopwatch
          x={900}
          y={300}
          s={0.6 * popAt(now, 536.9) * out(now, 542.3)}
          t={ramp(now, 537.0, 538.3, 0, 0.25)}
        />
        <g opacity={out(now, 536.5)}>
          <Stamp
            now={now}
            at={534.9}
            x={500}
            y={210}
            text="MEASURABLY"
            size={64}
            rotate={-6}
          />
          <Stamp
            now={now}
            at={535.4}
            x={1420}
            y={860}
            text="SIGNIFICANTLY"
            size={64}
            rotate={4}
          />
        </g>
        <Tag
          x={1400}
          y={700}
          text="less able to simulate others"
          size={44}
          color={RED}
          scale={popAt(now, 539.6) * out(now, 542.3)}
        />
        <Tag
          x={1400}
          y={700}
          text="choosing not to?"
          size={52}
          scale={popAt(now, 542.8) * out(now, 545.4)}
        />
        <Draw
          d="M 1210 700 L 1590 700"
          progress={ramp(now, 544.2, 544.5) * out(now, 545.4)}
          stroke={RED}
          strokeWidth={12}
        />
        <Title
          x={960}
          y={130}
          text="THEIR BRAINS GOT WORSE AT IT"
          size={74}
          color="#ffd6e7"
          scale={popAt(now, 546.5)}
        />
      </Shot>
      {navy > 0 && (
        <rect
          x={-80}
          y={-80}
          width={W + 160}
          height={H + 160}
          fill="#0c1433"
          stroke="none"
          opacity={navy}
        />
      )}
    </Stage>
  );
};

// F — "And it goes deeper than activity. Studies looking at socioeconomic status and brain structure have found real
// anatomical differences in the regions involved in empathy and social processing between people at different income levels."
export const F_Deeper: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const scanY = 300 + 480 * ramp(now, 552.0, 553.2);
  const ring = ramp(now, 555.4, 555.8);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [547.4, 1.2, 960, 480],
          [548.9, 1.2, 960, 480],
          [550.2, 1, 960, 540],
          [559.6, 1.04, 960, 540],
        ]}
      >
        <Gradient id="ew2p6-scan" top="#1d2b64" bottom="#0c1433" />
        <g stroke="#2a3f86" strokeWidth={2}>
          {new Array(22).fill(true).map((_, i) => (
            <path
              key={`v${i}`}
              d={`M ${i * 96 - 48} -80 L ${i * 96 - 48} ${H + 80}`}
            />
          ))}
          {new Array(13).fill(true).map((_, i) => (
            <path
              key={`h${i}`}
              d={`M -80 ${i * 96 - 48} L ${W + 80} ${i * 96 - 48}`}
            />
          ))}
        </g>
        <rect
          x={-80}
          y={FLOOR_Y}
          width={W + 160}
          height={H - FLOOR_Y + 80}
          fill="#101a44"
          stroke="none"
        />
        <path
          d={`M -80 ${FLOOR_Y} L ${W + 80} ${FLOOR_Y}`}
          stroke="#6fe3ff"
          strokeWidth={4}
        />
        <BrainScan
          x={500}
          y={540}
          s={0.95 * popAt(now, 550.6)}
          region={1}
          label=""
        />
        <BrainScan
          x={1420}
          y={540}
          s={0.95 * popAt(now, 551.0)}
          region={ramp(now, 553.5, 554.2, 1, 0.55)}
          label=""
        />
        {now > 552.0 && now < 553.3 && (
          <g stroke="#6fe3ff" strokeWidth={6}>
            <path d={`M 270 ${scanY} L 730 ${scanY}`} />
            <path d={`M 1190 ${scanY} L 1650 ${scanY}`} />
          </g>
        )}
        {ring > 0 &&
          [500, 1420].map((x) => (
            <ellipse
              key={x}
              cx={x + 57}
              cy={530}
              rx={110}
              ry={85}
              stroke={GOLD}
              strokeWidth={6}
              strokeDasharray="14 10"
              opacity={ring}
            />
          ))}
        <Scientist
          x={960}
          y={FLOOR_Y}
          scale={1.5}
          shirt="#1a9c8c"
          rightArm={now > 553.4 && now < 556 ? 110 : 40}
          leftArm={now > 550.8 && now < 553.4 ? 110 : 30}
          expression={now > 553.5 ? "worried" : "happy"}
        />
        <Title
          x={960}
          y={110}
          text="IT GOES DEEPER"
          size={96}
          color="#6fe3ff"
          scale={popAt(now, 548.4)}
        />
        <HandText
          x={960}
          y={215}
          text="empathy & social-processing regions"
          size={44}
          color={WHITE}
          opacity={ramp(now, 555.9, 556.2)}
        />
        <Tag
          x={960}
          y={1010}
          text="real anatomical differences"
          size={48}
          color={RED}
          scale={popAt(now, 553.9)}
        />
        <Tag
          x={500}
          y={850}
          text="lower income"
          size={46}
          color="#1f63c6"
          scale={popAt(now, 558.6)}
          rotate={-2}
        />
        <Tag
          x={1420}
          y={850}
          text="higher income"
          size={46}
          color="#b8860b"
          scale={popAt(now, 558.9)}
          rotate={2}
        />
      </Shot>
    </Stage>
  );
};

// G — "I want to be careful here, because correlation isn't causation, and it's genuinely hard to untangle whether wealth
// changes the brain or certain brains end up wealthy. But the Obhi experiments — where you can induce the empathy drop in
// minutes, in a lab, with a fake power prime — tell you the causality runs at least one way, and probably both.
// Environment shapes the brain."
export const G_Careful: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const up = ramp(now, 567.0, 567.6) * ramp(now, 574.8, 575.4, 1, 0);
  const gs = 1 - 0.45 * up;
  const gy = 560 - 330 * up;
  const untangle = ramp(now, 575.4, 576.2);
  const obhiX = mv(now, 568.3, 569.3, 2150, 1640);
  const sign = popAt(now, 560.3) * out(now, 567.0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [559.6, 1.3, 700, 560],
          [563.4, 1.3, 700, 560],
          [564.3, 1, 960, 540],
          [578.8, 1, 960, 540],
          [580.6, 1.1, 960, 520],
        ]}
      >
        <Gradient id="ew2p6-careful" top="#f1e9ff" bottom="#dccbff" />
        <rect
          x={-80}
          y={FLOOR_Y - 120}
          width={W + 160}
          height={16}
          fill="#c8b4f0"
          stroke="none"
        />
        <Floor color="#b39ddb" />
        <Everyman
          x={300}
          y={FLOOR_Y}
          scale={1.7}
          expression={
            now > 575.5
              ? "happy"
              : now > 567.5
                ? "neutral"
                : now > 565.9
                  ? "shock"
                  : "worried"
          }
          rightArm={sign > 0.01 ? 150 : now > 579.0 ? 140 : 30}
          leftArm={now > 579.0 ? 140 : 30}
          rightItem={sign > 0.01 ? <CautionSign s={0.5 * sign} /> : undefined}
        />
        <Scientist
          x={obhiX}
          y={FLOOR_Y}
          scale={1.7}
          shirt={OBHI}
          facing={-1}
          walkPhase={during(now, 568.3, 569.3) ? now * 9 : undefined}
          rightArm={95}
          rightItem={<Clipboard />}
          leftArm={now > 573.9 ? 110 : 30}
          leftItem={
            now > 573.9 ? (
              <Crown
                x={0}
                y={-30}
                s={0.6 * popAt(now, 573.9) * out(now, 575.2)}
              />
            ) : undefined
          }
          expression={now > 575.5 ? "grin" : "happy"}
        />
        {/* Wealth ↔ brain: a tangle that later straightens into one clear arrow */}
        <g
          transform={`translate(960 ${gy}) scale(${gs}) translate(-960 -560)`}
          opacity={ramp(now, 563.6, 563.9)}
        >
          <Tangle
            x={960}
            y={560}
            progress={ramp(now, 564.3, 565.0)}
            untangle={untangle}
          />
          {untangle > 0.9 && (
            <path
              d="M 1180 530 L 1215 560 L 1180 590"
              stroke="#ff8fb1"
              strokeWidth={12}
            />
          )}
          <Tag
            x={600}
            y={560}
            text="WEALTH"
            size={60}
            color="#b8860b"
            scale={popAt(now, 563.7)}
          />
          <Tag
            x={1320}
            y={560}
            text="BRAIN"
            size={60}
            color={PINK_BRAIN}
            scale={popAt(now, 563.9)}
          />
          <Title
            x={960}
            y={420}
            text="?"
            size={140}
            color={PURPLE}
            scale={popAt(now, 566.0, 9) * out(now, 575.2)}
          />
        </g>
        <Arrow
          from={[1250, 660]}
          to={[670, 660]}
          bend={-0.15}
          progress={ramp(now, 577.7, 578.2)}
          color="#9c7cff"
          width={9}
        />
        <HandText
          x={960}
          y={770}
          text="…and probably both"
          size={48}
          color={PURPLE}
          opacity={ramp(now, 577.9, 578.2)}
        />
        <Knob
          x={760}
          y={620}
          value={ramp(now, 570.9, 571.8, 0.85, 0.15)}
          label="EMPATHY"
          s={0.85 * popAt(now, 570.3) * out(now, 574.8)}
        />
        <Stopwatch
          x={1160}
          y={620}
          s={0.8 * popAt(now, 571.9) * out(now, 574.8)}
          t={ramp(now, 572.0, 573.4, 0, 0.3)}
          label="minutes"
        />
        <Title
          x={860}
          y={240}
          text={"CORRELATION\nISN'T CAUSATION"}
          size={70}
          color={RED}
          scale={popAt(now, 562.3) * out(now, 567.0)}
        />
        <Tag
          x={1640}
          y={330}
          text="Obhi's experiments"
          size={46}
          scale={popAt(now, 569.2) * out(now, 573.5)}
        />
        <Tag
          x={1640}
          y={330}
          text="a FAKE power prime"
          size={46}
          color={PURPLE}
          scale={popAt(now, 573.8) * out(now, 575.2)}
          rotate={-2}
        />
        <Tag
          x={960}
          y={440}
          text="at least one way"
          size={48}
          color={GREEN}
          scale={popAt(now, 576.8) * out(now, 578.8)}
        />
        <Title
          x={960}
          y={150}
          text="ENVIRONMENT SHAPES THE BRAIN."
          size={76}
          color="#7b4bd6"
          scale={popAt(now, 579.0)}
        />
      </Shot>
    </Stage>
  );
};
