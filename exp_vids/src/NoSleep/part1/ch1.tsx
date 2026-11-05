// Story 10 · Part 1 after the hook: Ch 1 "Hour 0–24, the drunk brain", from "Every thought, every step…" to
// "…how fast it's crashing." (HOOK_END → T.sunrise; Part 1 itself ends at PART1_END = in the pause after
// "…over the limit.", Part 2 picks up the same car scene). Script: Stories/10 …/script-beats.md (CHAPTER 1).
//  A  HEAD ROOM (dive in through Ethan's head): Brain in a hard hat feeds energy cubes to the furnace → ADENOSINE puffs
//     out of the chimney → they fill the tank → puffs click into the ceiling keyholes (RECEPTORS) and each lamp dims
//     (WAKE SIGNAL DOWN) → wide: "= SLEEPINESS", hand caption "sleep pressure"; the clock runs 0 → 14 h.
//  B  KITCHEN, 9 PM (out through his head): DEADLINE, a double espresso; the cup's tag flips ENERGY → DISGUISE.
//  C  HEAD ROOM again: orange CAFFEINE plugs knock the puffs out of the keyholes, lamps bright; puffs bounce off
//     (SLEEP SIGNAL BLOCKED) → the tank keeps filling and cracks → plugs drop out, the tank empties into the
//     keyholes at once, every lamp dims (ALL AT ONCE).
//  D  DESK, 11 PM (out through his head): Ethan keeps working; HOW BAD IS ONE NIGHT? → through the laptop screen into…
//  E  THE LAB, 1997 · SOUTH AUSTRALIA: Dawson + Reid (name tags; no free photos), NO SLEEP vs ALCOHOL stations, the
//     NATURE card (40 volunteers), session 1 (28 h, clock spins 8 AM → noon), session 2 (BAC meter → 0.10 %), the tracking
//     test on both monitors → the side-by-side chart (schematic): 17 h ≈ 0.05 %, 24 h ≈ 0.10 %, limits 0.05 / 0.08 (U.S.).
//  F  ROAD, TUESDAY 7 AM: Ethan drives at the 0.10 % level and feels fine (thought cloud) → the Van Dongen 2003 panel
//     (sleepiness levels off, scores keep falling; schematic) → a cracked speedometer stuck on FINE.
// Facts: review.md (Dawson & Reid 1997 Nature 388:235; Van Dongen et al. 2003 Sleep 26:117). Charts are labelled schematic.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { BED_KEYS, BedroomView, HOOK_END, HoursChip } from "../hook";
import { Chip, NameTagPop, Svg, ThoughtCloud, win } from "../lib/bits";
import { Brain, BrainGear, DrMan, DrWoman, Ethan, PAL, Person } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, FEET, O, Sign, WallClock } from "../lib/places";
import { APT, APT_W, Apartment, Car, HEAD, HEAD_W, HeadRoom, LAB, LAB_W, Lab, NightRoad, ROAD_W } from "../lib/sets";
import { HeadDive, ScreenThrough } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, circleOnScreen, headOf, rectOnScreen, screenPos, useSid } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const qx = (a: number, c: number, b: number, k: number) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * c + k * k * b;

const A0 = HOOK_END;
const T = {
  thought: at("Every thought", A0),
  step: at("every step", A0),
  email: at("every email", A0),
  behind: at("leaves something behind", A0),
  adenosine: at("called adenosine", A0),
  longer: at("The longer you're awake", A0),
  builds: at("builds up", A0),
  locks: at("little locks", A0),
  receptors: at("called receptors", A0),
  wake: at("wake signal down", A0),
  rising: at("That rising pressure", A0),
  sleepiness: at("as sleepiness", A0),
  sci: at("Scientists call it", A0),
  sp: at("sleep pressure", at("Scientists call it", A0)),
  spEnd: endOf("sleep pressure", at("Scientists call it", A0)),
  nine: at("At nine PM", A0),
  dbl: at("double espresso", A0),
  thinks: at("He thinks he just", A0),
  energy: at("bought energy", A0),
  didnt: at("He didn't", A0),
  disguise: at("a disguise", A0),
  caffeine: at("Caffeine has a shape", A0),
  sameLocks: at("same locks", A0),
  cant: at("can't get through", A0),
  piling: at("keeps piling up", A0),
  wears: at("When the caffeine wears off", A0),
  once: at("all of it hits", A0),
  bed: at("But Ethan doesn't go", A0),
  experiment: at("first real experiment", A0),
  y1997: at("In 1997", A0),
  dawson: at("Drew Dawson", A0),
  reid: at("Kathryn Reid", A0),
  compare: at("How does a night", A0),
  alcohol: at("with alcohol", A0),
  forty: at("forty volunteers", A0),
  session1: at("In one session", A0),
  hours28: at("twenty-eight hours", A0),
  eight: at("eight in the morning", A0),
  another: at("In another session", A0),
  drank: at("drank a measured", A0),
  bac: at("blood alcohol level of point one", A0),
  every: at("Every half hour, both", A0),
  cursor: at("keep a cursor", A0),
  side: at("side by side", A0),
  seventeen: at("After seventeen hours", A0),
  p05: at("point zero five percent", A0),
  twentyfour: at("After twenty-four hours", A0),
  p10: at("matched point one percent", A0),
  many: at("In many countries", A0),
  p08: at("point zero eight", A0),
  tuesday: at("So by Tuesday morning", A0),
  driving: at("driving to work", A0),
  over: at("over the limit", A0),
  overEnd: endOf("over the limit", A0),
  strange: at("here's the strange part", A0),
  fine: at("He feels fine", A0),
  longerStudies: at("In longer studies", A0),
  scores: at("test scores kept falling", A0),
  speedo: at("broken speedometer", A0),
  sunrise: at("Then, around sunrise", A0),
};
// Part 1 ends in the pause after "…over the limit."
export const PART1_END = (T.overEnd + at("And here's the strange part", A0)) / 2;

// Scene windows (absolute voice seconds); each boundary sits in a pause.
const B = {
  kitchen: T.nine - 0.3,
  head2: T.caffeine - 0.35,
  desk: T.bed - 0.25,
  laptop: T.y1997 - 0.85,
  lab: T.y1997 + 0.05,
  road: T.tuesday - 0.3,
  end: T.sunrise - 0.3,
};
const DIVE = 1.0;

