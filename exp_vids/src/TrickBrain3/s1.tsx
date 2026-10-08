// S1 · 0 – 29.033 · Cold open + the desk  (OUTSIDE office → HEAD-DIVE → HQ → EYE-OUT → office)
//   0.0  Hero at the desk; the wall clock whizzes 8 → 9 ("60 MIN GONE"); the "2 MIN" card on the desk; TikTok grabbed ("TIKTOK: 0 SEC")
//   5.0  "Your brain thinks work could kill you": HEAD-DIVE into HQ — red alarm, the Brain panics at the big screen where
//        the 2-minute card is a monster ("IT'S A TRAP!")
//   6.9  EYE-OUT through the left eye window back to the desk
//   8.0  the desk stare: a huge task tower ("IMPORTANT TASK"), "1 HOUR LATER" (clock 9 → 10), desktop icons shuffle, the classmate's profile
//  18.1  the little voice: a mini Brain on the shoulder ("LAZY!"), the GUILT cloud, the swear, "5 more minutes!", tally ×10
//  29.0  ends on HANDOFF.s1s2 (office desk framing, clock 10, icons tidy, Hero sitting worried)
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Stage } from "../ExtremeWealth/lib/draw";
import { StormCloud } from "../ExtremeWealth/lib/props2";
import { Phone } from "../ExtremeWealth/lib/props4";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, PURPLE, RED, SceneProps, popAt, ramp, shakeAt, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey, ease } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { ProfileCard, Tally, TaskTower } from "../TrickBrain/part1/props";
import { TaskCard } from "../TrickBrain/part2/props";
import { MonsterCard, SafeBubble, SafeTag, SafeTitle, SoftStamp, popWin } from "./props-a/common";
import { HANDOFF, SEQS } from "./seqs";
import { APT_W, Apartment, OFFICE } from "./sets/Apartment";
import { HQ, HQ_EYES, HQ_W } from "./sets/HQ";
import { EyeOut, HeadDive } from "./transitions";
import { SafeShot, circleOnScreen, headOf } from "./view";
import { at as atW, endOf as endOfW } from "./words";

// word lookups never search before this sequence starts (a phrase said twice can't land on an earlier occurrence)
const SEQ_FROM = SEQS[0].from;
const at = (p: string, after = 0) => atW(p, Math.max(after, SEQ_FROM));
const endOf = (p: string, after = 0) => endOfW(p, Math.max(after, SEQ_FROM));


const H1 = HANDOFF.s1s2;
const T = {
  sixty: at("60 minutes"),
  minutes: at("minutes"),
  task: at("2 minute task"),
  tiktok: at("tiktok"),
  dive: at("your brain thinks work"),
  kill: at("kill you"),
  eyeOut: endOf("kill you") + 0.08,
  desk: at("desk", 7),
  huge: at("huge"),
  important: at("important task", 9),
  hour: at("an hour", 12),
  icons: at("organizing"),
  third: at("third grade"),
  classmate: at("classmate"),
  feeling: at("you know the feeling"),
  voice: at("sweet little voice"),
  lazy: at("lazy", 20),
  guilt: at("guilt", 20),
  swear: at("swear"),
  five: at("five more minutes"),
  tenth: at("tenth"),
};
const DIVE_DUR = 1.3;
const EYE_DUR = 1.1;
const HERO = { x: OFFICE.heroX, y: FLOOR_Y, scale: 1.6, sitting: true } as const;
const CARD_X = OFFICE.deskX + 350;
export const TOWER_X = OFFICE.deskX + 360;
export const TOWER_SHEETS = 12;
const BRAIN_SH = { x: OFFICE.heroX - 120, y: 698 };

const OFFICE_KEYS: CamKey[] = [
  [0, 1.12, 3330, 525],
  [1.6, 1.18, 3400, 520],
  [2.0, 1.18, 3400, 520],
  [2.7, 1.22, 3560, 530],
  [3.4, 1.22, 3560, 530],
  [4.2, 1.35, 3330, 560],
  [6.3, 1.35, 3330, 560],
  [6.7, 1.18, 3420, 530],
  [8.6, 1.18, 3420, 530],
  [9.8, 1.2, 3600, 545],
  [12.6, 1.2, 3600, 545],
  [13.4, 1.2, 3480, 545],
  [14.05, 1.2, 3480, 545],
  [14.9, 1.6, 3450, 650],
  [15.6, 1.6, 3480, 650],
  [16.4, 1.4, 3560, 595],
  [17.9, 1.4, 3560, 595],
  [18.9, 1.22, 3400, 545],
  [26.2, 1.22, 3400, 545],
  [28.5, H1.cam[0], H1.cam[1], H1.cam[2]],
  [29.1, H1.cam[0], H1.cam[1], H1.cam[2]],
];
const HQ_KEYS: CamKey[] = [
  [5.0, 1.1, 1260, 530],
  [6.9, 1.14, 1220, 522],
];

