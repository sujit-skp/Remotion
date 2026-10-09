// S9 — Recap + Close (575.667–640.900).
// Park (white flag, war over) -> HEAD-DIVE HQ planning board (4 cards recap, screen FORCING vs SYSTEM,
// WORK SMARTER neon, Brain winks with coin jar) -> EYE-OUT to office desk (comment box call-to-action).
// STARTS ON: HANDOFF.s8s9 (park, Hero walking left, cam [1.45, 640, 640])
// ENDS ON:   Film end (640.900, steady hold on office desk)
import React from "react";
import { Stage } from "../ExtremeWealth/lib/draw";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, GOLD, GREEN, H, INK, PURPLE, RED, SceneProps, TITLE_FONT, W, WHITE, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { Laptop } from "../TrickBrain/part5/props";
import { CommentBox, WhiteFlag } from "../TrickBrain/part6/props";
import { APT_W, Apartment, OFFICE } from "./sets/Apartment";
import { CoinJar, HQ, HQ_EYES, HQ_W } from "./sets/HQ";
import { HANDOFF, SEQS } from "./seqs";
import { HeadDive, EyeOut } from "./transitions";
import { SafeShot, circleOnScreen, headOf } from "./view";
import { at } from "./words";
import { BrainWink, Coin, SStamp, STag, STitle } from "./props-c/kit";

const S = SEQS[8];
const H89 = HANDOFF.s8s9;

// ---------- beat times (always search from S.from) ----------
const tRecap = at("recap the mission", S.from); // ~576.2
const tWarOver = at("lazy brain is over", S.from); // ~578.5
const tStopFight = at("stop fighting", S.from); // ~581.3
const DIVE_T = 581.30;
const DIVE_D = 1.4;

// 4 cards recap on planning board
const tShrink = at("shrink your tasks", S.from); // ~586.71
const tBribe = at("bribe your brain", S.from); // ~592.76
const tArchitect = at("architect of your focus", S.from); // ~598.20
const tWeapon = at("using rest as a weapon", S.from); // ~605.81

// Big screen & Neon
const tProductivity = at("productivity isnt about forcing", S.from); // ~611.38
const tWiring = at("wiring", S.from); // ~617.18
const tHarder = 623.2; // "It's not about working harder"
const tSmarter = 625.2; // "it's about working smarter"
const tBribery = 627.20; // "And by smarter, I mean with more high-level bribery and deception"

// EyeOut to desk & Comments
const EYE_T = 631.93;
const EYE_D = 1.2;
const tComments = at("go to the comments", S.from); // ~633.0

// ---------- Camera keyframes ----------
// KA: Park (575.667 to DIVE_T + DIVE_D)
const KA: CamKey[] = [
  [S.from, 1.45, 640, 640],
  [S.from + 0.6, 1.45, 640, 640],
  [tWarOver, 1.45, 620, 630],
  [DIVE_T, 1.5, 600, 620],
  [DIVE_T + DIVE_D, 1.5, 600, 620],
];

// KB: Inside HQ (DIVE_T to EYE_T + EYE_D)
const KB: CamKey[] = [
  [DIVE_T, 1.3, 760, 470],
  [DIVE_T + DIVE_D, 1.3, 760, 470],
  [tShrink, 1.3, 760, 470],
  [tWeapon, 1.25, 760, 470],
  [610.8, 1.12, 1000, 480],
  [621.5, 1.12, 1000, 480],
  [tHarder, 1.25, 660, 320],
  [tSmarter, 1.25, 660, 320],
  [tBribery, 1.3, 2180, 580],
  [630.8, 1.3, 2180, 580],
  [EYE_T, 1.45, 1520, 240],
  [EYE_T + EYE_D, 1.45, 1520, 240],
];

// KC: Office desk with CommentBox (EYE_T to film end 640.900)
const KC: CamKey[] = [
  [EYE_T, 1.25, 3420, 560],
  [EYE_T + EYE_D, 1.25, 3420, 560],
  [S.to, 1.25, 3420, 560],
];