// ================================================================ shared head-room pieces
const KEY_X = (k: number) => 220 + k * 230; // the six ceiling keyholes (HeadRoom)
const TANK_TOP = { x: HEAD.tank, y: FEET - 560 };
const CHIMNEY = { x: HEAD.furnace + 105, y: FEET - 650 };
const PUFF = "#b9a7e0";

const Puff: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly o?: number }> = ({ x, y, r = 24, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x - r * 0.45} cy={y + r * 0.1} r={r * 0.7} fill={PUFF} {...O} />
    <circle cx={x + r * 0.45} cy={y + r * 0.1} r={r * 0.7} fill={PUFF} {...O} />
    <circle cx={x} cy={y - r * 0.25} r={r * 0.8} fill={PUFF} {...O} />
    <ellipse cx={x} cy={y + r * 0.05} rx={r * 0.95} ry={r * 0.5} fill={PUFF} stroke="none" />
  </g>
);
const Plug: React.FC<{ readonly x: number; readonly y: number; readonly o?: number; readonly rot?: number }> = ({ x, y, o = 1, rot = 0 }) => (
  <g opacity={o} transform={`rotate(${rot} ${x} ${y})`} {...O}>
    <rect x={x - 26} y={y - 20} width={52} height={40} rx={10} fill={PAL.orange} />
    <rect x={x - 8} y={y - 34} width={16} height={16} rx={4} fill="#f6c27a" />
    <circle cx={x} cy={y + 2} r={7} fill={PAL.paper} />
  </g>
);
/** Per-keyhole state over the HeadRoom ceiling: `puff` 0–1 sitting in the lock, `plug` 0–1 caffeine plug, `dim` 0–1 lamp. */
const Ceiling: React.FC<{ readonly puff: readonly number[]; readonly plug: readonly number[]; readonly dim: readonly number[] }> = ({ puff, plug, dim }) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((k) => {
      const x = KEY_X(k);
      const d = dim[k] ?? 0;
      return (
        <g key={k}>
          {d > 0.01 && (
            <g opacity={d}>
              <circle cx={x} cy={268} r={41} fill="#fbe4ea" stroke="none" />
              <path d={`M ${x} 210 L ${x} 250`} stroke={INK} strokeWidth={2.2} />
              <circle cx={x} cy={268} r={18} fill="#bdb7a6" {...O} />
            </g>
          )}
          {(puff[k] ?? 0) > 0.01 && <Puff x={x} y={182} r={20} o={puff[k]} />}
          {(plug[k] ?? 0) > 0.01 && <Plug x={x} y={182} o={plug[k]} />}
        </g>
      );
    })}
  </g>
);

// ================================================================ A · head room: adenosine
const HA_KEYS: readonly CamKey[] = [
  [A0, 1.1, 880, 480],
  [T.builds - 0.3, 1.1, 880, 480],
  [T.builds + 0.9, 1.2, 1250, 560],
  [T.locks - 0.3, 1.2, 1250, 560],
  [T.locks + 0.7, 1.45, 795, 330],
  [T.rising - 0.3, 1.45, 795, 330],
  [T.rising + 0.8, 1, 1100, 540],
];
const THROWS = [T.thought, T.step, T.email];
const PUFF_TIMES = Array.from({ length: 30 }, (_, i) => T.behind + 0.2 + i * 0.5).filter((t) => t < T.locks + 1);
const RECEPT = [0, 1, 2, 3, 4, 5].map((i) => ({ k: 5 - i, t: T.locks + 0.4 + i * 0.72 }));
const BRAIN_X = (now: number) => lerp(HEAD.furnace + 380, 1640, smooth(ramp(now, T.builds - 0.2, T.builds + 1.4)));

const HeadA: React.FC<{ readonly now: number }> = ({ now }) => {
  const tank = 0.12 + 0.46 * smooth(ramp(now, T.behind + 1.6, T.rising)) + 0.12 * smooth(ramp(now, T.rising, T.spEnd));
  const bx = BRAIN_X(now);
  const moving = now > T.builds - 0.2 && now < T.builds + 1.4;
  const throwArm = Math.max(...THROWS.map((t) => win(now, t - 0.15, t + 0.35, 0.15, 0.3)));
  const glow = Math.max(...THROWS.map((t) => win(now, t + 0.55, t + 0.8, 0.1, 0.4)));
  const puffIn = RECEPT.map(({ k, t }) => ({ k, v: smooth(ramp(now, t + 0.6, t + 0.75)) }));
  const lockPuff = [0, 1, 2, 3, 4, 5].map((k) => puffIn.find((p) => p.k === k)?.v ?? 0);
  return (
    <SafeShot now={now} keys={HA_KEYS} worldW={HEAD_W}>
      <HeadRoom tank={tank}>
        {/* furnace flare when a cube lands */}
        {glow > 0.01 && <circle cx={HEAD.furnace} cy={FEET - 180} r={110} fill="#ffd27a" opacity={0.45 * glow} stroke="none" />}
        <Ceiling puff={lockPuff} plug={[]} dim={lockPuff} />
        {/* energy cubes: Brain's hand → furnace door */}
        {THROWS.map((t) => {
          const k = ramp(now, t, t + 0.6);
          if (k <= 0 || k >= 1) return null;
          const x = qx(HEAD.furnace + 250, HEAD.furnace + 120, HEAD.furnace + 20, k);
          const y = qx(FEET - 190, FEET - 330, FEET - 190, k);
          return (
            <g key={t} transform={`rotate(${k * 200} ${x} ${y})`}>
              <circle cx={x} cy={y} r={30} fill="#fff3b0" opacity={0.6} stroke="none" />
              <rect x={x - 17} y={y - 17} width={34} height={34} rx={6} fill="#ffd75e" {...O} />
            </g>
          );
        })}
        {/* adenosine puffs: chimney → tank */}
        {PUFF_TIMES.map((t0) => {
          const k = ramp(now, t0, t0 + 2.4);
          if (k <= 0 || k >= 1) return null;
          const x = qx(CHIMNEY.x, 960, TANK_TOP.x, k);
          const y = qx(CHIMNEY.y, 400, TANK_TOP.y + 20, k);
          return <Puff key={t0} x={x} y={y} r={24 * (k > 0.85 ? (1 - k) / 0.15 : Math.min(1, k * 5))} />;
        })}
        {/* receptor puffs: tank → keyholes */}
        {RECEPT.map(({ k, t }) => {
          const u = ramp(now, t, t + 0.7);
          if (u <= 0 || u >= 1) return null;
          const x = qx(TANK_TOP.x, (KEY_X(k) + TANK_TOP.x) / 2, KEY_X(k), u);
          const y = qx(TANK_TOP.y, 110, 182, u);
          return <Puff key={k} x={x} y={y} r={20} />;
        })}
        <Brain x={bx} y={FEET} scale={0.95} mood={now > T.rising ? "worried" : "happy"} leftArm={30 + 80 * throwArm} rightArm={40} walkPhase={moving ? now * 7 : undefined} />
        <BrainGear x={bx} y={FEET} scale={0.95} kit="hardhat" />
        <HostLive now={now} x={1900} y={FEET} scale={0.66} facing={-1} mood={now > T.rising ? "thinking" : "happy"} pointer={now > T.sleepiness && now < T.spEnd ? "point" : "up"} />
        <Chip x={930} y={470} t="ADENOSINE" p={popAt(now, T.adenosine) * (1 - smooth(ramp(now, T.builds + 0.3, T.builds + 0.7)))} size={32} color={PAL.paper} fill={PAL.plum} />
        <Chip x={795} y={380} t="RECEPTORS" p={popAt(now, T.receptors) * (1 - smooth(ramp(now, T.rising - 0.4, T.rising)))} size={32} />
        <Chip x={795} y={460} t="WAKE SIGNAL DOWN" p={popAt(now, T.wake) * (1 - smooth(ramp(now, T.rising - 0.4, T.rising)))} size={32} color={PAL.paper} fill={PAL.blue} />
      </HeadRoom>
    </SafeShot>
  );
};

