// PART 6, sequences A–C (7:57.9 – 8:33.2): THE NEUROSCIENCE — is it a choice? The mirror neuron system,
// the stubbed toe, the returned smile and the hardware of empathy
import React from "react";
import { BrainLab, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import {
  Arrow,
  ChapterTag,
  Cloud,
  Draw,
  HandText,
  Sparkle,
  Stage,
  Stamp,
  Title,
} from "../../ExtremeWealth/lib/draw";
import { Billionaire, Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import {
  Bug,
  CircuitHeart,
  Mirror,
  PaperStack,
  Rock,
} from "../../ExtremeWealth/lib/props6";
import {
  BLUE,
  FLOOR_Y,
  GOLD,
  GREEN,
  H,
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
import { LabShelf, Poster, Tick, during, hopY, mv } from "../lib/p5-props";

const out = (now: number, a: number, d = 0.3) => ramp(now, a, a + d, 1, 0);

// A — "So the behavior changes. That part's well documented, but the question that bugged me is the one underneath it.
// Is this a choice? Are rich people just deciding to be worse, or is something happening inside the skull that they
// can't see?"
export const A_Question: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stackX = mv(now, 483.3, 484.1, 1150, 2300);
  const billX = mv(now, 483.3, 484.4, 2150, 1320);
  const bugged = now > 481.9;
  const lens = popAt(now, 488.4);
  const headY = FLOOR_Y - 270 * 1.65;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [477.9, 1.25, 760, 560],
          [483.3, 1.25, 760, 560],
          [484.3, 1, 960, 540],
          [490.4, 1, 960, 540],
        ]}
      >
        <Gradient id="ew2p6-lab" top="#e3ecff" bottom="#c3d2ff" />
        <rect
          x={-80}
          y={FLOOR_Y - 120}
          width={W + 160}
          height={16}
          fill="#afc0f0"
          stroke="none"
        />
        <LabShelf x={1640} y={330} s={1.1} />
        <Poster x={300} y={230} w={220} h={150} color="#fff7d6">
          <path
            d="M -70 40 L -30 -10 L 10 20 L 70 -40"
            stroke={BLUE}
            strokeWidth={7}
          />
        </Poster>
        <Floor color="#9fb1e8" />
        <g transform={`translate(${stackX} 0)`}>
          <PaperStack x={0} s={1.3 * popAt(now, 480.1)} />
          <g opacity={popAt(now, 480.4)}>
            <HandText
              x={-20}
              y={FLOOR_Y - 300}
              text="well documented"
              size={44}
              color={GREEN}
            />
            <Tick x={170} y={FLOOR_Y - 300} s={1.1} />
          </g>
        </g>
        <Everyman
          x={460}
          y={FLOOR_Y}
          scale={1.7}
          talking={during(now, 477.9, 478.8)}
          expression={now > 488.4 ? "shock" : bugged ? "worried" : "neutral"}
          rightArm={
            bugged && now < 483.4
              ? 160 + Math.sin(now * 8) * 5
              : now > 486.2 && now < 488.2
                ? 80
                : 30
          }
        />
        {bugged && now < 483.6 && <Bug x={470} y={320} now={now} r={100} />}
        <Billionaire
          x={billX}
          y={FLOOR_Y}
          scale={1.65}
          facing={-1}
          walkPhase={during(now, 483.3, 484.4) ? now * 9 : undefined}
          expression={now > 486.3 ? "smug" : "neutral"}
        />
        {/* Option 1: deciding to be worse? */}
        <g transform={`translate(860 520) scale(${popAt(now, 486.3)})`}>
          <rect
            x={-240}
            y={-85}
            width={480}
            height={170}
            rx={20}
            fill={WHITE}
            strokeWidth={6}
          />
          <rect
            x={-205}
            y={-30}
            width={60}
            height={60}
            rx={8}
            fill={WHITE}
            strokeWidth={6}
          />
          <HandText x={-175} y={2} text="?" size={48} color={PURPLE} />
          <HandText x={50} y={2} text={"deciding to\nbe worse?"} size={46} />
        </g>
        {/* Option 2: an x-ray lens over the head shows the brain inside */}
        {lens > 0.01 && (
          <g
            transform={`translate(1320 ${headY}) scale(${lens}) translate(-1320 ${-headY})`}
          >
            <defs>
              <clipPath id="ew2p6-lens">
                <circle cx={1320} cy={headY} r={104} />
              </clipPath>
            </defs>
            <path
              d={`M ${1320 + 80} ${headY + 80} L ${1320 + 170} ${headY + 170}`}
              stroke="#8a5a3c"
              strokeWidth={20}
            />
            <circle
              cx={1320}
              cy={headY}
              r={108}
              fill="#cfe6ff"
              strokeWidth={9}
            />
            <g clipPath="url(#ew2p6-lens)">
              <Brain x={1320} y={headY + 88} scale={0.34} mood="worried" />
            </g>
          </g>
        )}
        <Tag
          x={1000}
          y={330}
          text="the behavior changes"
          size={48}
          scale={popAt(now, 478.3) * out(now, 479.8)}
        />
        <Tag
          x={1000}
          y={250}
          text="the question underneath…"
          size={48}
          color={PURPLE}
          scale={popAt(now, 482.6) * out(now, 483.4)}
          rotate={-2}
        />
        <Title
          x={960}
          y={130}
          text="IS THIS A CHOICE?"
          size={100}
          color={PURPLE}
          scale={popAt(now, 483.8)}
        />
        <Tag
          x={1640}
          y={270}
          text="inside the skull?"
          size={46}
          color={RED}
          scale={popAt(now, 488.7)}
          rotate={3}
        />
      </Shot>
    </Stage>
  );
};