// ---------- Scene A: Park (575.667 to DIVE_T) ----------
const sceneA = (now: number) => {
  // Hero eases to a stop after S8 handoff walk
  const stopT = S.from + 0.8;
  const heroX = now < stopT ? H89.heroX(now) : H89.heroX(stopT);
  const walkPhase = now < stopT ? now * 9 : undefined;
  const brainX = 460;
  const flagWave = now >= tWarOver && now < DIVE_T;

  return (
    <Apartment now={now} frontDoor={0}>
      {/* Brain mascot on grass waving back */}
      <Brain
        x={brainX}
        y={FLOOR_Y}
        scale={1.05}
        mood="happy"
        lookX={1}
        rightArm={flagWave ? 120 : 30}
        leftArm={30}
      />

      {/* Hero waving white flag at Brain */}
      <Hero
        x={heroX}
        y={FLOOR_Y}
        scale={1.7}
        facing={-1}
        expression="happy"
        walkPhase={walkPhase}
        rightArm={flagWave ? 110 : 25}
        leftArm={25}
        rightItem={flagWave ? <WhiteFlag now={now} s={0.85} /> : undefined}
      />
    </Apartment>
  );
};

// Big Screen content: FORCING vs SYSTEM
const ScreenRecap: React.FC<{ readonly now: number }> = ({ now }) => {
  if (now < tProductivity) {
    if (now >= tWeapon) {
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#301518" stroke="none" />
          <text x={960} y={240} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill="#ff8787" stroke="none">
            TRICK #4
          </text>
          <g transform="translate(960 520) scale(1.05)">
            <rect x={-540} y={-100} width={1080} height={200} rx={30} fill={RED} strokeWidth={8} />
            <text x={0} y={28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={96} fill={WHITE} stroke="none">
              REST AS A WEAPON ✓
            </text>
          </g>
          <text x={960} y={880} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={54} fill="#ffc9c9" stroke="none">
            Schedule Strategic Downtime
          </text>
        </g>
      );
    }
    if (now >= tArchitect) {
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#122438" stroke="none" />
          <text x={960} y={240} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill="#74c0fc" stroke="none">
            TRICK #3
          </text>
          <g transform="translate(960 520) scale(1.05)">
            <rect x={-520} y={-100} width={1040} height={200} rx={30} fill="#1f63c6" strokeWidth={8} />
            <text x={0} y={28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={96} fill={WHITE} stroke="none">
              RIG THE ROOM ✓
            </text>
          </g>
          <text x={960} y={880} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={54} fill="#d0ebff" stroke="none">
            Optimize Your Environment
          </text>
        </g>
      );
    }
    if (now >= tBribe) {
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#271533" stroke="none" />
          <text x={960} y={240} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill={GOLD} stroke="none">
            TRICK #2
          </text>
          <g transform="translate(960 520) scale(1.05)">
            <rect x={-480} y={-100} width={960} height={200} rx={30} fill={PURPLE} strokeWidth={8} />
            <text x={0} y={28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={96} fill={WHITE} stroke="none">
              BRIBE IT ✓
            </text>
          </g>
          <text x={960} y={880} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={54} fill="#ffd8a8" stroke="none">
            Temptation Bundling
          </text>
        </g>
      );
    }
    if (now >= tShrink) {
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#142918" stroke="none" />
          <text x={960} y={240} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill={GREEN} stroke="none">
            TRICK #1
          </text>
          <g transform="translate(960 520) scale(1.05)">
            <rect x={-480} y={-100} width={960} height={200} rx={30} fill={GREEN} strokeWidth={8} />
            <text x={0} y={28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={96} fill={WHITE} stroke="none">
              SHRINK IT ✓
            </text>
          </g>
          <text x={960} y={880} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={54} fill="#a8f0d8" stroke="none">
            The 2-Minute Rule
          </text>
        </g>
      );
    }
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#141a29" stroke="none" />
        <text x={960} y={320} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={88} fill={GOLD} stroke="none">
          BRAIN HQ // RECAP
        </text>
        <text x={960} y={540} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={62} fill={WHITE} stroke="none">
          4-PART OPERATING SYSTEM
        </text>
        <rect x={560} y={640} width={800} height={18} rx={9} fill="#20c997" stroke="none" />
        <text x={960} y={760} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill="#a8f0d8" stroke="none">
          ACTIVE & REWIRED
        </text>
      </g>
    );
  }

  const isSystem = now >= tWiring;
  if (!isSystem) {
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#2d1527" stroke="none" />
        <text x={960} y={240} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill={WHITE} stroke="none">
          PRODUCTIVITY IS NOT
        </text>
        <g transform="translate(960 540) scale(1.1)">
          <rect x={-400} y={-100} width={800} height={200} rx={30} fill={RED} strokeWidth={8} />
          <text x={0} y={28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill={WHITE} stroke="none">
            FORCING ✗
          </text>
        </g>
        <text x={960} y={880} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={54} fill="#ff9eb5" stroke="none">
          Fighting your own wiring = burnout
        </text>
      </g>
    );
  }

  // System & Wiring
  const gearSpin = (now * 90) % 360;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#122933" stroke="none" />
      <text x={960} y={220} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill={GOLD} stroke="none">
        IT'S ABOUT YOUR SYSTEM
      </text>
      <g transform="translate(960 520) scale(1.05)">
        <rect x={-520} y={-100} width={1040} height={200} rx={30} fill={GREEN} strokeWidth={8} />
        <text x={0} y={28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={100} fill={WHITE} stroke="none">
          WIRING + SYSTEM ✓
        </text>
      </g>
      {/* Decorative gears */}
      <g transform={`translate(280 520) rotate(${gearSpin})`}>
        <circle r={90} fill="none" stroke="#20c997" strokeWidth={24} strokeDasharray="36 20" />
      </g>
      <g transform={`translate(1640 520) rotate(${-gearSpin})`}>
        <circle r={90} fill="none" stroke="#20c997" strokeWidth={24} strokeDasharray="36 20" />
      </g>
      <text x={960} y={880} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={54} fill="#a8f0d8" stroke="none">
        Make the right thing the easiest thing
      </text>
    </g>
  );
};

