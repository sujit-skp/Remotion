// S2 · 29.033 – 68.367 · Not lazy → the plan  (OUTSIDE office → HEAD-DIVE → HQ)
//  29.1  a "LAZY" sticky note slaps onto Hero's chest; on "laziness isn't your real problem" it cracks and falls off
//  33.2  "CHARACTER FLAW" ✗; the camera eases in on Hero's head
//  35.6  "survival instinct": HEAD-DIVE into HQ — the big screen reads SURVIVAL INSTINCT
//  37.7  the Brain is a bodyguard (shades + shield) blocking the HARD THINGS monster on the screen ("PROTECT")
//  46.3  the screen: TIME MANAGEMENT ✗ → the EMOTIONS dial swings (the Amygdala wails)
//  53.3  glide to the planning board: four cards pin up on "four tricks"; #4 shakes "?!" ("SOUNDS WRONG?!")
//  61.4  FIGHT ✗ → TRICK ✓; the menu board "PRODUCTIVITY ★ easiest ★ most rewarding"; the neon title lights up
//  68.4  ends on HANDOFF.s2s3 (HQ board framing, neon lit, cards #1–3 up / #4 "?!", Brain at 1130); the menu board
//        stays and S3 fades it out
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Stage } from "../ExtremeWealth/lib/draw";
import { WallClock } from "../ExtremeWealth/lib/props2";
import { Knob } from "../ExtremeWealth/lib/props5";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, GREEN, RED, SceneProps, popAt, ramp, shakeAt, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey, ease } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { BrainShades, HardThings, MenuBoard, Poof, RedX, Shield, TaskTower } from "../TrickBrain/part1/props";
import { LazyNote, SafeTag, ScreenGlitch, ScreenText, VerdictRow, popWin } from "./props-a/common";
import { TOWER_SHEETS, TOWER_X } from "./s1";
import { HANDOFF, SEQS } from "./seqs";
import { APT_W, Apartment, OFFICE } from "./sets/Apartment";
import { CARD_H, HQ, HQ_CARDS, HQ_NEON_Y, HQ_W, HQ_X, NeonSign, TrickCard } from "./sets/HQ";
import { HeadDive } from "./transitions";
import { SafeShot, circleOnScreen, headOf, walk } from "./view";
import { at as atW } from "./words";

// word lookups never search before this sequence starts (a phrase said twice can't land on an earlier occurrence)
const SEQ_FROM = SEQS[1].from;
const at = (p: string, after = 0) => atW(p, Math.max(after, SEQ_FROM));


const H1 = HANDOFF.s1s2;
const H2 = HANDOFF.s2s3;
const T = {
  but: at("but what if"),
  laziness: at("laziness", 29),
  isnt: at("isnt your real"),
  problem: at("problem", 31),
  flaw: at("character flaw"),
  flawX: at("flaw"),
  deeply: at("deeply"),
  survival: at("survival instinct"),
  instinct: at("instinct"),
  yourBrain: at("your brain isnt"),
  protect: at("protect"),
  hard: at("hard things"),
  procrast: at("procrastination", 46),
  isntJust: at("isnt just"),
  emotional: at("emotional regulation"),
  regProblem: at("problem", 51),
  so: at("so im going"),
  four: at("four tricks"),
  lastOne: at("the last one"),
  wrong: at("completely wrong"),
  notGoing: at("were not going to fight"),
  fight: at("fight your brain"),
  trick: at("trick it", 64),
};
const MENU_AT = T.trick + 0.7;
const NEON_AT = T.trick + 1.2;
const DIVE = 35.6;
const FLAW = { x: 3640, y: 320 };
const DIVE_DUR = 1.4;
const HERO = { x: OFFICE.heroX, y: FLOOR_Y, scale: 1.6, sitting: true } as const;
const BRAIN_X = H2.brain.x;
const GUARD_X = 900;
// screen changes (glitch at each)
const SCR = { hard: T.yourBrain - 0.1, time: T.procrast - 0.5, emo: T.emotional - 0.2, idle: T.so };
// the menu board (shared with S3, which fades it out)
export const MENU = { x: 1395, s: 0.65 } as const;

