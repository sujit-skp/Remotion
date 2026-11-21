// S3 · 68.367 – 116.600 · Your brain is cheap  (HQ → SCREEN-THROUGH → savanna → GLIDE → living room → pull back out to HQ)
//  68.4  the neon sign flickers to the chapter title "WHY YOUR BRAIN STALLS"; "YOU ARE NOT LAZY"; confetti on "Congratulations"
//  73.2  "your brain, however, is cheap": the Brain scurries to the coin jar and clutches it; the energy needle drops to SAVE
//        ("CHEAP!", "SAVE MODE")
//  79.3  the Brain puts the jar back; the big screen shows the savanna; SCREEN-THROUGH (81.95) into it
//  83.2  the caveman saves a calorie ("1 CALORIE", "ALIVE!"); "ANCIENT WIRING" hums in his head
//  89.3  a saber-toothed tiger: the chase GLIDES right through the doorway into the living room, where caveman → Hero and
//        tiger → TAX RETURN monster (poof); 94.1 the tax form roars ("JUST AS SCARY")
//  97.3  the camera pulls back OUT of the HQ big screen (ScreenThrough reverse)
// 100.5  the negotiation table rises: INSTANT GRATIFICATION — cake / IMPORTANT TASK — soggy broccoli ✓ long run;
//        "RIGHT HERE, RIGHT NOW": the cake grows and glows
// 116.6  ends on HANDOFF.s3s4 (camera [1.3, 1300, 600], table at 1300 top 760 w 520, cake plate left / broccoli right,
//        Brain 1560 scale 0.9 worried, HQ_PLAN)
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Stage, Title } from "../ExtremeWealth/lib/draw";
import { Confetti } from "../ExtremeWealth/lib/props2";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, GOLD, GREEN, RED, SceneProps, TITLE_FONT, popAt, ramp, shakeAt, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey, ease } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { Berry, CakeSlice, Check, Club, HeroAs, MenuBoard, Plate, Poof, SaberTiger, SoggyBroccoli, TaxMonster } from "../TrickBrain/part1/props";
import { Hum, NegTable, SafeHQLabel, SafeTag, ScreenGlitch, SoftStamp, WireBrain, popWin } from "./props-a/common";
import { SavannaOverlay } from "./props-a/savanna";
import { MENU } from "./s2";
import { HANDOFF, SEQS } from "./seqs";
import { APT_W, Apartment } from "./sets/Apartment";
import { CoinJar, HQ, HQ_SCREEN, HQ_W, HQ_X } from "./sets/HQ";
import { ScreenThrough } from "./transitions";
import { SafeShot, rectOnScreen, walk } from "./view";
import { at as atW } from "./words";

// word lookups never search before this sequence starts (a phrase said twice can't land on an earlier occurrence)
const SEQ_FROM = SEQS[2].from;
const at = (p: string, after = 0) => atW(p, Math.max(after, SEQ_FROM));


const H2 = HANDOFF.s2s3;
// S4's idle big-screen (copied so the S3 -> S4 join is pixel-identical)
const OsScreen: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Brain x={960} y={720} scale={1.1} mood="happy" />
    <text x={960} y={900} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#7ff5e6" stroke="none" opacity={0.9 + 0.1 * Math.sin(now * 3)}>
      BRAIN OS
    </text>
  </g>
);
const H3 = HANDOFF.s3s4;
const T = {
  notLazy: at("not a lazy person"),
  congrats: at("congratulations"),
  however: at("your brain however"),
  cheap: at("cheap", 74),
  bias: at("strong bias"),
  conserving: at("conserving energy"),
  lovely: at("this lovely feature"),
  past: at("evolutionary past"),
  saving: at("saving a calorie"),
  calorie: at("calorie", 83),
  didnt: at("didnt die"),
  wiring: at("ancient wiring"),
  humming: at("humming"),
  helping: at("helping you avoid saber"),
  saber: at("saber toothed"),
  tax: at("tax return"),
  which: at("which to be fair"),
  threatening: at("threatening"),
  think: at("think of it this way"),
  negotiation: at("negotiation"),
  instant: at("instant gratification"),
  cake: at("slice of cake"),
  important: at("important task", 106),
  broccoli: at("soggy broccoli"),
  good: at("good for us"),
  rightHere: at("right here"),
  rightNow: at("right now"),
};
const NEON_TITLE = H2.hq.neon ?? "";
const NEON_CHAPTER = "WHY YOUR\nBRAIN STALLS";
const NEON_SWAP = 68.75;
const ST_IN = 81.95;
const ST_IN_DUR = 1.1;
const ST_OUT = 97.3;
const ST_OUT_DUR = 1.2;
const SCREEN_SAV = 79.75; // HQ screen switches to the savanna
const SCREEN_IDLE = 100.0; // HQ screen back to BRAIN OS
const JAR = { grab: 74.2, back: 79.0 };
const TABLE = H3.table;
const CAKE_X = TABLE.x - TABLE.w / 4;
const BROC_X = TABLE.x + TABLE.w / 4;

