// Part 15 (35:00–37:30) = chapter 14 "The Fourth File": box one, box two, the world, and an empty box three (b454–b487).
import type { Ctx, Shot } from "../../../kit/film";
import { Blackout, Chip, Cloth, Cloud, Desk, Drone, Embassy, F, F35, Glow, Lectern, LittleHavana, Malecon, NUM, Narrator, P, Port, ReasonFile, S, Stage, Tag, lerp, osc, ramp, wf } from "../draw";
import { Room } from "./p2";
import { Paper } from "./p14";

const open4 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[760, 560]} over={<><Tag x={820} y={1015} text="THIS TIME, EVERY LINE HAS A NAME ON IT" o={ramp(c.abs, wf(455, "every") - 0.2)} size={38} /><Narrator c={c} scale={0.62} mood="surprised" /></>}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="2026" place="PORT OF HAVANA" lines={[null, null, null]} /></Desk>
  </Stage>
);
const boxOne = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Chip text="BOX ONE · PRESIDENT TRUMP SAID" o={ramp(c.abs, wf(456, "Box") - 0.05)} />
    {([["OFFENSIVE DRONES AND MISSILES", "offensive", 290], ["A DIRECT THREAT TO THE US HOMELAND", "direct", 410], ["NOW DESTROYED", "destroyed", 530]] as [string, string, number][]).map(([t, w, y]) => <Tag key={t} x={1310} y={y} text={t} o={ramp(c.abs, wf(457, w) - 0.2)} size={t.length > 30 ? 36 : 42} />)}</>}>
    <Room c="#2b5aa0" c2="#2f62ac" /><g transform="translate(110 220)"><Cloth k="us" h={150} /></g><F k="trump" x={520} y={1050} s={1.5} rightArm={osc(c.sec, 0.9, 90, 135)} leftArm={osc(c.sec, 1.3, 40, 64)} /><Lectern x={520} y={1210} c="#26304a" label="USA" />
    <Drone x={1130} y={750} s={1.2} rot={-14} /><g transform="translate(1500 760) rotate(-24)" {...S}><path d="M -120 -24 L 90 -24 Q 140 -20 156 0 Q 140 20 90 24 L -120 24 Z" fill="#c9ccc4" /><path d="M -120 -24 L -156 -54 L -100 -24 M -120 24 L -156 54 L -100 24" fill="#b8433a" /></g>
  </Stage>
);
const jets = (c: Ctx) => {
  const n = ramp(c.abs, wf(459, "thirty") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 520]} over={<><Tag x={520} y={92} text="GENERAL CAINE: FOUR F-35s" o={ramp(c.abs, wf(458, "four") - 0.2)} size={40} /><Tag x={1410} y={92} text="TRUMP: THIRTY-TWO BOMBS" o={n} size={40} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1a2650" />{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 389) % 1920} cy={(i * 173) % 900} r={2 + (i % 3)} fill="#fff" />)}<Cloud x={360} y={900} s={1.6} o={0.35} /><Cloud x={1500} y={960} s={1.8} o={0.35} />
      {[[520, 330], [1080, 260], [700, 560], [1290, 500]].map(([x, y], i) => <F35 key={i} x={x + 150 * c.t + osc(c.sec, 1.6, -8, 8, i)} y={y} s={1.05} rot={-4} />)}
      <g opacity={n}>{Array.from({ length: 32 }, (_, i) => <g key={i} transform={`translate(${410 + (i % 16) * 73} ${800 + Math.floor(i / 16) * 110})`} {...S}><path d="M -13 -34 Q 0 -54 13 -34 V 22 H -13 Z" fill="#c9ccc4" strokeWidth={4} /><path d="M -13 10 L -24 34 H 24 L 13 10 Z" fill={P.crimson} strokeWidth={4} /></g>)}</g>
    </Stage>
  );
};
const units = (c: Ctx) => {
  const d = ramp(c.abs, wf(460, "drones") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={960} y={92} text="OFFICIALS TO CBS NEWS: FOUR WAREHOUSE UNITS" o={ramp(c.abs, wf(460, "four") - 0.3)} size={38} /><Tag x={960} y={1010} text="DRONES FOR THE AIR AND FOR THE SEA" o={d} size={38} /></>}>
      <Port /><g opacity={d}><Drone x={690} y={350} s={0.95} rot={-10} /><g transform={`translate(1300 ${940 + osc(c.sec, 1.4, -6, 6)})`} {...S}><path d="M -150 -20 H 110 L 160 -40 L 120 34 H -120 Z" fill="#5a6470" /><rect x={-60} y={-54} width={90} height={34} fill="#7a8494" /><path d="M -20 -54 V -96" strokeWidth={8} /></g></g>
    </Stage>
  );
};
const asked = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={500} y={92} text="HAD CUBA PLANNED TO ATTACK?" o={ramp(c.abs, wf(461, "planned") - 0.4)} size={38} /><Tag x={1420} y={92} text="TRUMP: NO SUCH STATEMENT FOUND" o={ramp(c.abs, wf(462, "found") - 0.8)} size={34} /></>}>
    <Room c="#3a5a7a" c2="#446686" /><g transform="translate(1610 210)"><Cloth k="us" h={130} /></g><F k="reporter" x={420} y={1080} s={1.46} hat="none" hair="parted" hairColor="#4a3524" coat="#6a4a7a" rightArm={osc(c.sec, 1, 84, 110)} /><F k="trump" x={1380} y={1050} s={1.48} facing={-1} rightArm={osc(c.sec, 1.1, 50, 90)} leftArm={osc(c.sec, 1.3, 50, 90)} /><Lectern x={1380} y={1210} c="#26304a" label="USA" />
  </Stage>
);
const boxTwo = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Chip text="BOX TWO · PRESIDENT DÍAZ-CANEL SAID" o={ramp(c.abs, wf(463, "Box") - 0.05)} />
    {([["NEITHER BOUGHT NOR BUILT", 463, "bought", 290], ["… AND NEVER WOULD", 463, "never", 410], ["ONE PERSON INJURED", 464, "one", 530]] as [string, number, string, number][]).map(([t, b, w, y]) => <Tag key={t} x={600} y={y} text={t} o={ramp(c.abs, wf(b, w) - 0.2)} size={42} />)}</>}>
    <Malecon /><rect x={-60} y={940} width={2040} height={260} fill="#d9c49a" {...S} /><F k="canel" x={1400} y={1060} s={1.5} facing={-1} rightArm={osc(c.sec, 1.2, 80, 130)} leftArm={osc(c.sec, 1.4, 35, 55)} /><Lectern x={1400} y={1215} c="#8a5a34" label="CUBA" />
  </Stage>
);
const broken = (c: Ctx) => {
  const d = ramp(c.abs, wf(466, "coming") - 0.5, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={560} y={92} text="FOREIGN MINISTER: RELATIONS BROKEN OFF" o={ramp(c.abs, wf(465, "breaking") - 0.3)} size={34} /><Tag x={1480} y={92} text="US DIPLOMATS: LEAVE" o={ramp(c.abs, wf(465, "diplomats") - 0.3)} size={38} /></>}>
      <Embassy street flag={false} /><g transform={`translate(424 ${lerp(232, 560, d)})`}><Cloth k="us" h={150} /></g>
      <F k="delegate" x={880} y={1085} s={1.42} coat="#3a4a6a" hair="western" hairColor="#b9b4aa" holdR="papers" mood="angry" rightArm={osc(c.sec, 1, 70, 100)} />{[1300, 1560].map((x, i) => <F key={x} k="congressman" x={x + 120 * c.t} y={1085} s={1.34} beard="none" hair={i ? "bob" : "parted"} hairColor={i ? "#8a5a32" : "#4a3524"} coat={i ? "#a8436a" : "#4a5a6a"} holdR="suitcase" mood="worried" walk={c.sec * 4 + i} rightArm={18} />)}
    </Stage>
  );
};
const world = (c: Ctx) => {
  const W: [string, string, number, string, number, string, string][] = [["RUSSIA", "AGGRESSION", 468, "Russia", 380, "#7a7a80", "western"], ["CHINA", "FORCE AGAINST A STATE", 468, "China", 960, "#3a4a5a", "parted"], ["FRANCE", "AGAINST INTERNATIONAL LAW", 469, "France", 1540, "#26304a", "parted"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]}>
      <Room c="#2f5f8a" c2="#37699a" />
      {W.map(([n, t, b, w, x, col, h], i) => { const o = ramp(c.abs, wf(b, w) - 0.2); return <g key={n} opacity={0.3 + 0.7 * o}><F k="delegate" x={x} y={1050} s={1.38} coat={col} beard="none" hair={h as "western"} hairColor={["#b9a48a", "#1f1a17", "#5a4632"][i]} holdR="none" mood="stern" rightArm={osc(c.sec, 1, 60, 110, i)} /><Lectern x={x} y={1205} c="#26304a" label={n} /><g opacity={o}><Tag x={x} y={300} text={t} size={t.length > 22 ? 26 : t.length > 12 ? 29 : 42} /></g></g>; })}
    </Stage>
  );
};
const congress = (c: Ctx) => {
  const a = ramp(c.abs, wf(470, "stood") - 0.3), b = ramp(c.abs, wf(471, "voted") - 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={480} y={92} text="SOME: WITH THE PRESIDENT" o={a} size={38} /><Tag x={1440} y={92} text="OTHERS: WHY WAS THERE NO VOTE?" o={b} size={34} /></>}>
      <Room c="#6a5a4a" c2="#766656" /><g transform="translate(830 170)"><Cloth k="us" h={140} /></g>
      {[230, 500, 770].map((x, i) => <F key={x} k="congressman" x={x} y={1085} s={1.32} beard="none" holdR="none" coat={["#26304a", "#4a3a5a", "#3a4a4a"][i]} hairColor={["#e9e4da", "#4a3524", "#8a5a32"][i]} mood="happy" rightArm={osc(c.sec, 0.9, 100, 140, i)} />)}
      {[1180, 1440, 1700].map((x, i) => <F key={x} k="congressman" x={x} y={1085} s={1.32} facing={-1} beard="none" holdR={i === 1 ? "papers" : "none"} coat={["#5a3a3a", "#26304a", "#5a6a7a"][i]} hair={i === 1 ? "bob" : "parted"} hairColor={["#5a4632", "#6a3a22", "#d9d4ca"][i]} mood="angry" rightArm={i === 1 ? osc(c.sec, 0.8, 26, 44) : osc(c.sec, 0.8, 80, 130, i)} />)}
    </Stage>
  );
};
const told = (c: Ctx) => {
  const a = ramp(c.abs, wf(473, "Speaker") - 0.2), b = ramp(c.abs, wf(474, "leader") - 0.2), d = ramp(c.abs, wf(475, "drones") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={480} y={92} text="SPEAKER: TOLD BEFORE IT BEGAN" o={a} size={36} /><Tag x={1420} y={92} text="SENATE DEMOCRATS’ LEADER: NOT CONSULTED" o={b} size={28} /><Tag x={960} y={490} text="ONE SENATOR: “FAIRLY CRUDE”" o={d} size={30} dark={false} /></>}>
      <Room c="#3a4a6a" c2="#445676" /><g opacity={d}><Drone x={960} y={360} s={1.1} rot={-8} /></g>
      <F k="congressman" x={420} y={1040} s={1.46} beard="none" glasses hair="parted" hairColor="#5a4632" coat="#26304a" holdR="none" mood="calm" rightArm={osc(c.sec, 1.1, 60, 100)} /><Lectern x={420} y={1205} label="HOUSE" /><F k="congressman" x={1500} y={1040} s={1.46} facing={-1} beard="none" glasses hair="western" hairColor="#c9c4ba" coat="#3a4a5a" holdR="none" mood="angry" rightArm={osc(c.sec, 0.9, 80, 130)} /><Lectern x={1500} y={1205} label="SENATE" />
    </Stage>
  );
};
const over = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[800, 560]} over={<><Tag x={820} y={80} text="IS IT OVER? NOBODY COULD SAY" o={ramp(c.abs, wf(476, "over") - 0.6)} size={40} /><Narrator c={c} mood="surprised" /></>}>
    <Desk><Paper x={440} y={560} w={640} h={600} rot={-2} head="PRESIDENT TRUMP" lines={["PHASE ONE", "IS NOT", "THE END"]} o={ramp(c.abs, wf(477, "Trump") - 0.2)} size={74} /><Paper x={1180} y={560} w={680} h={600} rot={2} head="TWO OFFICIALS, TO CBS NEWS" lines={["NO MORE", "STRIKES", "PLANNED"]} o={ramp(c.abs, wf(478, "Two") - 0.2)} size={74} color="#26508f" /></Desk>
  </Stage>
);
const party = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Chip text="LITTLE HAVANA, MIAMI" o={ramp(c.abs, c.from + 0.1)} />}>
    <LittleHavana />{([["miami", 300], ["campesina", 640], ["rafter", 980], ["mother", 1320], ["miami", 1660]] as [string, number][]).map(([k, x], i) => <F key={i} k={k} x={x} y={1085 - Math.abs(Math.sin(c.sec * 4 + i)) * 22} s={1.34} holdR="none" mood="happy" rightArm={osc(c.sec, 0.6, 120, 164, i)} leftArm={osc(c.sec, 0.6, 110, 160, i + 1)} />)}
  </Stage>
);
const woke = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Chip text="HAVANA" o={ramp(c.abs, c.from + 0.1)} />}>
    <Blackout lamp={130} /><g opacity={0.35 + 0.3 * Math.max(0, Math.sin(c.sec * 3.2)) * (1 - c.t)}><ellipse cx={1130} cy={560} rx={420} ry={150} fill="#ff9a5a" opacity={0.6} /></g><Glow x={620} y={900} r={320} />
    <F k="mother" x={520} y={1085} s={1.44} mood="surprised" rightArm={osc(c.sec, 1.4, 56, 70)} /><F k="boyFidel" x={850} y={1090} s={1.08} coat="#4fa3b8" mood="worried" rightArm={osc(c.sec, 0.5, 90, 100)} /><F k="supporter" x={1250} y={1085} s={1.38} hat="none" hair="curly" hairColor="#2a211b" mood="surprised" facing={-1} rightArm={osc(c.sec, 1, 120, 140)} />
  </Stage>
);
const boxThree = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.1} focus={[1240, 600]} over={<Narrator c={c} scale={0.62} mood="surprised" />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="2026" place="PORT OF HAVANA" lines={[["Offensive", "drones and", "missiles"], ["Neither bought", "nor built"], null]} stamp={c.abs > wf(483, "nothing") - 0.2 ? "EMPTY" : undefined} stampColor="#8a8578" /></Desk>
  </Stage>
);
const nobody = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1100, 640]} over={<Tag x={960} y={92} text="NO INDEPENDENT PROOF SHOWN SO FAR" o={ramp(c.abs, wf(484, "independent") - 0.3)} size={42} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#26365c" /><rect x={-60} y={900} width={2040} height={300} fill="#8a8f9c" {...S} />
    <g transform="translate(1240 900)" {...S}><path d="M -460 0 V -500 L 0 -700 L 460 -500 V 0 Z" fill="#6f8fae" strokeWidth={8} /><path d="M -490 -486 L 0 -710 L 490 -486" fill="none" strokeWidth={22} stroke="#3a4a63" /><rect x={-230} y={-400} width={460} height={400} fill="#1a2238" /><text y={-130} textAnchor="middle" fontFamily={NUM} fontSize={260} fill="#fdf6e2" opacity={0.85} stroke="none">?</text></g>
    <Glow x={640} y={820} r={280} /><F k="archivist" x={480} y={1085} s={1.46} holdR="lantern" rightArm={osc(c.sec, 1.4, 66, 84)} />
  </Stage>
);
const either = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[800, 560]} over={<Narrator c={c} mood="smug" />}>
    <Desk><Paper x={440} y={500} w={640} h={640} rot={-2} head="MAYBE" lines={["A REAL", "DANGER,", "AS IN 1962"]} o={ramp(c.abs, wf(485, "real") - 0.4)} size={76} /><Paper x={1180} y={500} w={640} h={640} rot={2} head="OR MAYBE" lines={["MUCH LESS", "THAN WE", "WERE TOLD"]} o={ramp(c.abs, wf(486, "much") - 0.3)} size={76} color="#26508f" /></Desk>
  </Stage>
);