const OFFICE_KEYS: CamKey[] = [
  [H1.at, H1.cam[0], H1.cam[1], H1.cam[2]],
  [29.4, H1.cam[0], H1.cam[1], H1.cam[2]],
  [30.4, 1.42, 3260, 590],
  [32.6, 1.42, 3300, 590],
  [33.2, 1.35, 3360, 570],
  [34.4, 1.35, 3360, 570],
  [35.5, 1.45, 3240, 580],
];
const HQ_KEYS: CamKey[] = [
  [DIVE, 1.3, 1250, 600],
  [37.6, 1.3, 1250, 600],
  [39.5, 1.32, 1215, 600],
  [42.0, 1.38, 1190, 610],
  [44.6, 1.38, 1260, 600],
  [46.3, 1.3, 1300, 590],
  [48.8, 1.42, 1330, 600],
  [50.4, 1.32, 1480, 590],
  [52.8, 1.32, 1480, 590],
  [54.8, 1.15, 790, 480],
  [57.6, 1.18, 770, 495],
  [59.3, 1.25, 740, 520],
  [60.9, 1.25, 740, 520],
  [62.2, H2.cam[0], H2.cam[1], H2.cam[2]],
  [68.5, H2.cam[0], H2.cam[1], H2.cam[2]],
];

// Big-screen content (1920x1080 coordinates)
const screenFor = (now: number): { node?: React.ReactNode; bg?: string } => {
  if (now < SCR.hard) {
    return {
      bg: "#1f63c6",
      node: (
        <g>
          <Shield x={960} y={420} s={1.5 + 0.05 * Math.sin(now * 5)} />
          <ScreenText x={960} y={900} text="SURVIVAL INSTINCT" size={140} color="#fff27a" />
        </g>
      ),
    };
  }
  if (now < SCR.time) {
    const roar = ramp(now, T.hard, T.hard + 0.2) * ramp(now, T.hard + 1.2, T.hard + 1.5, 1, 0);
    return {
      bg: "#6a1b9a",
      node: (
        <g transform={`translate(${shakeAt(now, T.hard, 18, 0.8)} 0)`}>
          <HardThings x={1280} y={1050} s={1.55} now={now} roar={roar} />
          <ScreenText x={500} y={200} text="HARD THINGS" size={130} color="#ffcf3f" />
        </g>
      ),
    };
  }
  if (now < SCR.emo) {
    const m = (now * 240) % 60;
    return {
      bg: "#1c2350",
      node: (
        <g>
          <WallClock x={960} y={450} r={300} hour={9 + Math.floor((now * 240) / 60)} minute={m} />
          <ScreenText x={960} y={930} text="TIME MANAGEMENT?" size={130} color="#7ff5e6" />
          <RedX x={960} y={450} r={260} progress={ramp(now, T.isntJust, T.isntJust + 0.45)} width={40} />
        </g>
      ),
    };
  }
  if (now < SCR.idle) {
    return {
      bg: "#c2185b",
      node: (
        <g>
          <Knob x={960} y={470} s={2.1} value={0.5 + 0.48 * Math.sin(now * 6.5) * ramp(now, T.emotional, T.emotional + 0.3)} />
          <ScreenText x={960} y={930} text={now < T.regProblem - 0.2 ? "EMOTIONS" : "EMOTION PROBLEM"} size={130} color="#fff27a" />
        </g>
      ),
    };
  }
  return {};
};

