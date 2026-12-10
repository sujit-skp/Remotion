// Part 19 (45:00–47:30): chapter 6 — Hong refuses to leave, the weeds he calls manna, his death and the two accounts,
// the boy king, the last 48 days, and 19 July 1864: the mine under the Taiping Gate, the blast, the storming
// (beats 340–359). The cold open's tunnel returns. Killing told, not shown.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import {
  Banner, Books, CJK, Candle, Chip, CityWall, Desk, Fig, Flames, Fuse, INK, Kegs, Panel, Stage, Tag, Tunnel, lerp, look, osc, ramp, wf, Seat,
} from "../draw";
import { ELDER, FATHER } from "./common";

const KING = { ...look("hongKing"), holdL: "none" as const, holdR: "none" as const };
const LI = look("li");
const BOY = look("tianguifu");
const GQ = look("guoquan");
const XIANG = (i: number) => ({ ...look("xiangSoldier"), coat: i % 2 ? "#2f63b0" : "#3a70c0" });
const SAPPER = { ...look("xiangSoldier"), holdR: "none" as const };
const TPV = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#c8982a" : "#d8a83a" });
const COURT = (i: number) => ({ ...look("tpSoldier"), outfit: "gown" as const, hat: "redwrap" as const, coat: ["#c8a03a", "#b89030", "#a8802a"][i % 3], holdR: "none" as const });

const Throne: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <g>
    <rect width={1920} height={1080} fill={dark ? "#4a3a2a" : "#b8a070"} />
    {[160, 560, 1360, 1760].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={860} fill="#8a4a3a" stroke={INK} strokeWidth={5} />)}
    <rect x={-20} y={860} width={1960} height={220} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
    <rect x={810} y={320} width={300} height={320} rx={20} fill="#b8902a" stroke={INK} strokeWidth={6} />
  </g>
);

// ---------------------------------------------------------------- b340–341: "mandates from Heaven — who dares speak of retreat?"
const mandates = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<>
      <Tag x={500} y={150} text="“MANDATES FROM THE FATHER AND JESUS”" o={ramp(c.abs, wf(340, "mandates"))} size={24} />
      <Tag x={1400} y={150} text="“WHO DARES SPEAK OF RETREAT?”" o={ramp(c.abs, wf(341, "dared"))} />
    </>}>
      <Throne />
      <g opacity={0.5}>
        <Bean x={760} y={720} scale={1.2} {...FATHER} rightArm={osc(s, 2, 100, 130)} mood="stern" />
        <Bean x={1160} y={720} scale={1.2} {...ELDER} holdR="sword" rightArm={osc(s, 2, 130, 160)} />
      </g>
      <Fig x={960} y={990} scale={1.15} facing={-1} {...KING} rightArm={osc(s, 0.8, 85, 110)} leftArm={30} mood="angry" />
      <Fig x={400} y={1000} scale={1.05} {...LI} pose="kneel" lean={26} nod={16} rightArm={20} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b342: a million spears — and legions of angels
