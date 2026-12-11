// Part 7 (15:00–17:30): b113 → b132 — the emperor at the head of the parade; chapter 3 opens in Tianjin: Puyi's whiplash
// life (1908 throne, 1912 abdication, the Forbidden City years, 1924 eviction), "Henry", one obsession, Doihara's visit,
// his promises, the fruit basket, the warning call, the staged riots, Puyi agrees. Host in about 40%.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { CJK, Chip, Cloud, Fig, INK, Narrator, Stage, Tag, Tree, lerp, look, osc, popIn, ramp, wf } from "../draw";

const HENRY = { ...look("puyiHenry"), holdR: "none" as const };
const CHILD = { ...look("puyiChild") };
const TEEN = { outfit: "dragon" as const, coat: "#f4bb2c", hat: "official" as const, hatColor: P.gold, hair: "queue" as const, glasses: true, mood: "calm" as const };
const DOIHARA = { ...look("doihara"), holdR: "none" as const };
const WANRONG = { ...look("wanrong") };
const EUNUCH = (c: string) => ({ outfit: "gown" as const, coat: c, trim: "#e9dcc0", hat: "skullcap" as const, hair: "queue" as const, mood: "calm" as const });
const THUG = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hat: "fieldcap" as const, hatColor: "#4a4a4a", hatStar: "#4a4a4a", mood: "angry" as const });

/** hand position of a standing Bean (feet at x,y) — for props the kit does not have */
const handXY = (x: number, y: number, scale: number, facing: 1 | -1, side: 1 | -1, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [x + facing * side * (54 + Math.sin(a) * 96) * scale, y + (-205 + Math.cos(a) * 96) * scale] as const;
};

/** a speech bubble (text lines) with a tail toward (tx, ty) */
const Bubble: React.FC<{ x: number; y: number; w: number; lines: string[]; tx: number; ty: number; o?: number; size?: number }> = ({ x, y, w, lines, tx, ty, o = 1, size = 32 }) => {
  if (o <= 0) return null;
  const h = lines.length * size * 1.25 + 40;
  return (
    <g opacity={o} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d={`M ${x + w * 0.35} ${y + h - 4} L ${tx} ${ty} L ${x + w * 0.55} ${y + h - 4} Z`} fill="#fbfaf6" />
      <rect x={x} y={y} width={w} height={h} rx={28} fill="#fbfaf6" />
      {lines.map((l, i) => (
        <text key={i} x={x + w / 2} y={y + 20 + size * (i + 1) * 1.1} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={INK} stroke="none">{l}</text>
      ))}
    </g>
  );
};

const Villa: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <g stroke={INK} strokeWidth={5}>
    <rect x={-40} y={-40} width={2000} height={1160} fill={night ? "url(#mkNight)" : "url(#mkDay)"} />
    <rect x={520} y={300} width={880} height={500} fill={night ? "#8a8070" : "#e8dcc0"} />
    <path d="M 480 310 L 960 180 L 1440 310 Z" fill={night ? "#4a3a3a" : "#a8543a"} />
    {[600, 780, 1140, 1320].map((x) => [0, 1].map((r) => <rect key={`${x}${r}`} x={x - 40} y={360 + r * 190} width={80} height={120} rx={6} fill={night ? "#ffe7a0" : "#8fd0f0"} strokeWidth={4} />))}
    <rect x={900} y={590} width={120} height={210} fill="#5a3a22" />
    <rect x={-40} y={800} width={2000} height={360} fill={night ? "#2c3628" : "#9ccf7a"} />
    <text x={960} y={270} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={night ? "#f6e7b8" : INK} stroke="none">静园</text>
  </g>
);