// ---------- Scene B: HQ Planning Board, Screen & Neon (DIVE_T to EYE_T) ----------
const sceneB = (now: number) => {
  // 4 cards state: all solved, each highlighted during spoken recap
  const cardsState = [
    { shown: 1, faceUp: 1, solved: 1, highlight: popAt(now, tShrink, 14, 260) * (now < tProductivity ? 1 : 0) },
    { shown: 1, faceUp: 1, solved: 1, highlight: popAt(now, tBribe, 14, 260) * (now < tProductivity ? 1 : 0) },
    { shown: 1, faceUp: 1, solved: 1, highlight: popAt(now, tArchitect, 14, 260) * (now < tProductivity ? 1 : 0) },
    { shown: 1, faceUp: 1, solved: 1, highlight: popAt(now, tWeapon, 14, 260) * (now < tProductivity ? 1 : 0) },
  ];

  // Neon flips to WORK HARDER? at tHarder and WORK SMARTER at tSmarter
  const neonText = now >= tHarder ? (now >= tSmarter ? "WORK SMARTER" : "WORK HARDER?") : "HOW TO TRICK\nYOUR BRAIN";

  // Brain near coin jar at x=2140
  const isBribery = now >= tBribery;

  return (
    <HQ
      now={now}
      neon={neonText}
      neonOn={1}
      cards={cardsState}
      screen={<ScreenRecap now={now} />}
      coinJar={!isBribery}
    >
      {/* Brain winking with coin jar */}
      {isBribery && (
        <g>
          <CoinJar x={2380} y={FLOOR_Y} s={1.1} coins={0.9} />
          <Brain
            x={2140}
            y={FLOOR_Y}
            scale={1.15}
            mood="grin"
            lookX={1}
            rightArm={80}
            leftArm={120}
          />
          <BrainWink bx={2140} by={FLOOR_Y} bs={1.15} k={ramp(now, tBribery + 0.4, tBribery + 0.8)} />
          <g transform={`translate(2040 ${FLOOR_Y - 200}) scale(${popAt(now, tBribery + 0.5)})`}>
            <Coin x={0} y={0} s={1.3} />
          </g>
        </g>
      )}
    </HQ>
  );
};

// ---------- Scene C: Office Desk & Comments Call-to-Action (EYE_T to 640.900) ----------
const sceneC = (now: number) => {
  return (
    <Apartment now={now} clock={12.0} frontDoor={0}>
      {/* Laptop open on desk */}
      <Laptop x={OFFICE.deskX - 30} y={OFFICE.deskTop} s={0.9} glow={1} />

      {/* Hero sitting at desk with a happy smile */}
      <Hero
        x={OFFICE.heroX}
        y={FLOOR_Y}
        scale={1.7}
        facing={1}
        sitting
        expression="grin"
        rightArm={60}
        leftArm={40}
      />
    </Apartment>
  );
};