const angels = (c: Ctx) => {
  const s = c.sec;
  const a = ramp(c.abs, wf(342, "legions"), 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<>
      <Tag x={500} y={1030} text="“EVEN A MILLION SPEARS…”" o={ramp(c.abs, wf(342, "million"))} />
      <Tag x={1400} y={1030} text="“…LEGIONS OF HEAVENLY ANGELS”" o={a} />
    </>}>
      <rect width={1920} height={1080} fill="#5a5a7a" />
      <circle cx={960} cy={0} r={lerp(100, 700, a)} fill="url(#tpGlow)" opacity={0.7} />
      {Array.from({ length: 7 }, (_, i) => <g key={i} opacity={a}><Bean x={200 + i * 260} y={lerp(-100, 380 + (i % 2) * 60, a)} scale={0.45} ghost="#f2c14e" /></g>)}
      <CityWall top={560} foot={1100} />
      {Array.from({ length: 30 }, (_, i) => <line key={i} x1={i * 66} y1={1080} x2={i * 66 + 10} y2={900 + (i % 3) * 30} stroke="#7a4a22" strokeWidth={6} />)}
      {Array.from({ length: 30 }, (_, i) => <path key={`h${i}`} d={`M ${i * 66 + 4} ${894 + (i % 3) * 30} l 6 -24 l 6 24 Z`} fill="#cfd6dc" />)}
      <Fig x={960} y={560} scale={0.62} {...KING} rightArm={osc(s, 1.6, 140, 165)} leftArm={osc(s, 1.6, 165, 140)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b343a: no rice — Hong tears up weeds in his garden
const weeds = (c: Ctx) => {
  const s = c.sec;
  const garden = ramp(c.abs, wf(343, "walked") - 0.5, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="“NO RICE LEFT IN THE GRANARIES!”" o={ramp(c.abs, wf(343, "rice")) * (1 - garden)} />
      <Tag x={1400} y={150} text="BITTER WILD WEEDS · DANDELION GREENS" o={ramp(c.abs, wf(343, "bitter"))} size={24} />
    </>}>
      {garden < 0.5 ? (
        <g>
          <Throne />
          <Fig x={960} y={720} scale={0.95} {...KING} pose="sit" rightArm={40} mood="stern" />
          {[0, 1, 2].map((i) => <Fig key={i} x={360 + i * 200} y={1000} scale={0.9} {...COURT(i)} pose="kneel" lean={osc(s + i, 1.4, 10, 34)} rightArm={osc(s + i, 0.8, 100, 150)} mood="worried" />)}
        </g>
      ) : (
        <g>
          <rect width={1920} height={1080} fill="#9ab070" />
          <rect x={-20} y={300} width={1960} height={40} fill="#c8a03a" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${(i * 53) % 1920} ${600 + ((i * 97) % 400)} l -14 -40 M ${(i * 53) % 1920} ${600 + ((i * 97) % 400)} l 10 -44 M ${(i * 53) % 1920} ${600 + ((i * 97) % 400)} l 22 -30`} stroke="#4a7a3a" strokeWidth={5} strokeLinecap="round" />)}
          {Array.from({ length: 10 }, (_, i) => <circle key={`d${i}`} cx={(i * 211) % 1920} cy={640 + ((i * 131) % 360)} r={10} fill="#f4d23a" stroke={INK} strokeWidth={2} />)}
          <Fig x={900} y={990} scale={1.15} {...KING} lean={40} nod={14} rightArm={osc(s, 0.8, 10, 60)} leftArm={osc(s, 0.8, 60, 10)} mood="stern" />
          <path d="M 1240 900 L 1460 900 L 1430 1000 L 1270 1000 Z" fill="#3a3a40" stroke={INK} strokeWidth={5} />
          <Flames x={1270} y={1010} w={160} h={50} sec={s} />
          <Fig x={1600} y={990} scale={0.9} facing={-1} {...COURT(1)} rightArm={osc(s, 1, 80, 110)} lean={10} mood="worried" />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b343b–344: 甜露 "sweet dew" — manna; eat weeds and wait
const manna = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<>
      <Tag x={960} y={120} text="甜露 TIANLU · “SWEET DEW” — MANNA FROM GOD" o={ramp(c.abs, wf(343, "tianlu"))} size={28} />
      <Tag x={960} y={1030} text="“EAT WEEDS — AND WAIT FOR DELIVERANCE”" o={ramp(c.abs, wf(344, "commanded"))} />
    </>}>
      <Throne />
      <Fig x={960} y={720} scale={0.95} {...KING} rightArm={osc(s, 2, 130, 150)} mood="happy" />
      <g transform={`translate(${1060} ${lerp(420, 400, osc(s, 2, 0, 1))})`}>
        <ellipse cx={0} cy={0} rx={90} ry={22} fill="#e8e0d0" stroke={INK} strokeWidth={4} />
        {[-40, 0, 40].map((x) => <ellipse key={x} cx={x} cy={-14} rx={24} ry={14} fill="#3a4a2a" stroke={INK} strokeWidth={3} />)}
      </g>
      {[300, 500, 1420, 1620].map((x) => <Seat key={x} x={x} y={1000} s={0.85} />)}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={[300, 500, 1420, 1620][i]} y={1000} scale={0.85} facing={i < 2 ? 1 : -1} {...COURT(i)} pose="sit" lean={18} nod={14} rightArm={osc(s + i * 0.4, 1, 80, 110)} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b345: he ate them himself — mid-May, violently ill
const ill = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="HONG ATE THEM HIMSELF" o={ramp(c.abs, wf(345, "ate"))} />
      <Chip text="MID-MAY 1864" o={ramp(c.abs, wf(345, "mid-May"))} />
    </>}>
      <rect width={1920} height={1080} fill="#4a3a3a" />
      <rect x={-20} y={860} width={1960} height={220} fill="#3a2a2a" stroke={INK} strokeWidth={5} />
      <rect x={500} y={860} width={900} height={40} fill="#c8a03a" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(90 ${760} 880) translate(${3 * Math.sin(s * 20)} 0)`}>
        <Bean x={760} y={880} scale={0.85} {...KING} mood="worried" nod={osc(s, 0.6, -6, 6)} />
      </g>
      <ellipse cx={1500} cy={850} rx={70} ry={16} fill="#e8e0d0" stroke={INK} strokeWidth={4} />
      <ellipse cx={1500} cy={838} rx={22} ry={12} fill="#3a4a2a" stroke={INK} strokeWidth={3} />
      <Fig x={1700} y={990} scale={0.9} facing={-1} {...look("tpWoman")} hair="long" holdR="none" rightArm={osc(s, 1.6, 60, 90)} lean={14} mood="worried" />
      <Candle x={420} y={860} sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b346: died, 1 June 1864, age 50
const died = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 500]} vig={false} over={<Tag x={960} y={1030} text="HONG XIUQUAN DIED · 1 JUNE 1864 · AGE 50" o={ramp(c.abs, wf(346, "died"))} />}>
      <rect width={1920} height={1080} fill="#1a1414" />
      <circle cx={960} cy={460} r={420} fill="url(#tpLamp)" opacity={0.7} />
      <rect x={810} y={160} width={300} height={560} rx={16} fill="#2a2420" stroke={P.gold} strokeWidth={6} />
      {Array.from("天王洪秀全").map((ch, i) => <text key={i} x={960} y={250 + i * 96} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={76} fill={P.goldLight}>{ch}</text>)}
      <rect x={760} y={720} width={400} height={40} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <Candle x={700} y={800} sec={s} /><Candle x={1220} y={800} sec={s + 1} />
      <text x={960} y={880} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.cream}>1814 – 1864</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b347–349: two accounts of his last hour
const accounts = (c: Ctx) => {
  const s = c.sec;
  const a1 = ramp(c.abs, wf(348, "confession"), 0.6);
  const a2 = ramp(c.abs, wf(349, "modern"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.02} vig={false} over={<Tag x={960} y={90} text="TWO ACCOUNTS OF HIS FINAL HOUR" o={ramp(c.abs, wf(347, "two"))} />}>
      <rect width={960} height={1080} fill="#4a4048" />
      <rect x={962} width={958} height={1080} fill="#e8dcc0" />
      <rect x={956} y={0} width={8} height={1080} fill={INK} />
      <g opacity={0.3 + 0.7 * a1}>
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={60 + i * 150} y={160} width={18} height={640} fill="#2a2a30" />)}
        <Desk x={520} y={780} w={340} />
        <Fig x={360} y={990} scale={1.05} {...LI} pose="sit" lean={16} nod={12} holdR="brush" rightArm={osc(s, 0.8, 62, 78)} leftArm={50} mood="worried" />
        <Panel x={120} y={220} w={720} h={260} fill="#fbf3dc">
          <text x={480} y={300} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.crimson}>POISON, IN DESPAIR</text>
          <text x={480} y={360} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={26} fill="#6b5536">Li Xiucheng's prison confession</text>
          <text x={480} y={410} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={26} fill="#6b5536" opacity={ramp(c.abs, wf(348, "echoed"))}>— echoed in Qing reports</text>
        </Panel>
      </g>
      <g opacity={0.3 + 0.7 * a2}>
        <Desk x={1480} y={780} w={340} />
        <Books x={1600} y={780} n={6} />
        <Fig x={1300} y={990} scale={1.05} {...look("zeng")} beard="none" hat="none" hair="western" coat="#3a4a5a" pose="sit" lean={16} nod={12} holdR="book" rightArm={osc(s, 2, 62, 76)} leftArm={60} mood="calm" />
        <Panel x={1080} y={220} w={720} h={260} fill="#fbf3dc">
          <text x={1440} y={300} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>A 20-DAY WASTING ILLNESS</text>
          <text x={1440} y={360} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={26} fill="#6b5536">modern scholarship · Taiping records</text>
          <text x={1440} y={410} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={26} fill="#6b5536" opacity={ramp(c.abs, wf(349, "toxic"))}>organ failure or toxic wild weeds</text>
        </Panel>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b350: the teenage son crowned over a dying city