// ---------------------------------------------------------------- b113: the last emperor at the head of the parade
const parade = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-300, 700, Math.min(1, s / 4));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={150} text="THE LAST EMPEROR · AT THE HEAD OF THE PARADE" o={ramp(c.abs, wf(113, "Emperor"))} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#f2c41f" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 960 1300 L ${-200 + i * 200} -40 L ${-100 + i * 200} -40 Z`} fill="#ffd84a" opacity={0.5} />)}
      <rect x={-40} y={860} width={2000} height={300} fill="#c8a060" stroke={INK} strokeWidth={5} />
      {/* the float, pushed from behind by two officers */}
      <g transform={`translate(${x} 0)`}>
        <g stroke={INK} strokeWidth={6}>
          <rect x={-260} y={700} width={520} height={150} rx={14} fill={P.crimson} />
          <circle cx={-170} cy={870} r={40} fill="#3a2a1c" />
          <circle cx={170} cy={870} r={40} fill="#3a2a1c" />
          <rect x={-120} y={640} width={240} height={70} fill={P.gold} />
        </g>
        <Bean x={0} y={650} scale={0.72} {...HENRY} rightArm={osc(s, 1.2, 130, 160)} mood="happy" />
        <Bean x={-380} y={960} scale={0.72} {...look("ishiwara")} holdR="none" lean={22} rightArm={95} leftArm={95} walk={s * 5} />
        <Bean x={-560} y={960} scale={0.72} {...look("itagaki")} holdR="none" lean={22} rightArm={95} leftArm={95} walk={s * 5 + 1} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b114: Tianjin, autumn 1931 — Puyi's half-life
const tianjin = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<>
      <Chip text="TIANJIN · AUTUMN 1931" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="AISIN-GIORO PUYI · 25" o={ramp(c.abs, wf(114, "Aisin-Gioro"))} size={28} />
      <Narrator c={c} mood="happy" />
    </>}>
      <Villa />
      <Cloud x={300} y={150} s={1.1} />
      <Tree x={300} y={810} s={1.2} />
      <Tree x={1620} y={810} s={1.1} c="#3f8a46" />
      <g stroke={INK} strokeWidth={4}>
        <rect x={980} y={820} width={200} height={20} rx={4} fill="#f1ede2" />
        <line x1={1000} y1={840} x2={996} y2={900} strokeWidth={6} />
        <line x1={1160} y1={840} x2={1164} y2={900} strokeWidth={6} />
      </g>
      <Fig x={840} y={960} scale={0.86} {...HENRY} holdR="newspaper" rightArm={osc(s, 2, 80, 95)} pose="sit" />
      <g stroke={INK} strokeWidth={4}>
        <rect x={790} y={870} width={130} height={22} rx={5} fill="#7a4a26" />
        <line x1={800} y1={892} x2={796} y2={960} strokeWidth={8} />
        <line x1={910} y1={892} x2={914} y2={960} strokeWidth={8} />
      </g>
      <Fig x={1150} y={960} scale={0.72} {...EUNUCH("#3a4a6a")} hat="none" outfit="frock" coat="#24212a" trim={P.crimson} hair="parted" lean={14} rightArm={80} facing={-1} mood="calm" />
      <g stroke={INK} strokeWidth={3}>
        <rect x={1060} y={790} width={40} height={30} rx={4} fill="#fbfaf6" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b116: crowned at two (1908) — abdicated (1912)
