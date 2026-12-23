// Part 11 (25:00–27:30) = the border turns, the Tulip Era, Muteferrika's press, the "ottoman" footstool, Napoleon in Egypt,
// Patrona Halil, Peter the Great, Kucuk Kaynarca, the Crimea (chapter 12 "Tulips, printing, and Russia" opens at 25:25).
// Archive: Levni's Surname-i Vehbi festival, Muteferrika's printed map of 1728, Peter the Great after Nattier.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { PL } from "../kit";
import { Chip, Cloud, Fig, Flames, Narrator, Paving, Photo, Sky, Stage, Tag, Tree, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

const Tulip: React.FC<{ x: number; y: number; c: string; k?: number }> = ({ x, y, c, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <line x1={0} y1={0} x2={0} y2={-70} stroke="#3a7a3a" strokeWidth={6} />
    <path d="M 0 -40 Q 30 -60 20 -30 Z" fill="#4a9a4a" />
    <path d="M -18 -70 Q -20 -108 -8 -96 L 0 -110 L 8 -96 Q 20 -108 18 -70 Q 0 -60 -18 -70 Z" fill={c} stroke={INK} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- b294: gardens, palaces, poetry, tulip bulbs
const tulipGarden = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text="GARDENS · PALACES · POETRY · TULIPS" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={200} s={0.9} />
      <g transform="translate(1300 860)">
        <rect x={-260} y={-260} width={520} height={260} fill="#f6efe2" stroke={INK} strokeWidth={5} />
        <path d="M -300 -260 Q 0 -400 300 -260 Z" fill="#8f9cab" stroke={INK} strokeWidth={5} />
        {[-160, 0, 160].map((x) => <path key={x} d={`M ${x - 40} 0 L ${x - 40} -150 Q ${x} -200 ${x + 40} -150 L ${x + 40} 0 Z`} fill="#cfe6f2" stroke={INK} strokeWidth={4} />)}
      </g>
      <rect x={-60} y={860} width={2040} height={280} fill="#8ab86a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 16 }, (_, i) => <Tulip key={i} x={80 + i * 115} y={980 + (i % 2) * 30} c={["#e0402e", "#f2c41f", "#d85a8a", "#fbfaf6"][i % 4]} k={popIn(c.abs, c.from + 0.2 + i * 0.08)} />)}
      <Fig x={520} y={1010} scale={0.56} {...look("ahmed3")} rightArm={osc(s, 2, 60, 90)} mood="happy" />
      <Fig x={780} y={1012} scale={0.5} {...look("muteferrika")} holdR="book" rightArm={osc(s, 1.6, 50, 80)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b295: envoys in Paris
const paris = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Chip text="PARIS · 1720s" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="OTTOMAN ENVOYS IN FRANCE" o={ramp(c.abs, wf(295, "envoys") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDay" />
      <g transform="translate(960 840)">
        <rect x={-700} y={-300} width={1400} height={300} fill="#efe3c8" stroke={INK} strokeWidth={5} />
        <rect x={-700} y={-340} width={1400} height={40} fill="#8f9cab" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-640 + i * 150} y={-250} width={70} height={160} rx={30} fill="#cfe6f2" stroke={INK} strokeWidth={4} />)}
      </g>
      <rect x={-60} y={840} width={2040} height={300} fill="#c8d8a0" stroke={INK} strokeWidth={5} />
      <Tree x={200} y={880} s={0.9} c="#4a8a5a" />
      <Tree x={1720} y={880} s={0.9} c="#4a8a5a" />
      <Fig x={lerp(500, 760, Math.min(1, s / 3))} y={1012} scale={0.56} {...look("ibrahim")} walk={s < 3 ? s * 4 : undefined} holdR="papers" rightArm={osc(s, 1.6, 50, 80)} mood="surprised" />
      <Fig x={1100} y={1012} scale={0.54} {...look("frenchLady")} facing={-1} leftArm={osc(s, 1.6, 60, 100)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b296: Muteferrika's press, 1727
const press = (c: Ctx) => {
  const s = c.sec;
  const pull = (Math.sin(s * 2.5) + 1) / 2;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[900, 620]} over={<>
      <Tag x={900} y={140} text="1727 · IBRAHIM MUTEFERRIKA" o={ramp(c.abs, wf(296, "Muteferrika") - 0.4)} size={30} />
      <Tag x={900} y={210} text="THE FIRST OTTOMAN-TURKISH PRINTING PRESS" o={ramp(c.abs, wf(296, "press") - 0.4)} size={24} dark={false} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c6a0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a6040" stroke={INK} strokeWidth={5} />
      <g transform="translate(960 880)" strokeLinejoin="round">
        <rect x={-180} y={-520} width={40} height={520} fill="#6a4426" stroke={INK} strokeWidth={5} />
        <rect x={140} y={-520} width={40} height={520} fill="#6a4426" stroke={INK} strokeWidth={5} />
        <rect x={-200} y={-560} width={400} height={50} fill="#7a5232" stroke={INK} strokeWidth={5} />
        <rect x={-30} y={-510} width={60} height={120 + pull * 60} fill="#8a8a8a" stroke={INK} strokeWidth={4} />
        <rect x={-120} y={-330 + pull * 60} width={240} height={40} fill="#5a4a3a" stroke={INK} strokeWidth={4} />
        <rect x={-200} y={-260} width={400} height={60} fill="#7a5232" stroke={INK} strokeWidth={5} />
        <rect x={-110} y={-286} width={220} height={26} fill="#f7ecd2" stroke={INK} strokeWidth={3} />
        <line x1={30} y1={-450} x2={260} y2={-470 + pull * 80} stroke="#5a3a22" strokeWidth={12} strokeLinecap="round" />
      </g>
      <Fig x={1300} y={1012} scale={0.6} {...look("muteferrika")} facing={-1} holdR="none" rightArm={110 + pull * 20} leftArm={100} lean={8} mood="happy" />
      {[0, 1, 2].map((i) => <rect key={i} x={440 + i * 30} y={840 - i * 10} width={150} height={40} rx={4} fill="#f7ecd2" stroke={INK} strokeWidth={3} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b297: a map printed by Muteferrika, 1728
const mutMap = (c: Ctx) => (
  <Photo c={c} img="muteferrika.jpg" cap="A MAP PRINTED BY MUTEFERRIKA, 1728" sub="The Indian Ocean and the China Sea · public domain" w={1100} h={720} x={800} focus={[0.5, 0.5]} zoom={1.12} mood="happy">
    <Tag x={800} y={1046} text="1729 · THE FIRST BOOK: A DICTIONARY" o={ramp(c.abs, wf(297, "dictionary") - 0.5)} size={26} />
    <Tag x={800} y={980} text="JEWISH, ARMENIAN AND GREEK PRESSES: 200+ YEARS EARLIER" o={ramp(c.abs, wf(297, "Jewish") - 0.2) * (1 - ramp(c.abs, wf(297, "dictionary") - 0.8, 0.3))} size={22} dark={false} />
  </Photo>
);

// ---------------------------------------------------------------- b298–b300: the "ottomane" seat → the English footstool
const footstool = (c: Ctx) => {
  const s = c.sec;
  const eng = wf(300, "English");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 680]} over={<>
      <Tag x={760} y={140} text="FRANCE · THE 'OTTOMANE'" o={ramp(c.abs, wf(299, "France") - 0.3) * (1 - ramp(c.abs, eng - 0.4, 0.3))} size={30} />
      <Tag x={760} y={140} text="ENGLISH · THE 'OTTOMAN' · A FOOTSTOOL" o={ramp(c.abs, eng - 0.2)} size={30} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={c.abs > eng ? "#e8dcc8" : "#f2e0e8"} />
      <rect x={-60} y={880} width={2040} height={300} fill="#a8805a" stroke={INK} strokeWidth={5} />
      {c.abs <= eng ? (
        <g transform="translate(960 880)">
          <rect x={-300} y={-120} width={600} height={100} rx={40} fill="#c84a6a" stroke={INK} strokeWidth={5} />
          <rect x={-320} y={-220} width={80} height={200} rx={30} fill="#c84a6a" stroke={INK} strokeWidth={5} />
          <rect x={240} y={-220} width={80} height={200} rx={30} fill="#c84a6a" stroke={INK} strokeWidth={5} />
          {[-260, 260].map((x) => <rect key={x} x={x - 10} y={-20} width={20} height={20} fill="#6a4426" />)}
        </g>
      ) : (
        <g transform="translate(1100 880)">
          <rect x={-160} y={-110} width={320} height={90} rx={24} fill="#2f6a4a" stroke={INK} strokeWidth={5} />
          {[-130, 130].map((x) => <rect key={x} x={x - 10} y={-20} width={20} height={20} fill="#6a4426" />)}
        </g>
      )}
      {c.abs <= eng ? (
        <Fig x={960} y={880 - 30} scale={0.5} {...look("frenchLady")} pose="sit" leftArm={osc(s, 2, 40, 70)} mood="happy" />
      ) : (
        <>
          <Fig x={700} y={980} scale={0.56} {...look("diplomat")} pose="sit" holdR="newspaper" rightArm={70} mood="happy" />
          <line x1={760} y1={900} x2={1000} y2={770} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <ellipse cx={1010} cy={765} rx={30} ry={14} fill="#1f1d22" />
        </>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b304–b305: a European army in Egypt
const egypt1798 = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Chip text="EGYPT · 1798" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={150} text="A EUROPEAN ARMY IN THE HEART OF THE MUSLIM WORLD" o={ramp(c.abs, c.from + 0.3)} size={22} />
      <Tag x={1240} y={215} text="OUT WITHIN THREE YEARS · THE LESSON WAS CLEAR" o={ramp(c.abs, wf(305, "driven") - 0.3)} size={22} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f2c88a" />
      <path d="M 200 860 L 520 420 L 840 860 Z" fill="#e0b070" stroke={INK} strokeWidth={5} />
      <path d="M 700 860 L 920 560 L 1140 860 Z" fill="#d8a868" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={860} width={2040} height={280} fill="#e8c890" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={lerp(1950 + i * 150, 1200 + i * 150, Math.min(1, s / 3.5))} y={1012} scale={0.46} {...look("viennese")} coat="#2a3a7a" trim="#fbfaf6" hat="peaked" hatColor="#1f2433" holdR="musket" facing={-1} walk={s * 5} rightArm={15} />)}
      <Fig x={400} y={1015} scale={0.5} {...look("mamluk")} rightArm={osc(s, 1.6, 40, 80)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b307: Patrona Halil's revolt, 1730
const patrona = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[960, 640]} over={<>
      <Tag x={960} y={140} text="1730 · PATRONA HALIL'S REVOLT" o={ramp(c.abs, wf(307, "Patrona") - 0.4)} size={30} />
      <Tag x={960} y={210} text="THE SULTAN OVERTHROWN · THE GRAND VIZIER EXECUTED" o={ramp(c.abs, wf(307, "overthrew") - 0.3)} size={24} dark={false} />
    </>}>
      <Sky id="cxSmoke" />
      <Paving y={880} c="#9a8a6a" />
      <Flames x={1600} y={860} s={0.6} sec={s} />
      <Fig x={lerp(300, 760, Math.min(1, s / 3))} y={1012} scale={0.6} {...look("patrona")} walk={s < 3 ? s * 5 : undefined} mood="angry" />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(80 - i * 160, 540 - i * 160, Math.min(1, s / 3))} y={1012} scale={0.5} {...look("janissary")} walk={s < 3 ? s * 5 + i : undefined} holdR="sword" rightArm={osc(s + i, 0.7, 110, 160)} mood="angry" />)}
    </Stage>
  );
};

export const p11: Shot[] = [
  {
    b: 289,
    kind: "terrain",
    note: "3D map: the empire after Karlowitz (1699) — Hungary gone; a blue arrow pushes south-east from Vienna; 300 YEARS INTO EUROPE → NOW THE OTHER WAY; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 22.0, lat: 43.5, dist: 2400, pitch: 58 },
      { at: 1, lon: 21.0, lat: 44.5, dist: 2200, pitch: 60 },
    ],
    date: "1699",
    host: "r",
    mood: "grumpy",
    layers: [
      { region: "e1699", fill: "rgba(220,59,51,0.42)", at: 0 },
      { label: [26.0, 41.0], text: "300 YEARS INTO EUROPE", size: 38, t: wf(289, "three") - 0.2, out: 0.5 },
      { route: [[16.4, 48.2], [18.5, 47.0], [20.5, 45.5], [21.5, 44.3]], color: "#4a8ae0", dash: false, w: 12, t: wf(290, "border") - 0.4, dur: 1.4 },
      { label: [17.5, 46.0], text: "NOW · THE OTHER WAY", size: 40, t: wf(290, "other") - 0.4 },
    ],
  },
  { b: 291, kind: "close", note: "Host close-up: COULD IT LEARN FAST ENOUGH?", heading: "COULD IT LEARN FAST ENOUGH?", mood: "surprised" },
  { b: 292, kind: "close", note: "Host close-up: AT FIRST — YES", heading: "AT FIRST, IT LOOKED LIKE YES", mood: "happy" },
  { b: 293, kind: "draw", note: "Archive: Levni's Surname-i Vehbi festival miniature, 1720s (PD), framed; host; AHMED III · 'THE TULIP ERA'", draw: (c: Ctx) => (
    <Photo c={c} img="levni.jpg" cap="A FESTIVAL UNDER AHMED III" sub="Levni, Surname-i Vehbi, 1720s · public domain" w={960} h={700} x={800} focus={[0.5, 0.45]} zoom={1.12} mood="happy">
      <Tag x={800} y={1046} text="'THE TULIP ERA' · A LATER NAME" o={ramp(c.abs, wf(293, "Tulip") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 294, kind: "draw", note: "A palace pavilion above a garden where rows of red, yellow, pink and white tulips pop up; Ahmed III and a poet stroll; GARDENS · PALACES · POETRY · TULIPS", draw: tulipGarden },
  { b: 295, kind: "draw", note: "Paris: an Ottoman envoy with papers walks in a French palace garden and meets a French lady; PARIS · 1720s / OTTOMAN ENVOYS IN FRANCE", draw: paris },
  { b: 296, kind: "draw", note: "A wooden printing press works up and down; Muteferrika pulls the bar, printed sheets pile up; 1727 · IBRAHIM MUTEFERRIKA / THE FIRST OTTOMAN-TURKISH PRINTING PRESS; host", draw: press },
  { b: 297, kind: "draw", note: "Archive: a map of the Indian Ocean printed by Muteferrika in 1728 (PD), framed; host; JEWISH, ARMENIAN AND GREEK PRESSES: 200+ YEARS EARLIER → 1729 · THE FIRST BOOK: A DICTIONARY", draw: mutMap, sfx: [[0.02, "archive"]] },
  { b: 298, kind: "draw", note: "A pink French salon sofa with a lady ('ottomane'), then an English room: a man in a chair rests his feet on a green footstool; FRANCE · THE 'OTTOMANE' → ENGLISH · THE 'OTTOMAN' · A FOOTSTOOL", draw: footstool },
  { b: 301, kind: "close", note: "Host close-up (wry): NOW A PLACE TO REST YOUR FEET", heading: "NOW A PLACE TO REST YOUR FEET", mood: "smug" },
  { b: 302, kind: "close", note: "Host close-up: A WARNING FROM THE SOUTH", heading: "A WARNING FROM THE SOUTH", mood: "grumpy" },
  {
    b: 303,
    kind: "terrain",
    note: "3D map: a blue French fleet arrow from Toulon across the Mediterranean to Alexandria; Cairo pinned; NAPOLEON · 1798; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 18.0, lat: 36.5, dist: 3000, pitch: 58 },
      { at: 1, lon: 24.0, lat: 34.0, dist: 2700, pitch: 60 },
    ],
    date: "1798",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[5.9, 43.1], [10.0, 39.0], [20.0, 35.0], [29.9, 31.25]], color: "#4a8ae0", dash: false, w: 11, at: 0.05, dur: 2 },
      { label: [11.0, 41.8], text: "NAPOLEON", size: 40, at: 0.1 },
      { pin: PL.cairo, title: "EGYPT", sub: "still an Ottoman province · beaten in weeks", t: wf(303, "Egypt") - 0.2 },
    ],
  },
  { b: 304, kind: "draw", note: "Egypt: French soldiers in blue march past the pyramids; a Mamluk watches worried; EGYPT · 1798 / A EUROPEAN ARMY IN THE HEART OF THE MUSLIM WORLD / OUT WITHIN THREE YEARS · THE LESSON WAS CLEAR", draw: egypt1798 },
  { b: 306, kind: "close", note: "Host close-up: BUT DANGER AT HOME", heading: "BUT THE ELEGANCE HID DANGER", mood: "grumpy" },
  { b: 307, kind: "draw", note: "Smoke and fire: Patrona Halil leads armed Janissaries through the streets with a torch; 1730 · PATRONA HALIL'S REVOLT / THE SULTAN OVERTHROWN · THE GRAND VIZIER EXECUTED", draw: patrona },
  { b: 308, kind: "close", note: "Host close-up: A NEW GIANT IN THE NORTH", heading: "A NEW GIANT IN THE NORTH", mood: "surprised" },
  { b: 309, kind: "draw", note: "Archive: Peter the Great, after Jean-Marc Nattier (PD), framed; host; A MODERN ARMY AND NAVY · EYES ON THE BLACK SEA", draw: (c: Ctx) => (
    <Photo c={c} img="peter_great.jpg" cap="PETER THE GREAT" sub="After Jean-Marc Nattier · Hermitage · public domain" w={680} h={880} x={780} focus={[0.5, 0.35]} zoom={1.12} mood="surprised">
      <Tag x={780} y={1050} text="A MODERN ARMY AND NAVY · EYES ON THE BLACK SEA" o={ramp(c.abs, wf(309, "army") - 0.3)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 310,
    kind: "terrain",
    note: "3D map: Russian arrows push south to the Black Sea coast; KUCUK KAYNARCA · 1774; A BLACK SEA FOOTHOLD / A CLAIM TO SPEAK FOR ORTHODOX CHRISTIANS; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 32.0, lat: 45.0, dist: 1900, pitch: 58 },
      { at: 1, lon: 31.0, lat: 45.5, dist: 1750, pitch: 60 },
    ],
    date: "1774",
    host: "r",
    mood: "grumpy",
    layers: [
      { region: "e1699", fill: "rgba(220,59,51,0.35)", at: 0 },
      { route: [[36.0, 51.0], [35.0, 48.5], [33.5, 46.8]], color: "#3a7a5a", dash: false, w: 11, at: 0.05, dur: 1.4 },
      { route: [[30.5, 50.5], [30.5, 48.0], [30.8, 46.6]], color: "#3a7a5a", dash: false, w: 11, at: 0.15, dur: 1.4 },
      { label: [33.0, 50.6], text: "RUSSIA", size: 46, at: 0.1 },
      { label: [33.5, 43.0], text: "A BLACK SEA FOOTHOLD", size: 34, small: true, t: wf(311, "foothold") - 0.3 },
      { label: [33.5, 42.2], text: "+ A CLAIM TO SPEAK FOR ORTHODOX CHRISTIANS", size: 26, small: true, t: wf(311, "claim") - 0.3 },
    ],
  },
  {
    b: 312,
    kind: "terrain",
    note: "3D map: the Crimean Khanate lights up — INDEPENDENT · 1774 → ANNEXED BY RUSSIA · 1783; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 34.0, lat: 45.5, dist: 1100, pitch: 60 },
      { at: 1, lon: 34.2, lat: 45.2, dist: 1000, pitch: 62 },
    ],
    date: "1774 → 1783",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "crimea", fill: "rgba(230,180,40,0.5)", stroke: "#fff0b0", at: 0.05, out: 0.62 },
      { region: "crimea", fill: "rgba(58,122,90,0.6)", stroke: "#c8f0d0", t: wf(313, "1783") - 0.2 },
      { label: [34.5, 47.2], text: "INDEPENDENT · 1774", size: 36, t: wf(312, "independent") - 0.4, out: 0.6 },
      { label: [34.5, 47.2], text: "ANNEXED BY RUSSIA · 1783", size: 36, t: wf(313, "1783") },
    ],
  },
];

void Narrator;