// ================================================================ B · kitchen, 9 PM
const ETHAN_K = { x: 2560, y: FEET, scale: 1.5 };
const KIT_KEYS: readonly CamKey[] = [
  [B.kitchen, 1.25, 2600, 520],
  [T.thinks, 1.25, 2600, 520],
  [T.disguise + 0.6, 1.36, 2580, 520],
  [B.head2 + 0.2, 1.36, 2580, 520],
];
/** Double espresso held at the grip point, with a paper price tag that flips (Toon-local units, ×1.5 on screen). */
const Espresso: React.FC<{ readonly flip: number }> = ({ flip }) => {
  const sy = Math.abs(Math.cos(Math.PI * flip));
  const word = flip > 0.5 ? "DISGUISE" : "ENERGY";
  return (
    <g {...O}>
      <path d="M -18 -40 L 18 -40 L 14 -4 L -14 -4 Z" fill={PAL.paper} />
      <path d="M -16 -34 L 16 -34" stroke="#6b3e22" strokeWidth={5} />
      <path d="M 18 -32 Q 30 -28 16 -14" fill="none" strokeWidth={3} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-24} y={-30 + i * 9} width={14} height={8} rx={4} fill="#fff" strokeWidth={1.6} />
      ))}
      <path d="M 0 -4 L 0 22" strokeWidth={1.6} />
      <g transform={`translate(0 40) scale(1 ${Math.max(0.05, sy)})`}>
        <path d="M -62 -18 L 50 -18 L 66 0 L 50 18 L -62 18 Z" fill={flip > 0.5 ? PAL.orange : PAL.mustard} />
        <circle cx={-52} cy={0} r={3.5} fill={PAL.paper} />
        <Txt x={-4} y={8} t={word} size={word.length > 6 ? 19 : 22} color={INK} />
      </g>
    </g>
  );
};
const Kitchen: React.FC<{ readonly now: number }> = ({ now }) => {
  const arm = smooth(ramp(now, T.dbl, T.dbl + 0.5));
  const steam = win(now, T.dbl - 0.4, T.thinks, 0.3, 0.6);
  return (
    <SafeShot now={now} keys={KIT_KEYS} worldW={APT_W}>
      <Apartment time="night" clockH={9} alarmText="9:00">
        {steam > 0.01 &&
          [-24, 0, 24].map((dx, i) => (
            <path key={dx} d={`M ${APT.espresso + dx} ${FEET - 570} q 14 -30 0 -60 q -14 -30 0 -60`} fill="none" stroke={PAL.paper} strokeWidth={6} strokeLinecap="round" opacity={steam * (0.6 + 0.2 * Math.sin(now * 6 + i))} transform={`translate(0 ${-((now * 30 + i * 20) % 30)})`} />
          ))}
        <Ethan
          x={ETHAN_K.x}
          y={ETHAN_K.y}
          scale={ETHAN_K.scale}
          tired={0.25}
          expression={now > T.thinks ? "smug" : now > T.dbl ? "happy" : "neutral"}
          leftArm={14}
          rightArm={14 + 50 * arm}
          rightItem={arm > 0.05 ? <Espresso flip={ramp(now, T.disguise - 0.2, T.disguise + 0.2)} /> : undefined}
        />
        <HostLive now={now} x={3130} y={FEET} scale={0.66} facing={-1} mood={now > T.disguise ? "wink" : "happy"} pointer={now > T.dbl && now < T.disguise + 1 ? "point" : "up"} />
      </Apartment>
    </SafeShot>
  );
};