export const p15: Shot[] = [
  { b: 454, kind: "draw", note: "The 2026 file with three empty boxes; host", draw: open4, sfx: [[0.05, "paper"], [0.55, "card"]] },
  { b: 456, kind: "draw", note: "Trump at the lectern: his three claims, a drone and a missile", draw: boxOne, sfx: [[0.3, "card"], [0.55, "card"], [0.85, "stamp"]] },
  { b: 458, kind: "draw", note: "Four F-35s at night; the two numbers and who gave them", draw: jets, sfx: [[0.05, "jet"], [0.3, "card"], [0.8, "card"]] },
  { b: 460, kind: "draw", note: "The four warehouse units, an air drone and a sea drone", draw: units, sfx: [[0.4, "card"], [0.7, "card"]] },
  { b: 461, kind: "draw", note: "A reporter asks, Trump answers", draw: asked, sfx: [[0.3, "card"], [0.85, "card"]] },
  { b: 463, kind: "draw", note: "Díaz-Canel at the lectern on the Malecón: his answer", draw: boxTwo, sfx: [[0.3, "card"], [0.6, "card"], [0.85, "card"]] },
  { b: 465, kind: "draw", note: "The foreign minister in front of the embassy, diplomats leave with suitcases, the flag comes down", draw: broken, sfx: [[0.3, "stamp"], [0.5, "card"]] },
  { b: 467, kind: "draw", note: "Three lecterns: Russia, China, France, each with its own words in short", draw: world, sfx: [[0.25, "card"], [0.45, "card"], [0.75, "card"]] },
  { b: 470, kind: "draw", note: "Congress split into two groups", draw: congress, sfx: [[0.2, "card"], [0.7, "card"]] },
  { b: 472, kind: "draw", note: "The Speaker and the Senate Democrats' leader contradict each other; a drone called crude", draw: told, sfx: [[0.3, "card"], [0.55, "card"], [0.85, "card"]] },
  { b: 476, kind: "draw", note: "Two papers: phase one is not the end / no more strikes planned; host", draw: over, sfx: [[0.35, "paper"], [0.65, "paper"]] },
  { b: 479, kind: "draw", note: "Little Havana celebrates", draw: party },
  { b: 481, kind: "draw", note: "Havana wakes in the dark, a glow over the port", draw: woke, sfx: [[0.1, "boom"]] },
  { b: 482, kind: "draw", note: "The 2026 file: box three stamped EMPTY; host", draw: boxThree, sfx: [[0.05, "paper"], [0.75, "stamp"]] },
  { b: 484, kind: "draw", note: "An archivist with a lantern in front of a dark warehouse with a question mark", draw: nobody, sfx: [[0.4, "card"]] },
  { b: 485, kind: "draw", note: "Two papers: a real danger, or much less; host", draw: either, sfx: [[0.2, "paper"], [0.7, "paper"]] },
  { b: 487, kind: "close", note: "Host close-up: WE DO NOT KNOW", heading: "WE DO NOT KNOW", mood: "surprised" },
];
