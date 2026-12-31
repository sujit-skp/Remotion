// Chapter 1 "The Music" (0:00–1:45, b0–b23).
import type { Ctx, Shot } from "../../../kit/film";
import { BALT, FI, PL, SAT, SU, city, name, reg } from "../kit";
import { Big, Bureau, Chip, Country, Door, DoorHall, F, NUM, Narrator, P, Neva, Panel, Photo, Pics, Reading, Score, SecretFile, Sky, Stage, Stand, Tag, Talk, Tank, Helsinki, lerp, osc, popIn, ramp, wf } from "../draw";

const order = (c: Ctx) => {
  const k = popIn(c.abs, wf(0, "music") - 0.25), st = ramp(c.abs, wf(1, "Stalin") - 0.75, 0.7);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<Tag x={960} y={82} text="ORDERED: MUSIC FOR A VICTORY PARADE" o={ramp(c.abs, wf(0, "victory") - 0.3)} size={40} />}>
      <Bureau winter front={<g transform={`translate(1300 ${lerp(660, 610, k)}) scale(${k})`}><Score x={0} y={0} s={0.92} rot={osc(c.sec, 3, 3, 7)} /></g>}>
        <F k="zhdanov" x={900} y={1010} s={1.36} rightArm={osc(c.sec, 1.6, 88, 104)} holdR="brush" mood="smug" /><F k="stalin" x={lerp(-440, 300, st)} y={1050} s={1.42} walk={st < 1 && st > 0 ? c.sec * 9 : undefined} rightArm={osc(c.sec, 1.2, 60, 96)} mood="smug" />
      </Bureau>
    </Stage>
  );
};
const odds = (c: Ctx) => {
  const f = popIn(c.abs, wf(5, "Finland") - 0.2), t = ramp(c.abs, wf(5, "thousands") - 0.5, 1.2), z = ramp(c.abs, wf(6, "almost") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Big c={c} x={470} y={170} at={wf(4, "hundred") - 0.1} text="170 MILLION" sub="PEOPLE, ABOUT" size={104} color="#c8262c" /><Big c={c} x={1500} y={170} at={wf(5, "fewer") - 0.1} text="4 MILLION" sub="PEOPLE, NOT QUITE" size={104} color="#26508f" /><Tag x={470} y={350} text="THOUSANDS OF TANKS" o={t} size={34} /><Tag x={1500} y={350} text="ALMOST NO TANKS" o={z} size={34} /></>}>
      <Country t="snow" sec={c.sec} id="f1o" trees={false} />
      {t > 0 && [0, 1, 2].map((i) => <Tank key={i} x={lerp(-900, 200 + i * 330, t) + 6 * c.sec} y={648 + i * 4} s={0.66} snow />)}
      {[0, 1].map((r) => [0, 1, 2, 3].map((i) => <F key={`${r}${i}`} k="red39" x={100 + i * 230 + r * 70} y={940 + r * 120} s={0.72 + r * 0.16} walk={c.sec * 7 + i + r} />))}
      {f > 0 && <g transform={`translate(1500 1060) scale(${f})`}><F k="fin" x={-170} y={0} s={1.3} facing={-1} nod={osc(c.sec, 1.6, -3, 5)} mood={z > 0.4 ? "worried" : "stern"} /><F k="reservist" x={170} y={6} s={1.3} facing={-1} rightArm={osc(c.sec, 1.3, 18, 34)} /></g>}
    </Stage>
  );
};
const D = [[520, "1940", "#2f62a8"], [960, "1944", "#b8332a"], [1400, "1948", "#2f7a55"]] as const;
const Doors = ({ c, at, open, children }: { c: Ctx; at?: number; open: number[]; children?: React.ReactNode }) => <g><DoorHall />{D.map(([x, y, col], i) => { const k = at === undefined ? 1 : popIn(c.abs, at + i * 0.3); return k <= 0 ? null : <g key={y} transform={`translate(${x} 905) scale(${k})`}><Door x={0} y={0} s={1.12} year={y} c={col} open={open[i]} /></g>; })}{children}</g>;
const chances = (c: Ctx) => {
  const o = 0.08 + 0.55 * ramp(c.abs, wf(12, "March") - 0.2, 1.2), a = ramp(c.abs, wf(12, "Finnish") - 0.4, 0.9);
  return (
    <Stage c={c} z0={1} z1={1.16} focus={[600, 640]} over={<><Tag x={960} y={92} text="THREE CHANCES" o={ramp(c.abs, wf(11, "three") - 0.2) * (1 - ramp(c.abs, wf(12, "March") - 0.6, 0.3))} size={52} /><Tag x={960} y={92} text="MARCH 1940: THE ARMY IS CLOSE TO BREAKING" o={ramp(c.abs, wf(12, "Finnish") - 0.4)} size={40} /></>}>
      <Doors c={c} at={c.from + 0.05} open={[o, 0.08, 0.08]}>{a > 0 && <F k="fin" x={lerp(250, 330, a)} y={1050} s={1.3} mood="worried" lean={osc(c.sec, 2, 5, 11)} rightArm={osc(c.sec, 2, 20, 40)} walk={a < 1 ? c.sec * 7 : undefined} />}</Doors>
    </Stage>
  );
};
const desk44 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[1000, 620]} over={<Chip text="MOSCOW · SUMMER 1944" o={ramp(c.abs, wf(13, "summer") - 0.3)} />}>
    <Talk map={false} front={<g transform={`translate(${1010} ${lerp(330, 450, ramp(c.abs, wf(13, "plan") - 0.3, 0.45))})`} opacity={ramp(c.abs, wf(13, "plan") - 0.3, 0.2)}><SecretFile x={0} y={0} s={0.56} rot={3} title={["HELSINKI:", "OCCUPY"]} year="1944" k={ramp(c.abs, wf(13, "occupy") - 0.1, 0.25)} /></g>}>
      <F k="molotov" x={640} y={1010} s={1.4} rightArm={osc(c.sec, 1.6, 70, 92)} mood="stern" />
    </Talk>
  </Stage>
);
const police48 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<><Chip text="HELSINKI · SPRING 1948" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1290} y={92} text="A COMMUNIST RUNS THE POLICE" o={ramp(c.abs, wf(14, "communist") - 0.2)} size={36} /></>}>
    <Helsinki sec={c.sec} flag /><F k="leino" x={960 + 26 * c.sec} y={1060} s={1.44} walk={c.sec * 7} rightArm={osc(c.sec, 1.3, 56, 76)} />{[420, 660].map((x, i) => <F key={x} k="guard" x={x + 26 * c.sec} y={1050} s={1.24} holdR="none" hat="peaked" hatColor="#26304a" hatBand="#26304a" hatStar="none" coat="#2f3c5c" walk={c.sec * 7 + i} rightArm={osc(c.sec, 0.9, 10, 40, i)} />)}
  </Stage>
);
const steps = (c: Ctx) => {
  const t = [c.from + 0.1, wf(15, "half") - 0.2, wf(16, "Three") - 0.1], X = [150, 330, 770, 1210], q = ramp(c.abs, t[0], 0.9) + ramp(c.abs, t[1], 0.9) + ramp(c.abs, t[2], 0.9), i = Math.min(2, Math.floor(q)), x = lerp(X[i], X[i + 1], q - i), moving = q % 1 > 0.01 && q % 1 < 0.99, stop = c.abs > wf(16, "stopped") - 0.15;
  return (
    <Stage c={c} z0={1.0} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={92} text={stop ? "AND HE STOPS ON THE STEP" : "THREE TIMES, AT LEAST HALF OPEN"} o={ramp(c.abs, wf(15, "door") - 0.3)} size={44} />}>
      <Doors c={c} open={[0.55, 0.55, 0.55]}><F k="stalin" x={x} y={1056} s={1.36} walk={moving ? c.sec * 10 : undefined} rightArm={stop ? 34 : osc(c.sec, 1, 50, 80)} mood={stop ? "worried" : "sly"} lean={stop ? -4 : 2} /></Doors>
    </Stage>
  );
};
const archive = (c: Ctx) => {
  const a = popIn(c.abs, wf(17, "said") - 0.2), b = popIn(c.abs, wf(17, "archives") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Narrator c={c} mood="smug" scale={0.62} point={76} />}>
      <Reading><F k="rieber" x={820} y={1015} s={1.32} rightArm={osc(c.sec, 1.6, 50, 88)} nod={osc(c.sec, 2, 0, 9)} mood="surprised" /></Reading>
      {a > 0 && <g transform={`translate(250 330) scale(${a})`}><SecretFile x={-150} y={-190} s={0.74} rot={-4} title={["WHAT HE", "SAID"]} year="1940" /></g>}
      {b > 0 && <g transform={`translate(1330 330) scale(${b})`}><SecretFile x={-150} y={-190} s={0.74} rot={4} title={["WHAT WAS", "HIDDEN"]} year="1944" /></g>}
    </Stage>
  );
};
const zhd = (c: Ctx) => (
  <Pics c={c} title="THE MAN WHO ORDERED THE MUSIC" host="smug" items={[
    { n: "zhdanov_tass.jpg", x: 430, y: 600, w: 580, h: 830, rot: -2, cap: "ANDREI ZHDANOV", at: c.from + 0.15, focus: "50% 20%" },
    { x: 1160, y: 400, w: 700, h: 460, rot: 2, cap: "BOSS OF LENINGRAD", at: wf(18, "Communist") - 0.2, el: <g><Sky id="f1z" a="#8fb8dc" b="#f6e6d6" /><g transform="translate(-60 0)"><Neva y={760} /></g><rect x={-60} y={750} width={2040} height={400} fill="#4f9ac8" /></g> },
    { x: 1160, y: 850, w: 520, h: 380, rot: -2, cap: "THE ORDER", at: wf(18, "music") - 0.4, el: <g><rect width={1920} height={1080} fill="#a8503a" /><Score x={960} y={560} s={2.5} /></g> },
  ]} />
);
const paa = (c: Ctx) => <Photo c={c} n="paasikivi.jpg" cap="JUHO KUSTI PAASIKIVI, BANKER" sub="painted by Eero Järnefelt" w={860} h={880} x={760} focus={[0.5, 0.3]} zoom={1.14} mood="happy" />;
const opposite = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="THE SAME TWO MEN, FOR NINE YEARS" o={ramp(c.abs, wf(20, "opposite") - 0.3)} size={40} />}>
    <Talk><F k="paasikivi" x={420} y={1010} s={1.42} holdR="papers" rightArm={osc(c.sec, 1.6, 56, 84)} /><F k="zhdanov" x={1500} y={1010} s={1.42} facing={-1} rightArm={osc(c.sec, 1.5, 60, 92, 1)} /></Talk>
  </Stage>
);
const wait = (c: Ctx) => {
  const y = Math.round(lerp(1939, 2001, ramp(c.abs, wf(22, "takes") - 0.2, 1.9))), no = ramp(c.abs, wf(23, "Red") - 0.2, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 600]} over={<><Narrator c={c} mood="smug" scale={0.62} point={84} /><Tag x={420} y={250} text="NOT INVITED" o={no} size={44} /></>}>
      <Panel c="#6a3a5a" c2="#784668" dado="#4a2840" floor="#a8693c" /><circle cx={960} cy={640} r={420} fill="#ffe9a8" opacity={0.22} /><ellipse cx={960} cy={1030} rx={330} ry={44} fill="#ffe9a8" opacity={0.45} />
      <Stand x={960} y={1030} s={1.6} /><Score x={960} y={530} s={0.95} rot={osc(c.sec, 3, -2, 2)} stamp={c.abs < wf(21, "played") + 0.1 ? "NOT PLAYED" : undefined} />
      <g transform="translate(960 170)" opacity={ramp(c.abs, wf(22, "It") - 0.3)}><rect x={-190} y={-84} width={380} height={150} rx={18} fill={P.cream} stroke="#1d1712" strokeWidth={6} /><text y={44} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={128} fill="#b8332a">{y}</text></g>
      <F k="band39" x={lerp(420, 330, no)} y={1060} s={1.36} facing={no > 0.3 ? -1 : 1} rightArm={no > 0.3 ? 16 : osc(c.sec, 1, 60, 84)} mood="worried" walk={no > 0.05 ? c.sec * 7 : undefined} />
    </Stage>
  );
};

