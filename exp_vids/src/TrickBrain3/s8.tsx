// S8 — Trick 4: Strategic laziness (472.200–575.667).
// Living room -> HEAD-DIVE HQ nap pod -> EYE-OUT -> office desk -> front door -> park.
// STARTS ON: HANDOFF.s7s8 (living room, sofa glowing, '?!' card floating, Hero at 5590)
// ENDS ON:   HANDOFF.s8s9 (park, Hero walking left towards 780 at 110 px/s, cam [1.45, 640, 640])
import React from "react";
import { ChapterTag, Stage } from "../ExtremeWealth/lib/draw";
import { Battery } from "../ExtremeWealth/lib/props2";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, GOLD, GREEN, INK, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { TinyTask } from "../TrickBrain/part2/props";
import {
  Bars,
  Contract,
  FeedScreen,
  Hatch,
  Laptop,
  Mark,
  Pillow,
  RecipeCard,
  SpreadsheetScreen,
  ThoughtPuff,
  Toolbox,
  WeekPlanner,
  Zzz,
} from "../TrickBrain/part5/props";
import { APT_W, Apartment, LIVING, OFFICE } from "./sets/Apartment";
import { HQ, HQ_EYES, HQ_W, TrickCard } from "./sets/HQ";
import { HANDOFF, SEQS } from "./seqs";
import { HeadDive, EyeOut } from "./transitions";
import { SafeShot, circleOnScreen, headOf } from "./view";
import { at } from "./words";
import { Billboard, Mortarboard, SStamp, STag, STitle, TaskMask } from "./props-c/kit";

const S = SEQS[7];
const H78 = HANDOFF.s7s8;

// ---------- beat times (always search from S.from) ----------
const tChap = S.from + 0.05; // 472.25
const tTrick4 = at("strategic laziness", S.from); // ~473.5
const tFlip = tTrick4 + 0.6; // ~474.1
const tGrind = at("productivity culture", S.from); // ~475.65
const tWeak = at("sign of weakness", S.from); // ~477.5
const tBurn = at("burning out", S.from); // ~480.5
const tConserve = at("conserve energy", S.from); // ~485.0
const tDisaster = at("recipe for disaster", S.from); // ~489.5
const tTool = at("strategic tool", S.from); // ~494.5
const tIntLazy = at("intentionally lazy", S.from); // ~498.0
const tCollapse = at("collapsing on the couch", S.from); // ~501.15
const tSchedRest = at("scheduling rest", S.from); // ~505.0

// HeadDive into HQ nap pod
const DIVE_T = 508.40;
const DIVE_D = 1.4;
const tPrefrontal = at("prefrontal cortex", S.from); // ~511.0
const tNap = at("excuse for a nap", S.from); // ~514.5

// EyeOut back to apartment
const EYE_T = 517.33;
const EYE_D = 1.2;
const tSchedule = at("schedule do nothing", S.from); // ~520.28
const tCalendar = at("put it in your calendar", S.from); // ~522.5
const tStare = at("stare at a wall", S.from); // ~527.0
const tDeal = at("ten minute deal", S.from); // ~532.0
const tTenMin = at("just ten minutes", S.from); // ~536.5
const tPerm = at("permission to stop", S.from); // ~540.0
const tKeepGoing = at("keep going", S.from); // ~544.0
const tSneak = at("sneaking back in", S.from); // ~547.0
const tHatch = at("escape hatch", S.from); // ~549.77
const tPrison = at("prison sentence", S.from); // ~553.0
const tRealBreak = at("take real breaks", S.from); // ~555.02
const tFeed = at("social media feed", S.from); // ~558.5
const tProcrast = at("procrastinating on your break", S.from); // ~560.63
const tGetUp = at("get up stretch", S.from); // ~563.07
const tOutside = at("walk outside", S.from); // ~565.5
const tSmart = at("youre being smart", S.from); // ~571.5

// ---------- Camera keyframes ----------
// KA: Living room (472.20 to DIVE_T + DIVE_D)
const KA: CamKey[] = [
  [S.from, 1.1, 6150, 540],
  [S.from + 0.4, 1.1, 6150, 540],
  [tGrind - 0.3, 1.18, 5980, 540],
  [tDisaster, 1.2, 5900, 530],
  [tTool, 1.2, 5820, 530],
  [tCollapse, 1.22, 5820, 540],
  [DIVE_T - 0.2, 1.35, 5650, 520],
  [DIVE_T + DIVE_D, 1.35, 5650, 520],
];