export const S2: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);

  // ---------- outside: the office ----------
  const K = OFFICE_KEYS;
  const ok = { keys: K, now, worldW: APT_W };
  const noteS = popAt(now, T.but + 0.08, 14) * (1 + 0.12 * shakeAt(now, T.laziness, 1, 0.5));
  const crack = ramp(now, T.isnt, T.isnt + 0.3);
  const fall = ease(ramp(now, T.isnt + 0.45, T.isnt + 1.0));
  const fallEnd = T.isnt + 1.0;
  const strike = ramp(now, T.flawX, T.flawX + 0.35);
  const outside = (
    <SafeShot now={now} keys={K} worldW={APT_W}>
      <Apartment now={now} clock={10} iconsOrder={1}>
        <TaskTower x={TOWER_X} y={OFFICE.deskTop} s={0.85} sheets={TOWER_SHEETS} sway={Math.sin(now * 2) * 0.4} />
        <Hero
          {...HERO}
          facing={1}
          expression={now < T.isnt + 0.4 ? "worried" : now < T.flaw ? "happy" : now < T.deeply ? "neutral" : "shock"}
          leftArm={-80}
          rightArm={now >= T.isnt + 0.6 && now < T.flaw ? 160 : 105}
        />
        {now < fallEnd + 0.05 && <LazyNote x={3198} y={758} s={0.55 * noteS} crack={crack} fall={fall} floorY={FLOOR_Y - 40} />}
        <Poof x={3198} y={FLOOR_Y - 30} now={now} at={fallEnd} r={60} />
        <g transform={`translate(${FLAW.x} ${FLAW.y}) scale(${popWin(now, T.flaw, 34.6)}) translate(${-FLAW.x} ${-FLAW.y})`}>
          <SafeTag {...ok} x={FLAW.x} y={FLAW.y} text="CHARACTER FLAW" size={44} color={RED} scale={1} rotate={-3} />
          {now >= T.flawX && <path d={`M ${FLAW.x - 200} ${FLAW.y + 16} L ${FLAW.x - 200 + 400 * strike} ${FLAW.y + 16 - 32 * strike}`} stroke={RED} strokeWidth={14} />}
        </g>
      </Apartment>
    </SafeShot>
  );
  if (now < DIVE) {
    return <Stage>{outside}</Stage>;
  }

  // ---------- inside: HQ ----------
  const hk = { keys: HQ_KEYS, now, worldW: HQ_W };
  const scr = screenFor(now);
  const guard = now < T.so + 0.3;
  const shieldUp = ease(ramp(now, T.protect, T.protect + 0.3));
  const cardPop = (i: number) => (now < T.four + i * 0.17 ? 0 : popAt(now, T.four + i * 0.17));
  const c4 = HQ_CARDS[3];
  const c4Shake = shakeAt(now, T.lastOne, 6, 0.6) + shakeAt(now, T.wrong, 14, 1.1);
  const c4High = ramp(now, T.lastOne, T.lastOne + 0.3) * ramp(now, 61.0, 61.4, 1, 0);
  const verdictOut = ramp(now, MENU_AT - 0.35, MENU_AT - 0.05, 1, 0);
  const alarm = 0.6 * ramp(now, T.regProblem - 0.4, T.regProblem) * ramp(now, 52.6, 53.1, 1, 0);
  const brainMood = now < T.yourBrain ? "neutral" : guard ? (now >= T.emotional && now < T.so ? "worried" : "happy") : now >= T.wrong - 0.1 && now < T.notGoing ? "shock" : "happy";
  const pointing = now >= T.four - 0.3 && now < T.notGoing;
  const bw = walk(now, T.so + 0.2, T.so + 1.7, GUARD_X, BRAIN_X);
  const signDrop = ease(ramp(now, T.trick + 0.2, T.trick + 0.65));
  const signBounce = shakeAt(now, T.trick + 0.65, 10, 0.4);
  const hqNode = (
    <SafeShot now={now} keys={HQ_KEYS} worldW={HQ_W}>
      <HQ
        now={now}
        screen={scr.node}
        screenBg={scr.bg}
        alarm={alarm}
        cards={[{ shown: cardPop(0) }, { shown: cardPop(1) }, { shown: cardPop(2) }, { shown: 0 }]}
        energy={H2.hq.energy}
        coins={H2.hq.coins}
      >
        {[SCR.hard, SCR.time, SCR.emo, SCR.idle].map((t) => (
          <ScreenGlitch key={t} now={now} at={t} />
        ))}
        {/* card #4 drawn here so it can shake (identical to the board's own card when still) */}
        {now >= T.four + 0.51 && (
          <g transform={`translate(${c4Shake} ${-Math.abs(c4Shake) * 0.4})`}>
            <circle cx={c4.x} cy={c4.y - CARD_H / 2 + 4} r={9} fill={RED} strokeWidth={3} />
            <TrickCard x={c4.x} y={c4.y} i={3} s={cardPop(3)} faceUp={0} highlight={c4High} rot={2 * (1 - c4High) + c4Shake * 0.6} />
          </g>
        )}
        {signDrop > 0 && <NeonSign x={HQ_X.neon} y={HQ_NEON_Y - 420 * (1 - signDrop) + signBounce} text={H2.hq.neon ?? ""} on={ramp(now, NEON_AT, NEON_AT + 0.5)} now={now} />}
        <Brain
          x={bw.x}
          walkPhase={bw.walkPhase}
          y={FLOOR_Y}
          scale={guard ? 1.1 : 1.0}
          mood={brainMood}
          lookX={guard ? 1 : pointing ? -1 : 0}
          leftArm={pointing ? 105 : guard ? 40 : 35}
          rightArm={guard ? 85 + 40 * shieldUp : now >= T.wrong - 0.1 && now < T.notGoing ? 150 : 35}
        />
        {guard && <BrainShades x={bw.x} y={FLOOR_Y} scale={1.1} opacity={ramp(now, T.yourBrain, T.yourBrain + 0.3) * ramp(now, T.so, T.so + 0.3, 1, 0)} />}
        {guard && now >= T.yourBrain && <Shield x={bw.x + 175} y={760 - 70 * shieldUp} s={(0.42 + 0.08 * shieldUp) * popAt(now, T.yourBrain + 0.1) * ramp(now, T.so, T.so + 0.3, 1, 0)} />}
        <SafeTag {...hk} x={850} y={470} text="PROTECT" size={46} color="#1f63c6" scale={popWin(now, T.protect, T.hard - 0.3)} rotate={-4} />
        <SafeTag {...hk} x={1120} y={595} text="SOUNDS WRONG?!" size={40} color={RED} scale={popWin(now, T.wrong, 61.2)} rotate={3} />
        <VerdictRow x={1350} y={420} s={0.8 * popAt(now, T.notGoing + 0.3) * verdictOut} text="FIGHT" ok={false} mark={ramp(now, T.fight, T.fight + 0.5)} color="#ff6b3d" />
        <VerdictRow x={1350} y={590} s={0.8 * popAt(now, T.trick) * verdictOut} text="TRICK" ok mark={popAt(now, T.trick + 0.35)} color={GREEN} />
        {now >= MENU_AT && (
          <g transform={`translate(${MENU.x} ${FLOOR_Y}) scale(${popAt(now, MENU_AT)}) translate(${-MENU.x} ${-FLOOR_Y})`}>
            <MenuBoard x={MENU.x} s={MENU.s} special={popAt(now, MENU_AT + 0.15)} easy={popAt(now, MENU_AT + 0.45)} reward={popAt(now, MENU_AT + 0.75)} glow={ramp(now, NEON_AT, NEON_AT + 0.5)} />
          </g>
        )}
      </HQ>
    </SafeShot>
  );
  if (now < DIVE + DIVE_DUR) {
    const head = circleOnScreen(K, now, headOf(HERO), APT_W);
    return (
      <Stage>
        <HeadDive now={now} start={DIVE} dur={DIVE_DUR} head={head} outside={outside} inside={hqNode} />
      </Stage>
    );
  }
  return <Stage>{hqNode}</Stage>;
};

