// Story 17.1 · ACT 6 = PART 6 ("Imagine that inside your brain, there is a playground seesaw." → "…your baseline returns
// to normal.") Claude, 2026-12-20. Part 5 ends in the living room (act5 `Living`); this part opens on that frame, then:
//  A  LIVING ROOM → DIVE into Ethan's head (circle) →
//  B  THE SEESAW inside the brain (one wide set, camera still; lots of motion on the seesaw itself):
//     PLEASURE / PAIN seats; a panel: two separate circles → OVERLAPPING; HOMEOSTASIS sign; a wobble on "hates being
//     tilted"; TOO HOT · SWEAT / TOO COLD · SHIVER icons; Flow s17 → s18 (snacks + phone, "Watch what happens") →
//     s19 clip ("gremlins"); snack + phone icons → dopamine drops on the pleasure seat → it tips (−22°); a gear
//     ("springs into action"); 3 original gremlins hop onto the PAIN side → level; healthy spike: WORKOUT + MEAL →
//     tip → gremlins on → level → off; "Here is the catch": tip → on → level → PAST level (+10°, pain side);
//     TV "THE END" + DESSERT; whisper bubble "JUST ONE MORE."; "wait it out" → gremlins hop off → level.
//     Host on the left (x 170). Neon: the seesaw stand + the Flow frame (lib/sets6.tsx).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT5_END, Living } from "./act5";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { HOST_S, O, PAL, Phone } from "./lib/cast";
import { T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET } from "./lib/sets1";
import { Drops, Gremlin, SAW, Seesaw, SeesawBack, beamAt } from "./lib/sets6";
import { crossScene, gateCircle } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT5_END;
export const T6 = {
  inside: at("inside your brain", a0),
  pleasure: at("sits pleasure", a0),
  pain: at("sits pain", a0),
  neuro: at("Neuroscience has discovered", a0),
  separate: at("two separate, unrelated corners", a0),
  overlapping: at("overlapping neural regions", a0),
  beam: at("opposite sides of a balance beam", a0),
  law: at("one overriding biological law", a0),
  homeo: at("homeostasis", a0),
  hates: at("Your brain hates being tilted", a0),
  hot: at("sweats when you get too hot", a0),
  cold: at("shivers when you get too cold", a0),
  watch: at("Watch what happens", a0),
  snacks: at("sugary snacks", a0),
  scrolling: at("while scrolling", a0),
  surge: at("A surge of dopamine", a0),
  tips: at("The beam tips sharply down", a0),
  springs: at("springs into action", a0),
  lembke: at("Lembke describes this", a0),
  gremlins: at("neuroadaptation gremlins", a0),
  hopping: at("hopping onto the pain side", a0),
  pushBack: at("push it back to level", a0),
  healthy: at("In a healthy, occasional spike", a0),
  workout: at("a hard workout", a0),
  meal: at("share a great meal", a0),
  hopOn: at("the gremlins hop on", a0),
  neutral: at("back to neutral", a0),
  hopOff: at("hop back off", a0),
  resets: at("Everything resets cleanly", a0),
  catch: at("Here is the catch", a0),
  those: at("Those gremlins do not just", a0),
  notJustEnd: endOf("bring the seesaw back to level", at("Those gremlins do not just", a0)),
  pastLevel: at("push it slightly past level", a0),
  painSide: at("into the pain side", a0),
  comeDown: at("come-down", a0),
  episode: at("a great episode ends", a0),
  dessert: at("last bite of dessert", a0),
  whisper: at("that quiet whisper", a0),
  oneMore: at("Just one more", a0),
  waitOut: at("If you wait it out", a0),
  gremOff: at("the gremlins hop off", at("If you wait it out", a0)),
  normal: at("your baseline returns to normal", a0),
};
export const ACT6_END = mid("your baseline returns to normal", "But what happens if you do not wait it out", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel: into Ethan's head (seated, act5 Living)
const D0 = { from: T6.inside - 0.35, to: T6.inside + 0.65 };
const headPortal = gateCircle([[0, 1, 960, 540]], D0.from, 1920, 520, 465, 100);

// ------------------------------------------------------------------ the seesaw's tilt (degrees, + = PAIN end down)
const G_STAGGER = 0.3;
const G_HOP = 0.5;
const ON1 = T6.hopping + 0.2;
const ON2 = T6.hopOn + 0.3;
const ON3 = T6.those + 0.9;
const TILT: readonly (readonly [number, number])[] = [
  [a0, 0],
  [T6.surge + 0.6, 0],
  [T6.surge + 1.4, -6], // the first drops land
  [T6.tips, -6],
  [T6.tips + 0.6, -18], // "tips sharply down toward pleasure" (−22 put the low end through the PLEASURE label)
  [ON1 + 2 * G_STAGGER + G_HOP, -18], // all three gremlins on
  [T6.pushBack + 1.2, 0], // "push it back to level"
  [T6.workout, 0],
  [T6.workout + 0.7, -14], // healthy spike
  [ON2 + 2 * G_STAGGER + G_HOP, -14],
  [T6.neutral + 0.5, 0],
  [T6.those, 0],
  [T6.those + 0.7, -14], // the catch: a spike again …
  [ON3 + 2 * G_STAGGER + G_HOP, -14],
  [T6.notJustEnd, 0], // … back to level …
  [T6.pastLevel + 0.3, 0],
  [T6.painSide, 10], // … and past it, into the pain side
  [T6.gremOff + 2 * G_STAGGER + G_HOP, 10],
  [T6.normal + 0.4, 0],
];
const tiltAt = (now: number) => {
  let v = TILT[TILT.length - 1][1];
  for (let i = 0; i < TILT.length - 1; i++) {
    const [ta, va] = TILT[i];
    const [tb, vb] = TILT[i + 1];
    if (now < ta) {
      v = va;
      break;
    }
    if (now < tb) {
      v = lerp(va, vb, ease(now, ta, tb));
      break;
    }
  }
  // "Your brain hates being tilted in either direction": a short wobble that settles back to level
  const u = (now - T6.hates) / 3.2;
  if (u > 0 && u < 1) v += 8 * Math.sin(u * Math.PI * 5) * Math.sin(u * Math.PI);
  return v;
};

// ------------------------------------------------------------------ gremlins: on the PAIN side or on the ground
const ON_OFF: readonly (readonly [number, number])[] = [
  [ON1, T6.healthy + 0.2],
  [ON2, T6.hopOff + 0.2],
  [ON3, T6.gremOff + 0.2],
];
export const BEAM_D = [325, 458, 530] as const; // where each one stands on the beam (seat = 410–530; the handle post at 400 shows in the gap between 1 and 2)
export const BEAM_LIFT = [14, 40, 40] as const; // beam top / seat top
export const GROUND_X = [1530, 1640, 1750] as const;
export const G_S = 0.85;
const onK = (now: number, i: number) => {
  const d = i * G_STAGGER;
  for (const [a, b] of ON_OFF) if (now >= a + d && now < b + d + G_HOP) return ease(now, a + d, a + d + G_HOP) * (1 - ease(now, b + d, b + d + G_HOP));
  return 0;
};
const Gremlins: React.FC<{ readonly now: number; readonly tilt: number }> = ({ now, tilt }) => {
  const o = ease(now, T6.lembke, T6.lembke + 0.5);
  if (o <= 0.01) return null;
  return (
    <>
      {[2, 1, 0].map((i) => {
        const k = onK(now, i);
        const b = beamAt(BEAM_D[i], tilt, BEAM_LIFT[i]);
        const x = lerp(GROUND_X[i], b.x, k);
        const y = lerp(FEET, b.y, k) - Math.sin(k * Math.PI) * 100; // 150 brushed the Flow caption mid-hop
        const rot = tilt * k;
        return (
          <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
            <Gremlin x={x} y={y} s={G_S} facing={-1} o={o} mood={k > 0.5 ? "grin" : "calm"} />
          </g>
        );
      })}
    </>
  );
};

// ------------------------------------------------------------------ small icons (two slots, top left)
export type IconKind = "hot" | "cold" | "snack" | "phone" | "gym" | "meal" | "tv" | "cake";
export const IconArt: React.FC<{ readonly k: IconKind; readonly now: number }> = ({ k, now }) => {
  switch (k) {
    case "hot":
      return (
        <g {...O} strokeWidth={2.4}>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <path key={i} d={`M ${Math.cos(a) * 34} ${Math.sin(a) * 34} L ${Math.cos(a) * 48} ${Math.sin(a) * 48}`} stroke="#f08a24" strokeWidth={6} />;
          })}
          <circle cx={0} cy={0} r={26} fill="#ffd23f" />
          <path d="M 40 4 Q 52 22 40 30 Q 28 22 40 4 Z" fill="#7cc6f2" />
        </g>
      );
    case "cold": {
      const sh = Math.sin(now * 40) * 2;
      return (
        <g transform={`translate(${sh} 0)`} stroke="#3d8fd1" strokeWidth={6} strokeLinecap="round" fill="none">
          {[0, 60, 120].map((r) => (
            <g key={r} transform={`rotate(${r})`}>
              <path d="M 0 -44 L 0 44" />
              <path d="M -12 -32 L 0 -22 L 12 -32 M -12 32 L 0 22 L 12 32" strokeWidth={4} />
            </g>
          ))}
        </g>
      );
    }
    case "snack":
      return (
        <g {...O} strokeWidth={2.4}>
          {[["#e63946", -22, -4], ["#ffd23f", -4, -10], ["#5bc06b", 14, -4], ["#9b4dff", 26, -10], ["#f08a24", -14, -14]].map(([c, x, y], i) => (
            <circle key={i} cx={x as number} cy={y as number} r={9} fill={c as string} />
          ))}
          <path d="M -46 -2 L 46 -2 Q 40 34 0 36 Q -40 34 -46 -2 Z" fill="#ffffff" />
        </g>
      );
    case "phone":
      return <Phone x={0} y={0} s={1.3} glow={1} />;
    case "gym":
      return (
        <g {...O} strokeWidth={2.4}>
          <rect x={-40} y={-5} width={80} height={10} rx={4} fill="#8d99ae" />
          <rect x={-46} y={-26} width={14} height={52} rx={4} fill="#4a4e69" />
          <rect x={-58} y={-18} width={12} height={36} rx={4} fill="#4a4e69" />
          <rect x={32} y={-26} width={14} height={52} rx={4} fill="#4a4e69" />
          <rect x={46} y={-18} width={12} height={36} rx={4} fill="#4a4e69" />
        </g>
      );
    case "meal":
      return (
        <g {...O} strokeWidth={2.4}>
          <ellipse cx={0} cy={6} rx={46} ry={30} fill="#ffffff" />
          <ellipse cx={0} cy={6} rx={30} ry={18} fill="#f4f7fb" />
          <circle cx={-8} cy={2} r={10} fill="#f08a24" />
          <circle cx={10} cy={8} r={8} fill="#5bc06b" />
          <path d="M 56 -24 L 56 34 M 50 -24 L 50 -8 M 62 -24 L 62 -8 M 50 -8 Q 56 0 62 -8" fill="none" />
        </g>
      );
    case "tv":
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -18 34 L -26 46 M 18 34 L 26 46" strokeWidth={4} />
          <rect x={-56} y={-36} width={112} height={72} rx={10} fill="#2d2f45" />
          <rect x={-48} y={-28} width={96} height={56} rx={6} fill="#c9f1ff" />
          <T x={0} y={8} t="THE END" size={22} c={PAL.navy} />
        </g>
      );
    case "cake":
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -44 30 L 44 30 L 44 -6 L -44 14 Z" fill="#f7d9a8" />
          <path d="M -44 14 L 44 -6 L 44 4 L -44 22 Z" fill="#e07a9f" stroke="none" />
          <path d="M -44 14 L 44 -6 L 30 -16 L -44 10 Z" fill="#fffaf0" />
          <circle cx={30} cy={-22} r={8} fill="#e63946" />
        </g>
      );
  }
};
const ICON_Y = 390;
const SLOT_X = [330, 565] as const;
const Icon: React.FC<{ readonly k: IconKind; readonly slot: 0 | 1; readonly lines: readonly string[]; readonly p: number; readonly now: number }> = ({ k, slot, lines, p, now }) => {
  if (p <= 0.01) return null;
  const x = SLOT_X[slot];
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${ICON_Y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
        <circle cx={0} cy={0} r={74} fill="#ffffff" {...O} strokeWidth={2.6} />
        <IconArt k={k} now={now} />
        {lines.map((t, i) => (
          <T key={t} x={0} y={118 + i * 36} t={t} size={30} c={PAL.navy} />
        ))}
      </g>
    </L>
  );
};

