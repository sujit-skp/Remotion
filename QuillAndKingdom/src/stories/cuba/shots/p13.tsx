// Part 13 (30:00–32:30) = Raúl's name, Chávez, Obama in Havana, Trump, the empty island; the turn to 2026 (b392–b421).
import type { Ctx, Shot } from "../../../kit/film";
import { Cessna, Chip, Cloth, Cloud, Embassy, F, INK, Island, Lectern, Malecon, Narrator, P, Photo, Pics, S, Stage, TITLE, Tag, Words, lerp, osc, ramp, wf } from "../draw";
import { Room } from "./p2";

const inCharge = (c: Ctx) => {
  const k = ramp(c.abs, wf(393, "Raúl") - 0.4), t = ramp(c.abs, wf(394, "thirty") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1200, 640]} over={<><Tag x={960} y={92} text="HEAD OF CUBA’S ARMED FORCES, 1996: RAÚL CASTRO" o={k * (1 - t)} size={36} /><Tag x={960} y={92} text="THIRTY YEARS LATER …" o={t} size={48} /></>}>
      <Room c="#3a4a5a" c2="#445666" /><g transform="translate(1600 180)"><Cloth k="cu" h={130} /></g>
      <g transform="translate(560 470)"><path d="M -400 60 Q -470 -120 -250 -170 Q -60 -290 130 -190 Q 400 -200 400 10 Q 440 190 180 200 H -220 Q -390 200 -400 60 Z" fill="#dff1fa" {...S} strokeWidth={7} /><circle cx={420} cy={210} r={30} fill="#dff1fa" {...S} /><circle cx={490} cy={260} r={17} fill="#dff1fa" {...S} /><Cessna x={-120} y={-30} s={0.66} /><Cessna x={150} y={70} s={0.66} /></g>
      <F k="raulOld" holdR="none" x={1240} y={1080} s={1.54} facing={-1} mood="stern" rightArm={osc(c.sec, 1.6, 30, 46)} leftArm={osc(c.sec, 2, 14, 26)} />
    </Stage>
  );
};
const chavez = (c: Ctx) => {
  const a = ramp(c.abs, wf(397, "fuel") - 0.3), b = ramp(c.abs, wf(397, "doctors") - 0.3);
  return <Photo c={c} n="chavez.jpg" cap="HUGO CHÁVEZ OF VENEZUELA" sub="photographed in 2012" w={700} h={840} focus={[0.5, 0.25]} zoom={1.12} mood="happy"><Tag x={1450} y={300} text="CHEAP FUEL TO CUBA" o={a} size={36} /><Tag x={1450} y={400} text="DOCTORS TO VENEZUELA" o={b} size={36} dark={false} /></Photo>;
};
const handover = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Chip text="2008" o={ramp(c.abs, c.from + 0.1)} />}>
    <Room c="#6a3a3a" c2="#764444" /><g transform="translate(830 180)"><Cloth k="cu" h={140} /></g>
    <F k="fidel" x={560} y={1075} s={1.44} coat="#e9eef5" outfit="suit" trim="#3a6ab0" hat="none" hair="western" hairColor="#b9b4aa" beardColor="#c9c4ba" mood="worried" holdR="papers" rightArm={lerp(60, 92, ramp(c.abs, wf(398, "handed") - 0.4, 0.8))} /><F k="raulOld" holdR="none" x={1300} y={1075} s={1.46} facing={-1} mood="stern" rightArm={lerp(24, 88, ramp(c.abs, wf(398, "handed") - 0.2, 0.8))} />
  </Stage>
);
const Tv: React.FC<{ x: number; y: number; children?: React.ReactNode; bg: string; id: string }> = ({ x, y, children, bg, id }) => (
  <g transform={`translate(${x} ${y})`}><defs><clipPath id={id}><rect x={-330} y={-250} width={660} height={470} rx={20} /></clipPath></defs><rect x={-380} y={-300} width={760} height={600} rx={34} fill="#3a3230" {...S} strokeWidth={8} /><g clipPath={`url(#${id})`}><rect x={-340} y={-260} width={680} height={500} fill={bg} />{children}</g><rect x={-330} y={-250} width={660} height={470} rx={20} fill="none" {...S} /><circle cx={290} cy={260} r={14} fill={P.crimson} {...S} strokeWidth={3} /></g>
);
const sameTime = (c: Ctx) => {
  const on = ramp(c.abs, wf(399, "appeared") - 1.6, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Chip text="17 DECEMBER 2014" o={ramp(c.abs, wf(399, "December") - 0.1)} /><Tag x={1180} y={92} text="18 MONTHS OF SECRET TALKS" o={ramp(c.abs, wf(399, "eighteen") - 0.2)} size={40} /><Tag x={960} y={1000} text="RELATIONS RESTORED" o={ramp(c.abs, wf(400, "restore") - 0.3)} size={48} /></>}>
      <Room c="#4a5a6a" c2="#546676" />
      <Tv x={510} y={560} bg="#6a3a3a" id="cuTv1"><g opacity={0.15 + 0.85 * on}><g transform="translate(-300 -220)"><Cloth k="cu" h={100} /></g><F k="raulOld" x={20} y={330} s={1.18} holdR="none" rightArm={osc(c.sec, 1.2, 50, 80)} /></g></Tv>
      <Tv x={1410} y={560} bg="#3a5a8a" id="cuTv2"><g opacity={0.15 + 0.85 * on}><g transform="translate(120 -220)"><Cloth k="us" h={100} /></g><F k="obama" x={-40} y={330} s={1.18} rightArm={osc(c.sec, 1, 50, 90)} /></g></Tv>
    </Stage>
  );
};
const newWay = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={1290} y={300} text="50 YEARS OF ISOLATION" o={ramp(c.abs, wf(401, "Fifty") - 0.05)} size={44} /><Tag x={1290} y={420} text="HAD NOT WORKED, HE SAID" o={ramp(c.abs, wf(401, "worked") - 0.3)} size={38} dark={false} /><Tag x={1290} y={560} text="TIME FOR A NEW APPROACH" o={ramp(c.abs, wf(401, "new") - 0.4)} size={42} /></>}>
    <Room c="#3a5a8a" c2="#446696" /><g transform="translate(130 190)"><Cloth k="us" h={150} /></g><F k="obama" x={520} y={1040} s={1.52} mood="calm" rightArm={osc(c.sec, 0.9, 60, 110)} leftArm={osc(c.sec, 1.2, 30, 60)} /><Lectern x={520} y={1205} />
  </Stage>
);
const embassy = (c: Ctx) => <Photo c={c} n="embassy_flag.jpg" cap="THE US EMBASSY IN HAVANA" sub="photographed in March 2016" w={1200} h={820} focus={[0.6, 0.5]} zoom={1.12} mood="happy" />;
const marines = (c: Ctx) => {
  const N: [string, string, number][] = [["JAMES TRACY", "James", 720], ["MIKE EAST", "Mike", 1120], ["LARRY MORRIS", "Larry", 1520]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={1180} y={92} text="THE SAME THREE MEN AS IN 1961" o={ramp(c.abs, wf(404, "same") - 0.2)} size={42} />}>
      <Embassy street />
      {N.map(([t, w, x], i) => <g key={t}><F k="congressman" x={x} y={955} s={1.26} outfit="suit" coat={["#26304a", "#4a5a6a", "#5a4a3a"][i]} trim="#b8332a" hair="western" hairColor="#e9e4da" beard="none" holdR="none" mood="happy" rightArm={lerp(24, 148, ramp(c.abs, wf(404, "taken") - 0.4))} /><g opacity={ramp(c.abs, wf(403, w) - 0.2)}><rect x={x - 170} y={970} width={340} height={48} rx={8} fill={P.cream} {...S} strokeWidth={4} /><text x={x} y={1004} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>{t}</text></g></g>)}
    </Stage>
  );
};
const visit = (c: Ctx) => (
  <Pics c={c} title="THE FIRST SITTING US PRESIDENT IN CUBA SINCE 1928" host="happy" items={[
    { n: "obama_raul.jpg", x: 440, y: 590, w: 740, h: 620, rot: -1.5, cap: "OBAMA AND RAÚL CASTRO, 21 MARCH 2016", at: c.from + 0.05, focus: "50% 45%" },
    { n: "obama_baseball.jpg", x: 1200, y: 600, w: 700, h: 600, rot: 1.5, cap: "AT THE BASEBALL, 22 MARCH 2016", at: wf(405, "first") - 0.3, focus: "50% 45%" },
  ]} />
);
const bury = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Words c={c} x={800} y={150} w={1050} size={54} lines={["“TO BURY THE LAST", "REMNANT OF THE COLD WAR", "IN THE AMERICAS”"]} at={[wf(406, "bury") - 0.1, wf(406, "remnant") - 0.1, wf(406, "Americas") - 0.4]} who="President Obama in Havana, 22 March 2016" />}>
    <Malecon /><g>{Array.from({ length: 30 }, (_, i) => { const y = ((i * 97 + c.sec * 900) % 1200) - 60; return <path key={i} d={`M ${(i * 211) % 1920} ${y} l -10 46`} stroke="#eaf7ff" strokeWidth={4} opacity={0.6} />; })}</g>
    <F k="obama" x={430} y={1080} s={1.52} mood="happy" rightArm={osc(c.sec, 1.1, 50, 90)} leftArm={24} />
  </Stage>
);
const twoNov = (c: Ctx) => (
  <Pics c={c} title="NOVEMBER 2016" host="surprised" items={[
    { n: "trump_portrait.jpg", x: 420, y: 600, w: 580, h: 760, rot: -1.5, cap: "DONALD TRUMP, ELECTED", at: c.from + 0.05, focus: "50% 25%" },
    { n: "fidel_funeral.jpg", x: 1130, y: 590, w: 760, h: 600, rot: 1.5, cap: "FIDEL CASTRO’S FUNERAL PROCESSION", at: wf(409, "Fidel") - 0.3, focus: "60% 50%" },
  ]} />
);
const tight = (c: Ctx) => (
  <Pics c={c} title="TRUMP TIGHTENS THE RULES" host="grumpy" items={[
    { n: "trump_miami17.jpg", x: 460, y: 590, w: 780, h: 640, rot: -1.5, cap: "MIAMI, 16 JUNE 2017: NEW CUBA RULES", at: c.from + 0.05, focus: "50% 50%" },
    { el: <g><rect width={1920} height={1080} fill="#fdf6e2" /><text x={960} y={330} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={120} fill={INK}>TERRORISM LIST</text><path d="M 420 390 H 1500" stroke={INK} strokeWidth={10} /><text x={960} y={610} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={210} fill={P.crimson}>CUBA</text><text x={960} y={820} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={120} fill={P.crimson}>BACK ON</text></g>, x: 1230, y: 600, w: 640, h: 480, rot: 1.5, cap: "JANUARY 2021", at: wf(411, "back") - 0.3 },
  ]} />
);
const march = (c: Ctx) => (
  <Photo c={c} n="protest21.png" cap="PROTESTERS IN HAVANA" sub="11 July 2021" w={760} h={830} x={560} focus={[0.5, 0.5]} zoom={1.1} mood="surprised"><Tag x={1420} y={260} text="FREEDOM, FOOD, MEDICINE" o={ramp(c.abs, wf(412, "freedom") - 0.2)} size={36} /><Tag x={1420} y={370} text="HUNDREDS SENT TO PRISON" o={ramp(c.abs, wf(413, "Hundreds") - 0.1)} size={36} dark={false} /></Photo>
);
const back = (c: Ctx) => <Photo c={c} n="trump25.jpg" cap="DONALD TRUMP TAKES THE OATH AGAIN" sub="20 January 2025" w={1180} h={830} focus={[0.5, 0.4]} zoom={1.12} />;
const biden = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={92} text="BIDEN: SOME RULES LOOSENED" o={ramp(c.abs, c.from + 0.1)} size={42} />}>
    <Room c="#3a5a8a" c2="#446696" /><g transform="translate(130 190)"><Cloth k="us" h={150} /></g><F k="congressman" x={760} y={1080} s={1.5} coat="#26304a" trim="#3a6ab0" beard="none" hair="western" hairColor="#f1eee6" mood="calm" holdR="papers" rightArm={osc(c.sec, 1, 70, 100)} /><F k="delegate" x={1300} y={1080} s={1.42} facing={-1} mood="happy" rightArm={osc(c.sec, 1.1, 60, 90)} />
  </Stage>
);
const empty = (c: Ctx) => {
  const a = ramp(c.abs, wf(416, "tourists") - 0.4), b = ramp(c.abs, wf(416, "power") - 0.3), d = ramp(c.abs, wf(416, "leaving") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={250} y={92} text="NO TOURISTS" o={a} size={34} /><Tag x={850} y={92} text="FAILING POWER STATIONS" o={b} size={32} /><Tag x={1530} y={92} text="RECORD NUMBERS LEAVING" o={d} size={32} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#c9d2d8" /><Cloud x={420} y={270} /><rect x={-60} y={820} width={2040} height={380} fill="#b9b2a4" {...S} />
      <g transform="translate(330 820)" {...S}><rect x={-210} y={-420} width={420} height={420} fill="#f0b5a0" />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((q) => <rect key={`${r}${q}`} x={-180 + q * 94} y={-390 + r * 120} width={70} height={80} fill="#5a6470" strokeWidth={4} />))}<rect x={-140} y={-30} width={280} height={80} fill="#fdf6e2" /><text y={24} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={P.crimson} stroke="none">CLOSED</text></g>
      <g transform="translate(900 820)" {...S}><path d="M -170 0 L -140 -240 Q -100 -290 -60 -240 L -30 0 Z M 30 0 L 60 -240 Q 100 -290 140 -240 L 170 0 Z" fill="#a5a2ae" /><path d="M -104 -180 L -80 -120 L -110 -90 L -80 -30" fill="none" /><g opacity={b}><path d="M 20 -420 L -50 -310 H 0 L -30 -220 L 60 -340 H 10 Z" fill={P.goldLight} /><path d="M -90 -430 L 90 -210" stroke={P.crimson} strokeWidth={22} /></g></g>
      {[1200, 1420, 1640].map((x, i) => <F key={x} k={i === 1 ? "mother" : "rafter"} x={x + 70 * d * c.t} y={1090} s={1.26} holdR="suitcase" mood="worried" walk={d > 0 ? c.sec * 5 + i : undefined} rightArm={18} coat={["#4fa3b8", "#e8785a", "#8a9a5a"][i]} />)}
    </Stage>
  );
};
const oneFriend = (c: Ctx) => {
  const v = ramp(c.abs, wf(418, "Venezuela") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 600]} over={<><Tag x={860} y={92} text="LEANING ON ONE FRIEND" o={ramp(c.abs, wf(417, "leaning") - 0.2)} size={42} /><Narrator c={c} mood="surprised" /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f8fa8" /><g transform={`rotate(${osc(c.sec, 0.7, 5, 8)} 460 420)`}><Island x={760} y={430} s={1.3} rot={0} /></g>
      <g transform="translate(1210 960)" {...S}><path d={`M 0 60 L ${osc(c.sec, 0.35, -8, 8)} -350`} strokeWidth={46} /><path d={`M 0 60 L ${osc(c.sec, 0.35, -8, 8)} -350`} stroke="#b98a55" strokeWidth={34} /><path d="M -16 -130 L 14 -110 L -10 -90 L 16 -64" fill="none" /></g>
      <g opacity={v} transform="translate(860 800)"><Cloth k="ve" h={150} /><text x={112} y={210} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill="#fdf6e2" stroke={INK} strokeWidth={10} paintOrder="stroke">VENEZUELA</text></g>
    </Stage>
  );
};
const maduro = (c: Ctx) => <Photo c={c} n="maduro.png" cap="NICOLÁS MADURO" sub="captured by American forces in early January 2026 · official portrait, 2013" w={680} h={840} focus={[0.5, 0.25]} zoom={1.12} mood="surprised" />;

