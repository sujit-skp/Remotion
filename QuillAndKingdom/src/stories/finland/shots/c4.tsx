// Chapter 4 "Seven Shots" (6:12–8:23, b74–b97).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { FI, PL, SU, city, name, reg, sreg } from "../kit";
import { Big, Bomber, Border, Bottle, Bureau, Burst, Calendar, Chip, Country, F, Helsinki, Lectern, Letter, March, P, Panel, Photo, PianoRoom, Reading, S, Score, Snow, Stage, Stamp, TITLE, Tag, Talk, Words, lerp, osc, popIn, ramp, wf } from "../draw";

const announce = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="MOSCOW" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1180} y={82} text="MOSCOW: THE FINNS DID IT" o={ramp(c.abs, wf(75, "Finnish") - 0.2)} size={42} /></>}>
    <Panel c="#8a3a3a" c2="#9a4646" dado="#5a2a24" floor="#8a5a3a" /><F k="molotov" x={700} y={1010} s={1.46} holdR="papers" rightArm={osc(c.sec, 1.1, 90, 124)} mood="angry" /><Lectern x={700} y={1080} s={1.12} label="TASS" />
    {[1240, 1560].map((x, i) => <F key={x} k="journalist" x={x} y={1056} s={1.32} facing={-1} coat={i ? "#4a6a5a" : "#a8895a"} rightArm={osc(c.sec, 0.6, 52, 72, i)} nod={osc(c.sec, 1.2, 0, 8, i)} />)}
  </Stage>
);
const heard = (c: Ctx) => {
  const t = [0.5, 1.5, 2.6, 3.7].map((q) => c.sec - q), fl = t.some((q) => q > 0 && q < 0.55);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 640]} over={<Tag x={960} y={82} text="THE SOUND CAME FROM OVER THERE" o={ramp(c.abs, wf(77, "came") - 0.3)} size={42} />}>
      <Border sec={c.sec} />{fl && <Burst x={1235} y={800} s={0.72} snow />}
      <F k="fin" x={330} y={1056} s={1.42} holdR="none" rightArm={lerp(24, 92, ramp(c.abs, wf(77, "came") - 0.4))} mood="surprised" /><F k="fin" x={620} y={1050} s={1.32} holdR="none" glass="eyes" lean={osc(c.sec, 1.6, 0, 5)} />
    </Stage>
  );
};
const reports = (c: Ctx) => {
  const z = ramp(c.abs, wf(79, "none") - 0.15, 0.25);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 580]}>
      <Reading><F k="editor" x={620} y={1015} s={1.36} hair="western" hairColor="#5a4632" coat="#5a6a7a" holdR="papers" rightArm={osc(c.sec, 1.5, 50, 86)} nod={osc(c.sec, 1.8, 0, 9)} mood={z > 0.5 ? "surprised" : "calm"} /></Reading>
      <g transform={`translate(1290 400) scale(${1.3 * popIn(c.abs, wf(78, "daily") - 0.3)})`}><Letter x={0} y={0} from="SOVIET UNITS, 26 NOVEMBER 1939" lines={["Daily report", "Men lost:"]} rot={2} />{z > 0 && <g transform={`translate(0 118) rotate(-6) scale(${lerp(2, 1, z)})`} opacity={z}><rect x={-120} y={-46} width={240} height={86} rx={10} fill="#fffdf6" stroke="#c8262c" strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill="#c8262c">NONE</text></g>}</g>
    </Stage>
  );
};
const papers = (c: Ctx) => <Photo c={c} n="zhdanov.jpg" cap="ANDREI ZHDANOV" sub="part of the evidence comes from his private papers" w={720} h={860} x={760} focus={[0.5, 0.3]} zoom={1.1} mood="smug" />;
const order2 = (c: Ctx) => {
  const k = popIn(c.abs, wf(82, "music") - 0.35);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<Tag x={960} y={82} text={k > 0 ? "THEN, SOME MUSIC" : "FIRST, A WAR"} o={ramp(c.abs, wf(82, "pushed") - 0.2)} size={42} />}>
      <Bureau winter front={k > 0 && <g transform={`translate(1310 640) scale(${k * 0.9})`}><Score x={0} y={0} rot={5} /></g>}><F k="zhdanov" x={900} y={1010} s={1.42} holdR={k > 0 ? "pen" : "scroll"} rightArm={osc(c.sec, k > 0 ? 0.6 : 1.4, 60, k > 0 ? 74 : 98)} mood={k > 0 ? "happy" : "stern"} /></Bureau>
    </Stage>
  );
};
const shost = (c: Ctx) => <Photo c={c} n="shostakovich1940.jpg" cap="DMITRI SHOSTAKOVICH AT WORK, 1940" sub="he was 33 when the order came" w={1240} h={810} x={740} focus={[0.75, 0.4]} zoom={1.12} mood="smug" />;
const due = (c: Ctx) => {
  const k = popIn(c.abs, wf(84, "December") - 0.25);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[900, 640]} over={<Tag x={960} y={82} text="NOT A MARCH" o={ramp(c.abs, wf(84, "not") - 0.2)} size={46} />}>
      <PianoRoom night /><F k="shostakovich" x={250} y={1040} s={1.4} pose="sit" rightArm={osc(c.sec, 0.4, 66, 84)} nod={osc(c.sec, 0.8, 0, 10)} />{k > 0 && <g transform={`translate(1610 760) scale(${k * 1.1})`}><Calendar x={0} y={0} m="DECEMBER" d="2" note="DUE" rot={4} /></g>}
    </Stage>
  );
};
const dream = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={960} y={76} text="THE PLAN: A PARADE, “AS FRIENDS”" o={ramp(c.abs, wf(85, "parade") - 0.3)} size={42} /><g opacity={0.9}><path d="M -20 -20 H 1940 V 1100 H -20 Z M 960 -40 Q 80 -40 40 540 Q 80 1130 960 1130 Q 1840 1130 1880 540 Q 1840 -40 960 -40 Z" fill="#fdf6e2" fillRule="evenodd" opacity={0.8} /></g></>}>
    <Helsinki sec={c.sec} />{[[170, "farmer"], [1740, "mother"]].map(([x, k], i) => <F key={k} k={k as string} x={x as number} y={960} s={1.02} facing={i ? -1 : 1} holdR="none" rightArm={osc(c.sec, 0.7, 110, 155, i)} mood="happy" />)}
    <March c={c} k="band39" n={6} x={-520} y={1056} gap={300} s={1.3} v={90} o={{ mood: "happy", rightArm: 74 }} />
  </Stage>
);
export const Cake: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><ellipse cy={0} rx={210} ry={26} fill="#e8eef4" /><path d="M -170 -6 V -110 H 170 V -6 Q 0 26 -170 -6 Z" fill="#c8704a" /><path d="M -170 -110 Q -170 -70 -136 -74 Q -120 -50 -92 -72 Q -60 -44 -34 -72 Q 0 -46 30 -72 Q 62 -46 92 -72 Q 120 -52 138 -74 Q 170 -70 170 -110 Q 0 -140 -170 -110 Z" fill="#fff" /><rect x={-70} y={-54} width={140} height={48} rx={6} fill={P.cream} strokeWidth={4} /><text y={-16} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill="#c8262c" stroke="none">60</text>{[-120, -60, 0, 60, 120].map((q, i) => <g key={q}><rect x={q - 6} y={-168} width={12} height={50} fill={["#2552c4", "#f7bd2f"][i % 2]} strokeWidth={3} /><path d={`M ${q} ${-206 - 5 * Math.sin(sec * 9 + i)} Q ${q + 13} -184 ${q} -170 Q ${q - 13} -184 ${q} ${-206 - 5 * Math.sin(sec * 9 + i)} Z`} fill="#ff9a2a" strokeWidth={3} /></g>)}</g>;
const birthday = (c: Ctx) => {
  const k = popIn(c.abs, wf(86, "December") - 0.3), b = popIn(c.abs, wf(86, "Stalin") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={82} text="TARGET DATE" o={ramp(c.abs, wf(86, "target") - 0.2)} size={48} />}>
      <Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" />{k > 0 && <g transform={`translate(560 480) rotate(-3) scale(${k * 2})`}><Calendar x={0} y={0} m="DECEMBER" d="21" note="PARADE" /></g>}
      <F k="stalin" x={1100} y={1056} s={1.46} rightArm={osc(c.sec, 1.2, 70, 98)} mood={b > 0 ? "happy" : "smug"} />{b > 0 && <g transform={`translate(1530 1040) scale(${b})`}><rect x={-200} y={-250} width={400} height={250} rx={5} fill="#8a5230" {...S} /><Cake x={0} y={-262} s={0.95} sec={c.sec} /></g>}
    </Stage>
  );
};
const twoweeks = (c: Ctx) => <Photo c={c} n="meretskov.jpg" cap="GENERAL MERETSKOV: TWO WEEKS AT MOST" sub="a later portrait" w={700} h={860} x={760} focus={[0.5, 0.25]} zoom={1.08} mood="surprised" />;
const sweden = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1100, 640]} over={<Tag x={960} y={82} text="DO NOT INVADE SWEDEN BY MISTAKE" o={ramp(c.abs, wf(88, "not") - 0.2)} size={42} />}>
    <Country t="snow" sec={c.sec} id="f4s" /><g transform="translate(1500 1010)" {...S}><rect x={-14} y={-560} width={28} height={560} fill="#8a5a34" /><path d="M -210 -540 H 190 L 270 -475 L 190 -410 H -210 Z" fill="#006aa7" /><text x={10} y={-452} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={66} fill="#fecc02" stroke="none">SWEDEN</text><path d="M 210 -370 H -170 L -250 -305 L -170 -240 H 210 Z" fill="#fff" /><text x={0} y={-284} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={58} fill="#0a4a9a" stroke="none">FINLAND</text></g>
    <F k="vinogradov" x={960} y={1056} s={1.4} holdR="scroll" rightArm={osc(c.sec, 1.3, 70, 100)} mood="surprised" /><March c={c} k="red39" n={3} x={-140} y={1050} gap={260} s={1.26} v={34} />
    <Snow sec={c.sec} n={50} wind={120} />
  </Stage>
);
const shaposh = (c: Ctx) => <Photo c={c} n="shaposhnikov.jpg" cap="MARSHAL BORIS SHAPOSHNIKOV" sub="chief of the general staff" w={680} h={860} x={560} focus={[0.5, 0.3]} zoom={1.08} mood="smug"><Big c={c} x={1260} y={420} at={wf(90, "months") - 0.25} text="MONTHS" sub="NOT WEEKS" size={130} /></Photo>;
const mocked = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={82} text="BY ONE ACCOUNT" o={ramp(c.abs, c.from + 0.2)} size={34} />}>
    <Talk><F k="shaposhnikov" x={560} y={1010} s={1.42} rightArm={osc(c.sec, 2, 56, 66)} mood="worried" nod={8} /><F k="stalin" x={1320} y={1010} s={1.48} facing={-1} mood="happy" rightArm={osc(c.sec, 0.5, 96, 116)} lean={osc(c.sec, 0.5, -5, 4)} nod={osc(c.sec, 0.5, -8, 6)} /></Talk>
  </Stage>
);
const raid = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={330} text="ABOUT 100 PEOPLE KILLED" o={ramp(c.abs, wf(94, "hundred") - 0.2)} size={46} />}>
    <Helsinki sec={c.sec} raid /><Bomber x={1500 - 190 * c.sec} y={160} s={0.62} /><Bomber x={2050 - 190 * c.sec} y={110} s={0.5} />
    <F k="mother" x={620 + 130 * c.sec} y={1054} s={1.36} holdR="none" walk={c.sec * 11} lean={10} rightArm={osc(c.sec, 0.6, 30, 70)} /><F k="child" x={400 + 130 * c.sec} y={1056} s={1.3} walk={c.sec * 13} lean={10} rightArm={osc(c.sec, 0.5, 30, 80)} />
  </Stage>
);
const molo = (c: Ctx) => <Photo c={c} n="molotov2.jpg" cap="VYACHESLAV MOLOTOV, FOREIGN MINISTER" sub="photo from 1945" w={720} h={860} x={760} focus={[0.5, 0.25]} zoom={1.08} mood="grumpy" />;
export const Loaf: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot})`} {...S}><path d="M -96 -70 Q 0 -190 96 -70 Q 48 -92 0 -70 Q -48 -92 -96 -70 Z" fill="#fff" strokeWidth={4} /><path d="M -96 -70 L -40 6 M 96 -70 L 40 6 M 0 -70 V 0" strokeWidth={3} /><path d="M -62 40 Q -76 -6 -30 -10 H 30 Q 76 -6 62 40 Q 0 56 -62 40 Z" fill="#d99a4a" />{[-26, 0, 26].map((q) => <path key={q} d={`M ${q - 8} 2 L ${q + 8} 24`} stroke="#8a5a2b" strokeWidth={6} />)}</g>;
const food = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={1010} text="MOSCOW’S VERSION" o={ramp(c.abs, c.from + 0.1)} size={42} />}>
    <Country t="summer" sec={c.sec} id="f4b" /><Bomber x={1500 - 150 * c.sec} y={190} s={0.95} />{[[420, 0], [760, 0.5], [1090, 0.2], [1420, 0.8], [1700, 0.4]].map(([x, d], i) => <Loaf key={x} x={x + 20 * Math.sin(c.sec * 2 + i)} y={270 + 60 * d + 110 * c.sec} rot={6 * Math.sin(c.sec * 2 + i)} />)}
  </Stage>
);
const basket = (c: Ctx) => {
  const k = popIn(c.abs, wf(98, "drink") - 0.3);
  return <Photo c={c} n="bread_basket.jpg" cap="A “MOLOTOV BREAD BASKET”" sub="a Soviet bomb of the Winter War, 1939–40" w={760} h={860} x={600} focus={[0.45, 0.4]} zoom={1.08} mood="smug">{k > 0 && <g transform={`translate(1270 620) rotate(${osc(c.sec, 1.6, -4, 4)}) scale(${k * 1.25})`}><Bottle x={0} y={0} /></g>}</Photo>;
};
const leaflets = (c: Ctx) => {
  const k = ramp(c.abs, wf(100, "liberators") - 0.4, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Words c={c} x={620} y={110} w={900} size={56} color="#c8262c" lines={["WE COME TO YOU", "NOT AS CONQUERORS,", "BUT AS LIBERATORS."]} at={[wf(99, "We"), wf(99, "conquerors") - 0.4, wf(99, "liberators") - 0.4]} who="Soviet leaflet, 1939, translated" />}>
      <Country t="snow" sec={c.sec} id="f4l" />{Array.from({ length: 16 }, (_, i) => { const x = (i * 263) % 1920, y = ((i * 197 + c.sec * 120) % 1240) - 120; return <g key={i} transform={`translate(${x + 40 * Math.sin(c.sec * 1.5 + i)} ${y}) rotate(${30 * Math.sin(c.sec * 1.8 + i * 2)})`}><rect x={-26} y={-34} width={52} height={68} fill="#fdf6e2" {...S} strokeWidth={4} /><path d="M -16 -18 H 16 M -16 -4 H 16 M -16 10 H 6" stroke="#c8262c" strokeWidth={4} /></g>; })}
      <F k="farmer" x={330} y={1056} s={1.42} holdR="papers" rightArm={osc(c.sec, 1.6, 62, 84)} mood="stern" nod={osc(c.sec, 2, 0, 8)} />
      {k > 0 && <F k="kuusinen" x={lerp(2080, 1480, k)} y={1056} s={1.46} facing={-1} walk={k < 1 ? c.sec * 9 : undefined} mood="smug" />}
    </Stage>
  );
};
const late = (c: Ctx) => {
  const k = popIn(c.abs, wf(101, "December") - 0.25), l = ramp(c.abs, wf(101, "one") - 0.1, 0.25);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]}>
      <PianoRoom night /><F k="shostakovich" x={420} y={1050} s={1.46} holdR="none" rightArm={osc(c.sec, 1.4, 60, 76)} mood={l > 0.5 ? "worried" : "calm"} /><g transform={`translate(660 740) rotate(${osc(c.sec, 1.4, 4, 9)}) scale(0.72)`}><Score x={0} y={0} /></g>
      {k > 0 && <g transform={`translate(1500 620) rotate(3) scale(${k * 1.7})`}><Calendar x={0} y={0} m="DECEMBER" d="3" /></g>}<Stamp x={1500} y={850} t="ONE DAY LATE" k={l} size={50} />
    </Stage>
  );
};

const SHELLS: LL[] = [[29.86, 60.25], [29.9, 60.262], [29.88, 60.236], [29.93, 60.248], [29.95, 60.268], [29.91, 60.228], [29.97, 60.242]];
export const c4: Shot[] = [
  {
    b: 74, kind: "map", map: "isthmus", note: "Map: seven shells land at Mainila, just inside the Soviet border", c0: [29.9, 60.25], z0: 1.8, c1: [29.95, 60.24], z1: 2.6, date: "26 NOVEMBER 1939",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.55)"), name([29.55, 60.33], "FINLAND", 56), name([30.25, 60.13], "SOVIET UNION", 50, { color: "#ffd9d0" }), ...SHELLS.map((p, i) => ({ pulse: p, color: P.gold, t: wf(74, "seven") - 0.1 + i * 0.16 })), { pin: PL.mainila, title: "MAINILA", t: wf(74, "Mainila") - 0.2, dy: -90 }],
  },
  { b: 75, kind: "draw", note: "Moscow: Molotov reads the accusation to reporters", draw: announce, sfx: [[0.35, "pin"]] },
  {
    b: 76, kind: "map", map: "isthmus", note: "Map: the Finnish guns had been pulled back out of range; host", c0: [29.6, 60.35], z0: 1.4, c1: [29.5, 60.38], z1: 1.5, date: "NOVEMBER 1939", host: "r", mood: "smug",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.55)"), city("mainila", "Mainila", 18, 44), { arrow: [[29.72, 60.28], [29.4, 60.42], [29.05, 60.52]], color: "#fff", t: wf(76, "pulled") - 0.2 }, name([29.05, 60.58], "FINNISH GUNS", 52, { t: wf(76, "guns") - 0.1 }), name([29.75, 60.42], "OUT OF RANGE", 60, { color: P.goldLight, t: wf(76, "none") - 0.2 })],
  },
  { b: 77, kind: "draw", note: "Two Finnish border guards hear the shots from the Soviet side", draw: heard, sfx: [[0.1, "boom"], [0.32, "boom"], [0.55, "boom"]] },
  { b: 78, kind: "draw", note: "Archive: a historian reads the daily reports; men lost: none", draw: reports, sfx: [[0.3, "paper"], [0.75, "stamp"]] },
  { b: 80, kind: "close", note: "Host close-up: they shelled their own village, most historians agree", heading: "THEIR OWN VILLAGE", mood: "grumpy" },
  { b: 81, kind: "draw", note: "Archive photo: Zhdanov, his private papers; host", draw: papers, sfx: [[0.02, "archive"]] },
  { b: 82, kind: "draw", note: "Zhdanov's office: first the war, then the music", draw: order2, sfx: [[0.88, "paper"]] },
  { b: 83, kind: "draw", note: "Archive photo: Shostakovich at his table in 1940; host", draw: shost, sfx: [[0.02, "archive"]] },
  { b: 84, kind: "draw", note: "Shostakovich at the piano at night; due 2 December", draw: due, sfx: [[0.2, "paper"]] },
  { b: 85, kind: "draw", note: "The plan as Moscow imagined it: a band marches through a happy Helsinki", draw: dream },
  { b: 86, kind: "draw", note: "The calendar shows 21 December; Stalin and a cake with 60 on it", draw: birthday, sfx: [[0.55, "card"], [0.75, "card"]] },
  { b: 87, kind: "draw", note: "Archive photo: General Meretskov; host", draw: twoweeks, sfx: [[0.02, "archive"]] },
  { b: 88, kind: "draw", note: "Red Army soldiers and a commander puzzled by a signpost: SWEDEN, FINLAND", draw: sweden },
  { b: 89, kind: "draw", note: "Archive photo: Marshal Shaposhnikov, who planned for months; host", draw: shaposh, sfx: [[0.02, "archive"], [0.85, "card"]] },
  { b: 91, kind: "draw", note: "Stalin laughs at Shaposhnikov and his plan", draw: mocked },
  {
    b: 92, kind: "map", map: "nord", note: "Map: the attack of 30 November, all along the border", c0: [28, 64], z0: 1.02, c1: [29, 64], z1: 1.14, date: "30 NOVEMBER 1939",
    layers: [reg("ussr39", SU), reg("fin39", FI), name([25.8, 63.6], "FINLAND", 66), ...([[[33.6, 60.6], [31.4, 60.9], [29.6, 60.9]], [[34.6, 62], [32.6, 62.2], [30.6, 62.2]], [[34.4, 64.6], [31.8, 64.9], [29.2, 64.9]], [[34.2, 67], [31.6, 67.1], [28.8, 66.8]], [[34.6, 69], [32.6, 69.3], [30.4, 69.3]]] as LL[][]).map((arrow, i) => ({ arrow, color: "#ffd24a", w: 13, t: wf(92, "attacked") - 0.5 + i * 0.12, dur: 1.2 })), name([38, 65.6], "450,000 MEN", 60, { color: P.goldLight, t: wf(93, "four") - 0.1 })],
  },
  { b: 94, kind: "draw", note: "Helsinki, 30 November 1939: the bombs; a mother and child run", draw: raid, sfx: [[0.15, "boom"], [0.45, "boom"]] },
  { b: 95, kind: "draw", note: "Archive photo: Molotov; host", draw: molo, sfx: [[0.02, "archive"]] },
  { b: 96, kind: "draw", note: "Moscow's version: a bomber drops loaves on parachutes over a sunny country", draw: food },
  { b: 97, kind: "draw", note: "Archive photo: a “bread basket” bomb; then the bottle appears; host", draw: basket, sfx: [[0.02, "archive"], [0.72, "card"]] },
  { b: 99, kind: "draw", note: "Leaflets fall over a farmer; Kuusinen walks in with his suitcase", draw: leaflets, sfx: [[0.05, "paper"], [0.35, "paper"]] },
  { b: 101, kind: "draw", note: "Shostakovich holds the finished score; 3 December, one day late", draw: late, sfx: [[0.35, "paper"], [0.6, "stamp"]] },
];
