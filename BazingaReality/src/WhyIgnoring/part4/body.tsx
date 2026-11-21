// Part 4 (6:01.6 – 7:48.0): four needs crack on the case board → "control": words bounce off empty air →
// why it can hit women harder (sofa, heart-thread, oxytocin, snap, cortisol gauge, "LOGIC" torn) →
// the demand-withdraw trap in the hallway (loop, Biscuit chases his tail, 74 studies) → Gottman's stonewalling.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Dog, Ethan, Maya } from "../lib/cast";
import { PAL } from "../lib/palette";
import { BOARD, Cam04, Hallway, LivingRoom, MindOffice, Stage04 } from "../lib/places";
import { at } from "../lib/words";
import { Mind } from "../part3/body";

export const PART4_START = at("Researchers say being");
export const PART4_END = at("So if logic");

const T = {
  four: at("four basic needs"),
  belonging: at("Belonging"),
  esteem: at("Self-esteem"),
  control: at("Control. And"),
  matter: at("you matter at"),
  fight: at("A fight might"),
  allFour: at("after all four"),
  cruelest: at("control is the cruelest"),
  argue: at("can't argue"),
  air: at("lands in empty"),
  anyone: at("this hurts anyone"),
  women: at("hit women"),
  weakness: at("not weakness"),
  wiring: at("It's wiring"),
  idea: at("One idea is"),
  oxytocin: at("hormone oxytocin"),
  close: at("close relationships close"),
  cut: at("connection is cut"),
  louder: at("ring even louder"),
  stress: at("Stress hormones"),
  settle: at("body to settle"),
  tell: at("You can tell"),
  childish: at("being childish"),
  logical: at("logical brain"),
  logic: at("care about logic"),
  trap: at("feeds a trap"),
  dw: at("demand-withdraw pattern"),
  pushes: at("partner pushes"),
  quiet: at("goes quiet and"),
  harder: at("pushes harder"),
  quieter: at("even quieter"),
  round: at("Round and round"),
  dog: at("a dog chasing"),
  review: at("A review of"),
  linked: at("linked this pattern"),
  keeps: at("keeps the fight"),
  gottman: at("John Gottman"),
  stonewall: at("stonewalling"),
  studies: at("In his studies"),
  breakup: at("predicted a break-up"),
};

const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 30, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

const Card: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly s: number; readonly fill?: string; readonly rot?: number; readonly children?: React.ReactNode }> = ({ x, y, w, h, s, fill = PAL.paper, rot = 0, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} />
      {children}
    </g>
  );

const Crack: React.FC<{ readonly k: number }> = ({ k }) =>
  k <= 0 ? null : (
    <path
      d="M -10 -60 L 6 -24 L -12 0 L 10 30 L -4 60"
      fill="none"
      stroke={PAL.ink}
      strokeWidth={4}
      strokeDasharray="200"
      strokeDashoffset={200 * (1 - Math.min(1, k))}
    />
  );

// =====================================================================
// A. Four needs on the board
// =====================================================================
const NEEDS = [
  { t: "BELONG", at: T.belonging },
  { t: "SELF-ESTEEM", at: T.esteem },
  { t: "CONTROL", at: T.control },
  { t: "MEANING", at: T.matter },
];
const Needs: React.FC<{ readonly now: number }> = ({ now }) => {
  const header = popAt(now, T.four);
  const all = ramp(now, T.allFour, T.allFour + 0.6);
  const fightOne = ramp(now, T.fight + 0.6, T.fight + 1.0) * (1 - ramp(now, T.allFour - 0.4, T.allFour));
  return (
    <MindOffice strings={0}>
      {/* cover the old evidence with a clean paper sheet */}
      <rect x={BOARD.x + 20} y={BOARD.y + 20} width={BOARD.w - 40} height={BOARD.h - 40} rx={8} fill={PAL.cream} stroke={PAL.ink} strokeWidth={2} opacity={ramp(now, PART4_START, PART4_START + 0.5)} />
      <Card x={960} y={BOARD.y + 70} w={520} h={80} s={header}>
        <Txt y={13} t="4 BASIC NEEDS" size={40} />
      </Card>
      {NEEDS.map((n, i) => {
        const s = popAt(now, n.at);
        const crack = i === 0 && fightOne > 0 ? fightOne : all;
        return (
          <Card key={n.t} x={BOARD.x + 120 + i * 187} y={BOARD.y + 270} w={170} h={200} s={s} rot={(i % 2 ? 2 : -2) * (1 + crack)}>
            <circle cx={0} cy={-40} r={36} fill={[PAL.blue, PAL.mustard, PAL.teal, PAL.plum][i]} />
            <Txt y={60} t={n.t} size={n.t.length > 8 ? 22 : 28} />
            <Crack k={crack} />
          </Card>
        );
      })}
      <g transform="translate(1180 905)">
        <Brain x={0} y={0} scale={0.9} mood={all > 0.5 ? "sad" : "worried"} leftArm={all > 0.5 ? 10 : 20} rightArm={all > 0.5 ? 10 : 60} />
      </g>
    </MindOffice>
  );
};

