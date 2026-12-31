// Chapter 4 "The Invaders' Lawyer" (8:04–10:42, b110–b147).
import type { Ctx, Shot } from "../../../kit/film";
import { CA, COL1791, PL, US, reg } from "../kit";
import { Big, Chip, Cloth, Country, Court, F, Hall, INK, March, P, Photo, River, Room, S, Say, Sheet, Stage, Steamboat, TITLE, Table, Tag, Town, Water, Windmill, osc, popIn, ramp, wf } from "../draw";

const Cross: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y})`} stroke="#d32f2f" strokeWidth={26} strokeLinecap="round"><path d={`M -150 -150 L ${-150 + 300 * Math.min(1, k * 2)} ${-150 + 300 * Math.min(1, k * 2)}`} />{k > 0.5 && <path d={`M 150 -150 L ${150 - 300 * (k * 2 - 1)} ${-150 + 300 * (k * 2 - 1)}`} />}</g>;
const none = (c: Ctx) => {
  const L: [string, string, string, Record<string, unknown>][] = [["envoy", "president", "PRESIDENT", {}], ["delegate", "congress", "CONGRESS", { hair: "western" }], ["usReg", "army", "ARMY", {}]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]}>
      <Room c="#3a4a6a" c2="#43557a" />{L.map(([k, w, t, o], i) => { const x = 400 + i * 560, a = wf(110, w); return <g key={k}><F k={k} x={x} y={1070} s={1.4} rightArm={osc(c.sec, 1.4, 50, 80, i)} mood="calm" {...o} /><Tag x={x} y={210} text={t} o={ramp(c.abs, a - 0.5)} size={46} /><Cross x={x} y={880} k={ramp(c.abs, a - 0.05, 0.35)} /></g>; })}
    </Stage>
  );
};
const Door: React.FC<{ open: number; eyes?: number }> = ({ open, eyes = 0 }) => <g {...S}><rect x={700} y={170} width={520} height={770} fill="#2a1a10" /><g><rect x={730} y={200} width={460 * (1 - 0.6 * open)} height={740} fill="#6a4426" />{[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M ${730 + 460 * (1 - 0.6 * open) * q} 204 V 936`} strokeWidth={4} />)}{open < 0.1 && <><rect x={850} y={390} width={220} height={90} rx={8} fill={eyes > 0 ? "#fff" : "#1d120a"} />{eyes > 0 && <><circle cx={915} cy={435} r={13} fill={INK} /><circle cx={1005} cy={435} r={13} fill={INK} /><path d="M 880 402 L 940 414 M 1040 402 L 980 414" strokeWidth={9} /></>}<circle cx={1150} cy={610} r={18} fill="#e3b54a" /></>}</g></g>;
const password = (c: Ctx) => <Stage c={c} z0={1.02} z1={1.1} focus={[960, 500]}><Room c="#3a3040" c2="#443a4c" /><Door open={0} eyes={ramp(c.abs, c.from + 0.25, 0.2)} /><F k="hunter" x={480} y={1070} s={1.44} rightArm={osc(c.sec, 0.7, 86, 112)} mood="sly" /><Say c={c} x={1080} y={350} at={c.from + 0.55} dx={110} lines={["PASSWORD?"]} size={46} /></Stage>;
const deaf = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="THE CANADAS · 1837" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1180} y={92} text="GOVERNORS WHO LISTENED TO NOBODY" o={ramp(c.abs, wf(112, "governors") - 0.2)} size={36} /></>}>
    <Hall flag="gb" /><F k="governor" x={1480} y={1060} s={1.46} facing={-1} mood="smug" leftArm={osc(c.sec, 1.4, 146, 152)} rightArm={osc(c.sec, 1.4, 146, 152)} /><F k="habitant" x={300} y={1065} s={1.34} holdR="papers" rightArm={osc(c.sec, 0.8, 80, 130)} mood="angry" /><F k="rebel" x={640} y={1070} s={1.36} rightArm={osc(c.sec, 0.7, 90, 140)} /><F k="farmer" x={980} y={1065} s={1.3} rightArm={osc(c.sec, 0.9, 30, 70)} mood="angry" />
  </Stage>
);
const flee = (c: Ctx) => <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="NEXT STOP: THE UNITED STATES" o={ramp(c.abs, wf(113, "leaders") - 0.2)} size={42} />}><Country t="snow" sec={c.sec} id="c4f" /><g transform="translate(1500 860)"><line y2={-470} {...S} strokeWidth={12} /><g transform="translate(4 -460)"><Cloth k="us26" h={130} /></g></g><F k="rebel" x={760 + 170 * c.sec} y={1070} s={1.4} walk={c.sec * 11} lean={10} mood="worried" rightArm={osc(c.sec, 0.5, 40, 90)} /><F k="hunter" x={330 + 170 * c.sec} y={1055} s={1.3} walk={c.sec * 11 + 2} lean={10} mood="worried" holdR="sack" rightArm={30} /><F k="habitant" x={-80 + 170 * c.sec} y={1070} s={1.3} walk={c.sec * 11 + 4} lean={10} mood="worried" /></Stage>;
const crowd = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]}>
    <Town sec={c.sec} snow /><g {...S}><rect x={270} y={960} width={330} height={150} fill="#8a5a34" /><path d="M 270 1010 H 600 M 270 1060 H 600" strokeWidth={4} /></g><F k="rebel" x={435} y={968} s={1.36} rightArm={osc(c.sec, 0.9, 90, 150)} />{[930, 1190, 1450, 1720].map((x, i) => <F key={x} k={["hunter", "militia", "loyalistW", "farmer"][i]} x={x} y={1060 + (i % 2) * 14} s={1.28} facing={-1} holdR="none" mood={["surprised", "angry", "worried", "angry"][i] as "angry"} rightArm={osc(c.sec, 0.8, 60, 130, i)} />)}
    <Say c={c} x={470} y={430} at={wf(114, "Canada") - 0.2} dx={330} lines={["CANADA IS A PRISONER!", "SHE IS WAITING FOR US!"]} size={42} />
  </Stage>
);
const Row: React.FC<{ x: number; y: number; sec: number; children?: React.ReactNode }> = ({ x, y, sec, children }) => <g transform={`translate(${x} ${y + 5 * Math.sin(sec * 2)})`}>{children}<path d="M -360 -36 Q -330 60 -260 72 H 260 Q 330 60 360 -36 Q 180 0 0 0 Q -180 0 -360 -36 Z" fill="#7a4c2c" {...S} />{[-150, 60].map((q) => <path key={q} d={`M ${q} -20 L ${q - 90 - 40 * Math.sin(sec * 3)} 110`} {...S} strokeWidth={12} stroke="#c9a068" />)}</g>;
const rowNight = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Chip text="NIAGARA RIVER · DECEMBER 29, 1837" o={ramp(c.abs, c.from + 0.1)} />}><River sec={c.sec} l="gb" r="us26" t="night" /><Row x={760 + 80 * c.sec} y={960} sec={c.sec}><F k="militiaCA" x={-180} y={60} s={1.14} holdR="none" rightArm={osc(c.sec, 1, 50, 90)} /><F k="militiaCA" x={20} y={60} s={1.14} holdR="none" rightArm={osc(c.sec, 1, 50, 90)} /><F k="militiaCA" x={220} y={60} s={1.14} holdR="torch" rightArm={osc(c.sec, 1.6, 96, 108)} /></Row></Stage>;
const carP = (c: Ctx) => <Photo c={c} n="caroline.jpg" cap="THE CAROLINE, DECEMBER 1837" sub="an old print; the real ship broke up above the Falls" focus={[0.5, 0.5]} w={1200} zoom={1.14} mood="surprised" />;
const carB = (c: Ctx) => <Stage c={c} z0={1} z1={1.08} focus={[1000, 640]}><River sec={c.sec} l="us26" t="night" falls /><Steamboat x={620 + 95 * c.sec} y={880} s={0.98} sec={c.sec} fire={ramp(c.abs, c.from, 0.8)} rot={3 * Math.sin(c.sec * 2)} /></Stage>;
const Candle: React.FC<{ x: number; y: number; sec: number; s?: number }> = ({ x, y, sec, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-250} r={200 + 8 * Math.sin(sec * 5)} fill="#ffd67a" opacity={0.18} /><circle cy={-250} r={110} fill="#ffd67a" opacity={0.25} /><g {...S}><rect x={-34} y={-190} width={68} height={190} fill="#f7eed4" /><path d="M -90 0 Q 0 34 90 0 Z" fill="#b8862a" /><line y1={-190} y2={-210} /><path d={`M 0 -${300 + 8 * Math.sin(sec * 9)} Q 34 -240 0 -206 Q -34 -240 0 -${300 + 8 * Math.sin(sec * 9)} Z`} fill="#ffb02e" /></g></g>;
const Dark: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-60} y={-60} width={2040} height={1200} fill="#1c2238" /><rect x={-60} y={840} width={2040} height={400} fill="#4a3022" {...S} />{children}</g>;
const memorial = (n: string, d: string) => (c: Ctx) => <Stage c={c} z0={1} z1={1.05} focus={[960, 600]}><Dark><Candle x={960} y={850} sec={c.sec} s={1.3} /><text x={960} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={86} fill={P.cream} opacity={ramp(c.sec, 0.2, 0.5)}>{n}</text><text x={960} y={330} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={44} fill="#cdbf9c" opacity={ramp(c.sec, 0.5, 0.5)}>{d}</text></Dark></Stage>;
const club = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={92} text="THE HUNTERS’ LODGE" o={ramp(c.abs, wf(120, "Hunters") - 0.3)} size={52} />}>
    <Room c="#3a3040" c2="#443a4c" /><Door open={1} />{[0, 1, 2].map((i) => <F key={i} k={["militia", "hunter", "grocer"][i]} x={Math.min(210 + i * 235, -330 + i * 235 + 210 * c.sec)} y={1060 + (i % 2) * 14} s={1.26} walk={210 * c.sec < 540 ? c.sec * 8 + i : undefined} holdR="none" mood="sly" rightArm={osc(c.sec, 1.4, 40, 80, i)} />)}<F k="hunter" x={1440} y={1070} s={1.42} facing={-1} coat="#4a5a3a" rightArm={osc(c.sec, 1, 140, 158)} mood="sly" />
  </Stage>
);
const ranks = (c: Ctx) => {
  const icon = [
    <g key="s"><ellipse cx={-34} cy={0} rx={36} ry={84} fill="#e2c79a" transform="rotate(-12)" /><ellipse cx={42} cy={0} rx={36} ry={84} fill="#e2c79a" transform="rotate(12)" />{[-40, 0, 40].map((y) => <path key={y} d={`M -68 ${y} H 0 M 10 ${y} H 76`} strokeWidth={3.5} />)}</g>,
    <g key="b"><path d="M 60 40 Q 130 20 120 80 Q 70 100 50 66 Z" fill="#5a3a22" /><ellipse cx={14} cy={30} rx={72} ry={52} fill="#8a5a34" /><circle cx={-48} cy={-18} r={44} fill="#8a5a34" /><circle cx={-72} cy={-56} r={13} fill="#6a4426" /><circle cx={-62} cy={-24} r={7} fill={INK} /><ellipse cx={-90} cy={-8} rx={13} ry={9} fill={INK} /><path d="M -84 8 h 24 v 20 h -24 Z M -72 8 V 28" fill="#fff" strokeWidth={3} /></g>,
    <g key="g"><path d="M -80 60 L 70 -70 M 60 -80 L 90 -56" strokeWidth={16} stroke="#5a3a22" /><path d="M 80 60 L -70 -70" strokeWidth={16} stroke="#5a3a22" /><circle r={26} fill="#e3b54a" /></g>,
    <g key="p"><path d="M 0 -90 L 22 -28 L 88 -28 L 36 12 L 56 76 L 0 38 L -56 76 L -36 12 L -88 -28 L -22 -28 Z" fill="#f7bd2f" /></g>,
  ];
  const T: [string, string, string][] = [["SNOWSHOE", "Snowshoe", "#4a7aa8"], ["BEAVER", "Beaver", "#5a8a5a"], ["GRAND HUNTER", "Grand", "#a8604a"], ["PATRIOT HUNTER", "Patriot", "#6a4a8a"]];
  return <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Tag x={960} y={92} text="FOUR RANKS. REAL ONES." o={ramp(c.abs, wf(121, "four") - 0.2)} size={46} />}><rect x={-60} y={-60} width={2040} height={1200} fill="#3a4a3a" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170 - 40} y={-60} width={84} height={1200} fill="#435645" />)}{(() => { const q = ramp(c.abs, wf(121, "Snowshoe") - 0.7, 0.5); return q >= 1 ? null : <g transform={`translate(0 ${q * 900})`}><F k="hunter" x={620} y={1070} s={1.5} rightArm={osc(c.sec, 1.1, 60, 150)} leftArm={osc(c.sec, 1.1, 150, 60)} mood="sly" /><F k="hunter" x={1300} y={1070} s={1.5} facing={-1} coat="#4a5a3a" rightArm={osc(c.sec, 1.1, 60, 150)} leftArm={osc(c.sec, 1.1, 150, 60)} mood="smug" /></g>; })()}{T.map(([t, w, col], i) => { const k = popIn(c.abs, wf(121, w) - 0.1); return k <= 0 ? null : <g key={t} transform={`translate(${270 + i * 460} ${560 + 8 * Math.sin(c.sec * 1.6 + i)}) scale(${k})`} {...S}><path d="M -60 120 L -90 330 L -36 290 L 0 340 L 36 290 L 90 330 L 60 120 Z" fill="#c8322c" /><circle r={190} fill={col} strokeWidth={8} /><circle r={158} fill="#fdf6e2" /><g transform="scale(1.12)">{icon[i]}</g><rect x={-210} y={186} width={420} height={74} rx={12} fill={P.cream} /><text y={236} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={t.length > 9 ? 38 : 46} fill={INK} stroke="none">{t}</text></g>; })}</Stage>;
};
const cleveland = (c: Ctx) => {
  const pr = ramp(c.abs, wf(123, "president") - 0.2), vp = ramp(c.abs, wf(124, "vice") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<><Chip text="CLEVELAND, OHIO · SEPTEMBER 1838" o={ramp(c.abs, c.from + 0.1) * (1 - pr)} /><Tag x={560} y={150} text="PRESIDENT: A JUSTICE OF THE PEACE" o={pr} size={34} /><Tag x={1360} y={250} text="VICE PRESIDENT: A GROCER" o={vp} size={34} /></>}>
      <Room c="#6a5a3a" c2="#766544" win /><F k="hunter" x={210} y={1010} s={1.2} rightArm={osc(c.sec, 0.9, 120, 160)} mood="happy" /><F k="delegate2" x={640} y={1010} s={1.42} hair="western" coat="#26304a" holdR={pr > 0.5 ? "papers" : "none"} rightArm={osc(c.sec, 1.3, 50, 80)} mood={pr > 0.5 ? "smug" : "calm"} /><F k="grocer" x={1240} y={1010} s={1.42} facing={-1} rightArm={osc(c.sec, 1.2, 70, 110)} /><F k="hunter" x={1700} y={1010} s={1.2} facing={-1} coat="#4a5a3a" rightArm={osc(c.sec, 1, 120, 160)} mood="happy" /><Table y={920} />
      <Sheet x={900} y={960} s={0.7} rot={-6} />{vp > 0 && <g opacity={vp} transform="translate(1330 900)" {...S}><path d="M -110 0 L -90 -80 H 90 L 110 0 Z" fill="#b98a55" />{[-60, -16, 30, 64].map((x, i) => <circle key={x} cx={x} cy={-86 - (i % 2) * 14} r={27} fill={["#d32f2f", "#f0c23a", "#6fb452", "#d32f2f"][i]} strokeWidth={4} />)}<path d="M -110 0 L -90 -80 H 90 L 110 0 Z" fill="#b98a55" /></g>}
    </Stage>
  );
};
const land = (c: Ctx) => <Stage c={c} z0={1} z1={1.07} focus={[1100, 560]} over={<Chip text="NEAR PRESCOTT · NOVEMBER 1838" o={ramp(c.abs, c.from + 0.1)} />}><Windmill sec={c.sec} x={1330} s={1.18} /><F k="schoultz" x={820 + 40 * c.sec} y={1040} s={1.3} walk={c.sec * 7} rightArm={osc(c.sec, 1.2, 110, 135)} /><March c={c} k="hunter" n={4} x={-180} y={1050} gap={240} s={1.2} v={40} o={{ holdR: "musket", rightArm: 18 }} /></Stage>;
const hope = (c: Ctx) => {
  const b = ramp(c.abs, wf(129, "believed") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[760, 620]} over={<Tag x={960} y={92} text={b > 0.5 ? "SURE THAT CANADIANS WOULD JOIN HIM" : "NILS VON SCHOULTZ, BORN IN FINLAND"} o={ramp(c.abs, wf(128, "romantic") - 0.4)} size={40} />}>
      <Windmill sec={c.sec} x={1480} s={1.1} /><F k="schoultz" x={620} y={1070} s={1.56} rightArm={b > 0.5 ? osc(c.sec, 1.3, 90, 130) : osc(c.sec, 2, 110, 126)} holdR={b > 0.5 ? "none" : "sword"} mood={b > 0.5 ? "happy" : "stern"} /><F k="hunter" x={1120} y={1055} s={1.22} facing={-1} holdR="musket" rightArm={18} mood="calm" nod={osc(c.sec, 1.4, -4, 4)} />
      <Say c={c} x={700} y={460} at={wf(129, "Canadians") - 0.1} dx={250} lines={["ANY MINUTE NOW."]} size={42} />
    </Stage>
  );
};
const rifles = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 640]}><Windmill sec={c.sec} x={340} s={0.88} /><F k="schoultz" x={620} y={1070} s={1.36} mood="surprised" rightArm={osc(c.sec, 0.6, 40, 70)} holdR="none" /><March c={c} k="militiaCA" n={5} x={1080} y={1055} gap={225} s={1.24} v={-70} /></Stage>;
const siege = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.12} focus={[1000, 520]} over={<Big c={c} x={370} y={210} at={c.from + 0.3} text="5 DAYS" size={120} />}>
    <Windmill sec={c.sec} x={1080} s={0.94} smoke />{[180, 440].map((x, i) => <F key={x} k="militiaCA" x={x} y={1040 + i * 26} s={1.24} rightArm={80} lean={osc(c.sec, 0.7, -3, 5, i)} />)}{[0, 1].map((i) => { const q = (c.sec * 1.6 + i * 0.5) % 1; return <circle key={i} cx={620 + 330 * q} cy={790 - 170 * q * (1.2 - q)} r={9} fill={INK} opacity={q < 0.92 ? 1 : 0} />; })}
    <F k="militiaCA" x={1690} y={1060} s={1.24} facing={-1} rightArm={80} lean={osc(c.sec, 0.8, -3, 5)} />
  </Stage>
);
const Us: React.FC<{ x: number; y: number; sec: number }> = ({ x, y, sec }) => <g><Steamboat x={x} y={y} s={0.86} sec={sec} name="US NAVY" /><g transform={`translate(${x + 250} ${y - 60})`}><line y2={-240} {...S} strokeWidth={9} /><g transform="translate(4 -236)"><Cloth k="us26" h={92} /></g></g></g>;
const blocked = (c: Ctx) => {
  const b = ramp(c.abs, wf(133, "blocked") - 0.4);
  return <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text={c.abs < wf(133, "helped") - 0.2 ? "THE AMERICAN NAVY ARRIVES…" : "…TO HELP THE BRITISH"} o={ramp(c.abs, c.from + 0.3)} size={46} />}><Windmill sec={c.sec} x={330} s={0.92} /><path d="M 700 1200 Q 760 800 1100 740 Q 1500 690 1980 700 L 1980 1200 Z" fill="#4f8fb8" {...S} /><Us x={1960 - 700 * Math.min(1, ramp(c.abs, c.from, 4.2))} y={940} sec={c.sec} /><F k="hunter" x={640} y={1070} s={1.36} mood={b > 0.4 ? "worried" : "happy"} rightArm={b > 0.4 ? osc(c.sec, 1, 20, 40) : osc(c.sec, 0.7, 120, 160)} /></Stage>;
};
const hinges = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Tag x={960} y={92} text="OUT OF BULLETS" o={ramp(c.abs, c.from + 0.3)} size={48} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#a89e88" />{Array.from({ length: 40 }, (_, i) => <rect key={i} x={(i % 8) * 250 - 60 + (Math.floor(i / 8) % 2) * 120} y={Math.floor(i / 8) * 180} width={240} height={170} rx={16} fill={i % 3 ? "#b8ad96" : "#9e937c"} />)}<rect x={820} y={210} width={280} height={340} fill="#9fc0d8" {...S} strokeWidth={9} />
    <F k="hunter" x={440} y={1010} s={1.46} holdR="none" rightArm={osc(c.sec, 0.7, 60, 84)} mood="worried" /><F k="schoultz" x={1460} y={1010} s={1.46} facing={-1} holdR="none" rightArm={osc(c.sec, 1.1, 60, 84)} mood="worried" /><Table y={910} />
    <g {...S}>{[-1, 1].map((q) => { const k = popIn(c.abs, wf(134, "hinges") - 0.2); return <g key={q} transform={`translate(${760 + q * 90} 850) rotate(${q * 12}) scale(${1.15 * k})`} strokeWidth={4}><rect x={-46} y={-40} width={42} height={80} fill="#6a7078" /><rect x={4} y={-40} width={42} height={80} fill="#6a7078" /><rect x={-7} y={-46} width={14} height={92} rx={6} fill="#8a9098" />{[-25, 25].map((a) => [-22, 22].map((b) => <circle key={`${a}${b}`} cx={a} cy={b} r={5} fill={INK} stroke="none" />))}</g>; })}{Array.from({ length: 7 }, (_, i) => { const k = popIn(c.abs, wf(134, "nails") - 0.2 + i * 0.05); return <g key={i} transform={`translate(${1010 + i * 44} ${858 + (i % 2) * 14}) rotate(${-30 + i * 23}) scale(${k})`} strokeWidth={3}><path d="M -5 -44 H 5 L 3 34 L 0 48 L -3 34 Z" fill="#8a9098" /><rect x={-13} y={-52} width={26} height={10} rx={3} fill="#8a9098" /></g>; })}</g>
  </Stage>
);
const giveup = (c: Ctx) => <Stage c={c} z0={1.04} z1={1.09} focus={[1100, 560]}><Windmill sec={c.sec} x={1300} s={1.2} smoke /><F k="schoultz" x={700} y={1070} s={1.4} mood="worried" holdR="none" rightArm={150} leftArm={150} /><g transform={`translate(1000 ${640 - 40 * Math.sin(c.sec * 2)})`}><line y1={-120} y2={260} {...S} strokeWidth={10} /><path d="M 4 -116 H 190 Q 180 -60 192 6 H 4 Z" fill="#fff" {...S} /></g><F k="hunter" x={1000} y={1060} s={1.24} mood="worried" holdR="none" rightArm={96} /><F k="militiaCA" x={330} y={1060} s={1.26} /></Stage>;
const court = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Chip text="KINGSTON · LATE NOVEMBER 1838" o={ramp(c.abs, c.from + 0.1)} />}><Court /><F k="judge" x={960} y={790} s={1.12} rightArm={osc(c.sec, 1, 60, 100)} /><path d="M 530 530 H 1390 V 580 H 530 Z" fill="#a8693c" {...S} /><rect x={560} y={580} width={800} height={300} fill="#7a4a28" {...S} />{[640, 850, 1060].map((x) => <rect key={x} x={x} y={620} width={170} height={210} rx={8} fill="#8a5a34" {...S} strokeWidth={4} />)}<F k="schoultz" x={560} y={1070} s={1.42} holdR="none" rightArm={osc(c.sec, 1.6, 20, 36)} mood="stern" /><F k="militiaCA" x={230} y={1060} s={1.24} /><g><ellipse cx={1620} cy={1040} rx={120} ry={16} fill="#ffd67a" opacity={0.5 + 0.3 * Math.sin(c.sec * 5)} /><text x={1620} y={960} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={330} fill="#f7e8c6" stroke={INK} strokeWidth={6} opacity={ramp(c.abs, wf(136, "lawyer") - 0.8)}>?</text></g></Stage>;
const young = (c: Ctx) => <Stage c={c} z0={1.05} z1={1.15} focus={[960, 640]} over={<Tag x={960} y={92} text={c.abs < wf(138, "twenty") - 0.2 ? "THE YOUNG MAN FROM THE BEGINNING" : c.abs < wf(138, "hopeless") - 0.4 ? "23 YEARS OLD" : "TAKES HOPELESS CASES"} o={ramp(c.abs, c.from + 0.3)} size={46} />}><Town sec={c.sec} snow /><F k="macYoung" x={Math.min(960, 620 + 230 * c.sec)} y={1075} s={1.62} walk={c.sec < 1.48 ? c.sec * 8 : undefined} rightArm={osc(c.sec, 1.5, 54, 84)} mood={c.abs > wf(138, "hopeless") ? "happy" : "worried"} /></Stage>;
const Cell: React.FC = () => <g><rect x={-60} y={-60} width={2040} height={1200} fill="#5f6474" />{Array.from({ length: 40 }, (_, i) => <rect key={i} x={(i % 8) * 250 - 60 + (Math.floor(i / 8) % 2) * 120} y={Math.floor(i / 8) * 180} width={240} height={170} rx={10} fill={i % 3 ? "#6b7082" : "#575c6c"} />)}<g {...S}><rect x={820} y={130} width={280} height={230} fill="#bcd6ea" strokeWidth={9} />{[890, 960, 1030].map((x) => <path key={x} d={`M ${x} 134 V 356`} strokeWidth={13} stroke="#2a2a30" />)}</g><rect x={-60} y={900} width={2040} height={300} fill="#4a4438" {...S} /></g>;
const advice = (c: Ctx) => {
  const no = ramp(c.abs, wf(139, "did") - 0.2);
  return <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<Tag x={960} y={74} text={no > 0.5 ? "HE PLEADED GUILTY" : "ADVICE: DO NOT PLEAD GUILTY"} o={ramp(c.abs, c.from + 0.3)} size={42} />}><Cell /><F k="macYoung" x={590} y={1070} s={1.5} rightArm={osc(c.sec, 0.9, 60, 110)} mood="worried" /><F k="schoultz" x={1330} y={1070} s={1.5} facing={-1} holdR="none" mood={no > 0.5 ? "stern" : "calm"} rightArm={no > 0.5 ? 150 : 30} nod={no > 0.5 ? osc(c.sec, 0.8, -7, 7) : 0} /></Stage>;
};
const speech = (c: Ctx) => {
  const L: [string, string][] = [["complete", "A MISUNDERSTANDING"], ["guilty", "GUILTY ALL THE SAME"], ["pay", "HE SHOULD PAY FOR IT"]];
  return <Stage c={c} z0={1} z1={1.08} focus={[760, 640]}><Court /><F k="schoultz" x={620} y={1075} s={1.6} holdR="none" rightArm={osc(c.sec, 1.8, 40, 90)} mood="stern" /><F k="macYoung" x={200} y={1060} s={1.26} mood="worried" rightArm={30} /><F k="judge" x={1730} y={1060} s={1.3} facing={-1} rightArm={osc(c.sec, 2, 30, 50)} nod={osc(c.sec, 2, 0, 6)} />{L.map(([w, t], i) => <Tag key={t} x={1230} y={400 + i * 110} text={t} o={ramp(c.abs, wf(140, w) - 0.2)} size={42} />)}</Stage>;
};
const will = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={74} text="MONEY FOR THE WIDOWS OF HIS ENEMIES" o={ramp(c.abs, wf(141, "widows") - 0.4)} size={40} />}><Cell /><F k="schoultz" x={620} y={1010} s={1.5} holdR="pen" rightArm={osc(c.sec, 0.7, 52, 66)} nod={7} mood="worried" /><Table y={910} /><path d="M 740 960 L 800 880 L 1130 880 L 1120 960 Z" fill="#fdf6e2" {...S} /><path d="M 830 900 H 1090 M 816 922 H 1080 M 800 942 H 980" stroke="#24407a" strokeWidth={4} /><Candle x={1440} y={890} sec={c.sec} s={0.9} /></Stage>;
const fortP = memorial("DECEMBER 8, 1838", "Nils von Schoultz, hanged at Kingston");
const sentence = (c: Ctx) => {
  const L = ["A COMPLETE", "MISUNDERSTANDING", "OF WHAT ITS PEOPLE", "WANTED"], a = [wf(143, "complete"), wf(143, "misunderstanding"), wf(143, "its"), wf(143, "wanted")];
  return <Stage c={c} z0={1} z1={1.05} focus={[960, 500]}><rect x={-60} y={-60} width={2040} height={1200} fill="#7a4c2a" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -60 ${i * 140 + 20} H 1980`} stroke="#6a3f20" strokeWidth={6} />)}<g transform="rotate(-1.5 860 540)"><rect x={250} y={130} width={1200} height={800} fill="#fdf6e2" {...S} />{L.map((l, i) => <text key={l} x={850} y={300 + i * 140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={98} fill={P.crimson} opacity={ramp(c.abs, a[i] - 0.15, 0.25)}>{l}</text>)}<text x={850} y={860} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={36} fill="#6b5536" opacity={ramp(c.abs, a[3])}>von Schoultz’s explanation, in our words</text></g>{ramp(c.abs, wf(144, "Keep") - 0.2) > 0 && <g transform={`translate(1330 150) scale(${popIn(c.abs, wf(144, "Keep") - 0.2)})`} {...S}><circle r={40} fill="#d32f2f" /><circle cx={-10} cy={-12} r={12} fill="#ff8a80" stroke="none" /></g>}</Stage>;
};
const office = (c: Ctx) => {
  const p = ramp(c.abs, wf(145, "politics") - 0.5);
  return <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={92} text={p > 0.05 ? "AND THEN: POLITICS" : "CASE LOST"} o={p > 0.05 ? p : ramp(c.abs, c.from + 0.3)} size={50} />}><Room c="#4a5a6a" c2="#546678" win /><g {...S}>{[0, 1, 2].map((r) => <g key={r}><rect x={720} y={250 + r * 130} width={480} height={18} fill="#6a4426" />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={730 + i * 42} y={158 + r * 130 + (i % 3) * 8} width={36} height={92 - (i % 3) * 8} fill={["#8a2a2a", "#2a4a6a", "#5a6a3a", "#a8793a"][(i + r) % 4]} strokeWidth={3} />)}</g>)}</g><F k="macYoung" x={680} y={1010} s={1.5} holdR={p > 0.5 ? "none" : "papers"} rightArm={p > 0.5 ? osc(c.sec, 0.8, 100, 140) : osc(c.sec, 1.6, 40, 56)} mood={p > 0.5 ? "smug" : "worried"} /><Table y={910} /><Sheet x={1180} y={950} s={0.8} rot={8} /></Stage>;
};
const macP = (c: Ctx) => <Photo c={c} n="macdonald.jpg" cap="JOHN ALEXANDER MACDONALD" sub="photographed later in life" w={700} h={850} focus={[0.5, 0.25]} zoom={1.12} />;
void Water;

export const c4: Shot[] = [
  { b: 110, kind: "draw", note: "A president, a congressman and a soldier, each crossed out", draw: none, sfx: [[0.25, "stamp"], [0.5, "stamp"], [0.75, "stamp"]] },
  { b: 111, kind: "draw", note: "Eyes behind a door ask for the PASSWORD", draw: password, sfx: [[0.2, "card"]] },
  { b: 112, kind: "draw", note: "Three angry colonists; the governor covers his ears", draw: deaf, sfx: [[0.6, "card"]] },
  { b: 113, kind: "draw", note: "The rebel leaders run for the American flag in the snow", draw: flee },
  { b: 114, kind: "draw", note: "A rebel leader on a crate speaks to an American crowd", draw: crowd, sfx: [[0.4, "card"]] },
  { b: 115, kind: "draw", note: "Canadian militia row over the Niagara at night", draw: rowNight, sfx: [[0.05, "sea"]] },
  { b: 116, kind: "draw", note: "Archive: print of the burning Caroline; host", draw: carP, sfx: [[0.03, "archive"]] },
  { b: 117, kind: "draw", note: "The burning steamboat drifts toward the Falls", draw: carB, sfx: [[0.05, "boom"]] },
  { b: 118, kind: "draw", note: "A candle: Amos Durfee", draw: memorial("AMOS DURFEE", "killed December 29, 1837") },
  { b: 119, kind: "draw", note: "Men line up at a dark door: THE HUNTERS' LODGE", draw: club, sfx: [[0.5, "card"]] },
  { b: 121, kind: "draw", note: "Four badges: Snowshoe, Beaver, Grand Hunter, Patriot Hunter", draw: ranks, sfx: [[0.6, "pin"], [0.7, "pin"], [0.8, "pin"], [0.9, "pin"]] },
  { b: 122, kind: "draw", note: "Cleveland: a justice of the peace is president, a grocer is vice president", draw: cleveland, sfx: [[0.55, "card"], [0.8, "card"]] },
  { b: 125, kind: "card", note: "Number card: 0 voters asked; host", host: "r", mood: "smug", body: { num: "0", still: true, caption: "Canadian voters asked" } },
  { b: 126, kind: "map", map: "east", note: "Map 1838: an arrow over the Saint Lawrence to Prescott", c0: [-75.8, 44.2], z0: 3.0, c1: [-75.6, 44.6], z1: 4.4, date: "November 1838", layers: [reg("us1812", US), ...COL1791(CA), { arrow: [[-75.2, 44.2], [-75.35, 44.5], [-75.5, 44.71]], color: "#4f8fff", w: 14, t: wf(126, "they") }, { city: PL.prescott, label: "Prescott", dx: -170, dy: -20, t: wf(127, "Prescott") - 0.8 }, { city: PL.kingston, label: "Kingston", dx: 20, dy: 40, at: 0.1 }] },
  { b: 127, w: 6, kind: "draw", note: "The Hunters march to the stone windmill", draw: land },
  { b: 128, kind: "draw", note: "Nils von Schoultz waits for Canadians to join him", draw: hope, sfx: [[0.25, "card"], [0.8, "card"]] },
  { b: 130, kind: "draw", note: "Canadian militia arrive, with rifles", draw: rifles },
  { b: 131, kind: "draw", note: "Five days of siege at the windmill", draw: siege, sfx: [[0.1, "boom"]] },
  { b: 132, kind: "draw", note: "A US Navy steamer closes the river behind them", draw: blocked, sfx: [[0.05, "sea"], [0.55, "card"]] },
  { b: 134, kind: "draw", note: "Door hinges and nails on the table instead of bullets", draw: hinges, sfx: [[0.55, "pin"], [0.8, "pin"]] },
  { b: 135, kind: "draw", note: "The white flag at the windmill", draw: giveup },
  { b: 136, kind: "draw", note: "A courtroom in Kingston; the lawyer's place is empty", draw: court, sfx: [[0.8, "card"]] },
  { b: 137, kind: "draw", note: "The young lawyer walks up the street", draw: young, sfx: [[0.4, "card"]] },
  { b: 138, w: 11, kind: "draw", note: "In the cell: advice not to plead guilty; he does it anyway", draw: advice, sfx: [[0.7, "stamp"]] },
  { b: 140, kind: "draw", note: "Von Schoultz speaks in court", draw: speech, sfx: [[0.4, "card"], [0.7, "card"], [0.9, "card"]] },
  { b: 141, kind: "draw", note: "He writes his will by candlelight", draw: will },
  { b: 142, kind: "draw", note: "A candle: December 8, 1838", draw: fortP },
  { b: 143, kind: "draw", note: "The sentence on a sheet of paper, pinned", draw: sentence, sfx: [[0.6, "pin"]] },
  { b: 145, kind: "draw", note: "The lawyer's office: case lost, then politics", draw: office, sfx: [[0.8, "card"]] },
  { b: 146, kind: "close", note: "Host close-up: REMEMBER HIM", heading: "28 YEARS LATER…", mood: "smug" },
  { b: 147, kind: "draw", note: "Archive: John A. Macdonald; host", draw: macP, sfx: [[0.03, "archive"]] },
];
