// Story 15 v2 · ACT 12 (Part 12): "Now, let's be completely honest…" → "…flips the entire story upside down." (Claude, 2026-12-01)
// Gateway-travel style (no sideways slides):
//  A  MOUSE STUDY (continues Part 11) → dive into the mouse-brain bubble → LAB BOARD with the host: "Does skipping
//     brushing cause Alzheimer's on its own?" NO. · association ✓ vs sole cause ✗ · genetics, age, sleep, vascular
//     health, metabolism · one more brain link: CHEWING (chomping jaw) → dive between the teeth →
//  B  ONE MOLAR, cross-section, YEAR 3–5: bone loss → tipping point → drift / tilt / wobble (tongue) → cavity reaches
//     the pulp → days of throbbing → the nerve dies, silence ("healed?") → abscess balloons at the root tip (real X-ray)
//     → pull back out of Owen's mouth →
//  C  KITCHEN: Owen (gaps) with soup, no steak → "upstairs": the brain · longitudinal studies: tooth loss ↔ faster
//     decline + dementia risk (schematic) · not decorative porcelain → living anchors: vessels, nerves, social identity
//     → dive into the anchor card →
//  D  LAB PANEL with the host: "wait a second" recap (2 weeks · 3 weeks · months · years) → suspicious "?" → hop out:
//     300,000-year timeline (real Jebel Irhoud cast) → zoom to its very end: 1938 nylon brush · 1950s fluoride → hop
//     back: an ancient skull, all teeth, "by age 25?" → the twist: the skull flips upside down. Part 13 dives into it.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT11_END, MouseLab } from "./act11";
import { ARCHIVE } from "./archive";
import { Flame, Framed, Helix, Pill, RED, RED_BG, Screen, SrcChip } from "./lib/actui";
import { Mark } from "./lib/kit";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, INK, O, Owen, PAL } from "./lib/cast";
import { DayChip, HOME_W, HomeWorld, LAB_W, LabWall, NoSign, T, Tile } from "./lib/home";
import { HostLive } from "./lib/host";
import { BrainSide, clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { Skull } from "./lib/props";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT11_END;
export const T12 = {
  honest: at("lets be completely honest", a0),
  fear: at("internet fear mongering", a0),
  does: at("Does skipping brushing", a0),
  no: at("No", at("on its own", a0)),
  difference: at("the difference between", a0),
  association: at("strong association", a0),
  sole: at("single sole cause", a0),
  complex: at("enormously complex", a0),
  genetics: at("genetics", a0),
  age: at("age", at("genetics", a0)),
  sleep: at("sleep", at("genetics", a0)),
  vascular: at("vascular health", a0),
  metabolism: at("metabolism", a0),
  oneMore: at("one more brain link", a0),
  chewing: at("the act of chewing itself", a0),
  year3: at("By Year 3", a0),
  bone: at("advanced bone loss", a0),
  tipping: at("tipping point", a0),
  drift: at("drift", a0),
  angle: at("angle outward", a0),
  rock: at("rock slightly", a0),
  tongue: at("with your tongue", a0),
  cavities: at("Deep cavities", a0),
  pulp: at("pulp chambers", a0),
  killing: at("killing the nerves", a0),
  days: at("days of throbbing agony", a0),
  vanishes: at("suddenly vanishes", a0),
  dies: at("nerve dies", a0),
  healed: at("thinking it healed", a0),
  abscess: at("pus filled abscess", a0),
  rootTip: at("tip of the root", a0),
  jawEnd: endOf("inside your jawbone", a0),
  lose: at("lose multiple molars", a0),
  tough: at("stop chewing tough", a0),
  upstairs: at("happens upstairs", a0),
  studies: at("Large longitudinal studies", a0),
  linked: at("repeatedly linked", a0),
  decline: at("faster cognitive decline", a0),
  dementia: at("risk of dementia", a0),
  porcelain: at("decorative porcelain", a0),
  anchors: at("living structural anchors", a0),
  vascSys: at("your vascular system", a0),
  nervous: at("your nervous system", a0),
  social: at("your social identity", a0),
  wait: at("Wait a second", a0),
  tartar: at("tartar in two weeks", a0),
  bleeding: at("bleeding gums in three weeks", a0),
  jawbone: at("jawbone loss in months", a0),
  systemic: at("systemic inflammation over years", a0),
  suspicious: at("make you suspicious", a0),
  human: at("Human beings have existed", a0),
  years300: at("three hundred thousand years", a0),
  nylon: at("Nylon toothbrushes", a0),
  y1938: at("1938", a0),
  fluoride: at("Fluoride toothpaste", a0),
  y1950: at("1950s", a0),
  how: at("So how on earth", a0),
  every: at("losing every tooth", a0),
  age25: at("by age twenty five", a0),
  twist: at("a twist", a0),
  flips: at("flips the entire story", a0),
  upside: at("upside down", a0),
};
export const ACT12_END = mid("upside down", "Walk into an anthropology", a0);

// gateways
const XA0 = a0 + 0.15; // dive into the mouse-brain bubble → lab board
const XA1 = XA0 + 1.1;
const XB0 = T12.year3 - 0.35; // dive between the chomping teeth → molar
const XB1 = XB0 + 1.1;
const XC0 = T12.lose - 0.15; // pull back out of Owen's mouth → kitchen
const XC1 = XC0 + 1.2;
const XD0 = T12.wait - 0.2; // dive into the anchor card → lab panel
const XD1 = XD0 + 1.1;

// ================================================================== A + D · LAB (board station, then the long panel)
const BOARD = 1000;
const JAW = { x: BOARD, y: 500 } as const;
const PANEL = { x0: 3900, line: 640, left: 4250, right: 5860 } as const;
export const SKULL = { x: 4760, y: 470 } as const;
export const LAB_KEYS: readonly CamKey[] = [
  [XA1, 1.15, 1050, 470],
  [XB0, 1.15, 1050, 470],
  // (molar + kitchen in between)
  [XD1, 1.3, 4560, 540],
  [T12.human - 0.1, 1.3, 4560, 540],
  [T12.human + 0.9, 1.0, 5000, 480],
  [T12.nylon - 0.2, 1.0, 5000, 480],
  [T12.nylon + 0.6, 1.6, 5760, 560],
  [T12.how - 0.1, 1.6, 5760, 560],
  [T12.how + 0.8, 1.0, 5000, 480],
  [T12.how + 1.7, 1.35, SKULL.x - 60, 470],
  [T12.flips - 0.2, 1.35, SKULL.x - 60, 470],
  [ACT12_END + 1, 1.6, SKULL.x, SKULL.y],
];
const Jaw: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const open = 24 + 26 * Math.abs(Math.sin(now * 5));
  return (
    <g transform={`translate(${JAW.x} ${JAW.y}) scale(${1.6 * Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <path d={`M -210 ${-open} Q 0 ${-open - 150} 210 ${-open} Z`} fill="#f29aa7" />
      {[-150, -90, -30, 30, 90, 150].map((x) => (
        <rect key={`u${x}`} x={x - 27} y={-open - 6} width={54} height={50} rx={10} fill="#ffffff" transform={`translate(0 -38)`} />
      ))}
      <path d={`M -210 ${open} Q 0 ${open + 150} 210 ${open} Z`} fill="#f29aa7" />
      {[-150, -90, -30, 30, 90, 150].map((x) => (
        <rect key={`l${x}`} x={x - 27} y={open - 6} width={54} height={50} rx={10} fill="#ffffff" />
      ))}
    </g>
  );
};
const Hourglass = () => <path d="M -36 -50 L 36 -50 L 4 0 L 36 50 L -36 50 L -4 0 Z" fill="#f4c542" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />;
const Moon = () => <path d="M 18 -46 A 50 50 0 1 0 30 34 A 40 40 0 1 1 18 -46 Z" fill="#8fb8e8" stroke={INK} strokeWidth={2.6} />;
const Heart = () => <path d="M 0 44 C -60 6 -56 -44 -22 -44 C -8 -44 0 -32 0 -24 C 0 -32 8 -44 22 -44 C 56 -44 60 6 0 44 Z" fill="#d95252" stroke={INK} strokeWidth={2.6} />;
export const Lab12: React.FC<{ readonly now: number }> = ({ now }) => {
  const boardOut = 1 - ease(now, T12.complex - 0.3, T12.complex);
  const factorsOut = 1 - ease(now, T12.oneMore - 0.3, T12.oneMore);
  const recapOut = 1 - ease(now, T12.human - 0.3, T12.human);
  const line = ease(now, T12.human, T12.human + 1.2);
  const skullP = pop(now, T12.how + 0.6);
  const flip = ease(now, T12.flips, T12.upside + 0.6);
  const onPanel = now > XC1;
  const rows = [
    { t: T12.tartar, s: "TARTAR · 2 WEEKS" },
    { t: T12.bleeding, s: "BLEEDING GUMS · 3 WEEKS" },
    { t: T12.jawbone, s: "JAWBONE LOSS · MONTHS" },
    { t: T12.systemic, s: "INFLAMMATION · YEARS" },
  ];
  return (
    <>
      <SafeShot now={now} keys={LAB_KEYS} worldW={LAB_W} shot={onPanel ? "lab12b" : "lab12a"}>
        <LabWall>
          {/* ---- board station */}
          {!onPanel && (
            <g>
              <T x={BOARD} y={210} t="HONEST + PRECISE" size={52} c={PAL.navy} o={ease(now, T12.honest, T12.honest + 0.4) * boardOut} />
              {now < T12.does && (
                <g opacity={1 - ease(now, T12.does - 0.4, T12.does)}>
                  {[
                    { t: T12.honest + 0.8, s: "REAL SCIENCE", k: "tick" as const, c: "#2a6fb8", y: 360 },
                    { t: T12.fear, s: "INTERNET FEAR", k: "cross" as const, c: "#d26a1e", y: 500 },
                  ].map((r) => (
                    <g key={r.s} opacity={clamp01(pop(now, r.t) * 1.6)}>
                      <rect x={BOARD - 300} y={r.y - 55} width={600} height={100} rx={18} fill={PAL.paper} stroke={r.c} strokeWidth={4} />
                      <T x={BOARD + 30} y={r.y + 14} t={r.s} size={44} c={r.c} />
                      <Mark x={BOARD - 240} y={r.y - 4} kind={r.k} r={30} />
                    </g>
                  ))}
                </g>
              )}
              <T x={BOARD} y={330} t="DOES SKIPPING BRUSHING CAUSE" size={46} c={PAL.navy} o={ease(now, T12.does, T12.does + 0.4) * boardOut} />
              <T x={BOARD} y={395} t="ALZHEIMER’S ON ITS OWN?" size={46} c={PAL.navy} o={ease(now, T12.does + 0.6, T12.does + 1.0) * boardOut} />
              {now > T12.no - 0.05 && (
                <g transform={`translate(${BOARD} 540) rotate(-8) scale(${Math.min(1.1, pop(now, T12.no))})`} opacity={boardOut}>
                  <rect x={-150} y={-80} width={300} height={130} rx={18} fill="none" stroke="#d8342c" strokeWidth={10} />
                  <T x={0} y={30} t="NO." size={110} c="#d8342c" />
                </g>
              )}
              {[
                { t: T12.association, s: "STRONG ASSOCIATION", x: 700, k: "tick" as const, c: "#2a6fb8" },
                { t: T12.sole, s: "SINGLE SOLE CAUSE", x: 1300, k: "cross" as const, c: "#d26a1e" },
              ].map((c) => (
                <g key={c.s} opacity={clamp01(pop(now, c.t) * 1.6) * boardOut}>
                  <rect x={c.x - 250} y={650} width={500} height={90} rx={16} fill={PAL.paper} stroke={c.c} strokeWidth={4} />
                  <T x={c.x + 26} y={710} t={c.s} size={34} c={c.c} />
                  <Mark x={c.x - 205} y={695} kind={c.k} r={26} />
                </g>
              ))}
              {/* complex condition: the brain + five factors */}
              {now > T12.complex - 0.2 && (
                <g opacity={ease(now, T12.complex - 0.2, T12.complex + 0.3) * factorsOut}>
                  <T x={BOARD} y={200} t="A COMPLEX CONDITION" size={48} c={PAL.navy} />
                  <BrainSide x={BOARD} y={370} s={0.48} />
                  <Tile x={560} y={600} label="GENETICS" p={pop(now, T12.genetics)}>
                    <Helix x={0} y={0} s={1} />
                  </Tile>
                  <Tile x={780} y={600} label="AGE" p={pop(now, T12.age)}>
                    <Hourglass />
                  </Tile>
                  <Tile x={1000} y={600} label="SLEEP" p={pop(now, T12.sleep)}>
                    <Moon />
                  </Tile>
                  <Tile x={1220} y={600} label="VASCULAR" p={pop(now, T12.vascular)}>
                    <Heart />
                  </Tile>
                  <Tile x={1440} y={600} label="METABOLISM" p={pop(now, T12.metabolism)}>
                    <Flame x={0} y={14} s={1} now={now} />
                  </Tile>
                </g>
              )}
              <T x={BOARD} y={220} t="ONE MORE BRAIN LINK…" size={52} c={PAL.navy} o={ease(now, T12.oneMore, T12.oneMore + 0.4) * (1 - ease(now, XB0 - 0.3, XB0))} />
              <Jaw now={now} p={pop(now, T12.chewing)} />
              <HostLive now={now} x={1760} y={FEET} scale={HOST_S} facing={-1} pose={now > T12.no - 0.4 && now < T12.complex ? "free" : "rest"} pointer={now > T12.no - 0.4 && now < T12.complex ? "point" : "up"} />
            </g>
          )}
          {/* ---- long panel: recap → timeline → skull */}
          {onPanel && (
            <g>
              {rows.map((r, i) => (
                <g key={r.s} opacity={clamp01(pop(now, r.t) * 1.6) * recapOut}>
                  <rect x={4410} y={220 + i * 110} width={600} height={84} rx={16} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
                  <T x={4710} y={276 + i * 110} t={r.s} size={36} c={i === 3 ? RED : PAL.navy} />
                </g>
              ))}
              {now > T12.suspicious - 0.1 && <T x={5160} y={520} t="?" size={220} c="#d26a1e" o={ease(now, T12.suspicious - 0.1, T12.suspicious + 0.3) * recapOut} />}
              {/* the 300,000-year line */}
              {line > 0.01 && (
                <g>
                  <path d={`M ${PANEL.left} ${PANEL.line} L ${lerp(PANEL.left, PANEL.right, line)} ${PANEL.line}`} stroke={PAL.navy} strokeWidth={10} strokeLinecap="round" />
                  <circle cx={PANEL.left} cy={PANEL.line} r={16} fill="#d26a1e" stroke={INK} strokeWidth={2.4} />
                  <T x={PANEL.left + 40} y={PANEL.line + 70} t="300,000 YEARS AGO" size={38} c={PAL.navy} anchor="start" />
                  {line > 0.95 && <circle cx={PANEL.right} cy={PANEL.line} r={12} fill="#2a6fb8" stroke={INK} strokeWidth={2.4} />}
                  {line > 0.95 && <T x={PANEL.right} y={PANEL.line + 70} t="TODAY" size={38} c="#2a6fb8" />}
                </g>
              )}
              <Framed item={ARCHIVE.jebelIrhoud1NmnhCast} x={4430} y={380} w={250} h={266} p={pop(now, T12.years300) * (1 - ease(now, T12.how + 0.3, T12.how + 0.7))} t={(now - T12.years300) / 4} label="EARLY HOMO SAPIENS" />
              {/* the very end of the line: 1938 + 1950s */}
              {[
                { t: T12.y1938 - 0.3, s: "1938 · NYLON TOOTHBRUSH", y: 330 },
                { t: T12.y1950 - 0.3, s: "1950s · FLUORIDE PASTE", y: 450 },
              ].map((c) => (
                <g key={c.s} opacity={clamp01(pop(now, c.t) * 1.6) * (1 - ease(now, T12.how - 0.2, T12.how + 0.3))}>
                  <path d={`M ${PANEL.right - 6} ${PANEL.line - 14} L ${PANEL.right - 150} ${c.y + 34}`} stroke="#d26a1e" strokeWidth={4} strokeDasharray="10 7" />
                  <rect x={PANEL.right - 520} y={c.y - 40} width={480} height={76} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
                  <T x={PANEL.right - 280} y={c.y + 10} t={c.s} size={32} c={PAL.navy} />
                </g>
              ))}
              {/* the ancient skull */}
              {skullP > 0.01 && (
                <g transform={`translate(${SKULL.x} ${SKULL.y}) rotate(${180 * flip}) scale(${2.4 * Math.min(1.06, skullP)})`}>
                  <Skull x={0} y={0} s={1} />
                  {[-18, -9, 0, 9, 18].map((dx) => (
                    <rect key={dx} x={dx - 4} y={50} width={8} height={11} rx={2} fill="#ffffff" stroke={INK} strokeWidth={1} />
                  ))}
                </g>
              )}
              {now < T12.human && (
                <g opacity={1 - ease(now, T12.human - 0.4, T12.human)}>
                  <HostLive now={now} x={4080} y={FEET} scale={HOST_S} facing={1} pose={now > T12.wait - 0.2 ? "free" : "rest"} pointer="up" />
                </g>
              )}
            </g>
          )}
        </LabWall>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1010} t="NOT INTERNET FEAR-MONGERING" p={pop(now, T12.fear) * (1 - ease(now, T12.does - 0.2, T12.does))} size={36} />
        <Pill x={960} y={1010} t="ONE MORE BRAIN LINK: CHEWING ITSELF" p={pop(now, T12.chewing) * (1 - ease(now, XB0, XB0 + 0.3))} size={36} fill="#fff6c8" />
        <Pill x={960} y={96} t="WAIT A SECOND, THOUGH…" p={pop(now, XD1 - 0.1) * (1 - ease(now, T12.tartar - 0.2, T12.tartar))} size={40} />
        <Pill x={960} y={1010} t="HUMANS: ~300,000 YEARS" p={pop(now, T12.years300) * (1 - ease(now, T12.nylon - 0.2, T12.nylon))} size={38} />
        <Pill x={960} y={1010} t="BRUSHING IS A HAIR-THIN SLIVER AT THE END" p={pop(now, T12.fluoride + 0.6) * (1 - ease(now, T12.how - 0.2, T12.how))} size={34} />
        <Pill x={960} y={96} t="EVERY TOOTH LOST BY AGE 25?" p={pop(now, T12.every) * (1 - ease(now, T12.twist - 0.2, T12.twist))} size={40} fill={RED_BG} c={RED} />
        <Pill x={960} y={96} t="THE TWIST" p={pop(now, T12.twist)} size={48} fill="#fff6c8" c="#8a5a00" />
      </Screen>
    </>
  );
};

// ================================================================== B · ONE MOLAR, cross-section (Year 3–5)
const MX = 900;
const Molar: React.FC<{ readonly now: number }> = ({ now }) => {
  const bone = ease(now, T12.bone, T12.tipping + 0.6);
  const drift = ease(now, T12.drift, T12.drift + 0.7) * 40;
  const tilt = ease(now, T12.angle, T12.angle + 0.7) * 9;
  const rock = now > T12.rock - 0.1 && now < T12.cavities ? Math.sin((now - T12.rock) * 9) * 4 : 0;
  const tongueIn = ease(now, T12.rock - 0.3, T12.rock + 0.3) * (1 - ease(now, T12.cavities - 0.4, T12.cavities));
  const cav = ease(now, T12.cavities, T12.pulp + 0.8);
  const throb = now > T12.days - 0.2 && now < T12.dies ? 0.5 + 0.5 * Math.sin((now - T12.days) * 9) : 0;
  const dead = ease(now, T12.dies, T12.dies + 0.8);
  const pus = ease(now, T12.abscess, T12.rootTip + 1.0);
  const dayN = now > T12.days ? Math.min(3, 1 + Math.floor((now - T12.days) * 1.5)) : 0;
  const pulpC = dead > 0.5 ? "#9aa3ad" : throb > 0 ? `rgb(${Math.round(220 + 35 * throb)},${Math.round(80 - 40 * throb)},${Math.round(80 - 40 * throb)})` : "#e05a5a";
  const boneY = lerp(720, 880, bone);
  return (
    <Screen>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#f6c9cf" />
      {/* jawbone (drops) + gum */}
      <path d={`M -20 ${boneY} Q 400 ${boneY - 30} ${MX - 260} ${boneY} Q ${MX} ${boneY + 50} ${MX + 260} ${boneY} Q 1500 ${boneY - 30} 1940 ${boneY} L 1940 1100 L -20 1100 Z`} fill="#efe3c8" stroke={INK} strokeWidth={3} />
      {[300, 620, 1260, 1600].map((x) => (
        <circle key={x} cx={x} cy={boneY + 110} r={18} fill="#e2d2ad" stroke="none" />
      ))}
      {/* neighbour teeth (partly visible) */}
      {[MX - 560, MX + 600].map((x) => (
        <g key={x}>
          <path d={`M ${x - 130} 300 Q ${x - 140} 220 ${x - 60} 220 Q ${x} 250 ${x + 60} 220 Q ${x + 140} 220 ${x + 130} 300 L ${x + 110} 560 L ${x + 60} 860 L ${x + 20} 860 L ${x} 600 L ${x - 20} 860 L ${x - 60} 860 L ${x - 110} 560 Z`} fill="#f6efdd" stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {/* the molar (drifts + tilts + rocks) */}
      <g transform={`translate(${MX + drift} 0) rotate(${tilt + rock} 0 880)`}>
        <path d="M -150 300 Q -160 200 -70 200 Q 0 236 70 200 Q 160 200 150 300 L 130 560 L 80 900 L 30 900 L 6 610 L -6 610 L -30 900 L -80 900 L -130 560 Z" fill="#f6efdd" stroke={INK} strokeWidth={3.4} />
        <path d="M -110 300 Q -110 250 -60 250 L 60 250 Q 110 250 110 300 L 96 540 L 60 870 L 44 870 L 20 590 L -20 590 L -44 870 L -60 870 L -96 540 Z" fill="#f4e3b5" stroke="none" />
        {/* pulp chamber + canals */}
        <path d="M -50 380 Q -50 340 -20 340 L 20 340 Q 50 340 50 380 L 44 470 L 28 860 L 18 860 L 8 520 L -8 520 L -18 860 L -28 860 L -44 470 Z" fill={pulpC} stroke={INK} strokeWidth={2} />
        {/* the cavity reaching down to the pulp */}
        {cav > 0.01 && <path d={`M -40 214 Q -60 ${lerp(240, 360, cav)} -10 ${lerp(250, 380, cav)} Q 40 ${lerp(240, 350, cav)} 34 214 Z`} fill="#4a2a1e" stroke={INK} strokeWidth={2} />}
        {/* throbbing waves */}
        {throb > 0 &&
          [0, 1, 2].map((i) => <path key={i} d={`M ${170 + i * 30} ${300 - i * 30} Q ${200 + i * 34} 400 ${170 + i * 30} ${500 + i * 30}`} fill="none" stroke="#d8342c" strokeWidth={7} strokeLinecap="round" opacity={throb * (1 - i * 0.25)} />)}
        {/* abscess balloon at the root tip */}
        {pus > 0.01 && (
          <g>
            <ellipse cx={-55} cy={930} rx={30 + 70 * pus} ry={24 + 56 * pus} fill="#d9d36a" stroke={INK} strokeWidth={3} />
            <ellipse cx={-70} cy={910} rx={14 * pus} ry={9 * pus} fill="#f1ee9e" stroke="none" />
          </g>
        )}
      </g>
      {/* gum line */}
      <path d={`M -20 600 Q 300 560 ${MX - 200} 610 Q ${MX} 650 ${MX + 220} 610 Q 1600 560 1940 600 L 1940 ${boneY - 10} L -20 ${boneY - 10} Z`} fill="#e46d7e" stroke={INK} strokeWidth={3} opacity={0.88} />
      {/* the tongue pushing from the right */}
      {tongueIn > 0.01 && <path d={`M 1940 ${380} Q ${lerp(1940, 1250, tongueIn) + Math.sin(now * 9) * 12} 330 ${lerp(1940, 1180, tongueIn) + Math.sin(now * 9) * 12} 470 Q ${lerp(1940, 1250, tongueIn)} 600 1940 600 Z`} fill="#f27a8a" stroke={INK} strokeWidth={3} />}
      {dayN > 0 && now < T12.dies + 0.4 && (
        <g transform="translate(1500 300)" opacity={1 - ease(now, T12.dies, T12.dies + 0.4)}>
          <rect x={-130} y={-50} width={260} height={96} rx={18} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
          <T x={0} y={18} t={`DAY ${dayN}`} size={50} c={RED} />
        </g>
      )}
      {now > T12.healed - 0.1 && now < T12.abscess + 0.2 && (
        <g opacity={ease(now, T12.healed - 0.1, T12.healed + 0.3) * (1 - ease(now, T12.abscess - 0.2, T12.abscess + 0.2))}>
          <circle cx={1450} cy={330} r={84} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <Mark x={1430} y={330} kind="tick" r={40} />
          <T x={1500} y={360} t="?" size={80} c="#d26a1e" />
        </g>
      )}
      <Framed item={ARCHIVE.abscessedToothXray} x={1580} y={330} w={300} h={288} p={pop(now, T12.rootTip)} t={(now - T12.rootTip) / 4} label="ABSCESS (X-RAY)" />
      <Pill x={960} y={96} t="ADVANCED BONE LOSS" p={pop(now, XB1 - 0.1) * (1 - ease(now, T12.tipping - 0.2, T12.tipping))} size={40} />
      <Pill x={960} y={96} t="THE TIPPING POINT" p={pop(now, T12.tipping) * (1 - ease(now, T12.drift - 0.2, T12.drift))} size={42} fill={RED_BG} c={RED} />
      <Pill x={960} y={96} t="TEETH DRIFT · TILT · WOBBLE" p={pop(now, T12.drift) * (1 - ease(now, T12.cavities - 0.2, T12.cavities))} size={40} />
      <Pill x={960} y={96} t="THE CAVITY REACHES THE PULP" p={pop(now, T12.cavities) * (1 - ease(now, T12.days - 0.2, T12.days))} size={40} />
      <Pill x={960} y={96} t="DAYS OF THROBBING AGONY" p={pop(now, T12.days) * (1 - ease(now, T12.vanishes - 0.2, T12.vanishes))} size={42} fill={RED_BG} c={RED} />
      <Pill x={960} y={96} t="THEN… THE NERVE DIES" p={pop(now, T12.vanishes) * (1 - ease(now, T12.healed - 0.2, T12.healed))} size={40} />
      <Pill x={960} y={96} t="“IT HEALED?”" p={pop(now, T12.healed) * (1 - ease(now, T12.abscess - 0.2, T12.abscess))} size={44} />
      <Pill x={960} y={96} t="A PUS-FILLED ABSCESS" p={pop(now, T12.abscess)} size={44} fill="#f3f0c4" c="#6b6200" />
      <DayChip t="YEAR 3–5" p={1} />
    </Screen>
  );
};

// ================================================================== C · KITCHEN: soup, the brain, the anchors
const OWEN_X = 3600;
const OWEN_MOUTH = { x: 3608, y: FEET - 545 } as const;
const KITCHEN_KEYS: readonly CamKey[] = [
  [XC1, 1.6, 3600, 380],
  [T12.tough - 0.1, 1.6, 3600, 380],
  [T12.tough + 0.9, 1.2, 3700, 470],
  [XD0, 1.2, 3700, 470],
];
const ANCHOR = { x: 1210, y: 170, w: 620, h: 660 } as const; // the anchors card (screen coords) = gateway to the lab panel
const Kitchen12: React.FC<{ readonly now: number }> = ({ now }) => {
  const brain = ease(now, T12.upstairs - 0.2, T12.upstairs + 0.4);
  const fog = ease(now, T12.decline, T12.decline + 1.0);
  const chart = ease(now, T12.studies, T12.studies + 0.5) * (1 - ease(now, T12.porcelain - 0.3, T12.porcelain));
  const curve = ease(now, T12.linked, T12.dementia + 0.8);
  const card = ease(now, T12.porcelain - 0.1, T12.porcelain + 0.4);
  const plugs = [
    { t: T12.vascSys, s: "BLOOD VESSELS", c: "#d8342c", y: 520 },
    { t: T12.nervous, s: "NERVES", c: "#e0a800", y: 620 },
    { t: T12.social, s: "YOUR SMILE", c: "#2a6fb8", y: 720 },
  ];
  const bowl = (
    <g>
      <path d="M -40 -6 Q -36 34 0 36 Q 36 34 40 -6 Z" fill="#f6efdd" stroke={INK} strokeWidth={2.4} />
      <ellipse cx={0} cy={-6} rx={40} ry={9} fill="#f2b45b" stroke={INK} strokeWidth={2} />
      <path d="M 14 -8 L 44 -40" stroke="#9aa3ad" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={KITCHEN_KEYS} worldW={HOME_W} shot="kitchen12">
        <HomeWorld day={1} bathLight={0} lamp={0} elev={0} floorNo="12" clock="1:15">
          <Owen x={OWEN_X} y={FEET} scale={CAST_S} facing={1} expression={now > T12.decline ? "worried" : "neutral"} teeth="gaps" hold={bowl} holdSpan={22} />
          {/* no tough, solid food */}
          {now > T12.tough - 0.1 && (
            <g transform={`translate(${OWEN_X + 380} ${FEET - 330})`} opacity={ease(now, T12.tough - 0.1, T12.tough + 0.3) * (1 - ease(now, T12.studies - 0.3, T12.studies))}>
              <ellipse cx={0} cy={0} rx={90} ry={54} fill="#b5523b" stroke={INK} strokeWidth={3} />
              <path d="M -50 -10 Q 0 -30 50 -6" stroke="#f6d7c4" strokeWidth={8} fill="none" strokeLinecap="round" />
              <NoSign x={0} y={0} r={100} p={pop(now, T12.tough + 0.4)} />
            </g>
          )}
          {/* upstairs: the brain (fogs a little with the decline) */}
          {brain > 0.01 && (
            <g opacity={brain}>
              <BrainSide x={OWEN_X - 330} y={FEET - 560} s={0.42} />
              {fog > 0.01 && <ellipse cx={OWEN_X - 330} cy={FEET - 560} rx={150} ry={100} fill="#c7ccd6" opacity={0.45 * fog} stroke="none" />}
            </g>
          )}
        </HomeWorld>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="LOSING MOLARS · SOFT FOOD ONLY" p={pop(now, T12.lose + 0.3) * (1 - ease(now, T12.upstairs - 0.2, T12.upstairs))} size={38} />
        <Pill x={960} y={96} t="SOMETHING SUBTLE HAPPENS UPSTAIRS" p={pop(now, T12.upstairs) * (1 - ease(now, T12.studies - 0.2, T12.studies))} size={38} />
        {/* longitudinal studies: schematic chart */}
        {chart > 0.01 && (
          <g opacity={chart}>
            <rect x={1220} y={230} width={600} height={520} rx={22} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
            <T x={1520} y={290} t="MEMORY + THINKING" size={30} c={PAL.navy} />
            <path d="M 1290 330 L 1290 640 L 1770 640" fill="none" stroke={INK} strokeWidth={3} />
            <T x={1530} y={680} t="YEARS →" size={26} c="#5b6070" />
            <path d={`M 1300 360 L ${lerp(1300, 1760, curve)} ${lerp(360, 430, curve)}`} stroke="#2a6fb8" strokeWidth={8} strokeLinecap="round" />
            <path d={`M 1300 370 L ${lerp(1300, 1760, curve)} ${lerp(370, 600, curve)}`} stroke="#d26a1e" strokeWidth={8} strokeLinecap="round" strokeDasharray="20 10" />
            <T x={1760} y={415} t="TEETH KEPT" size={24} c="#2a6fb8" anchor="end" o={curve} />
            <T x={1760} y={585} t="MANY LOST" size={24} c="#d26a1e" anchor="end" o={curve} />
            <T x={1520} y={728} t="SCHEMATIC" size={22} c="#5b6070" />
          </g>
        )}
        <Pill x={960} y={96} t="LINKED: FASTER COGNITIVE DECLINE" p={pop(now, T12.decline) * (1 - ease(now, T12.dementia - 0.2, T12.dementia))} size={38} fill={RED_BG} c={RED} />
        <Pill x={960} y={96} t="+ A HIGHER RISK OF DEMENTIA" p={pop(now, T12.dementia) * (1 - ease(now, T12.porcelain - 0.2, T12.porcelain))} size={38} fill={RED_BG} c={RED} />
        <SrcChip x={1520} y={800} t="LONGITUDINAL STUDIES · MANY COUNTRIES" p={pop(now, T12.studies + 0.3) * chart} />
        {/* not decorative porcelain → living anchors */}
        {card > 0.01 && (
          <g opacity={card}>
            <rect x={ANCHOR.x} y={ANCHOR.y} width={ANCHOR.w} height={ANCHOR.h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={2.8} />
            <g transform={`translate(${ANCHOR.x + 200} 420)`}>
              <path d="M -80 -100 Q -86 -160 -40 -160 Q 0 -140 40 -160 Q 86 -160 80 -100 L 70 40 L 44 230 L 16 230 L 4 70 L -4 70 L -16 230 L -44 230 L -70 40 Z" fill="#ffffff" stroke={INK} strokeWidth={3} />
              {now < T12.anchors && <NoSign x={0} y={20} r={150} p={pop(now, T12.porcelain + 0.3)} />}
            </g>
            <T x={ANCHOR.x + ANCHOR.w / 2} y={ANCHOR.y + 60} t={now < T12.anchors ? "DECORATIVE PORCELAIN?" : "A LIVING ANCHOR"} size={36} c={PAL.navy} />
            {plugs.map((pl) => {
              const k = ease(now, pl.t - 0.1, pl.t + 0.4);
              return k <= 0.01 ? null : (
                <g key={pl.s} opacity={k}>
                  <path d={`M ${ANCHOR.x + 230} ${640} Q ${ANCHOR.x + 300} ${pl.y} ${lerp(ANCHOR.x + 240, ANCHOR.x + 340, k)} ${pl.y}`} stroke={pl.c} strokeWidth={10} fill="none" strokeLinecap="round" />
                  <rect x={ANCHOR.x + 340} y={pl.y - 30} width={250} height={58} rx={14} fill={PAL.paper} stroke={pl.c} strokeWidth={3} />
                  <T x={ANCHOR.x + 465} y={pl.y + 11} t={pl.s} size={pl.s.length > 10 ? 26 : 30} c={pl.c} />
                </g>
              );
            })}
          </g>
        )}
      </Screen>
      <DayChip t="YEAR 3–5" p={1} />
    </>
  );
};

const BUBBLE_GATE = { kind: "circle" as const, x: 1450, y: 420, r: 230 };
const JAW_GATE = gateCircle(LAB_KEYS, XB0, LAB_W, JAW.x, JAW.y, 80);
const MOUTH_GATE = gateCircle(KITCHEN_KEYS, XC1, HOME_W, OWEN_MOUTH.x, OWEN_MOUTH.y + 8, 30);
const CARD_GATE = { kind: "rect" as const, x: ANCHOR.x, y: ANCHOR.y, w: ANCHOR.w, h: ANCHOR.h, rx: 22 };
export const ACT12_SCENES = [
  mkScene("A12-Mouse", a0, XA0, MouseLab),
  crossScene("A12-X-Bubble", XA0, XA1, { outer: MouseLab, inner: Lab12, portal: BUBBLE_GATE, rim: "#2f3245", flash: "#f6e3ff", innerBg: "#f9e9c8", lines: true }),
  mkScene("A12-Board", XA1, XB0, Lab12),
  crossScene("A12-X-Jaw", XB0, XB1, { outer: Lab12, inner: Molar, portal: JAW_GATE, rim: "#c7383a", flash: "#ffe5ec", innerBg: "#f6c9cf", lines: true }),
  mkScene("A12-Molar", XB1, XC0, Molar),
  crossScene("A12-X-Lips", XC0, XC1, { outer: Kitchen12, inner: Molar, reverse: true, portal: MOUTH_GATE, flash: "#ffffff", innerBg: "#f6c9cf", lines: true }),
  mkScene("A12-Kitchen", XC1, XD0, Kitchen12),
  crossScene("A12-X-Card", XD0, XD1, { outer: Kitchen12, inner: Lab12, portal: CARD_GATE, innerBg: "#f9e9c8" }),
  mkScene("A12-Panel", XD1, ACT12_END, Lab12),
];

export const ACT12_SFX: SfxCue[] = [
  cue(XA0 + 0.05, "whoosh"),
  cue(T12.honest, "marker"),
  cue(T12.fear, "pop-small"),
  cue(T12.does, "marker"),
  cue(T12.no, "slam", 0.4),
  cue(T12.association, "ding"),
  cue(T12.sole, "pop"),
  cue(T12.complex, "swipe"),
  cue(T12.genetics, "pop-small"),
  cue(T12.age, "pop-small"),
  cue(T12.sleep, "pop-small"),
  cue(T12.vascular, "pop-small"),
  cue(T12.metabolism, "pop-small"),
  cue(T12.chewing, "pop"),
  cue(XB0 + 0.05, "whoosh"),
  cue(T12.bone, "stone-grind", 0.5),
  cue(T12.tipping, "click"),
  cue(T12.drift, "swipe"),
  cue(T12.rock, "boing"),
  cue(T12.cavities, "pop-small"),
  cue(T12.days, "clock-tick"),
  cue(T12.dies, "click"),
  cue(T12.healed, "ding"),
  cue(T12.abscess + 0.3, "pop"),
  cue(T12.rootTip, "camera-shutter"),
  cue(XC0 + 0.05, "whoosh-soft"),
  cue(T12.tough + 0.4, "pop-small"),
  cue(T12.upstairs, "sparkle-twinkle"),
  cue(T12.studies, "swipe"),
  cue(T12.decline, "click"),
  cue(T12.dementia, "pop"),
  cue(T12.porcelain, "clink", 0.5),
  cue(T12.vascSys, "pop-small"),
  cue(T12.nervous, "pop-small"),
  cue(T12.social, "ding"),
  cue(XD0 + 0.05, "whoosh"),
  cue(T12.tartar, "pop-small"),
  cue(T12.bleeding, "pop-small"),
  cue(T12.jawbone, "pop-small"),
  cue(T12.systemic, "pop"),
  cue(T12.suspicious, "boing"),
  cue(T12.human, "whoosh-soft"),
  cue(T12.years300, "camera-shutter"),
  cue(T12.nylon, "whoosh-soft"),
  cue(T12.y1938, "marker"),
  cue(T12.y1950, "marker"),
  cue(T12.how, "whoosh-soft"),
  cue(T12.how + 0.6, "pop"),
  cue(T12.age25, "click"),
  cue(T12.flips, "swipe"),
];