// ================================================================ C · head room: caffeine plugs
const HB_KEYS: readonly CamKey[] = [
  [B.head2, 1.45, 795, 330],
  [T.piling - 0.2, 1.45, 795, 330],
  [T.piling + 0.8, 1.2, 1250, 560],
  [T.wears - 0.3, 1.2, 1250, 560],
  [T.wears + 0.6, 1, 1100, 540],
];
const PLUG_IN = [0, 1, 2, 3, 4, 5].map((i) => ({ k: 5 - i, t: T.caffeine + 0.4 + i * 0.62 }));
const PLUG_OUT = [0, 1, 2, 3, 4, 5].map((i) => ({ k: i, t: T.wears + 0.35 + i * 0.16 }));
const BOUNCE = [1, 3, 5].map((k, i) => ({ k, t: T.cant - 0.2 + i * 0.35 }));
const HeadB: React.FC<{ readonly now: number }> = ({ now }) => {
  const tank = 0.58 + 0.37 * smooth(ramp(now, T.piling - 0.5, T.wears)) - 0.6 * smooth(ramp(now, T.once, T.once + 1));
  const cracks = smooth(ramp(now, T.piling + 1.6, T.piling + 2.2));
  const rush = ramp(now, T.once, T.once + 0.55);
  const plugState = [0, 1, 2, 3, 4, 5].map((k) => {
    const i = PLUG_IN.find((p) => p.k === k)!;
    const o = PLUG_OUT.find((p) => p.k === k)!;
    return { inK: smooth(ramp(now, i.t + 0.5, i.t + 0.62)), outT: o.t, iT: i.t };
  });
  const seated = plugState.map((s) => (now < s.outT ? s.inK : 0));
  const puff = plugState.map((s) => (now < s.iT + 0.5 ? 1 : 0) + (rush >= 1 ? 1 : 0));
  const dim = plugState.map((s) => (now < s.iT + 0.55 ? 1 : 0) + smooth(ramp(now, T.once + 0.45, T.once + 0.7)));
  return (
    <SafeShot now={now} keys={HB_KEYS} worldW={HEAD_W}>
      <HeadRoom tank={clamp01(tank)}>
        <Ceiling puff={puff} plug={seated} dim={dim.map(clamp01)} />
        {/* plugs fly in from Brain (off right); the puff they push out falls away */}
        {PLUG_IN.map(({ k, t }) => {
          const u = ramp(now, t, t + 0.55);
          const f = ramp(now, t + 0.5, t + 1.3);
          return (
            <g key={k}>
              {u > 0 && u < 1 && <Plug x={qx(1560, (KEY_X(k) + 1560) / 2, KEY_X(k), u)} y={qx(560, 120, 182, u)} rot={(1 - u) * 160} />}
              {f > 0 && f < 1 && <Puff x={KEY_X(k) - 40 * f} y={182 + 420 * f * f} r={20} o={1 - f} />}
            </g>
          );
        })}
        {/* puffs bounce off the plugged locks */}
        {BOUNCE.map(({ k, t }) => {
          const u = ramp(now, t, t + 1.1);
          if (u <= 0 || u >= 1) return null;
          const y = 560 - 330 * Math.sin(Math.PI * u);
          return <Puff key={k} x={KEY_X(k) + 30 * u} y={y} r={20} />;
        })}
        {/* the plugs drop out when the caffeine wears off */}
        {PLUG_OUT.map(({ k, t }) => {
          const f = ramp(now, t, t + 0.9);
          if (f <= 0 || f >= 1) return null;
          return <Plug key={k} x={KEY_X(k) + 60 * f} y={182 + 700 * f * f} rot={f * 220} o={1 - smooth(ramp(f, 0.7, 1))} />;
        })}
        {/* the rush: tank → every keyhole at once */}
        {rush > 0 &&
          rush < 1 &&
          [0, 1, 2, 3, 4, 5].map((k) => <Puff key={k} x={qx(TANK_TOP.x, (KEY_X(k) + TANK_TOP.x) / 2, KEY_X(k), rush)} y={qx(TANK_TOP.y, 110, 182, rush)} r={20} />)}
        {/* cracks on the overfull tank */}
        {cracks > 0.01 && (
          <g opacity={cracks} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round">
            <path d={`M ${HEAD.tank - 110} ${FEET - 556} l 18 30 l -10 22 l 16 26`} />
            <path d={`M ${HEAD.tank + 60} ${FEET - 558} l -14 26 l 14 20 l -8 30`} />
            <path d={`M ${HEAD.tank + 130} ${FEET - 520} l -26 10 l -12 22`} />
          </g>
        )}
        <Brain x={1640} y={FEET} scale={0.95} mood={now > T.once ? "shock" : now > T.piling ? "worried" : "happy"} leftArm={now > T.once ? 120 : 30} rightArm={now > T.once ? 120 : 50} />
        <BrainGear x={1640} y={FEET} scale={0.95} kit="hardhat" />
        <HostLive now={now} x={1900} y={FEET} scale={0.66} facing={-1} mood={now > T.once ? "surprised" : now > T.piling ? "worried" : "happy"} />
        <Chip x={795} y={380} t="CAFFEINE" p={popAt(now, T.caffeine + 0.5) * (1 - smooth(ramp(now, T.piling - 0.4, T.piling)))} size={32} color={PAL.paper} fill={PAL.orange} />
        <Chip x={795} y={460} t="SLEEP SIGNAL BLOCKED" p={popAt(now, T.cant) * (1 - smooth(ramp(now, T.piling - 0.4, T.piling)))} size={32} color={PAL.paper} fill={PAL.blue} />
      </HeadRoom>
    </SafeShot>
  );
};

// ================================================================ D · desk, 11 PM → the laptop
const ETHAN_D = { x: 3880, y: FEET, scale: 1.5, sitting: true };
const DESK_KEYS: readonly CamKey[] = [
  [B.desk, 1.1, 4150, 490],
  [T.experiment, 1.1, 4150, 490],
  [B.laptop, 1.2, 4180, 500],
];
const LAPTOP_SCREEN = { x: APT.laptop - 78, y: FEET - 436, w: 156, h: 112, rx: 4 };
const Desk11: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={DESK_KEYS} worldW={APT_W}>
    <Apartment time="night" clockH={11} clockM={0} alarmText="11:00">
      <Chair x={ETHAN_D.x} facing={1} />
      <Ethan x={ETHAN_D.x} y={FEET} scale={1.5} sitting tired={0.4} expression="worried" leftArm={10} rightArm={72} />
      {now > T.experiment && <Txt x={APT.laptop} y={FEET - 368} t="1997" size={30} color={PAL.navy} />}
      <HostLive now={now} x={4620} y={FEET} scale={0.66} facing={-1} mood="thinking" pointer={now > T.experiment ? "point" : "up"} />
    </Apartment>
  </SafeShot>
);

