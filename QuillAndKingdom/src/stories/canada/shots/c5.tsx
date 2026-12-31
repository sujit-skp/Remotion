// Chapter 5 "The Pig" (10:42–12:22, b148–b166).
import type { Ctx, Shot } from "../../../kit/film";
import { CA, DOM1867, PL, US, reg } from "../kit";
import { Big, Cannon, Chip, F, Farm, INK, P, Photo, Pig, Potato, Room, S, Say, Sea, Stage, Stamp, TITLE, Table, Tag, Warship, lerp, osc, popIn, ramp, wf } from "../draw";

const polk = (c: Ctx) => <Photo c={c} n="am_polk.jpg" cap="PRESIDENT JAMES K. POLK" sub="already busy with Mexico" w={700} h={850} focus={[0.5, 0.2]} zoom={1.1} />;
const treaty = (c: Ctx) => {
  const k = ramp(c.abs, wf(153, "border") - 0.2, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={92} text="1846: SPLIT IT AT THE 49TH PARALLEL" o={ramp(c.abs, wf(153, "border") - 0.4)} size={42} />}>
      <Room c="#4a5a4a" c2="#546654" win /><F k="polk" x={460} y={1010} s={1.44} rightArm={osc(c.sec, 1.4, 50, 84)} mood="calm" /><F k="britMin" x={1460} y={1010} s={1.44} facing={-1} rightArm={osc(c.sec, 1.4, 50, 84)} mood="calm" /><Table y={920} />
      <g transform="translate(960 860)"><path d="M -300 60 L -250 -150 H 250 L 300 60 Z" fill="#fdf6e2" {...S} /><path d="M -262 -100 H 262 L 276 -48 H -276 Z" fill="#f0a8a0" stroke="none" /><path d="M -280 -36 H 280 L 294 36 H -294 Z" fill="#9ab8e6" stroke="none" /><path d={`M -278 -42 H ${lerp(-278, 278, k)}`} stroke="#d32f2f" strokeWidth={12} /></g>
    </Stage>
  );
};
const patch = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.09} focus={[1000, 760]} over={<Chip text="SAN JUAN ISLAND · JUNE 15, 1859" o={ramp(c.abs, wf(156, "June") - 0.2)} />}>
    <Farm sec={c.sec} />{[700, 900, 1100, 1300, 1500, 1700].map((x, i) => <Potato key={x} x={x} y={960 + (i % 2) * 60} s={1.4} />)}<Pig x={Math.min(1120, -260 + 235 * c.sec)} y={1010 + (c.sec < 5.8 ? 8 * Math.abs(Math.sin(c.sec * 8)) : 0)} s={1.3} sec={c.sec} />
  </Stage>
);
const owners = (c: Ctx) => {
  const h = ramp(c.abs, wf(158, "Hudson's") - 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<><Tag x={480} y={270} text="HIS POTATOES" o={ramp(c.abs, c.from + 0.2)} size={42} /><Tag x={1450} y={270} text="HIS PIG" o={h} size={42} /></>}>
      <Farm sec={c.sec} />{[760, 940, 1120].map((x) => <Potato key={x} x={x} y={1020} s={1.4} up={x === 940 ? 1 : 0} />)}<F k="cutlar" x={480} y={1070} s={1.46} holdR="none" rightArm={osc(c.sec, 0.8, 70, 110)} /><Pig x={960} y={940} s={1.15} sec={c.sec} /><g opacity={h}><F k="hbc" x={1450} y={1070} s={1.46} facing={-1} rightArm={osc(c.sec, 0.9, 60, 100)} /></g>
    </Stage>
  );
};
const bill = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<><Big c={c} x={480} y={210} at={wf(159, "ten") - 0.2} text="$10" sub="HIS OFFER" color="#26508f" /><Big c={c} x={1450} y={210} at={wf(160, "hundred") - 0.2} text="$100" sub="THE BILL" /></>}>
    <Farm sec={c.sec} /><F k="cutlar" x={480} y={1070} s={1.42} rightArm={osc(c.sec, 1.4, 60, 80)} mood="worried" /><F k="hbc" x={1450} y={1070} s={1.42} facing={-1} holdR="papers" rightArm={osc(c.sec, 0.6, 70, 120)} />
    <g transform="translate(960 1000)" {...S}><path d="M -110 0 Q -120 -70 0 -80 Q 120 -70 110 0 Z" fill="#7a4f2e" /><path d="M -30 -70 V -190 M -76 -146 H 16" strokeWidth={16} stroke="#6a4426" /></g>
  </Stage>
);
const standoff = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Big c={c} x={390} y={180} at={wf(161, "four") - 0.1} text="461" sub="SOLDIERS, 14 CANNONS" color="#26508f" size={110} /><Big c={c} x={1430} y={180} at={wf(161, "five") - 0.1} text="5 WARSHIPS" sub="MORE THAN 2,000 MEN" size={100} /></>}>
    <Sea sec={c.sec} land={false} />{[[980, 690, 0.36], [1310, 680, 0.36], [1650, 690, 0.38], [1190, 860, 0.5], [1620, 890, 0.56]].map(([x, y, s], i) => <Warship key={i} x={x - 14 * c.sec + 60} y={y + 4 * Math.sin(c.sec * 1.8 + i)} s={s} k="gb" flip steam={i % 2 === 0} />)}
    <path d="M -60 800 Q 420 750 780 900 Q 960 990 980 1200 L -60 1200 Z" fill="#8cc868" {...S} /><Cannon x={790} y={985} s={0.95} />{[110, 330, 560].map((x, i) => <F key={x} k="bluecoat" x={x} y={1060 + (i % 2) * 14} s={1.24} nod={osc(c.sec, 1.5, -4, 4, i)} />)}
  </Stage>
);
const admiral = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.09} focus={[700, 620]}>
    <Sea sec={c.sec} />{[1250, 1700].map((x, i) => <Warship key={x} x={x} y={820 + 4 * Math.sin(c.sec * 1.8 + i)} s={0.62} k="gb" flip />)}<rect x={-60} y={930} width={2040} height={260} fill="#a8693c" {...S} /><path d="M -60 990 H 1980 M -60 1050 H 1980" stroke="#7a4426" strokeWidth={5} />
    <F k="baynes" x={520} y={1075} s={1.56} rightArm={c.abs < wf(162, "refused") ? 120 : osc(c.sec, 0.9, 40, 90)} mood={c.abs < wf(162, "refused") ? "surprised" : "stern"} /><F k="redcoat" x={1330} y={1065} s={1.24} facing={-1} hat="forage" hatColor="#26304a" mood="calm" nod={osc(c.sec, 1.4, -3, 5)} />
    <Say c={c} x={650} y={420} at={wf(162, "squabble") - 0.5} dx={330} lines={["“A SQUABBLE", "ABOUT A PIG”"]} size={50} />
  </Stage>
);
const party = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<Tag x={960} y={92} text="12 YEARS OF THIS" o={ramp(c.abs, wf(163, "twelve") - 0.3)} size={50} />}>
    <Farm sec={c.sec} /><rect x={-60} y={850} width={2040} height={400} fill="#8cc868" {...S} />
    <g fill="none">{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 480} 210 Q ${240 + i * 480} 330 ${480 + i * 480} 210`} {...S} strokeWidth={4} />)}{Array.from({ length: 20 }, (_, i) => { const q = (i % 5) / 5 + 0.1, X = Math.floor(i / 5) * 480 + q * 480; return <path key={i} d={`M ${X - 26} ${212 + 240 * q * (1 - q)} h 52 l -26 52 Z`} fill={["#d32f2f", "#fff", "#26508f"][i % 3]} {...S} strokeWidth={3} />; })}</g>
    <F k="bluecoat" x={420} y={1060 - 22 * Math.abs(Math.sin(c.sec * 4))} s={1.34} holdR="none" rightArm={osc(c.sec, 0.8, 100, 130)} mood="happy" /><F k="marineGB" x={760} y={1060 - 22 * Math.abs(Math.sin(c.sec * 4 + 1))} s={1.34} facing={-1} holdR="none" rightArm={osc(c.sec, 0.8, 100, 130)} /><F k="marineGB" x={1190} y={1060 - 22 * Math.abs(Math.sin(c.sec * 4 + 2))} s={1.34} rightArm={osc(c.sec, 0.7, 120, 160)} /><F k="bluecoat" x={1530} y={1060 - 22 * Math.abs(Math.sin(c.sec * 4 + 3))} s={1.34} facing={-1} holdR="none" rightArm={osc(c.sec, 0.7, 120, 160)} mood="happy" />
  </Stage>
);
const kaiser = (c: Ctx) => <Photo c={c} n="wilhelm.jpg" cap="WILHELM I, GERMAN EMPEROR" sub="asked to decide who owned the islands, 1872" w={700} h={850} focus={[0.5, 0.2]} zoom={1.1} />;
const grave = (c: Ctx) => {
  const k = popIn(c.abs, wf(165, "one") - 0.2);
  return (
    <Stage c={c} z0={1.02} z1={1.1} focus={[960, 640]}>
      <Farm sec={c.sec} /><rect x={-60} y={850} width={2040} height={400} fill="#8cc868" {...S} />
      <g transform="translate(960 1000)" {...S}><path d="M -300 20 Q 0 -70 300 20 Z" fill="#7a4f2e" /><path d="M -190 -10 V -380 Q -190 -540 0 -540 Q 190 -540 190 -380 V -10 Z" fill="#c9c4ba" /><text y={-390} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK} stroke="none">TOTAL DEAD</text><g opacity={k}><text y={-260} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={110} fill={P.crimson} stroke="none">1</text><g transform="translate(-6 -100) scale(0.62)"><Pig x={0} y={0} sec={0} /></g></g></g>
      <F k="bluecoat" x={450} y={1060} s={1.34} hat="none" hair="parted" hairColor="#6a4a2a" holdR="none" rightArm={20} nod={10} mood="worried" /><F k="marineGB" x={1470} y={1060} s={1.34} facing={-1} hat="none" hair="parted" hairColor="#2a211b" rightArm={20} nod={10} mood="worried" />
    </Stage>
  );
};
void Stamp;

export const c5: Shot[] = [
  { b: 148, kind: "map", map: "all", note: "Map 1840s: America wants the whole coast; Oregon in gold; host", c0: [-104, 45], z0: 1.0, c1: [-112, 47], z1: 1.25, date: "Around 1846", host: "r", mood: "smug", layers: [reg("us1846", US), ...DOM1867(CA), reg("pe", CA), reg("nwt", CA), { text: [-101, 56], label: "BRITISH TERRITORY", size: 50, at: 0.05 }, { text: [-92, 38.6], label: "UNITED STATES", size: 50, at: 0.05 }, reg("oregon", "rgba(255,196,46,0.75)", { t: wf(149, "Pacific") - 0.5 }), { text: [-122, 50.5], label: "OREGON COUNTRY", size: 60, t: wf(149, "Pacific") }, { arrow: [[-127, 41.5], [-130, 47.5], [-134.5, 54]], color: "#4f8fff", w: 16, t: wf(149, "right") - 0.2 }] },
  { b: 150, kind: "card", note: "Slogan card: FIFTY-FOUR FORTY OR FIGHT; host", title: "THE SLOGAN", host: "r", mood: "surprised", body: { num: "54° 40′", still: true, caption: "or fight" } },
  { b: 151, kind: "draw", note: "Archive: President Polk; host", draw: polk, sfx: [[0.03, "archive"]] },
  { b: 153, kind: "draw", note: "The line drawn on the treaty map", draw: treaty, sfx: [[0.3, "paper"]] },
  { b: 153, at: wf(153, "sea") - 0.4, kind: "map", map: "juan", note: "Map: the Strait, two channels, the San Juan Islands between them", c0: [-123.3, 48.65], z0: 1.15, c1: [-123.1, 48.56], z1: 1.7, date: "June 1846", layers: [{ line: [[-122.95, 49.0], [-123.2, 48.78], [-123.24, 48.6], [-123.18, 48.45], [-123.2, 48.3]], color: "#ff5a4a", w: 13, t: wf(154, "two") - 0.3 }, { line: [[-122.95, 49.0], [-122.78, 48.75], [-122.72, 48.6], [-122.78, 48.45], [-122.95, 48.3]], color: "#4f8fff", w: 13, t: wf(154, "channels") - 0.2 }, { text: [-123.5, 48.76], label: "CHANNEL 1", size: 42, t: wf(154, "two") }, { text: [-122.5, 48.68], label: "CHANNEL 2", size: 42, t: wf(154, "channels") }, { text: [-122.98, 48.55], label: "SAN JUAN ISLANDS", size: 46, color: "#ffe9a8", t: wf(155, "San") }] },
  { b: 156, kind: "draw", note: "The pig walks into the potato patch", draw: patch, sfx: [[0.6, "card"]] },
  { b: 157, kind: "draw", note: "Cutlar and the Company's man, the pig between them", draw: owners, sfx: [[0.1, "card"], [0.6, "card"]] },
  { b: 159, kind: "draw", note: "Ten dollars offered, a hundred asked, a small cross in the patch", draw: bill, sfx: [[0.03, "boom"], [0.45, "card"], [0.85, "card"]] },
  { b: 161, kind: "draw", note: "461 soldiers on the hill, five warships in the bay", draw: standoff, sfx: [[0.1, "sea"], [0.25, "card"], [0.65, "card"]] },
  { b: 162, kind: "draw", note: "Admiral Baynes on deck: a squabble about a pig", draw: admiral, sfx: [[0.75, "card"]] },
  { b: 163, kind: "draw", note: "Americans and Royal Marines party under bunting", draw: party, sfx: [[0.5, "card"]] },
  { b: 164, kind: "draw", note: "Archive: Wilhelm I; host", draw: kaiser, sfx: [[0.03, "archive"]] },
  { b: 164, at: wf(164, "gave") - 0.3, kind: "map", map: "juan", note: "Map: the islands go to the United States", c0: [-123.05, 48.55], z0: 1.6, c1: [-123.05, 48.55], z1: 1.9, date: "October 1872", layers: [{ line: [[-122.95, 49.0], [-123.2, 48.78], [-123.24, 48.6], [-123.18, 48.45], [-123.2, 48.3]], color: "#ff5a4a", w: 14, at: 0.05 }, { text: [-122.98, 48.55], label: "UNITED STATES", size: 54, color: "#cfe0ff", at: 0.25 }] },
  { b: 165, kind: "draw", note: "Gravestone: total dead, 1 (a pig)", draw: grave, sfx: [[0.5, "stamp"]] },
  { b: 166, kind: "close", note: "Host close-up: PLEASE ENJOY THAT", heading: "PLEASE ENJOY THAT", mood: "happy" },
];
void CA; void PL;
