// Part 20 (47:30–50:00): chapter 6 — the end in Nanjing (told, not shown), Zeng's report, Li Xiucheng's last act and
// confession, the boy king, Hong's body and the cannon story, the final ledger, the ruined delta (beats 360–373).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  CJK, Chip, Desk, Fig, Flames, Horse, INK, Karst, Panel, Paddies, Stage, Stamp, Tag, lerp, look, osc, ramp, wf, Seat,
} from "../draw";

const ZENG = look("zeng");
const LI = look("li");
const BOY = look("tianguifu");
const XIANG = (i: number) => ({ ...look("xiangSoldier"), coat: i % 2 ? "#2f63b0" : "#3a70c0" });
const CIV = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#8a6a4a", "#5a8a6a"][i % 3] });

const Ruins: React.FC<{ sec: number; g?: number; smoke?: boolean }> = ({ sec, g = 860, smoke = true }) => (
  <g>
    <rect width={1920} height={1080} fill="#5a5050" />
    {[120, 460, 820, 1180, 1540, 1860].map((x, i) => (
      <path key={x} d={`M ${x - 150} ${g} L ${x - 150} ${g - 260 - (i % 2) * 60} L ${x - 60} ${g - 300 - (i % 3) * 40} L ${x + 20} ${g - 220} L ${x + 150} ${g - 280 + (i % 2) * 40} L ${x + 150} ${g} Z`} fill="#3a3232" stroke={INK} strokeWidth={4} />
    ))}
    {smoke && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={(i * 340 + sec * 15) % 1920} cy={lerp(520, 120, ((sec * 0.12 + i * 0.2) % 1))} r={130} fill="#777" opacity={0.4} />)}
    <rect x={-20} y={g} width={1960} height={1100 - g} fill="#2a2424" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- b360: death chosen over capture (told, not shown)
