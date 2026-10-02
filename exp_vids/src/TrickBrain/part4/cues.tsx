// PART 4, sequences A–C (5:47.65 – 6:18.75): visual cues, the phone's pull, two kinds of friction
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Arrow, ChapterTag, Draw, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Monitor, Tag } from "../../ExtremeWealth/lib/props";
import { Battery } from "../../ExtremeWealth/lib/props2";
import { Chair, Table } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, GREEN, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Book } from "../../WhenYouDie/lib/props6";
import { Hero } from "../lib/cast";
import { CHAIR_X, DESK_TOP, HomeOffice } from "../lib/sets";
import { Heart } from "../part3/props";
import { BlueprintSheet, Cookie, Counter, EyeIcon, HardHat, PhoneOnDesk, PostSign, TractorBeam } from "./props";

// Sitting Figures rest their hips on a seat: y = seat + 55 * scale
export const SIT_Y = (seat: number, scale: number) => seat + 55 * scale;

// A — "Trick number three: engineer your environment for laziness. Your brain is incredibly responsive to visual cues.
// If you see a cookie, you want a cookie."
export const A_Cues: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sheetUp = ease(ramp(now, 351.7, 352.3));
  const cookieAt = 355.93;
  const walk = ease(ramp(now, 356.6, 357.7));
  const bx = 1100 + 230 * walk;
  const bs = 1.3;
  const cueOut = ramp(now, 355.1, 355.4, 1, 0);
  const drip = now > 356.27 ? ((now - 356.27) * 1.6) % 1 : -1;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [347.65, 1, 960, 540],
          [351.6, 1, 960, 540],
          [352.5, 1.15, 1160, 560],
          [358.34, 1.15, 1160, 560],
        ]}
      >
        <Gradient id="p4a-bg" top="#fff3c2" bottom="#ffd76e" />
        {/* tiles behind the counter */}
        {new Array(12).fill(true).map((_, i) => (
          <rect key={i} x={1400 + (i % 6) * 90} y={420 + Math.floor(i / 6) * 90} width={90} height={90} fill={i % 2 ? "#fff8e1" : "#ffe9a8"} strokeWidth={3} />
        ))}
        <Floor color="#d9a85b" stripe="#c8964c" />
        <Counter x={1650} w={500} y={650} />
        <Cookie x={1690} y={540} s={popAt(now, cookieAt)} />
        {now > cookieAt && [0, 1, 2].map((i) => <Sparkle key={i} x={1690 + Math.cos(i * 2.1 + now) * 150} y={520 + Math.sin(i * 2.1 + now) * 90} size={24} now={now} phase={i} color={WHITE} />)}
        {/* the blueprint: engineering the environment */}
        <g transform={`translate(0 ${-760 * sheetUp})`}>
          <BlueprintSheet x={1080} y={400} s={0.85 * popAt(now, 349.41)} draw={ramp(now, 349.5, 350.6)} title="MY ROOM" />
          <Stamp now={now} at={350.26} x={1150} y={470} text="LAZY MODE" size={52} color={GOLD} rotate={-8} />
        </g>
        <Hero
          x={480}
          y={FLOOR_Y}
          scale={1.7}
          expression={now < 351.7 ? "happy" : now < cookieAt ? "neutral" : "smug"}
          rightArm={now > 349.4 && now < 351.7 ? 110 : 30}
          leftArm={25}
          crossedArms={now > 351.9}
        />
        <HardHat x={480} y={FLOOR_Y} s={1.7} pop={popAt(now, 348.74)} />
        {/* the Brain and its visual cues */}
        <EyeIcon x={1100} y={300} s={0.8 * popAt(now, 353.97) * cueOut} look={Math.sin(now * 2)} />
        <Tag x={1100} y={440} text="VISUAL CUES" size={46} color="#1f63c6" scale={popAt(now, 354.2) * cueOut} rotate={-3} />
        <Brain
          x={bx}
          y={FLOOR_Y}
          scale={bs * popAt(now, 351.93)}
          mood={now < cookieAt ? "happy" : now < 356.27 ? "shock" : "happy"}
          lookX={now > cookieAt ? 1 : Math.sin(now * 2) * 0.6}
          lookY={now > cookieAt ? -0.3 : 0}
          walkPhase={now > 356.6 && now < 357.7 ? now * 11 : undefined}
          rightArm={now > 356.6 ? 120 + Math.sin(now * 9) * 8 : 35}
          leftArm={now > 356.9 ? 70 : 35}
        />
        {drip >= 0 && (
          <path
            d="M 0 -10 Q 10 6 0 14 Q -10 6 0 -10 Z"
            transform={`translate(${bx + 30} ${FLOOR_Y - 130 * bs + drip * 70}) scale(${2.8 - drip * 0.6})`}
            fill="#9fdcff"
            strokeWidth={3}
            opacity={1 - drip}
          />
        )}
        {now > 356.93 && [0, 1].map((i) => <Heart key={i} x={bx + 60 + i * 80} y={FLOOR_Y - 430 - ((now - 356.93 + i * 0.4) % 1.2) * 120} s={1.2} color="#ff4d8d" />)}
      </Shot>
      <ChapterTag now={now} at={347.71} label="TRICK #3: ENGINEER YOUR ENVIRONMENT" color="#e8590c" hold={3.3} />
    </Stage>
  );
};