// ================================================================ E · the lab, 1997
const VOL = 1; // the same volunteer in both sessions
const LAB_KEYS: readonly CamKey[] = [
  [B.laptop, 1, 1150, 540],
  [T.session1 - 0.2, 1, 1150, 540],
  [T.session1 + 0.6, 1.04, 1100, 540],
  [T.another - 0.2, 1.04, 1100, 540],
  [T.another + 0.6, 1.15, 1150, 520],
  [T.every - 0.2, 1.15, 1150, 520],
  [T.every + 0.6, 1, 1150, 540],
];
const RESEARCH = { dawson: 1560, reid: 1700 };
const METER = { x: 900, top: 330, bot: 560 };
/** Moving target + chasing cursor drawn over a lab monitor's screen. */
const Tracker: React.FC<{ readonly x: number; readonly now: number; readonly lag: number }> = ({ x, now, lag }) => {
  const tx = (t: number) => x + 95 * Math.sin(1.3 * t);
  const ty = (t: number) => 426 + 55 * Math.sin(1.9 * t + 1);
  return (
    <g>
      <rect x={x - 150} y={331} width={300} height={190} rx={6} fill="#1f2b3a" {...O} />
      <circle cx={tx(now)} cy={ty(now)} r={28} fill="none" stroke={PAL.orange} strokeWidth={5} />
      <circle cx={tx(now - lag)} cy={ty(now - lag)} r={9} fill={PAL.skyLight} />
    </g>
  );
};
const LabView: React.FC<{ readonly now: number }> = ({ now }) => {
  const bac = 0.1 * smooth(ramp(now, T.drank, T.bac + 0.8));
  const s2 = now > T.another;
  const clockK = smooth(ramp(now, T.hours28, T.another - 0.3));
  const hourHand = 8 + 28 * clockK;
  return (
    <SafeShot now={now} keys={LAB_KEYS} worldW={LAB_W}>
      <Lab>
        <Tracker x={LAB.monA} now={now} lag={0.35} />
        <Tracker x={LAB.monB} now={now + 2} lag={0.35} />
        <g transform={`translate(${LAB.monA} 250) scale(${Math.min(1.08, popAt(now, T.compare))}) translate(${-LAB.monA} -250)`}>
          <Sign x={LAB.monA} y={250} t="NO SLEEP" c="#bfe0f5" size={34} />
        </g>
        <g transform={`translate(${LAB.monB} 250) scale(${Math.min(1.08, popAt(now, T.alcohol))}) translate(${-LAB.monB} -250)`}>
          <Sign x={LAB.monB} y={250} t="ALCOHOL" c="#f9d2a8" size={34} />
        </g>
        <WallClock x={420} y={250} r={64} h={hourHand % 12} m={(hourHand % 1) * 60} />
        {/* BAC meter on the wall above desk B */}
        <g {...O}>
          <rect x={METER.x - 26} y={METER.top} width={52} height={METER.bot - METER.top} rx={24} fill={PAL.paper} />
          <rect x={METER.x - 20} y={METER.bot - (METER.bot - METER.top - 10) * (bac / 0.12)} width={40} height={(METER.bot - METER.top - 10) * (bac / 0.12)} rx={18} fill={PAL.orange} stroke="none" />
          <path d={`M ${METER.x + 26} ${METER.bot - (METER.bot - METER.top - 10) * (0.1 / 0.12)} l 18 0`} strokeWidth={3} />
        </g>
        <Txt x={METER.x} y={METER.top - 16} t="BAC" size={26} color={PAL.navy} />
        {/* the same volunteer: at A (session 1), then at B with a small glass (session 2) */}
        <Chair x={s2 ? LAB.monB - 250 : LAB.monA - 250} facing={1} />
        <Person n={VOL} x={s2 ? LAB.monB - 250 : LAB.monA - 250} y={FEET} scale={1.3} sitting expression={s2 ? "happy" : "worried"} leftArm={10} rightArm={68} />
        {s2 && (
          <g {...O}>
            <path d={`M ${LAB.monB + 150} ${FEET - 360} L ${LAB.monB + 156} ${FEET - 300} L ${LAB.monB + 184} ${FEET - 300} L ${LAB.monB + 190} ${FEET - 360} Z`} fill="#fbe9c4" />
            <path d={`M ${LAB.monB + 153} ${FEET - 335} L ${LAB.monB + 187} ${FEET - 335}`} stroke="#d99a3a" strokeWidth={4} />
          </g>
        )}
        <DrMan x={RESEARCH.dawson} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={30} />
        <DrWoman x={RESEARCH.reid} y={FEET} scale={1.3} expression="happy" leftArm={30} rightArm={14} />
        <NameTagPop now={now} at={T.dawson} x={RESEARCH.dawson - 60} y={330} name="DREW DAWSON" />
        <NameTagPop now={now} at={T.reid} x={RESEARCH.reid + 20} y={430} name="KATHRYN REID" />
        <HostLive now={now} x={1880} y={FEET} scale={0.62} facing={-1} mood={now > T.side ? "thinking" : "happy"} />
      </Lab>
    </SafeShot>
  );
};