// KB: Inside HQ nap pod (DIVE_T to EYE_T + EYE_D)
const KB: CamKey[] = [
  [DIVE_T, 1.45, 450, 620],
  [DIVE_T + DIVE_D, 1.45, 450, 620],
  [tPrefrontal, 1.5, 420, 600],
  [tNap, 1.5, 420, 600],
  [EYE_T, 1.45, 1080, 240],
  [EYE_T + EYE_D, 1.45, 1080, 240],
];

// KC: Back to apartment office / desk / front door / park (EYE_T to S.to)
const KC: CamKey[] = [
  [EYE_T, 1.2, 5950, 540],
  [EYE_T + EYE_D, 1.2, 5950, 540],
  [tSchedule, 1.2, 5950, 540],
  [tDeal - 0.5, 1.35, 3380, 560],
  [tKeepGoing, 1.35, 3380, 560],
  [tHatch, 1.35, 3380, 560],
  [tRealBreak, 1.45, 3450, 540],
  [tGetUp, 1.35, 3300, 560],
  [tOutside, 1.3, 2020, 580],
  [tOutside + 2.5, 1.4, 1460, 600],
  [S.to - 1.0, 1.45, 640, 640],
  [S.to, 1.45, 640, 640],
];

// ---------- Scene A: Living Room (472.20 to DIVE_T) ----------
const sceneA = (now: number) => {
  const cardFlipped = now >= tFlip;
  const billboardBurn = ramp(now, tBurn, tBurn + 1.2);
  const billboardStrip = ramp(now, tWeak, tWeak + 0.4);
  const recipeBurn = ramp(now, tDisaster - 0.2, tDisaster + 1.5);
  const pillowIntoBox = ramp(now, tTool, tTool + 0.8);
  const boxX = 5820;

  // Hero pose
  let heroX = 5590;
  let heroSitting = false;
  let heroExp: "shock" | "worried" | "happy" | "neutral" | "sad" | "asleep" = "shock";
  const heroFacing: 1 | -1 = 1;

  if (now < tGrind) {
    heroX = 5590;
    heroExp = cardFlipped ? "neutral" : "shock";
  } else if (now < tTool) {
    heroX = 5590;
    heroExp = "worried";
  } else if (now < tCollapse) {
    heroX = 5650;
    heroExp = "happy";
  } else {
    // Collapsing on couch
    heroX = LIVING.sofaX - 160;
    heroSitting = true;
    heroExp = now < tSchedRest ? "asleep" : "happy";
  }

  return (
    <Apartment now={now} rearrange={1} sofaGlow={now < tGrind ? 1 : 0}>
      {/* "?!" Card or Pillow above sofa */}
      {now < tGrind && (
        <g>
          {!cardFlipped ? (
            <TrickCard x={H78.card.x} y={H78.card.y} i={3} s={H78.card.s} rot={H78.card.rot} faceUp={0} />
          ) : (
            <g transform={`translate(${H78.card.x} ${H78.card.y}) scale(${popAt(now, tFlip)})`}>
              <Pillow x={0} y={0} s={1.2} rotate={-6} />
            </g>
          )}
        </g>
      )}

      {/* Grind 24/7 Billboard in background */}
      {now >= tGrind - 0.4 && now < tTool - 0.2 && (
        <g>
          <Billboard x={5950} y={350} s={0.88 * popAt(now, tGrind - 0.2)} now={now} strip={billboardStrip} burn={billboardBurn} />
          {now >= tConserve && (
            <g transform="translate(6280 500)">
              <Battery x={0} y={0} level={Math.max(0.08, 0.9 - (now - tConserve) * 0.2)} s={1} />
            </g>
          )}
          {now >= tDisaster - 0.3 && (
            <RecipeCard x={6260} y={480} s={0.85 * popAt(now, tDisaster - 0.3)} burn={recipeBurn} now={now} />
          )}
        </g>
      )}

      {/* Strategic Tool: Pillow into Toolbox */}
      {now >= tTool - 0.4 && now < tCollapse && (
        <g>
          <Toolbox x={boxX} y={FLOOR_Y} s={1.1 * popAt(now, tTool - 0.4)}>
            {pillowIntoBox > 0.01 && (
              <g transform={`translate(0 ${-180 - (1 - pillowIntoBox) * 120}) scale(${0.8 + 0.2 * pillowIntoBox})`}>
                <Pillow x={0} y={0} s={0.9} rotate={-4} />
              </g>
            )}
          </Toolbox>
        </g>
      )}

      {/* Collapsing vs Scheduling */}
      {now >= tCollapse && (
        <g>
          {/* Left indicator: avoiding */}
          <g transform={`translate(${LIVING.sofaX - 320} 380) scale(${popAt(now, tCollapse)})`}>
            <Mark x={0} y={0} s={0.9} kind="cross" />
            <text x={0} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={RED} stroke={WHITE} strokeWidth={6} paintOrder="stroke">
              AVOIDING
            </text>
          </g>

          {/* Right indicator: scheduled rest */}
          {now >= tSchedRest && (
            <g transform={`translate(${LIVING.sofaX + 220} 380) scale(${popAt(now, tSchedRest)})`}>
              <Mark x={0} y={0} s={0.9} kind="check" />
              <rect x={-90} y={30} width={180} height={60} rx={12} fill={WHITE} strokeWidth={4} />
              <text x={0} y={72} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={GREEN} stroke="none">
                SCHEDULED
              </text>
            </g>
          )}
        </g>
      )}

      {/* Hero */}
      <Hero
        x={heroX}
        y={heroSitting ? LIVING.sofaSeatY + 170 : FLOOR_Y}
        scale={1.7}
        facing={heroFacing}
        sitting={heroSitting}
        expression={heroExp}
        rightArm={heroSitting ? 50 : 25}
        leftArm={heroSitting ? 50 : 25}
      />
    </Apartment>
  );
};

