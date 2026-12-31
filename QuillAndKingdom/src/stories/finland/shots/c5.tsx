// Chapter 5 "A Government in a Suitcase" (8:23–10:34, b103–b128).
import type { Ctx, Shot } from "../../../kit/film";
import { PL, name, sreg } from "../kit";
import { Cabinet, Chip, Country, Crack, Door, DoorHall, F, Fence, INK, Letter, March, Narrator, P, Panel, Photo, Pics, S, Snow, Stage, Stamp, TITLE, Tag, Talk, Villa, lerp, osc, popIn, ramp, wf } from "../draw";

const leader = (c: Ctx) => {
  const w = Math.min(1, c.sec / 2.4);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 620]} over={<><Chip text="DECEMBER 1, 1939" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1180} y={82} text="FINLAND’S NEW LEADER" o={ramp(c.abs, wf(103, "leader") - 0.3)} size={42} /></>}>
      <Villa sec={c.sec} /><F k="red39" x={330} y={1040} s={1.2} rightArm={18} nod={osc(c.sec, 2, -2, 4)} /><F k="red39" x={1590} y={1040} s={1.2} facing={-1} nod={osc(c.sec, 2, 4, -2)} /><F k="kuusinen" x={lerp(620, 960, w)} y={1062} s={1.5} walk={w < 1 ? c.sec * 8 : undefined} rightArm={osc(c.sec, 1.5, 16, 26)} mood="smug" />
    </Stage>
  );
};
const signing = (c: Ctx) => <Photo c={c} n="kuusinen_treaty.jpg" cap="MOLOTOV SIGNS A TREATY WITH KUUSINEN (FAR RIGHT)" sub="Moscow, December 1939 · Zhdanov, Voroshilov and Stalin stand behind him" w={1100} h={850} x={740} focus={[0.62, 0.35]} zoom={1.16} mood="surprised" />;
const drafted = (c: Ctx) => {
  const s = ramp(c.abs, wf(107, "drafted") - 0.15, 0.25), z = ramp(c.abs, wf(108, "signed") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={82} text={z > 0.3 ? "SIGNED FOR MOSCOW: ZHDANOV" : "MINISTERS: FINNISH EXILES"} o={ramp(c.abs, wf(107, "ministers") + 0.2)} size={40} />}>
      <Cabinet c="#8a6a3a" c2="#987848" dado="#5a3a28"><F k="communist" x={300} y={1018} s={1.3} hatStar="none" rightArm={osc(c.sec, 1.6, 50, 70)} mood="stern" /><F k="kuusinen" x={600} y={1018} s={1.38} holdR="none" rightArm={osc(c.sec, 1.3, 50, 84)} />{z > 0 ? <g opacity={z}><F k="zhdanov" x={1500} y={1018} s={1.42} facing={-1} holdR="pen" rightArm={osc(c.sec, 0.5, 66, 78)} mood="smug" /></g> : <g opacity={1 - z}><F k="editor" x={1500} y={1018} s={1.3} facing={-1} coat="#5a4a6a" glasses={false} hair="western" hairColor="#3a2a1c" holdR="papers" rightArm={osc(c.sec, 1.4, 54, 76)} mood="calm" /></g>}</Cabinet>
      <g transform="translate(1060 420) scale(1.24)"><Letter x={0} y={0} from="TREATY WITH THE NEW FINLAND" lines={["Drafted in", "November 1939"]} sign={z > 0.5 ? "A. Zhdanov" : undefined} rot={-2} /></g><Stamp x={1060} y={492} t="BEFORE THE WAR" k={s} size={38} rot={-6} />
    </Stage>
  );
};
const easy = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={82} text="VERY EASY TO DEAL WITH" o={ramp(c.abs, wf(109, "easy") - 0.2)} size={44} />}>
    <Talk front={<g><g {...S}><rect x={780} y={470} width={360} height={390} rx={6} fill={P.cream} /></g>{["BORDER", "FORTS", "ISLANDS", "HANKO"].map((t, i) => { const k = popIn(c.abs, wf(110, "gave") - 0.3 + i * 0.45); return <g key={t}><text x={880} y={552 + i * 84} fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK}>{t}</text>{k > 0 && <path transform={`translate(832 ${538 + i * 84}) scale(${k})`} d="M -22 0 L -6 18 L 24 -22" fill="none" stroke="#2f8a4a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}</g>; })}</g>}>
      <F k="kuusinen" x={480} y={1010} s={1.4} holdR="pen" rightArm={osc(c.sec, 0.45, 60, 78)} mood="happy" /><F k="stalin" x={1440} y={1010} s={1.46} facing={-1} rightArm={osc(c.sec, 1.5, 40, 74)} mood="happy" />
    </Talk>
  </Stage>
);
const losers = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="FINLAND · 1918" o={ramp(c.abs, wf(112, "1918") - 0.3)} /><Tag x={1200} y={82} text="THE LOSERS WERE TREATED TERRIBLY" o={ramp(c.abs, wf(113, "terribly") - 0.4)} size={38} /></>}>
    <Country t="summer" sec={c.sec} id="f5c" /><Fence y={900} /><F k="worker" x={560} y={1050} s={1.36} holdR="none" mood="worried" rightArm={12} walk={c.sec * 2.4} nod={8} /><F k="worker" x={900} y={1056} s={1.36} holdR="sack" mood="worried" coat="#7a5a4a" rightArm={20} walk={c.sec * 2.4 + 2} nod={10} /><F k="farmer" x={1560} y={1050} s={1.36} facing={-1} holdR="rifle" rightArm={18} mood="stern" nod={osc(c.sec, 2, -3, 4)} />
  </Stage>
);
const wave = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="THE PLAN: SHOW THEM A RED FLAG" o={ramp(c.abs, wf(114, "Show") - 0.1)} size={42} />}>
    <Country t="snow" sec={c.sec} id="f5w" /><F k="kuusinen" x={480} y={1056} s={1.5} flag="red" holdR="none" rightArm={osc(c.sec, 0.9, 56, 78)} lean={osc(c.sec, 0.9, -3, 5)} mood="happy" />
    <F k="worker" x={1290} y={1056} s={1.4} facing={-1} rightArm={osc(c.sec, 1.6, 30, 44)} mood="stern" /><F k="mother" x={1610} y={1050} s={1.34} facing={-1} mood="stern" nod={osc(c.sec, 1.2, -5, 5)} /><Snow sec={c.sec} n={50} wind={90} />
  </Stage>
);
const kallio = (c: Ctx) => (
  <Pics c={c} title="LAND FOR POOR FAMILIES" host="happy" items={[
    { n: "kallio_portrait.jpg", x: 430, y: 600, w: 640, h: 830, rot: -2, cap: "KYÖSTI KALLIO, FARMER", at: wf(116, "farmer") - 0.3, focus: "50% 30%" },
    { x: 1190, y: 600, w: 760, h: 640, rot: 2, cap: "A FARM OF THEIR OWN", at: wf(116, "law") - 0.3, el: <g transform="translate(-60 -20) scale(1.06)"><Country t="summer" sec={c.sec} id="f5k" /><g transform="translate(1330 880)" {...S}><rect x={-150} y={-170} width={300} height={170} fill="#c8322c" /><path d="M -186 -164 L 0 -290 L 186 -164 Z" fill="#fff" /><rect x={-30} y={-104} width={60} height={104} fill="#fff" /></g><F k="farmer" x={760} y={1040} s={1.5} rightArm={osc(c.sec, 1.1, 20, 80)} lean={osc(c.sec, 1.1, 2, 14)} mood="happy" /></g> },
  ]} />
);
const seated = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="HELSINKI · 1930s" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1230} y={82} text="THE LOSERS, NOW IN GOVERNMENT" o={ramp(c.abs, wf(117, "government") - 0.8)} size={38} /></>}>
    <Cabinet><F k="kallio" x={400} y={1015} s={1.34} rightArm={osc(c.sec, 0.7, 50, 64)} mood="calm" /><F k="tanner" x={960} y={1015} s={1.42} rightArm={osc(c.sec, 1.3, 60, 98)} mood="happy" /><F k="erkko" x={1510} y={1015} s={1.34} facing={-1} holdR="papers" rightArm={osc(c.sec, 1.6, 50, 70)} mood="calm" /></Cabinet>
  </Stage>
);
const wipe = (c: Ctx) => {
  const k = ramp(c.abs, wf(118, "nobody") - 0.2, 3.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1000, 560]} over={<Tag x={960} y={76} text="NOBODY NEEDS TO ASK ANY MORE" o={ramp(c.abs, wf(118, "nobody") - 0.1)} size={42} />}>
      <Panel c="#8a6a3a" c2="#987848" dado="#5a3a28" floor="#7a5a44" /><rect x={760} y={150} width={940} height={520} rx={5} fill="#24513f" stroke="#8a5a34" strokeWidth={26} /><rect x={747} y={137} width={966} height={546} rx={5} fill="none" {...S} />
      <g opacity={1 - 0.94 * k} fontFamily={TITLE} fontWeight={900} fill="#f4f1e4" textAnchor="middle"><text x={1230} y={330} fontSize={120}>1918</text><text x={990} y={500} fontSize={64}>RED</text><text x={1460} y={500} fontSize={64}>WHITE</text><path d="M 1230 400 V 610" stroke="#f4f1e4" strokeWidth={9} strokeDasharray="22 16" /><text x={1230} y={600} fontSize={64} stroke="#24513f" strokeWidth={24} paintOrder="stroke">?</text></g>
      <F k="mannerheim" x={620} y={1050} s={1.46} rightArm={lerp(70, 118, k) + 12 * Math.sin(c.sec * 7)} holdNode={(x, y) => <g><rect x={x - 6} y={y - 40} width={88} height={48} rx={8} fill="#c98f52" stroke={INK} strokeWidth={5} /><rect x={x - 6} y={y - 4} width={88} height={16} fill="#fff" stroke={INK} strokeWidth={4} /></g>} mood="calm" />
    </Stage>
  );
};
const shelter = (c: Ctx) => <Photo c={c} n="helsinki_shelter.jpg" cap="HELSINKI, 30 NOVEMBER 1939" sub="people go down into an air-raid shelter · colorized" w={1000} h={860} x={960} focus={[0.5, 0.62]} zoom={1.12} host={false} />;
const front = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<Tag x={960} y={86} text="THE SPIRIT OF THE WINTER WAR" o={ramp(c.abs, wf(121, "spirit") - 0.3)} size={48} />}>
    <Country t="snow" sec={c.sec} id="f5f" /><g opacity={0.95}><March c={c} k="reservist" n={6} x={-520} y={930} gap={330} s={0.95} v={62} /></g>
    {([["worker", -260], ["farmer", 40], ["reservist", 340], ["fin", 640], ["worker", 940], ["farmer", 1240]] as const).map(([k, x], i) => <F key={i} k={k} x={x + 66 * c.sec} y={1064 + (i % 2) * 6} s={1.34} walk={c.sec * 7 + i} holdR="rifle" rightArm={18} mood="stern" {...(i === 4 ? { coat: "#8a4a5a" } : {})} />)}<Snow sec={c.sec} n={70} wind={110} />
  </Stage>
);
const glue = (c: Ctx) => {
  const k = 1 - ramp(c.abs, wf(122, "glued") - 0.5, 0.9), t = c.abs > wf(122, "glued") - 0.4;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 700]} over={<Tag x={960} y={150} text={t ? "HE GLUED IT TOGETHER" : "HE TRIED TO SPLIT IT"} o={ramp(c.abs, wf(122, "tried") - 0.2)} size={48} />}>
      <Country t="snow" sec={c.sec} id="f5g" /><Crack k={k} />
      <F k="worker" x={810 - 190 * k} y={1056} s={1.46} holdR="none" rightArm={lerp(94, 40, k)} mood={t ? "happy" : "angry"} /><F k="farmer" x={1110 + 190 * k} y={1056} s={1.46} facing={-1} holdR="none" rightArm={lerp(94, 40, k)} mood={t ? "happy" : "stern"} />
    </Stage>
  );
};
const packed = (c: Ctx) => {
  const o = ramp(c.abs, wf(123, "whole") - 0.5, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Tag x={960} y={82} text={o > 0.3 ? "A WHOLE GOVERNMENT?" : "TWENTY MILES?"} o={ramp(c.abs, wf(123, "twenty") - 0.2)} size={46} /><Narrator c={c} mood="surprised" scale={0.5} /></>}>
      <Panel c="#6a3a5a" c2="#784668" dado="#4a2840" floor="#a8693c" /><F k="kuusinen" x={330} y={1056} s={1.42} holdR="none" rightArm={osc(c.sec, 1.4, 60, 96)} mood="smug" />
      <g transform="translate(1040 1010)"><path d={`M -360 -220 L ${-360 + 40 * o} ${-220 - 330 * o} H ${360 - 40 * o} L 360 -220 Z`} fill="#6a3416" {...S} />
        <clipPath id="f5pk"><rect x={-420} y={-760} width={840} height={560} /></clipPath><g clipPath="url(#f5pk)"><g transform={`translate(0 ${-215 + 420 * (1 - o)})`}><g {...S}><rect x={-330} y={-270} width={660} height={270} fill="#e2b8a0" /><path d="M -360 -262 L 0 -340 L 360 -262 Z" fill="#d8a890" />{[-290, -200, -110, 0, 110, 200, 290].map((q) => <rect key={q} x={q - 16} y={-250} width={32} height={250} fill="#efcdb8" strokeWidth={4} />)}</g>{["communist", "official", "editor"].map((k, i) => <F key={k} k={k} x={-220 + i * 220} y={24} s={0.62} holdR="papers" rightArm={osc(c.sec, 1.2, 50, 80, i)} />)}</g></g>
        <rect x={-380} y={-220} width={760} height={220} rx={5} fill="#8a4a24" {...S} /><path d="M -250 -220 V 0 M 250 -220 V 0" {...S} strokeWidth={8} /><path d="M -70 -220 Q -70 -262 0 -262 Q 70 -262 70 -220" fill="none" {...S} strokeWidth={14} />{[-190, 190].map((q) => <rect key={q} x={q - 26} y={-206} width={52} height={40} fill="#e8b84a" {...S} strokeWidth={4} />)}</g>
    </Stage>
  );
};
const key = (c: Ctx) => {
  const n = c.abs > wf(127, "Stalin") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1000, 620]} over={<Tag x={960} y={92} text={n ? "NOBODY IN FINLAND WANTED HIM" : c.abs > wf(126, "keep") - 0.2 ? "YOU NEED SOMEBODY TO RUN IT" : "CLUE NO. 1"} o={ramp(c.abs, wf(126, "first") - 0.3)} size={46} />}>
      <DoorHall /><g transform="translate(1290 905) scale(1.3)"><Door x={0} y={0} year="FINLAND" open={0.02} c="#2f62a8" /></g>
      <F k="kuusinen" x={990 + (n ? 0 : 6 * Math.sin(c.sec * 9))} y={1050} s={1.42} holdR="none" rightArm={n ? 24 : osc(c.sec, 0.5, 78, 92)} mood={n ? "worried" : "stern"} lean={n ? 0 : 6} /><F k="stalin" x={520} y={1056} s={1.46} rightArm={osc(c.sec, 1.3, 74, 100)} mood={n ? "surprised" : "smug"} />
    </Stage>
  );
};
const league = (c: Ctx) => {
  const t = c.abs - (wf(128, "threw") - 0.1), x = 1010 + 520 * Math.max(0, t), out = t > 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Chip text="GENEVA · DECEMBER 14, 1939" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1360} y={82} text="THROWN OUT" o={ramp(c.abs, wf(128, "out") - 0.1)} size={48} /></>}>
      <Panel c="#4a6a9a" c2="#5678a8" dado="#5a4632" floor="#8a6a4a" /><g {...S}><rect x={330} y={150} width={860} height={96} rx={8} fill={P.cream} /><text x={760} y={216} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={56} fill={INK} stroke="none">LEAGUE OF NATIONS</text><rect x={1560} y={360} width={300} height={580} fill="#bfe6f5" /><path d="M 1560 360 L 1490 400 V 985 L 1560 940 Z" fill="#8a5230" /></g>
      {[["swede", 250], ["british", 520], ["journalist", 770]].map(([k, q], i) => <F key={k as string} k={k as string} x={q as number} y={1056} s={1.34} holdR="none" rightArm={out ? osc(c.sec, 0.7, 84, 104, i) : 40} mood="angry" />)}
      {x < 2200 && <g transform={`translate(${x} ${out ? 1040 - 420 * t + 330 * t * t : 1050}) rotate(${out ? 210 * t : 0})`}><F k="official" x={0} y={0} s={1.3} mood="surprised" rightArm={out ? 130 : 60} leftArm={out ? 130 : 14} /></g>}
    </Stage>
  );
};

