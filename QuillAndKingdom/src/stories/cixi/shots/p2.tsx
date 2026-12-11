// Part 2 (2:30–5:00): chapter 1 "Noble Lady Lan" from b21 (the draft) to b42 (the name-plaque system).
// Host in about half the part: the 1644 map, the palace plan, the forgotten courtyard, a close, two cards.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Throne, CJK, Chip, Cloud, Desk, Edict, Fig, Hall, INK, Interior, Memorials, Narrator, PalaceWall, Paving, Sedan, Sky, Smoke, Flames,
  Stage, Tag, Tree, WALL, TILE, JADE, lerp, look, osc, popIn, ramp, wf, Lotus,
} from "../draw";

const GIRL = (coat: string, flower: string) => ({ ...look("lan"), coat, trim: "#2a3a6a", hatColor: flower });
const GIRLS = [GIRL("#e88a9a", "#f2c41f"), GIRL("#9ac87a", "#e0567a"), GIRL("#7fb6d8", "#e0567a"), GIRL("#c9a0e0", "#fbfaf6"), GIRL("#f2b46a", "#e0567a")];

// ---------------------------------------------------------------- b21: the draft — Banner girls file into a courtyard
const draftArrive = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 640]} over={<>
      <Chip text="THE PALACE DRAFT · EVERY THREE YEARS" o={ramp(c.abs, c.from + 0.3)} />
    </>}>
      <Sky />
      <Cloud x={1500} y={130} s={1.2} />
      <Hall x={860} y={760} s={0.85} w={900} />
      <Paving y={760} />
      {GIRLS.map((g, i) => {
        const k = Math.min(1, Math.max(0, (s - i * 0.6) / 4));
        return <Fig key={i} x={lerp(2050 + i * 60, 760 + i * 230, k)} y={980} scale={0.56} {...g} facing={-1} walk={k < 1 ? s * 5 + i : undefined} mood="worried" />;
      })}
      <Fig x={560} y={940} scale={0.6} {...look("eunuch")} facing={1} holdR="papers" rightArm={osc(s, 1.6, 50, 80)} nod={8} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b22: 1644 — the Eight Banners ride from Manchuria to Beijing
const bannersMap: Shot = {
  b: 22,
  kind: "terrain",
  note: "3D map: the Eight Banners' route from Manchuria through the Great Wall to Beijing, 1644; host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 119.0, lat: 41.6, dist: 2500, pitch: 74 },
    { at: 1, lon: 118.0, lat: 41.0, dist: 2200, pitch: 70 },
  ],
  host: "r",
  mood: "happy",
  layers: [
    { label: [125.0, 43.6], text: "MANCHURIA", size: 42, at: 0.05 },
    { route: [[124.0, 42.6], [122.0, 41.4], [119.8, 40.0], [117.6, 40.1], [116.4, 39.9]], color: P.gold, dur: 2.6, w: 10, t: wf(22, "ridden") - 0.6 },
    { city: PL.beijing, text: "BEIJING · 1644", capital: true, t: wf(22, "1644") },
    { label: [118.2, 37.4], text: "THE EIGHT BANNERS", size: 34, t: wf(22, "Eight") },
  ],
};

// ---------------------------------------------------------------- b23–b24: inspection — the girls pray to be sent home
const inspection = (c: Ctx) => {
  const s = c.sec;
  const ex = lerp(1500, 400, Math.min(1, s / Math.max(4, c.dur - 1)));
  const pray = ramp(c.abs, wf(24, "prayed"), 0.5);
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[900, 700]} over={<Tag x={760} y={150} text="MOST GIRLS PRAYED TO BE SENT HOME" o={pray} size={26} />}>
      <Sky />
      <PalaceWall y={420} h={360} />
      <Paving y={780} />
      {GIRLS.map((g, i) => (
        <Fig key={i} x={260 + i * 300} y={990} scale={0.6} {...g} facing={-1} leftArm={lerp(14, 150, pray)} rightArm={lerp(14, 150, pray)} nod={pray * 10} mood={pray > 0.5 ? "worried" : "calm"} />
      ))}
      <Fig x={ex} y={1060} scale={0.62} {...look("eunuch")} facing={-1} holdR="papers" rightArm={osc(s, 1.2, 40, 80)} walk={s * 4} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b25–b26: two paths — a wedding at home, or the walls
