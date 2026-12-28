// Part 17 (40:00–end): the printed letters and the closing question (b414–b417).
import type { Ctx, Shot } from "../../../kit/film";
import { F, INK, Narrator, Sea, SeaFront, SeaSky, Stage, Tag, Warship, Bridge, osc, ramp, wf } from "../draw";
import { Book } from "../sets7";

const book = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={1020} text="PUBLISHED IN 1906" o={ramp(c.abs, wf(414, "next") - 0.2)} size={38} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#c9875a" />{[0, 1].map((r) => <g key={r} stroke={INK} strokeWidth={5}>{Array.from({ length: 26 }, (_, i) => { const h = 230 + ((i * 37 + r * 19) % 70); return <rect key={i} x={-40 + i * 78} y={(r ? 760 : 350) - h} width={66} height={h} rx={4} fill={["#8a3a30", "#2f5f7a", "#3f7a52", "#b8862a", "#5a3a6a"][(i * 3 + r) % 5]} />; })}<rect x={-60} y={r ? 760 : 350} width={2040} height={36} fill="#7a4c2a" /></g>)}
    <circle cx={960} cy={520} r={430} fill="#fff2b0" opacity={0.35} />
    <g transform={`rotate(${osc(c.sec, 5, -2, 2)} 960 540)`}><Book x={960} y={540} s={1.25} lines={["FROM LIBAU", "TO TSUSHIMA"]} sub="E. POLITOVSKY" /></g>
  </Stage>
);
const byTogo = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={120} text="BEATEN BY TOGO?" o={ramp(c.abs, wf(416, "beaten") - 0.2)} size={46} />}>
    <SeaSky mood="dusk" hy={600} />{[1100, 1400, 1700].map((x, i) => <Warship key={x} x={x} y={640} s={0.27} navy="jp" kind="mikasa" facing={-1} sec={c.sec + i} />)}<SeaFront mood="dusk" y0={690} sec={c.sec} rows={3} /><Bridge night={false} />
    <F k="togo" x={760} y={1045} s={1.35} mood="calm" rightArm={osc(c.sec, 2.4, 24, 60)} />
  </Stage>
);
const byEmpire = (c: Ctx) => (
  <Sea c={c} mood="dusk" hy={560} y0={905} z1={1.06} focus={[860, 620]} over={<><Tag x={800} y={120} text="OR BY ITS OWN EMPIRE?" o={ramp(c.abs, wf(417, "empire") - 0.4)} size={46} /><Narrator c={c} mood="smug" scale={0.62} /></>}>
    {[1310, 1470].map((x, i) => <Warship key={x} x={x + c.sec * 5} y={606} s={0.15} kind={i === 1 ? "oslyabya" : "borodino"} sec={c.sec + i} />)}
    <Warship x={700 + c.sec * 14} y={870} s={1.05} kind="borodino" sec={c.sec} smoke={1.2} />
  </Sea>
);

export const p17: Shot[] = [
  { b: 414, kind: "draw", note: "The printed letters: From Libau to Tsushima; PUBLISHED IN 1906", draw: book, sfx: [[0.1, "card"]] },
  { b: 415, kind: "close", note: "Host close-up: THE QUESTION", heading: "HERE'S THE QUESTION", mood: "surprised" },
  { b: 416, kind: "draw", note: "Togo on his bridge at dusk; BEATEN BY TOGO?", draw: byTogo },
  { b: 417, kind: "draw", note: "The Second Pacific Squadron steams on into the dusk; OR BY ITS OWN EMPIRE?; host", draw: byEmpire, sfx: [[0.1, "sea"]] },
];
