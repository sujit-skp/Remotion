// Part 14 (32:30–35:00): chapter 4 end — Shi Dakai alone, Hong's brothers, Shi's exodus and death on the Dadu, the
// cold fire of Jintian, the Qing too weak to finish it — and chapter 5 "The scholar's army": Zeng Guofan (beats 261–278).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Banner, CJK, Candle, Chip, CityWall, Coin, Desk, Fig, Flames, INK, Karst, Panel, Stage, Stamp, Tag, lerp, look, osc, popIn, ramp, wf, Seat,
} from "../draw";

const KING = { ...look("hongKing"), holdL: "none" as const, holdR: "none" as const };
const SHI = look("shi");
const ZENG = look("zeng");
const BROTHER = (i: number) => ({ ...look("rengan"), coat: i ? "#8a6a2a" : "#9a7a3a", badge: "王", hatColor: i ? "#8a6a2a" : "#9a7a3a", beard: i ? ("goatee" as const) : ("moustache" as const), holdR: "none" as const });
const SHIMEN = (i: number) => ({ ...look("tpSoldier"), coat: i % 2 ? "#2c8f95" : "#36a0a6", trim: P.gold });
const VET = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
const DADU = p(102.25, 29.3);

const Street: React.FC<{ g?: number }> = ({ g = 840 }) => (
  <g>
    <rect width={1920} height={1080} fill="url(#tpSky)" />
    {[160, 560, 960, 1360, 1760].map((x, i) => (
      <g key={x} stroke={INK} strokeWidth={5}>
        <rect x={x - 160} y={g - 330} width={320} height={330} fill={["#e9d3a6", "#f2c98a", "#e8b990", "#efdcb2", "#e9d3a6"][i]} />
        <path d={`M ${x - 190} ${g - 320} L ${x} ${g - 420} L ${x + 190} ${g - 320} Z`} fill="#3d4a5c" />
      </g>
    ))}
    <rect x={-20} y={g} width={1960} height={1100 - g} fill="#c9a77a" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- b261: only Shi survived — cheered in the streets
const cheered = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="ONLY SHI DAKAI SURVIVED" o={ramp(c.abs, wf(261, "survived"))} />}>
      <Street />
      <Fig x={lerp(300, 900, Math.min(1, s / 6))} y={990} scale={1.1} {...SHI} holdR="scroll" rightArm={70} walk={s < 6 ? s * 5 : undefined} mood="stern" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={1200 + i * 170} y={1000 + (i % 2) * 20} scale={0.85} facing={-1} {...VET(i)} holdR={i % 2 ? "spear" : "none"} rightArm={osc(s + i, 0.8, 120, 165)} leftArm={i % 2 ? 20 : osc(s + i, 0.8, 165, 120)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b262–263: Hong, terrified, trusts only his bloodline
const bloodline = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(263, "bloodline"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[700, 540]} over={<>
      <Tag x={1400} y={150} text="HIS POPULARITY TERRIFIED HONG" o={ramp(c.abs, wf(262, "terrified"))} />
      <Tag x={1400} y={1030} text="TRUST NOBODY OUTSIDE HIS OWN BLOODLINE" o={k} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#7a2a3a" />
      <rect x={180} y={160} width={700} height={520} fill="#a9cfe0" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${260 + i * 100} 600)`}><circle r={30} fill="#fbfaf6" stroke={INK} strokeWidth={4} /><rect x={-26} y={26} width={52} height={60} rx={14} fill={i % 2 ? "#f3b82c" : "#2c8f95"} stroke={INK} strokeWidth={4} /><line x1={-24} y1={30} x2={-40 + 10 * Math.sin(s * 6 + i)} y2={-20} stroke={INK} strokeWidth={5} /></g>)}
      <path d={`M 180 160 L ${lerp(500, 420, osc(s, 4, 0, 1))} 160 Q ${lerp(440, 360, osc(s, 4, 0, 1))} 420 380 680 L 180 680 Z`} fill="#c8323a" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={860} width={1960} height={220} fill="#5a2020" stroke={INK} strokeWidth={5} />
      <Fig x={1000} y={1000} scale={1.15} facing={-1} {...KING} rightArm={lerp(80, 120, osc(s, 2, 0, 1))} leftArm={30} lean={10} look={-1} mood="worried" />
      {/* red thread of blood linking him to two brothers */}
      <g opacity={k}>
        <path d="M 1080 640 Q 1300 520 1500 700 M 1080 640 Q 1400 460 1740 700" stroke={P.crimson} strokeWidth={8} fill="none" strokeDasharray="14 8" />
        <Fig x={1500} y={1000} scale={0.9} facing={-1} {...BROTHER(0)} rightArm={osc(s, 1.4, 40, 90)} mood="sly" />
        <Fig x={1740} y={1000} scale={0.9} facing={-1} {...BROTHER(1)} rightArm={osc(s + 0.5, 1.4, 40, 90)} mood="smug" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b264: Shi sidelined; the brothers Hong Renfa and Hong Renda
const brothers = (c: Ctx) => {
  const s = c.sec;
  const grab = ramp(c.abs, wf(264, "elevated"), 1.0);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={460} y={1030} text="HONG RENFA" o={ramp(c.abs, wf(264, "Renfa"))} />
      <Tag x={1460} y={1030} text="HONG RENDA" o={ramp(c.abs, wf(264, "Renda"))} />
      <Tag x={960} y={150} text="INCOMPETENT · GRASPING · SET TO WATCH SHI" o={ramp(c.abs, wf(264, "incompetent"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#e8c070" />
      {[160, 1760].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={860} fill="#c8323a" stroke={INK} strokeWidth={5} />)}
      <rect x={-20} y={860} width={1960} height={220} fill="#a0603a" stroke={INK} strokeWidth={5} />
      {/* one brother scoops coins, the other snatches Shi's seal; Shi stands between them */}
      <Fig x={460} y={990} scale={1.05} {...BROTHER(0)} rightArm={osc(s, 0.8, 60, 100)} lean={12} mood="sly" />
      {[0, 1, 2].map((i) => <Coin key={i} x={560 + i * 30} y={lerp(760, 700, osc(s + i * 0.3, 0.8, 0, 1))} r={14} />)}
      <Fig x={960} y={990} scale={1.1} {...SHI} holdR={grab > 0.5 ? "none" : "seal"} rightArm={lerp(80, 20, grab)} nod={10} mood="worried" />
      <Fig x={1460} y={990} scale={1.05} facing={-1} {...BROTHER(1)} holdR={grab > 0.5 ? "seal" : "none"} rightArm={lerp(40, 100, grab)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b265–266: June 1857 — Shi marches out with the finest veterans
const exodus = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="JUNE 1857" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={500} y={150} text="HE WAS NEXT ON THE BLOCK" o={ramp(c.abs, wf(265, "next"))} />
      <Tag x={1400} y={1030} text="THE FINEST VETERANS — 100,000 OR MORE, BY SOME ESTIMATES" o={ramp(c.abs, wf(266, "finest"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#f0c898" />
      <circle cx={300} cy={260} r={110} fill="#ffe08a" />
      <CityWall top={340} foot={820} />
      <path d="M 1400 820 L 1400 580 Q 1540 480 1680 580 L 1680 820 Z" fill="#1a1414" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={820} width={1960} height={260} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {/* a long column files out of the gate, westward (to the left) */}
      {Array.from({ length: 8 }, (_, i) => {
        const ph = Math.min(1, (s * 0.07 + i * 0.12) % 1.2);
        return <Fig key={i} x={lerp(1540, -200, ph)} y={lerp(860, 1010, ph)} scale={lerp(0.55, 0.9, ph)} facing={-1} {...(i === 0 ? SHI : SHIMEN(i))} holdR={i === 0 ? "sword" : i % 3 === 1 ? "flag" : "spear"} rightArm={i === 0 ? 30 : 25} walk={s * 5 + i} mood="stern" />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b268: they never came back to defend Nanjing
const neverBack = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 500]} over={<Tag x={960} y={1030} text="100,000 HARDENED FIGHTERS — NEVER CAME BACK" o={ramp(c.abs, wf(268, "never"))} />}>
      <rect width={1920} height={1080} fill="#b8c0c8" />
      <CityWall top={420} foot={1100} />
      <Banner x={1500} y={420} h={360} text="天" wave={s * 1.2} dir={-1} s={0.8} />
      <Fig x={lerp(300, 1100, osc(s, 8, 0, 1))} y={420} scale={0.6} facing={osc(s, 8, 0, 1) > 0.5 ? -1 : 1} {...VET(0)} holdR="spear" rightArm={25} walk={s * 4} nod={10} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b269–270: Yang "innocent after all" — his murder made a holiday
const holiday = (c: Ctx) => {
  const s = c.sec;
  const hol = ramp(c.abs, wf(270, "holiday"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="YANG: “INNOCENT AFTER ALL”" o={ramp(c.abs, wf(270, "innocent"))} />
      <Tag x={1400} y={150} text="“ASCENDED TO HEAVEN”" o={ramp(c.abs, wf(270, "ascended"))} />
      <Tag x={960} y={1030} text="THE DAY OF HIS MURDER BECOMES A HOLIDAY" o={hol} />
    </>}>
      <rect width={1920} height={1080} fill="#e8c070" />
      <rect x={-20} y={860} width={1960} height={220} fill="#a0603a" stroke={INK} strokeWidth={5} />
      <rect x={820} y={300} width={280} height={420} rx={14} fill="#2f9a57" stroke={INK} strokeWidth={6} />
      {Array.from("東王").map((ch, i) => <text key={i} x={960} y={460 + i * 150} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={110} fill={P.gold}>{ch}</text>)}
      <rect x={760} y={720} width={400} height={40} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      {[700, 1220].map((x, i) => <g key={x} transform={`rotate(${4 * Math.sin(s * 1.6 + i)} ${x} 200)`}><line x1={x} y1={200} x2={x} y2={250} stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={290} rx={34} ry={44} fill={P.crimson} stroke={INK} strokeWidth={4} /></g>)}
      <Fig x={560} y={990} scale={1.1} {...KING} pose="kneel" lean={osc(s, 2.4, 10, 34)} rightArm={osc(s, 2.4, 80, 120)} leftArm={osc(s, 2.4, 80, 120)} mood="calm" />
      {/* veterans watch, arms folded, unconvinced */}
      {[0, 1].map((i) => <Fig key={i} x={1400 + i * 200} y={1000} scale={0.9} facing={-1} {...VET(i + 1)} rightArm={95} leftArm={95} nod={-6} mood="sly" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b271–272: the fire of Jintian had gone cold
const coldFire = (c: Ctx) => {
  const s = c.sec;
  const dim = ramp(c.abs, wf(272, "cold") - 1, 1.2);
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 640]} over={<>
      <Tag x={500} y={150} text="ALMOST NO VETERAN BELIEVED IT" o={ramp(c.abs, wf(271, "veteran"))} />
      <Tag x={1400} y={1030} text="THE FIRE OF JINTIAN HAD GONE COLD" o={ramp(c.abs, wf(272, "fire"))} />
    </>}>
      <Karst sec={s} g={860} dusk />
      <rect width={1920} height={1080} fill="#0a1030" opacity={0.4} />
      <ellipse cx={960} cy={880} rx={140} ry={30} fill="#3a3030" stroke={INK} strokeWidth={4} />
      <g opacity={1 - dim}><Flames x={880} y={880} w={160} h={100} sec={s} /></g>
      {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${940 + i * 20} ${860 - ((s * 40 + i * 30) % 140)} q 10 -20 0 -40`} stroke="#888" strokeWidth={5} fill="none" opacity={dim * 0.7} />)}
      <Seat x={680} y={960} c="#6a5a48" />
      <Seat x={1240} y={960} c="#6a5a48" />
      <Fig x={680} y={960} scale={1.0} {...VET(0)} pose="sit" lean={10} nod={14} holdR="spear" rightArm={osc(s, 1.6, 55, 80)} mood="worried" />
      <Fig x={1240} y={960} scale={1.0} facing={-1} {...VET(2)} pose="sit" lean={8} nod={18} rightArm={20} leftArm={osc(s, 3, 40, 60)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b273–274: the Qing should have ended it in 1857 — it had no army
const noArmy = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(274, "barely"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="THE QING SHOULD HAVE ENDED IT IN 1857" o={ramp(c.abs, wf(273, "ended"))} size={26} />
      <Tag x={1400} y={1030} text="ITS IMPERIAL ARMY BARELY EXISTED" o={k} />
    </>}>
      <rect width={1920} height={1080} fill="#c8c0a8" />
      <rect x={-20} y={760} width={1960} height={320} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      {[300, 700, 1100, 1500].map((x, i) => <path key={x} d={`M ${x - 110} 780 l 110 -150 l 110 150 Z`} fill="#2552c4" stroke={INK} strokeWidth={4} opacity={i % 2 ? 0.45 : 0.8} transform={i === 3 ? `rotate(${12} ${x} 780)` : undefined} />)}
      <Desk x={960} y={820} w={360} />
      <Panel x={820} y={640} w={280} h={170} fill="#fbf3dc">
        {[0, 1, 2, 3].map((r) => <line key={r} x1={850} y1={680 + r * 32} x2={1070} y2={680 + r * 32} stroke="#b9a37a" strokeWidth={5} strokeDasharray={r === 0 ? "0" : "6 20"} />)}
      </Panel>
      <Fig x={760} y={1000} scale={1.05} {...look("lihz")} hat="official" coat="#2f4a7a" rightArm={osc(s, 1.4, 80, 130)} nod={10} mood="worried" />
      <Seat x={1300} y={1010} s={0.85} />
      <Fig x={1300} y={1010} scale={0.85} facing={-1} {...look("qingSoldier")} holdR="none" pose="sit" lean={-14} nod={-20} rightArm={20} mood="calm" />
      <Fig x={lerp(1520, 1800, osc(s, 9, 0, 1))} y={1010} scale={0.85} facing={Math.sin((2 * Math.PI * s) / 9) > 0 ? 1 : -1} {...look("qingSoldier")} holdR="musket" rightArm={20} walk={s * 3} nod={12} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b275: the mirror opposite — a rigid Confucian scholar
const mirror = (c: Ctx) => {
  const s = c.sec;
  const z = ramp(c.abs, wf(275, "rigid"), 0.8);
  const doom = ramp(c.abs, wf(275, "doom"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={480} y={1030} text="HONG XIUQUAN" o={1} size={24} />
      <Tag x={1440} y={1030} text="A RIGID, HYPER-DISCIPLINED CONFUCIAN SCHOLAR" o={z} size={22} />
    </>}>
      <rect width={960} height={1080} fill="#3a1414" />
      <circle cx={480} cy={480} r={380} fill="#c8323a" opacity={0.35} />
      <Fig x={480} y={960} scale={1.3} {...KING} holdR="sword" rightArm={osc(s, 1, 120, 160)} mood="angry" />
      <rect x={960} width={960} height={1080} fill="#2a2e3a" />
      <rect x={960} width={960} height={1080} fill="#c9b08a" opacity={z} />
      <g opacity={0.15 + 0.85 * z}>
        <Desk x={1560} y={780} w={360} />
        <Candle x={1700} y={780} sec={s} />
        <Fig x={1420} y={990} scale={1.25} {...ZENG} pose="sit" lean={14} nod={10} holdR="brush" rightArm={osc(s, 0.8, 62, 78)} leftArm={50} mood="stern" />
      </g>
      <rect x={952} y={0} width={16} height={1080} fill="#cfd6dc" stroke={INK} strokeWidth={4} />
      {doom > 0 && <path d="M 1840 220 L 1810 340 L 1870 460 L 1820 580" stroke="#1a1010" strokeWidth={10} fill="none" opacity={doom} />}
      <text x={1440} y={140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={ramp(c.abs, wf(275, "reinvent"))}>REINVENTS CHINESE WARFARE</text>
      <text x={1440} y={190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.crimson} opacity={doom}>— AND SEALS THE QING'S DOOM</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b276–277: meet Zeng Guofan
const meetZeng = (c: Ctx) => {
  const s = c.sec;
  const k = popIn(c.abs, wf(276, "Zeng"));
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 540]} over={<>
      <Tag x={500} y={1030} text="HONG: THE REJECTED OUTSIDER'S FURY" o={ramp(c.abs, wf(277, "fury"))} size={24} />
      <Tag x={1400} y={1030} text="ZENG: EVERYTHING HONG TRIED TO BURN" o={ramp(c.abs, wf(277, "everything"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#c9b08a" />
      <rect width={1920} height={1080} fill="url(#tpShade)" />
      <g transform={`translate(960 600) scale(${k}) translate(-960 -600)`}>
        <Fig x={960} y={940} scale={1.5} {...ZENG} holdR="brush" rightArm={osc(s, 2, 80, 110)} mood="stern" />
        <text x={960} y={190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={84} fill={INK}>ZENG GUOFAN</text>
        <text x={960} y={250} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={54} fill={P.crimsonDeep}>曾國藩</text>
      </g>
      <g opacity={ramp(c.abs, wf(277, "fury"), 0.5) * 0.9}>
        <Flames x={60} y={1000} w={340} h={180} sec={s} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b278: born 1811 in Hunan; jinshi at 27; the Hanlin Academy
const hanlin = (c: Ctx) => {
  const s = c.sec;
  const pass = ramp(c.abs, wf(278, "jinshi") - 0.2, 0.25);
  const han = ramp(c.abs, wf(278, "Hanlin"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="HUNAN · BORN 1811" o={ramp(c.abs, c.from + 0.2)} />
      <Stamp x={1500} y={300} text="PASSED" year="JINSHI · AGE 27" k={pass} color="#1f7a3a" />
      <Tag x={960} y={1030} text="THE HANLIN ACADEMY — CROWN JEWEL OF THE QING STATE" o={han} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#e8d8b0" />
      {[160, 560, 1360, 1760].map((x) => <rect key={x} x={x - 26} y={0} width={52} height={840} fill="#6a3a2a" stroke={INK} strokeWidth={5} />)}
      <rect x={-20} y={840} width={1960} height={240} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      <rect x={760} y={160} width={400} height={110} rx={8} fill="#1f2d5c" stroke={INK} strokeWidth={5} />
      <text x={960} y={240} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill={P.gold}>翰林院</text>
      <Desk x={760} y={760} w={340} />
      <Seat x={640} y={970} s={1.1} />
      <Fig x={640} y={970} scale={1.1} {...ZENG} hat={han > 0.5 ? "official" : "skullcap"} outfit={han > 0.5 ? "official" : "gown"} coat={han > 0.5 ? "#1f2d5c" : "#5b6c8a"} beard="none" pose="sit" lean={14} nod={10} holdR="brush" rightArm={osc(s, 0.8, 62, 78)} leftArm={50} mood="calm" />
      {[0, 1].map((i) => <Fig key={i} x={1300 + i * 220} y={980} scale={0.95} facing={-1} {...look("zeng")} beard={i ? "goatee" : "long"} beardColor="#8a8a8a" coat={["#3a4a6a", "#4a3a5a"][i]} holdR="scroll" rightArm={osc(s + i, 2, 70, 100)} mood="calm" />)}
    </Stage>
  );
};

export const p14: Shot[] = [
  { b: 261, kind: "draw", note: "Shi Dakai walks a Tianjing street carrying state papers; veterans cheer him: ONLY SHI DAKAI SURVIVED", draw: cheered },
  { b: 262, kind: "draw", note: "Hong peeks from behind his palace curtain at the cheering crowd; a red blood-thread links him to his two brothers: TRUST NOBODY OUTSIDE HIS OWN BLOODLINE", draw: bloodline },
  { b: 264, kind: "draw", note: "Hong Renfa scoops coins while Hong Renda snatches Shi's seal from his hand: INCOMPETENT · GRASPING · SET TO WATCH SHI", draw: brothers },
  { b: 265, kind: "draw", note: "June 1857, dawn: a long column led by Shi files out of Nanjing's gate heading west: THE FINEST VETERANS — 100,000 OR MORE", draw: exodus },
  {
    b: 267,
    kind: "terrain",
    note: "3D China: Shi's six-year campaign west and south-west, ending at the Dadu River in Sichuan, 1863 — captured and executed",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 114.0, lat: 29.5, dist: 3600, pitch: 62 },
      { at: 1, lon: 105.0, lat: 28.5, dist: 3000, pitch: 56 },
    ],
    date: "1857–1863",
    layers: [
      { city: PL.nanjing, text: "TIANJING", at: 0.02 },
      { route: [PL.nanjing, p(117.0, 30.5), p(115.9, 28.7), p(112.9, 26.9), p(110.3, 25.3), p(106.7, 26.6), p(104.0, 27.9), DADU], color: "#2c8f95", at: 0.08, dur: 0.6 },
      { pin: DADU, title: "DADU RIVER, SICHUAN", sub: "captured and executed, 1863", at: 0.72 },
    ],
  },
  { b: 268, kind: "draw", note: "Nanjing's wall-walk almost empty, a single sentry pacing by a sagging 天 banner: 100,000 HARDENED FIGHTERS — NEVER CAME BACK", draw: neverBack },
  { b: 269, kind: "draw", note: "Hong kneels before a green 東王 memorial tablet between red lanterns; veterans watch with arms folded: 'INNOCENT AFTER ALL' · 'ASCENDED TO HEAVEN' · A HOLIDAY", draw: holiday },
  { b: 271, kind: "draw", note: "Dusk in the hills: two veterans hunch by a campfire that dies to smoke: THE FIRE OF JINTIAN HAD GONE COLD", draw: coldFire },
  { b: 273, kind: "draw", note: "A half-empty Qing camp: an official stares at a roster of blank lines, one soldier asleep, another wandering: ITS IMPERIAL ARMY BARELY EXISTED", draw: noArmy },
  { b: 275, kind: "draw", note: "Mirror split: Hong, fiery, sword raised / a calm scholar writing by candlelight (Zeng) brightens in: REINVENTS CHINESE WARFARE — AND SEALS THE QING'S DOOM", draw: mirror },
  { b: 276, kind: "draw", note: "Chapter 5: ZENG GUOFAN 曾國藩 pops up large, brush in hand; flames at the edge: the rejected outsider's fury vs everything Hong tried to burn", draw: meetZeng, sfx: [[0.05, "card"]] },
  { b: 278, kind: "draw", note: "The 翰林院 Hanlin Academy: Zeng writes at his desk, his gown turning to an official's robe; PASSED — JINSHI · AGE 27; senior scholars read", draw: hanlin, sfx: [[0.5, "pin"]] },
];
