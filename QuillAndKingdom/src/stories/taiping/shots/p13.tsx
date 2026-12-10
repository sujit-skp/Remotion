// Part 13 (30:00–32:30): chapter 4 end — the trap closes on Yang's veterans, two months of purges, Shi Dakai's return
// and escape, his ultimatum, Wei's fall, the hollow kingdom, four of five kings dead (beats 242–260).
// All the killing is told, not shown: gates, torches, empty rooms, a sealed box, numbers and stamps.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Banner, CJK, Candle, Chip, CityWall, Fig, Horse, INK, Karst, Panel, Stage, Stamp, Tag, lerp, look, osc, ramp, wf,
} from "../draw";

const WEI = look("wei");
const SHI = look("shi");
const WEIMEN = (i: number) => ({ ...look("tpSoldier"), coat: i % 2 ? "#6b3f95" : "#7a4fa5", trim: P.gold });
const SHIMEN = (i: number) => ({ ...look("tpSoldier"), coat: i % 2 ? "#2c8f95" : "#36a0a6", trim: P.gold });
const GUARD = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });
const CIV = (i: number) => ({ ...look("farmer"), hair: "long" as const, hat: "redwrap" as const, coat: ["#5b6f93", "#8a6a4a", "#5a8a6a", "#7a5a6a"][i % 4] });

