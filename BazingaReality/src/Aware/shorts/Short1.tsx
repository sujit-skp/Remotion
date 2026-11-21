// Short 1 — "The ten-second room scan" as ONE continuous scene (Story 07 Shorts v3 way). The set is built FOR the vertical
// frame: a two-floor cutaway apartment — upstairs the hallway with the flickering bulb (Bazi presents there); downstairs the
// front door (Ethan, then Mark right behind him), Kevin the host, a guest by the snack table with the guacamole.
// Ethan's radar dish locks onto each thing on its word; the twist pulls back to Mark, who only noticed the guacamole.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey } from "../../WhenYouDie/lib/camera";
import { Ethan, Guest, Kevin, Mark, PAL } from "../lib/cast";
import { TargetRing } from "../lib/panels";
import { Bowl, O, Table, Window } from "../lib/places";
import { Dish } from "../part7/ch7";
import data from "./vo1.json";
import { Bubble, END_TAG, K, OnFloor, SH, ShortShell, Stamp, SW, Word, headAt, makeBazi, makeCam, makeWords, World } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const T = {
  whole: W.at("read a whole party"),
  ten: W.at("ten seconds"),
  stop: W.at("But why can't you ever stop"),
  walks: W.at("Ethan walks in"),
  two: W.at("Two seconds"),
  host: W.at("the host smiles"),
  eyes: W.at("but not his eyes"),
  five: W.at("Five seconds"),
  bulb: W.at("a bulb flickering"),
  eight: W.at("Eight seconds"),
  pauses: W.at("someone pauses"),
  great: W.at("work's going great"),
  chest: W.at("His chest tightens"),
  nothing: W.at("Nothing here is dangerous"),
  filter: W.at("His brain's filter"),
  allIn: W.at("lets it all in"),
  friend: W.at("And his friend"),
  behind: W.at("right behind him"),
  guac: W.at("He only noticed"),
  guacWord: W.at("guacamole"),
};
export const S1_END = W.last + END_TAG;
const Bazi = makeBazi(WORDS);

// ---------- the set (world 1080 × 1920)
const UP = 860; // upstairs floor
const DOWN = 1500; // living-room floor
const CEIL_UP = 300;
const CEIL_DOWN = 900;
const BULB = { x: 250, y: 470 };
const X = { mark: 125, ethan: 325, kevin: 545, guest: 715, table: 860, bazi: 470 };
const BOWL_Y = DOWN - 250 * (K / 1.5) - 2;
const ethanHead = headAt(X.ethan, DOWN);
const kevinHead = headAt(X.kevin, DOWN);
const guestHead = headAt(X.guest, DOWN);
const DISH = { x: X.ethan + 22, y: ethanHead.y - 110 };

const KEYS: readonly CamKey[] = [
  [0, 1, 540, 960], // the whole apartment in one frame
  [T.stop + 0.6, 1, 540, 960],
  [T.walks + 0.2, 2.1, 300, 1220], // the front door: Ethan walks in
  [T.two - 0.1, 2.1, 300, 1220],
  [T.two + 0.5, 2.4, 470, 1170], // the host's smile
  [T.eyes + 0.7, 2.4, 470, 1170],
  [T.five + 0.4, 2.0, 380, 600], // up the stairwell to the hallway bulb (Bazi beside it)
  [T.bulb + 1.2, 2.0, 380, 600],
  [T.eight + 0.4, 2.2, 690, 1200], // the guest by the snacks
  [T.great + 0.7, 2.2, 690, 1200],
  [T.chest - 0.1, 2.6, X.ethan, 1250], // Ethan's chest
  [T.nothing + 0.2, 2.6, X.ethan, 1250],
  [T.filter, 1.25, 520, 1050], // everything at once: the radar locks on all of it
  [T.allIn + 0.5, 1.25, 520, 1050],
  [T.friend + 0.3, 2.2, 260, 1220], // Mark, right behind him
  [T.guac + 0.2, 2.2, 260, 1220],
  [T.guacWord + 0.6, 1, 540, 960], // pull back: the whole room again
  [S1_END, 1.05, 520, 1000],
];
const { cam } = makeCam(KEYS);

