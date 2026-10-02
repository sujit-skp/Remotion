// PART 3, sequences A–C (4:14.5 – 4:53.9): the dopamine fiend, delayed vs instant, Katherine Milkman's rule
import React from "react";
import { DoodleField, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { ChapterTag, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Figure } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Calendar, Cake, Trophy } from "../../ExtremeWealth/lib/props2";
import { Phone } from "../../ExtremeWealth/lib/props4";
import { Candy } from "../../ExtremeWealth/lib/props5";
import { PuzzlePiece } from "../../ExtremeWealth/lib/props7";
import { FLOOR_Y, GOLD, PURPLE, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { BrainBonnet, Chain, DopamineOrb, Heart, Laptop, Padlock, Ping, WideWash, Whiteboard } from "./props";

// A — "Trick number two: hack your reward system with Temptation Bundling. Your brain is a dopamine fiend.
// It's a toddler chasing a sugar high, craving the feel-good chemical that comes from rewarding activities."
export const A_Fiend: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const chase = ease(ramp(now, 261.15, 263.6));
  const bs = 1.25;
  const bx = 1120 + 330 * chase;
  const hyper = now > 261.6;
  const hop = hyper ? Math.abs(Math.sin((now - 261.6) * 6.5)) * 70 : 0;
  const molX = 1400 + 200 * chase + Math.sin(now * 2.2) * 25;
  const molY = 360 + Math.sin(now * 3) * 22;
  const molS = 0.8 * popAt(now, 259.15);
  const cable = ramp(now, 255.39, 255.9) * ramp(now, 257.9, 258.2, 1, 0);
  const handX = 560 + 1.7 * (40 + Math.sin((70 * Math.PI) / 180) * 95);
  const handY = FLOOR_Y + 1.7 * (-195 + Math.cos((70 * Math.PI) / 180) * 95);
  const hacking = now >= 255.39 && now < 258.2;
  const meter = ramp(now, 255.6, 257.3);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [254.5, 1, 960, 540],
          [258.3, 1, 960, 540],
          [259.4, 1.2, 1150, 520],
          [261.2, 1.2, 1150, 520],
          [263.4, 1.15, 1160, 530],
        ]}
      >
        <Gradient id="p3a-bg" top="#ffd9ef" bottom="#ffb3d9" />
        <DoodleField now={now} color="#d6338a" symbols={["★", "♥", "~", "+"]} count={20} opacity={0.14} seed="p3a" />
        <Floor color="#f58fc0" stripe="#e978ad" />
        {/* toy blocks */}
        {[
          [220, "#4aa3ff", "A"],
          [330, GOLD, "B"],
          [1820, "#7bd389", "C"],
        ].map(([x, c, l], i) => (
          <g key={l as string} transform={`translate(${x} ${FLOOR_Y - 90 - (i === 1 ? 0 : 0)}) rotate(${i === 1 ? -8 : 4})`}>
            <rect x={-50} y={-50} width={100} height={100} rx={10} fill={c as string} strokeWidth={6} />
            <HandText x={0} y={4} text={l as string} size={70} color={WHITE} />
          </g>
        ))}
        {/* sugar: candies scattered after "sugar high" */}
        {[
          [1000, 905, 0],
          [1260, 925, 1],
          [1600, 915, 2],
          [1760, 930, 3],
          [880, 930, 4],
        ].map(([x, y, i]) => (
          <g key={i} transform={`translate(0 ${-30 * (1 - popAt(now, 261.61 + i * 0.08))})`} opacity={ramp(now, 261.61 + i * 0.08, 261.7 + i * 0.08)}>
            <Candy x={x} y={y} i={i} r={20} />
          </g>
        ))}
        {/* the hack: laptop cable into the Brain */}
        {cable > 0 && (
          <path
            d={`M ${handX + 60} ${handY - 30} Q ${(handX + bx) / 2} ${handY + 160} ${bx - 120} ${FLOOR_Y - 230 * bs}`}
            stroke="#3a3a44"
            strokeWidth={10}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - cable}
          />
        )}
        <Hero
          x={560}
          y={FLOOR_Y}
          scale={1.7}
          expression={now < 255.39 ? "happy" : now < 258.3 ? "smug" : now < 261.6 ? "happy" : "grin"}
          rightArm={now < 258.3 ? 70 : 30}
          leftArm={now > 262.6 ? 120 + Math.sin(now * 8) * 10 : 25}
          rightItem={now < 258.3 ? <Laptop s={0.9 * popAt(now, 254.9)} text={hacking ? "HACK" : ""} /> : undefined}
        />
        <Tag x={1120} y={260} text="REWARD SYSTEM" size={46} color={PURPLE} scale={popAt(now, 255.83) * ramp(now, 258.0, 258.3, 1, 0)} rotate={-3} />
        {meter > 0 && now < 258.3 && (
          <g opacity={ramp(now, 258.0, 258.3, 1, 0)}>
            <rect x={960} y={312} width={320} height={34} rx={17} fill={WHITE} strokeWidth={5} />
            <rect x={966} y={318} width={308 * meter} height={22} rx={11} fill="#2f9e44" stroke="none" />
          </g>
        )}
        <DopamineOrb id="p3a-orb" x={molX} y={molY} s={molS} now={now} />
        <Tag x={molX} y={molY - 150} text="DOPAMINE" size={48} color="#c2185b" scale={popAt(now, 259.3)} rotate={3} />
        {/* rewarding activities orbit the molecule */}
        {[
          { at: 264.77, a: 0 },
          { at: 265.0, a: 2.1 },
          { at: 265.23, a: 4.2 },
        ].map((r, i) => {
          const p = popAt(now, r.at);
          const a = r.a + now * 1.2;
          const x = molX + Math.cos(a) * 190;
          const y = molY + Math.sin(a) * 110 + 20;
          return p < 0.01 ? null : (
            <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
              {i === 0 && (
                <g transform="translate(0 40)">
                  <Phone s={1.1} />
                </g>
              )}
              {i === 1 && <Cake x={0} y={20} s={0.42} label="" />}
              {i === 2 && <Heart x={0} y={0} s={2.2} color="#ff4d8d" />}
            </g>
          );
        })}
        {hyper &&
          [0, 1, 2, 3].map((i) => <Sparkle key={i} x={bx + Math.cos(i * 1.7 + now) * 200} y={FLOOR_Y - 250 - hop + Math.sin(i * 1.7 + now) * 140} size={24} now={now} phase={i} color={GOLD} />)}
        <g transform={`translate(0 ${-hop}) translate(${shakeAt(now, 261.62, 6, 0.3)} 0)`}>
          <Brain
            x={bx}
            y={FLOOR_Y}
            scale={bs}
            mood={now < 259.15 ? "neutral" : now < 260.6 ? "shock" : "happy"}
            lookX={now > 259.15 ? 1 : 0}
            lookY={now > 259.15 ? -0.5 : 0}
            walkPhase={now > 261.15 && now < 263.6 ? now * 12 : undefined}
            leftArm={now > 262.58 ? 150 + Math.sin(now * 9) * 12 : 35}
            rightArm={now > 262.58 ? 160 - Math.sin(now * 9) * 12 : now > 259.15 ? 120 : 35}
          />
          <BrainBonnet x={bx} y={FLOOR_Y} s={bs} pop={popAt(now, 260.69)} />
        </g>
        <Tag x={bx - 30} y={300} text="TODDLER" size={46} color="#1f63c6" scale={popAt(now, 260.75) * ramp(now, 261.5, 261.8, 1, 0)} rotate={-4} />
        <Title x={860} y={250} text="SUGAR HIGH!" size={78} color="#ff4d8d" scale={popAt(now, 261.61, 9) * ramp(now, 264.4, 264.7, 1, 0)} rotate={-5} />
      </Shot>
      <ChapterTag now={now} at={254.6} label="TRICK #2: TEMPTATION BUNDLING" color={PURPLE} hold={3.2} />
    </Stage>
  );
};