// B. "Control": words bounce off empty air
const BOUNCE = [0, 1.1, 2.2, 3.3];
const EmptyAir: React.FC<{ readonly now: number }> = ({ now }) => {
  return (
    <g>
      <rect width={1920} height={1080} fill={PAL.lavender} />
      <rect x={0} y={860} width={1920} height={220} fill="#bfa9d6" stroke={PAL.ink} strokeWidth={2.2} />
      {/* invisible wall */}
      <path d="M 1260 160 L 1260 860" stroke={PAL.paper} strokeWidth={6} strokeDasharray="18 16" opacity={0.9} />
      <Maya x={620} y={865} scale={1.35} expression={now > T.air ? "sad" : "worried"} rightArm={now < T.air + 0.5 ? 70 : 14} leftArm={14} />
      {BOUNCE.map((d, i) => {
        const t0 = T.argue - 0.3 + d;
        const k = (now - t0) / 1.4;
        if (k < 0 || k > 1) return null;
        const words = ["please talk", "why?", "hello?", "anything?"][i];
        const x = k < 0.55 ? lerp(760, 1150, k / 0.55) : lerp(1150, 1080, (k - 0.55) / 0.45);
        const y = k < 0.55 ? 420 - i * 20 : lerp(420 - i * 20, 900, Math.pow((k - 0.55) / 0.45, 2));
        const r = k < 0.55 ? 0 : (k - 0.55) * 160;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x={-110} y={-34} width={220} height={68} rx={26} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.2} />
            <Txt y={11} t={words} size={32} c={PAL.paper} hand />
          </g>
        );
      })}
      <Card x={960} y={140} w={520} h={90} s={popAt(now, T.cruelest)}>
        <Txt y={15} t="NO CONTROL" size={44} c={PAL.bad} />
      </Card>
    </g>
  );
};