export const c1: Shot[] = [
  { b: 0, kind: "draw", note: "Leningrad office: Zhdanov conducts over the parade score; Stalin walks in on his name", draw: order, sfx: [[0.12, "paper"]] },
  {
    b: 2, kind: "map", map: "nord", note: "Map: Finland blue beside the Soviet Union, the parade route to Helsinki; host", c0: [28.5, 62.6], z0: 1.25, c1: [28, 61.9], z1: 1.5, date: "1939", host: "r", mood: "surprised",
    layers: [reg("ussr39", SU), reg("fin39", FI), name([25.6, 63.2], "FINLAND", 76), name([35.2, 63.5], "SOVIET UNION", 50, { color: "#ffd9d0" }), { route: [PL.leningrad, [28.6, 60.6], [26.9, 60.6], PL.helsinki], t: wf(3, "parade") - 0.3, dur: 1.2 }, city("leningrad", "Leningrad", 14, 34), { pin: PL.helsinki, title: "HELSINKI", sub: "PARADE HERE", t: wf(3, "Helsinki") - 0.2 }],
  },
  { b: 4, kind: "draw", note: "Rows of Red Army men and tanks against two Finns; the two populations", draw: odds, sfx: [[0.1, "card"], [0.42, "card"]] },
  {
    b: 7, kind: "map", map: "pact", note: "Map: Estonia, Latvia and Lithuania turn red one by one", c0: [25, 58.2], z0: 1.75, c1: [25, 57.6], z1: 2.0, date: "1940",
    layers: [reg("ussr40", SU), reg("fin40", FI), reg("est", BALT), reg("lat", BALT), reg("lit", BALT), ...(["est", "lat", "lit"] as const).map((r, i) => reg(r, "rgba(200,38,44,0.72)", { t: wf(7, ["Estonia", "Latvia", "Lithuania"][i]) })), name([25.8, 58.6], "ESTONIA", 40), name([25.6, 56.85], "LATVIA", 40), name([23.7, 55.2], "LITHUANIA", 40)],
  },
  {
    b: 8, kind: "map", map: "east", note: "Map: the six capitals light up in order, then their governments turn red", c0: [22.5, 49.6], z0: 1.06, c1: [22.5, 49.4], z1: 1.14, date: "1945",
    layers: [reg("ussr45", SU), ...["pol45", "rom", "bul", "hun", "csr", "egermany"].map((r) => reg(r, SAT, { t: wf(8, "communists") - 0.2 })), ...([["warsaw", "Warsaw", 16, -12], ["bucharest", "Bucharest", 16, -12], ["sofia", "Sofia", -120, 10], ["budapest", "Budapest", -190, 6], ["prague", "Prague", -150, 6], ["berlin", "Berlin", -140, 6]] as const).map(([k, l, dx, dy]) => city(k, l, dx, dy, { t: wf(8, l) - 0.1 })), name([34, 52.6], "SOVIET UNION", 54, { color: "#ffd9d0" })],
  },
  {
    b: 9, kind: "map", map: "pact", note: "Map: Helsinki, right beside the Soviet border, still blue; host", c0: [26.5, 59.6], z0: 1.5, c1: [26.5, 60.1], z1: 1.75, date: "1945", host: "l", mood: "surprised",
    layers: [reg("ussr45", SU), reg("fin44", FI), reg("est", "rgba(200,38,44,0.35)"), name([26.4, 63], "FINLAND", 64), { pulse: PL.helsinki, color: "#fff", t: wf(9, "Helsinki") }, city("helsinki", "Helsinki", -150, -16), name([25.5, 61.75], "NEVER MARCHED IN", 54, { color: P.goldLight, t: wf(10, "never") - 0.1 })],
  },
  { b: 11, kind: "draw", note: "Three doors pop up: 1940, 1944, 1948; the first opens, a tired Finnish soldier leans in it", draw: chances, sfx: [[0.02, "card"], [0.1, "card"], [0.16, "card"]] },
  { b: 13, kind: "draw", note: "Moscow, summer 1944: the plan to occupy Helsinki lands on the desk", draw: desk44, sfx: [[0.3, "paper"], [0.45, "stamp"]] },
  { b: 14, kind: "draw", note: "Helsinki, spring 1948: Leino walks out with two policemen", draw: police48 },
  { b: 15, kind: "draw", note: "Stalin walks to each door in turn, and stops on the step", draw: steps, sfx: [[0.75, "pin"]] },
  { b: 17, kind: "draw", note: "Archive: a historian reads; two folders, what he said and what was hidden; host", draw: archive, sfx: [[0.65, "paper"], [0.85, "paper"]] },
  { b: 18, kind: "draw", note: "Archive photo: Andrei Zhdanov, the score beside him; host", draw: zhd, sfx: [[0.02, "archive"], [0.42, "card"], [0.88, "paper"]] },
  { b: 19, kind: "draw", note: "Archive painting: J. K. Paasikivi; host", draw: paa, sfx: [[0.02, "archive"]] },
  { b: 20, kind: "draw", note: "Paasikivi and Zhdanov argue across the Kremlin table", draw: opposite },
  { b: 21, kind: "draw", note: "The score on a stand, the years run from 1939 to 2001, a Red Army bandsman walks off; host", draw: wait, sfx: [[0.42, "pin"], [0.85, "close"]] },
];