// B — "The answer from neuroscience is the latter, and it's the most disturbing part of this whole thing. Your brain has
// a system called the mirror neuron system."
export const B_Latter: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = during(now, 495.5, 496.4);
  const bx = mv(now, 495.5, 496.4, 960, 640);
  const scared = now > 493.7 && now < 495.5;
  const mood = scared ? "scared" : now > 495.5 ? "happy" : "neutral";
  const flash = ramp(now, 498.0, 498.4);
  return (
    <Stage>
      <Shot
        now={now}
        dx={shakeAt(now, 493.7, 10)}
        keys={[
          [490.4, 1.15, 960, 580],
          [497.7, 1.15, 960, 580],
          [498.4, 2.2, 1400, 560],
        ]}
      >
        <BrainLab now={now} />
        <Floor color="#2a1f5c" />
        <Mirror x={1400} y={560} s={popAt(now, 496.3)}>
          <g transform="scale(-1 1)">
            <Brain
              x={0}
              y={260}
              scale={0.8}
              mood={mood}
              lookX={-0.8}
              rightArm={now > 496.6 ? 130 + Math.sin(now * 8) * 20 : 35}
            />
          </g>
        </Mirror>
        <Brain
          x={bx}
          y={FLOOR_Y}
          scale={now > 495.5 ? 1.5 : 1.7}
          mood={mood}
          walkPhase={walk ? now * 9 : undefined}
          lookX={now > 496.4 ? 0.8 : 0}
          rightArm={now > 496.6 ? 130 + Math.sin(now * 8) * 20 : 35}
          leftArm={scared ? 150 : 35}
        />
        {now > 496.8 &&
          [0, 1, 2, 3, 4].map((i) => (
            <Sparkle
              key={i}
              x={900 + i * 60}
              y={420 + Math.sin(now * 3 + i) * 40}
              size={18}
              now={now}
              phase={i}
              color="#ffe066"
            />
          ))}
        <g opacity={out(now, 495.3)}>
          <Stamp
            now={now}
            at={492.3}
            x={1480}
            y={420}
            text={"INSIDE\nTHE SKULL"}
            size={70}
            color={RED}
            rotate={8}
          />
        </g>
        <Title
          x={960}
          y={220}
          text="THE MOST DISTURBING PART"
          size={78}
          color="#ffd6e7"
          scale={popAt(now, 493.7) * out(now, 495.3)}
        />
        <Title
          x={760}
          y={200}
          text="MIRROR NEURONS"
          size={90}
          color="#ffe066"
          scale={popAt(now, 497.3)}
        />
      </Shot>
      {flash > 0 && (
        <rect
          x={-80}
          y={-80}
          width={W + 160}
          height={H + 160}
          fill={WHITE}
          stroke="none"
          opacity={flash}
        />
      )}
      <ChapterTag
        now={now}
        at={490.6}
        label="THE NEUROSCIENCE"
        color={BLUE}
        hold={2.4}
      />
    </Stage>
  );
};

