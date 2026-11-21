// PART 6, sequences A–B (9:28.7 – 10:04.0): the war is over, then the four tricks on one board
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Arrow, ChapterTag, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Candy, Stopwatch } from "../../ExtremeWealth/lib/props5";
import { PuzzlePiece } from "../../ExtremeWealth/lib/props7";
import { FLOOR_Y, GOLD, GREEN, INK, PURPLE, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { Mark, Pillow, brainHand, handOf, headOf } from "../part5/props";
import { BlueprintRoll, FoamSword, HardHat, PuppetBar, Sandbags, TaskBox, WhiteFlag } from "./props";

// A — "So, let's recap the mission. The war against your 'lazy' brain is over. You're going to stop fighting, and start
// engaging in some light psychological manipulation."
export const A_WarOver: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const advance = ease(ramp(now, 574.4, 575.6));
  const HX = 1360 + (1190 - 1360) * advance;
  const heroWalking = now > 574.4 && now < 575.6;
  const brainOut = ease(ramp(now, 575.9, 576.7));
  const BX = 560 + (900 - 560) * brainOut;
  const BS = 0.9;
  const puppet = now > 576.61;
  const dance = puppet ? Math.sin(now * 6) : 0;
  const swordDrop = ease(ramp(now, 575.59, 575.95));
  const battle = now > 570.9 && now < 572.9;
  const flag = now > 572.9 && now < 575.9;
  const bar = handOf(HX, FLOOR_Y, 1.6, -1, 125);
  const bHands = [-1, 1].map((s) => brainHand(BX, FLOOR_Y, BS, s as 1 | -1, 150 + dance * 22 * s));
  const bHead = { x: BX, y: FLOOR_Y - 290 * BS };
  const darts = battle ? [0, 1, 2] : [];
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [568.7, 1, 960, 540],
          [570.8, 1, 960, 540],
          [571.6, 1.3, 760, 580],
          [574.1, 1.3, 760, 580],
          [574.9, 1, 960, 540],
          [576.8, 1, 960, 540],
          [577.6, 1.3, 960, 580],
        ]}
      >
        <Gradient id="tb6a-bg" top="#ffb38a" bottom="#ffe3c4" />
        <circle cx={960} cy={760} r={260} fill="#fff1a8" stroke="none" opacity={0.7} />
        <Floor color="#b5c98a" stripe="#a3b878" />
        {/* the brain's fort */}
        <Brain
          x={BX}
          y={FLOOR_Y}
          scale={BS}
          mood={puppet ? "happy" : flag ? "neutral" : "worried"}
          leftArm={puppet ? 150 - dance * 22 : 40}
          rightArm={puppet ? 150 + dance * 22 : flag ? 150 : battle ? 120 : 40}
          lookX={0.8}
        />
        {flag && (
          <g transform={`translate(${brainHand(BX, FLOOR_Y, BS, 1, 150).x} ${brainHand(BX, FLOOR_Y, BS, 1, 150).y})`}>
            <WhiteFlag now={now} s={popAt(now, 572.9)} />
          </g>
        )}
        <Sandbags x={560} y={FLOOR_Y} />
        <Tag x={560} y={520} text={"“LAZY” BRAIN"} size={46} color={RED} scale={popAt(now, 571.92) * ramp(now, 573.0, 573.3, 1, 0)} rotate={-3} />
        {/* your fort */}
        <Hero
          x={HX}
          y={FLOOR_Y}
          scale={1.6}
          facing={-1}
          walkPhase={heroWalking ? now * 9 : undefined}
          expression={puppet ? "smug" : flag ? "happy" : battle ? "angry" : "neutral"}
          leftArm={puppet ? 125 : battle ? 110 : 40}
          rightArm={30}
          leftItem={now < 575.59 ? <FoamSword dir={-1} rotate={40} /> : undefined}
        />
        {now >= 575.59 && now < 577.0 && (
          <g transform={`translate(${HX - 230 - swordDrop * 40} ${700 + swordDrop * 230}) rotate(${-90 + swordDrop * -60}) scale(1.6)`}>
            <FoamSword rotate={0} />
          </g>
        )}
        <g opacity={ramp(now, 574.4, 574.9, 1, 0)}>
          <Sandbags x={1360} y={FLOOR_Y} />
        </g>
        {darts.map((i) => {
          const k = ((now - 570.9) * 1.4 + i / 3) % 1;
          const dir = i % 2 === 0 ? 1 : -1;
          const x = dir === 1 ? 680 + k * 520 : 1200 - k * 520;
          return <rect key={i} x={x - 22} y={620 - Math.sin(k * Math.PI) * 160} width={44} height={14} rx={7} fill={i === 1 ? "#ff8a3d" : "#7ad3ff"} strokeWidth={4} />;
        })}
        <g opacity={ramp(now, 571.6, 571.9, 1, 0)}>
          <Stamp now={now} at={570.12} x={960} y={300} text="MISSION: RECAP" size={64} color={RED} rotate={-6} />
        </g>
        {now > 573.3 && now < 574.6 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={760 + i * 140} y={360 + (i % 2) * 60} size={28} now={now} phase={i} color={WHITE} />)}
        <Title x={960} y={260} text="WAR IS OVER" size={92} color={GOLD} scale={popAt(now, 573.32, 10) * ramp(now, 574.6, 574.9, 1, 0)} rotate={-3} />
        {/* the friendly puppeteer */}
        {puppet && (
          <g opacity={ramp(now, 576.61, 576.9)}>
            <path d={`M ${bar.x - 95} ${bar.y} L ${bHands[0].x} ${bHands[0].y}`} stroke={INK} strokeWidth={2.5} />
            <path d={`M ${bar.x + 95} ${bar.y} L ${bHands[1].x} ${bHands[1].y}`} stroke={INK} strokeWidth={2.5} />
            <path d={`M ${bar.x} ${bar.y + 50} L ${bHead.x} ${bHead.y}`} stroke={INK} strokeWidth={2.5} />
          </g>
        )}
        <PuppetBar x={bar.x} y={bar.y} s={popAt(now, 576.61)} tilt={dance * 10} />
        <Tag x={960} y={250} text="light psychological manipulation" size={46} color={PURPLE} scale={popAt(now, 577.93)} rotate={-2} />
      </Shot>
      <ChapterTag now={now} at={568.76} label="THE RECAP" color={GREEN} hold={2.4} />
    </Stage>
  );
};