// B — "Hard work has a delayed reward. Distractions offer an instant hit. This next trick, with the fancy name
// 'Temptation Bundling,' pairs something you want to do with something you need to do."
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export const B_Delayed: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const month = MONTHS[Math.floor(ramp(now, 267.4, 268.6, 0, 11.99))];
  const snap = 277.58;
  const wantIn = ease(ramp(now, 275.9, 276.5));
  const needIn = ease(ramp(now, 277.0, snap));
  const clicked = now >= snap;
  const phoneP = popAt(now, 269.9) * ramp(now, 271.8, 272.2, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [266.67, 1, 960, 540],
          [267.1, 1, 960, 540],
          [268.2, 1, 2040, 540],
          [268.65, 1, 2040, 540],
          [269.25, 1, 960, 540],
          [275.6, 1, 960, 540],
          [276.6, 1.1, 1080, 520],
        ]}
      >
        <WideWash id="p3b-sky" x0={0} y0={0} x1={3000} y1={1080} top="#9fdcff" bottom="#e6f7ff" />
        {/* hills and the long, winding road to the reward */}
        <path d="M -80 760 Q 500 640 1100 720 Q 1800 600 2400 560 Q 2800 520 3080 560 L 3080 1160 L -80 1160 Z" fill="#9bdc7a" stroke="none" />
        <path d="M -80 760 Q 500 640 1100 720 Q 1800 600 2400 560 Q 2800 520 3080 560" strokeWidth={6} />
        <path d="M 2300 600 Q 2560 380 2820 560 Z" fill="#7cc95f" strokeWidth={6} />
        <path d="M 700 1160 Q 900 900 1300 840 Q 1800 760 1900 700 Q 2100 640 2560 470 L 2590 470 Q 2160 660 2000 730 Q 1900 790 1420 880 Q 1100 960 1050 1160 Z" fill="#e8d3a7" strokeWidth={6} />
        <path d="M 880 1160 Q 1000 920 1350 860 Q 1850 770 1950 715 Q 2150 650 2575 470" stroke={WHITE} strokeWidth={8} strokeDasharray="30 30" />
        <rect x={-80} y={1000} width={3160} height={160} fill="#7cc95f" stroke="none" />
        <path d="M -80 1000 L 3080 1000" strokeWidth={6} />
        <Trophy x={2575} y={470} s={0.42} />
        <path d="M 2620 360 L 2620 470 M 2620 360 L 2680 380 L 2620 400" strokeWidth={5} fill={RED} />
        <g transform={`translate(0 ${-14 * Math.abs(Math.sin(now * 8))})`}>
          <Calendar x={2300} y={330} s={0.9 * popAt(now, 267.4)} text={month} sub="someday..." />
        </g>
        <Tag x={2575} y={250} text="REWARD" size={50} color="#b8860b" scale={popAt(now, 268.06)} rotate={4} />
        <Tag x={1500} y={640} text="HARD WORK" size={52} color="#5b6472" scale={popAt(now, 266.7) * ramp(now, 271.7, 272.0, 1, 0)} rotate={-3} />
        {/* the hero at the start of the road */}
        <Hero
          x={560}
          y={FLOOR_Y}
          scale={1.7}
          facing={1}
          expression={now < 268.59 ? "worried" : now < 271.7 ? "grin" : "happy"}
          rightArm={now > 269.9 && now < 272.0 ? 130 : now > 276.0 ? 100 : 30}
          leftArm={now < 268.59 ? 60 : 25}
          rightItem={phoneP > 0.01 ? <Phone s={1.2 * phoneP} /> : undefined}
        />
        <Tag x={560} y={250} text="DISTRACTION" size={50} color={RED} scale={popAt(now, 269.0) * ramp(now, 271.8, 272.1, 1, 0)} rotate={3} />
        {[270.37, 270.62, 270.89].map((t, i) => (
          <Ping key={t} x={860 + i * 70} y={430 - i * 70} s={popAt(now, t) * ramp(now, 271.8, 272.1, 1, 0)} />
        ))}
        <Title x={1120} y={420} text="INSTANT!" size={74} color={GOLD} scale={popAt(now, 270.37, 9) * ramp(now, 271.8, 272.1, 1, 0)} rotate={-4} />
        {/* the fancy name, then the two pieces click together */}
        <Title x={1280} y={200} text={"TEMPTATION\nBUNDLING"} size={84} color="#ff6fae" scale={popAt(now, 273.58, 10)} rotate={-3} />
        <g transform={`translate(${-900 * (1 - wantIn)} 0) rotate(${(1 - wantIn) * -40} 1150 600)`}>
          <PuzzlePiece x={1150} y={600} s={1.0 * ramp(now, 275.9, 275.95)} color="#ff6fae" />
          {wantIn > 0 && <HandText x={1150} y={604} text="WANT" size={56} color={WHITE} outline="#1b1b1b" />}
        </g>
        <g transform={`translate(${900 * (1 - needIn)} 0) rotate(${(1 - needIn) * 40} 1350 600)`}>
          <PuzzlePiece x={1350} y={600} s={1.0 * ramp(now, 277.0, 277.05)} color="#4aa3ff" />
          {needIn > 0 && <HandText x={1350} y={604} text="NEED" size={56} color={WHITE} outline="#1b1b1b" />}
        </g>
        {clicked &&
          [0, 1, 2, 3, 4, 5].map((i) => (
            <Sparkle key={i} x={1250 + Math.cos(i * 1.05) * 260 * popAt(now, snap)} y={600 + Math.sin(i * 1.05) * 200 * popAt(now, snap)} size={30} now={now} phase={i} color={GOLD} />
          ))}
      </Shot>
    </Stage>
  );
};