const boyKing = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(350, "crowned"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 520]} over={<>
      <Tag x={500} y={150} text="SUICIDE — OR A PROPHET'S FATAL “MANNA”" o={ramp(c.abs, wf(350, "suicide"))} size={24} />
      <Tag x={960} y={1030} text="HONG TIANGUIFU · THE TEENAGE HEIR" o={ramp(c.abs, wf(350, "Tianguifu"))} />
    </>}>
      <Throne dark />
      <Fig x={960} y={700} scale={0.75} {...BOY} pose="sit" rightArm={osc(s, 2, 20, 40)} leftArm={20} look={osc(s, 2.4, -1, 1)} mood="worried" />
      {k > 0 && <circle cx={960} cy={380} r={120} fill="url(#tpGlow)" opacity={k * 0.6} />}
      <Fig x={1360} y={990} scale={1.05} facing={-1} {...LI} holdR="flag" rightArm={25} lean={6} mood="stern" />
      {[0, 1].map((i) => <Fig key={i} x={260 + i * 280} y={1000} scale={0.9} {...COURT(i)} pose="kneel" lean={24} nod={14} rightArm={20} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b351: 48 more days on 21 miles of wall
const fortyEight = (c: Ctx) => {
  const s = c.sec;
  const d = Math.max(1, Math.round(lerp(1, 48, ramp(c.abs, wf(351, "forty-eight"), c.dur - 1))));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<>
      <Chip text={`DAY ${d} OF 48`} o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1400} y={1030} text="vs 50,000 XIANG ARMY TROOPS" o={ramp(c.abs, wf(351, "fifty"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c8b8a0" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${i * 124} 260 l 50 -70 l 50 70 Z`} fill="#2f63b0" stroke={INK} strokeWidth={3} />)}
      <CityWall top={440} foot={1100} />
      <Fig x={500} y={440} scale={0.7} {...LI} holdR="flag" rightArm={osc(s, 1.6, 110, 150)} mood="stern" />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(800 + i * 300, 1000 + i * 300, osc(s + i, 6, 0, 1))} y={440} scale={0.6} {...TPV(i)} holdR="spear" rightArm={25} walk={s * 3 + i} nod={10} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b352–353: 19 July 1864 — the tunnel under the Taiping Gate
const tunnelAgain = (c: Ctx) => {
  const s = c.sec;
  const walkX = lerp(160, 800, Math.min(1, s / 7));
  return (
    <Stage c={c} z0={1.04} z1={1.12} focus={[1100, 700]} over={<>
      <Chip text="NANJING · 19 JULY 1864" o={ramp(c.abs, wf(352, "July"))} />
      <Tag x={1450} y={420} text="UNDER THE TAIPING GATE · 太平門" o={ramp(c.abs, wf(353, "Gate"))} />
    </>}>
      <Tunnel sec={s} />
      <Kegs x={1330} y={900} n={4} />
      <Fuse x0={120} x1={1290} y={890} burn={0} sec={s} />
      <Fig x={walkX} y={900} scale={0.9} {...SAPPER} walk={s < 7 ? s * 5.5 : undefined} rightArm={72} holdR="keg" leftArm={20} mood="stern" />
      <Fig x={1150} y={900} scale={0.9} facing={-1} {...SAPPER} pose="kneel" lean={8} nod={12} rightArm={osc(s, 1.6, 30, 55)} leftArm={40} mood="calm" />
      <Fig x={1760} y={900} scale={0.9} facing={-1} {...SAPPER} hat="none" hair="queue" holdR="shovel" lean={30} rightArm={osc(s, 1.2, 30, 75)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b354: midday — the fuse is lit
const lit = (c: Ctx) => {
  const s = c.sec;
  const burn = Math.min(0.95, Math.max(0, s - 0.4) / 2.6);
  return (
    <Stage c={c} z0={1.1} z1={1.0} focus={[900, 700]} over={<Tag x={1520} y={420} text="≈ 40,000 LB OF BLACK POWDER" o={ramp(c.abs, wf(354, "forty"))} />}>
      <Tunnel sec={s} />
      <Kegs x={1330} y={900} n={4} />
      <Fuse x0={120} x1={1290} y={890} burn={burn} sec={s} />
      <Fig x={lerp(300, -200, Math.min(1, s / 2.5))} y={900} scale={0.9} facing={-1} {...SAPPER} holdR="torch" rightArm={60} walk={s * 11} lean={12} mood="surprised" />
      <Fig x={lerp(800, -200, Math.min(1, s / 2.2))} y={900} scale={0.9} facing={-1} {...SAPPER} walk={s * 11 + 1} rightArm={osc(s, 0.5, 20, 80)} lean={12} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b355: the blast — a ramp of rubble
const blast = (c: Ctx) => {
  const s = c.sec;
  const b = ramp(c.abs, wf(355, "blast"), 0.3);
  const fade = ramp(c.abs, wf(355, "blast") + 0.5, 2.4);
  const ramp2 = ramp(c.abs, wf(355, "dropped"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={1030} text="A RAMP OF RUBBLE INTO THE HEAVENLY CAPITAL" o={ramp(c.abs, wf(355, "ramp"))} />}>
      <rect width={1920} height={1080} fill="#a8b8c8" />
      <CityWall top={380} foot={880} />
      {b > 0 && <path d="M 700 880 L 720 480 L 860 360 L 1060 360 L 1200 480 L 1220 880 Z" fill="#a8b8c8" stroke={INK} strokeWidth={6} />}
      {ramp2 > 0 && <path d={`M 560 900 L ${lerp(960, 760, ramp2)} ${lerp(880, 520, ramp2)} L ${lerp(960, 1160, ramp2)} ${lerp(880, 520, ramp2)} L 1360 900 Z`} fill="#8f8070" stroke={INK} strokeWidth={6} />}
      {b > 0 && Array.from({ length: 10 }, (_, i) => <rect key={i} x={960 + Math.cos(i * 0.9) * 500 * fade} y={600 - Math.sin(i * 0.9 + 0.3) * 600 * fade + 900 * fade * fade} width={60} height={40} fill="#8f949c" stroke={INK} strokeWidth={4} transform={`rotate(${i * 40 + s * 90} ${960 + Math.cos(i * 0.9) * 500 * fade} ${600 - Math.sin(i * 0.9 + 0.3) * 600 * fade + 900 * fade * fade})`} />)}
      {b > 0 && <g opacity={1 - fade}><circle cx={960} cy={620} r={520 * b} fill="#ffcf5a" opacity={0.85} /><circle cx={960} cy={620} r={330 * b} fill="#fff4c8" /></g>}
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={760 + i * 100} cy={lerp(700, 200, fade) - i * 30} r={90 + i * 20} fill="#777" opacity={0.6 * fade} />)}
      <rect x={-20} y={880} width={1960} height={200} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b356–357: the Xiang veterans pour through — an apocalypse
const pourIn = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={150} text="NOT A SURRENDER — AN APOCALYPSE" o={ramp(c.abs, wf(357, "apocalypse"))} size={36} />}>
      <rect width={1920} height={1080} fill="#8a8a8a" />
      <CityWall top={380} foot={880} />
      <path d="M 560 900 L 760 520 L 1160 520 L 1360 900 Z" fill="#8f8070" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={600 + i * 150 + 30 * Math.sin(s + i)} cy={460 - ((s * 40 + i * 50) % 200)} r={120} fill="#666" opacity={0.55} />)}
      {Array.from({ length: 7 }, (_, i) => {
        const ph = (s * 0.18 + i * 0.14) % 1;
        return <Fig key={i} x={lerp(400 + (i % 3) * 110, 900 + (i % 3) * 60, ph)} y={lerp(1040, 540, ph)} scale={lerp(0.9, 0.5, ph)} {...XIANG(i)} holdR={i % 3 === 0 ? "flag" : "spear"} rightArm={i % 3 === 0 ? 150 : 40} walk={s * 9 + i} lean={14} mood="angry" />;
      })}
      <Fig x={150} y={1010} scale={1.0} {...GQ} rightArm={osc(s, 0.7, 110, 160)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b358: starving defenders fight room by room
const lastStand = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="ROOM BY ROOM, THROUGH BURNING LANES" o={ramp(c.abs, wf(358, "room"))} />}>
      <rect width={1920} height={1080} fill="#3a2020" />
      {[200, 640, 1080, 1520].map((x, i) => <g key={x} stroke={INK} strokeWidth={5}><rect x={x - 180} y={420} width={360} height={420} fill="#5a3a30" /><Flames x={x - 180} y={430} w={360} h={140 + 20 * (i % 2)} sec={s + i} /></g>)}
      <rect x={-20} y={840} width={1960} height={240} fill="#2a2020" stroke={INK} strokeWidth={5} />
      <Fig x={760} y={990} scale={1.05} {...TPV(0)} holdR="sword" rightArm={osc(s, 0.5, 60, 150)} lean={osc(s, 0.5, -4, 14)} mood="angry" />
      <Fig x={1100} y={990} scale={1.05} facing={-1} {...XIANG(0)} holdR="spear" rightArm={osc(s + 0.25, 0.5, 30, 100)} lean={osc(s + 0.25, 0.5, -4, 14)} mood="angry" />
      <Fig x={1400} y={1000} scale={0.9} facing={-1} {...XIANG(1)} holdR="sword" rightArm={osc(s, 0.6, 90, 150)} lean={osc(s, 0.6, -6, 14)} mood="angry" />
      <Fig x={420} y={1000} scale={0.9} {...TPV(2)} holdR="spear" rightArm={osc(s, 0.7, 30, 80)} lean={osc(s, 0.7, -6, 14)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b359: days of looting, arson and slaughter
const sack = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 500]} vig={false} over={<Tag x={960} y={1030} text="DAYS OF LOOTING, ARSON AND SLAUGHTER" o={ramp(c.abs, wf(359, "looting"))} />}>
      <rect width={1920} height={1080} fill="#2a1414" />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={i * 220 - 20} y={460 + (i % 3) * 40} width={200} height={440} fill="#3a2a2a" stroke={INK} strokeWidth={4} /><Flames x={i * 220 - 20} y={470 + (i % 3) * 40} w={200} h={160} sec={s + i} /></g>)}
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={(i * 340 + s * 20) % 1920} cy={lerp(400, 80, ((s * 0.15 + i * 0.2) % 1))} r={140} fill="#555" opacity={0.5} />)}
      <rect x={-20} y={900} width={1960} height={180} fill="#1a1010" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <Fig key={i} x={((i * 700 + s * 90) % 2300) - 200} y={1000} scale={0.8} {...XIANG(i)} holdR="keg" rightArm={100} leftArm={100} walk={s * 6 + i} mood="sly" />)}
      <Banner x={1700} y={900} h={380} text="太" wave={s * 1.2} s={0.7} />
    </Stage>
  );
};