export const S1: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const K = OFFICE_KEYS;
  const ok = { keys: K, now, worldW: APT_W };

  // ---------- outside: the office ----------
  const clock = 8 + ease(ramp(now, 0.75, 1.55)) + ease(ramp(now, T.hour - 0.2, T.hour + 0.6));
  const iconsOrder = ease(ramp(now, T.icons + 0.1, T.icons + 1.4));
  const phone1 = now >= T.tiktok - 0.05 && now < T.eyeOut;
  const phone2 = now >= T.third - 0.3 && now < T.feeling + 0.4;
  const grab = ease(ramp(now, T.tiktok - 0.05, T.tiktok + 0.15));
  const swear = now >= T.swear && now < T.five + 0.9;
  const expression =
    now < 0.7
      ? "neutral"
      : now < T.tiktok - 0.05
        ? "worried"
        : now < T.dive
          ? "happy"
          : now < T.eyeOut + 0.5
            ? "shock"
            : now < T.desk
              ? "neutral"
              : now < T.hour + 0.1
                ? "worried"
                : now < T.hour + 0.5
                  ? "shock"
                  : now < T.feeling
                    ? "happy"
                    : now < T.voice
                      ? "neutral"
                      : now < T.swear
                        ? "worried"
                        : now < T.five + 0.9
                          ? "grin"
                          : "worried";
  const cardS = popWin(now, T.task - 0.1, T.huge - 0.4);
  const tower = now < T.huge ? 0 : 2 + (TOWER_SHEETS - 2) * ease(ramp(now, T.huge, T.important + 0.5));
  const brainMini = popWin(now, T.voice, 28.2);
  const cloudK = popAt(now, T.guilt) * ramp(now, 28.0, 28.4, 1, 0);
  const tally = now < T.five + 0.5 ? 0 : now < T.tenth ? Math.min(9, 1 + Math.floor((now - T.five - 0.5) / 0.1)) : 10;
  const tallyS = 0.55 * popWin(now, T.five + 0.5, 28.2);

  const hero = (
    <Hero
      {...HERO}
      facing={1}
      expression={expression}
      leftArm={now >= T.icons && now < T.third - 0.3 ? -100 + Math.sin(now * 10) * 8 : -80}
      rightArm={phone1 ? 105 + 50 * grab : phone2 ? 150 : swear ? 168 : 105}
      rightItem={phone1 || phone2 ? <Phone s={0.7} /> : undefined}
    />
  );
  const outside = (
    <SafeShot now={now} keys={K} worldW={APT_W}>
      <Apartment now={now} clock={clock} iconsOrder={iconsOrder}>
        <TaskCard x={CARD_X} y={OFFICE.deskTop - 78 + shakeAt(now, T.task, 10, 0.5)} s={0.7 * cardS} rot={-6} label="2 MIN" />
        {tower > 0 && <TaskTower x={TOWER_X} y={OFFICE.deskTop} s={0.85} sheets={tower} sway={Math.sin(now * 2) * 0.4} />}
        <StormCloud x={OFFICE.heroX} y={300 + 30 * ease(ramp(now, T.guilt, T.guilt + 0.8))} s={0.62 * cloudK} now={now} rain={now > T.guilt + 0.6} label="GUILT" />
        {hero}
        <Brain x={BRAIN_SH.x} y={BRAIN_SH.y + Math.sin(now * 3) * 6} scale={0.3 * brainMini} mood={now < T.lazy - 0.3 ? "happy" : "neutral"} lookX={1} leftArm={30} rightArm={now >= T.lazy && now < T.lazy + 0.8 ? 150 : 40} />
        <ProfileCard x={3900} y={515} s={0.6 * popWin(now, T.third, T.feeling + 0.2)} hearts={popAt(now, T.classmate + 0.3)} />

        {/* labels */}
        <SoftStamp {...ok} x={3720} y={330} at={T.minutes} text="60 MIN GONE" size={54} opacity={ramp(now, 2.0, 2.3, 1, 0)} />
        <SafeTag {...ok} x={3990} y={420} text="2-MINUTE TASK" size={38} color={RED} scale={popWin(now, T.task + 0.1, 3.45)} rotate={-3} />
        <SafeTag {...ok} x={3420} y={360} text="TIKTOK: 0 SEC" size={42} color={PURPLE} scale={popWin(now, T.tiktok + 0.1, 4.85)} rotate={4} />
        <SafeTag {...ok} x={TOWER_X} y={300} text="IMPORTANT TASK" size={40} color={RED} scale={popWin(now, T.important, 12.9)} rotate={-3} />
        <SoftStamp {...ok} x={3690} y={285} at={T.hour + 0.2} text="1 HOUR LATER" size={52} opacity={ramp(now, 14.05, 14.3, 1, 0)} />
        <SafeTag {...ok} x={3900} y={290} text="3RD-GRADE CLASSMATE" size={34} color="#1f63c6" scale={popWin(now, T.classmate, T.feeling)} rotate={2} />
        <SafeBubble {...ok} x={2960} y={450} w={300} h={124} tx={BRAIN_SH.x - 10} ty={622} text="LAZY!" size={64} color={RED} bold scale={popWin(now, T.lazy, T.guilt + 0.3)} />
        <SafeBubble {...ok} x={3620} y={470} w={400} h={110} tx={3262} ty={606} text="5 more minutes!" size={50} scale={popWin(now, T.five, T.tenth + 0.2)} />
        <Tally x={3640} y={250} s={tallyS} count={tally} />
        <SafeTitle {...ok} x={3850} y={255} text="×10" size={90} color={RED} scale={popWin(now, T.tenth, 28.2, 9)} rotate={6} />
      </Apartment>
    </SafeShot>
  );

  if (now < T.dive) {
    return <Stage>{outside}</Stage>;
  }

  // ---------- inside: HQ in panic ----------
  const alarm = ramp(now, T.dive + 0.3, T.dive + 0.6);
  const roar = 0.5 + 0.5 * Math.sin(now * 7);
  const hqNode = (
    <SafeShot now={now} keys={HQ_KEYS} worldW={HQ_W}>
      <HQ
        now={now}
        alarm={alarm}
        eyeView={outside}
        screenBg="#7a0f1f"
        screen={<MonsterCard cx={960} cy={560} s={1.75 + 0.05 * Math.sin(now * 6)} now={now} roar={now > T.kill ? 1 : roar * 0.5} />}
        cards={[{ shown: 0 }, { shown: 0 }, { shown: 0 }, { shown: 0 }]}
      >
        <Brain x={860 + shakeAt(now, T.kill, 8, 1)} y={FLOOR_Y} scale={1.1} mood="scared" lookX={1} leftArm={150 + Math.sin(now * 20) * 10} rightArm={150 - Math.sin(now * 20) * 10} />
        <SafeBubble keys={HQ_KEYS} now={now} worldW={HQ_W} x={650} y={480} w={430} h={124} tx={830} ty={640} text="IT'S A TRAP!" size={56} color={RED} bold scale={popWin(now, T.kill - 0.45, T.eyeOut - 0.25)} />
      </HQ>
    </SafeShot>
  );
  if (now < T.dive + DIVE_DUR) {
    const head = circleOnScreen(K, now, headOf(HERO), APT_W);
    return (
      <Stage>
        <HeadDive now={now} start={T.dive} dur={DIVE_DUR} head={head} outside={outside} inside={hqNode} />
      </Stage>
    );
  }
  if (now < T.eyeOut) {
    return <Stage>{hqNode}</Stage>;
  }
  if (now < T.eyeOut + EYE_DUR) {
    return (
      <Stage>
        <EyeOut now={now} start={T.eyeOut} dur={EYE_DUR} eye={circleOnScreen(HQ_KEYS, now, HQ_EYES.left, HQ_W)} inside={hqNode} outside={outside} />
      </Stage>
    );
  }
  return <Stage>{outside}</Stage>;
};

