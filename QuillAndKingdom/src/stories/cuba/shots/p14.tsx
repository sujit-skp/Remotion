// Part 14 (32:30–35:00) = chapter 13 "The Lights Go Out", January–December 2026: every claim carries the name of who said it (b422–b453).
import type { Ctx, Shot } from "../../../kit/film";
import { Blackout, Chip, Cloth, Cloud, Desk, Drone, F, Fence, Glow, INK, Island, Lectern, LittleHavana, Narrator, P, Photo, Port, S, Stage, TITLE, Tag, Water, lerp, osc, popIn, ramp, wf } from "../draw";
import { Room, Table } from "./p2";

const Paper: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; head: string; lines: string[]; o?: number; color?: string; size?: number }> = ({ x, y, w = 620, h = 520, rot = 0, head, lines, o = 1, color = P.crimson, size = 46 }) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-w / 2 + 12} y={-h / 2 + 16} width={w} height={h} rx={10} fill="#000" opacity={0.2} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#fdf6e2" {...S} strokeWidth={7} /><rect x={-w / 2} y={-h / 2} width={w} height={92} rx={10} fill={INK} /><text y={-h / 2 + 62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill="#fdf6e2">{head}</text>
    {lines.map((l, i) => <text key={l} y={-h / 2 + 190 + i * size * 1.5} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={i % 2 ? INK : color}>{l}</text>)}</g>
);