// Cameras wrapped with SafeShot and screen-space overlay elements
const shotA = (now: number) => (
  <>
    <SafeShot now={now} keys={KA} worldW={APT_W}>
      {sceneA(now)}
    </SafeShot>
    <STag x={960} y={160} text="WAR OVER! ✓" s={popAt(now, tWarOver)} size={60} color={GREEN} />
    <STag x={960} y={250} text="PSYCHOLOGICAL MANIPULATION" s={popAt(now, tStopFight)} size={48} color={GOLD} bg={INK} />
  </>
);

const shotB = (now: number) => (
  <>
    <SafeShot now={now} keys={KB} worldW={HQ_W}>
      {sceneB(now)}
    </SafeShot>
    {now >= tBribery && now < EYE_T && (
      <STitle x={960} y={160} text="BRIBERY & DECEPTION" s={popAt(now, tBribery)} size={64} color={GOLD} />
    )}
  </>
);

const shotC = (now: number) => {
  const commentTyped = ramp(now, tComments, tComments + 2.5);
  const fadeStart = 637.8;
  const fadeEnd = 640.5;
  const fadeOpacity = ramp(now, fadeStart, fadeEnd);
  return (
    <>
      <SafeShot now={now} keys={KC} worldW={APT_W}>
        {sceneC(now)}
      </SafeShot>
      {/* Screen-space Comment Box */}
      {now >= tComments - 0.2 && (
        <CommentBox x={1380} y={260} s={0.82 * popAt(now, tComments - 0.2)} typed={commentTyped} />
      )}
      {/* Pop Stamp: Your First 2-Min Task */}
      <SStamp now={now} at={EYE_T + 0.3} until={S.to} x={480} y={240} text={"YOUR FIRST\n2-MINUTE TASK:"} color={GREEN} size={52} />
      {/* Fade out to solid black at the end */}
      {now >= fadeStart && (
        <rect x={0} y={0} width={W} height={H} fill="#000000" opacity={fadeOpacity} stroke="none" />
      )}
    </>
  );
};

export const S9: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);

  if (now < DIVE_T) {
    return <Stage>{shotA(now)}</Stage>;
  }
  if (now < DIVE_T + DIVE_D) {
    const head = circleOnScreen(KA, now, headOf({ x: 690, y: FLOOR_Y, scale: 1.7 }), APT_W);
    return (
      <Stage>
        <HeadDive now={now} start={DIVE_T} dur={DIVE_D} head={head} outside={shotA(now)} inside={shotB(now)} />
      </Stage>
    );
  }
  if (now < EYE_T) {
    return <Stage>{shotB(now)}</Stage>;
  }
  if (now < EYE_T + EYE_D) {
    const eye = circleOnScreen(KB, now, HQ_EYES.right, HQ_W);
    return (
      <Stage>
        <EyeOut now={now} start={EYE_T} dur={EYE_D} eye={eye} inside={shotB(now)} outside={shotC(now)} />
      </Stage>
    );
  }
  return <Stage>{shotC(now)}</Stage>;
};

// ---------- SFX cues (~1 per 2 s) ----------
export const S9_SFX: SfxCue[] = [
  { at: tRecap, name: "pop" },
  { at: tWarOver, name: "ding" },
  { at: tStopFight, name: "pop-small" },
  { at: DIVE_T, name: "whoosh" },
  { at: DIVE_T + 0.5, name: "neuron-zap" },
  { at: tShrink, name: "ding" },
  { at: tBribe, name: "ding" },
  { at: tArchitect, name: "ding" },
  { at: tWeapon, name: "ding" },
  { at: tProductivity, name: "buzzer-wrong" },
  { at: tWiring, name: "ding" },
  { at: tSmarter, name: "sparkle-synth" },
  { at: tBribery, name: "coins" },
  { at: tBribery + 0.8, name: "click" },
  { at: EYE_T, name: "whoosh-soft" },
  { at: tComments, name: "pop" },
  { at: tComments + 1.2, name: "typing", len: 2.2 },
  { at: tComments + 3.5, name: "ding" },
];
