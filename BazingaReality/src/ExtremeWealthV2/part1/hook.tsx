// PART 1, section 1 — HOOK (0:00 – 0:31.4). Four continuous sets: the street, the globe, the gold room, the brain.
import React from "react";
import { interpolateColors, random } from "remotion";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { BrainLab, GoldRoom, Gradient, Spot, Sunburst } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, Bubble, Cloud, Draw, HandText, Sparkle, Stage, Steam, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Bouncer, Everyman, Figure, YesMan } from "../../ExtremeWealth/lib/Figure";
import { Bench, BigNo, Door, Gift, Globe, Tag } from "../../ExtremeWealth/lib/props";
import { FLOOR_Y, GOLD, GREEN, H, PURPLE, RED, SceneProps, W, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { CamKey, Shot } from "../../WhenYouDie/lib/camera";
import { CLUB_X, DOOR_X, FULL, GoldSpot, WideStreet, track } from "../lib/p1-props";

// A — "Here's a question I want you to actually sit with for a second. When was the last time someone told you no?
// Not a polite no — a real one. A line you couldn't cross, a door that stayed shut, a person who genuinely did not
// care who you were. Think about how that felt. The flash of frustration."
// One wide street (x 0 → 3400): the camera follows Everyman from the bench to the line, the door and the VIP club.
const A_CAM: readonly CamKey[] = [
  [0, 1.15, 800, 600],
  [4.0, 1.15, 800, 600],
  [5.4, 1.6, 720, 560],
  [6.2, 1.6, 720, 560],
  [6.8, 1, 960, 540],
  [8.55, 1, 960, 540],
  [9.25, 1.1, 1400, 560],
  [9.95, 1.1, 1400, 560],
  [10.8, 1.1, 2480, 560],
  [14.1, 1.1, 2480, 560],
  [15.0, 1.7, 2280, 560],
  [16.5, 1.7, 2280, 560],
  [17.05, 2.1, 2262, 520],
];
const A_WALK = [
  [0, 250],
  [1.4, 700],
  [7.75, 700],
  [8.4, 1110],
  [8.55, 1060],
  [8.7, 1060],
  [9.35, 1560],
  [9.95, 1560],
  [10.8, 2250],
] as const;

export const A_Street: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const no = 6.06;
  const shake = shakeAt(now, no, 14) + shakeAt(now, 9.45, 10) + shakeAt(now, 8.4, 6);
  const walk = track(now, A_WALK);
  const sitting = now >= 1.4 && now < 7.7;
  const expression =
    now < 1.4 ? "happy" : now < 4.0 ? "neutral" : now < no ? "worried" : now < 6.5 ? "shock" : now < 7.7 ? "neutral" : now < 8.4 ? "happy" : now < 8.8 ? "shock" : now < 9.45 ? "happy" : now < 9.9 ? "shock" : now < 12.8 ? "smug" : now < 14.6 ? "shock" : now < 15.2 ? "worried" : "angry";
  const rage = ramp(now, 14.9, 16.2);
  const face = interpolateColors(rage, [0, 1], [WHITE, "#ff7a66"]);
  const tremble = Math.sin(now * 70) * ramp(now, 16.3, 16.6, 0, 9);
  const shocked = (now > no && now < 6.5) || (now > 8.4 && now < 8.8) || (now > 9.45 && now < 9.9) || (now > 12.8 && now < 14.6);
  const arms = shocked
    ? { l: 150, r: 150 }
    : sitting && now < 6.0
      ? { l: 30, r: 160 + Math.sin(now * 8) * 6 }
      : now > 9.1 && now < 9.45
        ? { l: 30, r: 85 }
        : now > 11.0 && now < 12.8
          ? { l: 30, r: 120 }
          : now > 15.2
            ? { l: 15, r: 15 }
            : { l: 30, r: 30 };
  const cast = ramp(now, 8.55, 8.8, 1, 0);
  const noSlam = now < 7.56 ? 0 : 1.6 - 0.6 * popAt(now, 7.56, 14, 240);
  return (
    <Stage>
      <Shot now={now} keys={A_CAM} dx={shake}>
        <WideStreet now={now} />
      </Shot>
      {rage > 0 && (
        <g opacity={ramp(now, 15.6, 16.4, 0, 0.9)}>
          <Sunburst now={now} c1="#ff5a3c" c2="#ff7a52" cy={420} speed={30} />
        </g>
      )}
      <Shot now={now} keys={A_CAM} dx={shake}>
        {rage <= 0 && <Bench x={700} scale={1.1} />}
        {/* "Sit with it" */}
        <Title x={1060} y={330} text="?" size={260} color={GOLD} scale={popAt(now, 1.07, 8) * ramp(now, 4.2, 4.5, 1, 0)} rotate={Math.sin(now * 3) * 6} />
        <Tag x={1100} y={600} text="sit with it..." scale={popAt(now, 2.9) * ramp(now, 4.2, 4.5, 1, 0)} rotate={-4} />
        <HandText x={500} y={370} text="hmm..." size={60} scale={popAt(now, 4.6)} opacity={ramp(now, 5.9, 6.1, 1, 0)} rotate={-8} />
        {/* Polite no vs real no */}
        <g opacity={ramp(now, 7.7, 7.95, 1, 0)}>
          <Figure x={330} y={FLOOR_Y} scale={1.6 * popAt(now, 6.5)} shirt={GREEN} expression="happy" rightArm={60} />
          <Bubble x={330} y={290} w={440} h={150} tx={360} ty={420} text={"maybe later? :)"} size={54} scale={popAt(now, 6.6)} />
          <Draw d="M 130 230 L 530 350" progress={ramp(now, 6.95, 7.1)} stroke={RED} strokeWidth={14} />
          <Draw d="M 130 350 L 530 230" progress={ramp(now, 7.07, 7.22)} stroke={RED} strokeWidth={14} />
        </g>
        <g opacity={cast}>
          <rect x={1170} y={180} width={60} height={FLOOR_Y - 180} rx={30} fill={RED} stroke="none" opacity={(0.2 + 0.1 * Math.sin(now * 12)) * ramp(now, 7.85, 8.1)} />
          <Draw d={`M 1200 190 L 1200 ${FLOOR_Y}`} progress={ramp(now, 7.85, 8.1)} stroke={RED} strokeWidth={18} />
          <Tag x={1200} y={140} text="THE LINE" color={RED} scale={popAt(now, 7.95)} size={54} />
          <Figure x={1450} y={FLOOR_Y} scale={1.7 * popAt(now, 7.45)} shirt={RED} expression="angry" crossedArms facing={-1} />
          <Bubble x={1480} y={190} w={300} h={150} tx={1440} ty={320} text="NO." size={110} color={RED} bold scale={noSlam} />
        </g>
        <Title x={1110} y={330} text="BONK!" size={90} color={RED} rotate={12} scale={popAt(now, 8.4, 8) * ramp(now, 8.85, 9.0, 1, 0)} />
        {/* The door that stays shut */}
        <Door x={DOOR_X} open={ramp(now, 9.2, 9.45, 1, 0)} sign={now > 9.5 ? "CLOSED" : undefined} />
        <Title x={DOOR_X} y={380} text="SLAM!" size={80} color={WHITE} rotate={-8} scale={popAt(now, 9.45, 8) * ramp(now, 9.95, 10.1, 1, 0)} />
        {/* The bouncer who does not care */}
        <Bouncer x={CLUB_X} y={FLOOR_Y} scale={1.9} facing={-1} />
        <Bubble x={2170} y={250} w={430} h={170} tx={2240} ty={390} text={"Do you know\nwho I am?"} size={54} scale={popAt(now, 11.2) * ramp(now, 13.9, 14.1, 1, 0)} />
        <Bubble x={3000} y={300} w={270} h={130} tx={2810} ty={390} text="Nope." size={76} scale={popAt(now, 12.55) * ramp(now, 13.9, 14.1, 1, 0)} />
        {/* Everyman */}
        <Everyman
          x={walk.v + tremble}
          y={FLOOR_Y}
          scale={1.7}
          sitting={sitting}
          walkPhase={walk.moving ? now * 10 : undefined}
          expression={expression}
          face={face}
          leftArm={arms.l}
          rightArm={arms.r}
        />
        <Steam x={2150 + tremble} y={420} now={now} start={16.35} dir={-1} />
        <Steam x={2360 + tremble} y={420} now={now} start={16.35} />
        <Title x={1960} y={420} text="GRRR!" size={110} color={RED} rotate={-12} scale={popAt(now, 16.43, 8)} />
        <Draw d="M 2440 380 L 2480 320 L 2510 390 L 2550 310 L 2580 380 L 2620 320" progress={ramp(now, 16.5, 16.8)} stroke={RED} strokeWidth={9} />
      </Shot>
      {now >= no && <g opacity={ramp(now, 6.4, 6.7, 1, 0)}>{<BigNo x={1400} y={400} scale={2.6 - 1.6 * popAt(now, no, 14, 240)} />}</g>}
    </Stage>
  );
};