const thirtyTwo = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={92} text="CUBA SAYS: 32 OF ITS MEN KILLED" o={ramp(c.abs, wf(422, "thirty") - 0.3)} size={44} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4a5a7a" /><rect x={-60} y={860} width={2040} height={340} fill="#7a8494" {...S} />
    <g transform="translate(960 250)"><path d="M 0 0 V 640" {...S} strokeWidth={14} /><g transform="translate(0 170)"><Cloth k="cu" h={170} /></g></g>
    {[330, 620].map((x, i) => <F key={x} k="raul" x={x} y={1085} s={1.36} coat="#6a7a4a" hair="none" hat="peaked" hatColor="#6a7a4a" mood="stern" rightArm={150 + i} />)}<F k="campesina" x={1480} y={1085} s={1.34} facing={-1} holdR="none" mood="worried" nod={8} rightArm={16} />
  </Stage>
);
const tap = (c: Ctx) => {
  const k = ramp(c.abs, wf(423, "stopped") - 0.4, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={92} text="VENEZUELA’S OIL: STOPPED" o={k} size={48} />}>
      <Room c="#6a5a3a" c2="#766646" /><g {...S}><path d="M -60 330 H 960 Q 1060 330 1060 430 V 520 H 960 V 460 Q 960 440 940 440 H -60 Z" fill="#8a94a4" /><rect x={760} y={290} width={60} height={190} fill="#6a7484" /><g transform={`translate(790 290) rotate(${90 * k})`}><path d="M 0 0 V -60" strokeWidth={18} /><rect x={-110} y={-90} width={220} height={36} rx={18} fill={P.crimson} /></g></g>
      <rect x={985} y={520} width={52} height={330 * (1 - k)} fill="#1f1a1a" /><g transform="translate(1010 1010)" {...S}><rect x={-130} y={-220} width={260} height={220} rx={16} fill="#b8332a" /><path d="M -130 -150 H 130 M -130 -70 H 130" /></g>
      <F k="supporter" x={1500} y={1085} s={1.42} facing={-1} mood="worried" rightArm={osc(c.sec, 1, 60, 100)} leftArm={osc(c.sec, 1.1, 30, 60)} />
    </Stage>
  );
};
const order = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="JANUARY 2026" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1290} y={210} text="CUBA: “AN UNUSUAL AND" o={ramp(c.abs, wf(424, "unusual") - 0.3)} size={42} /><Tag x={1290} y={310} text="EXTRAORDINARY THREAT”" o={ramp(c.abs, wf(424, "extraordinary") - 0.3)} size={42} /><Tag x={1290} y={450} text="SEND IT OIL? PAY A TARIFF" o={ramp(c.abs, wf(425, "tariffs") - 0.3)} size={40} dark={false} /></>}>
    <Room c="#2b5aa0" c2="#2f62ac" /><g transform="translate(130 190)"><Cloth k="us" h={160} /></g><F k="trump" x={560} y={1050} s={1.48} holdR="pen" rightArm={osc(c.sec, 0.6, 52, 64)} leftArm={28} nod={4} /><Table y={880} /><path d="M 620 922 L 660 866 L 960 866 L 930 922 Z" fill="#fdf6e2" {...S} />
  </Stage>
);
const everyone = (c: Ctx) => {
  const a = ramp(c.abs, wf(426, "stopped") - 0.4), b = ramp(c.abs, wf(427, "everybody") - 0.8, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 560]} over={<><Tag x={480} y={92} text="THE EMBARGO: AMERICANS" o={a} size={38} /><Tag x={1330} y={92} text="THE NEW ORDER: EVERYBODY ELSE" o={b} size={36} /><Narrator c={c} mood="surprised" /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f8fa8" /><Island x={800} y={620} s={1.05} />
      <g opacity={a} stroke={P.crimson} strokeWidth={26} strokeLinecap="round"><path d="M 420 330 H 1180" strokeDasharray="60 44" /></g>
      <ellipse cx={800} cy={620} rx={660} ry={330} fill="none" stroke={P.crimson} strokeWidth={26} strokeLinecap="round" strokeDasharray="3200" strokeDashoffset={3200 * (1 - b)} />
    </Stage>
  );
};
const talks = (c: Ctx) => <Photo c={c} n="canel.jpg" cap="PRESIDENT DÍAZ-CANEL CONFIRMS TALKS" sub="March 2026 · photographed in July 2025" w={800} h={830} focus={[0.5, 0.3]} zoom={1.12} mood="surprised" />;
const cia = (c: Ctx) => {
  const k = ramp(c.sec, 2.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={410} y={92} text="MAY: THE HEAD OF THE CIA" o={ramp(c.abs, wf(430, "head") - 0.2)} size={34} /><Tag x={1400} y={92} text="REPORTED: A DEAL, FOR BIG CHANGES" o={ramp(c.abs, wf(431, "deal") - 0.4)} size={31} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={300} y={240} /><rect x={-60} y={800} width={2040} height={400} fill="#a5a9b2" {...S} /><path d="M -60 960 H 1980" stroke="#fdf6e2" strokeWidth={10} strokeDasharray="90 60" />
      <g transform={`translate(${lerp(-600, 520, k)} ${lerp(420, 640, k)})`} {...S}><path d="M -420 -30 Q -390 -78 -300 -78 H 260 Q 380 -72 430 0 Q 380 52 260 60 H -300 Q -400 50 -420 -30 Z" fill="#fbfaf6" /><path d="M -390 -50 L -460 -220 H -360 L -240 -78 Z" fill="#26508f" />{[-200, -120, -40, 40, 120, 200].map((x) => <circle key={x} cx={x} cy={-20} r={17} fill="#9fd4ee" strokeWidth={4} />)}<circle cx={-180} cy={92} r={30} fill="#2a2a30" /><circle cx={240} cy={92} r={30} fill="#2a2a30" /></g>
      <F k="washington" x={1160} y={1085} s={1.42} beard="none" hair="parted" hairColor="#6a6a70" coat="#26304a" glasses mood="stern" holdR="suitcase" rightArm={18} /><F k="canel" x={1560} y={1085} s={1.42} facing={-1} rightArm={osc(c.sec, 1.2, 60, 90)} />
    </Stage>
  );
};
const dark = (c: Ctx) => {
  const h = ramp(c.abs, wf(433, "hospitals") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={640} y={92} text="CUBA’S ENERGY MINISTRY: NO OIL, NO DIESEL" o={ramp(c.abs, wf(432, "run") - 0.3)} size={34} /><Tag x={400} y={190} text="NYT: PEOPLE HAVE DIED" o={ramp(c.abs, wf(433, "died") - 0.5)} size={36} /></>}>
      <Blackout lamp={110} /><g transform="translate(1330 800)" {...S}><rect x={-330} y={-430} width={660} height={430} fill="#46567e" />{[0, 1].map((r) => [0, 1, 2, 3, 4].map((q) => <rect key={`${r}${q}`} x={-290 + q * 122} y={-300 + r * 110} width={88} height={72} fill={h > 0.5 && r === 1 && q === 2 ? "#ffd97a" : "#1f2a4a"} strokeWidth={4} />))}<rect x={-60} y={-420} width={120} height={100} fill="#fdf6e2" /><path d="M -14 -406 H 14 V -384 H 36 V -356 H 14 V -334 H -14 V -356 H -36 V -384 H -14 Z" fill={P.crimson} strokeWidth={4} /></g>
      <Glow x={560} y={900} r={300} /><F k="mother" x={480} y={1085} s={1.44} rightArm={osc(c.sec, 1.6, 54, 68)} /><F k="doctor" x={920} y={1085} s={1.4} mood="worried" rightArm={osc(c.sec, 1.2, 60, 90)} leftArm={osc(c.sec, 1.3, 30, 60)} />
    </Stage>
  );
};
const unsealed = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Chip text="MIAMI · 20 MAY 2026" o={ramp(c.abs, wf(434, "May") - 0.2)} />}>
    <Room c="#5a4a3a" c2="#665646" /><g transform="translate(130 210)"><Cloth k="us" h={130} /></g><F k="congressman" x={500} y={1080} s={1.46} coat="#26304a" holdR="none" beard="none" hair="parted" hairColor="#4a3524" mood="stern" rightArm={osc(c.sec, 1.1, 80, 104)} />
    <Paper x={1270} y={540} w={860} h={680} rot={1.5} head="UNITED STATES GRAND JURY" lines={["MURDER CHARGES", "THE TWO SMALL PLANES", "OF 1996"]} o={ramp(c.abs, wf(435, "unsealed") - 0.4)} size={54} />
  </Stage>
);
const charged = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[880, 600]} over={<><Tag x={620} y={92} text="THE MAN CHARGED: RAÚL CASTRO" o={ramp(c.abs, wf(436, "Raúl") - 0.4)} size={40} /><Tag x={1490} y={92} text="ALMOST 95" o={ramp(c.abs, wf(437, "ninety") - 0.4)} size={46} /></>}>
    <Room c="#3a4a5a" c2="#445666" /><g transform="translate(1340 190)"><Cloth k="cu" h={150} /></g><F k="raulOld" x={820} y={1080} s={1.6} rightArm={osc(c.sec, 2.2, 22, 28)} leftArm={osc(c.sec, 2, 14, 24)} />
  </Stage>
);
const twoViews = (c: Ctx) => {
  const b = ramp(c.abs, wf(439, "Havana") - 0.3, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<><Tag x={480} y={92} text="MIAMI: JUSTICE, AT LAST" o={ramp(c.abs, wf(438, "justice") - 0.4)} size={40} /><Tag x={1440} y={92} text="HAVANA: A PRETEXT" o={b} size={42} /></>}>
      <LittleHavana /><F k="miami" x={300} y={1085} s={1.4} mood="worried" rightArm={22} /><F k="campesina" x={640} y={1085} s={1.34} holdR="none" hair="bun" mood="worried" nod={6} rightArm={osc(c.sec, 1.6, 120, 136)} />
      <g opacity={0.15 + 0.85 * b}><rect x={960} y={-60} width={1020} height={1200} fill="#7a3a3a" {...S} /><rect x={960} y={900} width={1020} height={300} fill="#7a4a34" {...S} /><g transform="translate(1050 200)"><Cloth k="cu" h={130} /></g><F k="canel" x={1480} y={1050} s={1.46} facing={-1} mood="angry" rightArm={osc(c.sec, 0.9, 80, 130)} /><Lectern x={1480} y={1205} c="#8a5a34" label="CUBA" /></g>
    </Stage>
  );
};
const predicts = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={1330} y={300} text="SEPTEMBER: IT WILL FALL" o={ramp(c.abs, wf(440, "September") - 0.1)} size={44} /><Tag x={1330} y={430} text="DECEMBER: FREEDOM, SOON" o={ramp(c.abs, wf(441, "December") - 0.1)} size={44} /><text x={1330} y={540} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={34} fill="#fdf6e2" opacity={ramp(c.abs, wf(440, "September") + 0.2)}>President Trump’s predictions, in short</text></>}>
    <Room c="#2b5aa0" c2="#2f62ac" /><g transform="translate(130 200)"><Cloth k="us" h={160} /></g><F k="trump" x={560} y={1050} s={1.5} rightArm={osc(c.sec, 0.9, 90, 135)} leftArm={osc(c.sec, 1.3, 40, 64)} /><Lectern x={560} y={1210} c="#26304a" label="USA" />
  </Stage>
);
const wayOut = (c: Ctx) => {
  const k = ramp(c.abs, wf(442, "way") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1200, 620]} over={<Tag x={960} y={92} text="NYT: EXILE OFFERED, IN TURKEY" o={ramp(c.abs, wf(442, "exile") - 0.4)} size={42} />}>
      <Room c="#4a4a6a" c2="#545476" /><g transform="translate(1440 900)" {...S}><rect x={-190} y={-600} width={380} height={600} fill="#ffe28a" /><path d={`M -190 -600 L ${lerp(190, -60, k)} ${lerp(-600, -640, k)} V ${lerp(0, 50, k)} L -190 0 Z`} fill="#8a5a32" /><rect x={-150} y={-740} width={300} height={90} rx={10} fill="#fdf6e2" /><text y={-678} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={P.crimson} stroke="none">EXIT</text></g>
      <F k="raul" holdR="none" x={420} y={1085} s={1.42} coat="#6a7a4a" hair="western" hairColor="#b9b4aa" mood="worried" rightArm={osc(c.sec, 1.3, 40, 70)} /><F k="canel" x={860} y={1085} s={1.42} mood="worried" rightArm={osc(c.sec, 1.4, 60, 90)} />
    </Stage>
  );
};
const Warship: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><path d="M -420 -70 L -360 60 H 340 L 460 -90 L 250 -70 Z" fill="#8a96a6" /><path d="M -200 -70 V -150 H -60 V -210 H 90 V -140 H 170 V -70 Z" fill="#a5b0be" /><path d="M 20 -210 V -350 M -20 -300 H 60 M -8 -260 H 48" fill="none" strokeWidth={10} /><rect x={-160} y={-215} width={60} height={65} fill="#6a7686" /><path d="M 220 -72 V -112 H 290 V -72 Z M 288 -100 L 372 -120" fill="#6a7686" strokeWidth={9} />{[-30, 20, 70].map((q) => <rect key={q} x={q - 14} y={-188} width={30} height={24} fill="#dff0f8" strokeWidth={4} />)}</g>
);
const closer = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1200, 680]} over={<><Tag x={480} y={70} text="WARSHIPS CLOSER" o={ramp(c.abs, wf(443, "ships") - 0.2)} size={42} /><Tag x={1370} y={70} text="TROOPS TRAIN NEAR GUANTÁNAMO BAY" o={ramp(c.abs, wf(443, "Troops") - 0.2)} size={36} /></>}>
    <Fence />{[1260, 1500, 1740].map((x, i) => <F key={x} k="marine" x={x} y={1090} s={1.24} hat="steel" hatColor="#7a7a50" coat="#8a8a5a" facing={-1} walk={c.sec * 5 + i} rightArm={20} />)}
    <g opacity={1 - ramp(c.abs, wf(443, "Troops") - 0.35)}><rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={300} y={260} /><Cloud x={1560} y={300} /><Water y={640} /><Warship x={1330 - 40 * c.t} y={690} s={0.8} /><Warship x={640 - 60 * c.t} y={850} s={1.15} /></g>
  </Stage>
);
const board = (c: Ctx) => {
  const n = ramp(c.abs, wf(445, "three") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Tag x={480} y={92} text="OFFICIALS: ATTACK DRONES" o={ramp(c.abs, wf(444, "drones") - 0.2)} size={40} /><Tag x={1430} y={92} text="EARLIER REPORTS: ABOUT 300" o={n} size={38} /></>}>
      <Room c="#3a4a5a" c2="#445666" /><F k="usOfficer" x={380} y={1080} s={1.46} beard="none" holdR="none" rightArm={osc(c.sec, 1, 80, 110)} />
      <rect x={760} y={190} width={1040} height={680} rx={16} fill="#18395a" {...S} strokeWidth={9} />{Array.from({ length: 24 }, (_, i) => { const k = popIn(c.abs, wf(444, "secretly") - 0.2 + i * 0.06); return k > 0 ? <Drone key={i} x={860 + (i % 6) * 168} y={290 + Math.floor(i / 6) * 160} s={0.62 * k} rot={-20} /> : null; })}
    </Stage>
  );
};
const tank = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[760, 560]} over={<Narrator c={c} mood="smug" />}>
    <Desk><Paper x={780} y={540} w={1120} h={680} rot={-1.5} head="AN AMERICAN THINK TANK · JUNE 2026" lines={["THE REPORTED NUMBERS:", "FAR BELOW WHAT IT TAKES", "TO THREATEN", "THE US MAINLAND"]} o={ramp(c.abs, wf(446, "think") - 0.5)} size={64} color="#26508f" /></Desk>
  </Stage>
);
const assess = (c: Ctx) => {
  const m = ramp(c.abs, wf(447, "migration") - 0.3), n = ramp(c.abs, wf(447, "drones") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[760, 560]} over={<><Tag x={780} y={1010} text="ACCORDING TO NBC NEWS" o={ramp(c.abs, wf(447, "NBC") - 0.2)} size={36} /><Narrator c={c} mood="surprised" /></>}>
      <Desk><g transform="translate(780 500) rotate(1)"><rect x={-560} y={-370} width={1120} height={740} rx={12} fill="#fdf6e2" {...S} strokeWidth={8} /><rect x={-560} y={-370} width={1120} height={110} rx={12} fill="#26304a" /><text y={-296} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill="#fdf6e2">2026 US THREAT ASSESSMENT: CUBA</text>
        {([["MIGRATION", m, true], ["DRONES", n, false], ["MISSILES", n, false]] as [string, number, boolean][]).map(([t, o, ok], i) => <g key={t} transform={`translate(-430 ${-130 + i * 160})`}><rect x={0} y={-50} width={90} height={90} rx={10} fill="#fff" {...S} /><g opacity={o}>{ok ? <path d="M 16 0 L 40 26 L 84 -46" fill="none" stroke="#2f7a55" strokeWidth={18} strokeLinecap="round" /> : <path d="M 45 -5 M 20 -5 H 70" stroke={P.crimson} strokeWidth={18} strokeLinecap="round" />}</g><text x={140} y={20} fontFamily={TITLE} fontWeight={900} fontSize={62} fill={INK}>{t}</text><text x={910} y={16} textAnchor="end" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={ok ? "#2f7a55" : P.crimson} opacity={o}>{ok ? "MENTIONED" : "NOT MENTIONED"}</text></g>)}</g></Desk>
    </Stage>
  );
};
const monday = (c: Ctx) => <Stage c={c} z0={1.02} z1={1.1} focus={[960, 640]} over={<Tag x={960} y={92} text="MONDAY, 28 DECEMBER 2026" o={ramp(c.abs, wf(448, "last") - 0.2)} size={46} />}><Port /></Stage>;
const Clock: React.FC<{ x: number; y: number; h: number; m: number; r?: number }> = ({ x, y, h, m, r = 220 }) => (
  <g transform={`translate(${x} ${y})`} {...S}><circle r={r} fill="#fdf6e2" strokeWidth={14} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M 0 ${-r + 22} V ${-r + 52}`} strokeWidth={9} />)}<path transform={`rotate(${(h + m / 60) * 30})`} d={`M 0 14 V ${-r * 0.5}`} strokeWidth={20} /><path transform={`rotate(${m * 6})`} d={`M 0 20 V ${-r * 0.74}`} strokeWidth={12} /><circle r={16} fill={P.crimson} /></g>
);
const clocks = (c: Ctx) => {
  const a = ramp(c.abs, wf(451, "CBS") - 0.2), b = ramp(c.abs, wf(452, "America") - 0.1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<><Tag x={860} y={92} text="EVEN THE TIME IS NOT SETTLED" o={ramp(c.abs, wf(450, "time") - 0.2)} size={44} /><Narrator c={c} mood="surprised" /></>}>
      <Room c="#26304a" c2="#2e3a58" floor="#3a2a2a" />
      <g opacity={a}><Clock x={460} y={470} h={2} m={0} /><Tag x={460} y={790} text="CBS NEWS: ABOUT 2 A.M." size={30} /></g><g opacity={b}><Clock x={1160} y={470} h={2} m={56} /><Tag x={1160} y={790} text="GENERAL CAINE: JUST BEFORE 3" size={30} /></g>
    </Stage>
  );
};
export { Paper };

export const p14: Shot[] = [
  { b: 422, kind: "draw", note: "Cuba's flag at half mast, two officers salute; CUBA SAYS: 32 OF ITS MEN KILLED", draw: thirtyTwo, sfx: [[0.4, "card"]] },
  { b: 423, kind: "draw", note: "An oil pipe is shut: VENEZUELA'S OIL: STOPPED", draw: tap, sfx: [[0.7, "stamp"]] },
  { b: 424, kind: "draw", note: "Trump signs the January order; “AN UNUSUAL AND EXTRAORDINARY THREAT”; tariffs", draw: order, sfx: [[0.3, "card"], [0.7, "card"]] },
  { b: 426, kind: "draw", note: "A red line north of Cuba, then a ring all around it; host", draw: everyone, sfx: [[0.3, "card"], [0.8, "stamp"]] },
  { b: 428, kind: "close", note: "Host close-up: NO FRIEND, NO OIL", heading: "NO FRIEND, NO OIL", mood: "surprised" },
  { b: 429, kind: "draw", note: "Archive: Díaz-Canel; talks confirmed; host", draw: talks, sfx: [[0.02, "archive"]] },
  { b: 430, kind: "draw", note: "The head of the CIA steps off a plane in Havana", draw: cia, sfx: [[0.15, "card"], [0.75, "card"]] },
  { b: 432, kind: "draw", note: "A blacked-out hospital, a doctor and a mother with a lantern; who reported what", draw: dark, sfx: [[0.35, "card"], [0.85, "card"]] },
  { b: 434, kind: "draw", note: "Miami prosecutors unseal murder charges over the two planes", draw: unsealed, sfx: [[0.1, "card"], [0.5, "paper"]] },
  { b: 436, kind: "draw", note: "Raúl Castro with his cane: THE MAN CHARGED; ALMOST 95", draw: charged, sfx: [[0.3, "stamp"], [0.75, "card"]] },
  { b: 438, kind: "draw", note: "Little Havana remembers, Havana protests: JUSTICE / A PRETEXT", draw: twoViews, sfx: [[0.5, "card"], [0.75, "card"]] },
  { b: 440, kind: "draw", note: "Trump at the lectern: his September and December predictions", draw: predicts, sfx: [[0.1, "card"], [0.6, "card"]] },
  { b: 442, kind: "draw", note: "Two leaders look at a door marked EXIT; exile in Turkey, reported by the New York Times", draw: wayOut, sfx: [[0.6, "card"]] },
  { b: 443, kind: "draw", note: "American troops train beside the Guantánamo fence", draw: closer, sfx: [[0.1, "card"], [0.4, "card"]] },
  { b: 444, kind: "draw", note: "An officer shows a screen filling with drones; ABOUT 300", draw: board, sfx: [[0.1, "card"], [0.75, "card"]] },
  { b: 446, kind: "draw", note: "A think-tank paper on the desk: far below what it takes; host", draw: tank, sfx: [[0.15, "paper"]] },
  { b: 447, kind: "draw", note: "The 2026 threat assessment: migration mentioned, drones and missiles not; host", draw: assess, sfx: [[0.05, "paper"], [0.65, "card"], [0.85, "card"]] },
  { b: 448, kind: "draw", note: "The quiet port at night; MONDAY, 28 DECEMBER 2026", draw: monday, sfx: [[0.05, "sea"], [0.2, "card"]] },
  { b: 450, kind: "draw", note: "Two clocks: CBS about 2 a.m., Caine just before 3; host", draw: clocks, sfx: [[0.35, "card"], [0.65, "card"]] },
  { b: 453, kind: "close", note: "Host close-up: THOSE TWO DO NOT MATCH", heading: "THOSE TWO DO NOT MATCH", mood: "surprised" },
];