// ---------- Scene B: HQ Nap Pod (DIVE_T to EYE_T) ----------
const sceneB = (now: number) => {
  const rechargeLevel = ramp(now, tPrefrontal, tPrefrontal + 3.0);
  const brainX = 380;
  return (
    <HQ now={now} recharge={rechargeLevel} board={false}>
      {/* Prefrontal Cortex Recharge Panel in Nap Pod */}
      <g transform="translate(420 380)">
        <rect x={-180} y={-70} width={360} height={140} rx={20} fill="#182348" strokeWidth={6} />
        <text x={0} y={-20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#70c4ff" stroke="none">
          PREFRONTAL CORTEX
        </text>
        {/* Battery / Charge meter */}
        <rect x={-140} y={0} width={280} height={40} rx={10} fill="#0d142b" strokeWidth={3} />
        <rect x={-136} y={4} width={272 * Math.max(0.12, rechargeLevel)} height={32} rx={8} fill={GREEN} stroke="none" />
        <text x={0} y={26} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={22} fill={WHITE} stroke="none">
          {Math.round(Math.max(12, rechargeLevel * 100))}%
        </text>
      </g>

      {/* Brain resting comfortably in Nap Pod with Mortarboard */}
      <g transform="translate(0 30)">
        <Pillow x={brainX - 40} y={FLOOR_Y - 40} s={0.8} rotate={-10} />
        <Brain x={brainX} y={FLOOR_Y} scale={1.15} mood="happy" lookX={1} rightArm={30} leftArm={30} />
        <Mortarboard bx={brainX} by={FLOOR_Y} bs={1.15} s={1} />
        <Zzz x={brainX + 80} y={FLOOR_Y - 260} now={now} s={1.1} color="#a5d8ff" />
      </g>
    </HQ>
  );
};

// ---------- Scene C: Apartment Part 2 (EYE_T to S.to) ----------
const sceneC = (now: number) => {
  // Calendar: WeekPlanner pinning
  const plannerPinned = ramp(now, tCalendar + 0.6, tCalendar + 1.2);
  const plannerBlock = ramp(now, tCalendar, tCalendar + 0.6);

  // Contract: 10-Minute Deal
  const contractUnroll = ramp(now, tDeal, tDeal + 0.6);
  const contractSign = ramp(now, tTenMin, tTenMin + 0.8);
  const contractHl = ramp(now, tPerm, tPerm + 0.4);

  // Masked TinyTask sneaking
  const tinySneak = ramp(now, tSneak, tSneak + 0.8);

  // Escape hatch & bars
  const hatchOpen = ramp(now, tHatch, tHatch + 0.6);
  const barsLift = ramp(now, tPrison, tPrison + 0.8);

  // Screen: Spreadsheet -> Feed
  const isFeed = now >= tFeed;
  const feedScroll = (now - tFeed) * 1.5;

  // Hero walk tracking
  // From desk (3200) to door (1460) to park (780 at 575.667)
  let heroX = 3200;
  let heroSitting = false;
  let heroFacing: 1 | -1 = 1;
  let heroExp: "happy" | "neutral" | "grin" | "tired" = "happy";
  let walkPhase: number | undefined;

  if (now < tDeal - 0.4) {
    // Relaxed on sofa in living room
    heroX = LIVING.sofaX - 160;
    heroSitting = true;
    heroExp = "happy";
  } else if (now < tGetUp) {
    // Sitting at desk working
    heroX = OFFICE.heroX; // 3200
    heroSitting = true;
    heroExp = now >= tKeepGoing ? "grin" : "neutral";
  } else if (now < tOutside) {
    // Standing up at desk, stretching
    heroX = OFFICE.heroX;
    heroSitting = false;
    heroFacing = -1;
    heroExp = "happy";
  } else if (now < tOutside + 2.5) {
    // Walking down hallway towards front door
    const w = (now - tOutside) / 2.5;
    heroX = 3200 + (1460 - 3200) * w;
    heroFacing = -1;
    walkPhase = now * 9;
    heroExp = "happy";
  } else if (now < 571.5) {
    // Stepping through front door into park
    const w = (now - (tOutside + 2.5)) / (571.5 - (tOutside + 2.5));
    heroX = 1460 + (1238 - 1460) * w;
    heroFacing = -1;
    walkPhase = now * 9;
    heroExp = "happy";
  } else {
    // In park, continuing smoothly to exactly matches HANDOFF.s8s9:
    // H89: heroX(t) = 780 - 110 * (t - S.to)
    heroX = 780 - 110 * (now - S.to);
    heroFacing = -1;
    walkPhase = now * 9;
    heroExp = "happy";
  }

  // Front door open state: opens when Hero reaches door (around tOutside + 2.0 to + 3.5)
  const doorOpen = ramp(now, tOutside + 1.8, tOutside + 2.4) * (1 - ramp(now, tOutside + 3.8, tOutside + 4.5));

  return (
    <Apartment now={now} clock={2.5} frontDoor={doorOpen} rearrange={1}>
      {/* 1. WeekPlanner on wall above sofa (5650..6590) */}
      {now < tDeal - 0.3 && (
        <g transform="translate(4900 -50) scale(0.92)">
          <WeekPlanner block={plannerBlock} pinned={plannerPinned} />
          {now >= tStare && (
            <g>
              <ThoughtPuff x={1040} y={420} s={popAt(now, tStare)} kind={0} />
              <ThoughtPuff x={1120} y={350} s={popAt(now, tStare + 0.4)} kind={1} />
              <ThoughtPuff x={1220} y={380} s={popAt(now, tStare + 0.8)} kind={2} />
            </g>
          )}
        </g>
      )}

      {/* Laptop on office desk */}
      {now >= tDeal - 0.3 && now < tGetUp && (
        <Laptop x={OFFICE.deskX - 30} y={OFFICE.deskTop} s={0.85} />
      )}

      {/* 2. Contract: 10-Minute Deal on office desk */}
      {now >= tDeal - 0.3 && now < tKeepGoing && (
        <g>
          <Contract
            x={OFFICE.deskX - 140}
            y={OFFICE.deskTop}
            s={0.9}
            unroll={contractUnroll}
            highlight={contractHl}
            sign={contractSign}
          />
        </g>
      )}

      {/* 3. TinyTask with Burglar Mask sneaks in */}
      {now >= tSneak - 0.3 && now < tRealBreak && (
        <g transform={`translate(${OFFICE.deskX + 160} ${OFFICE.deskTop - 60})`}>
          <TinyTask x={0} y={0} s={0.8 * tinySneak} />
          <TaskMask x={0} y={0} s={0.8 * tinySneak} />
        </g>
      )}

      {/* 4. Escape Hatch / Prison Bars */}
      {now >= tHatch - 0.3 && now < tRealBreak && (
        <g>
          <Hatch x={2750} s={0.9} open={hatchOpen} />
          <Bars lift={barsLift} />
        </g>
      )}

      {/* 5. Office Monitor: Spreadsheet vs Feed */}
      {now >= tRealBreak && now < tGetUp + 1.0 && (
        <g transform={`translate(${OFFICE.monitor.x} ${OFFICE.monitor.y}) scale(${OFFICE.monitor.s})`}>
          {!isFeed ? <SpreadsheetScreen /> : <FeedScreen scroll={feedScroll} />}
        </g>
      )}

      {/* Brain relaxing in park for seamless handoff to S9 */}
      {now >= tOutside && (
        <Brain
          x={460}
          y={FLOOR_Y}
          scale={1.05}
          mood="happy"
          lookX={1}
          rightArm={30}
          leftArm={30}
        />
      )}

      {/* Hero */}
      <Hero
        x={heroX}
        y={heroSitting ? (now < tDeal - 0.4 ? LIVING.sofaSeatY + 170 : FLOOR_Y) : FLOOR_Y}
        scale={1.7}
        facing={heroFacing}
        sitting={heroSitting}
        expression={heroExp}
        walkPhase={walkPhase}
        rightArm={now >= tGetUp && now < tOutside ? 140 : 25}
        leftArm={now >= tGetUp && now < tOutside ? 140 : 25}
      />
    </Apartment>
  );
};

// Cameras wrapped with SafeShot
const shotA = (now: number) => (
  <SafeShot now={now} keys={KA} worldW={APT_W}>
    {sceneA(now)}
  </SafeShot>
);

const shotB = (now: number) => (
  <SafeShot now={now} keys={KB} worldW={HQ_W}>
    {sceneB(now)}
  </SafeShot>
);

const shotC = (now: number) => (
  <SafeShot now={now} keys={KC} worldW={APT_W}>
    {sceneC(now)}
  </SafeShot>
);

export const S8: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);

  if (now < DIVE_T) {
    return (
      <Stage>
        {shotA(now)}
        <ChapterTag now={now} at={tChap} label="TRICK #4: STRATEGIC LAZINESS" color={RED} hold={3.5} />
        {now >= tFlip && now < tGrind && (
          <STag x={960} y={230} text="REST?!" s={popAt(now, tFlip)} size={60} color={RED} />
        )}
        {now >= tDisaster && now < tTool - 0.3 && (
          <SStamp now={now} at={tDisaster} until={tTool - 0.3} x={960} y={480} text={"RECIPE FOR\nDISASTER!"} color={RED} size={70} />
        )}
        {now >= tTool && now < tCollapse && (
          <>
            <STag x={960} y={230} text="STRATEGIC TOOL ✓" s={popAt(now, tTool)} size={56} color={GREEN} />
            {now >= tIntLazy && (
              <STag x={960} y={320} text="INTENTIONALLY LAZY" s={popAt(now, tIntLazy)} size={50} color={GOLD} bg={INK} />
            )}
          </>
        )}
        {now >= tSchedRest && (
          <STag x={960} y={210} text="COLLAPSE ✗  vs  SCHEDULED REST ✓" s={popAt(now, tSchedRest)} size={50} color={INK} />
        )}
      </Stage>
    );
  }
  if (now < DIVE_T + DIVE_D) {
    const head = circleOnScreen(KA, now, headOf({ x: 5650, y: FLOOR_Y, scale: 1.7 }), APT_W);
    return (
      <Stage>
        <HeadDive now={now} start={DIVE_T} dur={DIVE_D} head={head} outside={shotA(now)} inside={shotB(now)} />
      </Stage>
    );
  }
  if (now < EYE_T) {
    return (
      <Stage>
        {shotB(now)}
        {now >= tNap && (
          <STitle x={960} y={200} text="INTELLECTUAL EXCUSE FOR A NAP" s={popAt(now, tNap) * (now < EYE_T - 0.2 ? 1 : 0)} size={64} color={GOLD} />
        )}
      </Stage>
    );
  }
  if (now < EYE_T + EYE_D) {
    const eye = circleOnScreen(KB, now, HQ_EYES.left, HQ_W);
    return (
      <Stage>
        <EyeOut now={now} start={EYE_T} dur={EYE_D} eye={eye} inside={shotB(now)} outside={shotC(now)} />
      </Stage>
    );
  }
  return (
    <Stage>
      {shotC(now)}
      {now >= tSchedule && now < tDeal - 0.3 && (
        <STag x={960} y={210} text="DO-NOTHING TIME" s={popAt(now, tSchedule)} size={56} color={GREEN} />
      )}
      {now >= tDeal && now < tSneak - 0.2 && (
        <>
          <STag x={960} y={210} text="THE 10-MINUTE DEAL" s={popAt(now, tDeal)} size={56} color={GOLD} bg={INK} />
          {now >= tPerm && (
            <STag x={960} y={300} text="FULL PERMISSION TO STOP" s={popAt(now, tPerm)} size={48} color={WHITE} bg={RED} />
          )}
        </>
      )}
      {now >= tSneak && now < tRealBreak && (
        <>
          <STag x={960} y={210} text="TRICK #1 SNEAKS BACK!" s={popAt(now, tSneak)} size={52} color={GREEN} />
          {now >= tHatch && (
            <STag x={960} y={300} text="ESCAPE HATCH OPEN ✓" s={popAt(now, tHatch)} size={52} color={GREEN} />
          )}
        </>
      )}
      {now >= tProcrast && now < tGetUp && (
        <SStamp now={now} at={tProcrast} until={tGetUp} x={1260} y={420} text={"FAKE BREAK! ✗\n(procrastinating)"} color={RED} size={64} />
      )}
      {now >= tSmart && (
        <STag x={960} y={210} text="BEING SMART ✓" s={popAt(now, tSmart)} size={60} color={GREEN} />
      )}
    </Stage>
  );
};