// B — "The tiny reminder that the world does not revolve around you. Now, here's the thing..."
// Match cut from the close-up: the camera pulls out from the tiny figure standing on the globe, then dives into a gold mansion.
const STARS = new Array(30).fill(true).map((_, i) => [random(`ew2p1-sx${i}`) * W, random(`ew2p1-sy${i}`) * H] as const);
export const B_World: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const labels = ramp(now, 19.55, 19.85, 1, 0);
  const cool = ramp(now, 17.2, 18.0);
  return (
    <Stage>
      <Gradient id="ew2p1-space" top="#1a2150" bottom="#3a2a70" />
      {STARS.map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} size={6 + (i % 4) * 3} now={now} phase={i} />
      ))}
      <Shot
        now={now}
        keys={[
          [17.05, 8, 960, 205],
          [18.0, 1, 960, 540],
          [19.9, 1, 960, 540],
          [20.45, 7, 1110, 400],
        ]}
      >
        <ellipse cx={960} cy={560} rx={420} ry={120} stroke="#9fb4ff" strokeWidth={5} strokeDasharray="22 22" strokeDashoffset={-now * 60} opacity={ramp(now, 18.3, 18.6)} />
        <circle cx={960 + Math.cos(now * 1.8) * 420} cy={560 + Math.sin(now * 1.8) * 120} r={26} fill="#d9d9e8" opacity={ramp(now, 18.3, 18.6)} />
        <Globe x={960} y={560} now={now} id="ew2p1-globe" />
        <GoldSpot x={1110} y={400} s={popAt(now, 19.8)} glow={0.6 + 0.4 * Math.sin(now * 8)} />
        <Figure
          x={960}
          y={312}
          scale={0.42}
          shirt="#1f63c6"
          hat="cap"
          hatColor="#1f63c6"
          face={interpolateColors(cool, [0, 1], ["#ff7a66", WHITE])}
          expression={now < 17.7 ? "angry" : now < 19.8 ? "shock" : "happy"}
          leftArm={now < 17.7 ? 15 : 150}
          rightArm={now < 17.7 ? 15 : 150}
        />
      </Shot>
      <g opacity={labels}>
        <HandText x={1380} y={180} text="you" size={80} color={GOLD} scale={popAt(now, 17.75)} />
        <Arrow from={[1330, 200]} to={[1010, 240]} progress={ramp(now, 17.85, 18.15)} color={GOLD} />
        <Tag x={960} y={935} text="NOT the center of the universe" size={50} color={RED} scale={popAt(now, 18.5)} />
      </g>
      {FULL("#ffe07a", ramp(now, 20.15, 20.45))}
    </Stage>
  );
};