// =====================================================================
// C. Women: sofa, heart-thread, gauge, LOGIC sign
// =====================================================================
const Women: React.FC<{ readonly now: number }> = ({ now }) => {
  const thread = ramp(now, T.anyone, T.women);
  const snapped = now > T.cut + 0.3;
  const snapK = ramp(now, T.cut + 0.3, T.cut + 1.0);
  const oxy = popAt(now, T.oxytocin);
  const labelOut = 1 - ramp(now, T.cut, T.cut + 0.3);
  const wiring = popAt(now, T.wiring) * (1 - ramp(now, T.idea + 1.5, T.idea + 2));
  const gauge = popAt(now, T.stress);
  const level = ramp(now, T.stress + 0.3, T.settle);
  const bubble = popAt(now, T.childish - 0.6) * (1 - ramp(now, T.logic + 0.4, T.logic + 0.9));
  const sign = popAt(now, T.logical);
  const torn = ramp(now, T.logic, T.logic + 0.5);
  const brainIn = popAt(now, T.logical - 0.3);
  const ethanTurn = now > T.cut;
  const pulse = 0.85 + 0.15 * Math.sin(now * 5);
  return (
    <LivingRoom lamp={1}>
      <Maya x={820} y={920} scale={1.3} facing={1} expression={snapped ? (now > T.childish ? "worried" : "sad") : "happy"} />
      <Ethan x={1180} y={920} scale={1.3} facing={ethanTurn ? 1 : -1} expression={ethanTurn ? "neutral" : "happy"} crossedArms={ethanTurn} />
      {/* the heart-thread between them */}
      {thread > 0 && !snapped && (
        <g>
          <path d={`M 850 ${620} Q 1000 ${560 - 20 * pulse} ${lerp(850, 1150, thread)} 620`} fill="none" stroke={PAL.orange} strokeWidth={22} strokeLinecap="round" opacity={0.3} />
          <path d={`M 850 ${620} Q 1000 ${560 - 20 * pulse} ${lerp(850, 1150, thread)} 620`} fill="none" stroke={PAL.coral} strokeWidth={9} strokeLinecap="round" />
          {thread > 0.95 && (
            <path transform={`translate(1000 ${585 - 10 * pulse}) scale(${1.2 * pulse})`} d="M 0 14 C -36 -10 -22 -38 0 -20 C 22 -38 36 -10 0 14 Z" fill={PAL.coral} stroke={PAL.ink} strokeWidth={2} />
          )}
        </g>
      )}
      {snapped && (
        <g opacity={1 - snapK * 0.6}>
          <path d={`M 850 620 Q 900 ${600 + 60 * snapK} ${960 - 20 * snapK} ${640 + 120 * snapK}`} fill="none" stroke={PAL.coral} strokeWidth={6} strokeLinecap="round" />
          <path d={`M 1150 620 Q 1100 ${600 + 60 * snapK} ${1040 + 20 * snapK} ${640 + 120 * snapK}`} fill="none" stroke={PAL.coral} strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      <Card x={1000} y={330} w={300} h={70} s={oxy * labelOut}>
        <Txt y={12} t="OXYTOCIN" size={36} c={PAL.coral} />
      </Card>
      <Card x={1000} y={210} w={560} h={90} s={wiring}>
        <Txt y={15} t="NOT WEAKNESS · WIRING" size={40} />
      </Card>
      {/* cortisol gauge on the wall */}
      <Card x={1520} y={300} w={300} h={250} s={gauge * (1 - ramp(now, T.tell, T.tell + 0.4))}>
        <path d="M -100 40 A 100 100 0 0 1 100 40" fill="none" stroke={PAL.good} strokeWidth={20} />
        <path d="M 0 -60 A 100 100 0 0 1 100 40" fill="none" stroke={PAL.orange} strokeWidth={20} />
        <path d={`M 0 40 L ${-Math.cos(lerp(0.15, 0.9, level) * Math.PI) * 80} ${40 - Math.sin(lerp(0.15, 0.9, level) * Math.PI) * 80}`} strokeWidth={6} />
        <circle cx={0} cy={40} r={10} fill={PAL.ink} />
        <Txt y={98} t="CORTISOL" size={32} />
      </Card>
      {/* thought bubble */}
      {bubble > 0.01 && (
        <g transform={`translate(560 360) scale(${bubble})`} stroke={PAL.ink} strokeWidth={2.2}>
          <ellipse cx={0} cy={0} rx={190} ry={74} fill={PAL.paper} />
          <circle cx={150} cy={90} r={14} fill={PAL.paper} />
          <circle cx={190} cy={124} r={8} fill={PAL.paper} />
          <Txt y={12} t={'"So childish."'} size={40} hand />
        </g>
      )}
      {/* Brain tears up the LOGIC sign */}
      {brainIn > 0.01 && (
        <g transform={`translate(1420 925) scale(${brainIn})`}>
          <Brain x={0} y={0} scale={0.7} mood="scared" leftArm={130} rightArm={130} />
        </g>
      )}
      {sign > 0.01 && (
        <g transform={`translate(1420 560) scale(${sign})`} stroke={PAL.ink} strokeWidth={2.2}>
          <g transform={`translate(${-40 * torn} ${30 * torn}) rotate(${-20 * torn})`}>
            <path d="M -110 -50 L 0 -50 L 8 -20 L -6 10 L 6 50 L -110 50 Z" fill={PAL.paper} />
            <Txt x={-55} y={14} t="LOG" size={40} />
          </g>
          <g transform={`translate(${40 * torn} ${30 * torn}) rotate(${20 * torn})`}>
            <path d="M 0 -50 L 110 -50 L 110 50 L 6 50 L -6 10 L 8 -20 Z" fill={PAL.paper} />
            <Txt x={55} y={14} t="IC" size={40} />
          </g>
        </g>
      )}
    </LivingRoom>
  );
};

// =====================================================================
// D. Hallway: demand-withdraw loop, Biscuit, 74 studies, stonewalling
// =====================================================================
export const Trap: React.FC<{ readonly now: number }> = ({ now }) => {
  const title = popAt(now, T.dw);
  // chase cycles: Maya steps toward Ethan, Ethan steps back toward the door
  const cyc = Math.max(0, now - T.pushes);
  const speed = now > T.harder ? 1.6 : 1;
  const ph = (cyc * speed) % 2.4;
  const step = ph < 1.2 ? ph / 1.2 : 1 - (ph - 1.2) / 1.2;
  const run = now > T.pushes && now < T.review;
  const mx = run ? lerp(700, 900, step) : 760;
  const ex = run ? lerp(1180, 1360, step) : 1240;
  const door = ramp(now, T.quieter, T.quieter + 0.6);
  const dogIn = popAt(now, T.dog - 0.3);
  const dogOut = 1 - ramp(now, T.review, T.review + 0.4);
  const spin = (now - T.dog) * 7;
  const stat = popAt(now, T.review);
  const keeps = popAt(now, T.keeps);
  const wall = ramp(now, T.stonewall - 0.3, T.stonewall + 0.3);
  const four = popAt(now, T.studies);
  const glow = ramp(now, T.breakup, T.breakup + 0.4);
  const statOut = 1 - ramp(now, T.gottman - 0.3, T.gottman);
  return (
    <Hallway door={door * (1 - ramp(now, T.review - 0.2, T.review + 0.4))}>
      <Card x={960} y={150} w={620} h={90} s={title * (1 - ramp(now, T.review - 0.5, T.review))}>
        <Txt y={15} t="DEMAND ↔ WITHDRAW" size={44} />
      </Card>
      {run && (
        <g transform={`translate(1060 470)`} opacity={ramp(now, T.harder, T.harder + 0.4)}>
          <path d="M -90 0 A 90 40 0 1 1 90 0" fill="none" stroke={PAL.orange} strokeWidth={6} />
          <path d="M 90 0 l -6 -22 l 22 8 z" fill={PAL.orange} stroke="none" />
        </g>
      )}
      <Maya x={mx} y={920} scale={1.3} facing={1} walkPhase={run ? now * 7 : undefined} expression="worried" rightArm={run ? 70 : 14} />
      {wall < 1 && <Ethan x={ex} y={920} scale={1.3} facing={run && step > 0.05 ? 1 : -1} walkPhase={run ? now * 7 : undefined} expression="neutral" crossedArms={!run} opacity={1 - wall} />}
      {wall > 0 && (
        <g transform={`translate(1240 920) scale(${0.6 + 0.4 * wall})`} opacity={wall} stroke={PAL.ink} strokeWidth={2.2}>
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 3 }, (_, c) => <rect key={`${r}-${c}`} x={-90 + c * 60 + (r % 2) * 30 - 15} y={-60 * (r + 1)} width={60} height={60} fill={r % 2 ? "#b9b2a8" : "#cfc7bc"} />),
          )}
        </g>
      )}
      <Card x={1300} y={470} w={420} h={84} s={popAt(now, T.stonewall)}>
        <Txt y={14} t="STONEWALLING" size={44} />
      </Card>
      {dogIn > 0.01 && dogOut > 0 && (
        <g opacity={dogOut} transform={`translate(${960 + Math.cos(spin) * 70} ${960 + Math.sin(spin) * 14}) scale(${dogIn})`}>
          <Dog x={0} y={0} scale={0.95} facing={Math.sin(spin) > 0 ? 1 : -1} wag={Math.sin(now * 12)} />
        </g>
      )}
      <Card x={960} y={300} w={640} h={150} s={stat * statOut}>
        <Txt y={-8} t="74 STUDIES" size={52} c={PAL.blue} />
        <Txt y={48} t="14,000+ PEOPLE" size={40} />
      </Card>
      <Card x={600} y={350} w={420} h={90} s={keeps * (1 - ramp(now, T.gottman - 0.3, T.gottman))}>
        <Txt y={15} t="THE FIGHT KEEPS RUNNING" size={30} c={PAL.bad} />
      </Card>
      {four > 0.01 && (
        <g transform={`translate(560 360) scale(${four})`}>
          <Card x={0} y={-150} w={380} h={70} s={1}>
            <Txt y={12} t="4 WARNING SIGNS" size={34} />
          </Card>
          {[0, 1, 2, 3].map((i) => (
            <Card key={i} x={-135 + i * 90} y={-40} w={76} h={100} s={1} fill={i === 3 ? (glow > 0.5 ? PAL.bad : PAL.paper) : PAL.paper}>
              {i === 3 ? (
                <g>
                  {[0, 1, 2].map((r) => (
                    <rect key={r} x={-24 + (r % 2) * 8} y={-30 + r * 18} width={40} height={16} fill="#cfc7bc" strokeWidth={1.4} />
                  ))}
                </g>
              ) : (
                <Txt y={14} t="?" size={44} c={PAL.navy} />
              )}
            </Card>
          ))}
        </g>
      )}
    </Hallway>
  );
};

