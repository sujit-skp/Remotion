// Chapter 1 "Route 99" (0:00–1:06, b0–b17).
import type { Ctx, Shot } from "../../../kit/film";
import { CA, COL1791, DOM1871, NEW, NOW, PL, reg } from "../kit";
import { Big, Chip, Desk, Envelope, F, INK, Leaf, Mailbox, Narrator, P, Phone, Pics, Country, RouteSign, S, SecretFile, Stage, TITLE, Table, Tag, Town, Top, Words, Room, lerp, osc, popIn, ramp, wf } from "../draw";

const road = (c: Ctx) => {
  const k = popIn(c.abs, wf(0, "road") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 560]} over={<Tag x={960} y={92} text="CHOSEN BY THE US ARMY, 1935" o={ramp(c.abs, wf(0, "1935") - 0.3)} size={42} />}>
      <Country sec={c.sec} /><path d="M 880 640 L 1010 640 L 1560 1200 L 260 1200 Z" fill="#6a6f78" {...S} />{[0, 1, 2, 3, 4].map((i) => { const q = ((i + c.sec * 0.8) % 5) / 5, y = 650 + 480 * q * q; return <path key={i} d={`M 945 ${y} V ${y + 14 + 70 * q}`} stroke="#ffe28a" strokeWidth={5 + 12 * q} />; })}
      <F k="planner" x={420} y={1070} s={1.4} holdR="scroll" rightArm={osc(c.sec, 1.6, 78, 100)} mood="smug" />
      <g transform={`translate(1470 ${lerp(1500, 620, k)})`}><RouteSign x={0} y={0} s={1.7} post={320} /></g>
    </Stage>
  );
};
const file = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 560]} over={<Narrator c={c} mood="smug" scale={0.62} />}>
    <Top /><SecretFile x={560} y={lerp(1200, 150, ramp(c.sec, 0, 0.6))} s={1.12} rot={-3} title={["WAR PLAN", "RED"]} year="1930" k={ramp(c.abs, wf(2, "secret") - 0.1, 0.25)} />
  </Stage>
);
const three = (c: Ctx) => {
  const a = popIn(c.abs, wf(3, "soldiers") - 0.25), b = popIn(c.abs, wf(3, "cash") - 0.25), d = popIn(c.abs, wf(3, "post") - 0.25);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={340} y={92} text="WITH SOLDIERS" o={a} size={38} /><Tag x={960} y={92} text="WITH CASH" o={b} size={38} /><Tag x={1560} y={92} text="WITH A POST" o={d} size={38} /></>}>
      <Country t="autumn" sec={c.sec} trees={false} />
      {a <= 0 && <Big c={c} x={960} y={560} at={wf(3, "two") - 0.2} text="250 YEARS" sub="OF AMERICANS TRYING TO WIN CANADA" size={200} />}
      {a > 0 && <g transform={`translate(330 1060) scale(${a})`}><F k="usReg" x={0} y={0} s={1.5} walk={c.sec * 7} /></g>}
      {b > 0 && <g transform={`translate(960 1060) scale(${b})`}><F k="banks" x={0} y={0} s={1.5} holdR="sack" rightArm={osc(c.sec, 1.2, 40, 70)} /><g transform="translate(-250 0)" {...S}><path d="M -80 0 Q -106 -110 -34 -146 L 34 -146 Q 106 -110 80 0 Z" fill="#e2c07a" /><text y={-40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={74} fill={INK} stroke="none">$</text></g></g>}
      {d > 0 && <g transform={`translate(1560 640) scale(${d})`}><Phone x={0} y={60} s={1.12} rot={4}><g><circle cx={-96} cy={-220} r={30} fill="#26304a" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-124} y={-164 + i * 40} width={i === 4 ? 130 : 246} height={18} rx={9} fill="#8a96a8" />)}<g transform="translate(0 130)"><Leaf x={0} y={0} h={150} /></g></g></Phone></g>}
    </Stage>
  );
};
const queue = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1300, 640]} over={<Tag x={960} y={92} text="IT BEGINS WITH A LETTER" o={ramp(c.abs, wf(7, "letter") - 0.4)} size={46} />}>
    <Country sec={c.sec} /><Mailbox x={1600} y={1050} s={1.35} stuffed={c.abs > wf(7, "letter")} open={ramp(c.abs, wf(7, "begins"), 0.8)} />
    {(["delegate", "hull", "banks", "trump"] as const).map((k, i) => <F key={k} k={k} x={230 + i * 320} y={1060 + (i % 2) * 18} s={1.32} holdR="papers" rightArm={osc(c.sec, 1.3, 60, i === 3 ? 100 : 80, i)} walk={c.sec < 1.2 ? c.sec * 7 + i : undefined} mood={i === 1 ? "worried" : "smug"} />)}
  </Stage>
);
const dear = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[1000, 540]} over={<Words c={c} x={720} y={120} w={1130} size={62} color="#26508f" lines={["DEAR CANADIANS,", "WE ARE YOUR FRIENDS.", "YOU ARE NOT REALLY FREE.", "JOIN US, AND YOU WILL BE."]} at={[wf(8, "Dear"), wf(8, "we"), wf(9, "you"), wf(10, "join")]} who="nearly every letter in this film, shortened" />}>
    <Desk><Envelope x={360} y={690} s={0.86} rot={-6} year="?" /></Desk><F k="macYoung" x={1290} y={1085} s={1.18} holdR="none" mood="surprised" rightArm={osc(c.sec, 1.8, 30, 60)} leftArm={osc(c.sec, 2, 20, 50)} />
  </Stage>
);
const first = (c: Ctx) => (
  <Pics c={c} title="THE FIRST AND THE NEWEST" host="smug" items={[
    { n: "letters.jpg", x: 470, y: 590, w: 620, h: 840, rot: -2, cap: "PRINTED IN 1774", at: wf(12, "printed") - 0.7, focus: "50% 0%" },
    { x: 1170, y: 590, w: 620, h: 840, rot: 2, cap: "TYPED ON A PHONE", at: wf(13, "newest") - 0.2, el: <g><rect width={1920} height={1080} fill="#4f9ac8" /><Phone x={960} y={540} s={1.5}><g><circle cx={-96} cy={-220} r={30} fill="#26304a" /><text x={-50} y={-210} fontFamily="Arial" fontWeight={700} fontSize={24} fill={INK}>2025</text>{[0, 1, 2, 3].map((i) => <rect key={i} x={-124} y={-164 + i * 40} width={246 * Math.min(1, ramp(c.abs, wf(13, "typed") + i * 0.25, 0.4))} height={18} rx={9} fill="#8a96a8" />)}<Leaf x={0} y={110} h={170} /></g></Phone></g> },
  ]} />
);
const YEARS: [string, string][] = [["1774", "CONGRESS"], ["1812", "GENERAL HULL"], ["1866", "THE FENIANS"], ["1866", "MR. BANKS"], ["2025", "MR. TRUMP"]];
const stack = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]}>
    <Top c="#5a7a5a" />{YEARS.map(([y, f], i) => { const k = ramp(c.abs, c.from + 0.15 + i * 0.42, 0.4); return k > 0 ? <g key={i} opacity={k} transform={`translate(0 ${-260 * (1 - k)})`}><Envelope x={(i < 3 ? 360 : 660) + (i % 3) * 600} y={310 + Math.floor(i / 3) * 470} s={0.84} rot={[-4, 3, -2, 4, -3, 2][i]} year={y} from={f} /></g> : null; })}
  </Stage>
);
const kingston = (c: Ctx) => (
  <Stage c={c} z0={1.0} z1={1.12} focus={[960, 760]} over={<><Chip text="KINGSTON, UPPER CANADA" o={ramp(c.abs, wf(16, "Kingston") - 0.4)} /><Tag x={1500} y={82} text="ABOUT TO LOSE A CASE" o={ramp(c.abs, wf(17, "lose") - 0.2)} size={34} /></>}>
    <Town sec={c.sec} /><F k="macYoung" x={960} y={1070} s={1.46} rightArm={osc(c.sec, 1.4, 50, 74)} walk={c.sec < 2.4 ? c.sec * 7 : undefined} nod={osc(c.sec, 1.8, -2, 6)} />
    <F k="militiaCA" x={330} y={1040} s={1.15} rightArm={18} nod={osc(c.sec, 2, -4, 4)} /><F k="loyalistW" x={1600} y={1040} s={1.15} facing={-1} walk={c.sec * 5} />
  </Stage>
);
void P; void Room; void Table;