// C — "Nobody tells you about being rich: the wealthiest people on the planet almost never feel that anymore.
// And that's not the perk you think it is."
const YES_MEN = [
  { x: 280, text: "YES!", at: 22.77 },
  { x: 580, text: "Of course!", at: 23.41 },
  { x: 1340, text: "Absolutely!", at: 24.07 },
  { x: 1640, text: "Great idea,\nboss!", at: 24.47 },
];
export const C_Rich: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = track(now, [
    [20.6, 2150],
    [21.5, 960],
  ]);
  const leave = ramp(now, 25.9, 26.4);
  const swat = ramp(now, 24.95, 25.35);
  const open = ramp(now, 27.47, 27.75);
  const opened = now > 27.5;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [20.45, 1, 960, 540],
          [26.0, 1, 960, 540],
          [26.8, 1.25, 1100, 620],
          [27.7, 1.25, 1100, 620],
          [28.2, 3.4, 960, 464],
        ]}
      >
        <GoldRoom now={now} />
        <Title x={960} y={130} text="BEING RICH" size={130} color={GOLD} scale={popAt(now, 21.6, 10) * ramp(now, 22.45, 22.7, 1, 0)} />
        {YES_MEN.map((m, i) => {
          const side = m.x < 960 ? -1 : 1;
          const hop = -Math.abs(Math.sin(now * 6 + i)) * 14 * (1 - leave);
          return (
            <React.Fragment key={m.x}>
              <YesMan
                x={m.x + side * leave * 900}
                y={FLOOR_Y + hop}
                scale={1.4 * popAt(now, m.at - 0.2)}
                facing={leave > 0 ? (side as 1 | -1) : (-side as 1 | -1)}
                walkPhase={leave > 0 && leave < 1 ? now * 10 : undefined}
                leftArm={leave > 0 ? 30 : 140}
                rightArm={leave > 0 ? 30 : 140}
                blinkOffset={i * 20}
              />
              <Bubble x={m.x} y={330} w={260} h={m.text.includes("\n") ? 150 : 110} tx={m.x - side * 20} ty={470} text={m.text} size={48} scale={popAt(now, m.at) * ramp(now, 25.8, 25.95, 1, 0)} />
            </React.Fragment>
          );
        })}
        <Billionaire
          x={walk.v}
          y={FLOOR_Y}
          scale={1.8}
          facing={walk.moving ? -1 : 1}
          walkPhase={walk.moving ? now * 9 : undefined}
          expression={opened ? "shock" : "grin"}
          rightArm={opened ? 150 : now > 24.85 && now < 25.3 ? 150 : walk.moving ? 30 : 60}
          leftArm={opened ? 150 : 20}
        />
        <g transform={`translate(${swat * 1100} ${-swat * 500}) rotate(${swat * 200} 960 250)`}>
          <Bubble x={960} y={250} w={170} h={100} tx={960} ty={360} text="no?" size={50} color={RED} scale={popAt(now, 24.66) * (1 - swat * 0.5)} />
        </g>
        <Tag x={960} y={110} text={'times heard "NO" this year: 0'} size={48} scale={popAt(now, 25.2) * ramp(now, 25.9, 26.1, 1, 0)} />
        {/* The perk */}
        <Cloud x={1420} y={590} scale={ramp(now, 27.55, 28.0, 0, 1.2)} fill="#3c3c46" />
        <HandText x={1420} y={600} text="uh oh..." size={70} color={WHITE} opacity={ramp(now, 27.8, 27.95)} />
        <Gift x={1420} scale={1.15 * popAt(now, 26.75)} lid={open} tag="PERK" />
        <Title x={1660} y={380} text="?" size={160} color={RED} scale={popAt(now, 27.1, 8) * (1 - open)} rotate={12} />
      </Shot>
      {FULL("#ffe07a", ramp(now, 20.45, 20.85, 1, 0))}
      {FULL("#1b1030", ramp(now, 27.5, 27.9, 0, 0.45))}
      {FULL("#4a2f8a", ramp(now, 27.95, 28.2))}
    </Stage>
  );
};

