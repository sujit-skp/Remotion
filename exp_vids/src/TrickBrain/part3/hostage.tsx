// PART 3, sequences E–F (5:14.0 – 5:47.65): dopamine held hostage, the golden ticket, and playing matchmaker
import React from "react";
import { DoodleField, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, Draw, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { StormCloud } from "../../ExtremeWealth/lib/props2";
import { FLOOR_Y, GOLD, GREEN, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Glow } from "../../WhenYouDie/lib/spirit";
import { Hero } from "../lib/cast";
import { Bow, Burst, Cage, CupidWings, DopamineOrb, Heart, ListBoard, TaskCard } from "./props";

// E — "This works because you're holding the dopamine hostage until the work gets done. Suddenly, the task isn't
// just a source of pain; it's the ticket to the pleasure you're craving. Over time, your brain might even start to
// associate the hard task with the good feeling, which is a truly wild thought."
export const E_Hostage: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const done = 317.76;
  const work = ramp(now, 316.79, done);
  const barOut = ramp(now, 318.6, 318.9, 1, 0);
  const release = ease(ramp(now, 318.0, 318.8));
  const cageOut = ramp(now, 318.9, 319.3, 1, 0);
  const flip = ramp(now, 322.45, 322.95);
  const move = ease(ramp(now, 325.3, 326.1));
  const tx = 960 + (700 - 960) * move;
  const ty = 330 + (290 - 330) * move;
  const ts = 1 - 0.28 * move;
  const blown = 330.66;
  const handX = 520 + 1.7 * (40 + Math.sin((65 * Math.PI) / 180) * 95);
  const handY = FLOOR_Y + 1.7 * (-195 + Math.cos((65 * Math.PI) / 180) * 95);
  // the molecule leaves the cage and floats to the Brain
  const orbX = handX + (1380 - handX) * release;
  const orbY = handY - 1.05 * 110 - Math.sin(release * Math.PI) * 160 + (600 - (handY - 115)) * release;
  const brainMood = now < 316.19 ? "neutral" : now < 318.0 ? "sad" : now < 319.7 ? "happy" : now < 322.6 ? "worried" : now < blown ? "happy" : "shock";
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [314.02, 1, 960, 540],
          [314.9, 1, 960, 540],
          [315.9, 1.2, 960, 560],
          [316.5, 1.2, 960, 560],
          [317.2, 1, 960, 540],
          [322.2, 1, 960, 540],
          [322.9, 1.12, 960, 500],
          [325.0, 1.12, 960, 500],
          [325.8, 1, 960, 540],
          [330.3, 1, 960, 540],
          [331.2, 1.2, 1150, 580],
        ]}
      >
        <Gradient id="p3e-bg" top="#6a4aa8" bottom="#432b78" />
        <path d="M 960 -80 L 960 40" strokeWidth={6} />
        <path d="M 900 40 L 1020 40 L 1060 100 L 860 100 Z" fill="#3a3a44" />
        <path d="M 870 100 L 300 950 L 1620 950 L 1050 100 Z" fill="#fff4c2" opacity={0.16} stroke="none" />
        <Floor color="#2f2154" stripe="#3a2a66" />
        {/* the Brain begs for its dopamine */}
        <Brain
          x={1380}
          y={FLOOR_Y}
          scale={1.35}
          mood={brainMood}
          lookX={now < 319.7 ? -1 : now < 325.3 ? -0.6 : now < 328.5 ? -1 : 0}
          lookY={now > 319.7 && now < blown ? -0.6 : 0}
          leftArm={now > 316.19 && now < 318.0 ? 150 + Math.sin(now * 10) * 10 : now > 318.6 && now < 319.6 ? 120 : now > blown ? 165 : 35}
          rightArm={now > 316.19 && now < 318.0 ? 150 - Math.sin(now * 10) * 10 : now > 318.6 && now < 319.6 ? 120 : now > blown ? 165 : 35}
        />
        <Bubble x={1560} y={360} w={300} h={110} tx={1440} ty={545} text="PLEASE!" size={54} scale={popAt(now, 316.4) * ramp(now, 317.8, 318.0, 1, 0)} />
        {/* the hero holds the cage */}
        <Hero
          x={520}
          y={FLOOR_Y}
          scale={1.7}
          expression={now < 318.86 ? "smug" : now < 322.73 ? "neutral" : now < blown ? "happy" : "grin"}
          rightArm={now < 319.0 ? 65 : now > 322.73 && now < 325.3 ? 120 : 30}
          leftArm={now > blown ? 120 : 25}
          rightItem={
            cageOut > 0 ? (
              <g opacity={cageOut}>
                <Cage s={0.62} open={ramp(now, 317.9, 318.2)}>
                  {release <= 0 && <DopamineOrb id="p3e-orb0" x={0} y={0} s={0.55} now={now} />}
                </Cage>
              </g>
            ) : undefined
          }
        />
        {release > 0 && release < 1 && <DopamineOrb id="p3e-orb1" x={orbX} y={orbY} s={0.45} now={now} />}
        {now > 318.8 && now < 319.8 && <Glow id="p3e-hug" x={1380} y={700} r={260 * ramp(now, 318.8, 319.1)} color="#fff1a8" opacity={ramp(now, 319.4, 319.8, 0.9, 0)} />}
        {now > 318.8 && now < 320.2 && [0, 1, 2].map((i) => <Heart key={i} x={1300 + i * 80} y={520 - (now - 318.8) * 120 - i * 30} s={1.4} color="#ff4d8d" />)}
        <g opacity={ramp(now, 316.7, 316.9, 1, 0)}>
          <Stamp now={now} at={316.19} x={880} y={330} text="HOSTAGE" size={60} />
        </g>
        {/* work progress bar */}
        {now > 316.7 && barOut > 0 && (
          <g opacity={barOut} transform={`translate(960 170) scale(${popAt(now, 316.79)})`}>
            <rect x={-310} y={-42} width={620} height={84} rx={42} fill={WHITE} strokeWidth={7} />
            <rect x={-298} y={-30} width={596 * work} height={60} rx={30} fill={work >= 1 ? GREEN : GOLD} stroke="none" />
            <text x={0} y={4} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={46} fill="#1b1b1b" stroke="none">
              {work >= 1 ? "WORK DONE!" : "WORK..."}
            </text>
          </g>
        )}
        {/* the task: a source of pain → a golden ticket */}
        <StormCloud x={960} y={140} s={0.5 * popAt(now, 320.91) * ramp(now, 322.3, 322.5, 1, 0)} now={now} label="PAIN" />
        <TaskCard x={tx} y={ty} s={ts * popAt(now, 319.71)} flip={flip} now={now} />
        <Tag x={720} y={415} text="HARD TASK" size={44} color="#5b6472" scale={popAt(now, 328.08)} rotate={-3} />
        {/* association: task ↔ good feeling */}
        <Draw d="M 880 290 Q 960 200 1040 290" progress={ramp(now, 328.79, 329.3)} stroke={RED} strokeWidth={8} />
        {now > 328.9 && <Heart x={960} y={232} s={1.1 * popAt(now, 329.1)} color="#ff4d8d" />}
        <Heart x={1090} y={300} s={3.4 * popAt(now, 329.15)} color={RED} />
        <Tag x={1090} y={415} text="GOOD FEELING" size={44} color={RED} scale={popAt(now, 329.41)} rotate={3} />
        <Burst x={1440} y={400} s={0.8 * popAt(now, blown, 9)} now={now} />
        {now > blown && [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={1440 + Math.cos(i * 1.25) * 240} y={420 + Math.sin(i * 1.25) * 170} size={26} now={now} phase={i} color={GOLD} />)}
      </Shot>
    </Stage>
  );
};