const HQ_KEYS: CamKey[] = [
  [H2.at, H2.cam[0], H2.cam[1], H2.cam[2]],
  [68.75, H2.cam[0], H2.cam[1], H2.cam[2]],
  [70.1, 1.15, 1000, 520],
  [71.8, 1.18, 1020, 525],
  [72.4, 1.18, 1060, 525],
  [74.4, 1.2, 1880, 560],
  [78.7, 1.22, 1880, 560],
  [80.8, 1.4, 1300, 600],
  [ST_OUT + ST_OUT_DUR + 0.1, 1.4, 1300, 600],
  [100.3, 1.25, 1300, 600],
  [102.6, 1.28, 1220, 600],
  [107.2, 1.28, 1220, 600],
  [108.2, 1.28, 1390, 600],
  [111.6, 1.28, 1390, 600],
  [112.8, 1.25, 1300, 600],
  [115.9, H3.cam[0], H3.cam[1], H3.cam[2]],
  [116.7, H3.cam[0], H3.cam[1], H3.cam[2]],
];
const SAV_KEYS: CamKey[] = [
  [79.5, 1.35, 3700, 600],
  [85.6, 1.35, 3700, 600],
  [88.6, 1.42, 3620, 590],
  [89.4, 1.35, 3520, 590],
  [90.5, 1.25, 3800, 570],
  [92.6, 1.15, 6100, 540],
  [93.3, 1.15, 6150, 540],
  [96.5, 1.25, 6200, 560],
  [98.6, 1.25, 6200, 560],
];

// the chase: caveman/Hero and tiger/tax monster positions
const DOOR = 5500;
const runner = (now: number) => {
  if (now < 90.4) {
    return { x: 3650, moving: false };
  }
  if (now < 92.0) {
    const k = (now - 90.4) / 1.6;
    return { x: 3650 + (5560 - 3650) * (k * k * 0.35 + k * 0.65), moving: true };
  }
  const w = walk(now, 92.0, 93.0, 5560, 6620);
  return { x: w.x, moving: now < 93.0 };
};
const chaser = (now: number) => {
  if (now < 89.3) {
    return { x: 2750, moving: false };
  }
  if (now < 90.2) {
    return { x: 2750 + (3250 - 2750) * ease((now - 89.3) / 0.9), moving: true };
  }
  if (now < 90.55) {
    return { x: 3250, moving: false };
  }
  if (now < 92.4) {
    const k = (now - 90.55) / 1.85;
    return { x: 3250 + (5560 - 3250) * k, moving: true };
  }
  const w = walk(now, 92.4, 93.6, 5560, 5880);
  const w2 = walk(now, 95.0, 96.4, 0, 120);
  return { x: w.x + w2.x, moving: now < 93.6 || (now > 95.0 && now < 96.4) };
};