export const p13: Shot[] = [
  { b: 392, kind: "draw", note: "Raúl Castro remembers two small planes; HEAD OF CUBA'S ARMED FORCES, 1996", draw: inCharge, sfx: [[0.35, "card"], [0.8, "stamp"]] },
  { b: 395, kind: "close", note: "Host close-up: IT NEARLY ENDED DIFFERENTLY", heading: "IT NEARLY ENDED DIFFERENTLY", mood: "happy" },
  { b: 396, kind: "draw", note: "Archive: Hugo Chávez; fuel for doctors; host", draw: chavez, sfx: [[0.02, "archive"], [0.45, "card"], [0.7, "card"]] },
  { b: 398, kind: "draw", note: "An ailing Fidel hands the presidency to Raúl, 2008", draw: handover, sfx: [[0.6, "paper"]] },
  { b: 399, kind: "draw", note: "Two TV sets: Raúl Castro and Obama speak at the same time", draw: sameTime, sfx: [[0.1, "card"], [0.4, "card"], [0.85, "card"]] },
  { b: 401, kind: "draw", note: "Obama at the lectern: isolation had not worked, he said", draw: newWay, sfx: [[0.1, "card"], [0.4, "card"], [0.75, "card"]] },
  { b: 402, kind: "draw", note: "Archive: the US embassy in Havana with the flag; host", draw: embassy, sfx: [[0.02, "archive"]] },
  { b: 403, kind: "draw", note: "Three old marines salute in front of the embassy, with their names", draw: marines, sfx: [[0.3, "card"], [0.7, "card"]] },
  { b: 405, kind: "draw", note: "Archive wall: Obama and Raúl Castro in Havana, March 2016; host", draw: visit, sfx: [[0.04, "archive"], [0.6, "archive"]] },
  { b: 406, kind: "draw", note: "Obama on the rainy Malecón; quote", draw: bury, sfx: [[0.3, "card"]] },
  { b: 408, kind: "draw", note: "Archive wall: Trump's portrait, Fidel Castro's funeral; host", draw: twoNov, sfx: [[0.04, "archive"], [0.6, "archive"]] },
  { b: 410, kind: "draw", note: "Archive: Trump signs new Cuba rules in Miami; a drawn page: back on the terrorism list; host", draw: tight, sfx: [[0.04, "archive"], [0.6, "stamp"]] },
  { b: 412, kind: "draw", note: "Archive: the protests of July 2021; host", draw: march, sfx: [[0.02, "archive"], [0.5, "card"], [0.8, "card"]] },
  { b: 414, kind: "draw", note: "Biden with a softer paper", draw: biden, sfx: [[0.1, "card"]] },
  { b: 415, kind: "draw", note: "Archive: Trump takes the oath, January 2025; host", draw: back, sfx: [[0.02, "archive"]] },
  { b: 416, kind: "draw", note: "A closed hotel, a cracked power station, families leaving with suitcases", draw: empty, sfx: [[0.3, "card"], [0.55, "card"], [0.8, "card"]] },
  { b: 417, kind: "draw", note: "The island leans on a cracked crutch: Venezuela; host", draw: oneFriend, sfx: [[0.2, "card"], [0.8, "card"]] },
  { b: 419, kind: "close", note: "Host close-up: LISTEN FOR WHO IS SPEAKING", heading: "LISTEN FOR WHO IS SPEAKING", mood: "surprised" },
  { b: 421, kind: "draw", note: "Archive: Maduro's official portrait; host", draw: maduro, sfx: [[0.02, "archive"]] },
];