export const c1: Shot[] = [
  { b: 0, kind: "draw", note: "A road runs north; an army planner points; the ROUTE 99 sign rises on “road”", draw: road, sfx: [[0.55, "card"]] },
  {
    b: 1, kind: "map", map: "juan", note: "Map: Route 99 drawn north from the Seattle side to Vancouver, over the border", c0: [-122.95, 48.55], z0: 1.15, c1: [-122.9, 48.85], z1: 1.4,
    layers: [{ line: [[-124.4, 48.28], [-123.55, 48.28], [-123.15, 48.4], [-123.25, 48.68], [-123.0, 48.82], [-123.32, 49.0], [-122.75, 49.0], [-121.8, 49.0]], color: "#fff6e0", w: 5, at: 0, dur: 0.3 }, { line: [[-122.2, 48.0], [-122.34, 48.42], [-122.48, 48.75], [-122.75, 49.0], [-122.9, 49.12], [-123.12, 49.28]], color: P.gold, w: 13, t: wf(1, "Route") - 0.2, dur: 1.8 }, { text: [-122.62, 48.6], label: "ROUTE 99", size: 60, color: P.goldLight, t: wf(1, "99") }, { city: PL.vancouver, label: "Vancouver", dx: -190, dy: -10, t: wf(1, "so") }, { text: [-122.45, 49.12], label: "CANADA", size: 46, at: 0.1 }, { text: [-122.3, 48.9], label: "UNITED STATES", size: 40, at: 0.1 }],
  },
  { b: 2, kind: "draw", note: "The WAR PLAN RED file slides in and is stamped SECRET; host", draw: file, sfx: [[0.3, "stamp"]] },
  { b: 3, kind: "draw", note: "A soldier, a congressman with a money sack, a phone pop in on their words", draw: three, sfx: [[0.55, "card"], [0.68, "card"], [0.8, "card"]] },
  { b: 4, kind: "map", map: "all", note: "Map: Canada glows red, whole; host", c0: [-96, 57], z0: 1.0, c1: [-96, 57], z1: 1.07, host: "r", mood: "smug", layers: [...NOW(CA), { text: [-104, 60], label: "STILL THERE", size: 90, color: "#fff", t: wf(4, "still") }] },
  { b: 6, kind: "draw", note: "A congressman of 1774, General Hull, Mr. Banks and Donald Trump queue at a red mailbox with letters", draw: queue, sfx: [[0.75, "paper"]] },
  { b: 8, kind: "draw", note: "The standard letter writes itself line by line; the young lawyer reads it", draw: dear, sfx: [[0.05, "paper"], [0.4, "pin"], [0.65, "pin"]] },
  { b: 11, kind: "close", note: "Host close-up: THAT WOULD BE A PITY", heading: "OR ELSE… A PITY", mood: "grumpy" },
  { b: 12, kind: "draw", note: "Archive: the printed 1774 letter beside a drawn phone; host", draw: first, sfx: [[0.1, "archive"], [0.6, "card"]] },
  { b: 14, kind: "draw", note: "Five envelopes land on a table in order: 1774 to 2025", draw: stack, sfx: [[0.1, "paper"], [0.3, "paper"], [0.5, "paper"]] },
  {
    b: 15, kind: "map", map: "all", note: "Map: Canada grows in four jumps", c0: [-96, 57], z0: 1.0, z1: 1.05, c1: [-96, 57],
    layers: [...COL1791(CA), ...DOM1871(CA).slice(4).map((l) => ({ ...l, t: wf(15, "reaches") })), reg("nl", NEW, { t: wf(15, "more") - 0.2 }), { text: [-104, 60], label: "A LITTLE MORE CANADA", size: 74, color: "#fff", t: wf(15, "little") - 0.1 }],
  },
  { b: 16, kind: "draw", note: "Kingston: the young lawyer walks up the street with his papers", draw: kingston, sfx: [[0.75, "card"]] },
];