const Savanna: React.FC<{ readonly now: number }> = ({ now }) => {
  const keys = SAV_KEYS;
  const sk = { keys, now, worldW: APT_W };
  const run = runner(now);
  const tig = chaser(now);
  const modern = run.x >= DOOR - 20;
  const taxMode = tig.x >= DOOR - 20;
  const berry = now >= T.saving - 0.2 && now < 89.6;
  const cower = !run.moving && modern;
  const roar = ramp(now, T.which, T.which + 0.2) * ramp(now, T.which + 1.3, T.which + 1.6, 1, 0) + 0.6 * ramp(now, T.threatening - 0.1, T.threatening + 0.1) * ramp(now, 96.9, 97.2, 1, 0);
  const tigerRoar = ramp(now, T.saber - 0.1, T.saber + 0.1) * ramp(now, 90.7, 90.9, 1, 0);
  const shake = shakeAt(now, T.which, 12, 0.7);
  return (
    <SafeShot now={now} keys={keys} worldW={APT_W} dx={shake}>
      <Apartment now={now}>
        <SavannaOverlay now={now} />
        <WireBrain x={3650} y={300} s={popWin(now, T.wiring + 0.3, 88.9) * 0.8} now={now} />
        <Hum x={3650} y={300} now={now} k={ramp(now, T.humming, T.humming + 0.3) * ramp(now, 88.6, 88.9, 1, 0)} />
        {!taxMode ? (
          <SaberTiger x={tig.x} y={FLOOR_Y} s={0.95} run={tig.moving ? now * 14 : undefined} roar={tigerRoar} />
        ) : (
          <TaxMonster x={tig.x} y={FLOOR_Y} s={1.05} now={now} walkPhase={tig.moving ? now * 12 : undefined} roar={roar} />
        )}
        {!modern ? (
          <HeroAs
            x={run.x}
            y={FLOOR_Y}
            scale={1.6}
            facing={1}
            shirt="#c98a4b"
            expression={now < T.saving - 0.2 ? "neutral" : now < 89.6 ? "happy" : "shock"}
            walkPhase={run.moving ? now * 16 : undefined}
            leftArm={run.moving ? 60 : 30}
            rightArm={run.moving ? 150 : berry ? 150 : 40}
            leftItem={<Club s={0.6} />}
            rightItem={berry ? <Berry s={0.8} /> : undefined}
          />
        ) : (
          <Hero
            x={run.x}
            y={FLOOR_Y}
            scale={1.6}
            facing={cower ? -1 : 1}
            expression="shock"
            walkPhase={run.moving ? now * 16 : undefined}
            leftArm={run.moving ? 60 : 150 + Math.sin(now * 18) * 6}
            rightArm={run.moving ? 150 : 150 - Math.sin(now * 18) * 6}
          />
        )}
        <Poof x={DOOR + 30} y={700} now={now} at={91.95} r={110} />
        <Poof x={DOOR + 30} y={780} now={now} at={92.35} r={110} color="#ffe3b8" />
        {/* labels */}
        <SafeTag {...sk} x={3900} y={470} text="1 CALORIE" size={46} color={RED} scale={popWin(now, T.calorie, 85.8)} rotate={3} />
        <Check x={3330} y={300} s={0.7 * popWin(now, T.didnt + 0.2, 85.8)} />
        <SafeTag {...sk} x={3460} y={400} text="ALIVE!" size={50} color={GREEN} scale={popWin(now, T.didnt + 0.3, 85.8)} rotate={-3} />
        <SafeTag {...sk} x={3940} y={330} text="ANCIENT WIRING" size={44} color="#b8620a" scale={popWin(now, T.wiring + 0.4, 88.9)} rotate={-2} />
        <SafeTag {...sk} x={6200} y={300} text="JUST AS SCARY" size={48} color={RED} scale={popWin(now, T.threatening - 0.3, 97.0)} rotate={-3} />
      </Apartment>
    </SafeShot>
  );
};