export const p19: Shot[] = [
  { b: 340, kind: "draw", note: "The throne room: Hong points down at kneeling Li Xiucheng; faint figures of the Father and the Elder Brother behind him: 'WHO DARES SPEAK OF RETREAT?'", draw: mandates },
  { b: 342, kind: "draw", note: "A ring of spears around Nanjing's wall; above, glowing angels descend in Hong's imagination; Hong on the wall, arms raised", draw: angels },
  { b: 343, kind: "draw", note: "Courtiers kneel crying NO RICE; then the overgrown palace garden: Hong bends and tears up weeds and dandelions; a pot boils", draw: weeds },
  { b: 343, w: 34, kind: "draw", note: "Hong holds up a plate of dark weed cakes: 甜露 TIANLU 'SWEET DEW' — MANNA; courtiers eat, worried: EAT WEEDS — AND WAIT", draw: manna },
  { b: 345, kind: "draw", note: "Mid-May 1864: Hong lies shaking on his bed, a plate of weed cakes beside it; an attendant fans him", draw: ill },
  { b: 346, kind: "draw", note: "A black memorial tablet 天王洪秀全 between two candles: 1814–1864 · DIED 1 JUNE 1864 · AGE 50", draw: died },
  { b: 347, kind: "draw", note: "Split: Li Xiucheng writing his confession in a cell — POISON, IN DESPAIR (echoed in Qing reports) / a scholar with books — A 20-DAY WASTING ILLNESS (organ failure or toxic weeds)", draw: accounts },
  { b: 350, kind: "draw", note: "The boy king Hong Tianguifu on the huge dim throne, crown too big, glancing about; Li stands guard; courtiers kneel", draw: boyKing },
  { b: 351, kind: "draw", note: "Li Xiucheng and a few gaunt defenders patrol the wall; blue Xiang tents fill the horizon: DAY 1 → 48 OF 48 · vs 50,000", draw: fortyEight },
  { b: 352, kind: "draw", note: "19 July 1864 — the cold open returns: Xiang sappers carry kegs into the timbered tunnel UNDER THE TAIPING GATE 太平門", draw: tunnelAgain },
  { b: 354, kind: "draw", note: "Midday: the fuse is lit and sparks race to the kegs; the sappers run: ≈ 40,000 LB OF BLACK POWDER", draw: lit },
  { b: 355, kind: "draw", note: "The blast: a flash, a section of the Ming wall flung up in blocks, then a broad sloping ramp of rubble", draw: blast },
  { b: 356, kind: "draw", note: "Xiang veterans charge up the rubble ramp through the smoke, Zeng Guoquan urging them on: NOT A SURRENDER — AN APOCALYPSE", draw: pourIn },
  { b: 358, kind: "draw", note: "Burning lanes: a starving Taiping defender crosses swords with Xiang soldiers; others fight on: ROOM BY ROOM", draw: lastStand },
  { b: 359, kind: "draw", note: "Wide: the city burns under smoke, a torn 太 banner; soldiers carry off loot: DAYS OF LOOTING, ARSON AND SLAUGHTER (no bodies shown)", draw: sack },
];
