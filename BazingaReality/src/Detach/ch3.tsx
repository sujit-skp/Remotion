// Story 13 · ACT III — THE FOUR HOOKS (SEG 7–11), CH2_END → "…hits your perimeter and bounces right off."
//  THE PIER AT DUSK (one long glide; Kai walks station to station; each hook's line catches his chest while its station
//  plays, never his head):
//  1  APPROVAL TAX (booth): the presentation easel, Marco's lukewarm "Interesting angle."; slides picked apart on the drive
//     home; the tax receipt; "their mood = your oxygen"; the boundary line bends; the honest test card; the debt doubles.
//  2  LAST WORD (mud pit): the rumour whispers; the itch; the endless explanation scroll; information ✗ → leverage; the
//     rope at his feet, tug-of-war in the mud, the afternoon gone; "facts · once · briefly · no heat"; he drops the rope.
//  3  CONTAGION (water steps): Sam's storm cloud, grey specks drift to Kai; Bowen (name tag, 1978 book card); two circles
//     that blur into one; the "EMPATH ★" badge; Sam in the water, Kai throws the ring from the post (stays on the dock);
//     the sponge; "that storm belongs to their nervous system, not mine".
//  4  OUTCOME (glass pedestal): the heart on the pedestal; sentence A ✓ / sentence B ✗; Jess's hand on the outcome; the
//     dating chips; Kai unclenches: voice, posture, no chasing, no over-explaining, the field.
//  P  PAUSE: the 5-second timer, the four hook cards; "hold it in your pocket"; (cream fill) → the Dojo.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HAND_FONT } from "../ExtremeWealth/lib/theme";
import { CH2_END } from "./ch2";
import { Speech, win } from "./lib/bits";
import { ActCard, Chain, ListRows } from "./lib/beats";
import { Jess, June, Kai, Marco, NameTag, PAL, Rex, Sam, Scientist } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Src, clamp01, ease, lerp, pop } from "./lib/kit";
import { FishHook } from "./lib/props";
import { mkScene } from "./lib/scene";
import { BEAM_Y, HOOKS, PIER_W, Pier } from "./lib/sets";
import { HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A0 = CH2_END - 1;
const mid = (a: string, b: string) => (endOf(a, A0) + at(b, A0)) / 2;
export const T3 = {
  h1: at("Hook One", A0),
  walk: at("You walk out of a presentation", A0),
  nod: at("gives a lukewarm nod", A0),
  angle: at("Interesting angle", A0),
  drive: at("You spend the drive home", A0),
  call: at("We call this the Approval Tax", A0),
  fee: at("It is the silent fee", A0),
  solvent: at("to stay solvent", A0),
  why: at("Here is why the Approval Tax", A0),
  oxygen: at("into your oxygen supply", A0),
  disappointed: at("look slightly disappointed", A0),
  bend: at("bend your boundaries", A0),
  test: at("But test yourself", A0),
  fair: at("whether your boundary was fair", A0),
  scramble: at("scramble and soften it", A0),
  betray: at("If you regularly betray", A0),
  audit: at("audit your life", A0),
  infinite: at("it is an infinite debt", A0),
  comply: at("You comply today", A0),
  up: at("the price goes up", A0),
  h2: at("Hook Two", A0),
  mis: at("Someone misunderstands you", A0),
  rumor: at("A rumor circulates", A0),
  itch: at("And an urgent, almost unbearable itch", A0),
  record: at("I have to set the record straight", A0),
  compose: at("You compose a long", A0),
  illusion: at("You are operating under the Last-Word Illusion", A0),
  info: at("an information problem", A0),
  paragraph: at("deliver the right paragraph", A0),
  often: at("Often, misunderstanding is not", A0),
  leverage: at("It is a leverage problem", A0),
  committed: at("When someone is committed to misreading you", A0),
  proof: at("It is proof that they can summon", A0),
  rope: at("like a rope someone tosses", A0),
  pull: at("If you pick up your end and pull", A0),
  win: at("you might win every single debate point", A0),
  lose: at("still lose the entire afternoon", A0),
  mud: at("tug-of-war in the mud", A0),
  good: at("If a misunderstanding involves genuine consequences", A0),
  once: at("you state the facts once", A0),
  still: at("And if someone still chooses", A0),
  keep: at("You let them keep it", A0),
  freedom: at("Letting someone be wrong about you", A0),
  h3: at("Hook Three", A0),
  walked: at("Have you ever walked into a room", A0),
  anxious: at("near someone who was anxious", A0),
  virus: at("like a virus", A0),
  contagion: at("Psychologists call that emotional contagion", A0),
  bowen: at("Murray Bowen", A0),
  book: at("Family Therapy in Clinical Practice", A0),
  diff: at("low Differentiation of Self", A0),
  ends: at("cannot easily tell where", A0),
  fixIt: at("they have to fix it", A0),
  culture: at("culture constantly rewards it", A0),
  empath: at("being an empath", A0),
  real: at("Real empathy means", A0),
  drowning: at("sit beside a drowning person", A0),
  throwR: at("throw them a rope", A0),
  under: at("pull you under", A0),
  enmesh: at("Enmeshment, absorbing", A0),
  sponge: at("It makes you an emotional sponge", A0),
  high: at("High differentiation", A0),
  belongs: at("That storm belongs to their nervous system", A0),
  care: at("I can care about them", A0),
  h4: at("Hook Four", A0),
  deepest: at("The fourth hook is the deepest", A0),
  yourself: at("You do it to yourself", A0),
  mutates: at("a healthy preference mutates", A0),
  listen: at("Listen to the difference", A0),
  sa: at("Sentence A", A0),
  sb: at("Sentence B", A0),
  notice: at("Notice what happens the instant", A0),
  whoever: at("controllable by whatever", A0),
  dating: at("In dating, Outcome Addiction", A0),
  disrespect: at("tolerate disrespect", A0),
  flags: at("ignore glaring red flags", A0),
  dry: at("every dry message", A0),
  death: at("feels like emotional death", A0),
  detachR: at("When you detach from the requirement", A0),
  eerie: at("something almost eerie happens", A0),
  octave: at("Your voice drops an octave", A0),
  posture: at("Your posture loosens", A0),
  chasing: at("You stop chasing", A0),
  overx: at("You stop over-explaining", A0),
  magnetic: at("magnetic person in the room", A0),
  pause: at("Pause right here", A0),
  outOf: at("Out of those four hooks", A0),
  close: at("hit a little too close to home", A0),
  pocket: at("Hold it in your pocket", A0),
  next: at("Because in the next section", A0),
  five: at("the five psychological laws", A0),
  bounces: at("bounces right off", A0),
};
const T = T3;
export const CH3_END = endOf("hits your perimeter and bounces right off.", A0) + 0.4;
void mid;

// ================================================================= stations + camera
const ST = HOOKS;
const KAI_SPOT = [ST[0] - 260, ST[1] - 330, ST[2] - 220, ST[3] - 330] as const;
const FX = [ST[0] + 60, ST[1], ST[2] + 80, ST[3] + 40] as const;
const ARRIVE = [CH2_END, T.h2, T.h3, T.h4] as const;
const KEYS: readonly CamKey[] = [
  [CH2_END, 1.0, FX[0], 540],
  [T.h2 - 0.8, 1.0, FX[0], 540],
  [T.h2 + 0.9, 1.0, FX[1], 540],
  [T.h3 - 0.8, 1.0, FX[1], 540],
  [T.h3 + 0.9, 1.0, FX[2], 540],
  [T.h4 - 0.8, 1.0, FX[2], 540],
  [T.h4 + 0.9, 1.0, FX[3], 540],
];
/** Kai's x: holds at each station, walks during the glides (returns x + whether walking). */
const kaiAt = (now: number) => {
  for (let i = 1; i < 4; i++) {
    const a = ARRIVE[i] - 0.8;
    const b = ARRIVE[i] + 0.9;
    if (now < a) return { x: KAI_SPOT[i - 1], walk: false };
    if (now < b) return { x: lerp(KAI_SPOT[i - 1], KAI_SPOT[i], ease(now, a, b)), walk: true };
  }
  return { x: KAI_SPOT[3], walk: false };
};
const station = (now: number) => (now < T.h2 ? 0 : now < T.h3 ? 1 : now < T.h4 ? 2 : 3);
const HOOK_Y = BEAM_Y + 130;
const HOOK_LINE = 110;
const LABELS = ["APPROVAL TAX", "LAST WORD", "CONTAGION", "OUTCOME"];

/** The line from a hook's barb to Kai's chest (hooked). */
const HookLine: React.FC<{ readonly hx: number; readonly kx: number; readonly p: number; readonly slack?: number }> = ({ hx, kx, p, slack = 0 }) => {
  if (p <= 0.01) return null;
  const x0 = hx - 72;
  const y0 = HOOK_Y + 100;
  const x1 = kx + 20;
  const y1 = 905 - 1.5 * 225;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + 30 + slack * 160;
  return <path d={`M ${x0} ${y0} Q ${mx} ${my} ${x1} ${y1}`} stroke="#c7ced9" strokeWidth={4} fill="none" pathLength={1} strokeDasharray={`${p} 1`} opacity={1 - slack * 0.6} />;
};

const PierView: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = kaiAt(now);
  const s = station(now);
  const hooked = [
    win(now, T.call, T.h2 - 1.0, 0.8, 0.5),
    win(now, T.itch, T.keep, 0.8, 0.6),
    win(now, T.virus, T.high, 0.8, 0.6),
    win(now, T.mutates, T.detachR + 0.5, 0.8, 0.6),
  ];
  // ---- station 1 props
  const slides = win(now, T.drive, T.call, 0.3, 0.4);
  const receipt = ease(now, T.fee, T.fee + 1.2) * (1 - ease(now, T.h2 - 1.0, T.h2 - 0.5));
  const debt = now < T.comply ? 1 : now < T.up ? 2 : 4 + Math.floor(ease(now, T.up, T.up + 2) * 4) * 4;
  const bend = ease(now, T.bend, T.bend + 1.0) * (1 - ease(now, T.h2 - 1.0, T.h2 - 0.4));
  // ---- station 2 props
  const scroll = win(now, T.compose, T.often, 0.3, 0.4);
  const rope = ease(now, T.rope + 0.2, T.rope + 1.0);
  const pulling = now > T.pull && now < T.good;
  const dropped = ease(now, T.keep, T.keep + 0.8);
  // ---- station 3 props
  const cloud = win(now, T.walked + 0.6, T.drowning - 0.2, 0.4, 0.4);
  const specks = ease(now, T.anxious, T.virus + 0.8) * (1 - ease(now, T.contagion + 1, T.contagion + 2));
  const inWater = now > T.drowning - 0.1 && now < T.h4 - 0.8;
  const ring = ease(now, T.throwR, T.throwR + 0.9);
  // ---- station 4 props
  const heart = pop(now, T.mutates);
  const jessHand = ease(now, T.whoever, T.whoever + 0.6) * (1 - ease(now, T.detachR, T.detachR + 0.8));
  const calm = ease(now, T.eerie, T.eerie + 1.0);
  const kaiExpr =
    s === 0 ? (now < T.nod ? "happy" : now < T.drive ? "neutral" : "worried")
      : s === 1 ? (now < T.keep ? (pulling ? "angry" : "worried") : "happy")
        : s === 2 ? (now < T.real ? "worried" : "neutral")
          : calm > 0.5 ? "happy" : now > T.yourself ? "worried" : "neutral";
  return (
    <SafeShot now={now} keys={KEYS} worldW={PIER_W}>
      <Pier t={now}>
        {ST.map((x, i) => (
          <FishHook key={x} x={x} y={HOOK_Y} line={HOOK_LINE} label={LABELS[i]} n={i + 1} swing={Math.sin(now * 1.3 + i) * 3} glint={i === s ? 0.5 + 0.5 * Math.sin(now * 4) : 0} />
        ))}
        {ST.map((x, i) => (
          <HookLine key={`l${x}`} hx={x} kx={k.x} p={hooked[i]} slack={i === 1 ? dropped : i === 3 ? calm : 0} />
        ))}
        {/* 1 · easel + Marco */}
        <g stroke={PAL.ink} strokeWidth={2.2}>
          <path d={`M ${ST[0] - 640} 905 L ${ST[0] - 560} 560 M ${ST[0] - 400} 905 L ${ST[0] - 480} 560`} strokeWidth={8} stroke="#7a4e32" />
          <rect x={ST[0] - 660} y={430} width={280} height={190} rx={8} fill="#fffaf0" />
          <path d={`M ${ST[0] - 630} 580 L ${ST[0] - 580} 540 L ${ST[0] - 530} 560 L ${ST[0] - 470} 480 L ${ST[0] - 410} 500`} stroke={PAL.teal} strokeWidth={6} fill="none" />
        </g>
        {slides > 0.01 &&
          [0, 1, 2].map((i) => (
            <g key={i} opacity={slides} transform={`translate(${ST[0] - 520 - i * 80} ${400 - 70 * i - 20 * Math.sin(now * 3 + i)}) rotate(${12 - i * 12})`}>
              <rect x={-50} y={-34} width={100} height={68} rx={6} fill="#fffaf0" stroke={PAL.ink} strokeWidth={2.2} />
              <path d="M -16 -14 L 16 14 M 16 -14 L -16 14" stroke={PAL.bad} strokeWidth={6} strokeLinecap="round" />
            </g>
          ))}
        <Marco x={ST[0] + 150} y={905} scale={1.45} facing={-1} expression={now > T.disappointed && now < T.test ? "sad" : "smug"} opacity={s === 0 && now < T.h2 - 0.6 ? 1 : 0} />
        {receipt > 0.01 && (
          <g transform={`translate(${ST[0] + 400} ${905 - 400})`} opacity={receipt}>
            <rect x={-120} y={-20} width={240} height={30 + 190 * receipt} fill="#fffaf0" stroke={PAL.ink} strokeWidth={2.2} />
            <Txt x={0} y={40} t="APPROVAL TAX" size={30} color={PAL.navy} />
            {receipt > 0.6 && <Txt x={0} y={110} t={`DUE: $${debt}`} size={44} color={PAL.bad} />}
            {receipt > 0.8 && <Txt x={0} y={170} t="paid daily" size={28} color={PAL.navy} />}
          </g>
        )}
        {bend > 0.01 && (
          <path d={`M ${KAI_SPOT[0] + 140} 905 Q ${KAI_SPOT[0] + 160 - 120 * bend} 760 ${KAI_SPOT[0] + 140} 600`} stroke={PAL.teal} strokeWidth={10} strokeDasharray="22 14" fill="none" opacity={0.9} />
        )}
        {/* 2 · mud pit: Rex + June */}
        <Rex x={ST[1] + 360} y={905} scale={1.45} facing={-1} expression={pulling ? "grin" : "smug"} leftArm={pulling ? 80 : 20} rightArm={pulling ? 80 : 20} opacity={now > T.h2 - 1 && now < T.h3 - 0.6 ? 1 : 0} />
        <June x={ST[1] + 600} y={905} scale={1.4} facing={-1} expression="smug" opacity={now > T.h2 - 1 && now < T.h3 - 0.6 ? 1 : 0} />
        {now > T.rumor && now < T.compose && (
          <g opacity={win(now, T.rumor, T.compose - 0.2, 0.3, 0.3)}>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${ST[1] + 470 + i * 40} ${240 - i * 46})`}>
                <ellipse rx={60} ry={30} fill="#fffaf0" stroke={PAL.ink} strokeWidth={2.2} />
                <Txt x={0} y={10} t="psst…" size={26} color={PAL.navy} />
              </g>
            ))}
          </g>
        )}
        {scroll > 0.01 && (
          <g opacity={scroll}>
            <rect x={k.x + 60} y={905 - 1.5 * 200} width={120} height={60 + 230 * ease(now, T.compose, T.compose + 2.4)} fill="#fffaf0" stroke={PAL.ink} strokeWidth={2.2} />
            {Array.from({ length: Math.floor(6 * ease(now, T.compose, T.compose + 2.4)) }, (_, i) => (
              <path key={i} d={`M ${k.x + 76} ${905 - 1.5 * 200 + 26 + i * 44} L ${k.x + 164} ${905 - 1.5 * 200 + 26 + i * 44}`} stroke={PAL.navy} strokeWidth={4} />
            ))}
          </g>
        )}
        {rope > 0.01 && (
          <path
            d={dropped > 0.01
              ? `M ${ST[1] + 280} ${905 - 1.45 * 200} Q ${ST[1]} ${905 + 10} ${ST[1] - 330 + 90 * dropped} 905`
              : `M ${lerp(ST[1] + 280, ST[1] + 280, rope)} ${905 - 1.45 * 200} Q ${ST[1]} ${pulling ? 905 - 120 : 905} ${lerp(ST[1] + 100, k.x + 70, pulling ? 1 : rope * 0.0)} ${pulling ? 905 - 1.5 * 200 : 905}`}
            stroke="#c99a62"
            strokeWidth={10}
            fill="none"
            strokeLinecap="round"
          />
        )}
        {pulling &&
          [0, 1, 2, 3].map((i) => (
            <circle key={i} cx={ST[1] - 200 + i * 130 + 20 * Math.sin(now * 5 + i)} cy={880 - 50 * Math.abs(Math.sin(now * 4 + i * 1.3))} r={14} fill="#6f523a" stroke={PAL.ink} strokeWidth={1.6} />
          ))}
        {/* 3 · contagion: Sam (dock, then the water); Bowen */}
        <Sam x={ST[2] + 380} y={905} scale={1.45} facing={-1} expression="worried" sweat={2} opacity={now > T.h3 - 1 && now < T.drowning - 0.1 ? 1 : 0} />
        {cloud > 0.01 && (
          <g opacity={cloud} transform={`translate(${ST[2] + 380} ${905 - 1.45 * 470})`}>
            <path d="M -110 30 Q -120 -30 -60 -30 Q -40 -80 20 -60 Q 80 -90 100 -30 Q 140 -20 120 30 Z" fill="#7d8597" stroke={PAL.ink} strokeWidth={2.2} />
            <path d="M -40 40 l -14 30 M 10 40 l -14 30 M 60 40 l -14 30" stroke="#a8dadc" strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
        {specks > 0.01 &&
          Array.from({ length: 10 }, (_, i) => {
            const u = (now * 0.5 + i / 10) % 1;
            return <circle key={i} cx={lerp(ST[2] + 320, k.x + 40, u)} cy={420 + 60 * Math.sin(i * 2 + now * 2)} r={8} fill="#8a94a6" opacity={specks * (1 - Math.abs(u - 0.5))} stroke="none" />;
          })}
        {now > T.bowen - 0.3 && now < T.culture && (
          <g opacity={win(now, T.bowen - 0.3, T.culture - 0.3, 0.3, 0.3)}>
            <Scientist who="bowen" x={ST[2] - 620} y={905} scale={1.35} expression="happy" rightArm={60} />
            <NameTag x={ST[2] - 620} y={905 - 1.35 * 470} name="MURRAY BOWEN" sub="family therapist" />
          </g>
        )}
        {inWater && (
          <g>
            <svg x={ST[2] + 250} y={0} width={440} height={712} viewBox={`${ST[2] + 250} 0 440 712`} overflow="hidden">
              <Sam x={ST[2] + 470} y={1000} scale={1.25} facing={-1} expression="shock" leftArm={150 + 15 * Math.sin(now * 8)} rightArm={150 + 15 * Math.cos(now * 8)} />
            </svg>
            <rect x={ST[2] + 300} y={690} width={360} height={215} fill="#5aa9c9" stroke="none" />
            <path d={`M ${ST[2] + 300} 690 q 45 -14 90 0 t 90 0 t 90 0 t 90 0`} stroke="#8fd0e6" strokeWidth={5} fill="none" />
          </g>
        )}
        {ring > 0.01 && inWater && (
          <g>
            <path d={`M ${ST[2] + 178} ${905 - 120} Q ${lerp(ST[2] + 178, ST[2] + 400, 0.5)} ${lerp(785, 620, ring)} ${lerp(ST[2] + 178, ST[2] + 400, ring)} ${lerp(835, 690, ring)}`} stroke="#c99a62" strokeWidth={5} fill="none" />
            <circle cx={lerp(ST[2] + 178, ST[2] + 400, ring)} cy={lerp(835, 690, ring) - Math.sin(ring * Math.PI) * 120} r={30} fill="none" stroke="#e76f51" strokeWidth={12} />
          </g>
        )}
        {/* 4 · outcome: heart on the glass pedestal, Jess */}
        {heart > 0.01 && (
          <g transform={`translate(${ST[3]} ${905 - 400}) scale(${Math.min(1.1, heart) * (1 + 0.05 * Math.sin(now * 4))})`}>
            <path d="M 0 40 C -70 -10 -60 -70 -20 -70 C -6 -70 0 -58 0 -50 C 0 -58 6 -70 20 -70 C 60 -70 70 -10 0 40 Z" fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.6} />
          </g>
        )}
        <Jess x={ST[3] + 330} y={905} scale={1.45} facing={-1} expression={jessHand > 0.5 ? "smug" : "neutral"} leftArm={14} rightArm={14 + 70 * jessHand} opacity={now > T.h4 - 1 && now < CH3_END ? 1 : 0} />
        {/* Kai (walks between stations) */}
        <Kai x={k.x} y={905} scale={1.5} expression={kaiExpr} walkPhase={k.walk ? now * 7 : undefined} field={s === 3 ? calm : s === 2 ? ease(now, T.high, T.high + 0.8) * (1 - ease(now, T.h4 - 1, T.h4 - 0.4)) : s === 1 ? dropped * (1 - ease(now, T.h3 - 1, T.h3 - 0.4)) : 0} fieldPulse={now} leftArm={pulling ? 80 : 14} rightArm={pulling ? 80 : s === 2 && ring > 0.01 && ring < 0.99 ? 120 : 14} sweat={pulling ? 2 : 0} />
        <HostLive now={now} x={ST[3] + 640} y={905} scale={0.66} pose="free" leftArm={20} rightArm={115} pointer="point" facing={-1} mood="happy" opacity={now > T.pause - 0.4 ? 1 : 0} />
      </Pier>
    </SafeShot>
  );
};

const PierOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const q = win(now, T.test, T.betray + 0.4, 0.4, 0.4);
  const infoBoard = win(now, T.info - 0.2, T.committed + 1.5, 0.3, 0.4);
  const facts = win(now, T.once - 0.2, T.still, 0.3, 0.3);
  const circles = win(now, T.ends - 0.2, T.culture - 0.2, 0.3, 0.3);
  const merge = ease(now, T.ends, T.fixIt + 1.2);
  const ab = win(now, T.sa - 0.2, T.dating - 0.3, 0.3, 0.4);
  const dating = win(now, T.dating, T.detachR - 0.2, 0.3, 0.4);
  const gains = win(now, T.octave - 0.2, T.pause - 0.3, 0.3, 0.4);
  const pause = win(now, T.pause - 0.1, T.next + 1.0, 0.3, 0.5);
  return (
    <g>
      <ActCard now={now} at={T.h1 - 0.1} out={T.walk + 0.6} n="HOOK 1" title="THE APPROVAL TAX" color={PAL.teal} />
      <ActCard now={now} at={T.h2 - 0.1} out={T.mis + 0.3} n="HOOK 2" title="THE LAST-WORD ILLUSION" color={PAL.blue} />
      <ActCard now={now} at={T.h3 - 0.1} out={T.walked + 0.6} n="HOOK 3" title="CONTAGION & ENMESHMENT" color={PAL.plum} />
      <ActCard now={now} at={T.h4 - 0.1} out={T.deepest + 0.8} n="HOOK 4" title="OUTCOME ADDICTION" color={PAL.coral} />
      {now > T.nod && now < T.drive && <Speech x={1380} y={250} lines={["Interesting angle."]} tx={1110} ty={380} p={pop(now, T.angle - 0.2)} size={44} />}
      <HandCaption now={now} text="their mood = your oxygen" start={T.oxygen - 0.3} end={T.oxygen + 0.8} hide={T.test - 0.2} x={1275} y={180} size={50} anchor="start" light={false} />
      {q > 0.01 && (
        <g opacity={q}>
          <rect x={1220} y={100} width={640} height={250} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1540} y={160} t="THE HONEST TEST" size={40} color={PAL.navy} />
          <ListRows
            now={now}
            x={1300}
            y={232}
            gap={75}
            size={36}
            color={PAL.ink}
            hand
            rows={[
              { t: "Was my boundary fair?", at: T.fair, mark: "tick" },
              { t: "Soften it so they stop frowning", at: T.scramble, mark: "cross" },
            ]}
          />
        </g>
      )}
      <HandCaption now={now} text="they never earned the right to audit you" start={T.audit - 1.2} end={T.audit + 0.4} hide={T.infinite - 0.1} x={960} y={150} size={54} light={false} />
      <HandCaption now={now} text="an infinite debt" start={T.infinite} end={T.infinite + 1.2} hide={T.h2 - 1.0} x={1300} y={1010} size={60} light={false} />
      <HandCaption now={now} text="I have to set the record straight!" start={T.record} end={T.record + 1.4} hide={T.compose + 0.2} x={960} y={160} size={56} light={false} />
      {infoBoard > 0.01 && (
        <g opacity={infoBoard}>
          <rect x={1240} y={100} width={600} height={210} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <ListRows
            now={now}
            x={1320}
            y={180}
            gap={85}
            size={40}
            color={PAL.ink}
            rows={[
              { t: "information problem", at: T.info, mark: "cross", markAt: T.often },
              { t: "leverage problem", at: T.leverage, mark: "tick" },
            ]}
          />
        </g>
      )}
      {now > T.win && now < T.good && (
        <g opacity={win(now, T.win, T.good - 0.2, 0.3, 0.3)}>
          {["+1 point", "+1 point", "+1 point"].map((p, i) => (
            <g key={i} opacity={pop(now, T.win + 0.3 * i) > 0 ? 1 : 0}>
              <rect x={1300 + i * 180} y={130} width={160} height={60} rx={20} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
              <Txt x={1380 + i * 180} y={172} t={p} size={30} color={PAL.blue} />
            </g>
          ))}
          {now > T.lose && (
            <g>
              <rect x={1300} y={220} width={520} height={70} rx={20} fill={PAL.bad} stroke={PAL.ink} strokeWidth={2.4} />
              <Txt x={1560} y={268} t="AFTERNOON: GONE" size={38} color={PAL.paper} />
            </g>
          )}
        </g>
      )}
      {facts > 0.01 && (
        <g opacity={facts}>
          <rect x={1240} y={100} width={620} height={120} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1550} y={176} t="facts · once · briefly · no heat" size={38} color={PAL.navy} font={HAND_FONT} />
        </g>
      )}
      <HandCaption now={now} text="you let them keep it" start={T.keep} end={T.keep + 1} hide={T.h3 - 1} x={1300} y={160} size={64} light={false} />
      {pop(now, T.contagion) > 0.01 && now < T.bowen && <Src x={1500} y={150} t="EMOTIONAL CONTAGION" p={pop(now, T.contagion)} />}
      {now > T.book - 0.2 && now < T.culture && (
        <g opacity={win(now, T.book - 0.2, T.culture - 0.3, 0.3, 0.3)}>
          <rect x={1395} y={100} width={440} height={180} rx={16} fill="#2f5d50" stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1615} y={155} t="Family Therapy in" size={34} color="#fdf6e3" />
          <Txt x={1615} y={198} t="Clinical Practice" size={34} color="#fdf6e3" />
          <Txt x={1615} y={252} t="Murray Bowen · 1978" size={28} color="#ffd75e" />
        </g>
      )}
      {now > T.diff && now < T.ends && (
        <g>
          <HandCaption now={now} text="low differentiation" start={T.diff} end={T.diff + 0.8} hide={T.ends - 0.1} x={1375} y={390} size={50} anchor="start" light={false} />
          <HandCaption now={now} text="of self" start={T.diff + 0.8} end={T.diff + 1.2} hide={T.ends - 0.1} x={1375} y={452} size={50} anchor="start" light={false} />
        </g>
      )}
      {circles > 0.01 && (
        <g opacity={circles}>
          <circle cx={1600 - 100 * (1 - merge)} cy={620} r={110} fill="#a8dadc" opacity={0.7} stroke={PAL.ink} strokeWidth={2.6} />
          <circle cx={1600 + 100 * (1 - merge)} cy={620} r={110} fill="#f4a261" opacity={0.6} stroke={PAL.ink} strokeWidth={2.6} />
          <Txt x={1600 - 130 * (1 - merge)} y={780} t="you" size={40} color={PAL.navy} />
          <Txt x={1600 + 130 * (1 - merge)} y={780} t="them" size={40} color={PAL.navy} />
        </g>
      )}
      {now > T.empath && now < T.real && (
        <g transform={`translate(1500 260) rotate(-6) scale(${Math.min(1.1, pop(now, T.empath))})`}>
          <rect x={-200} y={-60} width={400} height={120} rx={60} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={0} y={20} t="★ EMPATH ★" size={52} color={PAL.ink} />
        </g>
      )}
      {now > T.sponge && now < T.high && (
        <g transform={`translate(1500 260) scale(${Math.min(1.1, pop(now, T.sponge))})`}>
          <rect x={-140} y={-80} width={280} height={160} rx={30} fill="#f7d76a" stroke={PAL.ink} strokeWidth={3} />
          {[[-80, -30], [-20, 20], [50, -40], [80, 30], [-60, 40], [10, -50]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={14} fill="#e0b84a" stroke="none" />
          ))}
          <Txt x={0} y={130} t="a sponge" size={44} color={PAL.navy} />
        </g>
      )}
      <HandCaption now={now} text="their storm · not mine" start={T.belongs} end={T.belongs + 1.6} hide={T.h4 - 0.8} x={1300} y={160} size={62} light={false} />
      {ab > 0.01 && (
        <g opacity={ab}>
          {[
            { h: "SENTENCE A", l: ["I'd like them to choose me.", "I'll show up honestly."], at: T.sa, m: "tick" as const },
            { h: "SENTENCE B", l: ["If they pull away,", "something's broken in me."], at: T.sb, m: "cross" as const },
          ].map((c, i) =>
            pop(now, c.at) > 0.01 ? (
              <g key={c.h} transform={`translate(${520 + i * 880} 165) scale(${0.7 + 0.3 * Math.min(1, pop(now, c.at))})`}>
                <rect x={-380} y={-130} width={760} height={190} rx={26} fill={i ? "#f3d8c8" : "#d7eef0"} stroke={PAL.ink} strokeWidth={3} />
                <Txt x={0} y={-82} t={c.h} size={40} color={PAL.navy} />
                {c.l.map((l, j) => (
                  <text key={l} x={0} y={-28 + j * 50} textAnchor="middle" fontFamily={HAND_FONT} fontSize={40} fill={PAL.ink} stroke="none">
                    {l}
                  </text>
                ))}
                {now > T.notice && (
                  <g transform="translate(350 -130)">
                    <circle r={30} fill={c.m === "tick" ? PAL.good : PAL.bad} stroke={PAL.ink} strokeWidth={2.4} />
                    <path d={c.m === "tick" ? "M -13 0 L -4 11 L 14 -12" : "M -11 -11 L 11 11 M 11 -11 L -11 11"} stroke={PAL.paper} strokeWidth={6} fill="none" strokeLinecap="round" />
                  </g>
                )}
              </g>
            ) : null,
          )}
        </g>
      )}
      {dating > 0.01 && (
        <g opacity={dating}>
          <rect x={1160} y={50} width={700} height={270} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1510} y={110} t="IN DATING" size={44} color={PAL.navy} />
          <ListRows
            now={now}
            x={1250}
            y={175}
            gap={58}
            size={36}
            color={PAL.ink}
            hand
            rows={[
              { t: "tolerate disrespect", at: T.disrespect },
              { t: "ignore red flags", at: T.flags },
              { t: "over-read dry messages", at: T.dry },
            ]}
          />
        </g>
      )}
      {gains > 0.01 && (
        <g opacity={gains}>
          <rect x={1180} y={50} width={660} height={270} rx={26} fill="#d7eef0" stroke={PAL.ink} strokeWidth={3} />
          <ListRows
            now={now}
            x={1270}
            y={115}
            gap={58}
            size={38}
            color={PAL.ink}
            rows={[
              { t: "voice drops", at: T.octave, mark: "tick" },
              { t: "posture loosens", at: T.posture, mark: "tick" },
              { t: "no chasing", at: T.chasing, mark: "tick" },
              { t: "no over-explaining", at: T.overx, mark: "tick" },
            ]}
          />
        </g>
      )}
      {pause > 0.01 && (
        <g opacity={pause}>
          <g transform="translate(260 200)">
            <circle r={110} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
            <Txt x={0} y={36} t={String(Math.max(1, 5 - Math.floor(Math.max(0, now - T.pause - 0.5))))} size={110} color={PAL.teal} />
          </g>
          {LABELS.map((l, i) => {
            const p = pop(now, T.outOf + 0.6 + i * 0.6);
            if (p <= 0.01) return null;
            const glow = now > T.close && i === 0 ? 0 : 0;
            return (
              // two chips left of the hook, two right of its tag, all above the tag (it stays readable)
              <g key={l} transform={`translate(${[545, 810, 1345, 1610][i]} 150) scale(${0.7 + 0.3 * Math.min(1, p)})`} opacity={clamp01(p * 1.6)}>
                <rect x={-128} y={-55} width={256} height={110} rx={22} fill={[PAL.teal, PAL.blue, PAL.plum, PAL.coral][i]} stroke={PAL.ink} strokeWidth={3} opacity={1 - glow} />
                <Txt x={0} y={-8} t={`HOOK ${i + 1}`} size={28} color={PAL.paper} />
                <Txt x={0} y={32} t={l} size={l.length > 10 ? 26 : 32} color={PAL.paper} />
              </g>
            );
          })}
          <HandCaption now={now} text="hold it in your pocket" start={T.pocket} end={T.pocket + 1} hide={T.next + 0.8} x={960} y={1030} size={62} />
        </g>
      )}
      <HandCaption now={now} text="five laws · chaos bounces off" start={T.five} end={T.five + 1.6} hide={CH3_END} x={960} y={1030} size={62} />
    </g>
  );
};
const viewPier = (now: number) => (
  <g>
    <PierView now={now} />
    <PierOverlay now={now} />
  </g>
);

const Body: React.FC<{ readonly now: number }> = ({ now }) => <Chain now={now} steps={[{ until: CH3_END + 999, view: viewPier }]} />;
export const CH3_SCENES = [mkScene("Act3-Hooks", CH2_END, CH3_END, Body)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const CH3_SFX: SfxCue[] = [
  t(CH2_END + 0.1, "sea-waves-synth", 0.5),
  t(T.h1 - 0.1, "swipe"),
  t(T.nod, "pop-small"),
  t(T.angle - 0.2, "pop"),
  t(T.drive, "whoosh-soft"),
  t(T.call, "whoosh-soft"),
  t(T.fee, "swipe"),
  t(T.solvent, "clink"),
  t(T.oxygen - 0.3, "marker"),
  t(T.bend, "squeak"),
  t(T.test, "swipe"),
  t(T.fair, "click"),
  t(T.scramble, "click"),
  t(T.audit - 1.2, "marker"),
  t(T.comply, "clink"),
  t(T.up, "clink"),
  t(T.h2 - 0.8, "footsteps"),
  t(T.h2 - 0.1, "swipe"),
  t(T.rumor, "pop-small"),
  t(T.record, "marker"),
  t(T.compose, "marker"),
  t(T.info, "pop-small"),
  t(T.often, "pop"),
  t(T.leverage, "ding"),
  t(T.rope + 0.2, "whoosh-soft"),
  t(T.pull, "splat"),
  t(T.win, "pop-small"),
  t(T.win + 0.3, "pop-small"),
  t(T.win + 0.6, "pop-small"),
  t(T.lose, "sad-trombone", 0.5),
  t(T.once - 0.2, "swipe"),
  t(T.keep, "heavenly-shimmer"),
  t(T.h3 - 0.8, "footsteps"),
  t(T.h3 - 0.1, "swipe"),
  t(T.anxious, "thunder", 0.5),
  t(T.contagion, "pop-small"),
  t(T.bowen, "pop-small"),
  t(T.book - 0.2, "swipe"),
  t(T.ends, "bubbles"),
  t(T.empath, "sparkle-twinkle"),
  t(T.drowning - 0.1, "splash"),
  t(T.throwR, "whoosh"),
  t(T.sponge, "squeak"),
  t(T.belongs, "marker"),
  t(T.h4 - 0.8, "footsteps"),
  t(T.h4 - 0.1, "swipe"),
  t(T.mutates, "pop"),
  t(T.sa, "swipe"),
  t(T.sb, "swipe"),
  t(T.notice, "pop"),
  t(T.whoever, "click"),
  t(T.dating, "swipe"),
  t(T.disrespect, "pop-small"),
  t(T.flags, "pop-small"),
  t(T.dry, "pop-small"),
  t(T.eerie, "heavenly-shimmer"),
  t(T.octave, "click"),
  t(T.posture, "click"),
  t(T.chasing, "click"),
  t(T.overx, "click"),
  t(T.pause, "clock-tick"),
  t(T.outOf + 0.6, "pop-small"),
  t(T.outOf + 1.2, "pop-small"),
  t(T.outOf + 1.8, "pop-small"),
  t(T.outOf + 2.4, "pop-small"),
  t(T.pocket, "marker"),
  t(T.five, "ding"),
];
