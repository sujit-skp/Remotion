// Story 17.1 · ACT 2 = PART 2 ("Four minutes pass." → "Except it does not.")
// Claude, 2026-12-20. Part 1 ends in the Jan 2 desk room; this part opens on the same frame (lead layer = act1 Desk).
//  A  HOME (desk room + kitchen, one 3400 world): +4 MIN; Flow s5 (+ clip) in the frame; the bouncing leg; he walks to
//     the kitchen (camera follows), the fridge opens on the mustard jar, Flow s6 in the kitchen frame, 6 SEC; back to
//     the desk; cloud of desktop folders → camera pushes in on his head → DIVE →
//  B  HEAD — the pink brain paces like a trapped raccoon ("SOMETHING'S WRONG!"); the dark bulb ?, the silent bell ?,
//     the empty "next hit" tray ? → PULL BACK out of his head →
//  A2 HOME — 4:00 PM: phone out of the drawer, both apps back, "JUST ONE WORK MESSAGE…"; 6:00 PM, dusk: Flow s7 (the
//     pressure-washed driveway clip) in the frame; the host: NOT A CHARACTER FLAW · A NEUROCHEMICAL TRAP · THE BIGGEST
//     MYTH → DIVE into the wall frame →
//  C  LAB, McGILL 1954 — Olds + Milner (name tags only: no free photo exists), the rat with its electrode cap, the
//     lever, the stimulator; MEDIAL FOREBRAIN BUNDLE · DOPAMINE HIGHWAY; pulses; UP TO 2,000 PRESSES / HOUR; food ✗
//     water ✗ pups; the electrified grid; collapsed; textbook PLEASURE CENTER; BLISS?; "Except it does not." → strike.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT1_END, Desk as Desk1 } from "./act1";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { StatCard, cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, INK, NameTag, O, PAL, Phone, Toon } from "./lib/cast";
import { Cloud, DayChip, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { AppIcon, DESK, DeskBack, DeskFront, FEET, Notebook } from "./lib/sets1";
import { FridgeGlow, HEADROOM, HOME_W, HeadRoom, KIT, Kitchen, LAB, LabBack, Rat, Textbook } from "./lib/sets2";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT1_END;
export const T2 = {
  four: at("Four minutes pass", a0),
  stares: at("Ethan stares at the wall", a0),
  leg: at("His leg starts bouncing", a0),
  kitchen: at("He walks to the kitchen", a0),
  fridge: at("opens the refrigerator", a0),
  mustard: at("stares at a jar of mustard", a0),
  six: at("for six seconds", a0),
  closes: at("closes the fridge", a0),
  back: at("walks back to his desk", a0),
  urge: at("overwhelming urge", a0),
  folders: at("reorganize his desktop folders", a0),
  inside: at("Inside his head", a0),
  pacing: at("pacing back and forth", a0),
  raccoon: at("like a trapped raccoon", a0),
  screaming: at("screaming that something", a0),
  flashing: at("Why is nothing flashing", a0),
  chiming: at("Why is nothing chiming", a0),
  hit: at("Where is the next hit", a0),
  fourPm: at("By four o'clock that afternoon", a0),
  reinstalled: at("reinstalled both apps", a0),
  convinced: at("convinced himself", a0),
  oneMsg: at("check one message for work", a0),
  twoHours: at("Two hours later", a0),
  wash: at("pressure-wash a driveway", a0),
  fourK: at("in four-K resolution", a0),
  failure: at("was not a failure of character", a0),
  trap: at("measurable neurochemical trap", a0),
  escape: at("And to escape it", a0),
  myth: at("the biggest myth", a0),
  y1954: at("In nineteen fifty-four", a0),
  olds: at("James Olds", a0),
  milner: at("Peter Milner", a0),
  famous: at("one of the most famous experiments", a0),
  placed: at("They placed tiny electrodes", a0),
  mfb: at("medial forebrain bundle", a0),
  highway: at("major highway for dopamine", a0),
  connected: at("connected that electrode to a lever", a0),
  every: at("Every time the rat pressed the lever", a0),
  pulse: at("tiny electrical pulse", a0),
  stunned: at("What happened next stunned", a0),
  notJust: at("did not just press the lever", a0),
  twoK: at("two thousand times an hour", a0),
  food: at("They ignored food", a0),
  water: at("They ignored water", a0),
  pups: at("Female rats ignored", a0),
  grids: at("crossed electrified floor grids", a0),
  collapsed: at("collapsed from physical exhaustion", a0),
  decades: at("For decades", a0),
  pleasureC: at("pleasure center", a0),
  obvious: at("It seemed obvious", a0),
  starve: at("If an animal will starve itself", a0),
  bliss: at("pure overwhelming bliss", a0),
  except: at("Except it does not", a0),
};
export const ACT2_END = mid("Except it does not", "Fast forward to the late", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = { from: T2.inside - 0.45, to: T2.inside + 0.45 }; // dive into his head
const R1 = { from: T2.fourPm - 0.45, to: T2.fourPm + 0.45 }; // pull back out of his head
const D2 = { from: T2.y1954 - 0.5, to: T2.y1954 + 0.45 }; // dive into the wall frame → 1954

// ================================================================== A · HOME (desk room + kitchen)
const CHAIR = DESK.chairX;
const SEAT_HEAD = { x: CHAIR, y: FEET - CAST_S * (270 - 42) } as const;
const STAND = T2.kitchen - 0.05;
const ARRIVE = T2.fridge + 0.05;
const LEAVE = T2.back;
const SIT_BACK = T2.urge - 0.15;
const HOME_KEYS: readonly CamKey[] = [
  [a0, 1, 960, 540],
  [STAND + 0.1, 1, 960, 540],
  [ARRIVE, 1, 2440, 540],
  [LEAVE, 1, 2440, 540],
  [SIT_BACK - 0.1, 1, 960, 540],
  [D1.from - 0.5, 1, 960, 540],
  [D1.from, 1.8, SEAT_HEAD.x, SEAT_HEAD.y],
];
const HOME2_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const FRAME = { kind: "rect" as const, x: DESK.frame.x, y: DESK.frame.y, w: DESK.frame.w, h: DESK.frame.h, rx: 12 };
const CLOUD = { x: 330, y: 200, w: 400, h: 230 } as const;
const APPS = [{ x: 720, y: 560 }, { x: 850, y: 560 }] as const;

/** Ethan in the home world at voice time `now` (seated at the desk, walking, or standing at the fridge). */
const EthanHome: React.FC<{ readonly now: number; readonly phone: boolean }> = ({ now, phone }) => {
  const away = now > STAND && now < SIT_BACK;
  if (!away) {
    const bounce = now > T2.leg && now < T2.kitchen ? Math.abs(Math.sin((now - T2.leg) * 14)) * 7 : 0;
    return (
      <g>
        <Ethan
          x={CHAIR}
          y={FEET}
          scale={CAST_S}
          facing={1}
          sitting
          expression={now > T2.urge && now < T2.inside ? "worried" : now > T2.twoHours ? "neutral" : now > T2.stares ? "neutral" : "happy"}
          rightArm={phone ? undefined : -50}
          leftArm={phone ? undefined : 20}
          hold={phone ? <Phone x={0} y={0} s={1} glow={1} /> : undefined}
        />
        {bounce > 0.5 && (
          <L kind="overlay">
            <g transform={`translate(0 ${-bounce})`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round">
              <path d={`M ${CHAIR + 150} ${FEET - 190} l 22 -10 M ${CHAIR + 156} ${FEET - 160} l 26 -4`} />
            </g>
          </L>
        )}
      </g>
    );
  }
  const goingOut = now < ARRIVE + 0.1;
  const w = goingOut ? walk(now, STAND + 0.05, ARRIVE, CHAIR, KIT.ethanX) : walk(now, LEAVE, SIT_BACK - 0.05, KIT.ethanX, CHAIR);
  const facing = goingOut || now < LEAVE ? 1 : -1;
  return <Ethan x={w.x} y={FEET} scale={CAST_S} facing={facing} walkPhase={w.walkPhase} expression={now > T2.mustard && now < T2.closes ? "neutral" : "neutral"} />;
};

const Home: React.FC<{ readonly now: number }> = ({ now }) => {
  const fridge = ease(now, T2.fridge - 0.05, T2.fridge + 0.4) * (1 - ease(now, T2.closes, T2.closes + 0.4));
  const lead = 1 - ease(now, a0, a0 + 0.5);
  return (
    <>
      <SafeShot now={now} keys={HOME_KEYS} worldW={HOME_W} shot="rd-home">
        <DeskBack />
        <Kitchen open={fridge} />
        <g opacity={1 - ease(now, T2.four, T2.four + 0.4)}>
          <FlowPic n={4} now={now} at={-100} shape={FRAME} clip={false} />
        </g>
        {now > T2.four && (
          <g opacity={ease(now, T2.four, T2.four + 0.4)}>
            <FlowPic n={5} now={now} at={T2.four + 0.2} shape={FRAME} />
          </g>
        )}
        <FlowPic n={6} now={now} at={-100} shape={{ kind: "rect", x: KIT.frame.x, y: KIT.frame.y, w: KIT.frame.w, h: KIT.frame.h, rx: 12 }} clip={false} />
        <FridgeGlow open={fridge} />
        <EthanHome now={now} phone={false} />
        <DeskFront drawerOpen={0} />
        <Notebook x={860} y={DESK.top + 2} p={1} />
        <Cloud x={CLOUD.x} y={CLOUD.y} w={CLOUD.w} h={CLOUD.h} p={box(now, T2.urge + 0.5, D1.from - 0.75)} from={{ x: SEAT_HEAD.x - 20, y: SEAT_HEAD.y - 100 }}>
          {[0, 1, 2].map((i) => {
            const k = (now - T2.folders) * 2.2 + i * 2.1;
            const x = CLOUD.x - 110 + ((Math.floor(k) + i) % 3) * 110 + (k % 1) * 10;
            return (
              <g key={i} transform={`translate(${x} ${CLOUD.y - 10 + (i % 2) * 14})`} {...O} strokeWidth={2.4}>
                <path d="M -46 -30 L -14 -30 L -4 -20 L 46 -20 L 46 34 L -46 34 Z" fill={["#ffd35c", "#8ec5ff", "#ff9fc6"][i]} />
              </g>
            );
          })}
        </Cloud>
      </SafeShot>
      {lead > 0.01 && (
        <g opacity={lead}>
          <Desk1 now={a0} />
        </g>
      )}
      <Screen>
        <DayChip t="+ 4 MIN" p={box(now, T2.four + 0.1, T2.kitchen - 0.3)} />
        <DayChip t={`STARING: ${Math.min(6, Math.max(0, Math.floor((now - T2.mustard) / ((T2.closes - T2.mustard) / 6))))} SEC`} p={box(now, T2.mustard, T2.closes + 0.2)} x={1300} />
        <Pill x={960} y={1000} t="THE URGE" p={box(now, T2.urge + 0.1, D1.from - 0.4)} size={42} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== B · HEAD (control room)
const HEAD_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const brainX = (now: number) => 960 + 330 * Math.sin((now - D1.to) * 1.3);
const Head: React.FC<{ readonly now: number }> = ({ now }) => {
  const q = [box(now, T2.flashing + 0.2), box(now, T2.chiming + 0.2), box(now, T2.hit + 0.2)];
  const x = brainX(now);
  const dir = Math.cos((now - D1.to) * 1.3) >= 0 ? 1 : -1;
  const mask = ease(now, T2.raccoon, T2.raccoon + 0.3);
  return (
    <>
      <SafeShot now={now} keys={HEAD_KEYS} worldW={1920} shot="rd-head">
        <HeadRoom q={q} />
        <g transform={`translate(${x} 0) scale(${dir} 1) translate(${-x} 0)`}>
          <Brain x={x} y={HEADROOM.floor} scale={1.55} mood={now > T2.screaming ? "scared" : "worried"} walkPhase={(now - D1.to) * 9} leftArm={now > T2.screaming ? -120 : 20} rightArm={now > T2.screaming ? -120 : 20} />
          {/* raccoon mask band across the eyes */}
          {mask > 0.01 && (
            <L kind="cast">
              <path d={`M ${x - 62} ${HEADROOM.floor - 1.55 * 200} Q ${x} ${HEADROOM.floor - 1.55 * 214} ${x + 62} ${HEADROOM.floor - 1.55 * 200} L ${x + 58} ${HEADROOM.floor - 1.55 * 182} Q ${x} ${HEADROOM.floor - 1.55 * 190} ${x - 58} ${HEADROOM.floor - 1.55 * 182} Z`} fill={INK} opacity={0.55 * mask} />
            </L>
          )}
        </g>
        <Speech x={x > 960 ? x - 430 : x + 430} y={600} lines={["SOMETHING'S", "TERRIBLY WRONG!"]} tx={x > 960 ? x - 150 : x + 150} ty={HEADROOM.floor - 1.55 * 240} p={box(now, T2.screaming + 0.2, T2.flashing - 0.1)} size={40} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="A TRAPPED RACCOON" p={box(now, T2.raccoon + 0.1, T2.screaming)} size={42} />
        <Pill x={960} y={1000} t={now < T2.chiming ? "NOTHING FLASHING?" : now < T2.hit ? "NOTHING CHIMING?" : "WHERE'S THE NEXT HIT?"} p={box(now, T2.flashing + 0.1, R1.from)} size={42} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== A2 · HOME, 4 PM → 6 PM
const PHONE_DRAWER = { x: DESK.drawer.x + 100, y: DESK.drawer.y + 20 } as const;
const PHONE_SEAT = { x: CHAIR, y: FEET + CAST_S * (70 - 218) } as const;
const HOST_X = 1590;
const Home2: React.FC<{ readonly now: number }> = ({ now }) => {
  const fly = ease(now, R1.to + 0.5, R1.to + 1.2);
  const drawer = ease(now, R1.to + 0.2, R1.to + 0.5) * (1 - ease(now, R1.to + 1.2, R1.to + 1.5));
  const dusk = ease(now, T2.twoHours, T2.twoHours + 1.0);
  const wash = ease(now, T2.wash - 0.6, T2.wash - 0.2);
  const hostO = ease(now, T2.failure - 0.3, T2.failure + 0.2);
  return (
    <>
      <SafeShot now={now} keys={HOME2_KEYS} worldW={HOME_W} shot="rd-home2">
        <DeskBack />
        {/* dusk over the window */}
        {dusk > 0.01 && <rect x={DESK.win.x} y={DESK.win.y} width={DESK.win.w} height={DESK.win.h} rx={10} fill="#e07a5f" opacity={0.45 * dusk} />}
        <g opacity={1 - wash}>
          <FlowPic n={5} now={now} at={-100} shape={FRAME} clip={false} />
        </g>
        {wash > 0.01 && (
          <g opacity={wash}>
            <FlowPic n={7} now={now} at={T2.wash - 0.6} shape={FRAME} />
          </g>
        )}
        <EthanHome now={now} phone={fly >= 1} />
        <DeskFront drawerOpen={drawer} />
        <Notebook x={860} y={DESK.top + 2} p={1} />
        {fly > 0 && fly < 1 && (
          <L kind="props">
            <Phone x={lerp(PHONE_DRAWER.x, PHONE_SEAT.x, fly)} y={lerp(PHONE_DRAWER.y, PHONE_SEAT.y, fly) - Math.sin(fly * Math.PI) * 140} s={CAST_S * 0.6} rot={(1 - fly) * 200} glow={fly} />
          </L>
        )}
        {APPS.map((a, k) => (
          <AppIcon key={k} x={a.x} y={a.y} k={k as 0 | 1} s={pop(now, T2.reinstalled + 0.2 + k * 0.25) * (1 - ease(now, T2.oneMsg + 1.4, T2.oneMsg + 1.8))} o={1 - ease(now, T2.oneMsg + 1.4, T2.oneMsg + 1.8)} />
        ))}
        <Cloud x={CLOUD.x} y={CLOUD.y} w={CLOUD.w} h={CLOUD.h} p={box(now, T2.convinced - 0.1, T2.twoHours - 0.2)} from={{ x: SEAT_HEAD.x - 20, y: SEAT_HEAD.y - 100 }}>
          <T x={CLOUD.x} y={CLOUD.y - 20} t="JUST ONE" size={42} c={PAL.navy} />
          <T x={CLOUD.x} y={CLOUD.y + 34} t="WORK MESSAGE…" size={38} c={PAL.navy} />
        </Cloud>
        {hostO > 0.01 && <HostLive now={now} x={HOST_X} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T2.trap ? "thinking" : "happy"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <DayChip t="4:00 PM" p={box(now, R1.to, T2.twoHours)} />
        <DayChip t="6:00 PM" p={box(now, T2.twoHours + 0.1)} />
        <Pill x={880} y={1000} t="A STRANGER'S DRIVEWAY · IN 4K" p={box(now, T2.fourK, T2.failure - 0.1)} size={40} />
        <Pill x={880} y={1000} t="NOT A CHARACTER FLAW" p={box(now, T2.failure + 0.6, T2.trap - 0.2)} size={42} />
        <Pill x={880} y={1000} t="A NEUROCHEMICAL TRAP" p={box(now, T2.trap + 0.1, T2.myth - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={880} y={1000} t="THE BIGGEST MYTH →" p={box(now, T2.myth + 0.1, D2.from)} size={42} />
      </Screen>
    </>
  );
};

// ================================================================== C · LAB, McGILL 1954
const LAB_FRAME = { kind: "rect" as const, x: LAB.frame.x, y: LAB.frame.y, w: LAB.frame.w, h: LAB.frame.h, rx: 12 };
const RAT_Y = LAB.cage.y + LAB.cage.h - 30;
const RAT_HOME = 780;
const SCI = [{ x: 1560, name: "OLDS", first: "JAMES", tag: 300 }, { x: 1800, name: "MILNER", first: "PETER", tag: 300 }] as const;
/** Lever presses: slow from `every`, frantic from `notJust`; returns lever 0–1 and rear 0–1. */
const pressAt = (now: number) => {
  if (now < T2.every + 0.2 || now > T2.grids - 0.2) return { lever: 0, rear: 0 };
  const rate = now < T2.notJust ? 1.0 : 3.2;
  const ph = ((now - T2.every) * rate) % 1;
  const k = ph < 0.5 ? Math.sin(ph * Math.PI * 2) : 0;
  return { lever: Math.max(0, k), rear: 0.5 + 0.5 * Math.max(0, k) };
};
const ratX = (now: number) => (now < T2.grids ? RAT_HOME : lerp(RAT_HOME, LAB.cage.x + 210, ease(now, T2.grids + 0.3, T2.collapsed - 0.4)));
export const Lab: React.FC<{ readonly now: number }> = ({ now }) => {
  const pr = pressAt(now);
  const grid = ease(now, T2.grids, T2.grids + 0.3);
  const tired = ease(now, T2.collapsed - 0.2, T2.collapsed + 0.6);
  const wireGlow = ease(now, T2.connected, T2.connected + 0.4) * (1 - ease(now, T2.stunned, T2.stunned + 0.4));
  const shock = now > T2.stunned - 0.1 && now < T2.decades;
  const inset = box(now, T2.placed + 0.2, T2.connected - 0.2);
  const hostO = ease(now, T2.stunned - 0.3, T2.stunned + 0.2);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-lab">
        <LabBack grid={grid} pressed={pr.lever} dial={now * 0.8} />
        <FlowPic n={8} now={now} at={D2.to} shape={LAB_FRAME} />
        {/* the rat, its electrode cap and wire to the stimulator */}
        <Rat x={ratX(now)} y={RAT_Y} s={1.15} rear={pr.rear} tired={tired} wire={{ x: LAB.box.x - 60, y: LAB.box.y - 30 }} />
        {wireGlow > 0.01 && (
          <L kind="overlay">
            <path d={`M ${RAT_HOME + 70} ${RAT_Y - 120} Q ${(RAT_HOME + LAB.box.x) / 2} ${RAT_Y - 260} ${LAB.box.x - 60} ${LAB.box.y - 30}`} fill="none" stroke="#ffd23f" strokeWidth={9} opacity={0.8 * wireGlow} />
          </L>
        )}
        {/* a pulse on every press */}
        {pr.lever > 0.6 && (
          <L kind="overlay">
            {[0, 1, 2, 3, 4].map((i) => {
              const a = (i / 5) * Math.PI * 2;
              return <path key={i} d={`M ${RAT_HOME + 70 + Math.cos(a) * 30} ${RAT_Y - 140 + Math.sin(a) * 30} l ${Math.cos(a) * 26} ${Math.sin(a) * 26}`} stroke="#ffb800" strokeWidth={6} strokeLinecap="round" />;
            })}
          </L>
        )}
        {/* the electrified grid */}
        {grid > 0.01 && now < T2.decades && (
          <L kind="overlay">
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = LAB.cage.x + 80 + i * 120 + ((now * 90) % 40);
              return <path key={i} d={`M ${x} ${RAT_Y + 26} l 10 -18 l -12 0 l 10 -18`} fill="none" stroke="#ff8a1e" strokeWidth={4} strokeLinecap="round" opacity={grid} />;
            })}
          </L>
        )}
        {/* food ✗, water ✗ */}
        {now > T2.food + 0.1 && now < T2.decades && <Mark x={LAB.cage.x + 205} y={LAB.cage.y + LAB.cage.h - 110} kind="cross" r={34 * Math.min(1, pop(now, T2.food + 0.1))} />}
        {now > T2.water + 0.1 && now < T2.decades && <Mark x={LAB.cage.x + 330} y={LAB.cage.y + 40} kind="cross" r={34 * Math.min(1, pop(now, T2.water + 0.1))} />}
        {/* bliss? hearts over the rat */}
        {now > T2.starve && now < T2.except + 0.4 && (
          <L kind="overlay">
            {[0, 1, 2].map((i) => {
              const k = ((now - T2.starve) * 0.6 + i / 3) % 1;
              const x = ratX(now) + 40 + (i - 1) * 50;
              const y = RAT_Y - 170 - k * 120;
              return <path key={i} d={`M ${x} ${y + 12} C ${x - 22} ${y - 4} ${x - 12} ${y - 24} ${x} ${y - 12} C ${x + 12} ${y - 24} ${x + 22} ${y - 4} ${x} ${y + 12} Z`} fill="#ff6f91" stroke={INK} strokeWidth={2} opacity={(1 - k) * (1 - ease(now, T2.except, T2.except + 0.4))} />;
            })}
          </L>
        )}
        {/* Olds and Milner (no likeness: plain figures + name tags) */}
        <Toon
          x={SCI[0].x}
          y={FEET}
          scale={1.6}
          body="shirt"
          labcoat
          color="#6b8fb8"
          trousers="#3d405b"
          hair="swoop"
          hairColor="#3a2a20"
          headShape="oval"
          facing={-1}
          expression={shock ? "shock" : "neutral"}
          crossedArms
        />
        <Toon x={SCI[1].x} y={FEET} scale={1.6} body="shirt" labcoat color="#a37b5a" trousers="#4a4e69" hair="short" hairColor="#6b5a4a" glasses headShape="square" facing={-1} expression={shock ? "shock" : "happy"} />
        {SCI.map((s, i) => (now > (i ? T2.milner : T2.olds) - 0.1 && now < T2.placed + 2 ? <NameTag key={s.name} x={s.x} y={s.tag} name={s.name} sub={s.first} /> : null))}
        {/* magnifier: the electrode in a region of the rat's brain */}
        {inset > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(560 250) scale(${Math.min(1.05, inset)})`} opacity={clamp01(inset * 1.6)}>
              <circle r={170} fill="#fffaf0" stroke={INK} strokeWidth={3} />
              <ellipse cx={-10} cy={20} rx={120} ry={80} fill="#f7b8cc" stroke={INK} strokeWidth={2.6} />
              <path d="M -90 40 Q -10 -10 90 20" fill="none" stroke={PAL.coral} strokeWidth={14} strokeLinecap="round" opacity={ease(now, T2.mfb, T2.mfb + 0.4)} />
              <path d="M 20 -150 L 20 0" stroke="#5b6070" strokeWidth={6} />
              <circle cx={20} cy={4} r={9} fill="#ffd23f" stroke={INK} strokeWidth={2} />
              <path d="M 130 120 L 200 190" stroke={INK} strokeWidth={14} strokeLinecap="round" />
            </g>
          </L>
        )}
        <StatCard now={now} at={T2.twoK + 0.1} x={600} y={250} count={2000} comma cap="PRESSES AN HOUR" sub="(up to)" w={560} out={T2.decades - 0.3} />
        <Textbook x={600} y={380} p={box(now, T2.decades + 0.2)} title="PLEASURE CENTER" strike={ease(now, T2.except + 0.1, T2.except + 0.5)} />
        {hostO > 0.01 && <HostLive now={now} x={150} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T2.except ? "wink" : now > T2.stunned ? "surprised" : "happy"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <DayChip t="1954 · McGILL UNIVERSITY" p={box(now, D2.to - 0.1, T2.placed - 0.2)} />
        <Pill x={960} y={70} t="MEDIAL FOREBRAIN BUNDLE" p={box(now, T2.mfb + 0.1, T2.highway)} size={42} />
        <Pill x={960} y={70} t="A HIGHWAY FOR DOPAMINE" p={box(now, T2.highway + 0.1, T2.connected)} size={42} fill="#fff2a8" />
        <Pill x={960} y={70} t="PRESS = ZAP" p={box(now, T2.pulse, T2.stunned)} size={42} />
        <Pill x={960} y={70} t="IGNORED THEIR OWN PUPS" p={box(now, T2.pups + 0.1, T2.grids)} size={42} />
        <Pill x={960} y={70} t="ACROSS AN ELECTRIFIED FLOOR" p={box(now, T2.grids + 0.2, T2.collapsed)} size={42} fill="#fff2a8" />
        <Pill x={960} y={70} t="UNTIL THEY COLLAPSED" p={box(now, T2.collapsed + 0.2, T2.decades)} size={42} />
        <Pill x={960} y={70} t="PURE BLISS?" p={box(now, T2.bliss, T2.except)} size={42} fill="#fff2a8" />
        <Pill x={960} y={70} t="EXCEPT… IT ISN'T" p={box(now, T2.except + 0.2)} size={44} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const headPortal = gateCircle(HOME_KEYS, D1.from, HOME_W, SEAT_HEAD.x, SEAT_HEAD.y, 54 * CAST_S);
const headPortalBack = gateCircle(HOME2_KEYS, R1.to, HOME_W, SEAT_HEAD.x, SEAT_HEAD.y, 54 * CAST_S);
const framePortal = gateRect(HOME2_KEYS, D2.from, HOME_W, DESK.frame.x - DESK.frame.w / 2, DESK.frame.y - DESK.frame.h / 2, DESK.frame.w, DESK.frame.h, 12);

export const ACT2_SCENES = [
  mkScene("rd-home", a0, D1.from, Home),
  crossScene("rd-dive-head2", D1.from, D1.to, { outer: Home, inner: Head, portal: headPortal, innerBg: "#f9c5d5" }),
  mkScene("rd-head", D1.to, R1.from, Head),
  crossScene("rd-pull-head2", R1.from, R1.to, { outer: Home2, inner: Head, portal: headPortalBack, reverse: true }),
  mkScene("rd-home2", R1.to, D2.from, Home2),
  crossScene("rd-dive-1954", D2.from, D2.to, { outer: Home2, inner: Lab, portal: framePortal }),
  mkScene("rd-lab", D2.to, ACT2_END, Lab),
];

export const ACT2_SFX: SfxCue[] = [
  cue(T2.four + 0.1, "clock-tick", 0.7),
  cue(T2.leg + 0.1, "knock", 0.5),
  cue(T2.kitchen, "footsteps", 0.6),
  cue(T2.fridge + 0.05, "creak", 0.5),
  cue(T2.mustard + 0.3, "clock-tick", 0.6),
  cue(T2.closes + 0.1, "slam", 0.35),
  cue(T2.back + 0.05, "footsteps", 0.6),
  cue(T2.urge + 0.5, "pop"),
  cue(D1.from + 0.05, "whoosh"),
  cue(T2.raccoon + 0.1, "squeak", 0.5),
  cue(T2.screaming + 0.2, "pop"),
  cue(T2.flashing + 0.2, "pop-small"),
  cue(T2.chiming + 0.2, "pop-small"),
  cue(T2.hit + 0.2, "pop-small"),
  cue(R1.from + 0.05, "whoosh-soft"),
  cue(R1.to + 0.2, "click"),
  cue(R1.to + 0.6, "whoosh-soft"),
  cue(T2.reinstalled + 0.2, "notification", 0.7),
  cue(T2.oneMsg + 0.1, "pop"),
  cue(T2.twoHours + 0.1, "clock-tick", 0.7),
  cue(T2.wash - 0.6, "splash", 0.45),
  cue(T2.fourK, "pop-small"),
  cue(T2.failure + 0.6, "pop"),
  cue(T2.trap + 0.1, "clank", 0.5),
  cue(T2.myth + 0.1, "pop-small"),
  cue(D2.from + 0.05, "whoosh"),
  cue(T2.olds, "pop-small"),
  cue(T2.milner, "pop-small"),
  cue(T2.placed + 0.2, "pop"),
  cue(T2.mfb + 0.1, "marker"),
  cue(T2.connected, "click"),
  cue(T2.every + 0.3, "neuron-zap", 0.6),
  cue(T2.stunned, "ding", 0.7),
  cue(T2.twoK + 0.1, "pop"),
  cue(T2.food + 0.1, "marker"),
  cue(T2.water + 0.1, "marker"),
  cue(T2.pups + 0.1, "pop-small"),
  cue(T2.grids + 0.2, "neuron-zap", 0.5),
  cue(T2.collapsed + 0.2, "power-down", 0.6),
  cue(T2.decades + 0.2, "swipe"),
  cue(T2.bliss, "sparkle-twinkle", 0.6),
  cue(T2.except + 0.1, "marker"),
];
