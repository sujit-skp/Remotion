// Part 4 (7:30–10:00): chapter 2 from b64 (Zeng Guofan) through 1860 — Palikao, the flight to Rehe, the Old Summer Palace
// burned, Rehe, Yi at the memorials — to b80 (Sushun). Host: map, two closes, the ruins photo, Narrator in Rehe.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Chip, Cloud, Desk, Edict, Fig, Flames, Gate, Hall, INK, Interior, Memorials, Narrator, Pavilion, PalaceWall, Paving, Photo, Pine, Sedan, Sky, Smoke,
  Stage, Tag, TILE, lerp, look, osc, ramp, wf,
} from "../draw";

const ZENG = { outfit: "official" as const, coat: "#2a4a3a", hat: "official" as const, hatColor: P.crimson, hair: "queue" as const, beard: "goatee" as const, beardColor: "#4a4440", mood: "stern" as const };
const BANNERMAN = { outfit: "qsoldier" as const, coat: "#f2c41f", trim: P.crimson, hat: "rattan" as const, hair: "queue" as const };
const FRENCH = { ...look("allied"), coat: "#2a3a7a", trim: P.crimson, hatColor: "#c0392b" };

// ---------------------------------------------------------------- b64: an empty treasury, idle Banner troops — power to Han generals
const treasury = (c: Ctx) => {
  const s = c.sec;
  const hand = ramp(c.abs, wf(64, "hand"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={420} y={150} text="TREASURY: EMPTY" o={ramp(c.abs, wf(64, "treasury"))} size={28} />
      <Tag x={1000} y={150} text="BANNER ARMIES: EXPOSED" o={ramp(c.abs, wf(64, "Banner"))} size={26} />
      <Tag x={1500} y={250} text="ZENG GUOFAN · HAN SCHOLAR-GENERAL" o={ramp(c.abs, wf(64, "Zeng"))} size={24} />
    </>}>
      <Interior lamp={false} />
      {[260, 470].map((x, i) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 90} y={800} width={180} height={110} fill="#7a4a22" />
          <path d={`M ${x - 90} 800 L ${x - 70} ${700 - i * 10} L ${x + 110} ${700 - i * 10} L ${x + 90} 800 Z`} fill="#8a5a2b" />
          <rect x={x - 76} y={812} width={152} height={30} fill="#2a1d14" />
        </g>
      ))}
      <Fig x={850} y={960} scale={0.56} {...BANNERMAN} pose="sit" holdR="spear" rightArm={30} nod={20} mood="calm" />
      <Fig x={1050} y={960} scale={0.56} {...BANNERMAN} coat="#f1ede2" pose="sit" leftArm={osc(s, 1.6, 120, 150)} nod={-6} mood="happy" />
      <Fig x={1360} y={980} scale={0.66} {...look("xianfeng")} facing={1} holdR="sword" rightArm={lerp(30, 95, hand)} mood="worried" />
      <Fig x={lerp(1800, 1640, hand)} y={980} scale={0.66} {...ZENG} facing={-1} walk={hand > 0 && hand < 1 ? s * 5 : undefined} leftArm={lerp(14, 90, hand)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b65: the road to Beijing (map)
const roadMap: Shot = {
  b: 65,
  kind: "terrain",
  note: "3D map: British and French arrows from the coast past Tianjin up the road to Beijing, 1860; host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 117.2, lat: 39.6, dist: 1500, pitch: 70 },
    { at: 1, lon: 116.9, lat: 39.8, dist: 1300, pitch: 66 },
  ],
  host: "r",
  mood: "surprised",
  layers: [
    { city: PL.beijing, text: "BEIJING", capital: true, at: 0.05 },
    { city: PL.tianjin, text: "TIANJIN", at: 0.1 },
    { route: [[118.2, 38.95], [117.2, 39.1], [116.75, 39.85], [116.45, 39.92]], color: "#3a6ad8", dur: 2.4, w: 10, at: 0.05 },
    { label: [119.2, 38.3], text: "BRITAIN + FRANCE · 1860", size: 30, at: 0.25 },
  ],
};