// B — "If you see your phone light up, you feel an almost supernatural pull to check it.
// Your willpower is a finite resource that runs out by ten A.M."
export const B_Pull: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lit = ramp(now, 359.99, 360.1);
  const pull = ease(ramp(now, 360.84, 361.6)) * ramp(now, 362.4, 362.95, 1, 0.35);
  const clock = ramp(now, 363.9, 366.17, 8, 10);
  const level = ramp(now, 363.96, 366.17, 1, 0);
  const empty = now >= 366.17;
  const typing = now < 360.0 ? Math.sin(now * 16) * 8 : 0;
  const hx = CHAIR_X + 40 + 50 * pull;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [358.34, 1, 960, 540],
          [359.3, 1.3, 1250, 560],
          [360.4, 1.3, 1250, 560],
          [361.3, 1, 960, 540],
          [362.9, 1, 960, 540],
          [363.8, 1.12, 1100, 480],
          [366.67, 1.12, 1100, 480],
          [367.27, 1.05, 1000, 520],
        ]}
      >
        <HomeOffice clock={clock} chair={false}>
          <PhoneOnDesk id="p4b-phone" x={1420} y={DESK_TOP} s={1.1} lit={lit} now={now} />
          <Chair x={CHAIR_X + 50 * pull} flip />
          <g transform={`rotate(${pull * 12} ${hx} ${FLOOR_Y})`}>
            <Hero
              x={hx}
              y={SIT_Y(760, 1.6)}
              scale={1.6}
              sitting
              facing={1}
              expression={empty ? "sad" : now < 360.0 ? "neutral" : now < 362.03 ? "shock" : "worried"}
              rightArm={pull > 0.2 ? 100 + pull * 20 : 82 + typing}
              leftArm={pull > 0.2 ? -95 : -70 - typing}
            />
          </g>
          <TractorBeam x1={1420} y1={DESK_TOP - 70} x2={hx + 40} y2={470} w={120} now={now} opacity={ramp(now, 360.6, 360.9) * ramp(now, 362.6, 362.95, 1, 0)} />
          <Title x={560} y={290} text="PULL!" size={86} color={GREEN} scale={popAt(now, 361.65, 9) * ramp(now, 362.7, 363.0, 1, 0)} rotate={-6} />
          <Battery x={1300} y={160} level={level} label="WILLPOWER" s={0.75 * popAt(now, 363.17)} />
          <Tag x={840} y={320} text="10 A.M." size={46} color={RED} scale={popAt(now, 366.17)} rotate={-4} />
          {empty && <Title x={1300} y={160} text="EMPTY" size={50} color={RED} scale={popAt(now, 366.3)} rotate={-6} />}
        </HomeOffice>
      </Shot>
    </Stage>
  );
};