const chosen = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 500]} vig={false} over={<Tag x={960} y={1030} text="TENS OF THOUSANDS CHOSE DEATH OVER CAPTURE" o={ramp(c.abs, wf(360, "rather") - 2)} />}>
      <rect width={1920} height={1080} fill="#140c10" />
      {[300, 760, 1220, 1680].map((x, i) => <g key={x}><rect x={x - 200} y={400} width={400} height={360} fill="#2a1c1c" stroke={INK} strokeWidth={4} /><Flames x={x - 200} y={410} w={400} h={110} sec={s + i} /></g>)}
      <rect x={-20} y={760} width={1960} height={320} fill="#1c2438" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 260 + s * 20) % 2100) - 100} ${830 + (i % 3) * 70} l 80 0`} stroke="#3a4a6a" strokeWidth={5} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b361: Zeng rides in — "not one surrendered"
const report = (c: Ctx) => {
  const s = c.sec;
  const write = ramp(c.abs, wf(361, "reported"), 0.6);
  const x = lerp(-200, 700, Math.min(1, s / 4));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={960} y={150} text="ZENG'S REPORT: NEARLY 100,000 CHOSE DEATH — NOT ONE SURRENDERED" o={ramp(c.abs, wf(361, "hundred"))} size={24} />
    </>}>
      <Ruins sec={s} />
      <Fig x={x - 20} y={790} scale={0.7} {...ZENG} pose="sit" holdR={write > 0 ? "brush" : "none"} rightArm={write > 0 ? osc(s, 0.8, 60, 80) : 40} nod={10} mood="worried" />
      <Horse x={x} y={990} s={1.0} sec={write > 0 ? 0 : s} c="#5a4a3a" />
      {write > 0 && <rect x={x + 30} y={600} width={120} height={80} rx={6} fill="#fbf3dc" stroke={INK} strokeWidth={4} />}
      {[0, 1].map((i) => <Fig key={i} x={1300 + i * 200} y={990} scale={0.85} facing={-1} {...XIANG(i)} holdR="spear" rightArm={25} nod={12} lean={osc(s + i, 3, 0, 8)} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b362: Li gives the boy his warhorse — captured, confesses, executed
const lastAct = (c: Ctx) => {
  const s = c.sec;
  const ride = ramp(c.abs, wf(362, "flee"), 1.6);
  const cap = ramp(c.abs, wf(362, "captured"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="LI GIVES HIS WARHORSE TO THE BOY KING" o={ramp(c.abs, wf(362, "warhorse")) * (1 - cap)} size={24} />
      <Tag x={960} y={1030} text="CAPTURED · A CANDID CONFESSION · EXECUTED 7 AUGUST 1864" o={ramp(c.abs, wf(362, "executed"))} size={24} />
    </>}>
      <g opacity={1 - cap}>
        <Ruins sec={s} />
        <Fig x={lerp(900, 2200, ride) - 20} y={790} scale={0.6} {...BOY} pose="sit" rightArm={90} leftArm={100} mood="worried" />
        <Horse x={lerp(900, 2200, ride)} y={990} s={0.95} sec={ride > 0 ? s : 0} c="#8a6a3a" />
        <Fig x={600} y={990} scale={1.05} {...LI} rightArm={lerp(95, 140, ride)} leftArm={30} nod={8} mood="stern" />
      </g>
      <g opacity={cap}>
        <rect width={1920} height={1080} fill="#4a4048" />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={160 + i * 200} y={120} width={20} height={760} fill="#2a2a30" />)}
        <rect x={-20} y={880} width={1960} height={200} fill="#3a3038" stroke={INK} strokeWidth={5} />
        <Desk x={1060} y={780} w={420} />
        <Seat x={880} y={990} s={1.15} />
        <Fig x={880} y={990} scale={1.15} {...LI} pose="sit" lean={18} nod={12} holdR="brush" rightArm={osc(s, 0.8, 60, 80)} leftArm={55} mood="worried" />
        <Panel x={1200} y={300} w={460} h={420} fill="#fbf3dc">
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={1600 - i * 70} y={340} width={22} height={lerp(0, 300, Math.min(1, Math.max(0, (s - 6) * 0.4 - i * 0.15)))} rx={8} fill="#2a2420" />)}
        </Panel>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b363: the boy king — tracked down, executed, November 1864
const boyEnd = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(363, "executed"), 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} vig={false} over={<Chip text="JIANGXI · AUTUMN 1864" o={ramp(c.abs, wf(363, "Jiangxi"))} />}>
      <rect width={1920} height={1080} fill={P.parch} />
      <Panel x={760} y={140} w={400} h={700} fill="#f4ead2">
        <g opacity={1 - 0.5 * k}><Fig x={960} y={760} scale={0.95} {...BOY} rightArm={osc(s, 2, 20, 40)} mood="worried" /></g>
      </Panel>
      <text x={960} y={900} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={INK}>幼天王 HONG TIANGUIFU</text>
      <Stamp x={960} y={640} text="EXECUTED" year="NOVEMBER 1864" k={k} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b364–365: the yellow silk bundle under the palace floor — burned
const exhumed = (c: Ctx) => {
  const s = c.sec;
  const lift = ramp(c.abs, wf(364, "dragged"), 1.2);
  const burn = ramp(c.abs, wf(365, "burned") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="UNDER THE PALACE FLOOR, WRAPPED IN YELLOW SILK" o={ramp(c.abs, wf(364, "yellow"))} size={24} />
      <Tag x={1400} y={1030} text="IDENTIFIED — THEN BURNED" o={ramp(c.abs, wf(365, "identified"))} />
    </>}>
      <rect width={1920} height={1080} fill="#4a3a32" />
      {[200, 1720].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={780} fill="#5a2a22" stroke={INK} strokeWidth={5} />)}
      <rect x={-20} y={780} width={1960} height={300} fill="#8a6a50" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170} y={780 + (i % 2) * 40} width={160} height={40} fill="#9a7a5a" stroke={INK} strokeWidth={3} />)}
      <rect x={760} y={840} width={400} height={80} fill="#1a1010" stroke={INK} strokeWidth={4} />
      {burn <= 0 && <rect x={820} y={lerp(860, 700, lift)} width={280} height={60} rx={28} fill={P.gold} stroke={INK} strokeWidth={5} />}
      {burn > 0 && <Flames x={800} y={860} w={320} h={180 * burn} sec={s} />}
      {[0, 1].map((i) => <Fig key={i} x={[640, 1280][i]} y={990} scale={1.0} facing={i ? -1 : 1} {...XIANG(i)} holdR="shovel" lean={lerp(30, 6, lift)} rightArm={lift > 0 ? 100 : osc(s + i, 1.1, 30, 75)} mood="stern" />)}
      <Fig x={1600} y={990} scale={1.05} facing={-1} {...ZENG} rightArm={osc(s, 2, 85, 100)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b366: the cannon over the Yangtze — "a widely told account"
const cannon = (c: Ctx) => {
  const fire = ramp(c.abs, wf(366, "fired"), 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="A WIDELY TOLD ACCOUNT" o={ramp(c.abs, wf(366, "widely"))} />
      <Tag x={1300} y={1030} text="NO TOMB · NO RELICS · NO SHRINE" o={ramp(c.abs, wf(366, "tomb"))} />
    </>}>
      <rect width={1920} height={1080} fill="#a8b8c8" />
      <rect x={-20} y={620} width={1960} height={460} fill="#5a8ab0" stroke={INK} strokeWidth={5} />
      <path d="M -20 620 L 600 620 L 520 1080 L -20 1080 Z" fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      <g transform="translate(380 700) rotate(-18)" stroke={INK} strokeWidth={6}>
        <rect x={0} y={-40} width={300} height={80} rx={36} fill="#3a3a40" />
        <circle cx={60} cy={60} r={60} fill="#8a5a2b" />
      </g>
      {fire > 0 && <g><circle cx={lerp(700, 1400, fire)} cy={lerp(600, 300, fire)} r={lerp(60, 260, fire)} fill="#ccc" opacity={1 - fire * 0.7} /><circle cx={680} cy={600} r={90 * (1 - fire)} fill="#ffcf5a" /></g>}
      <Fig x={240} y={760} scale={0.9} {...XIANG(0)} holdR="torch" rightArm={lerp(60, 30, fire)} lean={-8} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b371a: the delta hollowed out — empty cities, burned libraries, smashed looms
const hollowDelta = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="CHINA'S RICHEST HEARTLAND — HOLLOWED OUT" o={ramp(c.abs, wf(371, "hollowed"))} size={24} />
      <Tag x={1400} y={150} text="NANJING · SUZHOU · HANGZHOU — HALF-EMPTY" o={ramp(c.abs, wf(372, "half-empty"))} size={24} />
      <Tag x={500} y={1030} text="ANCIENT LIBRARIES BURNED" o={ramp(c.abs, wf(372, "libraries"))} size={24} />
      <Tag x={1400} y={1030} text="SILK WORKSHOPS SMASHED" o={ramp(c.abs, wf(372, "silk"))} size={24} />
    </>}>
      <Ruins sec={s} smoke={false} />
      {/* a scholar sifts burned books; a weaver rights a broken loom */}
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={360 + i * 40} y={900 - (i % 2) * 14} width={60} height={14} fill={i % 2 ? "#2a2420" : "#6a5a48"} stroke={INK} strokeWidth={2} transform={`rotate(${(i * 23) % 40 - 20} ${390 + i * 40} 900)`} />)}
      <Fig x={520} y={990} scale={1.0} {...look("zeng")} hat="skullcap" beard="long" beardColor="#d8d4cc" coat="#4a4048" lean={34} nod={16} rightArm={osc(s, 1.2, 20, 50)} mood="worried" />
      <g stroke={INK} strokeWidth={5}><rect x={1240} y={760} width={260} height={20} fill="#6b3f1e" transform="rotate(-14 1370 770)" /><rect x={1260} y={780} width={20} height={120} fill="#6b3f1e" /><rect x={1460} y={800} width={20} height={100} fill="#6b3f1e" transform="rotate(20 1470 850)" /></g>
      <Fig x={1600} y={990} scale={1.0} facing={-1} {...look("hakkaWoman")} hat="none" hair="bun" coat="#5a5a6a" rightArm={osc(s, 1.4, 80, 120)} lean={14} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b372b: the Porcelain Tower blown to rubble
const porcelain = (c: Ctx) => {
  const fall = ramp(c.abs, wf(372, "blown"), 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 520]} over={<>
      <Tag x={960} y={150} text="THE NINE-STORY PORCELAIN TOWER · DESTROYED 1856" o={ramp(c.abs, wf(372, "Porcelain"))} size={26} />
      <Tag x={960} y={1030} text="REPORTEDLY SO ENEMIES COULD NOT USE IT TO WATCH THE CITY" o={ramp(c.abs, wf(372, "reportedly"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#a8c0d0" />
      <rect x={-20} y={880} width={1960} height={200} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => {
        const w = 300 - i * 22;
        const y = 860 - i * 74;
        const drop = Math.max(0, fall * 9 - (8 - i)) / 1.2;
        const d = Math.min(1, drop);
        return (
          <g key={i} transform={`translate(${(i % 2 ? 1 : -1) * 260 * d} ${(860 - y) * d * 0.9}) rotate(${(i % 2 ? 1 : -1) * 60 * d} 960 ${y})`} opacity={1 - d * 0.3}>
            <rect x={960 - w / 2} y={y - 56} width={w} height={56} fill="#f4f6f8" stroke={INK} strokeWidth={4} />
            <path d={`M ${960 - w / 2 - 30} ${y - 54} L ${960 + w / 2 + 30} ${y - 54} L ${960 + w / 2} ${y - 74} L ${960 - w / 2} ${y - 74} Z`} fill="#2f7a6a" stroke={INK} strokeWidth={4} />
          </g>
        );
      })}
      {fall > 0.6 && <circle cx={960} cy={760} r={300} fill="#ccc" opacity={0.5} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b373: paddies back to marsh — wolves and pheasants
const marsh = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="JIANGSU · ANHUI: RICE PADDIES TURNED TO MARSH" o={ramp(c.abs, wf(373, "reverted"))} size={24} />
      <Tag x={1400} y={1030} text="GENERATIONS BEFORE THE POPULATION RECOVERED" o={ramp(c.abs, wf(373, "generations"))} size={24} />
    </>}>
      <Karst sec={s} g={700} />
      <Paddies sec={s} top={700} rows={3} />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${(i * 53) % 1920} ${760 + ((i * 97) % 300)} q ${6 * Math.sin(s + i)} -50 0 -90`} stroke="#6a8a3a" strokeWidth={6} fill="none" />)}
      {/* a wolf trots through; a pheasant flaps up; a returning farmer cuts reeds */}
      <g transform={`translate(${lerp(1900, 1100, Math.min(1, s / 8))} 880)`} stroke={INK} strokeWidth={4}>
        <ellipse cx={0} cy={0} rx={70} ry={30} fill="#7a7a80" />
        <path d="M 60 -10 L 110 -30 L 120 -10 L 80 10 Z" fill="#7a7a80" />
        <path d="M 96 -28 L 100 -48 L 110 -30" fill="#7a7a80" />
        <path d="M -70 -6 Q -110 -30 -100 10" fill="none" />
        {[-40, -20, 30, 50].map((x, i) => <line key={x} x1={x} y1={20} x2={x + 10 * Math.sin(s * 8 + i)} y2={60} />)}
      </g>
      <g transform={`translate(1500 ${lerp(820, 600, osc(s, 3, 0, 1))})`} stroke={INK} strokeWidth={3}><ellipse cx={0} cy={0} rx={30} ry={18} fill="#a0603a" /><path d={`M -10 -6 L -40 ${-30 * osc(s, 0.3, 0, 1)} L 10 -4 Z`} fill="#c08050" /><path d="M -30 4 L -80 0" stroke="#7a4a2a" strokeWidth={5} /></g>
      <Fig x={420} y={990} scale={1.0} {...CIV(0)} holdR="shovel" lean={30} rightArm={osc(s, 1.2, 30, 80)} mood="worried" />
    </Stage>
  );
};