// the side-by-side chart (schematic: the levels are drawn to match the paper's equivalences, not its data points)
const PERF_H = (h: number) => (h < 8 ? 360 : 360 + (h - 8) * (220 / 16));
const PERF_B = (b: number) => 360 + b * 2200;
const HX = (h: number) => 220 + (560 * h) / 28;
const BX = (b: number) => 920 + (560 * b) / 0.12;
const Chart: React.FC<{ readonly now: number }> = ({ now }) => {
  const inP = smooth(ramp(now, T.side - 0.2, T.side + 0.4));
  if (inP <= 0.01) return null;
  const draw = ramp(now, T.side + 0.3, T.side + 1.8);
  const g17 = smooth(ramp(now, T.seventeen + 0.2, T.seventeen + 0.8));
  const g24 = smooth(ramp(now, T.twentyfour + 0.2, T.twentyfour + 0.8));
  const hPts = Array.from({ length: 29 }, (_, h) => `${h ? "L" : "M"} ${HX(h)} ${PERF_H(h)}`).join(" ");
  const bPts = Array.from({ length: 13 }, (_, i) => `${i ? "L" : "M"} ${BX(i * 0.01)} ${PERF_B(i * 0.01)}`).join(" ");
  const chipOut = 1 - smooth(ramp(now, T.many - 0.3, T.many));
  return (
    <g opacity={inP} transform={`translate(0 ${(1 - inP) * 120})`}>
      <rect x={0} y={0} width={1920} height={1080} fill="#1d2433" opacity={0.35} stroke="none" />
      <rect x={128} y={118} width={1440} height={830} rx={26} fill={INK} opacity={0.15} stroke="none" />
      <rect x={120} y={110} width={1440} height={830} rx={26} fill={PAL.paper} {...O} strokeWidth={3} />
      <Txt x={840} y={182} t="SAME DROP IN TEST SCORE" size={42} color={PAL.navy} />
      {/* axes */}
      {[HX(0), BX(0)].map((x0) => (
        <g key={x0} {...O} strokeWidth={4} fill="none">
          <path d={`M ${x0} 300 L ${x0} 760 L ${x0 + 580} 760`} />
        </g>
      ))}
      <Txt x={HX(0) + 12} y={290} t="SCORE" size={22} color={PAL.navy} anchor="start" />
      <Txt x={BX(0) + 12} y={290} t="SCORE" size={22} color={PAL.navy} anchor="start" />
      <Txt x={HX(14)} y={850} t="HOURS AWAKE" size={30} color={PAL.blue} />
      <Txt x={BX(0.06)} y={850} t="BLOOD ALCOHOL" size={30} color={PAL.orange} />
      {[[0, "0"], [17, "17 H"], [24, "24 H"]].map(([h, l]) => (
        <g key={String(h)}>
          <path d={`M ${HX(Number(h))} 760 L ${HX(Number(h))} 774`} stroke={INK} strokeWidth={3} />
          <Txt x={HX(Number(h))} y={804} t={String(l)} size={24} />
        </g>
      ))}
      {[[0, "0"], [0.05, "0.05 %"], [0.08, "0.08"], [0.1, "0.10 %"]].map(([b, l]) => (
        <g key={String(b)} opacity={b === 0.08 ? popAt(now, T.p08) : 1}>
          <path d={`M ${BX(Number(b))} 760 L ${BX(Number(b))} 774`} stroke={INK} strokeWidth={3} />
          <Txt x={BX(Number(b))} y={804} t={String(l)} size={b === 0.08 ? 20 : 24} />
        </g>
      ))}
      {/* the two lines */}
      <path d={hPts} fill="none" stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - draw)} />
      <path d={bPts} fill="none" stroke={PAL.orange} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - draw)} />
      {/* equivalence guides */}
      {g17 > 0.01 && (
        <g opacity={g17}>
          <path d={`M ${HX(17)} ${PERF_H(17)} L ${BX(0.05)} ${PERF_B(0.05)}`} stroke={INK} strokeWidth={3} strokeDasharray="12 10" />
          <circle cx={HX(17)} cy={PERF_H(17)} r={12} fill={PAL.blue} {...O} />
          <circle cx={BX(0.05)} cy={PERF_B(0.05)} r={12} fill={PAL.orange} {...O} />
        </g>
      )}
      {g24 > 0.01 && (
        <g opacity={g24}>
          <path d={`M ${HX(24)} ${PERF_H(24)} L ${BX(0.1)} ${PERF_B(0.1)}`} stroke={INK} strokeWidth={3} strokeDasharray="12 10" />
          <circle cx={HX(24)} cy={PERF_H(24)} r={12} fill={PAL.blue} {...O} />
          <circle cx={BX(0.1)} cy={PERF_B(0.1)} r={12} fill={PAL.orange} {...O} />
        </g>
      )}
      <Chip x={840} y={895} t="17 H AWAKE ≈ 0.05 % BAC" p={popAt(now, T.p05) * (1 - smooth(ramp(now, T.twentyfour - 0.2, T.twentyfour + 0.1)))} size={32} color={PAL.paper} fill={PAL.navy} />
      <Chip x={840} y={895} t="24 H AWAKE ≈ 0.10 % BAC" p={popAt(now, T.p10) * chipOut} size={32} color={PAL.paper} fill={PAL.coral} />
      <Chip x={600} y={895} t="0.05 % · LIMIT IN MANY COUNTRIES" p={popAt(now, T.many + 0.6)} size={26} />
      <Chip x={1260} y={895} t="0.08 % · U.S. LIMIT" p={popAt(now, T.p08)} size={26} />
      <Txt x={1540} y={928} t="schematic · Dawson & Reid, Nature 1997" size={18} color="#6b7280" anchor="end" />
    </g>
  );
};

// ================================================================ F · the road, Tuesday 7 AM
const CAR_Y = 900;
const CAR_S = 1.5;
const carX = (now: number) => lerp(700, 1900, 1 - (1 - clamp01((now - B.road) / (T.strange - B.road))) ** 2);
const roadKeys = (now: number): readonly CamKey[] => [[now, 1.1, carX(now) + 150, 560]];
const RoadView: React.FC<{ readonly now: number }> = ({ now }) => {
  const id = useSid();
  const x = carX(now);
  const wob = now > T.driving ? Math.sin(now * 2.3) * 1.4 : 0;
  const win0 = `M -50 -176 L 70 -176 L 118 -124 L -100 -124 Z`;
  return (
    <SafeShot now={now} keys={roadKeys(now)} worldW={ROAD_W}>
      <NightRoad dawn>
        <HostLive now={now} x={2290} y={712} scale={0.6} facing={-1} mood={now > T.strange ? "thinking" : "worried"} pointer={now > T.over && now < T.strange ? "point" : "up"} />
        <defs>
          <clipPath id={`win${id}`}>
            <path d={win0} transform={`translate(${x} ${CAR_Y}) rotate(${wob}) scale(${CAR_S})`} />
          </clipPath>
        </defs>
        <g transform={`rotate(${wob} ${x} ${CAR_Y})`}>
          <Car x={x} y={CAR_Y} s={CAR_S} c={PAL.teal} />
        </g>
        <g clipPath={`url(#win${id})`}>
          <rect x={x - 200} y={CAR_Y - 300} width={400} height={200} fill={PAL.skyLight} stroke="none" />
          <g transform={`rotate(${wob} ${x} ${CAR_Y})`}>
            <Ethan x={x + 66 * CAR_S} y={CAR_Y - 150 * CAR_S + 0.9 * 228} scale={0.9} sitting tired={0.6} expression={now > T.fine ? "happy" : "neutral"} leftArm={60} rightArm={60} />
          </g>
        </g>
      </NightRoad>
    </SafeShot>
  );
};
/** Small Van Dongen 2003 panel (schematic): sleepiness levels off, test scores keep falling. */
const DongenPanel: React.FC<{ readonly p: number; readonly draw: number }> = ({ p, draw }) =>
  p > 0.01 ? (
    <g opacity={p} transform={`translate(470 290) scale(${Math.min(1.05, 0.9 + 0.1 * p)}) translate(-470 -290)`}>
      <rect x={128} y={98} width={700} height={400} rx={22} fill={INK} opacity={0.15} stroke="none" />
      <rect x={120} y={90} width={700} height={400} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d={`M 120 112 Q 120 90 142 90 L 798 90 Q 820 90 820 112 L 820 146 L 120 146 Z`} fill={PAL.teal} {...O} />
      <Txt x={470} y={128} t="SLEEP · 2003 · VAN DONGEN ET AL." size={26} color={PAL.paper} />
      <path d="M 190 190 L 190 420 L 760 420" fill="none" {...O} strokeWidth={4} />
      <Txt x={475} y={462} t="DAYS OF SHORT SLEEP" size={24} color={PAL.navy} />
      <path d="M 190 380 Q 330 260 470 250 L 750 245" fill="none" stroke={PAL.blue} strokeWidth={7} strokeLinecap="round" pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - draw)} />
      <path d="M 190 230 L 750 400" fill="none" stroke={PAL.orange} strokeWidth={7} strokeLinecap="round" pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - draw)} />
      <Txt x={750} y={228} t="HOW SLEEPY THEY FELT" size={22} color={PAL.blue} anchor="end" />
      <Txt x={560} y={388} t="TEST SCORES" size={22} color={PAL.orange} anchor="end" />
      <Txt x={812} y={482} t="schematic" size={16} color="#6b7280" anchor="end" />
    </g>
  ) : null;