/** "springs into action": a turning gear above the pivot. */
const Gear: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const teeth = Array.from({ length: 8 }, (_, i) => <rect key={i} x={-10} y={-62} width={20} height={24} rx={4} transform={`rotate(${i * 45})`} />);
  return (
    <L kind="props">
      <g transform={`translate(${SAW.pivot.x} 505) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
        <g transform={`rotate(${(now * 120) % 360})`} fill="#9aa6b8" {...O} strokeWidth={2.4}>
          {teeth}
          <circle cx={0} cy={0} r={44} />
          <circle cx={0} cy={0} r={14} fill="#ffffff" />
        </g>
      </g>
    </L>
  );
};

/** "not two separate corners — overlapping regions": a panel with two circles that slide together. */
const Overlap: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = box(now, T6.neuro + 0.2, T6.law - 0.2);
  if (p <= 0.01) return null;
  const k = ease(now, T6.overlapping, T6.overlapping + 1.0);
  const dx = lerp(140, 55, k);
  const cx = 960;
  return (
    <L kind="overlay">
      <g transform={`translate(${cx} 335) scale(${Math.min(1.04, p)}) translate(${-cx} -335)`} opacity={clamp01(p * 1.6)}>
        <rect x={680} y={200} width={560} height={275} rx={22} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <circle cx={cx - dx} cy={322} r={80} fill={PAL.blue} opacity={0.75} />
        <circle cx={cx + dx} cy={322} r={80} fill={PAL.orange} opacity={0.75} />
        <circle cx={cx - dx} cy={322} r={80} fill="none" {...O} strokeWidth={2.4} />
        <circle cx={cx + dx} cy={322} r={80} fill="none" {...O} strokeWidth={2.4} />
        <T x={cx - dx} y={448} t="PLEASURE" size={28} c={PAL.blue} />
        <T x={cx + dx + (k > 0.5 ? 12 : 0)} y={448} t="PAIN" size={28} c={PAL.bad} />
      </g>
    </L>
  );
};

// ================================================================== the scene
export const FRAME6 = { kind: "rect" as const, x: SAW.frame.x, y: SAW.frame.y, w: SAW.frame.w, h: SAW.frame.h, rx: 12 };
export const HOST_X6 = 100; // 170 put his star on the beam end / the PLEASURE label
const Saw: React.FC<{ readonly now: number }> = ({ now }) => {
  const tilt = tiltAt(now);
  const pl = beamAt(-SAW.seat, tilt, 40); // pleasure seat top
  const s18 = ease(now, T6.watch, T6.watch + 0.4);
  const s19 = ease(now, T6.gremlins, T6.gremlins + 0.4);
  const hostO = ease(now, T6.neuro - 0.4, T6.neuro);
  const shot = now < T6.watch ? "rd-saw-a" : now < T6.catch ? "rd-saw-b" : "rd-saw-c";
  const dropsAt = [T6.surge, T6.workout, T6.those].find((t) => now >= t && now < t + 1.3);
  const mood = now > T6.catch - 0.2 && now < T6.oneMore ? "thinking" : now > T6.oneMore && now < T6.gremOff ? "worried" : now > T6.springs && now < T6.pushBack ? "surprised" : "happy";
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot={shot}>
        <SeesawBack sign={ease(now, T6.homeo - 0.1, T6.homeo + 0.4)} />
        <g opacity={1 - s18}>
          <FlowPic n={17} now={now} at={D0.to} shape={FRAME6} />
        </g>
        {s18 > 0.01 && (
          <g opacity={s18 * (1 - s19)}>
            <FlowPic n={18} now={now} at={T6.watch} shape={FRAME6} />
          </g>
        )}
        {s19 > 0.01 && (
          <g opacity={s19}>
            <FlowPic n={19} now={now} at={T6.gremlins} shape={FRAME6} />
          </g>
        )}
        <Overlap now={now} />
        <Gear now={now} p={box(now, T6.springs, T6.healthy)} />
        {/* icon pairs, one pair at a time */}
        <Icon k="hot" slot={0} lines={["TOO HOT", "SWEAT"]} p={box(now, T6.hot, T6.watch - 0.3)} now={now} />
        <Icon k="cold" slot={1} lines={["TOO COLD", "SHIVER"]} p={box(now, T6.cold, T6.watch - 0.3)} now={now} />
        <Icon k="snack" slot={0} lines={["SUGARY", "SNACKS"]} p={box(now, T6.snacks, T6.springs - 0.3)} now={now} />
        <Icon k="phone" slot={1} lines={["FAST", "VIDEOS"]} p={box(now, T6.scrolling, T6.springs - 0.3)} now={now} />
        <Icon k="gym" slot={0} lines={["HARD", "WORKOUT"]} p={box(now, T6.workout, T6.catch - 0.3)} now={now} />
        <Icon k="meal" slot={1} lines={["GREAT", "MEAL"]} p={box(now, T6.meal, T6.catch - 0.3)} now={now} />
        <Icon k="tv" slot={0} lines={["EPISODE", "ENDS"]} p={box(now, T6.episode, T6.waitOut - 0.3)} now={now} />
        <Icon k="cake" slot={1} lines={["LAST", "BITE"]} p={box(now, T6.dessert, T6.waitOut - 0.3)} now={now} />
        <Seesaw tilt={tilt} labels={ease(now, T6.pleasure, T6.pleasure + 0.4)} />
        {dropsAt !== undefined && <Drops x={pl.x} y={pl.y} p={(now - dropsAt) / 1.3} />}
        <Gremlins now={now} tilt={tilt} />
        {(() => {
          const p = box(now, T6.whisper, T6.waitOut - 0.2);
          if (p <= 0.01) return null;
          const g = beamAt(BEAM_D[1], tilt, BEAM_LIFT[1]);
          return (
            <Speech x={g.x + 40} y={g.y - 250} lines={["JUST ONE MORE."]} tx={g.x - 10} ty={g.y - 130} p={p} size={32} />
          );
        })()}
        {hostO > 0.01 && <HostLive now={now} x={HOST_X6} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={mood} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="NOT TWO SEPARATE CORNERS" p={box(now, T6.separate, T6.overlapping - 0.1)} size={38} />
        <Pill x={960} y={1005} t="OVERLAPPING · ONE BALANCE BEAM" p={box(now, T6.overlapping + 0.2, T6.law - 0.1)} size={38} />
        <Pill x={960} y={1005} t="HOMEOSTASIS = BACK TO LEVEL" p={box(now, T6.homeo + 0.5, T6.hot - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="A SURGE OF DOPAMINE" p={box(now, T6.surge, T6.springs - 0.1)} size={38} />
        <Pill x={960} y={1005} t="SELF-REGULATION KICKS IN" p={box(now, T6.springs, T6.lembke - 0.1)} size={38} />
        <Pill x={960} y={1005} t="NEUROADAPTATION GREMLINS · DR. ANNA LEMBKE" p={box(now, T6.gremlins, T6.healthy - 0.1)} size={34} />
        <Pill x={960} y={1005} t="HEALTHY SPIKE → RESETS CLEANLY" p={box(now, T6.resets, T6.catch - 0.1)} size={38} />
        <Pill x={960} y={1005} t="HERE IS THE CATCH" p={box(now, T6.catch, T6.pastLevel - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="PAST LEVEL → THE PAIN SIDE" p={box(now, T6.pastLevel + 0.2, T6.comeDown - 0.4)} size={38} />
        <Pill x={960} y={1005} t="THE COME-DOWN" p={box(now, T6.comeDown, T6.waitOut - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="WAIT IT OUT → BACK TO NORMAL" p={box(now, T6.waitOut + 0.2, ACT6_END)} size={38} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT6_SCENES = [
  mkScene("rd-living6", a0, D0.from, Living),
  crossScene("rd-dive-head", D0.from, D0.to, { outer: Living, inner: Saw, portal: headPortal, innerBg: "#8ecdf5" }),
  mkScene("rd-saw", D0.to, ACT6_END, Saw),
];

export const ACT6_SFX: SfxCue[] = [
  cue(D0.from + 0.05, "whoosh"),
  cue(T6.pleasure + 0.1, "pop-small"),
  cue(T6.pain + 0.1, "pop-small"),
  cue(T6.neuro + 0.2, "pop"),
  cue(T6.overlapping, "whoosh-soft"),
  cue(T6.homeo, "sparkle-twinkle", 0.5),
  cue(T6.hates + 0.2, "squeak", 0.4),
  cue(T6.hot, "pop-small"),
  cue(T6.cold, "pop-small"),
  cue(T6.watch, "whoosh-soft"),
  cue(T6.snacks, "pop"),
  cue(T6.scrolling, "pop-small"),
  cue(T6.surge + 0.4, "drip", 0.6),
  cue(T6.tips + 0.4, "clank", 0.45),
  cue(T6.springs, "click"),
  cue(T6.gremlins, "pop"),
  cue(ON1 + 0.4, "boing", 0.5),
  cue(T6.pushBack + 1.0, "click"),
  cue(T6.healthy + 0.3, "whoosh-soft"),
  cue(T6.workout, "pop-small"),
  cue(T6.workout + 0.4, "drip", 0.6),
  cue(T6.meal, "pop-small"),
  cue(ON2 + 0.4, "boing", 0.5),
  cue(T6.hopOff + 0.3, "whoosh-soft"),
  cue(T6.resets, "sparkle-twinkle", 0.5),
  cue(T6.catch, "pop"),
  cue(T6.those + 0.4, "drip", 0.6),
  cue(ON3 + 0.4, "boing", 0.5),
  cue(T6.painSide - 0.3, "squeak", 0.4),
  cue(T6.episode, "pop-small"),
  cue(T6.dessert, "pop-small"),
  cue(T6.oneMore - 0.1, "pop"),
  cue(T6.waitOut + 0.2, "clock-tick", 0.6),
  cue(T6.gremOff + 0.3, "whoosh-soft"),
  cue(T6.normal + 0.3, "ding", 0.5),
];