export const S3: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const K = HQ_KEYS;
  const hk = { keys: K, now, worldW: HQ_W };

  // phase B (inside the screen) — the savanna and living room, full frame
  const sav = now >= SCREEN_SAV - 0.2 && now < SCREEN_IDLE + 0.3 ? <Savanna now={now} /> : null;
  if (now >= ST_IN + ST_IN_DUR && now < ST_OUT) {
    return <Stage>{sav}</Stage>;
  }

  // ---------- HQ ----------
  const neonOn = now < NEON_SWAP - 0.25 ? 1 : now < NEON_SWAP + 0.25 ? (Math.sin(now * 60) > 0 ? 0.6 : 0) : 1;
  const neon = now < NEON_SWAP || now > 90 ? NEON_TITLE : NEON_CHAPTER;
  // the Brain: 1130 → the jar (2330) → beside the screen (1700) → hidden move to its table spot (1560, scale 0.9)
  const toJar = walk(now, 72.4, 74.2, H2.brain.x, 2330);
  const toScreen = walk(now, 79.3, 80.8, 2330, 1700);
  const brainX = now < 79.3 ? toJar.x : now < 90 ? toScreen.x : H3.brain.x;
  const brainS = now < 90 ? 1 : H3.brain.scale;
  const brainWalk = now < 79.3 ? toJar.walkPhase : now < 90 ? toScreen.walkPhase : undefined;
  const holding = now >= JAR.grab + 0.2 && now < JAR.back;
  const jarK = ease(ramp(now, JAR.grab, JAR.grab + 0.3)) * ramp(now, JAR.back - 0.3, JAR.back, 1, 0);
  const jarX = HQ_X.jar + (brainX + 30 - HQ_X.jar) * jarK;
  const jarY = FLOOR_Y + (875 - FLOOR_Y) * jarK;
  const jarS = 0.9 + (0.6 - 0.9) * jarK;
  const energy = now < 74.3 ? H2.hq.energy : now < 90 ? 0.55 + (0.06 - 0.55) * ease(ramp(now, 74.3, 74.9)) + Math.sin(now * 30) * 0.01 * ramp(now, 75, 75.3) : H3.hq.energy;
  const cheer = now >= T.notLazy && now < T.however;
  const look = now < 72.4 ? 0 : now < 79.3 ? 1 : now < 81.9 ? -1 : now < 104.8 ? 0 : now < 106.4 ? -1 : now < 111.5 ? 1 : now < 114.0 ? 0 : now < 115.8 ? -1 : 0;
  const mood =
    now < 72.4
      ? "happy"
      : now < 79.3
        ? "worried"
        : now < 98
          ? "happy"
          : now < 105.3
            ? "neutral"
            : now < 109.3
              ? "happy"
              : now < 111.5
                ? "worried"
                : now < 114.2
                  ? "neutral"
                  : now < 115.9
                    ? "happy"
                    : H3.brain.mood;
  const tableRise = ease(ramp(now, T.negotiation - 0.2, T.negotiation + 0.35));
  const cakeGrow = ease(ramp(now, T.rightHere, T.rightNow + 0.3));
  const menuK = ramp(now, 68.45, 68.85, 1, 0);
  const labelsOut = ramp(now, 115.9, 116.25, 1, 0);

  const screen =
    now >= SCREEN_SAV && now < SCREEN_IDLE ? (
      sav
    ) : now >= SCREEN_IDLE ? (
      <OsScreen now={now} />
    ) : now >= T.notLazy - 0.15 && now < 73.0 ? (
      <g>
        <rect x={-20} y={-20} width={1960} height={1120} fill="#2a1240" stroke="none" />
        <Title x={1080} y={370} text={"YOU ARE\nNOT LAZY!"} size={210} color={GOLD} scale={popAt(now, T.notLazy - 0.05)} rotate={-3} />
      </g>
    ) : undefined;

  const hqNode = (
    <SafeShot now={now} keys={K} worldW={HQ_W}>
      <HQ now={now} screen={screen} neon={neon} neonOn={neonOn} energy={energy} coins={H2.hq.coins} coinJar={false}>
        <ScreenGlitch now={now} at={SCREEN_SAV} />
        <ScreenGlitch now={now} at={SCREEN_IDLE} />
        <ScreenGlitch now={now} at={T.notLazy - 0.15} />
        <ScreenGlitch now={now} at={73.0} />
        {now < 68.9 && (
          <g opacity={menuK}>
            <MenuBoard x={MENU.x} s={MENU.s} special={1} easy={1} reward={1} glow={1} />
          </g>
        )}
        {!holding && <CoinJar x={jarX} y={jarY} s={jarS} coins={H2.hq.coins} />}
        <NegTable x={TABLE.x} top={TABLE.top} w={TABLE.w} rise={tableRise} />
        {tableRise > 0.99 && (
          <g>
            <Plate x={CAKE_X} y={TABLE.top} s={(0.62 + 0.18 * cakeGrow) * popAt(now, T.cake)}>
              <CakeSlice now={now} glow={0.6 * cakeGrow} />
            </Plate>
            <Plate x={BROC_X} y={TABLE.top} s={0.8 * popAt(now, T.broccoli)}>
              <SoggyBroccoli now={now} />
            </Plate>
          </g>
        )}
        <Brain
          x={brainX}
          y={FLOOR_Y}
          scale={brainS}
          mood={mood}
          lookX={look}
          walkPhase={brainWalk}
          leftArm={holding ? -35 : cheer ? 150 + Math.sin(now * 12) * 8 : 35}
          rightArm={holding ? -35 : cheer ? 150 - Math.sin(now * 12) * 8 : 35}
        />
        {holding && <CoinJar x={jarX} y={jarY + Math.sin(now * 25) * 2 * ramp(now, T.bias, T.bias + 0.2)} s={jarS} coins={H2.hq.coins} />}
        {tableRise > 0.99 && (
          <g>
            <Check x={BROC_X + 90} y={TABLE.top - 120} s={0.5 * popWin(now, T.good, 113.6)} />
          </g>
        )}
        {/* labels */}
        <SoftStamp {...hk} x={2100} y={470} at={T.cheap} text="CHEAP!" size={64} opacity={ramp(now, 77.0, 77.3, 1, 0)} />
        <SafeHQLabel {...hk} x={HQ_X.meter} y={525} text="SAVE MODE" s={popWin(now, T.conserving, 79.4)} color={RED} />
        <SafeHQLabel {...hk} x={CAKE_X} y={560} text="INSTANT GRATIFICATION" s={0.75 * popWin(now, T.instant, 113.9)} color="#e8590c" />
        <SafeHQLabel {...hk} x={BROC_X} y={470} text="IMPORTANT TASK" s={0.75 * popWin(now, T.important, 113.9)} color="#2f7d32" />
        <SafeHQLabel {...hk} x={TABLE.x - 40} y={520} text="RIGHT HERE, RIGHT NOW" s={0.85 * popAt(now, T.rightHere) * labelsOut} color="#c2185b" />
      </HQ>
    </SafeShot>
  );
  const confetti = now >= T.congrats && now < T.congrats + 4 ? <Confetti now={now} start={T.congrats} count={60} /> : null;

  if (now < ST_IN) {
    return (
      <Stage>
        {hqNode}
        {confetti}
      </Stage>
    );
  }
  if (now < ST_IN + ST_IN_DUR) {
    return (
      <Stage>
        <ScreenThrough now={now} start={ST_IN} dur={ST_IN_DUR} rect={rectOnScreen(K, now, HQ_SCREEN, HQ_W)} outer={hqNode} inner={sav} />
      </Stage>
    );
  }
  if (now < ST_OUT + ST_OUT_DUR) {
    return (
      <Stage>
        <ScreenThrough now={now} start={ST_OUT} dur={ST_OUT_DUR} reverse rect={rectOnScreen(K, now, HQ_SCREEN, HQ_W)} outer={hqNode} inner={sav} />
      </Stage>
    );
  }
  return <Stage>{hqNode}</Stage>;
};