const FlickerBulb: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = Math.round(now * 30);
  const dim = f % 23 < 3 || f % 61 < 2;
  return (
    <g {...O}>
      <path d={`M ${BULB.x} ${CEIL_UP} L ${BULB.x} ${BULB.y - 30}`} />
      <rect x={BULB.x - 11} y={BULB.y - 34} width={22} height={16} rx={3} fill="#8d949c" />
      {!dim && <circle cx={BULB.x} cy={BULB.y} r={56} fill="#fff3b0" opacity={0.5} stroke="none" />}
      <circle cx={BULB.x} cy={BULB.y} r={20} fill={dim ? "#cfc8ae" : "#ffe58a"} />
    </g>
  );
};

// the front door, open (the doorway shows the dark landing)
const Door: React.FC = () => (
  <g {...O}>
    <rect x={40} y={DOWN - 400} width={200} height={400} fill="#3a3550" />
    <rect x={30} y={DOWN - 410} width={220} height={14} fill={PAL.paper} />
    <path d={`M 240 ${DOWN - 400} L 300 ${DOWN - 380} L 300 ${DOWN - 20} L 240 ${DOWN}`} fill="#b07a4f" />
    <circle cx={288} cy={DOWN - 200} r={6} fill={PAL.mustard} />
  </g>
);

/** A dashed lock-on line from Ethan's dish to a target (world coords), drawn in over 0.3 s. */
const Lock: React.FC<{ readonly to: { readonly x: number; readonly y: number }; readonly p: number }> = ({ to, p }) => {
  if (p <= 0.01) return null;
  const x = DISH.x + (to.x - DISH.x) * Math.min(1, p);
  const y = DISH.y - 30 + (to.y - DISH.y + 30) * Math.min(1, p);
  return <path d={`M ${DISH.x} ${DISH.y - 30} L ${x} ${y}`} stroke={PAL.coral} strokeWidth={4} strokeDasharray="10 9" fill="none" opacity={0.9} />;
};

