// Part 12 (27:30–30:00) = chapter 6 "Red Hats and Turquoise Domes": Isfahan, the ledger under Abbas, the fall of 1722,
// Nader Shah, the Qajars and Tehran (b259–b280). Host in about half the shots.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { AncientHall, Chip, Cloud, CyrusTomb, Fig, Ledger, Narrator, Photo, Plain, Sky, Smoke, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

const TILE = "#2f7fb8";
const TURQ = "#3fb8c0";

/** A Safavid mosque: turquoise dome on a drum, a tall pointed iwan with tiles, two minarets. (x, y) = ground centre. */
const Mosque: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-300} width={520} height={300} fill="#e8d8b4" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-430} rx={150} ry={150} fill={TURQ} stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-440} width={300} height={140} fill={TILE} stroke={INK} strokeWidth={5} />
    <path d="M -120 0 L -120 -330 Q 0 -470 120 -330 L 120 0 Z" fill={TILE} stroke={INK} strokeWidth={6} />
    <path d="M -80 0 L -80 -280 Q 0 -380 80 -280 L 80 0 Z" fill="#1f4f80" stroke={INK} strokeWidth={4} />
    {[-220, 220].map((mx) => (
      <g key={mx}>
        <rect x={mx - 22} y={-560} width={44} height={560} fill={TILE} stroke={INK} strokeWidth={5} />
        <rect x={mx - 32} y={-500} width={64} height={22} fill="#e8d8b4" stroke={INK} strokeWidth={4} />
        <path d={`M ${mx - 22} -560 L ${mx} -610 L ${mx + 22} -560 Z`} fill={TURQ} stroke={INK} strokeWidth={4} />
      </g>
    ))}
    {Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={-90 + i * 45} cy={-330} r={9} fill="#f7e8c6" />)}
  </g>
);