export const S3_SFX: SfxCue[] = [
  { at: NEON_SWAP - 0.2, name: "glitch" },
  { at: NEON_SWAP + 0.25, name: "neuron-zap" },
  { at: T.notLazy, name: "pop" },
  { at: T.congrats, name: "heavenly-shimmer" },
  { at: 72.5, name: "footsteps", len: 1.6 },
  { at: 73.4, name: "whoosh-soft" },
  { at: JAR.grab + 0.1, name: "coins" },
  { at: T.cheap, name: "slam" },
  { at: 74.5, name: "power-down" },
  { at: T.bias, name: "coins" },
  { at: T.conserving, name: "pop-small" },
  { at: JAR.back - 0.15, name: "clink" },
  { at: 79.4, name: "footsteps", len: 1.3 },
  { at: SCREEN_SAV, name: "glitch" },
  { at: ST_IN, name: "whoosh" },
  { at: ST_IN + 0.9, name: "savanna", len: 4.5 },
  { at: T.calorie, name: "pop" },
  { at: T.didnt + 0.2, name: "ding" },
  { at: T.wiring + 0.3, name: "neuron-zap" },
  { at: T.wiring + 0.4, name: "pop-small" },
  { at: 89.3, name: "footsteps", len: 0.9 },
  { at: T.saber - 0.1, name: "roar-synth" },
  { at: 90.5, name: "whoosh" },
  { at: 91.95, name: "pop" },
  { at: 92.35, name: "pop" },
  { at: 93.6, name: "thud-synth" },
  { at: T.which, name: "roar-synth" },
  { at: 95.0, name: "angry-grumble" },
  { at: T.threatening - 0.3, name: "pop-small" },
  { at: ST_OUT, name: "whoosh-soft" },
  { at: SCREEN_IDLE, name: "glitch" },
  { at: T.negotiation - 0.2, name: "thud-synth" },
  { at: 102.5, name: "whoosh-soft" },
  { at: T.instant, name: "pop-small" },
  { at: T.cake, name: "pop" },
  { at: T.cake + 0.3, name: "sparkle-synth" },
  { at: T.important, name: "pop-small" },
  { at: 107.9, name: "whoosh-soft" },
  { at: T.broccoli, name: "pop" },
  { at: T.broccoli + 0.3, name: "flies-synth", len: 1.5 },
  { at: T.good, name: "ding" },
  { at: T.rightHere, name: "swipe" },
  { at: T.rightNow, name: "sparkle-synth" },
];