export const Short1: React.FC = () => (
  <ShortShell voice="audio/aw-short1.wav" cues={S1_SFX} bg="#2f3a5c">
    {(now) => {
      const c = cam(now);
      const walk = ramp(now, T.walks - 0.1, T.walks + 0.9);
      const ex = 150 + (X.ethan - 150) * walk;
      const markIn = ramp(now, T.walks + 0.6, T.walks + 1.4);
      const mx = 40 + (X.mark - 40) * markIn;
      const tight = now >= T.chest;
      const aim =
        now < T.two ? Math.sin(now * 2.4) * 30 : now < T.five ? 40 : now < T.eight ? -40 : now < T.chest ? 55 : now < T.filter ? Math.sin(now * 5) * 12 : Math.sin(now * 6) * 45;
      // which things the radar is locked on (a target ring + a dashed line from the dish)
      const all = now >= T.filter + 0.2 && now < T.friend;
      const onHost = (now >= T.two + 0.3 && now < T.five) || all;
      const onBulb = (now >= T.five + 0.3 && now < T.eight) || all;
      const onGuest = (now >= T.eight + 0.3 && now < T.chest) || all;
      const pl = (on: boolean, t: number) => (on ? ramp(now, t, t + 0.35) : 0);
      const knot = tight && now < T.friend ? 0.6 + 0.4 * Math.abs(Math.sin(now * 5)) : 0;
      const markThink = popAt(now, T.guac);
      return (
        <>
          <World c={c}>
            {/* night sky + roof */}
            <rect x={0} y={0} width={SW} height={SH} fill="#2f3a5c" />
            {[120, 330, 760, 960].map((x, k) => (
              <circle key={x} cx={x} cy={60 + (k % 2) * 50} r={4} fill="#fff6d8" />
            ))}
            <path d={`M 0 ${CEIL_UP} L 540 150 L 1080 ${CEIL_UP} Z`} fill="#b5654a" {...O} />
            {/* upstairs hallway */}
            <rect x={0} y={CEIL_UP} width={SW} height={UP - CEIL_UP} fill="#f6e7c8" />
            <Window x={640} y={420} w={220} h={250} sky="#3f4f7a" />
            <FlickerBulb now={now} />
            <rect x={0} y={UP} width={SW} height={CEIL_DOWN - UP} fill="#a9744f" {...O} />
            {/* downstairs living room */}
            <rect x={0} y={CEIL_DOWN} width={SW} height={DOWN - CEIL_DOWN} fill="#fde2cf" {...O} />
            <rect x={0} y={DOWN} width={SW} height={SH - DOWN} fill="#c99a6b" {...O} />
            <ellipse cx={560} cy={DOWN + 60} rx={380} ry={40} fill="#e9c46a" opacity={0.7} {...O} />
            <Door />
            <OnFloor x={X.table} floor={DOWN}>
              <Table x={X.table} top={905 - 250} w={300} c={PAL.wood} cloth={PAL.paper} />
            </OnFloor>
            <Bowl x={X.table - 40} y={BOWL_Y} food="#8bbf5a" />
            <Bowl x={X.table + 50} y={BOWL_Y} c={PAL.mustard} food="#f2c14e" />
            {/* people */}
            <Bazi now={now} x={X.bazi} y={UP} scale={0.56} mood={now >= T.five && now < T.eight ? "surprised" : "happy"} pose="free" leftArm={30} rightArm={60} pointer="up" facing={-1} />
            <Kevin x={X.kevin} y={DOWN} scale={K} facing={-1} expression="happy" leftArm={16} rightArm={16} />
            <Guest n={1} x={X.guest} y={DOWN} scale={K} facing={-1} expression={now >= T.pauses && now < T.great ? "neutral" : "happy"} leftArm={14} rightArm={30} />
            {markIn > 0 && <Mark x={mx} y={DOWN} scale={K} facing={1} walkPhase={markIn < 1 ? now * 6 : undefined} expression="happy" leftArm={14} rightArm={14} />}
            <Ethan x={ex} y={DOWN} scale={K} facing={1} coat walkPhase={walk > 0 && walk < 1 ? now * 6 : undefined} expression={tight ? "worried" : "neutral"} sweat={tight ? 1 : 0} leftArm={14} rightArm={14} />
            {/* the dish on Ethan's head */}
            <path d={`M ${ex + 10} ${ethanHead.y - 60} L ${ex + 22} ${ethanHead.y - 110}`} stroke={PAL.ink} strokeWidth={4} strokeLinecap="round" />
            <Dish x={ex + 22} y={ethanHead.y - 110} aim={aim} s={0.75} stem={false} />
            {/* the knot in his chest */}
            {knot > 0 && <circle cx={X.ethan} cy={DOWN - 230 * K} r={18 + 10 * knot} fill={PAL.bad} opacity={0.55 * knot} stroke="none" />}
            {/* lock-ons */}
            <Lock to={{ x: kevinHead.x, y: kevinHead.y }} p={pl(onHost, all ? T.filter + 0.2 : T.two + 0.3)} />
            <Lock to={BULB} p={pl(onBulb, all ? T.filter + 0.3 : T.five + 0.3)} />
            <Lock to={{ x: guestHead.x, y: guestHead.y }} p={pl(onGuest, all ? T.filter + 0.4 : T.eight + 0.3)} />
            <TargetRing x={kevinHead.x} y={kevinHead.y + 6} r={78} p={pl(onHost, all ? T.filter + 0.2 : T.two + 0.3)} spin={now * 40} />
            <TargetRing x={BULB.x} y={BULB.y} r={62} p={pl(onBulb, all ? T.filter + 0.3 : T.five + 0.3)} spin={now * 40} />
            <TargetRing x={guestHead.x} y={guestHead.y + 6} r={78} p={pl(onGuest, all ? T.filter + 0.4 : T.eight + 0.3)} spin={now * 40} />
            {/* the guest's line (a beat late) */}
            {now >= T.great - 0.15 && now < T.chest + 0.2 && (
              <Bubble x={720} y={guestHead.y - 170} tx={guestHead.x + 10} ty={guestHead.y - 70} t="Work's going great." s={popAt(now, T.great - 0.15)} w={330} size={30} />
            )}
            {/* Mark's thought: the guacamole */}
            {markThink > 0.01 && (
              <g transform={`translate(${X.mark + 90} ${headAt(X.mark, DOWN).y - 190}) scale(${Math.min(1, markThink)})`} opacity={Math.min(1, markThink * 1.5)}>
                <circle cx={-70} cy={120} r={10} fill="#fff" {...O} />
                <circle cx={-50} cy={92} r={15} fill="#fff" {...O} />
                <ellipse cx={30} cy={0} rx={110} ry={74} fill="#fff" {...O} strokeWidth={3} />
                <Bowl x={30} y={22} food="#8bbf5a" />
              </g>
            )}
          </World>

          {/* key words, top band */}
          {now < T.walks - 0.2 && <Stamp y={220} t="10 SECONDS" s={popAt(now, T.ten)} size={96} color={PAL.blue} />}
          {now >= T.two && now < T.five - 0.1 && <Stamp y={210} t={now >= T.eyes ? "FAKE SMILE" : "2 s"} s={popAt(now, now >= T.eyes ? T.eyes : T.two)} size={100} />}
          {now >= T.five && now < T.eight - 0.1 && <Stamp y={210} t="5 s" s={popAt(now, T.five)} size={110} />}
          {now >= T.eight && now < T.chest - 0.1 && <Stamp y={210} t={now >= T.pauses + 0.4 ? "A PAUSE" : "8 s"} s={popAt(now, now >= T.pauses + 0.4 ? T.pauses + 0.4 : T.eight)} size={100} />}
          {now >= T.nothing && now < T.filter - 0.1 && <Stamp y={210} t="NO DANGER" s={popAt(now, T.nothing)} size={96} color={PAL.blue} />}
          {now >= T.filter && now < T.friend - 0.1 && <Stamp y={210} t="FILTER: OPEN" s={popAt(now, T.filter + 0.3)} size={90} />}
          {now >= T.guacWord && <Stamp y={210} t="GUACAMOLE" s={popAt(now, T.guacWord)} size={96} color={PAL.teal} rot={4} />}
        </>
      );
    }}
  </ShortShell>
);

export const S1_SFX: SfxCue[] = [
  { at: 0.1, name: "whoosh-soft" },
  { at: T.ten, name: "ding" },
  { at: T.stop + 0.6, name: "whoosh" },
  { at: T.walks, name: "footsteps", len: 1.0 },
  { at: T.two + 0.3, name: "pop-small" },
  { at: T.eyes, name: "pop" },
  { at: T.five, name: "whoosh-soft" },
  { at: T.five + 0.3, name: "pop-small" },
  { at: T.eight, name: "whoosh-soft" },
  { at: T.eight + 0.3, name: "pop-small" },
  { at: T.great - 0.15, name: "pop" },
  { at: T.chest, name: "heartbeat", gain: 0.5 },
  { at: T.nothing, name: "click" },
  { at: T.filter, name: "whoosh" },
  { at: T.filter + 0.3, name: "pop-small" },
  { at: T.friend + 0.2, name: "whoosh-soft" },
  { at: T.guac, name: "pop" },
  { at: T.guacWord, name: "ding" },
];