const QING_LABELS: [number, number, string][] = [[104.5, 36.5, "QING EMPIRE"], [114.5, 27.0, "17 PROVINCES"]];

export const p20: Shot[] = [
  { b: 360, kind: "draw", note: "Night: burning compounds and a dark canal — no figures: TENS OF THOUSANDS CHOSE DEATH OVER CAPTURE", draw: chosen },
  { b: 361, kind: "draw", note: "Zeng Guofan rides into the smoking ruins, stops and writes his report; Xiang soldiers stand with heads bowed: NEARLY 100,000 — NOT ONE SURRENDERED", draw: report },
  { b: 362, kind: "draw", note: "Li Xiucheng hands his warhorse to the boy king, who rides off into the smoke — then Li in a cell writing column after column of his confession: EXECUTED 7 AUGUST 1864", draw: lastAct },
  { b: 363, kind: "draw", note: "Portrait panel of the boy king 幼天王 Hong Tianguifu; EXECUTED · NOVEMBER 1864 stamped across it (no depiction)", draw: boyEnd, sfx: [[0.75, "pin"]] },
  { b: 364, kind: "draw", note: "Soldiers pry up the palace floor bricks and lift out a long yellow-silk bundle (nothing else shown); Zeng points; it is burned: IDENTIFIED — THEN BURNED", draw: exhumed },
  { b: 366, kind: "draw", note: "A cannon on the Yangtze bank fires a puff of smoke out over the river: A WIDELY TOLD ACCOUNT · NO TOMB · NO RELICS · NO SHRINE", draw: cannon },
  {
    b: 367,
    kind: "terrain",
    note: "3D China: the final ledger — 1850–1864, seventeen provinces, roughly half the populated empire",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 112, lat: 31, dist: 4200, pitch: 66 },
      { at: 1, lon: 114, lat: 29, dist: 3000, pitch: 58 },
    ],
    date: "1850–1864",
    layers: [
      ...QING_LABELS.map(([lo, la, t], i) => ({ label: [lo, la] as [number, number], text: t, size: i ? 54 : 80, at: 0.1 + i * 0.35 })),
      { pulse: PL.nanjing, color: "#dc3b33", at: 0.4 },
      { label: [113.0, 24.4], text: "ROUGHLY HALF THE POPULATED EMPIRE", size: 34, at: 0.7 },
    ],
  },
  { b: 369, kind: "card", note: "Death toll: 20–30 million in standard estimates; up to 70 million counting collapsed agriculture, dikes, famine and cholera", title: "THE FINAL LEDGER", host: "r", mood: "grumpy", body: { num: "20–30 million", caption: "dead — standard scholarly estimates", note: "up to 70 million with famine, broken dikes and cholera" } },
  { b: 370, kind: "close", note: "Host: by any measure, the deadliest civil war in recorded history", heading: "THE DEADLIEST CIVIL WAR IN RECORDED HISTORY", mood: "grumpy" },
  { b: 371, kind: "draw", note: "Ruined delta city: an old scholar sifts burned books, a woman rights a broken loom: HOLLOWED OUT · HALF-EMPTY · LIBRARIES BURNED · SILK WORKSHOPS SMASHED", draw: hollowDelta },
  { b: 372, kind: "draw", note: "Nanjing's white nine-story Porcelain Tower comes down storey by storey into dust: DESTROYED 1856 — REPORTEDLY TO DENY ENEMIES A LOOKOUT", draw: porcelain, w: 17 },
  { b: 373, kind: "draw", note: "Rice terraces gone to reeds; a wolf trots through, a pheasant flaps up; a returning farmer cuts reeds: GENERATIONS BEFORE THE POPULATION RECOVERED", draw: marsh },
];
