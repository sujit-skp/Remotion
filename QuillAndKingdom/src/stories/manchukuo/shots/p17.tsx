// Part 17 (40:00–42:30): b284 → b299 — Vasilevsky's 1.57 million, the tanks and guns, the 6th Guards Tank Army across the
// Gobi and the Greater Khingan, the Kwantung Army disintegrates, the stage set falls, officers' families on the first trains,
// bridges blown, 270,000 settlers abandoned, the trek in the rain; the deaths and suicides only as words on host cards;
// Pingfang demolished (buildings only), Ishii's special train, the immunity bargain, the Khabarovsk trial. Host ~half.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { KHAKI } from "../cast";
import { PL } from "../kit";
import { Chip, Fig, INK, Ministry, Narrator, Rails, Rain, Stage, SteamTrain, Tag, lerp, look, osc, ramp, wf } from "../draw";
import { MX, MY, ring } from "./p13";

const SOVIET = { ...look("sovietPara") };
const ISHII = { ...look("ishii") };
const SETTLER_W = { ...look("settlerWoman") };
const PRIVATE = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "fieldcap" as const, hatColor: KHAKI, mood: "calm" as const };
const OFFICER = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson, hair: "parted" as const, mood: "stern" as const };
const US_OFFICER = { outfit: "uniform" as const, coat: "#6a6a4a", trim: "#c8a050", hat: "peaked" as const, hatColor: "#6a6a4a", hatBand: "#3a3a2a", hair: "western" as const, hairColor: "#8a5a32", mood: "calm" as const };
const GRANDMA = { outfit: "jacketW" as const, coat: "#7a6a8a", trim: "#e8c890", hair: "bun" as const, hairColor: "#d8d0c0", mood: "worried" as const };
const CHILD = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "parted" as const, mood: "worried" as const, scale: 0.46 });

// ---------------------------------------------------------------- b284: Vasilevsky's armies pour across the border
const redArmy = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text={c.abs >= wf(284, "1.57") - 0.3 ? "1.57 MILLION RED ARMY TROOPS" : "MARSHAL ALEKSANDR VASILEVSKY"} o={ramp(c.abs, wf(284, "Vasilevsky") - 0.4)} size={32} />
      <Tag x={760} y={1035} text={c.abs >= wf(284, "poured") - 0.3 ? "ACROSS DESERTS, RIVERS AND MOUNTAINS AT ONCE" : "+ 16,000 MONGOLIAN CAVALRY"} o={ramp(c.abs, wf(284, "sixteen") - 0.3)} size={28} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8b48a" />
      <path d="M -40 520 L 300 380 L 520 470 L 820 330 L 1100 460 L 1400 360 L 1960 480 L 1960 620 L -40 620 Z" fill="#9a8a6a" stroke={INK} strokeWidth={4} />
      <rect x={-40} y={600} width={2000} height={560} fill="#d8c494" stroke={INK} strokeWidth={4} />
      {/* columns of soldiers marching right, rank behind rank */}
      {[0, 1].map((row) => Array.from({ length: 7 }, (_, i) => {
        const x = ((i * 260 + s * 60 + row * 90) % 1820) - 120;
        return <Fig key={`${row}-${i}`} x={x} y={720 + row * 120} scale={0.44 + row * 0.08} {...SOVIET} rightArm={40} walk={s * 4 + i + row} />;
      }))}
      <Fig x={1360} y={1000} scale={0.86} {...look("vasilevsky")} holdR="none" rightArm={osc(s, 1.6, 110, 130)} facing={1} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b286: the 6th Guards Tank Army over the Gobi and the Greater Khingan