// ---------------------------------------------------------------- b259–b263: Naqsh-e Jahan — half the world
const square = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 560]} over={<>
      <Chip text="ISFAHAN · NAQSH-E JAHAN · 'THE IMAGE OF THE WORLD'" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1360} y={170} text="MERCHANTS FROM VENICE, HOLLAND, ENGLAND, INDIA" o={ramp(c.abs, wf(261, "Venice") - 0.3)} size={22} />
      <Tag x={1360} y={250} text="ARMENIAN TRADERS OF NEW JULFA" o={ramp(c.abs, wf(261, "Armenian") - 0.3)} size={24} />
      <Tag x={960} y={1040} text="'ESFAHAN NESF-E JAHAN' · ISFAHAN IS HALF THE WORLD" o={ramp(c.abs, wf(262, "rhyme") - 0.2)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1600} y={160} s={0.8} />
      <rect x={-60} y={780} width={2040} height={360} fill="#d8c8a0" stroke={INK} strokeWidth={5} />
      {/* the long arcade around the square */}
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${-40 + i * 95} 780 L ${-40 + i * 95} 700 Q ${7 + i * 95} 650 ${54 + i * 95} 700 L ${54 + i * 95} 780 Z`} fill="#c9a26a" stroke={INK} strokeWidth={3} />)}
      <Mosque x={960} y={780} s={0.9} />
      <rect x={300} y={830} width={1320} height={70} rx={30} fill="#7ac0e0" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(200 + i * 260, 500 + i * 260, (s / 12) % 1)} y={1010 + (i % 2) * 14} scale={0.5} {...look(i === 1 ? "merchant" : i ? "tribute" : "musketeer")} facing={1} walk={s * 4 + i} />)}
      <Fig x={1500} y={1010} scale={0.5} {...look("merchant")} facing={-1} holdR="suitcase" rightArm={20} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b262–b263: the square today (archive)
const squarePhoto = (c: Ctx) => (
  <Photo c={c} img="isfahan_square.jpg" cap="NAQSH-E JAHAN SQUARE · ISFAHAN · TODAY" sub="Photo: K328leila, CC BY-SA 4.0" w={1100} h={680} x={800} focus={[0.5, 0.45]} zoom={1.12} mood="happy">
    <Tag x={800} y={1046} text="'ESFAHAN NESF-E JAHAN' · ISFAHAN IS HALF THE WORLD" o={ramp(c.abs, c.from + 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b264–b267: the ledger under Abbas
const ledgerAbbas = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
    <Tag x={900} y={760} text="SPOKEN AT COURT: AZERI TURKISH · WRITTEN: PERSIAN" o={ramp(c.abs, wf(266, "decrees") - 0.3)} size={26} />
    <Tag x={900} y={840} text="PASARGADAE: STILL 'SOLOMON'S MOTHER'" o={ramp(c.abs, wf(267, "Pasargadae") - 0.3)} size={26} />
    <Narrator c={c} mood="smug" />
  </>}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <Ledger x={900} y={160} s={1} era="c. 1600" vals={["THE SAFAVIDS", "PERSIAN (WRITTEN)", "STILL MISSING"]} on={[1, ramp(c.abs, wf(266, "Persian") - 0.4), ramp(c.abs, wf(267, "missing") - 0.3)]} hi={ramp(c.abs, wf(267, "missing") - 0.3) > 0.5 ? 2 : 1} />
  </Stage>
);

// ---------------------------------------------------------------- b268–b270: princes shut in the palace · 1722
const fall1722 = (c: Ctx) => {
  const s = c.sec;
  const siege = ramp(c.abs, wf(270, "1722") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={560} y={150} text="PRINCES RAISED SHUT AWAY IN THE PALACE" o={ramp(c.abs, wf(269, "princes") - 0.3) * (1 - siege)} size={26} />
      <Chip text="ISFAHAN · 1722" o={siege} />
      <Tag x={1350} y={170} text="AN AFGHAN ARMY FROM KANDAHAR" o={ramp(c.abs, wf(270, "Afghan") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="ISFAHAN STARVED INTO SURRENDER" o={ramp(c.abs, wf(270, "starved") - 0.3)} size={26} />
    </>}>
      <Sky id={siege > 0.5 ? "cxSmoke" : "cxDay"} />
      <Plain y={880} c="#d2b88a" />
      <Mosque x={1350} y={880} s={0.6} />
      {siege < 0.5 ? (
        <g>
          <rect x={300} y={600} width={500} height={280} fill="#e8d8b4" stroke={INK} strokeWidth={5} />
          <rect x={420} y={680} width={140} height={120} fill="#7ac0e0" stroke={INK} strokeWidth={4} />
          <Fig x={490} y={1000} scale={0.56} {...look("ismail")} facing={1} mood="worried" rightArm={20} />
        </g>
      ) : (
        [0, 1, 2, 3].map((i) => <Fig key={i} x={300 + i * 170} y={1010 - (i % 2) * 10} scale={0.56} {...look("afghan")} facing={1} walk={s * 4 + i} rightArm={osc(s + i, 1.4, 15, 30)} />)
      )}
      {siege > 0.5 && <Smoke x={1350} y={500} s={1} sec={s} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b275–b277: Nader — Delhi, then the tent
const nader = (c: Ctx) => {
  const s = c.sec;
  const loot = ramp(c.abs, wf(275, "Peacock") - 0.3);
  const end = ramp(c.abs, wf(277, "murdered") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="NADER SHAH · CROWNED 1736" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="1739 · DELHI · THE PEACOCK THRONE · THE KOH-I-NOOR" o={loot} size={24} />
      <Tag x={1350} y={250} text="A CONQUEROR, NOT A BUILDER" o={ramp(c.abs, wf(276, "conqueror") - 0.3)} size={26} />
      <Tag x={1350} y={330} text="MURDERED IN HIS TENT · 1747" o={end} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id={end > 0.5 ? "cxNight" : "cxDay"} />
      <Plain y={880} c="#d9c08a" />
      {/* the Peacock Throne (a gold throne with a peacock fan) */}
      <g transform="translate(560 880)" opacity={loot}>
        <rect x={-150} y={-60} width={300} height={60} fill={P.gold} stroke={INK} strokeWidth={5} />
        <rect x={-120} y={-260} width={240} height={200} fill={P.gold} stroke={INK} strokeWidth={5} />
        {[-80, -40, 0, 40, 80].map((dx, i) => <circle key={dx} cx={dx} cy={-300 - (i % 2) * 20} r={24} fill={i % 2 ? "#2a7a4a" : "#2a55b8"} stroke={INK} strokeWidth={4} />)}
        <circle cx={0} cy={-170} r={26} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={980} y={1010} scale={0.72} {...look("nader")} facing={-1} rightArm={osc(s, 2, 60, 90)} mood={end > 0.5 ? "worried" : "angry"} />
    </Stage>
  );
};

export const p12: Shot[] = [
  { b: 259, kind: "draw", note: "Isfahan's Naqsh-e Jahan: a long arcade, a turquoise-domed mosque with a tiled iwan and minarets, a pool; merchants walk across; chip ISFAHAN · NAQSH-E JAHAN; MERCHANTS FROM VENICE, HOLLAND, ENGLAND, INDIA · ARMENIAN TRADERS OF NEW JULFA · ESFAHAN NESF-E JAHAN", draw: square },
  { b: 262, kind: "draw", note: "Archive: Naqsh-e Jahan Square with the Shah Mosque reflected in the pool (CC BY-SA), framed; host; ESFAHAN NESF-E JAHAN · ISFAHAN IS HALF THE WORLD", draw: squarePhoto, sfx: [[0.02, "archive"]] },
  { b: 264, kind: "draw", note: "THE LEDGER · c. 1600: THE SAFAVIDS / PERSIAN (WRITTEN) / STILL MISSING; SPOKEN AT COURT: AZERI TURKISH · WRITTEN: PERSIAN · PASARGADAE: STILL 'SOLOMON'S MOTHER'; host", draw: ledgerAbbas, sfx: [[0.1, "card"], [0.6, "card"]] },
  { b: 268, kind: "draw", note: "A prince stands worried by a palace window (PRINCES RAISED SHUT AWAY IN THE PALACE); then smoke over Isfahan and Afghan warriors march in; chip ISFAHAN · 1722; AN AFGHAN ARMY FROM KANDAHAR · ISFAHAN STARVED INTO SURRENDER", draw: fall1722 },
  {
    b: 271,
    kind: "terrain",
    note: "3D map: the Ottomans grab the west, the Russians the Caspian north (arrows); then Nader rises in Khorasan; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 50.0, lat: 35.0, dist: 3600, pitch: 56 },
      { at: 1, lon: 54.0, lat: 35.5, dist: 3600, pitch: 56 },
    ],
    date: "1722 – 1736",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[42.0, 38.5], [45.5, 36.5], [47.0, 34.5]], color: "#2a55b8", t: wf(271, "Ottomans") - 0.3, dur: 1.2, w: 8 },
      { label: [41.5, 39.6], text: "OTTOMANS", size: 32, t: wf(271, "Ottomans") - 0.2 },
      { route: [[48.0, 42.5], [49.5, 39.5], [50.5, 37.3]], color: "#2a5a3a", t: wf(271, "Russians") - 0.3, dur: 1.2, w: 8 },
      { label: [47.5, 43.2], text: "RUSSIANS", size: 32, t: wf(271, "Russians") - 0.2 },
      { label: [59.0, 36.2], text: "NADER · KHORASAN", size: 34, t: wf(272, "Nader") - 0.2 },
    ],
  },
  { b: 274, kind: "close", note: "Host close-up: 'THE NAPOLEON OF PERSIA'", heading: "'THE NAPOLEON OF PERSIA'", mood: "surprised" },
  { b: 275, kind: "draw", note: "Nader Shah beside the looted Peacock Throne; chip NADER SHAH · CROWNED 1736; 1739 · DELHI · THE PEACOCK THRONE · THE KOH-I-NOOR · A CONQUEROR, NOT A BUILDER · MURDERED IN HIS TENT · 1747 (sky turns to night); host", draw: nader },
  {
    b: 278,
    kind: "terrain",
    note: "3D map: half a century of civil war; then Agha Mohammad Khan makes TEHRAN the capital; 1796 · THE QAJARS; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 52.0, lat: 33.5, dist: 3000, pitch: 57 },
      { at: 1, lon: 51.4, lat: 35.4, dist: 1500, pitch: 60 },
    ],
    date: "1747 – 1796",
    host: "r",
    mood: "smug",
    layers: [
      { label: [53.0, 32.0], text: "50 YEARS OF CIVIL WAR", size: 36, at: 0.05 },
      { city: PL.tehran, text: "TEHRAN", capital: true, t: wf(279, "Tehran") - 0.3 },
      { label: [51.4, 34.4], text: "1796 · THE QAJARS", size: 34, color: P.goldLight, t: wf(279, "Qajar") - 0.3 },
    ],
  },
  { b: 280, kind: "close", note: "Host close-up: THE INDUSTRIAL CENTURY ARRIVES", heading: "THE INDUSTRIAL CENTURY ARRIVES", mood: "grumpy" },
];

void AncientHall; void CyrusTomb; void popIn;