// C — "So instead of relying on it, let's make being productive the laziest option available. The strategy has two parts:
// increase the friction for bad habits, and decrease the friction for good ones."
const SLIDE_A: [number, number] = [1110, 640];
const SLIDE_B: [number, number] = [1560, 900];
const slopeY = (x: number) => 640 - (820 - x) * 0.85;
export const C_Friction: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rough = ramp(now, 374.96, 375.4);
  // hero path
  const toEdge = ease(ramp(now, 374.4, 374.9));
  const climb = ease(ramp(now, 374.9, 375.6));
  const slip = ease(ramp(now, 375.7, 376.1));
  const toSlide = ease(ramp(now, 376.7, 377.1));
  const slide = 0.92 * ramp(now, 377.3, 378.2) ** 1.4;
  let hx = 960 - 130 * toEdge - 90 * climb + 160 * slip + 250 * toSlide;
  let hy = hx < 820 ? slopeY(hx) : 640;
  const sliding = now >= 377.1;
  let angle = 0;
  if (sliding) {
    hx = SLIDE_A[0] + (SLIDE_B[0] - SLIDE_A[0]) * slide;
    hy = SLIDE_A[1] + (SLIDE_B[1] - SLIDE_A[1]) * slide;
    angle = -8;
  }
  const walking = (now > 374.4 && now < 375.6) || (now > 376.7 && now < 377.1);
  const firstOut = ramp(now, 372.3, 372.6, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [367.27, 1, 960, 540],
          [374.2, 1, 960, 540],
          [375.0, 1.2, 760, 520],
          [376.4, 1.2, 760, 520],
          [377.4, 1.15, 1160, 640],
          [378.75, 1.15, 1160, 640],
        ]}
      >
        <Gradient id="p4c-sky" top="#a8e6ff" bottom="#fff6d9" />
        <circle cx={1200} cy={110} r={64} fill="#ffe066" strokeWidth={6} />
        <Floor color="#7cc95f" />
        {/* the hill: a rough climb up to the bad habits, a platform, and a slide down to the good ones */}
        <path d="M -80 1160 L -80 420 L 420 300 L 820 640 L 1110 640 L 1110 1160 Z" fill="#8fd16a" strokeWidth={7} />
        {rough > 0 && (
          <g opacity={rough}>
            <path d="M 420 300 L 820 640" stroke="#b5835a" strokeWidth={34} />
            {new Array(16).fill(true).map((_, i) => {
              const k = (i + 0.5) / 16;
              return <circle key={i} cx={420 + 400 * k + (i % 2) * 8} cy={300 + 340 * k - 6 + (i % 3) * 5} r={5} fill="#5a3418" stroke="none" />;
            })}
          </g>
        )}
        {/* bad habits on the peak */}
        <rect x={390} y={260} width={60} height={40} fill="#5b6472" strokeWidth={5} />
        <Monitor x={420} y={190} scale={0.3} screen="#ff6fae">
          <path d="M -60 -90 L 90 0 L -60 90 Z" fill={WHITE} strokeWidth={10} />
        </Monitor>
        <Tag x={200} y={170} text="BAD HABITS" size={48} color={RED} scale={popAt(now, 375.48)} rotate={-4} />
        <PostSign x={560} y={1030} text="MORE FRICTION" color={RED} s={0.8 * popAt(now, 374.96)} />
        {/* the slide */}
        <path d={`M ${SLIDE_B[0]} ${SLIDE_B[1] + 40} L ${SLIDE_B[0]} ${FLOOR_Y} M 1330 ${770 + 40} L 1330 ${FLOOR_Y}`} strokeWidth={14} stroke="#8a8f98" />
        <path d={`M ${SLIDE_A[0]} ${SLIDE_A[1]} L ${SLIDE_B[0]} ${SLIDE_B[1]} Q ${SLIDE_B[0] + 40} ${SLIDE_B[1] + 24} ${SLIDE_B[0] + 110} ${SLIDE_B[1] + 26}`} stroke="#1b1b1b" strokeWidth={46} />
        <path d={`M ${SLIDE_A[0]} ${SLIDE_A[1]} L ${SLIDE_B[0]} ${SLIDE_B[1]} Q ${SLIDE_B[0] + 40} ${SLIDE_B[1] + 24} ${SLIDE_B[0] + 110} ${SLIDE_B[1] + 26}`} stroke="#4aa3ff" strokeWidth={34} />
        <path d={`M ${SLIDE_A[0] + 30} ${SLIDE_A[1] - 4} L ${SLIDE_B[0] - 30} ${SLIDE_B[1] - 22}`} stroke="#bfe6ff" strokeWidth={8} />
        <PostSign x={1640} y={640} text="LESS FRICTION" color={GREEN} s={0.8 * popAt(now, 377.36)} post={false} />
        {/* good habits at the bottom */}
        <Table x={1770} w={260} s={0.8} />
        <Book x={1770} y={680} s={0.5} />
        <Tag x={1790} y={575} text="GOOD HABITS" size={46} color={GREEN} scale={popAt(now, 377.96)} rotate={3} />
        {/* the hero */}
        <g transform={`rotate(${angle} ${hx} ${hy})`}>
          <Hero
            x={hx}
            y={sliding ? hy - 17 + 55 * 1.5 : hy}
            scale={1.5}
            sitting={sliding}
            facing={now > 374.3 && now < 376.6 ? -1 : 1}
            walkPhase={walking ? now * 10 : undefined}
            expression={sliding ? "grin" : now > 375.7 && now < 376.3 ? "shock" : now > 374.9 ? "worried" : now > 370.27 ? "smug" : "neutral"}
            leftArm={sliding ? 150 : now > 375.7 && now < 376.2 ? 140 : now > 368.0 && now < 369.5 ? 60 : 25}
            rightArm={sliding ? 150 : now > 375.7 && now < 376.2 ? 140 : now > 368.0 && now < 369.5 ? 60 : 25}
          />
        </g>
        {sliding && slide < 0.92 && [0, 1, 2].map((i) => <Sparkle key={i} x={hx - 80 - i * 50} y={hy - 30 - i * 20} size={18} now={now} phase={i} color={WHITE} />)}
        {/* the opening beat: willpower crossed out, the laziest option */}
        <g opacity={firstOut}>
          <Battery x={1500} y={230} level={0} label="WILLPOWER" s={0.8 * popAt(now, 367.35)} />
          <Draw d="M 1360 160 L 1640 300" progress={ramp(now, 368.31, 368.5)} stroke={RED} strokeWidth={14} />
          <Draw d="M 1640 160 L 1360 300" progress={ramp(now, 368.45, 368.65)} stroke={RED} strokeWidth={14} />
          <Tag x={1380} y={470} text="LAZIEST OPTION" size={48} color="#1f63c6" scale={popAt(now, 370.27)} rotate={-3} />
          <Arrow from={[1330, 510]} to={[1200, 630]} progress={ramp(now, 370.4, 370.8)} bend={-0.2} color="#1f63c6" />
        </g>
        <Title x={1500} y={220} text="2 PARTS" size={90} color={GOLD} scale={popAt(now, 373.4, 10) * ramp(now, 374.4, 374.7, 1, 0)} rotate={-4} />
      </Shot>
    </Stage>
  );
};