// =====================================================================
// Body
// =====================================================================
export const Body4: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fromP3 = 1 - ramp(now, PART4_START, PART4_START + 0.5);
  const toAir = ramp(now, T.cruelest - 0.4, T.cruelest + 0.1);
  const toWomen = ramp(now, T.anyone - 0.4, T.anyone + 0.1);
  const toTrap = ramp(now, T.trap - 0.4, T.trap + 0.1);
  return (
    <Stage04>
      {toAir < 1 && (
        <g transform={`translate(${-1920 * ease(toAir)} 0)`}>
          <Cam04 now={now} keys={[[PART4_START, 1.0, 960, 540], [T.matter, 1.05, 900, 450], [T.allFour, 1.0, 960, 540]]}>
            <Needs now={now} />
          </Cam04>
          {fromP3 > 0 && (
            <g opacity={fromP3}>
              <Mind now={now} />
            </g>
          )}
        </g>
      )}
      {toAir > 0 && toWomen < 1 && (
        <g transform={`translate(${1920 * (1 - ease(toAir)) - 1920 * ease(toWomen)} 0)`}>
          <EmptyAir now={now} />
        </g>
      )}
      {toWomen > 0 && toTrap < 1 && (
        <g transform={`translate(${1920 * (1 - ease(toWomen)) - 1920 * ease(toTrap)} 0)`}>
          <Cam04 now={now} keys={[[T.anyone, 1.0, 960, 540], [T.oxytocin, 1.1, 1000, 540], [T.cut, 1.08, 1000, 560], [T.stress, 1.0, 1100, 540], [T.tell, 1.0, 900, 540], [T.logic, 1.0, 1100, 560]]}>
            <Women now={now} />
          </Cam04>
        </g>
      )}
      {toTrap > 0 && (
        <g transform={`translate(${1920 * (1 - ease(toTrap))} 0)`}>
          <Cam04 now={now} keys={[[T.trap, 1.0, 960, 540], [T.pushes, 1.05, 1020, 560], [T.dog, 1.05, 900, 600], [T.review, 1.0, 960, 540], [T.stonewall, 1.05, 1050, 560], [T.breakup, 1.0, 960, 540]]}>
            <Trap now={now} />
          </Cam04>
        </g>
      )}
    </Stage04>
  );
};