const twoPaths = (c: Ctx) => {
  const s = c.sec;
  const kL = ramp(c.abs, wf(25, "Rejection"), 0.4);
  const kR = ramp(c.abs, wf(26, "Selection"), 0.4);
  const walkR = Math.min(1, Math.max(0, (c.abs - wf(26, "vanishing")) / 3));
  return (
    <Stage c={c} z0={1} z1={1.03}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#ffe1c2" />
      <rect x={960} y={-60} width={1020} height={1200} fill="#cfd8e0" />
      <rect x={957} y={-60} width={6} height={1200} fill={INK} />
      <g opacity={0.35 + 0.65 * kL}>
        <Tag x={480} y={120} text="REJECTED: A WEDDING AT HOME" size={28} dark={false} />
        <rect x={-60} y={880} width={1020} height={260} fill="#d9c9a0" stroke={INK} strokeWidth={5} />
        <Sedan x={330} y={940} s={0.8} c={P.crimson} />
        <Fig x={640} y={960} scale={0.58} {...GIRLS[1]} facing={-1} mood="happy" leftArm={osc(s, 1.2, 60, 140)} />
        <Fig x={820} y={960} scale={0.58} outfit="gown" coat="#6a4a8a" trim={P.gold} hat="skullcap" hair="queue" beard="moustache" mood="happy" facing={-1} rightArm={osc(s, 1.4, 90, 150)} />
      </g>
      <g opacity={0.35 + 0.65 * kR}>
        <Tag x={1440} y={120} text="SELECTED: BEHIND THE WALLS" size={28} />
        <PalaceWall y={300} h={580} x0={980} x1={1980} />
        <path d="M 1380 880 L 1380 640 Q 1460 560 1540 640 L 1540 880 Z" fill="#2a1d14" stroke={INK} strokeWidth={5} />
        <g stroke={P.goldLight} strokeWidth={6} fill={P.goldLight}>
          <line x1={1870} y1={300} x2={1870} y2={880} />
          <path d="M 1858 318 L 1870 296 L 1882 318 Z M 1858 862 L 1870 884 L 1882 862 Z" />
        </g>
        <Tag x={1760} y={600} text="30 FT" size={26} />
        <rect x={980} y={880} width={1000} height={260} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
        {walkR < 1 && (
          <g opacity={1 - Math.max(0, walkR - 0.7) / 0.3}>
            <Fig x={lerp(1150, 1460, walkR)} y={960 - walkR * 60} scale={0.58 * (1 - 0.3 * walkR)} {...GIRLS[2]} facing={1} walk={walkR > 0 ? s * 5 : undefined} mood="worried" />
          </g>
        )}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b27: a plan of the Forbidden City — in through the north gate
const cityPlan = (c: Ctx) => {
  const k = Math.min(1, Math.max(0, (c.abs - wf(27, "stepped")) / 2.4));
  const path: [number, number][] = [[880, 150], [880, 300], [760, 360], [700, 430]];
  const seg = k * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(seg));
  const f = seg - i;
  const dot = [lerp(path[i][0], path[i + 1][0], f), lerp(path[i][1], path[i + 1][1], f)];
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[820, 360]} over={<>
      <Chip text="26 JUNE 1852" o={ramp(c.abs, c.from + 0.3)} />
      <Narrator c={c} mood="happy" point={95} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <rect x={470} y={90} width={820} height={940} fill="#7fb6d8" stroke={INK} strokeWidth={5} />
      <rect x={510} y={130} width={740} height={860} fill={WALL} stroke={INK} strokeWidth={6} />
      <rect x={530} y={150} width={700} height={820} fill="#e9dcc0" stroke="none" />
      {[[840, 760, 160, 70], [840, 640, 120, 60], [840, 540, 130, 60], [840, 420, 100, 50], [840, 330, 100, 50]].map(([x, y, w, h], j) => (
        <rect key={j} x={x - w / 2 + 40} y={y} width={w} height={h} fill={TILE} stroke={INK} strokeWidth={4} />
      ))}
      {[0, 1, 2].map((r) => [0, 1].map((col) => <rect key={`${r}${col}`} x={590 + col * 80} y={330 + r * 70} width={60} height={50} fill={r === 1 && col === 1 ? P.crimson : "#d8b86a"} stroke={INK} strokeWidth={3} />))}
      {[0, 1, 2].map((r) => [0, 1].map((col) => <rect key={`e${r}${col}`} x={1040 + col * 80} y={330 + r * 70} width={60} height={50} fill="#d8b86a" stroke={INK} strokeWidth={3} />))}
      <rect x={830} y={118} width={100} height={44} fill={JADE} stroke={INK} strokeWidth={4} />
      <text x={880} y={150} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={24} fill={P.goldLight}>神武門</text>
      <rect x={830} y={960} width={100} height={44} fill={JADE} stroke={INK} strokeWidth={4} />
      <Tag x={880} y={70} text="GATE OF DIVINE PROWESS · NORTH" o={ramp(c.abs, wf(27, "Gate"))} size={24} />
      <Tag x={500} y={330} text="WEST SIX PALACES" o={ramp(c.abs, wf(27, "stepped") + 1.6)} size={20} dark={false} />
      <Tag x={880} y={1050} text="OUTER COURT · SOUTH" o={ramp(c.abs, c.from + 1)} size={20} dark={false} />
      {k > 0 && <polyline points={path.slice(0, i + 1).concat([dot as [number, number]]).map((p) => p.join(",")).join(" ")} fill="none" stroke={P.crimson} strokeWidth={8} strokeDasharray="14 10" />}
      {k > 0 && <circle cx={dot[0]} cy={dot[1]} r={16} fill={P.crimson} stroke={INK} strokeWidth={4} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b28–b29: her father, a circuit intendant in Anhui — disgraced
const father = (c: Ctx) => {
  const s = c.sec;
  const fall = ramp(c.abs, wf(29, "disgraced"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="ANHUI PROVINCE · 1852–53" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="HUIZHENG · CIRCUIT INTENDANT" o={ramp(c.abs, wf(28, "Huizheng"))} size={26} />
      <Tag x={1250} y={150} text="DISGRACED · DEAD WITHIN A YEAR" o={fall} size={26} />
    </>}>
      <Interior lamp={false} />
      <rect x={1150} y={230} width={520} height={360} fill="url(#cxSmoke)" stroke={INK} strokeWidth={8} />
      <Flames x={1300} y={590} s={0.8} sec={s} />
      <Smoke x={1450} y={560} s={0.7} sec={s} />
      <line x1={1410} y1={230} x2={1410} y2={590} stroke={INK} strokeWidth={8} />
      <Desk x={640} y={960} w={520} />
      <Memorials x={480} y={800} n={5} />
      <Fig x={720} y={980} scale={0.72} {...look("minister")} coat="#2c4a3a" facing={1} rightArm={lerp(osc(s, 1.6, 60, 90), 20, fall)} hat={fall > 0.5 ? "none" : "official"} hair="queue" mood={fall > 0.3 ? "worried" : "stern"} nod={fall * 14} />
      {fall > 0 && (
        <g transform={`translate(${lerp(760, 900, fall)} ${lerp(600, 950, fall)}) rotate(${fall * 120})`} opacity={1}>
          <path d="M -60 10 Q -62 -20 -40 -20 L 40 -20 Q 62 -20 60 10 Q 0 0 -60 10 Z" fill="#23201d" stroke={INK} strokeWidth={4} />
          <path d="M -36 -18 Q 0 -60 36 -18 Z" fill={P.crimson} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b30–b31: she could read Chinese
const reader = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 600]} over={<>
      <Tag x={760} y={1035} text="SHE COULD READ CHINESE" o={ramp(c.abs, wf(30, "read"))} size={28} />
      <Tag x={1350} y={150} text="AS WELL AS ANY CLERK" o={ramp(c.abs, wf(31, "clerk"))} size={26} dark={false} />
    </>}>
      <Interior />
      <Desk x={760} y={930} w={420} />
      <Memorials x={640} y={770} n={6} />
      <Fig x={860} y={950} scale={0.68} {...look("lan")} facing={-1} holdR="scroll" rightArm={osc(s, 2.4, 70, 90)} nod={6} />
      <g transform="translate(780 330)">
        <rect x={-170} y={-120} width={340} height={240} rx={8} fill="#f7ecc8" stroke={INK} strokeWidth={5} />
        {["奏", "摺", "皇", "上", "旨", "意"].map((ch, i) => (
          <text key={i} x={-110 + (i % 3) * 110} y={-30 + Math.floor(i / 3) * 100} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={64} fill={INK} opacity={ramp(c.abs, c.from + 0.6 + i * 0.35)}>{ch}</text>
        ))}
      </g>
      <Fig x={300} y={950} scale={0.6} {...GIRLS[3]} facing={1} rightArm={osc(s, 0.9, 60, 90)} leftArm={70} nod={10} mood="calm" />
      <Fig x={1450} y={950} scale={0.6} {...look("eunuch")} facing={-1} holdR="papers" rightArm={60} nod={osc(s, 1.6, 0, 12)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b32: the emperor chooses her — Noble Lady Lan, "Orchid"
const Orchid: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={4}>
      <path d="M 0 80 Q -10 20 0 -10" fill="none" stroke="#3f7a3a" strokeWidth={7} />
      <path d="M 0 60 Q -70 40 -90 -10" fill="none" stroke="#3f7a3a" strokeWidth={6} />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-46} rx={22} ry={40} fill="#c98ae0" transform={`rotate(${a} 0 -10)`} />)}
      <circle cx={0} cy={-10} r={14} fill={P.goldLight} />
    </g>
  );
const chosen = (c: Ctx) => {
  const pick = ramp(c.abs, wf(32, "Noble") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={700} y={140} text="NOBLE LADY LAN · 蘭貴人" o={pick} size={34} />
      <Tag x={700} y={210} text="LAN = ORCHID" o={ramp(c.abs, wf(32, "Orchid"))} size={26} dark={false} />
    </>}>
      <Interior />
      <Throne x={1510} y={980} s={0.6} screen={false} />
      <Fig x={1510} y={900} scale={0.66} {...look("xianfeng")} pose="sit" facing={-1} rightArm={lerp(30, 100, pick)} leftArm={20} mood={pick > 0.5 ? "smug" : "calm"} />
      {GIRLS.slice(0, 4).map((g, i) => {
        const me = i === 2;
        const x = 240 + i * 270;
        return <Fig key={i} x={x} y={980 - (me ? pick * 20 : 0)} scale={0.6} {...(me ? look("lan") : g)} facing={1} mood={me ? (pick > 0.5 ? "surprised" : "calm") : "worried"} nod={me ? 0 : 8} leftArm={me ? lerp(14, 40, pick) : 14} />;
      })}
      <Orchid x={780} y={560} k={popIn(c.abs, wf(32, "Orchid"))} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b34–b36: rank = a budget; an empress and her army of attendants
const retinue = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(3, c.dur - 0.5));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={140} text="RANK = A BUDGET" o={ramp(c.abs, wf(35, "budget"))} size={34} />
      <Tag x={760} y={1035} text="AN EMPRESS: A SMALL ARMY OF ATTENDANTS" o={ramp(c.abs, wf(36, "empress"))} size={24} />
    </>}>
      <Sky />
      <PalaceWall y={420} h={360} />
      <Paving y={780} />
      {Array.from({ length: 7 }, (_, i) => {
        const x = lerp(1900 + i * 190, 300 + i * 190, k) - 40;
        const lead = i === 0;
        return (
          <Fig key={i} x={x} y={990 - (i % 2) * 20} scale={lead ? 0.66 : 0.54}
            {...(lead ? { ...look("cian"), outfit: "manchu" as const, coat: "#f2c41f" } : { ...look("maid"), coat: ["#7aa88a", "#e88a9a", "#7fb6d8"][i % 3] })}
            facing={-1} walk={k < 1 ? s * 5 + i : undefined} holdR={lead ? "none" : (["lantern", "brush", "book", "scroll"] as const)[i % 4]} rightArm={lead ? 14 : 40} />
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b37: a Noble Lady's side wing: 100 taels, rations, 4 maids
const Item: React.FC<{ x: number; y: number; k: number; label: string; children: React.ReactNode }> = ({ x, y, k, label, children }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r={74} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
      {children}
      <rect x={-110} y={84} width={220} height={44} rx={8} fill={INK} />
      <text y={115} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={P.goldLight}>{label}</text>
    </g>
  );
const allowance = (c: Ctx) => {
  const s = c.sec;
  const ins = { stroke: INK, strokeWidth: 4 };
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Chip text="CHUXIU PALACE · A SIDE WING" o={ramp(c.abs, c.from + 0.3)} />}>
      <Sky />
      <rect x={-60} y={430} width={2040} height={420} fill="#e7d9b8" stroke={INK} strokeWidth={5} />
      <path d="M -80 440 L 0 380 L 1980 380 L 2060 440 Z" fill={TILE} stroke={INK} strokeWidth={5} />
      {[200, 600, 1000, 1400, 1800].map((x) => <rect key={x} x={x - 14} y={440} width={28} height={410} fill="#b8322a" stroke={INK} strokeWidth={4} />)}
      <Paving y={850} />
      <Item x={260} y={200} k={popIn(c.abs, wf(37, "hundred"))} label="100 TAELS / YEAR">
        <path d="M -44 10 Q -50 -26 -20 -20 Q 0 -44 20 -20 Q 50 -26 44 10 Q 0 30 -44 10 Z" fill="#d8dde2" {...ins} />
      </Item>
      <Item x={560} y={200} k={popIn(c.abs, wf(37, "pork"))} label="PORK">
        <ellipse rx={40} ry={26} fill="#f2a0a0" {...ins} />
      </Item>
      <Item x={860} y={200} k={popIn(c.abs, wf(37, "rice"))} label="RICE">
        <path d="M -40 -4 Q 0 50 40 -4 Z" fill="#7a4a2a" {...ins} /><ellipse cx={0} cy={-8} rx={38} ry={14} fill="#fbfaf6" {...ins} />
      </Item>
      <Item x={1160} y={200} k={popIn(c.abs, wf(37, "tea"))} label="TEA">
        <path d="M -30 -20 L 30 -20 L 22 30 L -22 30 Z" fill="#5aa0c8" {...ins} />
      </Item>
      <Item x={1460} y={200} k={popIn(c.abs, wf(37, "charcoal"))} label="CHARCOAL">
        {[-20, 10, 0].map((x, i) => <rect key={i} x={x - 18} y={-10 - i * 18} width={40} height={24} rx={6} fill="#2a2a2e" {...ins} />)}
      </Item>
      <Item x={1760} y={200} k={popIn(c.abs, wf(37, "four"))} label="FOUR MAIDS">
        <text y={22} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={P.crimson}>4</text>
      </Item>
      <Fig x={420} y={960} scale={0.6} {...look("lan")} pose="sit" rightArm={osc(s, 0.8, 60, 90)} leftArm={70} nod={10} />
      <rect x={350} y={900} width={150} height={60} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => {
        const x = 800 + i * 280;
        return <Fig key={i} x={x} y={980} scale={0.54} {...look("maid")} coat={["#7aa88a", "#e88a9a", "#7fb6d8", "#c9a0e0"][i]} facing={i % 2 ? -1 : 1}
          holdR={(["shovel", "lantern", "book", "none"] as const)[i]} rightArm={i === 0 ? osc(s, 1, 40, 90) : i === 3 ? osc(s, 1.4, 100, 150) : 40} lean={i === 0 ? osc(s, 1, 0, 18) : 0} walk={i === 1 ? s * 4 : undefined} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b38: growing old in a courtyard
const forgotten = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[700, 700]} over={<>
      <Tag x={760} y={1035} text="MANY NEVER SAW THE EMPEROR AGAIN" o={ramp(c.abs, wf(38, "without"))} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxDusk" />
      <PalaceWall y={360} h={460} />
      <Paving y={820} />
      <Tree x={1300} y={830} s={1.1} c="#c98a3a" />
      {Array.from({ length: 6 }, (_, i) => {
        const u = (s * 0.2 + i / 6) % 1;
        return <ellipse key={i} cx={1200 + i * 40 + Math.sin(s + i) * 30} cy={560 + u * 380} rx={12} ry={7} fill="#c98a3a" stroke={INK} strokeWidth={2} />;
      })}
      {[520, 700, 880].map((x) => <g key={x}><rect x={x - 50} y={880} width={100} height={70} fill="#5aa0c8" stroke={INK} strokeWidth={4} /><Lotus x={x} y={876} s={0.9} /></g>)}
      <Fig x={330} y={980} scale={0.62} {...look("lan")} hairColor="#9a948a" coat="#8aa0b0" hatColor="#b8a0a8" holdR="wateringcan" rightArm={osc(s, 2.4, 50, 75)} lean={10} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b40–b41: the tray of name plaques; one is turned over; a ledger
const plaques = (c: Ctx) => {
  const s = c.sec;
  const flip = ramp(c.abs, wf(41, "turned"), 0.5);
  const led = ramp(c.abs, wf(41, "ledger"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 560]} over={<Tag x={760} y={1035} text="ACCORDING TO LATER PALACE ACCOUNTS" o={ramp(c.abs, c.from + 0.4)} size={22} dark={false} />}>
      <Interior />
      <Desk x={1320} y={920} w={460} />
      <Fig x={1500} y={960} scale={0.68} {...look("xianfeng")} pose="sit" facing={-1} rightArm={lerp(40, 110, flip)} mood="calm" />
      <Fig x={830} y={980} scale={0.64} {...look("eunuch")} facing={1} leftArm={100} rightArm={100} lean={8} nod={8} />
      <g transform="translate(1040 845) scale(0.62)">
        <rect x={-210} y={-20} width={420} height={40} rx={12} fill="#d8dde2" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 8 }, (_, i) => {
          const x = -180 + i * 51;
          const me = i === 5;
          const up = me ? flip : 0;
          return (
            <g key={i} transform={`translate(${x} ${-20 - up * 40}) rotate(${up * 180} 0 -40)`}>
              <rect x={-18} y={-110} width={36} height={110} rx={4} fill={up > 0.5 ? "#8a6a4a" : "#f1e3c0"} stroke={INK} strokeWidth={3.5} />
              <rect x={-18} y={-110} width={36} height={24} rx={4} fill="#3f9a5a" stroke={INK} strokeWidth={3.5} />
            </g>
          );
        })}
      </g>
      {led > 0 && (
        <g opacity={led} transform={`translate(560 ${lerp(640, 600, led)})`}>
          <rect x={-170} y={-130} width={340} height={260} rx={8} fill="#f7ecc8" stroke={INK} strokeWidth={5} />
          <line x1={0} y1={-130} x2={0} y2={130} stroke={INK} strokeWidth={4} />
          <text x={-85} y={-60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>DATE</text>
          <text x={85} y={-60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>HOUR</text>
          {[0, 1, 2].map((r) => <line key={r} x1={-150} y1={-10 + r * 45} x2={150} y2={-10 + r * 45} stroke="#7a6a5a" strokeWidth={3} />)}
        </g>
      )}
      <Fig x={180} y={980} scale={0.58} {...look("eunuch")} coat="#4a3a6a" holdR="brush" rightArm={osc(s, 0.7, 70, 100)} nod={10} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list
export const p2: Shot[] = [
  { b: 21, kind: "draw", note: "Chapter 1 opens: five Banner girls in court robes file into a palace courtyard; a eunuch checks the list; host", draw: draftArrive },
  bannersMap,
  { b: 23, kind: "draw", note: "The inspection: the girls stand in a row before the crimson wall, a eunuch walks the line with his list; they put their hands together and pray", draw: inspection },
  { b: 25, kind: "draw", note: "Split: REJECTED — a red wedding sedan and a happy family | SELECTED — a 30-ft crimson wall; a girl walks in and vanishes", draw: twoPaths },
  { b: 27, kind: "draw", note: "Top-down plan of the Forbidden City: the north Gate of Divine Prowess, a red dotted path in to the West Six Palaces; host points", draw: cityPlan },
  { b: 28, kind: "draw", note: "Anhui, 1852–53: her father Huizheng at his desk; fire outside the window; at 'disgraced' his hat falls; DISGRACED · DEAD WITHIN A YEAR (no death shown)", draw: father },
  { b: 30, kind: "draw", note: "Lan reads a memorial at a desk (characters appear on a sheet); another girl embroiders; a surprised eunuch nods; SHE COULD READ CHINESE", draw: reader },
  { b: 32, kind: "draw", note: "The 20-year-old Xianfeng on a chair points at Lan among the girls; NOBLE LADY LAN · 蘭貴人; an orchid pops: LAN = ORCHID", draw: chosen, sfx: [[0.5, "card"], [0.85, "card"]] },
  { b: 33, kind: "card", note: "Host card: sixth of eight ranks", title: "WHERE SHE STARTED", host: "r", mood: "grumpy", body: { num: "6th of 8", caption: "Noble Lady — guiren", note: "only two ranks of attendants below her" } },
  { b: 34, kind: "draw", note: "An empress crosses the courtyard with a long train of six maids carrying lanterns, brushes, books; RANK = A BUDGET", draw: retinue },
  { b: 37, kind: "draw", note: "A side wing of Chuxiu Palace: 100 TAELS / YEAR, PORK, RICE, TEA, CHARCOAL, FOUR MAIDS pop up; Lan embroiders, four maids sweep, carry, fetch", draw: allowance, sfx: [[0.3, "card"], [0.45, "card"], [0.55, "card"], [0.65, "card"], [0.75, "card"], [0.9, "card"]] },
  { b: 38, kind: "draw", note: "Dusk: an older concubine waters lotus pots alone in a courtyard, autumn leaves fall; MANY NEVER SAW THE EMPEROR AGAIN; host", draw: forgotten },
  { b: 39, kind: "close", note: "Host: according to accounts written down much later, even the emperor's nights followed a procedure", heading: "A PROCEDURE — PER LATER ACCOUNTS", mood: "smug" },
  { b: 40, kind: "draw", note: "Dinner hall: a kneeling eunuch holds up a tray of green-tipped name plaques; the emperor turns one over; a second eunuch writes; DATE / HOUR ledger", draw: plaques, sfx: [[0.55, "card"], [0.75, "card"]] },
  { b: 42, kind: "card", note: "Host card: a system with one purpose (if the accounts are right)", title: "IF THE ACCOUNTS ARE RIGHT", host: "r", mood: "grumpy", body: { list: ["heirs for the dynasty", "no single woman close to power"] } },
];

void Edict; void Narrator;