// C — "Coined by behavioral economist Katherine Milkman, the strategy is to link an instant-gratification activity
// with a task you've been avoiding. You create a simple rule: you only get the fun thing while you are doing
// the boring thing. Here's what this looks like."
export const C_Rule: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const chain = ramp(now, 285.67, 286.5);
  const lock = 290.61;
  const funBounce = 1 + 0.12 * Math.sin(ramp(now, 289.84, 290.4) * Math.PI);
  const boreBounce = 1 + 0.12 * Math.sin(ramp(now, 291.45, 292.0) * Math.PI);
  const pointAt = now < 283.2 ? 30 : now < 285.2 ? 115 : now < 287.3 ? 100 : 125;
  const ruleTime = now >= 288.33;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [278.67, 1, 960, 540],
          [287.3, 1, 960, 540],
          [288.4, 1.15, 1080, 500],
          [292.3, 1.15, 1080, 500],
          [293.87, 1.05, 1000, 520],
        ]}
        dx={shakeAt(now, lock, 8, 0.3)}
      >
        <Gradient id="p3c-bg" top="#c9f5ea" bottom="#94dccb" />
        <Floor color="#5fb3a6" stripe="#529d91" />
        <Whiteboard x={1190} y={430} w={960} h={500} />
        <HandText x={1190} y={250} text={ruleTime ? "THE RULE" : "THE STRATEGY"} size={64} color="#1f63c6" scale={popAt(now, ruleTime ? 288.33 : 281.93)} />
        {/* the two cards and the chain between them */}
        <g transform={`translate(920 430) scale(${popAt(now, 283.37) * funBounce})`}>
          <rect x={-170} y={-100} width={340} height={200} rx={22} fill="#ff6fae" strokeWidth={7} />
          <Title x={0} y={0} text={"INSTANT\nFUN"} size={58} color={WHITE} />
        </g>
        <g transform={`translate(1460 430) scale(${popAt(now, 285.37) * boreBounce})`}>
          <rect x={-170} y={-100} width={340} height={200} rx={22} fill="#9aa3ad" strokeWidth={7} />
          <Title x={0} y={0} text={"AVOIDED\nTASK"} size={58} color={WHITE} />
        </g>
        <Chain x1={1090} x2={1290} y={430} progress={chain} />
        {now >= lock - 0.2 && <Padlock x={1190} y={440 - 60 * (1 - popAt(now, lock, 14, 240))} s={0.9} />}
        <Title x={1190} y={600} text="ONLY WHILE" size={60} color={GOLD} scale={popAt(now, lock, 10)} />
        {/* Katherine Milkman */}
        <Figure
          x={470}
          y={FLOOR_Y}
          scale={1.6}
          shirt="#c2417a"
          outfit="suit"
          tie="#7b1f4a"
          hair="long"
          hairColor="#6b3b1f"
          facing={1}
          expression={now < 287.37 ? "happy" : now < 292.36 ? "smug" : "happy"}
          rightArm={pointAt}
          leftArm={now > 292.36 ? 130 : 25}
          rightItem={<path d="M 0 0 L 80 -50" stroke="#8a5a3c" strokeWidth={6} />}
        />
        <Tag x={470} y={286} text="KATHERINE MILKMAN" size={44} color="#c2417a" scale={popAt(now, 280.45)} rotate={-2} />
        <HandText x={470} y={348} text="behavioral economist" size={40} color="#1b5f56" scale={popAt(now, 279.15)} />
        {/* the Brain listens in */}
        <Brain
          x={1780}
          y={FLOOR_Y}
          scale={0.72}
          mood={now < 286.0 ? "neutral" : now < 289.84 ? "worried" : now < 291.45 ? "happy" : "shock"}
          lookX={-1}
          leftArm={now > 289.84 && now < 291.4 ? 140 : 35}
        />
      </Shot>
    </Stage>
  );
};