export const S2_SFX: SfxCue[] = [
  { at: T.but + 0.08, name: "slam" },
  { at: T.laziness, name: "boing" },
  { at: T.isnt, name: "glass-shatter" },
  { at: T.isnt + 1.0, name: "thud-synth" },
  { at: T.flaw, name: "pop-small" },
  { at: T.flawX, name: "swipe" },
  { at: 34.45, name: "whoosh-soft" },
  { at: DIVE, name: "whoosh" },
  { at: DIVE + 0.15, name: "neuron-zap" },
  { at: T.instinct, name: "ding" },
  { at: SCR.hard, name: "glitch" },
  { at: T.yourBrain + 0.1, name: "pop" },
  { at: 40.1, name: "whoosh-soft" },
  { at: T.protect, name: "slam" },
  { at: 43.4, name: "angry-grumble" },
  { at: T.hard, name: "roar-synth" },
  { at: SCR.time, name: "glitch" },
  { at: T.isntJust, name: "swipe" },
  { at: 49.0, name: "clock-tick", len: 1.2 },
  { at: SCR.emo, name: "glitch" },
  { at: T.regProblem - 0.4, name: "siren-synth", len: 1.2 },
  { at: SCR.idle, name: "glitch" },
  { at: T.so + 0.4, name: "whoosh" },
  { at: T.four, name: "pop" },
  { at: T.four + 0.17, name: "pop" },
  { at: T.four + 0.34, name: "pop" },
  { at: T.four + 0.51, name: "pop" },
  { at: T.lastOne, name: "pop-small" },
  { at: T.wrong, name: "boing" },
  { at: 61.0, name: "whoosh-soft" },
  { at: T.notGoing + 0.3, name: "pop-small" },
  { at: T.fight, name: "swipe" },
  { at: T.trick, name: "pop-small" },
  { at: T.trick + 0.35, name: "ding" },
  { at: MENU_AT, name: "pop" },
  { at: NEON_AT, name: "heavenly-shimmer" },
];