const crowned = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(116, "abdicate") - 0.4, 0.4);
  const cx = 760, cy = 820, sc = 0.7;
  const eyeY = cy + (-324 - 52) * sc;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<>
      <Chip text="BEIJING · DECEMBER 1908" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="EMPEROR AT AGE TWO" o={ramp(c.abs, wf(116, "two"))} size={28} />
      {k > 0 && (
        <g transform={`translate(1420 360) rotate(-8) scale(${lerp(1.6, 1, Math.min(1, (c.abs - wf(116, "abdicate") + 0.4) / 0.22))})`}>
          <rect x={-250} y={-60} width={500} height={110} rx={12} fill="#fff" fillOpacity={0.7} stroke={P.crimson} strokeWidth={9} />
          <text y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.crimson}>ABDICATED</text>
          <text y={42} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={P.crimson}>FEBRUARY 1912 · AGE 6</text>
        </g>
      )}
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8322b" />
      {[160, 1760].map((x) => <rect key={x} x={x - 40} y={-40} width={80} height={900} fill="#8f1f18" stroke={INK} strokeWidth={5} />)}
      <rect x={-40} y={860} width={2000} height={300} fill="#d8b46a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6}>
        <path d="M 560 860 L 560 480 Q 560 430 610 430 L 910 430 Q 960 430 960 480 L 960 860 Z" fill="#d8a32a" />
        <rect x={520} y={700} width={480} height={50} rx={10} fill="#e8b83a" />
      </g>
      <Bean x={cx} y={cy} scale={sc} {...CHILD} pose="sit" rightArm={osc(s, 0.5, 100, 140)} leftArm={osc(s, 0.5, 140, 100)} mood="worried" />
      {[-1, 1].map((d) => (
        <circle key={d} cx={cx + d * 27 * sc} cy={eyeY + 30 + ((s * 60 + (d > 0 ? 20 : 0)) % 60)} r={6} fill="#7fc8f0" stroke={INK} strokeWidth={2} />
      ))}
      {/* his father, the Prince Regent, steadies him; officials kowtow */}
      <Fig x={1080} y={960} scale={0.86} {...EUNUCH("#1f2d5c")} outfit="official" hat="official" beard="moustache" lean={12} rightArm={110} facing={-1} mood="worried" />
      <Fig x={300} y={980} scale={0.6} {...EUNUCH("#3a2f5c")} pose="kneel" lean={34} nod={18} />
      <Fig x={1420} y={980} scale={0.6} {...EUNUCH("#2f4a5c")} pose="kneel" lean={34} nod={18} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b117: twelve years as a museum piece in the Forbidden City