// ---------- SFX cues (~1 per 2–2.5 s) ----------
export const S8_SFX: SfxCue[] = [
  { at: tChap, name: "pop" },
  { at: tFlip, name: "whoosh-soft" },
  { at: tGrind, name: "slam" },
  { at: tWeak, name: "pop" },
  { at: tBurn, name: "fire-synth" },
  { at: tConserve, name: "bonk" },
  { at: tDisaster, name: "glass-shatter" },
  { at: tTool, name: "whoosh-soft" },
  { at: tTool + 0.6, name: "clank" },
  { at: tIntLazy, name: "pop" },
  { at: tCollapse, name: "thud-synth" },
  { at: tCollapse + 0.8, name: "buzzer-wrong" },
  { at: tSchedRest, name: "ding" },
  { at: DIVE_T, name: "whoosh" },
  { at: DIVE_T + 0.5, name: "neuron-zap" },
  { at: tPrefrontal, name: "aura-hum", len: 3 },
  { at: tNap, name: "sparkle-synth" },
  { at: EYE_T, name: "whoosh-soft" },
  { at: tSchedule, name: "pop" },
  { at: tCalendar, name: "click" },
  { at: tStare, name: "pop-small" },
  { at: tDeal, name: "whoosh" },
  { at: tTenMin, name: "marker" },
  { at: tPerm, name: "ding" },
  { at: tKeepGoing, name: "typing", len: 2 },
  { at: tSneak, name: "boing" },
  { at: tHatch, name: "creak" },
  { at: tPrison, name: "whoosh-soft" },
  { at: tRealBreak, name: "swipe" },
  { at: tFeed, name: "swipe" },
  { at: tProcrast, name: "slam" },
  { at: tGetUp, name: "whoosh-soft" },
  { at: tOutside, name: "footsteps", len: 2 },
  { at: tOutside + 2.0, name: "door-light" },
  { at: tSmart, name: "ding" },
  { at: S.to - 2.5, name: "footsteps", len: 2.5 },
];