export const c5: Shot[] = [
  { b: 103, kind: "draw", note: "Terijoki, 1 December 1939: Kuusinen walks up as Finland's new leader", draw: leader },
  { b: 104, kind: "draw", note: "Archive photo: Molotov signs a treaty with Kuusinen; host", draw: signing, sfx: [[0.02, "archive"]] },
  {
    b: 106, kind: "map", map: "isthmus", note: "Map: Terijoki, just over the border; host", c0: [29.75, 60.25], z0: 1.5, c1: [29.7, 60.24], z1: 1.8, date: "DECEMBER 1939", host: "r", mood: "smug",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.55)"), name([29.35, 60.4], "FINLAND", 54), name([30.2, 60.08], "SOVIET UNION", 46, { color: "#ffd9d0" }), { pin: PL.terijoki, title: "TERIJOKI", sub: "THE FIRST TOWN TAKEN", t: wf(106, "Terijoki") - 0.2 }],
  },
  { b: 107, kind: "draw", note: "Exiled ministers at a table; the papers were drafted before the war; Zhdanov signs", draw: drafted, sfx: [[0.38, "stamp"], [0.65, "paper"]] },
  { b: 109, kind: "draw", note: "Kuusinen ticks off the whole list for Stalin", draw: easy, sfx: [[0.55, "pin"], [0.61, "pin"], [0.67, "pin"], [0.73, "pin"]] },
  { b: 111, kind: "card", note: "Host card: the three countries that recognized it", title: "WHO RECOGNIZED IT", host: "l", mood: "smug", body: { list: ["The Soviet Union", "Mongolia", "Tuva"] } },
  { b: 112, kind: "draw", note: "1918: beaten workers behind the wire", draw: losers },
  { b: 114, kind: "draw", note: "Kuusinen waves a red flag; a worker and a mother are not impressed", draw: wave },
  { b: 115, kind: "close", note: "Host close-up: TWENTY YEARS OUT OF DATE", heading: "TWENTY YEARS OUT OF DATE", mood: "smug" },
  { b: 116, kind: "draw", note: "Archive photo: Kyösti Kallio; a farm of their own; host", draw: kallio, sfx: [[0.2, "archive"], [0.55, "card"]] },
  { b: 117, kind: "draw", note: "The Social Democrats sit in the government", draw: seated },
  { b: 118, kind: "draw", note: "Mannerheim wipes 1918 off a blackboard", draw: wipe, sfx: [[0.35, "close"], [0.55, "close"]] },
  { b: 119, kind: "draw", note: "Archive photo: people of Helsinki go down into a shelter, 30 November 1939", draw: shelter, sfx: [[0.02, "archive"]] },
  { b: 120, kind: "draw", note: "Workers and farmers march to the front together", draw: front },
  { b: 122, kind: "draw", note: "The crack of 1918 closes; worker and farmer shake hands", draw: glue, sfx: [[0.7, "stamp"]] },
  { b: 123, kind: "draw", note: "Kuusinen's suitcase opens: a whole government is inside; host", draw: packed, sfx: [[0.65, "close"]] },
  { b: 124, kind: "card", note: "Host card: did Moscow want all of Finland? Historians disagree", title: "DID HE WANT ALL OF IT?", host: "l", mood: "smug", body: { vs: [{ h: "MANY HISTORIANS", lines: ["Yes. Kuusinen", "is the proof."], c: "#c8262c" }, { h: "OTHERS", lines: ["Not so sure. Molotov", "promised no Soviets."], c: "#2f62a8" }] } },
  { b: 126, kind: "draw", note: "Clue no. 1: Kuusinen can't open the door marked FINLAND, Stalin waits behind him", draw: key, sfx: [[0.12, "card"], [0.65, "pin"]] },
  { b: 128, kind: "draw", note: "Geneva: the League of Nations throws the Soviet delegate out", draw: league, sfx: [[0.42, "close"]] },
];
