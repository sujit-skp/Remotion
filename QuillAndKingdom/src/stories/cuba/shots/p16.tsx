// Parts 16–17 (37:30–40:04) = chapter 15 "Ninety Miles": four files on the table, why each side never lets go, the empty box (b488–b521).
import type { Ctx, Shot } from "../../../kit/film";
import { Apple, B26, Cheque, Cloth, Cloud, Desk, F, Folder, INK, Lectern, Narrator, P, Photo, Pics, ReasonFile, S, Stage, TITLE, Tag, Water, osc, popIn, ramp, wf } from "../draw";
import { Room } from "./p2";
import { Hills } from "./p3";
import { Key } from "./p5";

const table4 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[800, 640]} over={<Narrator c={c} mood="smug" />}>
    <Desk>{["1898", "1961", "1962", "2026"].map((y, i) => { const k = popIn(c.abs, c.from + 0.1 + i * 0.45); return k > 0 ? <g key={y} transform={`translate(${[420, 1080, 420, 1080][i]} ${[330, 330, 780, 780][i]}) scale(${k})`}><Folder x={0} y={0} s={1.15} rot={[-3, 2, 2, -2][i]} year={y} /></g> : null; })}</Desk>
  </Stage>
);
const f1898 = (c: Ctx) => (
  <Pics c={c} title={c.abs > wf(490, "probably") - 0.2 ? "1898: PROBABLY AN ACCIDENT" : "1898: “A MINE”"} host="surprised" items={[
    { n: "maine_bow.jpg", x: 420, y: 600, w: 640, h: 720, rot: -1.5, cap: "USS MAINE, 1898", at: c.from + 0.05, focus: "50% 45%" },
    { n: "maine_1911.jpg", x: 1160, y: 600, w: 720, h: 600, rot: 1.5, cap: "THE WRECK, 1911", at: wf(489, "reason") - 0.2, focus: "50% 50%" },
  ]} />
);
const f1961 = (c: Ctx) => {
  const k = ramp(c.abs, wf(492, "cover") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Tag x={480} y={92} text="1961: “CUBAN PILOTS REBEL”" o={ramp(c.abs, wf(491, "rebellion") - 0.3)} size={38} /><Tag x={1440} y={92} text="A COVER STORY" o={k} size={48} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#ffd0a0" /><Cloud x={360} y={300} /><Cloud x={1560} y={420} /><path d="M -60 900 Q 900 820 1980 910 V 1200 H -60 Z" fill="#8fae6a" {...S} />
      <B26 x={940} y={500 + osc(c.sec, 1.6, -10, 10)} s={2.3} /><g opacity={k} transform="translate(430 660) rotate(-6)"><rect x={-200} y={-64} width={400} height={120} rx={8} fill="#fdf6e2" {...S} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill={P.crimson}>PAINTED ON</text></g>
    </Stage>
  );
};
const f1962 = (c: Ctx) => <Photo c={c} n="recon_map.jpg" cap={c.abs > wf(494, "true") - 0.3 ? "1962: IT WAS TRUE" : "1962: NUCLEAR MISSILES"} sub="the US Air Force’s map of targets to photograph in Cuba" w={1140} h={830} zoom={1.1} />;
const f2026 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[1240, 600]} over={<Narrator c={c} scale={0.62} mood="surprised" />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="2026" place="PORT OF HAVANA" lines={[["Drones"], ["No such", "weapons"], null]} stamp={c.abs > wf(496, "empty") - 0.25 ? "EMPTY" : undefined} stampColor="#8a8578" /></Desk>
  </Stage>
);
const lesson = (c: Ctx) => {
  const a = ramp(c.abs, wf(497, "lies") - 0.4), b = ramp(c.abs, wf(497, "right") - 0.4), d = ramp(c.abs, wf(498, "day") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Tag x={480} y={92} text="NOT: “ALWAYS LYING”" o={a} size={40} /><Tag x={1440} y={92} text="NOT: “ALWAYS RIGHT”" o={b} size={40} /><Tag x={960} y={1010} text="ON THE DAY ITSELF, YOU COULD NOT TELL" o={d} size={42} /></>}>
      <Room c="#4a5a6a" c2="#546676" /><F k="washington" x={960} y={1060} s={1.5} mood={d > 0.5 ? "worried" : "calm"} rightArm={osc(c.sec, 1.2, 60, 100)} leftArm={osc(c.sec, 1.3, 60, 100)} />
      {[430, 1490].map((x, i) => <g key={x} transform={`translate(${x} 540)`} opacity={i ? b : a} {...S}><path d="M -150 -150 Q 0 -200 150 -150 Q 170 60 0 200 Q -170 60 -150 -150 Z" fill={i ? "#7fcf8a" : "#e2776a"} strokeWidth={8} /><ellipse cx={-60} cy={-50} rx={28} ry={18} fill="#fdf6e2" /><ellipse cx={60} cy={-50} rx={28} ry={18} fill="#fdf6e2" /><path d={i ? "M -60 60 Q 0 120 60 60" : "M -60 100 Q 0 40 60 100"} fill="none" strokeWidth={12} /></g>)}
    </Stage>
  );
};
const sure = (c: Ctx) => {
  const b = ramp(c.abs, wf(500, "people") - 0.3, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<><Tag x={480} y={92} text="SURE IN 1898: WRONG REASON" o={ramp(c.abs, wf(499, "wrong") - 0.3)} size={38} /><Tag x={1440} y={92} text="DOUBTING IN 1962: ALSO WRONG" o={ramp(c.abs, wf(500, "wrong") - 0.3)} size={36} /></>}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#c9a07a" /><rect x={960} y={-60} width={1020} height={1200} fill="#4a7a9a" /><rect x={-60} y={920} width={2040} height={280} fill="#7a4a34" {...S} /><rect x={950} y={-60} width={20} height={1200} fill={INK} />
      {[230, 500, 770].map((x, i) => <F key={x} k="crowd" x={x} y={1085} s={1.3} outfit={i === 1 ? "dress" : "suit"} hat={i === 1 ? "none" : "fedora"} hair={i === 1 ? "bun" : "none"} hairColor="#5a3a22" coat={["#6a5a4a", "#a8436a", "#3a5a7a"][i]} mood="angry" rightArm={osc(c.sec, 0.7, 118, 160, i)} />)}
      <g opacity={0.2 + 0.8 * b}><F k="reporter" x={1260} y={1085} s={1.38} mood="sly" rightArm={osc(c.sec, 1.2, 60, 90)} /><F k="guest" x={1640} y={1085} s={1.34} facing={-1} mood="sly" coat="#8a5a7a" rightArm={osc(c.sec, 1.3, 40, 80)} leftArm={osc(c.sec, 1.3, 40, 80)} /></g>
    </Stage>
  );
};
const undone = (c: Ctx) => <Photo c={c} n="maine_arlington.jpg" cap="THE MAST OF THE MAINE, ARLINGTON" sub="the national cemetery, 30 May 1915" w={1160} h={830} zoom={1.12} mood="grumpy" />;
const danger = (c: Ctx) => <Photo c={c} n="excomm.jpg" cap="OCTOBER 1962: WHEN THE DANGER WAS REAL" sub="Kennedy and his advisers, 29 October 1962" w={1180} h={830} zoom={1.12} mood="surprised" />;
const property = (c: Ctx) => (
  <Pics c={c} title="PROPERTY, AND FAMILIES WHO WAIT" host="smug" items={[
    { n: "expropriation.jpg", x: 390, y: 590, w: 680, h: 602, rot: -1.5, cap: "EL MUNDO, HAVANA, OCTOBER 1960", at: c.from + 0.05, focus: "50% 50%" },
    { n: "domino_park.jpg", x: 1130, y: 590, w: 700, h: 600, rot: 1.5, cap: "LITTLE HAVANA, MIAMI, 2010", at: wf(505, "families") - 0.2, focus: "50% 50%" },
  ]} />
);
const habit = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={520} y={92} text="A VERY OLD HABIT" o={ramp(c.abs, wf(506, "old") - 0.2)} size={46} />}>
    <Hills /><F k="adams" x={420} y={1080} s={1.46} holdR="none" rightArm={osc(c.sec, 1.4, 70, 96)} /><g transform={`rotate(${osc(c.sec, 0.9, -9, 9)} 1180 200)`}><path d="M 1180 -60 V 330" {...S} strokeWidth={10} /><Apple x={1180} y={760} s={1.75} label="CUBA" /></g>
  </Stage>
);
const threat = (c: Ctx) => {
  const k = ramp(c.abs, wf(508, "threat") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={480} y={92} text="WHY DOES CUBA NEVER BEND?" o={ramp(c.abs, wf(507, "never") - 0.4)} size={40} /><Tag x={1420} y={92} text="EVERY THREAT: A REASON TO STAY" o={k} size={36} /></>}>
      <Room c="#7a3a3a" c2="#864444" /><g transform="translate(130 210)"><Cloth k="cu" h={150} /></g><F k="canel" x={560} y={1040} s={1.5} mood="stern" rightArm={osc(c.sec, 0.9, 90, 140)} leftArm={24} /><Lectern x={560} y={1205} c="#8a5a34" label="CUBA" />
      <g opacity={k} transform="translate(1400 640)"><path d="M -230 190 V -20 H -130 V 90 H -40 V -90 H 60 V 90 H 150 V -170 H 250 V 190 Z" fill="none" stroke="none" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-240 + i * 160} 260)`} {...S}><rect x={-64} y={-90 - i * 90} width={128} height={90 + i * 90} fill={["#e2b566", "#e2a04a", "#d9803a", P.crimson][i]} /></g>)}<text y={320} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill="#fdf6e2">HOLD ON POWER</text></g>
    </Stage>
  );
};
const flag99 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<Tag x={960} y={70} text="A FLAG OVER HAVANA, 1899: NOT THEIRS" o={ramp(c.abs, wf(509, "1899") - 0.4)} size={40} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#9adcf2" /><Cloud x={360} y={260} /><Cloud x={1600} y={300} /><Water y={760} /><path d="M 620 900 L 700 470 H 1240 L 1320 900 Z" fill="#d9b98a" {...S} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={706 + i * 92} y={432} width={56} height={44} fill="#d9b98a" {...S} />)}<path d="M -60 900 H 1980 V 1200 H -60 Z" fill="#c9b07a" {...S} />
    <g transform="translate(960 150)"><path d="M 0 0 V 320" {...S} strokeWidth={13} /><Cloth k="us45" h={170} /></g><F k="mambi" x={360} y={1085} s={1.42} holdR="none" mood="worried" rightArm={22} /><F k="campesina" x={1540} y={1085} s={1.38} facing={-1} holdR="none" mood="worried" rightArm={osc(c.sec, 1.6, 20, 40)} />
  </Stage>
);
const Shores: React.FC = () => <g><rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={520} y={250} /><Cloud x={1420} y={300} s={0.9} /><Water y={640} /><path d="M -60 690 Q 320 640 600 770 Q 660 900 560 1200 H -60 Z" fill="#a9c97a" {...S} /><path d="M 1980 690 Q 1600 640 1320 770 Q 1260 900 1360 1200 H 1980 Z" fill="#7dbb62" {...S} /></g>;
const looks = (c: Ctx) => {
  const a = ramp(c.abs, wf(510, "danger") - 0.4), b = ramp(c.abs, wf(511, "key") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={470} y={92} text="LOOKING SOUTH: A DANGER" o={a} size={40} /><Tag x={1430} y={92} text="LOOKING NORTH: AN OLD KEY" o={b} size={40} /></>}>
      <Shores /><F k="washington" x={350} y={1060} s={1.44} mood="worried" glass="eyes" rightArm={24} /><F k="mambi" x={1570} y={1060} s={1.4} facing={-1} holdR="none" mood="stern" rightArm={osc(c.sec, 1.4, 60, 90)} /><g opacity={b}><Key x={860} y={430} s={0.9} rot={osc(c.sec, 1.2, -6, 6)} /></g>
    </Stage>
  );
};
const check = (c: Ctx) => {
  const a = ramp(c.abs, wf(513, "writing") - 0.4), b = ramp(c.abs, wf(514, "take") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={420} y={92} text="KEEPS WRITING IT" o={a} size={40} /><Tag x={1500} y={92} text="WILL NOT TAKE IT" o={b} size={40} /></>}>
      <Shores /><F k="washington" x={320} y={1060} s={1.42} holdR="pen" rightArm={osc(c.sec, 0.6, 58, 72)} /><F k="fidel" x={1610} y={1060} s={1.4} facing={-1} mood="stern" rightArm={osc(c.sec, 1, 120, 140)} leftArm={20} />
      <g transform={`translate(${590 + osc(c.sec, 2.4, -14, 14)} ${350 + osc(c.sec, 1.8, -12, 12)}) rotate(${osc(c.sec, 2, -3, 3)})`}><Cheque x={0} y={0} s={0.9} year="2026" /></g>
    </Stage>
  );
};
const someday = (c: Ctx) => {
  const I: [string, number][] = [["AN ARCHIVE", wf(518, "archive") - 0.3], ["A WAREHOUSE", wf(518, "warehouse") - 0.4], ["A TALK", wf(518, "talk") - 0.4]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<Tag x={960} y={92} text="ONE DAY, THE FOURTH BOX WILL BE FILLED" o={ramp(c.abs, wf(517, "fourth") - 0.3)} size={42} />}>
      <Room c="#6a5a3a" c2="#766646" />
      {I.map(([t, at], i) => { const k = popIn(c.abs, at); return k > 0 ? <g key={t} transform={`translate(${380 + i * 580} 560) scale(${k})`}><rect x={-250} y={-310} width={500} height={640} rx={18} fill="#fdf6e2" {...S} strokeWidth={8} /><text y={290} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={48} fill={INK}>{t}</text>
        {i === 0 && <g {...S}>{[0, 1, 2].map((r) => <g key={r}><rect x={-190} y={-250 + r * 150} width={380} height={130} fill="#c98f52" /><rect x={-60} y={-220 + r * 150} width={120} height={50} fill="#fdf6e2" strokeWidth={4} /></g>)}</g>}
        {i === 1 && <g {...S}><path d="M -190 190 V -100 L 0 -220 L 190 -100 V 190 Z" fill="#6f8fae" /><rect x={-90} y={-40} width={180} height={230} fill="#1a2238" /><path d="M -90 -40 L -150 -10 V 220 L -90 190 Z" fill="#3a4a63" /></g>}
        {i === 2 && <g><F k="washington" x={-110} y={150} s={0.72} rightArm={osc(c.sec, 1, 60, 90)} /><F k="canel" x={110} y={150} s={0.72} facing={-1} mood="calm" rightArm={osc(c.sec, 1.1, 60, 90)} /><rect x={-210} y={90} width={420} height={110} fill="#8a4f2c" {...S} /></g>}</g> : null; })}
    </Stage>
  );
};
const which = (c: Ctx) => {
  const I: [string, string, number][] = [["1898", "THE ACCIDENT", wf(520, "accident") - 0.3], ["1961", "THE COVER STORY", wf(520, "cover") - 0.3], ["1962", "THE REAL THING", wf(520, "real") - 0.3]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Tag x={960} y={80} text="WHICH FILE WILL IT LOOK LIKE?" o={ramp(c.abs, wf(519, "which") - 0.3)} size={44} />}>
      <Desk>{I.map(([y, t, at], i) => <g key={y}><Folder x={380 + i * 580} y={420} s={1.15} rot={[-3, 1, 3][i]} year={y} /><Tag x={380 + i * 580} y={700} text={t} o={ramp(c.abs, at)} size={36} /></g>)}
        <g transform="translate(960 880)"><rect x={-200} y={-90} width={400} height={180} rx={14} fill="#f1ede2" stroke={INK} strokeWidth={7} strokeDasharray="22 16" /><text y={32} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={84} fill="#8a8578">2026 ?</text></g></Desk>
    </Stage>
  );
};
const last = (c: Ctx) => {
  const m = ramp(c.abs, wf(521, "ninety") - 0.2), e = ramp(c.abs, wf(521, "empty") - 0.4, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<><Tag x={960} y={92} text="NINETY MILES OF WATER" o={m} size={46} /><Narrator c={c} mood="smug" /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f7b27a" /><circle cx={960} cy={560} r={170} fill="#fff1b8" /><Water y={600} c="#2a7f9a" l="#ffe0a8" /><path d="M -60 660 Q 240 610 440 730 Q 500 860 380 1200 H -60 Z" fill="#8fae6a" {...S} /><path d="M 1980 660 Q 1680 610 1480 730 Q 1420 860 1540 1200 H 1980 Z" fill="#6fa85a" {...S} />
      <g transform="translate(190 420)"><path d="M 0 0 V 290" {...S} strokeWidth={11} /><Cloth k="us" h={110} /></g><g transform="translate(1610 420)"><path d="M 0 0 V 290" {...S} strokeWidth={11} /><Cloth k="cu" h={110} /></g>
      <g opacity={e} transform={`translate(960 ${800 + osc(c.sec, 2, -10, 10)}) rotate(${osc(c.sec, 2.6, -3, 3)})`}><rect x={-190} y={-150} width={380} height={270} rx={14} fill="#fdf6e2" opacity={0.92} /><rect x={-190} y={-150} width={380} height={270} rx={14} fill="none" stroke={INK} strokeWidth={9} strokeDasharray="28 20" /></g>
    </Stage>
  );
};

export const p16: Shot[] = [
  { b: 488, kind: "draw", note: "Four folders land on the desk; host", draw: table4, sfx: [[0.05, "paper"], [0.25, "paper"], [0.45, "paper"], [0.6, "paper"]] },
  { b: 489, kind: "draw", note: "Archive wall: the Maine, her wreck in 1911; host", draw: f1898, sfx: [[0.04, "archive"], [0.35, "archive"]] },
  { b: 491, kind: "draw", note: "A B-26 with painted-on Cuban markings: A COVER STORY", draw: f1961, sfx: [[0.4, "card"], [0.85, "stamp"]] },
  { b: 493, kind: "draw", note: "Archive: the US Air Force's reconnaissance map of Cuba, 1962; host", draw: f1962, sfx: [[0.02, "archive"]] },
  { b: 495, kind: "draw", note: "The 2026 file: box three EMPTY; host", draw: f2026, sfx: [[0.05, "paper"], [0.8, "stamp"]] },
  { b: 497, kind: "draw", note: "A Washington official between two masks: not always lying, not always right", draw: lesson, sfx: [[0.35, "card"], [0.6, "card"], [0.85, "card"]] },
  { b: 499, kind: "draw", note: "The sure crowd of 1898, the doubters of 1962", draw: sure, sfx: [[0.4, "card"], [0.85, "card"]] },
  { b: 501, kind: "draw", note: "Archive: the Maine's mast at Arlington, 1915; host", draw: undone, sfx: [[0.02, "archive"]] },
  {
    b: 502, kind: "map", map: "carib", note: "Map: Cuba lies across the door between Florida and Yucatán", c0: [-82, 23.8], z0: 1.5, c1: [-82, 23.6], z1: 1.75,
    layers: [{ text: [-81.2, 26.9], label: "FLORIDA", size: 44, at: 0.05 }, { text: [-79.0, 21.4], label: "CUBA", size: 56, at: 0.05 }, { text: [-88, 25.3], label: "GULF OF MEXICO", size: 38, italic: true, t: wf(503, "map") - 0.2 }],
  },
  { b: 504, kind: "draw", note: "Archive: Kennedy's advisers, October 1962; host", draw: danger, sfx: [[0.02, "archive"]] },
  { b: 505, kind: "draw", note: "Archive wall: a Havana front page of 1960, Little Havana; host", draw: property, sfx: [[0.04, "archive"], [0.6, "archive"]] },
  { b: 506, kind: "draw", note: "Adams watches a giant apple marked CUBA swing", draw: habit, sfx: [[0.15, "card"]] },
  { b: 507, kind: "draw", note: "Cuba's president at the lectern, a rising staircase: hold on power", draw: threat, sfx: [[0.15, "card"], [0.65, "card"]] },
  { b: 509, kind: "draw", note: "The American flag over Havana's fort in 1899, two Cubans watch", draw: flag99, sfx: [[0.65, "card"]] },
  { b: 510, kind: "draw", note: "Washington looks south through field glasses, a Cuban looks north and sees a key", draw: looks, sfx: [[0.3, "card"], [0.8, "card"]] },
  { b: 512, kind: "draw", note: "The rent check hovers over the straits between them", draw: check, sfx: [[0.1, "paper"], [0.55, "card"], [0.85, "card"]] },
  { b: 515, kind: "close", note: "Host close-up: NOTHING HERE IS SETTLED", heading: "NOTHING HERE IS SETTLED", mood: "smug" },
  { b: 517, kind: "draw", note: "Three ways the box may be filled: an archive, a warehouse, a talk", draw: someday, sfx: [[0.1, "card"], [0.35, "card"], [0.6, "card"], [0.85, "card"]] },
  { b: 519, kind: "draw", note: "Three folders and a dashed fourth: which file will it look like?", draw: which, sfx: [[0.15, "card"], [0.5, "card"], [0.7, "card"], [0.85, "card"]] },
  { b: 521, kind: "draw", note: "Sunset over the straits: two shores, two flags, an empty box on the water; host", draw: last, sfx: [[0.1, "sea"], [0.25, "card"]] },
];