const museum = (c: Ctx) => {
  const s = c.sec;
  const px = lerp(1750, 1240, Math.min(1, s / 7));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="THE FORBIDDEN CITY · 1912–1924" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="'A MUSEUM PIECE'" o={ramp(c.abs, wf(117, "museum"))} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={-40} y={360} width={2000} height={440} fill="#c23a2e" />
        <path d="M -60 370 Q 960 300 1980 370 L 1980 300 Q 960 230 -60 300 Z" fill={P.gold} />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={60 + i * 250} y={420} width={40} height={380} fill="#8f1f18" />)}
      </g>
      <rect x={-40} y={800} width={2000} height={360} fill="#d8cdb6" stroke={INK} strokeWidth={5} />
      <Fig x={px} y={960} scale={0.86} {...TEEN} walk={s < 7 ? s * 4 : undefined} rightArm={20} />
      {[260, 520, 780].map((x, i) => (
        <Fig key={x} x={x} y={970 + (i % 2) * 20} scale={0.66} {...EUNUCH(["#3a4a6a", "#4a3a5a", "#3a5a4a"][i])} pose={s > 1.5 + (2 - i) * 0.7 ? "kneel" : "stand"} lean={s > 1.5 + (2 - i) * 0.7 ? 34 : 0} nod={s > 1.5 + (2 - i) * 0.7 ? 16 : 0} facing={1} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b118–b119: evicted at gunpoint (1924) — flight to Tianjin
const evicted = (c: Ctx) => {
  const s = c.sec;
  const leave = ramp(c.abs, wf(119, "fled") - 0.6, 3.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="NOVEMBER 1924" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="EVICTED AT GUNPOINT BY A RIVAL WARLORD" o={ramp(c.abs, wf(118, "evicted"))} size={28} />
      <Tag x={960} y={1035} text="→ THE JAPANESE CONCESSION, TIANJIN" o={ramp(c.abs, wf(119, "Japanese"))} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8b8a0" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={1200} y={260} width={700} height={560} fill="#c23a2e" />
        <path d="M 1160 270 Q 1550 190 1940 270 Z" fill={P.gold} />
        <rect x={1440} y={480} width={220} height={340} fill="#7a1f1a" />
      </g>
      <rect x={-40} y={820} width={2000} height={340} fill="#a8998a" stroke={INK} strokeWidth={5} />
      {[1300, 1820].map((x, i) => (
        <Fig key={x} x={x} y={980} scale={0.72} {...look("neSoldier")} holdR="rifle" rightArm={70} facing={-1} mood="stern" hatColor="#5a6a5a" coat="#6a7a6a" />
      ))}
      <Fig x={lerp(1500, 300, leave)} y={980} scale={0.82} {...HENRY} holdR="suitcase" rightArm={8} walk={s * 5} facing={-1} mood="worried" />
      <Fig x={lerp(1650, 470, leave)} y={990} scale={0.72} {...WANRONG} holdR="suitcase" rightArm={8} walk={s * 5 + 1} facing={-1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b120: "Henry" — tailored suits and tennis
const tennis = (c: Ctx) => {
  const s = c.sec;
  const arm = osc(s, 1.4, 40, 100);
  const [hx, hy] = handXY(700, 960, 0.92, 1, 1, arm);
  const ball = (s % 1.4) / 1.4;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TIANJIN · 1925–1931" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="TAILORED SUITS · TENNIS · 'HENRY'" o={ramp(c.abs, wf(120, "tailored"))} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={640} width={2000} height={520} fill="#c8643a" />
      <path d="M 200 700 L 1720 700 L 1880 1100 L 40 1100 Z" fill="#d8784a" stroke="#fbfaf6" strokeWidth={6} />
      <line x1={960} y1={700} x2={960} y2={1100} stroke="#fbfaf6" strokeWidth={5} />
      <rect x={940} y={620} width={40} height={300} fill="none" />
      <g stroke={INK} strokeWidth={4}>
        <line x1={1100} y1={560} x2={1100} y2={900} strokeWidth={6} />
        <line x1={820} y1={560} x2={820} y2={900} strokeWidth={6} />
        <rect x={820} y={560} width={280} height={160} fill="#fbfaf6" fillOpacity={0.3} />
      </g>
      <Fig x={700} y={960} scale={0.92} {...HENRY} rightArm={arm} lean={6} mood="happy" />
      <g transform={`translate(${hx} ${hy}) rotate(60)`} stroke={INK} strokeWidth={4}>
        <line x1={0} y1={0} x2={0} y2={-70} strokeWidth={8} stroke="#8a5a2b" />
        <ellipse cx={0} cy={-110} rx={32} ry={42} fill="#fbfaf6" fillOpacity={0.6} />
      </g>
      <circle cx={lerp(hx + 40, 1500, ball)} cy={hy - 60 - Math.sin(ball * Math.PI) * 220} r={12} fill="#e8f060" stroke={INK} strokeWidth={3} />
      <Fig x={1500} y={960} scale={0.8} outfit="suit" coat="#e8e4d8" trim={P.crimson} hair="western" hairColor="#c8904a" facing={-1} rightArm={osc(s, 1.4, 150, 60)} lean={6} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b121–b122: one obsession — restore the Qing
const QingFlag: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 300 }) => (
  <g stroke={INK} strokeWidth={4}>
    <path d={`M ${x} ${y} L ${x + w} ${y + w * 0.3} L ${x} ${y + w * 0.66} Z`} fill={P.gold} />
    <path d={`M ${x + 40} ${y + 140} Q ${x + 80} ${y + 80} ${x + 130} ${y + 120} Q ${x + 170} ${y + 160} ${x + 210} ${y + 110}`} fill="none" stroke="#2a55b8" strokeWidth={10} />
    <circle cx={x + 220} cy={y + 90} r={12} fill={P.crimson} />
  </g>
);
const obsession = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[860, 600]} over={<>
      <Tag x={760} y={150} text="ONE OBSESSION: RESTORE THE QING" o={ramp(c.abs, wf(121, "obsession"))} size={30} />
      <Tag x={760} y={1035} text="AS HE LATER ADMITTED IN HIS MEMOIRS" o={ramp(c.abs, wf(122, "memoirs") - 0.5)} size={24} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#4a3a4a" />
      <QingFlag x={360} y={250} w={320} />
      <rect x={-40} y={840} width={2000} height={320} fill="#3a2a2a" />
      {/* a model Dragon Throne on a stand; Puyi gazes at it; Wanrong sits apart */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={900} y={620} width={220} height={240} fill="#6a4a2a" />
        <path d="M 940 620 L 940 480 Q 940 450 970 450 L 1050 450 Q 1080 450 1080 480 L 1080 620 Z" fill="#e8b83a" />
        <rect x={920} y={560} width={180} height={30} rx={6} fill="#f2c41f" />
      </g>
      <Fig x={700} y={980} scale={0.9} {...HENRY} rightArm={osc(s, 2.4, 90, 110)} look={1} mood="worried" />
      <g stroke={INK} strokeWidth={4}>
        <rect x={1380} y={880} width={150} height={22} rx={5} fill="#7a4a26" />
        <line x1={1392} y1={902} x2={1388} y2={980} strokeWidth={8} />
        <line x1={1518} y1={902} x2={1522} y2={980} strokeWidth={8} />
      </g>
      <Fig x={1450} y={980} scale={0.78} {...WANRONG} pose="sit" nod={14} look={-1} mood="worried" leftArm={20} rightArm={40} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b124: Doihara slips into the villa
const doiharaArrives = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="EARLY NOVEMBER 1931 · THE QUIET GARDEN VILLA" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="COLONEL KENJI DOIHARA" o={ramp(c.abs, wf(124, "Doihara"))} size={28} />
      <Tag x={760} y={1035} text="'THE LAWRENCE OF MANCHURIA'" o={ramp(c.abs, wf(124, "Lawrence"))} size={26} />
    </>}>
      <Villa night />
      <Fig x={lerp(1900, 1060, Math.min(1, s / 6))} y={980} scale={0.86} {...DOIHARA} walk={s < 6 ? s * 3.5 : undefined} lean={10} rightArm={s > 6 ? 110 : 20} facing={-1} />
      <Fig x={820} y={980} scale={0.72} {...EUNUCH("#3a4a6a")} hat="none" outfit="frock" coat="#24212a" trim={P.crimson} hair="parted" holdR="lantern" rightArm={60} facing={1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b125–b127: Doihara's smooth promises
const promises = (c: Ctx) => {
  const s = c.sec;
  const lines: [string[], number][] = [
    [["'NO TERRITORIAL", "AMBITIONS'"], wf(125, "zero")],
    [["'WE ONLY WANT TO", "HELP THE MANCHUS'"], wf(126, "help")],
    [["'COME NORTH —", "LEAD A NEW STATE'"], wf(127, "restored")],
  ];
  const cur = lines.filter(([, at]) => c.abs >= at - 0.2).length - 1;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      {cur >= 0 && <Bubble x={1000} y={170} w={620} lines={lines[cur][0]} tx={1230} ty={560} o={popIn(c.abs, lines[cur][1] - 0.2)} size={40} />}
      <Narrator c={c} side="l" mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a3a3a" />
      <rect x={-40} y={-40} width={2000} height={60} fill="#3a2424" />
      <rect x={-40} y={840} width={2000} height={320} fill="#7a4a32" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={700} y={760} width={520} height={30} rx={6} fill="#8a5a2b" />
        <rect x={720} y={790} width={20} height={80} fill="#6a4020" />
        <rect x={1180} y={790} width={20} height={80} fill="#6a4020" />
        <rect x={900} y={720} width={60} height={40} rx={8} fill="#fbfaf6" />
      </g>
      <Fig x={560} y={980} scale={0.9} {...HENRY} rightArm={osc(s, 3, 20, 40)} look={1} mood="calm" />
      <Fig x={1340} y={980} scale={0.9} {...DOIHARA} hat="none" hair="parted" facing={-1} rightArm={osc(s, 1.4, 80, 120)} leftArm={20} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b128: "Would I truly be an emperor?"
const truly = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 600]} over={<>
      <Bubble x={240} y={170} w={600} lines={["'WOULD I TRULY", "BE AN EMPEROR?'"]} tx={560} ty={560} o={popIn(c.abs, c.from + 0.6)} size={40} />
      <Tag x={1350} y={1035} text="PRESSURE OF A LESS DIPLOMATIC KIND" o={ramp(c.abs, wf(128, "pressure"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a3a3a" />
      <rect x={-40} y={840} width={2000} height={320} fill="#7a4a32" stroke={INK} strokeWidth={5} />
      <Fig x={560} y={980} scale={0.95} {...HENRY} rightArm={95} mood="worried" />
      <Fig x={1340} y={980} scale={0.95} {...DOIHARA} hat="none" hair="parted" facing={-1} rightArm={osc(s, 2, 14, 30)} mood={c.abs > wf(128, "pressure") ? "sly" : "smug"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b129: a fruit basket with two bombs
const fruitBasket = (c: Ctx) => {
  const lift = ramp(c.abs, wf(129, "tucked") - 0.2, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="TWO BOMBS UNDER THE FRUIT · AS PUYI TOLD IT" o={ramp(c.abs, wf(129, "bombs"))} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      <rect x={-40} y={820} width={2000} height={340} fill="#8a5a2b" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6}>
        <path d="M 640 640 L 1280 640 L 1200 860 L 720 860 Z" fill="#c8904a" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={660 + i * 4} y1={680 + i * 44} x2={1260 - i * 4} y2={680 + i * 44} strokeWidth={4} />)}
        <path d="M 680 640 Q 960 420 1240 640" fill="none" strokeWidth={10} stroke="#8a5a2b" />
      </g>
      {/* bombs underneath, revealed as the fruit lifts */}
      {[860, 1060].map((x) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <circle cx={x} cy={660} r={70} fill="#2a2a2e" />
          <path d={`M ${x + 40} 600 Q ${x + 70} 560 ${x + 100} 570`} fill="none" strokeWidth={5} />
        </g>
      ))}
      <g transform={`translate(0 ${-lift * 260})`} stroke={INK} strokeWidth={5}>
        {[[780, 610, "#e83a3a"], [880, 590, "#f2a020"], [980, 600, "#e83a3a"], [1080, 590, "#8ac83a"], [1170, 610, "#f2a020"], [830, 560, "#8ac83a"], [930, 545, "#e83a3a"], [1030, 550, "#f2a020"], [1130, 560, "#e83a3a"]].map(([x, y, col], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={52} fill={col as string} />
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b130: a warning on the telephone
const phoneCall = (c: Ctx) => {
  const s = c.sec;
  const [hx, hy] = handXY(760, 980, 0.95, 1, 1, 150);
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[860, 600]} over={<>
      <Bubble x={1060} y={200} w={640} lines={["'ASSASSINS ARE", "WAITING FOR YOU!'"]} tx={1180} ty={560} o={popIn(c.abs, c.from + 0.8)} size={38} />
      <Tag x={760} y={1035} text="A WAITER FROM A FAVORITE CAFÉ CALLS" o={ramp(c.abs, wf(130, "waiter"))} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a3a3a" />
      <rect x={-40} y={840} width={2000} height={320} fill="#7a4a32" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={980} y={700} width={200} height={140} fill="#6a4020" />
        <rect x={1020} y={640} width={120} height={70} rx={14} fill="#1d1d22" />
        <path d={`M 1080 660 Q 1000 600 ${hx} ${hy}`} fill="none" strokeWidth={4} />
      </g>
      <Fig x={760} y={980} scale={0.95} {...HENRY} rightArm={150} mood="surprised" look={1} />
      <g transform={`translate(${hx} ${hy}) rotate(${osc(s, 0.3, -6, 6)})`} stroke={INK} strokeWidth={4}>
        <rect x={-20} y={-60} width={40} height={90} rx={14} fill="#1d1d22" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b131: paid thugs riot at the concession gates
const riots = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text="PAID THUGS STAGE RIOTS AT THE CONCESSION GATES" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3040" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={700} y={300} width={60} height={560} fill="#6a6470" />
        <rect x={1160} y={300} width={60} height={560} fill="#6a6470" />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={780 + i * 44} y1={380} x2={780 + i * 44} y2={860} strokeWidth={6} stroke="#2a2a32" />)}
      </g>
      <rect x={-40} y={860} width={2000} height={300} fill="#4a4048" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={180 + i * 340} y={980 + (i % 2) * 20} scale={0.64} {...THUG(["#5a4a3a", "#3a4a5a", "#5a3a3a", "#4a5a3a", "#5a4a5a"][i])} holdR={i % 2 ? "torch" : "none"} rightArm={osc(s, 0.8, 130, 165, i)} leftArm={osc(s, 0.8, 30, 90, i)} walk={s * 6 + i} />
      ))}
    </Stage>
  );
};

export const p7: Shot[] = [
  { b: 113, kind: "draw", note: "A gold-ray stage: Puyi waves from a parade float while Ishiwara and Itagaki push it from behind; host explains", draw: parade },
  { b: 114, kind: "draw", note: "Tianjin, autumn 1931: the Quiet Garden villa 静园; Puyi in a Western suit reads the paper in the garden; a butler brings tea; host explains", draw: tianjin },
  { b: 115, kind: "close", note: "Host: his life had already been an exercise in whiplash", heading: "A LIFE OF WHIPLASH", mood: "surprised" },
  { b: 116, kind: "draw", note: "1908: the two-year-old emperor wails on the Dragon Throne, his father steadies him, officials kowtow; ABDICATED · FEBRUARY 1912 · AGE 6 stamp", draw: crowned },
  { b: 117, kind: "draw", note: "The Forbidden City, 1912–24: the teenage ex-emperor walks the red halls as eunuchs and courtiers kneel when he passes; 'A MUSEUM PIECE'", draw: museum },
  { b: 118, kind: "draw", note: "November 1924: soldiers at the palace gate; Puyi and Wanrong leave with suitcases; → THE JAPANESE CONCESSION, TIANJIN", draw: evicted },
  { b: 120, kind: "draw", note: "Tianjin tennis court: 'Henry' in a Western suit plays a rally with a foreign friend; TAILORED SUITS · TENNIS · 'HENRY'", draw: tennis },
  { b: 121, kind: "draw", note: "Night study: Puyi gazes at a model Dragon Throne under the Qing dragon flag; Wanrong sits apart; ONE OBSESSION: RESTORE THE QING; host explains", draw: obsession },
  { b: 123, kind: "card", note: "Host card: Japanese intelligence had cultivated him for seven years", title: "1924 → 1931", host: "r", mood: "smug", body: { num: "7 years", caption: "Japanese intelligence cultivating Puyi", note: "for precisely this moment" } },
  { b: 124, kind: "draw", note: "Night at the villa: Colonel Doihara in hat and coat walks up the path; a nervous butler holds a lantern; 'THE LAWRENCE OF MANCHURIA'", draw: doiharaArrives },
  { b: 125, kind: "draw", note: "The parlour: Doihara talks smoothly across a tea table — bubbles: NO TERRITORIAL AMBITIONS / WE ONLY WANT TO HELP THE MANCHUS / COME NORTH — LEAD A NEW STATE; host explains", draw: promises },
  { b: 128, kind: "draw", note: "Puyi asks 'Would I truly be an emperor?'; Doihara's smile turns sly; PRESSURE OF A LESS DIPLOMATIC KIND", draw: truly },
  { b: 129, kind: "draw", note: "A fruit basket: the fruit lifts away to show two round black bombs beneath (nothing explodes); AS PUYI TOLD IT", draw: fruitBasket },
  { b: 130, kind: "draw", note: "Puyi on the telephone, alarmed: 'ASSASSINS ARE WAITING FOR YOU!'", draw: phoneCall },
  { b: 131, kind: "draw", note: "Night: paid thugs with torches and poles riot at the concession's iron gates", draw: riots },
  { b: 132, kind: "close", note: "Host: convinced his life was in danger, Puyi agreed", heading: "PUYI AGREED", mood: "smug" },
];