export const S1_SFX: SfxCue[] = [
  { at: 0.15, name: "whoosh-soft" },
  { at: 0.75, name: "clock-tick", len: 0.9 },
  { at: T.minutes + 0.02, name: "slam" },
  { at: T.task - 0.05, name: "pop" },
  { at: T.task + 0.15, name: "pop-small" },
  { at: 2.75, name: "whoosh-soft" },
  { at: T.tiktok, name: "notification" },
  { at: T.tiktok + 0.15, name: "pop-small" },
  { at: T.dive, name: "whoosh" },
  { at: T.dive + 0.15, name: "neuron-zap" },
  { at: T.dive + 0.4, name: "siren-synth", len: 1.6 },
  { at: T.kill - 0.45, name: "pop" },
  { at: T.eyeOut, name: "whoosh-soft" },
  { at: T.desk, name: "click" },
  { at: T.huge, name: "swipe" },
  { at: T.important, name: "pop-small" },
  { at: T.hour - 0.2, name: "clock-tick", len: 0.8 },
  { at: T.hour + 0.2, name: "slam" },
  { at: T.icons + 0.2, name: "click" },
  { at: T.icons + 0.8, name: "click" },
  { at: 15.4, name: "whoosh-soft" },
  { at: T.third, name: "pop" },
  { at: T.classmate + 0.3, name: "notification" },
  { at: T.feeling + 0.3, name: "whoosh-soft" },
  { at: T.voice, name: "pop-small" },
  { at: T.lazy, name: "pop" },
  { at: T.guilt, name: "rumble-synth", len: 1.5 },
  { at: T.swear, name: "swipe" },
  { at: T.five, name: "pop" },
  { at: T.five + 0.5, name: "marker" },
  { at: T.tenth, name: "slam" },
  { at: 28.3, name: "whoosh-soft" },
];