const khingan = (c: Ctx) => {
  const k = ramp(c.abs, wf(286, "driving") - 0.4, Math.max(2, wf(286, "slicing") + 1.5 - wf(286, "driving")));
  const route: [number, number][] = [[112.6, 46.2], [116.0, 46.4], [119.0, 46.2], [121.2, 45.6], [123.4, 44.6], [124.6, 43.4]];
  const n = Math.max(2, Math.ceil(route.length * k));
  const pts = route.slice(0, n).map(([lo, la], i) => {
    if (i < n - 1 || k >= 1) return [MX(lo), MY(la)];
    const f = route.length * k - (n - 1);
    const [plo, pla] = route[i - 1];
    return [lerp(MX(plo), MX(lo), f), lerp(MY(pla), MY(la), f)];
  });
  const [hx, hy] = pts[pts.length - 1];
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[760, 540]} over={<>
      <Tag x={1420} y={150} text="THE 6TH GUARDS TANK ARMY" o={ramp(c.abs, wf(286, "6th") - 0.3)} size={32} />
      <Tag x={960} y={1035} text={c.abs >= wf(286, "slicing") - 0.3 ? "HUNDREDS OF MILES BEHIND JAPANESE LINES" : "WHAT JAPANESE GENERALS CALLED IMPOSSIBLE"} o={ramp(c.abs, wf(286, "geographically") - 0.6)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      <rect x={-40} y={MY(50)} width={MX(117.5) + 40} height={1200} fill="#e8cfa0" opacity={0.8} />
      <text x={MX(114.4)} y={MY(43.6)} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#9a7a42">GOBI</text>
      <polygon points={ring} fill="#f2e2b8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* the Greater Khingan ridge */}
      {Array.from({ length: 10 }, (_, i) => {
        const lo = lerp(119.6, 122.4, i / 9), la = lerp(43.8, 51.6, i / 9);
        return <path key={i} d={`M ${MX(lo) - 34} ${MY(la) + 22} L ${MX(lo)} ${MY(la) - 30} L ${MX(lo) + 34} ${MY(la) + 22} Z`} fill="#8a7a5a" stroke={INK} strokeWidth={3} />;
      })}
      <text x={MX(122.4)} y={MY(50.6)} fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#5a4a2a">GREATER KHINGAN</text>
      {[["XINJING", PL.xinjing], ["MUKDEN", PL.mukden]].map(([t, p]) => {
        const [lo, la] = p as [number, number];
        return <g key={t as string}><circle cx={MX(lo)} cy={MY(la)} r={10} fill={INK} /><text x={MX(lo) + 18} y={MY(la) + 8} fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>{t as string}</text></g>;
      })}
      <polyline points={pts.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={P.crimson} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
      {k > 0 && <circle cx={hx} cy={hy} r={20} fill={P.crimson} stroke={INK} strokeWidth={4} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b289: the stage set falls — moral bankruptcy exposed
const setFalls = (c: Ctx) => {
  const fall = ramp(c.abs, c.from + 0.6, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="MANCHUKUO'S MORAL BANKRUPTCY, EXPOSED" o={ramp(c.abs, wf(289, "moral") - 0.3)} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a2e28" />
      {[400, 800, 1200, 1600].map((x) => <g key={x} stroke={INK} strokeWidth={6}><rect x={x - 14} y={240} width={28} height={620} fill="#9a7a4a" /><line x1={x} y1={500} x2={x + 160} y2={860} stroke="#9a7a4a" strokeWidth={20} /></g>)}
      {/* the painted front tips forward and drops flat */}
      <g transform={`translate(0 860) scale(1 ${Math.cos(fall * Math.PI / 2)}) translate(0 -860)`}>
        <rect x={200} y={240} width={1520} height={620} fill="url(#mkDay)" stroke={INK} strokeWidth={6} />
        <Ministry x={960} y={860} s={0.8} />
      </g>
      <rect x={-40} y={860} width={2000} height={300} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      {fall > 0.9 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={240 + i * 160} cy={850 - ((c.sec * 60 + i * 13) % 60)} r={30} fill="#c8b89a" opacity={0.5} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b290: the first evacuation trains — mostly officers' and officials' families
const firstTrains = (c: Ctx) => {
  const s = c.sec;
  const board = Math.min(1, s / 6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="XINJING STATION · WITHIN DAYS" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="THE FIRST TRAINS SOUTH: MOSTLY OFFICERS' AND OFFICIALS' FAMILIES" o={ramp(c.abs, wf(290, "families") - 0.4)} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8c0c8" />
      <g stroke={INK} strokeWidth={5}>
        <path d="M -40 200 L 1960 200 L 1960 260 L -40 260 Z" fill="#6a7a8a" />
        {[200, 700, 1200, 1700].map((x) => <rect key={x} x={x - 12} y={260} width={24} height={460} fill="#5a6a7a" />)}
      </g>
      <SteamTrain x={1500} y={720} s={0.66} coaches={3} sec={s} smoke />
      <Rails y={720} />
      <rect x={-40} y={780} width={2000} height={380} fill="#9a9490" stroke={INK} strokeWidth={5} />
      {/* an officer hands his family aboard */}
      <Fig x={lerp(600, 980, board)} y={960} scale={0.7} outfit="qipao" coat="#5a4a8a" trim={P.gold} hair="bob" holdR="suitcase" rightArm={20} walk={board < 1 ? s * 4 : undefined} mood="worried" />
      <Fig x={lerp(480, 860, board)} y={980} scale={0.46} outfit="peasant" coat="#d8604a" trim="#3a2a1c" hair="parted" rightArm={140} walk={board < 1 ? s * 4 + 1 : undefined} mood="worried" />
      <Fig x={1200} y={970} scale={0.8} {...OFFICER} holdR="none" rightArm={osc(s, 1.4, 100, 130)} facing={-1} />
      <Fig x={300} y={980} scale={0.76} outfit="suit" coat="#33313a" trim={P.crimson} hair="parted" glasses holdR="suitcase" rightArm={20} walk={s * 4} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b291: bridges blown, wires cut — 270,000 settlers left behind
const bridgeBlown = (c: Ctx) => {
  const s = c.sec;
  const boom = ramp(c.abs, wf(291, "dynamited") - 0.2, 0.6);
  const cut = ramp(c.abs, wf(291, "telegraph") - 0.2, 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text={c.abs >= wf(291, "abandoning") - 0.3 ? "270,000 SETTLERS LEFT BEHIND ON THE BORDER" : "BRIDGES DYNAMITED · TELEGRAPH LINES CUT"} o={ramp(c.abs, wf(291, "dynamited") - 0.4)} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d0d4" />
      <rect x={-40} y={600} width={2000} height={560} fill="#a8946a" stroke={INK} strokeWidth={4} />
      <path d="M 760 600 Q 820 860 760 1120 L 1160 1120 Q 1100 860 1160 600 Z" fill="#4a8ac0" stroke={INK} strokeWidth={4} />
      {/* the bridge: whole, then broken in the middle */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={660} y={720} width={260 - boom * 60} height={40} fill="#7a5a3a" transform={`rotate(${boom * 14} 660 740)`} />
        <rect x={1000 + boom * 60} y={720} width={260 - boom * 60} height={40} fill="#7a5a3a" transform={`rotate(${-boom * 14} 1260 740)`} />
      </g>
      {boom > 0 && boom < 1 && <circle cx={960} cy={720} r={60 + boom * 200} fill="#ffd84a" opacity={1 - boom} />}
      {boom >= 1 && [0, 1, 2].map((i) => { const t = (s * 0.4 + i / 3) % 1; return <circle key={i} cx={960 + Math.sin(i) * 40} cy={700 - t * 260} r={40 + t * 60} fill="#8a8a90" opacity={0.6 * (1 - t)} />; })}
      {/* telegraph poles, the wire snapping */}
      {[300, 1600].map((x) => <g key={x} stroke={INK} strokeWidth={6}><line x1={x} y1={640} x2={x} y2={340} /><line x1={x - 50} y1={360} x2={x + 50} y2={360} /></g>)}
      <path d={`M 300 360 Q ${960 - cut * 300} ${420 + cut * 200} ${960 - cut * 120} ${420 + cut * 260}`} fill="none" stroke="#3a3a3a" strokeWidth={4} />
      <path d={`M 1600 360 Q ${960 + cut * 300} ${420 + cut * 200} ${960 + cut * 120} ${420 + cut * 260}`} fill="none" stroke="#3a3a3a" strokeWidth={4} />
      {/* soldiers withdraw on the near (south) side; settlers stranded on the far side */}
      {[0, 1].map((i) => <Fig key={i} x={lerp(560 - i * 140, 300 - i * 140, Math.min(1, s / 10))} y={960} scale={0.62} {...PRIVATE} holdR="rifle" rightArm={20} facing={-1} walk={s * 4 + i} />)}
      <Fig x={1400} y={940} scale={0.62} {...SETTLER_W} rightArm={osc(s, 1.2, 120, 150)} facing={-1} mood="worried" />
      <Fig x={1540} y={960} {...CHILD("#4f6a8a")} rightArm={140} facing={-1} />
      <Fig x={1680} y={950} scale={0.6} {...GRANDMA} holdR="cane" rightArm={20} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b292–b293: the trek in the rain toward railheads that no longer ran
const trek = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text={c.abs >= wf(293, "Stranded") - 0.3 ? "HUNDREDS OF MILES ON FOOT · TRAINS NO LONGER RAN" : "A HUMANITARIAN CATASTROPHE"} o={ramp(c.abs, c.from + 0.3)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#7a848c" />
      <rect x={-40} y={600} width={2000} height={560} fill="#6a6250" stroke={INK} strokeWidth={4} />
      {/* the empty railhead far ahead */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1260} y={440} width={240} height={160} fill="#8a7a6a" />
        <path d="M 1240 450 L 1380 380 L 1520 450 Z" fill="#5a4a3a" />
        <rect x={1300} y={480} width={160} height={50} fill="#fbfaf6" />
      </g>
      <text x={1380} y={515} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={P.crimson}>NO TRAINS</text>
      <Rails y={620} x0={1100} x1={1960} />
      {/* the column on foot */}
      {[
        { l: { ...SETTLER_W, holdR: "suitcase" as const }, sc: 0.66, dx: 0 },
        { l: CHILD("#d8604a"), sc: 0.46, dx: -150 },
        { l: { ...GRANDMA, holdR: "cane" as const }, sc: 0.6, dx: -290 },
        { l: { ...SETTLER_W, coat: "#5a7a8a", holdR: "none" as const }, sc: 0.64, dx: -460 },
        { l: CHILD("#4f6a8a"), sc: 0.44, dx: -600 },
      ].map(({ l, sc, dx }, i) => <Fig key={i} x={lerp(500, 900, Math.min(1, s / 12)) + dx} y={920 + (i % 2) * 24} {...l} scale={sc} rightArm={i % 2 ? 150 : 20} lean={8} walk={s * 3 + i} mood="worried" />)}
      <Rain sec={s} n={110} o={0.45} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b296–b297: Pingfang demolished (buildings only)
const demolition = (c: Ctx) => {
  const s = c.sec;
  const blast = ramp(c.abs, wf(297, "dynamited") - 0.4, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="PINGFANG · AUGUST 1945" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text={c.abs >= wf(297, "ordered") - 0.3 ? "PRISONERS EXECUTED · LABORATORIES DYNAMITED TO RUBBLE" : "ISHII MOVED WITH RUTHLESS EFFICIENCY"} o={ramp(c.abs, c.from + 0.4)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      <rect x={-40} y={760} width={2000} height={400} fill="#3a3640" />
      {[[260, 300], [700, 260], [1180, 320]].map(([x, w], i) => {
        const b = Math.min(1, Math.max(0, blast * 1.4 - i * 0.2));
        const h = 360 * (1 - b * 0.8);
        return (
          <g key={x}>
            <rect x={x} y={760 - h} width={w} height={h} fill="#4a4650" stroke={INK} strokeWidth={5} />
            {b > 0 && b < 1 && <circle cx={x + w / 2} cy={760 - h} r={80 + b * 220} fill="#ffb040" opacity={0.9 * (1 - b)} />}
            {b >= 1 && <path d={`M ${x} 760 L ${x + w * 0.2} 700 L ${x + w * 0.45} 730 L ${x + w * 0.7} 680 L ${x + w} 760 Z`} fill="#5a5660" stroke={INK} strokeWidth={4} />}
          </g>
        );
      })}
      {blast > 0 && [0, 1, 2, 3].map((i) => { const t = (s * 0.3 + i / 4) % 1; return <circle key={i} cx={400 + i * 320} cy={600 - t * 400} r={60 + t * 90} fill="#6a6670" opacity={0.6 * (1 - t)} />; })}
      <FenceLine />
    </Stage>
  );
};
const FenceLine: React.FC = () => (
  <g>
    <rect x={-40} y={860} width={2000} height={30} fill="#5a5660" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 21 }, (_, i) => <line key={i} x1={i * 96} y1={860} x2={i * 96} y2={760} stroke="#2a2a30" strokeWidth={8} />)}
    {[0, 1].map((r) => <line key={r} x1={-40} y1={790 + r * 30} x2={1960} y2={790 + r * 30} stroke="#8a8a96" strokeWidth={3} />)}
  </g>
);

// ---------------------------------------------------------------- b298 (a): the special train south
const specialTrain = (c: Ctx) => {
  const s = c.sec;
  const go = ramp(c.abs, c.from + 3.2, 6);
  const aboard = ramp(c.abs, c.from + 2.6, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="A SPECIAL TRAIN: STAFF, FAMILIES, CRATES OF DATA" o={ramp(c.abs, wf(298, "special") - 0.4)} size={30} />
      <Tag x={960} y={1035} text="SOUTH TO KOREA · THEN ACROSS TO JAPAN" o={ramp(c.abs, wf(298, "Korea") - 0.4)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      <rect x={-40} y={700} width={2000} height={460} fill="#3a3640" />
      <g transform={`translate(${lerp(0, 1500, go)} 0)`}>
        <SteamTrain x={1300} y={700} s={0.66} coaches={2} sec={s} smoke light />
      </g>
      <Rails y={700} night />
      {/* staff load the last crates of data; Ishii climbs aboard */}
      {[0, 1, 2].map((i) => <g key={i} opacity={1 - aboard} stroke={INK} strokeWidth={4}><rect x={300 + i * 110} y={890} width={90} height={70} fill="#9a7a4a" /><text x={345 + i * 110} y={935} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={20} fill={INK} stroke="none">DATA</text></g>)}
      <g opacity={1 - aboard}>
        <Fig x={lerp(500, 820, Math.min(1, s / 2.6))} y={980} scale={0.8} {...ISHII} holdR="suitcase" rightArm={20} facing={1} walk={s * 4} mood="sly" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b298 (b): the immunity bargain
const bargain = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="ONE OF THE COLD WAR'S MOST INFAMOUS BARGAINS" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={760} y={1035} text="IMMUNITY FOR ISHII · THE RESEARCH FOR THE U.S." o={ramp(c.abs, wf(298, "immunity") - 0.3)} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0b0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={420} y={700} width={760} height={40} rx={6} fill="#5a3a22" />
        <rect x={440} y={740} width={24} height={150} fill="#3a2416" />
        <rect x={1136} y={740} width={24} height={150} fill="#3a2416" />
      </g>
      {/* the paper changes hands one way, the crates the other */}
      <g opacity={ramp(c.abs, wf(298, "immunity") - 0.4)} transform={`translate(${lerp(980, 800, ramp(c.abs, wf(298, "immunity"), 1))} 600) rotate(-4)`} stroke={INK} strokeWidth={4}>
        <rect x={-110} y={-70} width={220} height={140} fill="#fbf6e6" />
        <text x={0} y={-24} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.crimson} stroke="none">IMMUNITY</text>
        <line x1={-80} y1={10} x2={80} y2={10} />
        <line x1={-80} y1={40} x2={50} y2={40} />
      </g>
      {[0, 1].map((i) => <g key={i} transform={`translate(${lerp(560, 760, ramp(c.abs, wf(298, "exchange"), 1.2)) + i * 100} ${646})`} stroke={INK} strokeWidth={4}><rect x={-44} y={-34} width={88} height={60} fill="#9a7a4a" /><text x={0} y={6} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={16} fill={INK} stroke="none">RESEARCH</text></g>)}
      <Fig x={340} y={990} scale={0.84} {...ISHII} outfit="suit" coat="#3a3a40" trim={P.crimson} hat="none" holdR="none" rightArm={osc(s, 1.6, 70, 90)} facing={1} mood="sly" />
      <Fig x={1300} y={990} scale={0.84} {...US_OFFICER} holdR="none" rightArm={osc(s, 1.6, 80, 100)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b299: Khabarovsk, December 1949 — only twelve ever faced justice
const khabarovsk = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="KHABAROVSK · DECEMBER 1949" o={ramp(c.abs, wf(299, "Khabarovsk") - 0.4)} />
      <Tag x={960} y={1035} text="ONLY 12 DEFENDANTS EVER FACED JUSTICE" o={ramp(c.abs, wf(299, "twelve") - 0.3)} size={32} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8b8a0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      {/* the bench and the judge */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1300} y={520} width={520} height={200} fill="#6a4020" />
        <rect x={1280} y={500} width={560} height={30} fill="#5a3418" />
      </g>
      <Fig x={1560} y={600} scale={0.7} outfit="soviet" coat="#8a8a52" trim={P.crimson} hair="parted" holdR="papers" rightArm={osc(s, 1.6, 80, 100)} facing={-1} mood="stern" />
      <path d="M 1560 300 l 12 34 h 36 l -29 21 l 11 34 l -30 -21 l -30 21 l 11 -34 l -29 -21 h 36 Z" fill={P.crimson} stroke={INK} strokeWidth={4} />
      {/* the dock: two rows of six */}
      <rect x={120} y={760} width={1000} height={40} fill="#5a3418" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => {
        const row = Math.floor(i / 6), q = i % 6;
        return <Fig key={i} x={200 + q * 160 + row * 60} y={row ? 880 : 760} scale={row ? 0.6 : 0.52} outfit="greatcoat" coat="#5a5a4a" trim="#3a3a2a" hair="parted" pose="sit" rightArm={20} nod={8} facing={1} mood="worried" />;
      })}
    </Stage>
  );
};

export const p17: Shot[] = [
  { b: 284, kind: "draw", note: "Ranks of Red Army soldiers march across a desert plain under hills while Marshal Vasilevsky points them on; 1.57 MILLION TROOPS · + 16,000 MONGOLIAN CAVALRY; host explains", draw: redArmy },
  { b: 285, kind: "card", note: "Host card: 5,556 tanks and self-propelled guns, some 26,000 guns and mortars, thousands of aircraft", title: "BEHIND THEM", host: "r", mood: "surprised", body: { list: ["5,556 tanks and self-propelled guns", "some 26,000 guns and mortars", "thousands of aircraft"] } },
  { b: 286, kind: "draw", note: "Schematic map: a red line runs from the Gobi over the Greater Khingan ridge to the central plain near Xinjing; THE 6TH GUARDS TANK ARMY · HUNDREDS OF MILES BEHIND JAPANESE LINES", draw: khingan },
  { b: 287, kind: "close", note: "Host: the Kwantung Army did not just lose — it disintegrated", heading: "IT DIDN'T JUST LOSE. IT DISINTEGRATED.", mood: "surprised" },
  { b: 289, kind: "draw", note: "The painted Manchukuo stage set tips over and falls flat in a puff of dust, leaving bare timber struts; MORAL BANKRUPTCY, EXPOSED", draw: setFalls },
  { b: 290, kind: "draw", note: "Xinjing station within days: an officer hands his wife and child onto the train south; an official hurries along with a suitcase; MOSTLY OFFICERS' AND OFFICIALS' FAMILIES", draw: firstTrains },
  { b: 291, kind: "draw", note: "Retreating soldiers walk off as a bridge is blown (a flash, the spans drop) and a telegraph wire snaps; a mother, a child and a grandmother are left on the far bank; 270,000 SETTLERS LEFT BEHIND", draw: bridgeBlown },
  { b: 292, kind: "draw", note: "In pouring rain a column of women, children and a grandmother walks toward a railhead marked NO TRAINS; A HUMANITARIAN CATASTROPHE; host explains", draw: trek },
  { b: 294, kind: "card", note: "Host card (told, not shown): attacked by militias, caught in Soviet advances, starvation, typhus and despair; some settlements ended in mass suicides", title: "IN THE COLLAPSE", host: "r", mood: "grumpy", body: { list: ["attacked by militias, caught in Soviet advances", "starvation, typhus and despair", "some settlements: tragic mass suicides"] } },
  { b: 295, kind: "card", note: "Host card: historians estimate roughly 80,000 Japanese farm settlers perished in the collapse and the winter after", title: "THE SETTLERS' TOLL", host: "r", mood: "grumpy", body: { num: "~80,000", caption: "farm settlers perished", note: "historians' estimate · the collapse and the winter that followed" } },
  { b: 296, kind: "draw", note: "Pingfang at night behind its fence: the concrete blocks collapse one after another in flashes and smoke (no people); PRISONERS EXECUTED · LABORATORIES DYNAMITED (told)", draw: demolition },
  { b: 298, kind: "draw", note: "A night train with crates marked DATA pulls out south while Ishii hurries aboard with a suitcase; SOUTH TO KOREA · THEN JAPAN", draw: specialTrain },
  { b: 298, at: wf(298, "where") - 0.3, kind: "draw", note: "Across a desk Ishii in a suit slides crates marked RESEARCH to a U.S. officer, who passes back a paper IMMUNITY; THE COLD WAR'S MOST INFAMOUS BARGAINS; host explains", draw: bargain },
  { b: 299, kind: "draw", note: "Khabarovsk courtroom, December 1949: a Soviet judge under a red star; twelve defendants in greatcoats sit in two rows; ONLY 12 EVER FACED JUSTICE", draw: khabarovsk },
];