// C — "When you watch someone stub their toe, part of your brain quietly simulates the experience. That's why you wince.
// When you see someone smile, your own face twitches in response. This is the hardware of empathy. It's automatic.
// It's not something you decide to do."
export const C_Mirror: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stubX = mv(now, 499.0, 500.3, 2150, 1340);
  const hit = now > 500.3;
  const hop =
    hit && now < 501.8
      ? hopY(now, 500.3, 500.75, 60) +
        hopY(now, 500.75, 501.2, 50) +
        hopY(now, 501.2, 501.65, 40)
      : 0;
  const smiling = now > 505.9;
  const back = now > 507.2;
  const inner = ramp(now, 508.8, 509.3);
  const whiteIn = ramp(now, 498.4, 498.9, 1, 0);
  return (
    <Stage>
      {inner < 1 && (
        <Shot
          now={now}
          keys={[
            [498.4, 1, 960, 540],
            [508.2, 1, 960, 540],
            [509.1, 2.4, 480, 520],
          ]}
        >
          <Gradient id="ew2p6-mint" top="#e6fff4" bottom="#c4f0dc" />
          <rect
            x={-80}
            y={FLOOR_Y - 120}
            width={W + 160}
            height={16}
            fill="#a9e3c8"
            stroke="none"
          />
          <Poster x={1640} y={260} w={240} h={160} color="#fff7d6">
            <circle cx={-50} cy={0} r={40} fill="#ffd166" strokeWidth={5} />
            <path
              d="M -66 -8 L -60 -8 M -40 -8 L -34 -8 M -64 14 Q -50 26 -36 14"
              strokeWidth={5}
            />
            <path
              d="M 20 -30 L 80 -30 M 20 0 L 80 0 M 20 30 L 60 30"
              strokeWidth={6}
            />
          </Poster>
          <Floor color="#8fd1b3" />
          <Rock x={1250} s={1.2} />
          <Figure
            x={stubX}
            y={FLOOR_Y + hop}
            scale={1.7}
            shirt={ORANGE}
            hair="short"
            hairColor="#3b2a20"
            facing={-1}
            walkPhase={during(now, 499.0, 500.3) ? now * 9 : undefined}
            expression={smiling ? "grin" : hit ? "angry" : "happy"}
            leftArm={hit && !smiling ? 150 : 30}
            rightArm={hit && !smiling ? 120 : 30}
          />
          <Everyman
            x={480}
            y={FLOOR_Y}
            scale={1.7}
            expression={
              back
                ? "happy"
                : now > 503.7
                  ? "worried"
                  : hit
                    ? "shock"
                    : "neutral"
            }
            leftArm={now > 503.7 && now < 505.8 ? 60 : 30}
          />
          {back &&
            [0, 1, 2].map((i) => (
              <Sparkle
                key={i}
                x={400 + i * 80}
                y={380 - (i % 2) * 40}
                size={22}
                now={now}
                phase={i}
                color={GOLD}
              />
            ))}
          {/* His brain quietly simulates the ouch */}
          <g opacity={out(now, 503.5)}>
            <circle
              cx={590}
              cy={380}
              r={12}
              fill={WHITE}
              opacity={popAt(now, 501.3)}
            />
            <circle
              cx={640}
              cy={330}
              r={18}
              fill={WHITE}
              opacity={popAt(now, 501.4)}
            />
            <Cloud x={780} y={230} scale={0.72 * popAt(now, 501.5)} />
            <Brain
              x={780}
              y={300}
              scale={0.36 * popAt(now, 502.0)}
              mood="worried"
            />
            <HandText
              x={900}
              y={150}
              text="ouch!"
              size={44}
              color={RED}
              opacity={ramp(now, 502.2, 502.4)}
              rotate={8}
            />
            <Tag
              x={780}
              y={420}
              text="simulates it"
              size={44}
              scale={popAt(now, 502.5)}
            />
          </g>
          <Title
            x={1340}
            y={240}
            text="OUCH!"
            size={90}
            color={RED}
            scale={popAt(now, 500.4, 8) * out(now, 502.4)}
            rotate={8}
          />
          <Tag
            x={480}
            y={300}
            text="wince!"
            size={48}
            color={RED}
            scale={popAt(now, 503.8) * out(now, 505.8)}
            rotate={-3}
          />
          <Arrow
            from={[1230, 430]}
            to={[660, 430]}
            bend={0.1}
            progress={ramp(now, 506.5, 507.1) * out(now, 508.2)}
            color={GOLD}
            width={9}
          />
          <Tag
            x={480}
            y={300}
            text="smiles back"
            size={48}
            color={GREEN}
            scale={popAt(now, 507.3)}
            rotate={-2}
          />
          <Title
            x={960}
            y={150}
            text="MIRRORING"
            size={100}
            color={GOLD}
            scale={popAt(now, 507.6)}
          />
        </Shot>
      )}
      {whiteIn > 0 && (
        <rect
          x={-80}
          y={-80}
          width={W + 160}
          height={H + 160}
          fill={WHITE}
          stroke="none"
          opacity={whiteIn}
        />
      )}
      {/* Zoom through his head into the wiring: the hardware of empathy */}
      {inner > 0 && (
        <g opacity={inner}>
          <Shot
            now={now}
            keys={[
              [508.9, 1.3, 960, 540],
              [510.2, 1, 960, 540],
            ]}
          >
            <BrainLab now={now} />
            <CircuitHeart
              x={700}
              y={560}
              s={1.1 * popAt(now, 509.0)}
              glow={0.5 + Math.sin(now * 5) * 0.5}
            />
            <Title
              x={960}
              y={120}
              text="THE HARDWARE OF EMPATHY"
              size={76}
              color="#8ce99a"
              scale={popAt(now, 509.3)}
            />
            <Tag
              x={1450}
              y={430}
              text="AUTOMATIC"
              size={60}
              color={GREEN}
              scale={popAt(now, 510.6)}
              rotate={-3}
            />
            <Tag
              x={1450}
              y={600}
              text="a decision?"
              size={54}
              scale={popAt(now, 511.9)}
            />
            <Draw
              d="M 1290 600 L 1610 600"
              progress={ramp(now, 512.4, 512.7)}
              stroke={RED}
              strokeWidth={12}
            />
          </Shot>
        </g>
      )}
    </Stage>
  );
};
