// PART 6, sequences C–D (10:04.0 – 10:34.4): work smarter, then the comments call to action
import React from "react";
import { Floor, Sunburst } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Gears } from "../../ExtremeWealth/lib/props4";
import { Chair, Stopwatch, Table } from "../../ExtremeWealth/lib/props5";
import { PuzzlePiece } from "../../ExtremeWealth/lib/props7";
import { LikeButton, SubscribeButton } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, GREEN, H, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { Laptop, Mark, Pillow, brainHand } from "../part5/props";
import { BlueprintRoll, BrainShades, Boulder, CommentBox, Cookie, SlideTower, slideAt } from "./props";

const WT = 3400; // set width
const ground = (x: number) => (x < 300 ? FLOOR_Y : x < 1500 ? FLOOR_Y - (x - 300) * 0.25 : FLOOR_Y - 300);
const TOWER = 2200;
const CHAIR = 2760;
const DESK = 3060;
const BRX = 3200;
const BRY = FLOOR_Y - 300;
const BRS = 0.75;

// C — "Productivity isn't about forcing yourself to do things you hate. It's about understanding your brain's wiring, and
// creating a system where doing the right thing feels like the most natural thing. It's not about working harder; it's
// about working smarter. And by smarter, I mean with more high-level bribery and deception."
export const C_Smarter: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // the old way: shoving a boulder uphill
  const push = now < 607.08 ? ramp(now, 604.1, 607.0, 0, 70) : ramp(now, 607.08, 607.7, 70, -30);
  const R = 190;
  const bx = 960 + push;
  const by = ground(bx) - R + 12;
  const hx = bx - R - 95;
  const hy = ground(hx);
  // the new way: a system that slides you into the chair
  const onTower = now > 612.0 && now < 612.91;
  const k = ease(ramp(now, 612.91, 613.98));
  const settle = ease(ramp(now, 613.98, 614.25));
  const sliding = now >= 612.91 && now < 614.25;
  const seated = now >= 612.91;
  const sp = slideAt(TOWER, k);
  const HX = onTower || now < 612.91 ? TOWER : sp.x + (CHAIR - sp.x) * settle;
  const HY = onTower || now < 612.91 ? 540 : sp.y + 88 + (FLOOR_Y - sp.y - 88) * settle;
  const typing = now > 614.3 && now < 621.5;
  const tap = typing ? Math.sin(now * 18) * 6 : 0;
  const offering = now > 621.65 && now < 622.6;
  const fly = ease(ramp(now, 622.57, 622.9));
  const brainGot = now >= 622.9;
  const bHand = brainHand(BRX, BRY, BRS, -1, 100);
  const cookieFrom = { x: HX + (40 + Math.sin((125 * Math.PI) / 180) * 95) * 1.6, y: HY + (-195 + 42 + Math.cos((125 * Math.PI) / 180) * 95) * 1.6 };
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [604.03, 1.1, 880, 560],
          [608.3, 1.1, 880, 560],
          [609.6, 1.3, 2740, 450],
          [611.6, 1.3, 2740, 450],
          [612.4, 1, 2520, 540],
          [620.3, 1, 2520, 540],
          [621.1, 1.4, 2790, 520],
        ]}
      >
        <defs>
          <linearGradient id="tb6c-old" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6b98b" />
            <stop offset="100%" stopColor="#ffe9c9" />
          </linearGradient>
          <linearGradient id="tb6c-new" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8fdcff" />
            <stop offset="100%" stopColor="#e9fbff" />
          </linearGradient>
        </defs>
        <rect x={-80} y={-80} width={1840} height={H + 160} fill="url(#tb6c-old)" stroke="none" />
        <rect x={1750} y={-80} width={WT - 1750 + 80} height={H + 160} fill="url(#tb6c-new)" stroke="none" />
        {/* the hill */}
        <path d={`M -80 ${FLOOR_Y} L 300 ${FLOOR_Y} L 1500 ${FLOOR_Y - 300} L 1760 ${FLOOR_Y - 300} L 1760 ${H + 80} L -80 ${H + 80} Z`} fill="#c9a27a" strokeWidth={6} />
        <rect x={1750} y={FLOOR_Y} width={WT - 1750 + 80} height={H - FLOOR_Y + 80} fill="#bfe3b4" stroke="none" />
        <path d={`M 1750 ${FLOOR_Y} L ${WT + 80} ${FLOOR_Y}`} strokeWidth={6} />
        <rect x={1730} y={-80} width={50} height={H + 160} fill="#7b6a8f" strokeWidth={6} />
        {/* old way */}
        <Boulder x={bx} y={by} r={R} spin={push * 1.2} label={popAt(now, 606.74)} />
        <Hero x={hx} y={hy} scale={1.6} expression={now > 607.1 && now < 608.3 ? "shock" : "worried"} leftArm={70} rightArm={75} />
        {[0, 1].map((i) => (
          <path key={i} d={`M ${hx - 90 - i * 30} ${hy - 470 + i * 30} q -18 26 0 40 q 12 -8 0 -40 Z`} fill="#8fd3ff" strokeWidth={4} opacity={now < 608.3 ? 1 : 0} />
        ))}
        <Tag x={380} y={250} text="FORCING" size={52} color={RED} scale={popAt(now, 605.95)} rotate={-4} />
        <Mark x={380} y={250} s={0.8 * popAt(now, 606.25)} kind="cross" />
        {/* new way: the system */}
        <Gears x={BRX} y={240} now={now} s={0.8} speed={popAt(now, 609.94)} />
        {now > 609.94 &&
          [-1, 0, 1].map((i) => (
            <path
              key={i}
              d={`M ${BRX + i * 40} ${BRY - 230} Q ${BRX + i * 40 + 30 * Math.sin(now * 3 + i)} ${BRY - 270} ${BRX + i * 60} ${330}`}
              stroke={[RED, GOLD, "#1f63c6"][i + 1]}
              strokeWidth={7}
              opacity={ramp(now, 609.94, 610.3)}
            />
          ))}
        <Tag x={2860} y={210} text="BRAIN'S WIRING" size={46} color={PURPLE} scale={popAt(now, 610.25) * ramp(now, 611.6, 611.9, 1, 0)} rotate={-3} />
        <SlideTower x={TOWER} />
        <Table x={DESK} w={500} />
        <Laptop x={2970} y={FLOOR_Y - 300} s={0.75} />
        <Chair x={CHAIR} flip />
        <Brain x={BRX} y={BRY} scale={BRS} mood={now > 620.7 ? "happy" : "neutral"} lookX={-0.8} leftArm={brainGot ? 100 : 35} rightArm={now > 623.3 ? 150 : 35} />
        <BrainShades bx={BRX} by={BRY} bs={BRS} drop={ease(ramp(now, 620.74, 621.1))} />
        {brainGot && (
          <g transform={`translate(${bHand.x} ${bHand.y})`}>
            <Cookie s={0.9} />
          </g>
        )}
        {now >= 622.57 && now < 622.9 && (
          <g transform={`translate(${cookieFrom.x + (bHand.x - cookieFrom.x) * fly} ${cookieFrom.y + (bHand.y - cookieFrom.y) * fly - Math.sin(fly * Math.PI) * 80})`}>
            <Cookie s={0.9} />
          </g>
        )}
        <Hero
          x={HX}
          y={HY}
          scale={1.6 * (now < 612.0 ? 0 : popAt(now, 612.0))}
          sitting={seated}
          facing={1}
          expression={sliding ? "grin" : now > 620.6 ? "smug" : "happy"}
          leftArm={sliding ? 150 : typing ? 100 + tap : 30}
          rightArm={sliding ? 150 : offering ? 125 : typing ? 100 - tap : 30}
          rightItem={offering ? <Cookie s={0.6} /> : undefined}
        />
        <Tag x={2600} y={380} text="FEELS NATURAL" size={48} color={GREEN} scale={popAt(now, 615.54) * ramp(now, 616.5, 616.8, 1, 0)} rotate={-3} />
        {now > 615.54 && now < 616.8 && [0, 1, 2].map((i) => <Sparkle key={i} x={2560 + i * 120} y={470 - (i % 2) * 40} size={24} now={now} phase={i} color={GOLD} />)}
        <Tag x={1960} y={420} text="HARDER" size={52} color={RED} scale={popAt(now, 617.71) * ramp(now, 620.2, 620.5, 1, 0)} rotate={-4} />
        <Mark x={1960} y={420} s={0.75 * popAt(now, 617.95) * ramp(now, 620.2, 620.5, 1, 0)} kind="cross" />
        <Title x={2520} y={190} text="WORK SMARTER" size={110} color={GOLD} scale={popAt(now, 619.35, 10) * ramp(now, 620.3, 620.6, 1, 0)} rotate={-3} />
        <Tag x={2560} y={300} text="BRIBERY" size={52} color={GOLD} scale={popAt(now, 622.57)} rotate={-4} />
        <Tag x={2560} y={400} text="DECEPTION" size={52} color={PURPLE} scale={popAt(now, 623.24)} rotate={3} />
      </Shot>
    </Stage>
  );
};