// D — "It might be the exact thing that quietly destroys their brains."
// Zoom-through: we come out of the billionaire's head into the brain lab.
export const D_Brain: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 30.1;
  const mood = now < 29.9 ? "happy" : now < hit ? "worried" : "scared";
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [28.2, 2.4, 960, 600],
          [29.1, 1, 960, 540],
          [31.4, 1.08, 960, 560],
        ]}
        dx={shakeAt(now, hit, 12, 0.6)}
      >
        <BrainLab now={now} />
        <Spot x={960} w={420} />
        <Brain
          x={960}
          y={FLOOR_Y}
          scale={2.3}
          mood={mood}
          cracks={ramp(now, hit, hit + 0.7)}
          drain={ramp(now, 30.5, 31.3)}
          leftArm={now < hit ? 140 : 40}
          rightArm={now < hit ? 140 : 40}
        />
        <HandText x={960} y={150} text="quietly..." size={84} color="#e8dcff" opacity={ramp(now, 29.72, 29.95)} />
        <Title x={1500} y={380} text="CRACK!" size={100} color={RED} rotate={10} scale={popAt(now, hit + 0.05, 8)} />
      </Shot>
      {FULL("#4a2f8a", ramp(now, 28.2, 28.55, 1, 0))}
      {FULL(PURPLE, ramp(now, 31.0, 31.4, 0, 0.35))}
    </Stage>
  );
};