// ---------- B: the four tricks, one panel each (2 x 2 board) ----------
const PANELS: readonly { readonly x: number; readonly y: number; readonly color: string }[] = [
  { x: 20, y: 20, color: "#ffe08a" },
  { x: 970, y: 20, color: "#ffc2d9" },
  { x: 20, y: 550, color: "#9cc6ff" },
  { x: 970, y: 550, color: "#b9f0a8" },
];
const PW = 930;
const PH = 510;
const PF = 470; // panel floor (local y)

const Panel: React.FC<{ readonly i: number; readonly now: number; readonly title: string; readonly titleAt: number; readonly done: number; readonly children: React.ReactNode }> = ({
  i,
  now,
  title,
  titleAt,
  done,
  children,
}) => {
  const p = PANELS[i];
  return (
    <g transform={`translate(${p.x} ${p.y})`}>
      <defs>
        <clipPath id={`tb6-panel${i}`}>
          <rect x={0} y={0} width={PW} height={PH} rx={26} />
        </clipPath>
      </defs>
      <rect x={0} y={0} width={PW} height={PH} rx={26} fill={p.color} strokeWidth={8} />
      <g clipPath={`url(#tb6-panel${i})`}>
        <rect x={0} y={PF} width={PW} height={PH - PF} fill={INK} opacity={0.12} stroke="none" />
        <path d={`M 0 ${PF} L ${PW} ${PF}`} strokeWidth={5} />
        {children}
      </g>
      <rect x={0} y={0} width={PW} height={PH} rx={26} strokeWidth={8} />
      <circle cx={60} cy={60} r={38} fill={WHITE} strokeWidth={6} />
      <text x={60} y={78} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={INK} stroke="none">
        {i + 1}
      </text>
      <Tag x={PW / 2} y={58} text={title} size={40} color={INK} bg={WHITE} scale={popAt(now, titleAt)} rotate={-1} />
      <Mark x={PW - 70} y={70} s={0.55 * done} kind="check" />
    </g>
  );
};