// ---------------------------------------------------------------- b66: Palikao Bridge — Qing cavalry against rifles and guns
const palikao = (c: Ctx) => {
  const s = c.sec;
  const flash = (ph: number) => Math.max(0, Math.sin(s * 2.4 + ph)) ** 8;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="PALIKAO BRIDGE · SEPTEMBER 1860" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="JUST MILES FROM THE CAPITAL" o={ramp(c.abs, wf(66, "miles"))} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={640} width={2040} height={540} fill="#b9a26a" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={700} width={2040} height={90} fill="#6aa0c0" stroke={INK} strokeWidth={4} />
      <path d="M 760 700 Q 960 600 1160 700 L 1160 720 Q 960 640 760 720 Z" fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Smoke x={1500} y={640} s={0.8} sec={s} c="#8a8480" />
      {[0, 1, 2].map((i) => (
        <Fig key={`q${i}`} x={160 + i * 230 + osc(s, 2.6, 0, 70, i)} y={990 - (i % 2) * 30} scale={0.56} {...BANNERMAN} coat={["#f2c41f", "#f1ede2", "#c0392b"][i]}
          facing={1} holdR={i === 1 ? "flag" : "spear"} rightArm={i === 1 ? 30 : osc(s, 1, 60, 120, i)} walk={s * 6 + i} mood="angry" />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={`e${i}`}>
          <Fig x={1300 + i * 190} y={990 - (i % 2) * 30} scale={0.56} {...(i === 1 ? FRENCH : look("redcoat"))} facing={-1} rightArm={95} mood="stern" />
          <circle cx={1300 + i * 190 - 150} cy={880 - (i % 2) * 18} r={34 * flash(i * 1.3)} fill="#fff2b0" stroke={INK} strokeWidth={3} opacity={flash(i * 1.3)} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b68–b69: "an autumn hunting tour" — the court flees north
const flight1860 = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / c.dur);
  return (
    <Stage c={c} z0={1} z1={1.04} pan={[-80, 0]} over={<>
      <Chip text="SEPTEMBER 1860 · BEIJING → REHE" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1100} y={170} text={'"AN AUTUMN HUNTING TOUR"'} o={ramp(c.abs, wf(68, "autumn"))} size={30} dark={false} />
      <Tag x={760} y={1035} text="A PANICKED RETREAT" o={ramp(c.abs, wf(69, "panicked"))} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <Smoke x={300} y={560} s={1} sec={s} c="#6a5a58" />
      <Smoke x={520} y={560} s={0.8} sec={s + 2} c="#6a5a58" />
      <Gate x={420} y={760} s={0.62} />
      <rect x={-60} y={760} width={2200} height={420} fill="#c9b27a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${lerp(0, 700, k)} 0)`}>
        <Sedan x={760} y={930} s={0.72} />
        {[660, 860].map((x, i) => <Fig key={x} x={x} y={990} scale={0.5} {...look("guard")} hat="rattan" holdR="pole" rightArm={160} walk={s * 6 + i} facing={1} />)}
        <Fig x={1060} y={990} scale={0.5} {...look("guard")} holdR="flag" rightArm={30} walk={s * 6} facing={1} />
        <Fig x={420} y={990} scale={0.5} {...look("eunuch")} walk={s * 6 + 1} facing={1} holdR="lantern" rightArm={30} />
        <Fig x={260} y={990} scale={0.5} {...look("yi")} walk={s * 6 + 2} facing={1} mood="worried" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b70: Prince Gong left behind to face the armies
const gongAlone = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={560} y={150} text="PRINCE GONG · AGED 27 · LEFT BEHIND" o={ramp(c.abs, wf(70, "Prince"))} size={28} />}>
      <Sky />
      <Cloud x={300} y={160} />
      <PalaceWall y={430} h={400} x0={-60} x1={760} />
      <Paving y={830} />
      <Fig x={560} y={1000} scale={0.72} {...look("gong")} facing={1} rightArm={osc(s, 2.2, 40, 70)} mood="worried" nod={osc(s, 2.2, 0, 6)} />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={1120 + i * 200} y={990 - (i % 2) * 24} scale={0.6} {...(i % 2 ? FRENCH : look("redcoat"))} facing={-1}
          holdR={i % 2 ? "rifle" : "musket"} rightArm={15} walk={s < 4 ? s * 5 + i : undefined} mood="stern" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b71: Lord Elgin orders the Old Summer Palace burned
const elgin = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="REVENGE FOR THE ENVOYS' DEATHS" o={ramp(c.abs, wf(71, "revenge"))} size={28} />
      <Tag x={760} y={1035} text="LORD ELGIN · OCTOBER 1860" o={ramp(c.abs, wf(71, "Elgin"))} size={26} />
    </>}>
      <Sky id="cxDusk" />
      <rect x={-60} y={800} width={2040} height={380} fill="#b9a26a" stroke={INK} strokeWidth={5} />
      <path d="M 140 800 Q 300 560 420 440 Q 540 560 700 800 Z" fill="#e9e1cc" stroke={INK} strokeWidth={6} />
      <path d="M 260 800 Q 340 640 420 470 Q 500 640 580 800 Z" fill="#cfc4a8" stroke={INK} strokeWidth={3} />
      <path d="M 380 800 L 420 600 L 460 800 Z" fill="#4a3a2a" stroke={INK} strokeWidth={4} />
      <line x1={420} y1={440} x2={420} y2={330} stroke={INK} strokeWidth={5} />
      <path d="M 420 330 L 500 350 L 420 372 Z" fill={P.crimson} stroke={INK} strokeWidth={4} />
      <Desk x={760} y={960} w={380} />
      <Edict x={760} y={780} w={300} h={110} lines={3} c="#e8ecef" />
      <Fig x={980} y={980} scale={0.7} {...look("elgin")} facing={-1} rightArm={osc(s, 1.4, 80, 120)} mood="angry" />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={1300 + i * 190} y={990} scale={0.56} {...look("redcoat")} holdR="torch" rightArm={120} facing={1} walk={s * 5 + i} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b72: the Old Summer Palace burns; ash over Beijing
const XiyangLou: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <rect x={-380} y={-260} width={760} height={260} fill="#efe8d6" />
    {[-300, -180, -60, 60, 180, 300].map((xx) => <path key={xx} d={`M ${xx - 40} 0 L ${xx - 40} -160 Q ${xx} -210 ${xx + 40} -160 L ${xx + 40} 0`} fill="#c9d8de" />)}
    <path d="M -420 -260 L 420 -260 L 360 -330 L -360 -330 Z" fill="#d8cdb4" />
    <path d="M -160 -330 Q 0 -470 160 -330 Z" fill="#d8cdb4" />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 330} -330 q ${sd * 30} -40 ${sd * 10} -80`} fill="none" strokeWidth={8} />)}
  </g>
);
const burning = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Chip text="THE OLD SUMMER PALACE · YUANMINGYUAN" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="FOR DAYS, ASH OVER NORTHWEST BEIJING" o={ramp(c.abs, wf(72, "ash"))} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      {Array.from({ length: 24 }, (_, i) => {
        const u = (s * 0.18 + i / 24) % 1;
        return <rect key={i} x={(i * 83 + Math.sin(i + s) * 30) % 1920} y={u * 900} width={8} height={8} fill="#3a3230" opacity={0.6} />;
      })}
      <XiyangLou x={900} y={820} s={1} />
      <Flames x={600} y={820} s={1.2} sec={s} />
      <Flames x={1150} y={820} s={1.4} sec={s + 1} />
      <Smoke x={900} y={540} s={1.4} sec={s} c="#3a3230" />
      <rect x={-60} y={820} width={2040} height={360} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(1200, 1800, (s % 5) / 5)} y={990} scale={0.56} {...look("redcoat")} holdR="keg" rightArm={30} walk={s * 6} facing={1} />
      <Fig x={lerp(300, 900, ((s + 2.5) % 5) / 5)} y={1000} scale={0.56} {...FRENCH} holdR="suitcase" rightArm={10} walk={s * 6} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b73: the ruins today (real photograph)
const ruinsPhoto = (c: Ctx) => (
  <Photo c={c} img="ruins.jpg" cap="THE RUINS OF THE OLD SUMMER PALACE TODAY" sub="photo: Clee7903 · CC BY-SA 3.0" w={1040} h={780} x={800} focus={[0.5, 0.55]} mood="grumpy">
    <Tag x={800} y={1040} text="STRIPPED · SMASHED · TORCHED" o={ramp(c.abs, wf(73, "stripped"))} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b74: Rehe — the mountain resort; Yi watches him unravel
const rehe = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[800, 600]} over={<>
      <Chip text="REHE (CHENGDE) · OVER 200 KM AWAY" o={ramp(c.abs, c.from + 0.3)} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky />
      <path d="M -60 600 L 200 380 L 420 520 L 700 300 L 980 500 L 1260 340 L 1560 520 L 1980 360 L 1980 800 L -60 800 Z" fill="#7a9a6a" stroke={INK} strokeWidth={5} />
      <Pavilion x={700} y={330} s={0.45} />
      <Pavilion x={1260} y={370} s={0.4} />
      {[120, 380, 1500, 1720].map((x, i) => <Pine key={x} x={x} y={820} s={0.8 + (i % 2) * 0.1} />)}
      <rect x={-60} y={800} width={2040} height={380} fill="#c9b98a" stroke={INK} strokeWidth={5} />
      <Hall x={1000} y={830} s={0.55} w={700} />
      <rect x={830} y={630} width={340} height={150} fill="#ffe9a0" stroke={INK} strokeWidth={5} />
      <Fig x={1000} y={790} scale={0.36} {...look("xianfeng")} pose="sit" nod={20} lean={12} mood="worried" />
      <Fig x={560} y={990} scale={0.64} {...look("yi")} holdR="none" facing={1} leftArm={osc(s, 3, 20, 40)} mood="worried" look={0.6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b75–b76: Prince Gong signs in Beijing; the emperor won't come back
const convention = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={480} y={120} text="BEIJING: CONVENTION OF PEKING · OCT 1860" o={ramp(c.abs, wf(76, "Convention") - 1)} size={22} />
      <Tag x={1440} y={120} text="REHE: HE REFUSES TO RETURN" o={ramp(c.abs, wf(76, "refused"))} size={24} />
    </>}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#e8dcc0" />
      <rect x={960} y={-60} width={1020} height={1200} fill="#cfd8c0" />
      <rect x={957} y={-60} width={6} height={1200} fill={INK} />
      <rect x={-60} y={900} width={1020} height={300} fill="#a8845a" stroke={INK} strokeWidth={5} />
      <rect x={960} y={900} width={1020} height={300} fill="#8a9a6a" stroke={INK} strokeWidth={5} />
      <Desk x={480} y={980} w={380} />
      <Edict x={480} y={800} w={260} h={110} lines={3} />
      <Fig x={270} y={990} scale={0.6} {...look("gong")} facing={1} holdR="brush" rightArm={osc(s, 0.9, 70, 95)} nod={10} />
      <Fig x={700} y={990} scale={0.6} {...look("elgin")} facing={-1} rightArm={60} mood="smug" />
      <rect x={1370} y={920} width={140} height={70} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
      <Fig x={1440} y={990} scale={0.68} {...look("xianfeng")} facing={-1} pose="sit" nod={osc(s, 0.7, -10, 10)} leftArm={140} rightArm={140} mood="angry" />
      <Fig x={1720} y={990} scale={0.58} {...look("eunuch")} facing={-1} holdR="scroll" rightArm={90} lean={10} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b77: the sick emperor; Yi reads the memorials and helps draft replies
const sickroom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 640]} over={<>
      <Chip text="REHE · LATE 1860 – 1861" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="BY MANY ACCOUNTS: YI READS AND DRAFTS" o={ramp(c.abs, wf(77, "leaned"))} size={24} />
    </>}>
      <Interior dim={0.18} />
      <rect x={1080} y={760} width={560} height={150} rx={10} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <rect x={1080} y={700} width={140} height={80} rx={10} fill={P.gold} stroke={INK} strokeWidth={4} />
      <Fig x={1300} y={900} scale={0.66} {...look("xianfeng")} pose="sit" facing={-1} lean={-6} nod={-8} mood="worried" leftArm={30} rightArm={osc(s, 3, 20, 50)} />
      <Desk x={560} y={960} w={420} />
      <Memorials x={440} y={800} n={6} />
      <Fig x={720} y={980} scale={0.66} {...look("yi")} facing={1} holdR="brush" rightArm={osc(s, 0.8, 70, 100)} nod={osc(s, 2.4, 0, 10)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b79: the aristocrats watch with alarm
const alarm = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1100, 600]} over={<Tag x={760} y={1035} text="SENIOR MANCHU ARISTOCRATS · COLD ALARM" o={ramp(c.abs, wf(79, "alarm") - 1)} size={24} />}>
      <Interior />
      <rect x={1180} y={380} width={720} height={520} fill="#c99a2e" stroke={INK} strokeWidth={6} />
      {[1300, 1540, 1780].map((x) => <rect key={x} x={x - 100} y={410} width={200} height={460} fill="#e0b44a" stroke={INK} strokeWidth={3} />)}
      <Desk x={520} y={960} w={360} />
      <Memorials x={420} y={800} n={4} />
      <Fig x={640} y={980} scale={0.62} {...look("yi")} holdR="brush" rightArm={osc(s, 0.8, 70, 95)} nod={8} facing={-1} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={1180 + i * 170} y={960 + i * 10} scale={0.6} {...look(i === 1 ? "sushun" : "regent")} facing={-1} lean={osc(s, 2, 6, 12, i)} mood={i === 1 ? "sly" : "angry"} look={-0.6} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b80: Sushun
const sushun = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[760, 600]} over={<>
      <Tag x={760} y={140} text="SUSHUN" o={ramp(c.abs, wf(80, "Sushun"))} size={40} />
      <Tag x={1350} y={420} text="DESPISED PRINCE GONG" o={ramp(c.abs, wf(80, "despised"))} size={24} />
      <Tag x={1350} y={560} text="DISTRUSTED PALACE WOMEN" o={ramp(c.abs, wf(80, "distrusted"))} size={24} />
    </>}>
      <Interior />
      <Fig x={760} y={1000} scale={0.95} {...look("sushun")} rightArm={osc(s, 1.8, 60, 100)} leftArm={20} mood="sly" nod={osc(s, 1.8, -4, 4)} />
      <Fig x={300} y={990} scale={0.56} {...look("minister")} pose="kneel" facing={1} nod={14} lean={6} />
    </Stage>
  );
};

export const p4: Shot[] = [
  { b: 64, kind: "draw", note: "Empty treasure chests; two Banner soldiers lounge; Xianfeng hands a sword to the Han scholar-general Zeng Guofan; TREASURY: EMPTY / BANNER ARMIES: EXPOSED", draw: treasury },
  roadMap,
  { b: 66, kind: "draw", note: "Palikao Bridge, Sept 1860: Qing bannermen with spears and a flag charge; British and French infantry fire (muzzle flashes, smoke)", draw: palikao },
  { b: 67, kind: "close", note: "Host: Xianfeng lost his nerve", heading: "HE LOST HIS NERVE", mood: "smug" },
  { b: 68, kind: "draw", note: "The court leaves Beijing at dusk: a yellow sedan with bearers, guards, a eunuch, Consort Yi; smoke over the city behind; \"AN AUTUMN HUNTING TOUR\" → A PANICKED RETREAT", draw: flight1860 },
  { b: 70, kind: "draw", note: "Prince Gong alone before the city wall as British and French troops march up; PRINCE GONG · AGED 27 · LEFT BEHIND", draw: gongAlone },
  { b: 71, kind: "draw", note: "Lord Elgin at a field desk by his tent, giving the order; soldiers march off with torches; REVENGE FOR THE ENVOYS' DEATHS", draw: elgin },
  { b: 72, kind: "draw", note: "The European-style palace of the Yuanmingyuan in flames, ash falling; soldiers carry off loot", draw: burning },
  { b: 73, kind: "draw", note: "Real photo of the Yuanmingyuan ruins today (Commons, CC BY-SA 3.0), framed; host; STRIPPED · SMASHED · TORCHED", draw: ruinsPhoto, sfx: [[0.02, "archive"]] },
  { b: 74, kind: "draw", note: "Rehe (Chengde): pavilions on green hills; in a lit window the emperor slumps; Consort Yi watches from the courtyard; host", draw: rehe },
  { b: 75, kind: "draw", note: "Split: Beijing — Prince Gong signs the Convention of Peking with Elgin | Rehe — Xianfeng sits shaking his head, a eunuch pleads", draw: convention },
  { b: 77, kind: "draw", note: "Rehe sickroom: the emperor half-lies on a couch; Yi at a desk reads memorials and drafts replies with a brush; BY MANY ACCOUNTS", draw: sickroom },
  { b: 78, kind: "close", note: "Host: an imperial concubine was now reading the raw intelligence of an empire in meltdown", heading: "A CONCUBINE READING THE EMPIRE'S SECRETS", mood: "surprised" },
  { b: 79, kind: "draw", note: "Yi writes at her desk; three Manchu aristocrats peer round a screen, frowning; COLD ALARM", draw: alarm },
  { b: 80, kind: "draw", note: "Sushun, big, stroking the air, sly; a minister kowtows; SUSHUN · DESPISED PRINCE GONG · DISTRUSTED PALACE WOMEN", draw: sushun },
];

void TILE; void Hall;