const NightStreet: React.FC<{ g?: number; red?: number }> = ({ g = 840, red = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#141a2e" />
    {[200, 640, 1080, 1520].map((x, i) => (
      <g key={x} stroke={INK} strokeWidth={5}>
        <rect x={x - 180} y={g - 360} width={360} height={360} fill={["#3a3448", "#40384c", "#3a3448", "#40384c"][i]} />
        <path d={`M ${x - 210} ${g - 350} L ${x} ${g - 450} L ${x + 210} ${g - 350} Z`} fill="#20242e" />
        <rect x={x - 40} y={g - 150} width={80} height={150} fill="#0c0a10" />
      </g>
    ))}
    <rect x={-20} y={g} width={1960} height={1100 - g} fill="#2a2420" stroke={INK} strokeWidth={5} />
    {red > 0 && <rect width={1920} height={1080} fill="#c8323a" opacity={red} />}
  </g>
);

// ---------------------------------------------------------------- b242: the bolts slam shut
const bolts = (c: Ctx) => {
  const s = c.sec;
  const shut = ramp(c.abs, wf(242, "slammed") - 0.2, 0.4);
  const pour = ramp(c.abs, wf(242, "poured"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={150} text="A TRAP" o={pour} size={40} />}>
      <rect width={1920} height={1080} fill="#8f949c" />
      <rect x={560} y={300} width={800} height={560} fill="#7a8088" stroke={INK} strokeWidth={6} />
      <rect x={760} y={500} width={400} height={360} fill="#140c0c" stroke={INK} strokeWidth={5} />
      <rect x={760} y={500} width={200 * shut} height={360} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <rect x={1160 - 200 * shut} y={500} width={200 * shut} height={360} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      {shut > 0.9 && <rect x={880} y={650} width={160} height={30} fill="#3a3a40" stroke={INK} strokeWidth={4} />}
      <rect x={-20} y={860} width={1960} height={220} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => {
        const left = i % 2 === 0;
        return <Fig key={i} x={lerp(left ? -200 : 2120, left ? 200 + i * 85 : 1380 + (i - 1) * 85, pour)} y={990 + (i % 3) * 20} scale={0.85} facing={left ? 1 : -1} {...WEIMEN(i)} holdR="sword" rightArm={osc(s + i, 0.7, 90, 150)} walk={pour > 0 && pour < 1 ? s * 9 + i : undefined} mood="angry" />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b243–244: two months of paranoia — the hunt through the side streets
const hunt = (c: Ctx) => {
  const s = c.sec;
  const river = ramp(c.abs, wf(244, "Qinhuai") - 0.6, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="TIANJING · SEPTEMBER–OCTOBER 1856" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="CLERKS · OFFICERS · VETERANS · WHOLE HOUSEHOLDS" o={ramp(c.abs, wf(244, "clerks")) * (1 - river)} size={26} />
      <Tag x={960} y={1030} text="DUMPED IN THE QINHUAI RIVER — UNTIL THE BRIDGES JAMMED" o={river} size={26} />
    </>}>
      <g opacity={1 - river}>
        <NightStreet />
        {/* torch squads pound on doors; a clerk is marched off */}
        <Fig x={560} y={960} scale={0.95} {...WEIMEN(0)} holdR="torch" rightArm={osc(s, 0.6, 100, 140)} leftArm={osc(s, 0.5, 60, 100)} mood="angry" />
        <Fig x={lerp(960, 1360, (s % 6) / 6)} y={960} scale={0.95} {...WEIMEN(1)} holdR="torch" rightArm={70} walk={s * 6} mood="angry" />
        <Fig x={lerp(1150, 1550, (s % 6) / 6)} y={960} scale={0.9} {...look("liangFa")} coat="#5a5a6a" hat="redwrap" hair="long" rightArm={150} leftArm={150} walk={s * 6} mood="surprised" />
        <Fig x={420 - ((s * 90) % 760)} y={970} scale={0.85} facing={-1} {...CIV(2)} rightArm={osc(s, 0.4, 120, 160)} leftArm={osc(s, 0.4, 160, 120)} walk={s * 9} mood="surprised" />
      </g>
      <g opacity={river}>
        <rect width={1920} height={1080} fill="#1a1428" />
        <rect x={-20} y={600} width={1960} height={480} fill="#3a2430" stroke={INK} strokeWidth={5} />
        <path d="M 360 600 Q 960 360 1560 600" fill="none" stroke="#6a5a50" strokeWidth={60} />
        <path d="M 360 600 Q 960 360 1560 600" fill="none" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 230 + s * 30) % 2100) - 100} ${720 + (i % 4) * 80} l 80 0`} stroke="#5a3a48" strokeWidth={5} />)}
        <Fig x={lerp(1380, 620, (s % 8) / 8)} y={572 - 480 * ((lerp(1380, 620, (s % 8) / 8) - 360) / 1200) * (1 - (lerp(1380, 620, (s % 8) / 8) - 360) / 1200)} scale={0.6} facing={-1} {...WEIMEN(0)} holdR="torch" rightArm={70} walk={s * 4} mood="stern" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b246–247: October — Shi Dakai rides home
const shiReturns = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-300, 900, Math.min(1, s / 5));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="OCTOBER 1856" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="SHI DAKAI · AGE 25 · THE MOST RESPECTED COMMANDER" o={ramp(c.abs, wf(247, "twenty-five"))} size={26} />
      <Tag x={960} y={1030} text="DISCIPLINED · BELOVED · UNTAINTED BY PALACE GREED" o={ramp(c.abs, wf(247, "disciplined"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#b8c8d0" />
      <CityWall top={300} foot={860} />
      <path d="M 1300 860 L 1300 620 Q 1440 520 1580 620 L 1580 860 Z" fill="#1a1414" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={860} width={1960} height={220} fill="#b59a72" stroke={INK} strokeWidth={5} />
      <Fig x={x - 20} y={790} scale={0.7} {...SHI} pose="sit" rightArm={osc(s, 2, 30, 50)} leftArm={osc(s, 1.6, 100, 130)} mood="stern" />
      <Horse x={x} y={990} s={1.0} sec={s} c="#6a4a32" />
      {[0, 1].map((i) => <Fig key={i} x={x - 380 - i * 170} y={1000} scale={0.8} {...SHIMEN(i)} holdR="spear" rightArm={25} walk={s < 5 ? s * 6 + i : undefined} mood="stern" />)}
      {[0, 1, 2].map((i) => <Fig key={`c${i}`} x={1500 + i * 150} y={1010} scale={0.75} facing={-1} {...CIV(i)} rightArm={osc(s + i, 0.8, 120, 160)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b248–250: Shi confronts Wei — "stop the killing"
const confront = (c: Ctx) => {
  const s = c.sec;
  const narrow = ramp(c.abs, wf(249, "narrowed"), 0.5);
  const traitor = ramp(c.abs, wf(250, "traitor"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 500]} over={<>
      <Tag x={540} y={150} text="“END THE KILLING — NOW”" o={ramp(c.abs, wf(248, "demanded"))} />
      <Tag x={1380} y={150} text="“PITY FOR YANG'S MEN = TREASON”" o={traitor} />
    </>}>
      <NightStreet red={0.12} />
      <Fig x={720} y={990} scale={1.2} {...SHI} holdR="none" rightArm={osc(s, 1, 85, 105)} leftArm={30} lean={8} mood="angry" />
      <Fig x={1200} y={990} scale={1.2} facing={-1} {...WEI} holdR="sword" rightArm={lerp(25, 60, narrow)} leftArm={20} nod={-6 * narrow} mood={narrow > 0 ? "sly" : "stern"} />
      {[0, 1].map((i) => <Fig key={i} x={1500 + i * 180} y={1000} scale={0.85} facing={-1} {...WEIMEN(i)} holdR="torch" rightArm={70} lean={osc(s + i, 2, 0, 10)} mood="angry" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b251–252: killers at his door — Shi drops down the wall by rope
const rope = (c: Ctx) => {
  const s = c.sec;
  const down = ramp(c.abs, wf(252, "lowered"), 3.0);
  const run = ramp(c.abs, wf(252, "vanished"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<>
      <Tag x={540} y={1030} text="WEI'S KILLERS SURROUND SHI'S HOUSE" o={ramp(c.abs, wf(251, "killers"))} size={26} />
      <Tag x={1380} y={1030} text="DOWN THE WALL BY ROPE — INTO THE DARK" o={ramp(c.abs, wf(252, "rope"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#0e1428" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={30 + ((i * 131) % 200)} r={2 + (i % 2)} fill="#fff8d8" opacity={0.5} />)}
      <rect x={-20} y={260} width={1100} height={820} fill="#4a4e58" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={i * 100 - 20} y={226} width={60} height={36} fill="#565a64" stroke={INK} strokeWidth={4} />)}
      <rect x={1080} y={900} width={860} height={180} fill="#1f2a1c" stroke={INK} strokeWidth={5} />
      {/* torches hunting along the wall-top */}
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(100 + i * 180, 640 + i * 150, Math.min(1, s / 9))} y={262} scale={0.5} {...WEIMEN(i)} holdR="torch" rightArm={s < 9 ? 70 : osc(s + i, 1.2, 60, 120)} walk={s < 9 ? s * 6 + i : undefined} mood="angry" />)}
      <line x1={1060} y1={262} x2={1060} y2={lerp(380, 960, down)} stroke="#c9a77a" strokeWidth={6} />
      {run <= 0 ? (
        <Fig x={1100} y={lerp(560, 990, down)} scale={0.75} {...SHI} holdR="none" rightArm={170} leftArm={160} lean={-10} mood="stern" />
      ) : (
        <Fig x={lerp(1100, 2050, run)} y={990} scale={0.75} {...SHI} holdR="none" walk={s * 10} rightArm={osc(s, 0.5, 20, 80)} lean={12} mood="stern" />
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b253: the empty mansion — his family killed (told, not shown)
const mansion = (c: Ctx) => {
  const s = c.sec;
  const kick = ramp(c.abs, wf(253, "burst"), 0.4);
  const dark = ramp(c.abs, wf(253, "slaughtered"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Tag x={960} y={1030} text="SHI'S MOTHER, WIVES, YOUNG CHILDREN AND STAFF KILLED" o={ramp(c.abs, wf(253, "mother"))} size={26} />}>
      <rect width={1920} height={1080} fill="#3a3040" />
      {[200, 1720].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={860} fill="#2c8f95" stroke={INK} strokeWidth={5} />)}
      <rect x={-20} y={860} width={1960} height={220} fill="#4a3428" stroke={INK} strokeWidth={5} />
      {[620, 960, 1300].map((x, i) => <Candle key={x} x={x} y={600} sec={s + i} h={60} />)}
      <rect x={560} y={600} width={800} height={24} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${-kick * 70} 300 860)`}><rect x={300} y={500} width={160} height={360} fill="#5a3a22" stroke={INK} strokeWidth={5} /></g>
      <Fig x={lerp(160, 520, kick)} y={990} scale={1.05} {...WEI} holdR="sword" rightArm={osc(s, 0.6, 100, 150)} walk={kick > 0 && kick < 1 ? s * 8 : undefined} mood="angry" />
      <rect width={1920} height={1080} fill="#0a0608" opacity={0.75 * dark} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b254: Shi's army and the ultimatum
const ultimatum = (c: Ctx) => {
  const s = c.sec;
  const scroll = ramp(c.abs, wf(254, "ultimatum"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<>
      <Tag x={500} y={150} text="BY SOME ACCOUNTS 100,000 STRONG" o={ramp(c.abs, wf(254, "hundred"))} />
    </>}>
      <Karst sec={s} g={700} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${60 + i * 160} 760 l 60 -80 l 60 80 Z`} fill="#2c8f95" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 12 }, (_, i) => (
        <Fig key={`${r}${i}`} x={100 + i * 155 + (r % 2) * 70} y={800 + r * 70} scale={0.3 + r * 0.05} {...SHIMEN(i + r)} holdR="spear" rightArm={osc(s + i * 0.2, 1.4, 25, 80)} mood="angry" />
      )))}
      <g opacity={scroll} transform={`translate(0 ${lerp(40, 0, scroll)})`}>
        <Panel x={560} y={220} w={800} h={340} fill="#fbf3dc">
          <text x={960} y={340} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>DELIVER WEI CHANGHUI'S HEAD</text>
          <text x={960} y={430} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson} opacity={ramp(c.abs, wf(254, "watch"))}>— OR WATCH TIANJING BURN</text>
          <circle cx={1270} cy={500} r={30} fill={P.crimson} />
        </Panel>
      </g>
      <Fig x={1700} y={1040} scale={1.0} facing={-1} {...SHI} holdR="sword" rightArm={osc(s, 1.6, 130, 160)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b255–256: Wei storms the Heavenly King's palace — the gates hold
const gatesHold = (c: Ctx) => {
  const s = c.sec;
  const held = ramp(c.abs, wf(256, "held"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="WEI STORMS HONG'S OWN PALACE" o={ramp(c.abs, wf(255, "storm"))} />
      <Tag x={1400} y={150} text="THE GATES HELD" o={held} size={36} />
    </>}>
      <rect width={1920} height={1080} fill="#a9b8c8" />
      <rect x={-20} y={300} width={1960} height={560} fill="#f4c94a" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={i * 100 - 20} y={276} width={70} height={30} fill="#c8323a" stroke={INK} strokeWidth={4} />)}
      <rect x={800} y={520} width={320} height={340} rx={10} fill="#c8323a" stroke={INK} strokeWidth={6} />
      {/* palace guards on the wall jab down with spears */}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={560 + i * 270} y={300} scale={0.5} facing={-1} {...GUARD(i)} holdR="spear" rightArm={osc(s + i * 0.3, 0.8, 60, 130)} lean={20} mood="angry" />)}
      <rect x={-20} y={860} width={1960} height={220} fill="#b59a72" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${held > 0 ? -held * 200 : osc(s, 0.8, -30, 0)} 0)`}>
        {[0, 1, 2].map((i) => <Fig key={i} x={480 + i * 130} y={1000} scale={0.8} {...WEIMEN(i)} holdR="none" rightArm={85} leftArm={85} lean={20} walk={held > 0 ? s * 8 + i : undefined} mood={held > 0 ? "surprised" : "angry"} />)}
        <rect x={460} y={870} width={400} height={34} rx={14} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={300} y={1000} scale={0.9} {...WEI} holdR="sword" rightArm={osc(s, 0.6, 100, 160)} mood={held > 0 ? "worried" : "angry"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b257–258: November — Wei executed; a sealed box rides to Shi's camp; Qin too
const theBox = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-200, 1100, Math.min(1, s / 6));
  const qin = ramp(c.abs, wf(258, "Qin"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Chip text="NOVEMBER 1856" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={500} y={150} text="WEI CHANGHUI CAPTURED AND EXECUTED" o={ramp(c.abs, wf(257, "executed"))} size={26} />
      <Tag x={1420} y={150} text="QIN RIGANG EXECUTED SOON AFTER" o={qin} size={26} />
    </>}>
      <Karst sec={s} g={860} />
      {[1300, 1500, 1700].map((x0) => <path key={x0} d={`M ${x0 - 90} 880 l 90 -120 l 90 120 Z`} fill="#2c8f95" stroke={INK} strokeWidth={4} />)}
      {/* a rider brings a sealed wooden box; Shi takes it at his tent */}
      <Fig x={x - 20} y={790} scale={0.62} {...SHIMEN(0)} pose="sit" holdR="none" rightArm={90} leftArm={110} mood="stern" />
      <rect x={x + 30} y={660} width={80} height={60} fill="#8a5a2b" stroke={INK} strokeWidth={4} />
      <line x1={x + 30} y1={690} x2={x + 110} y2={690} stroke={P.crimson} strokeWidth={5} />
      <Horse x={x} y={990} s={0.9} sec={s} c="#5a4a3a" />
      <Fig x={1500} y={1000} scale={1.05} facing={-1} {...SHI} holdR="none" rightArm={lerp(20, 90, ramp(s, 5, 1))} nod={10} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b259: quiet returns — a hollow ghost of a kingdom
const hollow = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="THE TIANJING INCIDENT" o={ramp(c.abs, wf(259, "Incident"))} />
      <Tag x={1420} y={1030} text="A HOLLOW GHOST OF 1853" o={ramp(c.abs, wf(259, "hollow"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c8c0b0" />
      <Banner x={420} y={820} h={480} text="太平" wave={s * 1.2} />
      <rect x={-20} y={820} width={1960} height={260} fill="#a89a80" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${((i * 400 + s * 90) % 2100) - 100} ${880 + (i % 3) * 50} q 10 -8 20 0 q -10 8 -20 0`} fill="#8a6a3a" />)}
      {/* a lone sweeper in an empty street; an old woman lights incense */}
      <Fig x={1000} y={990} scale={1.0} {...CIV(1)} holdR="shovel" lean={30} rightArm={osc(s, 1.2, 30, 70)} leftArm={osc(s, 1.2, 60, 30)} nod={10} mood="worried" />
      <Fig x={1500} y={990} scale={0.9} facing={-1} {...look("hakkaWoman")} hat="none" hair="bun" pose="kneel" lean={20} holdR="torch" rightArm={70} mood="worried" />
      <rect width={1920} height={1080} fill="#4a4a5a" opacity={0.2} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b260: five founding kings — four dead
const KINGS: [Parameters<typeof look>[0], string, string, string][] = [
  ["yang", "東王 YANG", "KILLED BY HIS OWN SIDE", "own"],
  ["xiao", "西王 XIAO", "KILLED BY THE QING", "qing"],
  ["feng", "南王 FENG", "KILLED BY THE QING", "qing"],
  ["wei", "北王 WEI", "KILLED BY HIS OWN SIDE", "own"],
  ["shi", "翼王 SHI", "ALIVE — FOR NOW", "alive"],
];
const fourDead = (c: Ctx) => {
  const s = c.sec;
  const t0 = wf(260, "four");
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Tag x={960} y={90} text="THE FIVE KINGS OF JINTIAN, 1851" o={ramp(c.abs, wf(260, "five"))} />}>
      <rect width={1920} height={1080} fill={P.parch} />
      {KINGS.map(([k, name, fate, kind], i) => {
        const x = 200 + i * 380;
        const at = kind === "qing" ? wf(260, "Qing") : kind === "own" ? wf(260, "slaughtered") : t0 + 2.6;
        const d = ramp(c.abs, at, 0.4);
        return (
          <g key={k}>
            <Panel x={x - 160} y={180} w={320} h={620} fill={kind === "alive" ? "#e8f0e0" : "#f4ead2"}>
              <g opacity={kind === "alive" ? 1 : 1 - 0.55 * d}>
                <Fig x={x} y={700} scale={0.95} {...look(k)} rightArm={osc(s + i, 2.4, 30, 60)} mood={kind === "alive" ? "stern" : "calm"} />
              </g>
            </Panel>
            <text x={x} y={860} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={38} fill={INK}>{name}</text>
            <text x={x} y={910} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={kind === "alive" ? 26 : 22} fill={kind === "alive" ? "#1f7a3a" : P.crimson} opacity={d}>{fate}</text>
            {kind !== "alive" && <Stamp x={x} y={640} text="DEAD" year={kind === "qing" ? "1852" : "1856"} k={d} />}
          </g>
        );
      })}
    </Stage>
  );
};

export const p13: Shot[] = [
  { b: 242, kind: "draw", note: "The compound gates slam and bolt behind Yang's unarmed men; Wei's purple-coated soldiers pour out of hiding with swords: A TRAP (no bodies shown)", draw: bolts },
  { b: 243, kind: "draw", note: "Night side streets: torch squads pound on doors, a clerk is marched off, a man flees — then the dark Qinhuai River under a bridge, red-tinted, no bodies", draw: hunt },
  { b: 245, kind: "card", note: "More than 20,000 — by some accounts over 27,000 — Taiping loyalists killed by their own comrades", title: "THE PURGE", host: "r", mood: "grumpy", body: { num: "20,000+", caption: "Taiping loyalists killed by their own comrades", note: "some accounts: over 27,000" } },
  { b: 246, kind: "draw", note: "October 1856: Shi Dakai rides through Nanjing's gate with his guards; townspeople cheer: AGE 25 · DISCIPLINED · BELOVED · UNTAINTED BY PALACE GREED", draw: shiReturns },
  { b: 248, kind: "draw", note: "A red-tinted night lane: Shi, finger pointed, demands an end to the killing; Wei's eyes narrow: 'PITY FOR YANG'S MEN = TREASON'", draw: confront },
  { b: 251, kind: "draw", note: "Night: torches hunt along the wall-top as Shi climbs down Nanjing's wall on a rope and runs off into the dark", draw: rope },
  { b: 253, kind: "draw", note: "Wei kicks open the door of Shi's candle-lit, empty mansion; the screen goes dark: SHI'S MOTHER, WIVES, YOUNG CHILDREN AND STAFF KILLED", draw: mansion },
  { b: 254, kind: "draw", note: "Shi's camp in the hills, rows of teal-coated veterans; his ultimatum: DELIVER WEI CHANGHUI'S HEAD — OR WATCH TIANJING BURN", draw: ultimatum },
  { b: 255, kind: "draw", note: "Wei's men ram the Heavenly King's red gate; guards on the yellow wall jab down with spears; the ram is driven back: THE GATES HELD", draw: gatesHold },
  { b: 257, kind: "draw", note: "November 1856: a rider carries a sealed wooden box to Shi's camp; Shi reaches for it: WEI EXECUTED · QIN RIGANG EXECUTED SOON AFTER", draw: theBox },
  { b: 259, kind: "draw", note: "A grey, empty Tianjing street; a faded 太平 banner; a lone sweeper and an old woman with incense: A HOLLOW GHOST", draw: hollow },
  { b: 260, kind: "draw", note: "Five portrait panels — Yang, Xiao, Feng, Wei, Shi: four fade and get DEAD stamps (two by the Qing 1852, two by their own side 1856); Shi: ALIVE — FOR NOW", draw: fourDead, sfx: [[0.62, "pin"], [0.82, "pin"]] },
];