/** Cracked dashboard speedometer, needle stuck on FINE. */
const Speedo: React.FC<{ readonly p: number; readonly now: number }> = ({ p, now }) => {
  if (p <= 0.01) return null;
  const cx = 470;
  const cy = 330;
  const r = 170;
  const needle = -60 + Math.sin(now * 9) * 2; // stuck, a tiny twitch
  const arcPt = (deg: number, rr: number) => `${cx + rr * Math.sin((deg * Math.PI) / 180)} ${cy - rr * Math.cos((deg * Math.PI) / 180)}`;
  return (
    <g opacity={p} transform={`translate(${cx} ${cy}) scale(${Math.min(1.06, p)}) translate(${-cx} ${-cy})`}>
      <circle cx={cx} cy={cy} r={r + 22} fill="#2d2f45" {...O} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={r} fill="#eef4f8" {...O} />
      <path d={`M ${arcPt(-110, r - 26)} A ${r - 26} ${r - 26} 0 0 1 ${arcPt(-10, r - 26)}`} fill="none" stroke={PAL.blue} strokeWidth={22} />
      <path d={`M ${arcPt(10, r - 26)} A ${r - 26} ${r - 26} 0 0 1 ${arcPt(110, r - 26)}`} fill="none" stroke={PAL.orange} strokeWidth={22} />
      <Txt x={cx - 92} y={cy + 4} t="FINE" size={30} color={PAL.blue} />
      <Txt x={cx + 74} y={cy + 4} t="CRASHING" size={24} color={PAL.orange} />
      <path d={`M ${cx} ${cy} L ${arcPt(needle, r - 40)}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={INK} />
      <g stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85}>
        <path d={`M ${cx + 20} ${cy - 150} l -30 60 l 40 40 l -20 70`} />
        <path d={`M ${cx - 10} ${cy - 90} l -60 -10`} />
        <path d={`M ${cx + 30} ${cy - 50} l 70 10 l 30 -40`} />
      </g>
      <Txt x={cx} y={cy + 120} t="BROKEN SPEEDOMETER" size={26} color={PAL.navy} />
    </g>
  );
};

// ================================================================ scenes
const HeadAScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const h = Math.round(14 * smooth(ramp(now, T.rising, B.kitchen)));
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive now={now} start={A0} dur={DIVE} head={circleOnScreen(BED_KEYS, now, headOf({ x: APT.bed + 60, y: FEET, scale: 1.5 }), APT_W)} outside={<BedroomView now={now} />} inside={<HeadA now={now} />} />
        <HandCaption now={now} text="sleep pressure" start={T.sp} end={T.spEnd} hide={B.kitchen} x={740} y={470} size={60} light={false} />
        <Chip x={740} y={600} t="= SLEEPINESS" p={popAt(now, T.sleepiness) * (1 - smooth(ramp(now, B.kitchen - 0.3, B.kitchen)))} size={30} color={PAL.paper} fill={PAL.plum} />
        <EraBadge text="HOUR 0–24 · THE DRUNK BRAIN" pop={smooth(ramp(now, A0 + 1.2, A0 + 1.7)) * (1 - smooth(ramp(now, A0 + 7, A0 + 7.5)))} />
        <HoursChip p={1} h={h} />
      </Svg>
    </AbsoluteFill>
  );
};

const KitchenScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const headK = circleOnScreen(KIT_KEYS, now, headOf(ETHAN_K), APT_W);
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive now={now} start={B.kitchen} dur={DIVE} head={headK} outside={<Kitchen now={now} />} inside={<HeadA now={now} />} reverse />
        <Chip x={560} y={170} t="9 PM · DEADLINE" p={popAt(now, T.nine + 0.2) * (1 - smooth(ramp(now, T.thinks - 0.2, T.thinks + 0.2)))} size={38} color={PAL.paper} fill={PAL.navy} />
        <HoursChip p={1} h={14} />
      </Svg>
    </AbsoluteFill>
  );
};

const HeadBScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive now={now} start={B.head2} dur={DIVE} head={circleOnScreen(KIT_KEYS, now, headOf(ETHAN_K), APT_W)} outside={<Kitchen now={now} />} inside={<HeadB now={now} />} />
        <Chip x={560} y={300} t="STILL PILING UP" p={popAt(now, T.piling + 0.4) * (1 - smooth(ramp(now, T.wears - 0.2, T.wears + 0.1)))} size={32} color={PAL.paper} fill={PAL.plum} />
        <Chip x={720} y={640} t="ALL AT ONCE" p={popAt(now, T.once + 0.3) * (1 - smooth(ramp(now, B.desk - 0.3, B.desk)))} size={40} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={now > T.wears ? 15 : 14} />
      </Svg>
    </AbsoluteFill>
  );
};

const DeskScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <ScreenThrough
          now={now}
          start={B.laptop}
          dur={B.lab - B.laptop}
          rect={rectOnScreen(DESK_KEYS, now, LAPTOP_SCREEN, APT_W)}
          outer={<HeadDive now={now} start={B.desk} dur={DIVE} head={circleOnScreen(DESK_KEYS, now, headOf(ETHAN_D), APT_W)} outside={<Desk11 now={now} />} inside={<HeadB now={now} />} reverse />}
          inner={<LabView now={now} />}
        />
        <Chip x={1180} y={330} t="HOW BAD IS ONE NIGHT?" p={popAt(now, T.experiment) * (1 - smooth(ramp(now, B.laptop - 0.2, B.laptop + 0.1)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={16} />
      </Svg>
    </AbsoluteFill>
  );
};

const LabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const h = now > T.twentyfour ? 24 : now > T.seventeen ? 17 : 16;
  const card = win(now, T.forty - 0.3, T.session1 - 0.3, 0.3, 0.25);
  return (
    <AbsoluteFill>
      <Svg>
        <LabView now={now} />
        {card > 0.01 && (
          <g opacity={card}>
            <rect x={0} y={0} width={1920} height={1080} fill="#1d2433" opacity={0.4} stroke="none" />
            <LabCard x={960} y={400} badge="NATURE · 1997 · DAWSON & REID" title="40 VOLUNTEERS" line="a night awake vs. alcohol" w={980} />
          </g>
        )}
        <Chip x={520} y={92} t="SESSION 1 · 28 H AWAKE" p={popAt(now, T.hours28) * (1 - smooth(ramp(now, T.another - 0.3, T.another)))} size={32} color={PAL.paper} fill={PAL.blue} />
        <Chip x={1130} y={92} t="8 AM → NOON NEXT DAY" p={popAt(now, T.eight) * (1 - smooth(ramp(now, T.another - 0.3, T.another)))} size={28} />
        <Chip x={700} y={92} t="SESSION 2 · SAME PEOPLE · ALCOHOL" p={popAt(now, T.another + 0.4) * (1 - smooth(ramp(now, T.every - 0.3, T.every)))} size={32} color={PAL.paper} fill={PAL.orange} />
        <Chip x={1280} y={92} t="BAC 0.10 %" p={popAt(now, T.bac + 0.8) * (1 - smooth(ramp(now, T.every - 0.3, T.every)))} size={30} />
        <Chip x={960} y={995} t="TRACKING TEST · EVERY 30 MIN" p={popAt(now, T.cursor) * (1 - smooth(ramp(now, T.side - 0.4, T.side - 0.1)))} size={30} />
        <Chart now={now} />
        <EraBadge text="1997 · SOUTH AUSTRALIA" pop={smooth(ramp(now, T.y1997 + 0.1, T.y1997 + 0.6)) * (1 - smooth(ramp(now, T.forty - 0.6, T.forty - 0.2)))} />
        <HoursChip p={1} h={h} />
      </Svg>
    </AbsoluteFill>
  );
};

const RoadScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const slide = smooth(ramp(now, B.road, B.road + 0.7));
  const keys = roadKeys(now);
  const head = screenPos(keys, now, carX(now) + 66 * CAR_S, CAR_Y - 150 * CAR_S, ROAD_W);
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(${1920 * (1 - slide)} 0)`}>
          <RoadView now={now} />
        </g>
        {slide < 1 && (
          <g transform={`translate(${-1920 * slide} 0)`}>
            <rect x={0} y={0} width={1920} height={1080} fill={PAL.paper} stroke="none" />
            <LabView now={now} />
            <Chart now={now} />
          </g>
        )}
        <Chip x={470} y={170} t="TUESDAY · 7 AM" p={popAt(now, T.tuesday + 0.3) * (1 - smooth(ramp(now, T.strange - 0.3, T.strange)))} size={38} color={PAL.paper} fill={PAL.navy} />
        <Chip x={470} y={265} t="REACTIONS ≈ 0.10 % BAC" p={popAt(now, T.over) * (1 - smooth(ramp(now, T.strange - 0.3, T.strange)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <ThoughtCloud x={470} y={280} from={{ x: head.x - 40, y: head.y - 60 }} p={popAt(now, T.fine) * (1 - smooth(ramp(now, T.longerStudies - 0.4, T.longerStudies)))}>
          <Txt x={470} y={296} t="I FEEL FINE" size={40} color={PAL.navy} />
        </ThoughtCloud>
        <DongenPanel p={popAt(now, T.longerStudies + 0.2) * (1 - smooth(ramp(now, T.speedo - 0.5, T.speedo - 0.2)))} draw={ramp(now, T.longerStudies + 0.8, T.scores + 1.2)} />
        <Speedo p={popAt(now, T.speedo - 0.1) * (1 - smooth(ramp(now, B.end - 0.3, B.end)))} now={now} />
        <HoursChip p={1} h={24} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH1_SCENES: SceneDef[] = [
  { from: A0, to: B.kitchen, C: HeadAScene },
  { from: B.kitchen, to: B.head2, C: KitchenScene },
  { from: B.head2, to: B.desk, C: HeadBScene },
  { from: B.desk, to: B.lab, C: DeskScene },
  { from: B.lab, to: B.road, C: LabScene },
  { from: B.road, to: B.end, C: RoadScene },
];
export const CH1_END = B.end;

// Light cues on on-screen events (names = family originals; rotate10 spreads them over their variants).
export const CH1_SFX: SfxCue[] = [
  { at: A0, name: "whoosh" },
  { at: T.thought + 0.55, name: "pop-small" },
  { at: T.step + 0.55, name: "pop-small" },
  { at: T.email + 0.55, name: "pop-small" },
  { at: T.adenosine, name: "pop" },
  { at: T.builds, name: "swipe" },
  ...RECEPT.filter((_, i) => i % 2 === 0).map((r) => ({ at: r.t + 0.65, name: "click" as const })),
  { at: T.wake, name: "power-down", gain: 0.1 },
  { at: T.sleepiness, name: "pop" },
  { at: T.sp, name: "marker" },
  { at: B.kitchen, name: "whoosh-soft" },
  { at: T.nine + 0.2, name: "clock-tick" },
  { at: T.dbl, name: "pop-small" },
  { at: T.disguise - 0.1, name: "swipe" },
  { at: B.head2, name: "whoosh" },
  ...PLUG_IN.filter((_, i) => i % 2 === 0).map((p) => ({ at: p.t + 0.5, name: "click" as const })),
  { at: T.cant, name: "pop" },
  { at: T.piling + 0.4, name: "ding", gain: 0.75 },
  { at: T.wears + 0.35, name: "pop-small" },
  { at: T.once + 0.4, name: "power-down", gain: 0.1 },
  { at: B.desk, name: "whoosh-soft" },
  { at: T.experiment, name: "pop" },
  { at: B.laptop, name: "whoosh" },
  { at: T.dawson, name: "pop-small" },
  { at: T.reid, name: "pop-small" },
  { at: T.compare, name: "click" },
  { at: T.alcohol, name: "click" },
  { at: T.forty - 0.3, name: "camera-shutter" },
  { at: T.hours28, name: "clock-tick" },
  { at: T.another + 0.4, name: "swipe" },
  { at: T.bac + 0.8, name: "ding" },
  { at: T.cursor, name: "pop-small" },
  { at: T.side - 0.2, name: "whoosh-soft" },
  { at: T.p05, name: "pop" },
  { at: T.p10, name: "pop" },
  { at: T.many + 0.6, name: "click" },
  { at: T.p08, name: "click" },
  { at: B.road, name: "swipe" },
  { at: T.over, name: "pop-small" },
  { at: T.fine, name: "sparkle-twinkle" },
  { at: T.longerStudies + 0.2, name: "camera-shutter" },
  { at: T.speedo - 0.1, name: "pop" },
];