export const BODY4_SFX: SfxCue[] = [
  { at: PART4_START + 0.1, name: "whoosh-soft" },
  { at: T.four, name: "pop" },
  ...NEEDS.map((n) => ({ at: n.at, name: "pop-small" as const })),
  { at: T.fight + 0.6, name: "click" },
  { at: T.allFour, name: "ding" },
  { at: T.cruelest - 0.4, name: "whoosh" },
  { at: T.cruelest, name: "pop" },
  ...BOUNCE.map((d) => ({ at: T.argue - 0.3 + d + 0.77, name: "click" as const })),
  { at: T.anyone - 0.4, name: "whoosh" },
  { at: T.women, name: "pop-small" },
  { at: T.wiring, name: "pop" },
  { at: T.oxytocin, name: "heavenly-shimmer" },
  { at: T.cut + 0.3, name: "swipe" },
  { at: T.stress, name: "pop" },
  { at: T.settle, name: "click" },
  { at: T.childish - 0.6, name: "pop-small" },
  { at: T.logical, name: "pop" },
  { at: T.logic, name: "swipe" },
  { at: T.trap - 0.4, name: "whoosh" },
  { at: T.dw, name: "pop" },
  { at: T.pushes, name: "click" },
  { at: T.quiet, name: "whoosh-soft" },
  { at: T.harder, name: "click" },
  { at: T.quieter, name: "whoosh-soft" },
  { at: T.dog - 0.3, name: "pop-small" },
  { at: T.dog + 0.4, name: "woof" },
  { at: T.review, name: "pop" },
  { at: T.linked, name: "ding" },
  { at: T.keeps, name: "pop-small" },
  { at: T.gottman, name: "click" },
  { at: T.stonewall, name: "pop" },
  { at: T.studies, name: "pop" },
  { at: T.breakup, name: "ding" },
];