// D — "Now, for your first two-minute task: go to the comments and let me know which one of these tricks you're going to try
// first. I'm genuinely curious to see what works for you."
export const D_Comments: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pointing = now > 626.8 && now < 630.8;
  const wave = now > 632.9 ? Math.sin(now * 10) * 20 : 0;
  const icons = [
    (s: number) => <Stopwatch x={0} y={0} s={0.42 * s} t={now * 0.2} />,
    (s: number) => <PuzzlePiece x={0} y={0} s={0.45 * s} color="#ff6fa1" />,
    (s: number) => (
      <g transform={`translate(-14 30) scale(${s * 0.95}) rotate(45)`}>
        <BlueprintRoll />
      </g>
    ),
    (s: number) => <Pillow x={0} y={0} s={0.45 * s} />,
  ];
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [624.04, 1.2, 800, 540],
          [626.4, 1.2, 800, 540],
          [627.2, 1, 960, 540],
          [632.8, 1, 960, 540],
          [634.4, 1.05, 960, 540],
        ]}
      >
        <Sunburst now={now} c1="#ffb86b" c2="#ffd27a" cx={1200} cy={420} speed={5} />
        <Floor color="#e8a24f" stripe="#d98f3c" />
        <Hero
          x={420}
          y={FLOOR_Y}
          scale={1.8}
          expression={now > 632.9 ? "grin" : "happy"}
          rightArm={pointing ? 95 : now > 632.9 ? 150 + wave : 40}
          leftArm={now < 626.6 && now > 625.7 ? 150 : 30}
        />
        <Stopwatch x={900} y={480} s={0.6 * popAt(now, 625.73) * ramp(now, 626.5, 626.8, 1, 0)} t={(now - 625.73) * 0.3} label="2 MIN" />
        <Tag x={900} y={280} text="YOUR FIRST 2-MINUTE TASK" size={46} color={RED} scale={popAt(now, 625.19) * ramp(now, 626.5, 626.8, 1, 0)} rotate={-2} />
        <CommentBox x={1220} y={360} s={popAt(now, 626.73)} typed={ramp(now, 627.1, 629.7)} />
        {icons.map((icon, i) => {
          const s = popAt(now, 628.52 + i * 0.16);
          return (
            <g key={i} transform={`translate(${880 + i * 230} 680)`}>
              <circle r={78 * s} fill={WHITE} strokeWidth={6} opacity={s > 0.01 ? 1 : 0} />
              {s > 0.01 && icon(s)}
            </g>
          );
        })}
        <SubscribeButton x={1000} y={870} s={0.75 * popAt(now, 631.07)} pressed={ramp(now, 631.75, 631.95)} />
        <LikeButton x={1420} y={870} s={0.75 * popAt(now, 631.45)} pressed={ramp(now, 632.2, 632.4)} />
        <Brain x={1720} y={FLOOR_Y} scale={0.7 * popAt(now, 631.73)} mood="happy" lookX={-1} leftArm={now > 632.6 ? 160 : 40} />
        <Title x={1720} y={640} text="?" size={110} color={PURPLE} scale={popAt(now, 631.9) * ramp(now, 632.9, 633.1, 1, 0)} rotate={8} />
        <path
          d="M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z"
          transform={`translate(1720 630) scale(${2.4 * popAt(now, 633.03)})`}
          fill={RED}
          strokeWidth={3}
        />
        {now > 633.03 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={700 + i * 330} y={120 + (i % 2) * 60} size={30} now={now} phase={i} color={WHITE} />)}
        {now > 632.9 && <Sparkle x={1700} y={420} size={26} now={now} color={GOLD} />}
      </Shot>
    </Stage>
  );
};