// B — "First, you'll shrink your tasks into absurdly small gateway habits with the Two-Minute Rule. Second, you'll bribe your
// brain by linking work with pleasure, using Temptation Bundling. Third, you'll become the architect of your focus, by
// engineering your environment to make productivity the lazy choice. And finally, you'll embrace Strategic Laziness,
// using rest as a weapon."
export const B_FourTricks: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const done = (k: number) => popAt(now, 603.35 + k * 0.12);
  // panel 1: the task shrinks
  const shrink = ease(ramp(now, 581.6, 582.4));
  // panel 2: bribe, then the pieces click
  const click = ease(ramp(now, 588.0, 588.41));
  const candyGiven = ease(ramp(now, 586.7, 587.2));
  // panel 3: the architect draws the floor plan
  const plan = ramp(now, 594.64, 595.8);
  // panel 4: pillow as a weapon
  const swing = now > 602.94;
  const swingA = swing ? ramp(now, 602.94, 603.3, 0, 1) : 0;
  const h3 = headOf(190, PF, 0.85);
  const pillowHand = handOf(320, PF, 0.85, 1, swing ? 170 - 40 * swingA : 120);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [580.06, 1, 960, 540],
          [580.45, 1, 960, 540],
          [581.2, 1.8, 485, 275],
          [585.6, 1.8, 485, 275],
          [586.4, 1.8, 1435, 275],
          [591.2, 1.8, 1435, 275],
          [592.0, 1.8, 485, 805],
          [598.9, 1.8, 485, 805],
          [599.7, 1.8, 1435, 805],
          [603.15, 1.8, 1435, 805],
          [604.0, 1, 960, 540],
        ]}
      >
        <Gradient id="tb6b-bg" top="#3b2a6e" bottom="#2b1f52" />
        {/* 1 — the Two-Minute Rule */}
        <Panel i={0} now={now} title="TWO-MINUTE RULE" titleAt={584.56} done={done(0)}>
          <Hero x={220} y={PF} scale={0.85} expression={now > 582.4 ? "grin" : now > 581.3 ? "worried" : "neutral"} rightArm={now > 582.6 ? 120 : 30} leftArm={30} />
          <TaskBox x={600 - 230 * shrink} y={PF - (now > 582.6 ? 250 * ease(ramp(now, 582.6, 583.0)) : 0)} s={1 - 0.82 * shrink} />
          <Tag x={600} y={190} text="absurdly small" size={36} color={RED} scale={popAt(now, 583.16)} rotate={-4} />
          <Stopwatch x={700} y={330} s={0.5 * popAt(now, 584.56)} t={(now - 584.56) * 0.25} label="2 MIN" />
        </Panel>
        {/* 2 — Temptation Bundling */}
        <Panel i={1} now={now} title="TEMPTATION BUNDLING" titleAt={589.72} done={done(1)}>
          <Brain x={220} y={PF} scale={0.7} mood={now > 586.9 ? "happy" : "neutral"} lookX={0.6} rightArm={now > 586.7 && now < 587.6 ? 90 : 35} leftArm={now > 588.41 ? 150 : 35} />
          <Hero x={720} y={PF} scale={0.85} facing={-1} expression="smug" leftArm={now > 586.5 && now < 587.6 ? 90 : 30} />
          {now > 586.5 && now < 587.7 && <Candy x={600 - 250 * candyGiven} y={PF - 165} i={2} r={22} />}
          <PuzzlePiece x={340 + 80 * click} y={230} s={0.6 * popAt(now, 587.7)} color="#4aa3ff" />
          <PuzzlePiece x={590 - 80 * click} y={230} s={0.6 * popAt(now, 588.0)} color="#ff6fa1" />
          <Tag x={340 + 50 * click} y={330} text="WORK" size={34} scale={popAt(now, 588.02)} />
          <Tag x={590 - 50 * click} y={330} text="FUN" size={34} scale={popAt(now, 588.68)} />
          {now > 588.41 && now < 589.6 && [0, 1, 2].map((k) => <Sparkle key={k} x={400 + k * 70} y={150 + (k % 2) * 40} size={22} now={now} phase={k} color={WHITE} />)}
        </Panel>
        {/* 3 — Engineer your environment */}
        <Panel i={2} now={now} title="ENGINEER YOUR ENVIRONMENT" titleAt={594.64} done={done(2)}>
          <g opacity={0.35}>
            {new Array(14).fill(true).map((_, k) => (
              <path key={k} d={`M ${k * 70} 0 L ${k * 70} ${PH}`} stroke={WHITE} strokeWidth={2} />
            ))}
            {new Array(8).fill(true).map((_, k) => (
              <path key={`h${k}`} d={`M 0 ${k * 70} L ${PW} ${k * 70}`} stroke={WHITE} strokeWidth={2} />
            ))}
          </g>
          <Hero x={190} y={PF} scale={0.85} expression={now > 597.4 ? "grin" : "smug"} rightArm={now > 592.5 ? 60 : 30} rightItem={now > 592.5 ? <BlueprintRoll /> : undefined} />
          <HardHat hx={h3.x} hy={h3.y} r={48 * 0.85} s={popAt(now, 593.2)} />
          {/* floor plan: desk room near, phone far away */}
          <g stroke={WHITE} strokeWidth={6} opacity={ramp(now, 594.64, 594.9)}>
            <path d="M 400 140 L 860 140 L 860 420 L 400 420 Z" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - plan} />
            <path d="M 640 140 L 640 330" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - plan} />
          </g>
          <g opacity={ramp(now, 595.6, 595.9)}>
            <rect x={440} y={300} width={140} height={60} rx={8} fill="#ffe08a" strokeWidth={4} />
            <HandText x={510} y={338} text="desk" size={30} />
            <rect x={790} y={180} width={34} height={56} rx={6} fill={INK} strokeWidth={3} />
            <HandText x={760} y={270} text="phone" size={30} color={WHITE} />
          </g>
          {now > 597.36 && <Arrow from={[300, 300]} to={[470, 330]} bend={-0.3} progress={ramp(now, 597.36, 597.8)} color={GREEN} width={9} />}
          <Tag x={540} y={455} text="the lazy choice" size={34} color={GREEN} scale={popAt(now, 597.36)} rotate={-3} />
        </Panel>
        {/* 4 — Strategic Laziness */}
        <Panel i={3} now={now} title="STRATEGIC LAZINESS" titleAt={600.82} done={done(3)}>
          <Brain x={720} y={PF} scale={0.6} mood="happy" leftArm={now > 603.0 ? 160 : 35} rightArm={now > 603.0 ? 160 : 35} />
          <Hero x={320} y={PF} scale={0.85} expression={swing ? "grin" : "blissful"} crossedArms={!swing && now < 602.9} rightArm={swing ? 170 - 40 * swingA : 120} leftArm={30} />
          {swing ? (
            <Pillow x={pillowHand.x + 30} y={pillowHand.y - 60} s={0.45} rotate={-60 + 70 * swingA} />
          ) : (
            <Pillow x={320} y={PF - 130} s={0.5 * popAt(now, 600.82)} />
          )}
          {now > 603.45 && <Sparkle x={pillowHand.x + 90} y={pillowHand.y - 110} size={40} now={now} color={WHITE} />}
          <Tag x={690} y={260} text="rest as a weapon" size={36} color={PURPLE} scale={popAt(now, 603.32)} rotate={3} />
        </Panel>
      </Shot>
    </Stage>
  );
};