// F — "To try this, make two lists. On one side, your guilty pleasures. On the other, the tasks you keep putting off.
// Now, play matchmaker. What can you bundle together to make the hard stuff feel like a treat?"
const PLEASURES = [
  { text: "TV SHOWS", at: 336.69 },
  { text: "FANCY COFFEE", at: 336.98 },
  { text: "PODCASTS", at: 337.31 },
];
const CHORES = [
  { text: "LAUNDRY", at: 339.56 },
  { text: "EMAILS", at: 340.06 },
  { text: "WORKOUT", at: 340.6 },
];
// left item i ↔ right item j, drawn at `at`
const MATCHES = [
  { i: 0, j: 2, at: 343.4 },
  { i: 1, j: 1, at: 344.6 },
  { i: 2, j: 0, at: 345.5 },
];
const L_X = 390;
const R_X = 1530;
const BOARD_Y = 520;
const BS = 0.85;
const itemY = (k: number) => BOARD_Y + BS * (-100 + k * 130);

export const F_Matchmaker: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cupid = popAt(now, 342.6);
  const hover = 25 * ease(ramp(now, 342.6, 343.2)) + (now > 343.2 ? Math.sin(now * 3) * 10 : 0);
  const hlL = PLEASURES.map((_, k) => {
    const m = MATCHES.find((mm) => mm.i === k);
    return m ? ramp(now, m.at + 0.4, m.at + 0.7) : 0;
  });
  const hlR = CHORES.map((_, k) => {
    const m = MATCHES.find((mm) => mm.j === k);
    return m ? ramp(now, m.at + 0.4, m.at + 0.7) : 0;
  });
  const aim = MATCHES.filter((m) => now > m.at - 0.4).length;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [332.98, 1, 960, 540],
          [335.6, 1, 960, 540],
          [336.4, 1.2, 760, 560],
          [338.2, 1.2, 760, 560],
          [339.0, 1.2, 1160, 560],
          [341.4, 1.2, 1160, 560],
          [342.4, 1, 960, 540],
        ]}
      >
        <Gradient id="p3f-bg" top="#ffe6f1" bottom="#ffc2da" />
        <DoodleField now={now} color="#e64980" symbols={["♥", "♡", "+", "~"]} count={22} opacity={0.15} seed="p3f" />
        <Floor color="#f59ac0" stripe="#e882ae" />
        <ListBoard x={L_X} y={BOARD_Y} s={BS * popAt(now, 334.27)} now={now} title="GUILTY PLEASURES" color="#ff4d8d" items={PLEASURES} highlight={hlL} />
        <ListBoard x={R_X} y={BOARD_Y} s={BS * popAt(now, 334.56)} now={now} title="PUTTING OFF" color="#5b6472" items={CHORES} highlight={hlR} />
        <CupidWings x={960} y={FLOOR_Y - hover} s={1.6 * cupid} flap={Math.sin(now * 14) * 0.5 + 0.5} />
        <Hero
          x={960}
          y={FLOOR_Y - hover}
          scale={1.6}
          facing={now > 338.4 && now < 342.0 ? 1 : now < 335.7 ? 1 : -1}
          expression={now < 341.9 ? "happy" : "grin"}
          leftArm={now > 334.2 && now < 334.9 ? 120 : now > 342.9 ? 90 : 25}
          rightArm={now > 334.5 && now < 335.2 ? 120 : 30 + aim * 20}
          leftItem={now > 342.9 ? <g transform="scale(-1 1)"><Bow s={0.75 * popAt(now, 342.91)} /></g> : undefined}
        />
        <Title x={960} y={120} text="MATCHMAKER" size={80} color="#ff4d8d" scale={popAt(now, 342.91, 10)} rotate={-3} />
        {/* heart-lines matching each pair, arcing over the hero's head */}
        {MATCHES.map((m) => {
          const y1 = itemY(m.i);
          const y2 = itemY(m.j);
          const p = ramp(now, m.at, m.at + 0.5);
          const cy = [-60, 40, 140][MATCHES.indexOf(m)];
          const midY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
          return (
            <g key={m.at}>
              <Draw d={`M 612 ${y1} Q 960 ${cy} 1308 ${y2}`} progress={p} stroke={RED} strokeWidth={8} />
              <Heart x={960} y={midY} s={1.3 * popAt(now, m.at + 0.45)} color="#ff4d8d" />
            </g>
          );
        })}
        {now > 346.53 &&
          [0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Heart key={i} x={200 + i * 250 + Math.sin(now * 3 + i) * 20} y={1000 - (now - 346.53 - i * 0.05) * 700} s={1.6} color={i % 2 ? RED : "#ff8fb1"} />
          ))}
        {now > 347.0 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={960 + Math.cos(i * 1.6) * 260} y={500 + Math.sin(i * 1.6) * 200} size={30} now={now} phase={i} color={GOLD} />)}
      </Shot>
    </Stage>
  );
};
