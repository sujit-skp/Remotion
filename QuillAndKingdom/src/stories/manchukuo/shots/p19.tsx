// Part 19 (45:00–47:30): b317 → b332 — re-education at Fushun, the emperor learns his own chores, the testimony, remorse
// or survival, the 1959 pardon, the Beijing Botanical Garden, Li Shuxian (1962), the memoir and his death (1967), the
// Forbidden City as an ordinary visitor; Manchukuo's afterlife: factories dismantled, the heartland to Mao's armies, the
// planners home to Japan, Kishi prime minister (1957), 13½ years, a phantom. Host in about half.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Chip, Fig, INK, Narrator, Stage, Tag, Tree, lerp, look, osc, popIn, ramp, wf } from "../draw";

const PRISONER = { ...look("puyiPrisoner") };
const GARDENER = { ...look("puyiGardener") };
const KISHI = { ...look("kishi") };
const PLA = { outfit: "uniform" as const, coat: "#5a6a3a", trim: P.crimson, hat: "fieldcap" as const, hatColor: "#5a6a3a", hatStar: P.crimson, mood: "happy" as const };

/** a ship at a quay, hull facing right */
const Ship: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M -420 -120 L 420 -120 L 360 0 L -380 0 Z" fill="#2f3a4a" />
    <rect x={-240} y={-260} width={420} height={140} fill="#e8e4d8" />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-200 + i * 85} cy={-190} r={16} fill="#7ac8f0" strokeWidth={4} />)}
    <rect x={-40} y={-380} width={70} height={120} fill="#c8a050" />
  </g>
);

/** the greenhouse frame */
const Greenhouse: React.FC = () => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="#b8e0a8" />
    {Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 200} y1={-40} x2={i * 200} y2={880} stroke="#fbfaf6" strokeWidth={10} opacity={0.7} />)}
    <line x1={-40} y1={300} x2={1960} y2={300} stroke="#fbfaf6" strokeWidth={10} opacity={0.7} />
    <rect x={-40} y={860} width={2000} height={300} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
  </g>
);

/** a potted seedling */
const Pot: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g stroke={INK} strokeWidth={4}>
    <path d={`M ${x - 40} ${y} L ${x + 40} ${y} L ${x + 30} ${y - 70} L ${x - 30} ${y - 70} Z`} fill="#c8643a" />
    <g transform={`translate(${x} ${y - 70}) scale(${k})`}><path d="M 0 0 q -30 -60 -8 -110 q 24 54 8 110 q 30 -70 56 -84 q 0 60 -56 84" fill="#4f9a4a" /></g>
  </g>
);

// ---------------------------------------------------------------- b317: Fushun — nearly ten years of re-education
const classroom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="FUSHUN · NEARLY TEN YEARS" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="INTENSIVE IDEOLOGICAL RE-EDUCATION" o={ramp(c.abs, wf(317, "intensive") - 0.3)} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0a8" />
      <rect x={-40} y={860} width={2000} height={300} fill="#8a7a62" stroke={INK} strokeWidth={5} />
      <rect x={1180} y={200} width={600} height={340} rx={8} fill="#2f4a3a" stroke={INK} strokeWidth={8} />
      {[0, 1, 2].map((i) => <line key={i} x1={1240} y1={280 + i * 80} x2={1240 + 420 - i * 90} y2={280 + i * 80} stroke="#e8e4d8" strokeWidth={6} strokeDasharray="30 14" />)}
      <Fig x={1500} y={980} scale={0.78} outfit="mao" coat="#4a5a7a" trim="#3a3a4a" hair="parted" holdR="book" rightArm={osc(s, 1.6, 110, 140)} facing={-1} />
      {[260, 560, 860].map((x, i) => (
        <g key={x}>
          <rect x={x - 90} y={780} width={180} height={30} fill="#7a4a26" stroke={INK} strokeWidth={4} />
          <Fig x={x} y={900} scale={0.64} {...PRISONER} pose="sit" holdR="brush" rightArm={osc(s, 0.8, 60, 85, i)} nod={10} mood={i === 1 ? "worried" : "calm"} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b318: at 44, his own shoelaces, teeth, trousers, laundry
const chores = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["TIE HIS SHOELACES", "tie"], ["BRUSH HIS TEETH", "brush"], ["PATCH HIS TROUSERS", "patch"], ["WASH HIS LAUNDRY", "wash"]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="AT 44 — FOR THE FIRST TIME IN HIS LIFE" o={ramp(c.abs, wf(318, "forty-four") - 0.3)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8d0bc" />
      <rect x={-40} y={860} width={2000} height={300} fill="#8a7a62" stroke={INK} strokeWidth={5} />
      {items.map(([t, w], i) => {
        const k = popIn(c.abs, wf(318, w) - 0.2);
        return k > 0 ? (
          <g key={t} transform={`translate(${280 + (i % 2) * 520} ${330 + Math.floor(i / 2) * 150}) scale(${k})`}>
            <rect x={-230} y={-50} width={460} height={100} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <path d="M -200 -4 L -184 14 L -156 -22" fill="none" stroke={P.crimson} strokeWidth={8} strokeLinecap="round" />
            <text x={20} y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
      {/* he scrubs a shirt in a washtub */}
      <g stroke={INK} strokeWidth={5}>
        <ellipse cx={1180} cy={930} rx={150} ry={40} fill="#9a9aa2" />
        <path d="M 1030 930 L 1050 1010 Q 1180 1040 1310 1010 L 1330 930" fill="#9a9aa2" />
        <ellipse cx={1180} cy={930} rx={130} ry={28} fill="#bcd8ec" />
      </g>
      {[0, 1, 2].map((i) => <circle key={i} cx={1120 + i * 50 + Math.sin(s * 3 + i) * 10} cy={900 - ((s * 30 + i * 20) % 60)} r={10} fill="#fbfdff" stroke="#8a9aa8" strokeWidth={2} />)}
      <Fig x={980} y={990} scale={0.8} {...PRISONER} pose="kneel" rightArm={osc(s, 0.6, 60, 100)} leftArm={osc(s, 0.6, 100, 60)} lean={20} nod={12} facing={1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b319: the testimony of attendants and citizens
const testimony = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="FORMER PALACE ATTENDANTS AND ORDINARY CITIZENS TESTIFIED" o={ramp(c.abs, wf(319, "confronted") - 0.3)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0b0" />
      <rect x={-40} y={860} width={2000} height={300} fill="#7a6a52" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}><rect x={340} y={780} width={220} height={30} fill="#7a4a26" /></g>
      <Fig x={450} y={900} scale={0.78} {...PRISONER} pose="sit" rightArm={20} nod={16} facing={1} mood="worried" />
      <Fig x={1060} y={980} scale={0.76} outfit="gown" coat="#5a6a7a" trim="#e9dcc0" hat="skullcap" hair="queue" beard="goatee" beardColor="#d8d0c0" rightArm={osc(s, 1.2, 80, 110)} facing={-1} mood="angry" />
      <Fig x={1320} y={990} scale={0.74} {...look("farmerCN")} holdR="none" rightArm={osc(s, 1.6, 90, 120, 1)} facing={-1} mood="angry" />
      <Fig x={1560} y={990} scale={0.7} outfit="jacketW" coat="#a65a4a" trim="#3a2a1c" hair="bun" rightArm={osc(s, 2, 30, 60)} facing={-1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b322–b323: the Beijing Botanical Garden
const garden = (c: Ctx) => {
  const s = c.sec;
  const phase = c.abs >= wf(323, "potted") - 0.3 ? 2 : c.abs >= wf(323, "watered") - 0.3 ? 1 : 0;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="BEIJING BOTANICAL GARDEN" o={ramp(c.abs, wf(322, "Botanical") - 0.4)} />
      <Tag x={760} y={1035} text={c.abs >= wf(323, "swept") - 0.3 ? "SWEPT THE PATHS · WATERED THE PLANTS · POTTED SEEDLINGS" : "BACK IN BEIJING AFTER 35 YEARS"} o={ramp(c.abs, wf(322, "Returning") - 0.2)} size={26} />
      <Narrator c={c} mood="happy" />
    </>}>
      <Greenhouse />
      {[300, 420, 1240, 1360].map((x, i) => <Pot key={x} x={x} y={860} k={0.8 + 0.2 * Math.sin(s + i)} />)}
      <Tree x={160} y={860} s={0.9} />
      {phase === 0 && <Fig x={lerp(600, 900, (Math.sin(s * 0.6) + 1) / 2)} y={980} scale={0.84} {...GARDENER} holdR="pole" rightArm={osc(s, 1, 30, 70)} lean={14} mood="happy" />}
      {phase === 1 && <Fig x={760} y={980} scale={0.84} {...GARDENER} rightArm={osc(s, 1.6, 60, 90)} lean={10} mood="happy" />}
      {phase === 2 && (
        <>
          <g stroke={INK} strokeWidth={5}><rect x={880} y={780} width={300} height={30} fill="#7a4a26" /></g>
          <Pot x={1030} y={780} k={ramp(c.abs, wf(323, "potted"), 1.5)} />
          <Fig x={740} y={980} scale={0.84} {...GARDENER} holdR="none" rightArm={osc(s, 1, 70, 100)} lean={12} mood="happy" />
        </>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b324: 1962 — Li Shuxian
const marriage = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 640]} over={<>
      <Chip text="1962" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="LI SHUXIAN · A HOSPITAL NURSE" o={ramp(c.abs, wf(324, "Li") - 0.4)} size={30} />
      <Tag x={960} y={1035} text="BY ALL ACCOUNTS, THE FIRST TRULY AFFECTIONATE PARTNERSHIP OF HIS LIFE" o={ramp(c.abs, wf(324, "accounts") - 0.4)} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#f2d8c8" />
      <rect x={-40} y={860} width={2000} height={300} fill="#c8a080" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => {
        const t = (s * 0.2 + i / 5) % 1;
        const x = 760 + i * 90 + Math.sin(t * 6 + i) * 30, y = 600 - t * 400;
        return <path key={i} d={`M ${x} ${y} c -20 -26 -56 -6 -30 22 l 30 26 l 30 -26 c 26 -28 -10 -48 -30 -22 Z`} fill={P.crimson} opacity={0.8 * (1 - t)} />;
      })}
      <Fig x={820} y={980} scale={0.86} outfit="mao" coat="#3f5f8a" trim="#2a3a5a" hair="parted" glasses rightArm={50} facing={1} mood="happy" />
      <Fig x={1100} y={980} scale={0.82} outfit="qipao" coat="#c8506a" trim="#f2c41f" hair="bob" rightArm={50} facing={-1} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b325: the memoir; October 1967
const memoir = (c: Ctx) => {
  const s = c.sec;
  const end = ramp(c.abs, wf(325, "dying") - 0.4, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="A HISTORICAL RESEARCHER · A BESTSELLING AUTOBIOGRAPHY" o={ramp(c.abs, wf(325, "researcher") - 0.4)} size={26} />
      <Tag x={960} y={1035} text="DIED OF KIDNEY CANCER · OCTOBER 1967 · AGED 61" o={end} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8b898" />
      <rect x={-40} y={860} width={2000} height={300} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={400} y={700} width={640} height={40} rx={6} fill="#6a4020" />
        <rect x={420} y={740} width={24} height={140} fill="#4a2c16" />
        <rect x={996} y={740} width={24} height={140} fill="#4a2c16" />
        {[0, 1, 2].map((i) => <rect key={i} x={460 + i * 10} y={676 - i * 12} width={160} height={12} fill="#f1ead8" strokeWidth={3} />)}
      </g>
      {/* the book */}
      <g opacity={ramp(c.abs, wf(325, "autobiography") - 0.4)} transform="translate(1360 460) rotate(-4)" stroke={INK} strokeWidth={6}>
        <rect x={-190} y={-250} width={380} height={500} rx={8} fill="#b8322b" />
        <rect x={-160} y={-220} width={320} height={440} fill="none" stroke={P.gold} strokeWidth={4} />
        <text x={0} y={-60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.goldLight} stroke="none">FROM</text>
        <text x={0} y={-6} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.goldLight} stroke="none">EMPEROR</text>
        <text x={0} y={48} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.goldLight} stroke="none">TO CITIZEN</text>
      </g>
      <Fig x={720} y={900} scale={0.8} {...GARDENER} holdR="brush" pose="sit" rightArm={osc(s, 0.7, 60, 85)} nod={10} mood="calm" />
      <rect x={-40} y={-40} width={2000} height={1160} fill="#000" opacity={end * 0.25} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b326: the Forbidden City — as an ordinary visitor
const forbiddenCity = (c: Ctx) => {
  const s = c.sec;
  const walk = Math.min(1, Math.max(0, (c.abs - wf(326, "walked") + 2) / 6));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="THE FORBIDDEN CITY · BEIJING" o={ramp(c.abs, wf(326, "Forbidden") - 0.4)} />
      <Tag x={760} y={1035} text={c.abs >= wf(326, "walked") - 0.4 ? "HE WALKED IN AS AN ORDINARY VISITOR, AMONG THE TOURISTS" : "WHERE HE HAD BEEN CROWNED AS A WEEPING TODDLER"} o={ramp(c.abs, wf(326, "palace") - 0.4)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#bcd8ec" />
      {/* the gate: red wall, three arches, golden roofs */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={160} y={360} width={1300} height={420} fill="#b8322b" />
        <path d="M 260 360 L 1360 360 L 1460 300 L 160 300 Z" fill="#f2c41f" />
        <rect x={420} y={220} width={780} height={90} fill="#b8322b" />
        <path d="M 340 230 Q 810 130 1280 230 L 1260 200 Q 810 100 360 200 Z" fill="#f2c41f" />
        {[460, 810, 1160].map((x) => <path key={x} d={`M ${x - 90} 780 L ${x - 90} 560 Q ${x} 460 ${x + 90} 560 L ${x + 90} 780 Z`} fill="#3a1a14" />)}
      </g>
      <rect x={-40} y={780} width={2000} height={380} fill="#d8c8a8" stroke={INK} strokeWidth={5} />
      {/* tourists file in; Puyi among them in his plain jacket */}
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp([140, 290, 590, 740][i], [560, 710, 1010, 1160][i], walk)} y={960 + (i % 2) * 16} scale={0.68} outfit={i % 2 ? "peasant" : "jacketW"} coat={["#5a7a9a", "#7a5a4a", "#4a6a5a", "#8a6a8a"][i]} trim="#3a2a1c" hair={i % 2 ? "parted" : "bob"} holdR="none" rightArm={i === 2 ? 130 : 20} facing={1} walk={walk < 1 ? s * 4 + i : undefined} mood="happy" />
      ))}
      <Fig x={lerp(440, 860, walk)} y={980} scale={0.74} {...GARDENER} holdR="none" rightArm={20} facing={1} walk={walk < 1 ? s * 4 + 5 : undefined} look={1} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b328 (a): 1945–46 — the Red Army dismantles the factories
const dismantled = (c: Ctx) => {
  const s = c.sec;
  const go = Math.min(1, s / 8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1945–1946" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="THE RED ARMY DISMANTLES FACTORIES, THEN WITHDRAWS" o={ramp(c.abs, wf(328, "dismantled") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0b0" />
      <rect x={-40} y={700} width={2000} height={460} fill="#8a8478" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <path d="M 120 700 L 120 380 L 300 460 L 300 380 L 480 460 L 480 380 L 660 460 L 660 700 Z" fill="#8a6a5a" />
        <rect x={200} y={180} width={50} height={220} fill="#7a4a3a" />
      </g>
      {/* trucks with machinery drive off to the right */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${lerp(760 + i * 420, 2100 + i * 420, go)} 0)`} stroke={INK} strokeWidth={5}>
          <rect x={-180} y={740} width={260} height={110} fill="#6a7a4a" />
          <rect x={80} y={770} width={100} height={80} fill="#5a6a3a" />
          <circle cx={-120} cy={860} r={28} fill="#2a2a2e" /><circle cx={130} cy={860} r={28} fill="#2a2a2e" />
          <rect x={-160} y={660} width={120} height={80} fill="#8a8a92" />
          <circle cx={-40} cy={700} r={34} fill="#9a9aa2" />
        </g>
      ))}
      <Fig x={540} y={960} scale={0.72} outfit="soviet" coat="#8a8a52" trim={P.crimson} hat="pilotka" holdR="none" rightArm={osc(s, 1.2, 100, 140)} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b328 (b): the heartland falls to Mao's armies
const heartland = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="STEEL MILLS · RAILWAYS · COAL PITS · POWER GRIDS" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={960} y={1035} text={c.abs >= wf(328, "helping") - 0.3 ? "POWERING MAO'S VICTORY · AND THE NORTHEAST FOR DECADES" : "INTO THE HANDS OF MAO'S ARMIES"} o={ramp(c.abs, c.from + 0.4)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8b878" />
      {[[260, 520], [520, 600], [1460, 560], [1720, 640]].map(([x, h], i) => (
        <g key={i}>
          {[0, 1].map((j) => { const t = (s * 0.4 + j / 2 + i * 0.2) % 1; return <circle key={j} cx={x + t * 100} cy={860 - h - 30 - t * 150} r={28 + t * 46} fill="#8a8a90" opacity={0.55 * (1 - t)} />; })}
          <rect x={x - 30} y={860 - h} width={60} height={h} fill="#8a4a3a" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <g stroke={INK} strokeWidth={6}>
        <path d="M 760 860 L 800 440 L 1100 440 L 1140 860 Z" fill="#5a5a62" />
        <path d="M 1100 700 Q 1200 700 1220 790" fill="none" stroke="#f08a2a" strokeWidth={24} />
      </g>
      <rect x={-40} y={860} width={2000} height={300} fill="#6a5040" stroke={INK} strokeWidth={5} />
      {/* a red flag over the works; soldiers of the People's Liberation Army */}
      <g stroke={INK} strokeWidth={4}>
        <line x1={950} y1={440} x2={950} y2={220} strokeWidth={6} />
        <path d={`M 950 220 q 70 ${Math.sin(s * 3) * 10} 140 0 l 0 90 q -70 ${Math.sin(s * 3 + 1) * 10} -140 0 Z`} fill="#d1262c" />
      </g>
      {[460, 620].map((x, i) => <Fig key={x} x={x} y={980} scale={0.74} {...PLA} holdR="rifle" rightArm={osc(s, 1.6, 20, 40, i)} facing={1} />)}
      <Fig x={1360} y={980} scale={0.72} {...look("laborer")} holdR="shovel" rightArm={osc(s, 1.2, 40, 110)} lean={osc(s, 1.2, 4, 18)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b329: the planners go home to Japan
const homecoming = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 7);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="POSTWAR JAPAN" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="MANCHUKUO'S ECONOMIC PLANNERS RETURN HOME" o={ramp(c.abs, wf(329, "bureaucrats") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={560} width={2000} height={300} fill="#3f7ab0" />
      <Ship x={1300} y={760} s={0.7} />
      <path d="M 1000 860 L 1080 660" stroke="#7a5a3a" strokeWidth={22} />
      <rect x={-40} y={840} width={2000} height={320} fill="#9a8a72" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(1000 - i * 150, 400 - i * 150, k)} y={960 + (i % 2) * 14} scale={0.72} outfit="suit" coat={["#3a3a40", "#4a4a52", "#2a2a30"][i]} trim={P.crimson} hat="fedora" hatColor="#2a2a30" hair="parted" glasses={i === 1} holdR={i === 0 ? "suitcase" : "clipboard"} rightArm={i === 0 ? 10 : 80} facing={-1} walk={k < 1 ? s * 4 + i : undefined} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b330: 1957 — Kishi Nobusuke, Prime Minister of Japan
const primeMinister = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[900, 560]} over={<>
      <Chip text="1957" o={ramp(c.abs, wf(330, "1957") - 0.3)} />
      <Tag x={960} y={150} text="KISHI NOBUSUKE · PRIME MINISTER OF JAPAN" o={ramp(c.abs, wf(330, "Prime") - 0.4)} size={30} />
      <Tag x={960} y={1035} text="THE MAN WHO RAN MANCHUKUO'S FIVE-YEAR PLAN" o={ramp(c.abs, wf(330, "directed") - 0.4)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0b0" />
      <rect x={-40} y={860} width={2000} height={300} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={4}>
        <line x1={1360} y1={860} x2={1360} y2={300} strokeWidth={8} />
        <path d={`M 1360 300 q 110 ${Math.sin(s * 2) * 8} 220 0 l 0 140 q -110 ${Math.sin(s * 2 + 1) * 8} -220 0 Z`} fill="#fbfaf6" />
        <circle cx={1470} cy={370} r={40} fill="#d1262c" strokeWidth={0} />
      </g>
      <g stroke={INK} strokeWidth={6}>
        <path d="M 760 860 L 790 640 L 1030 640 L 1060 860 Z" fill="#6a4020" />
        <rect x={770} y={620} width={280} height={30} fill="#4a2c16" />
      </g>
      <Fig x={910} y={760} scale={0.86} {...KISHI} holdR="papers" rightArm={osc(s, 1.6, 110, 140)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b332: a phantom
const phantom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="ON PAPER, A PHANTOM" o={ramp(c.abs, wf(332, "phantom") - 0.4)} size={32} />
      <Tag x={760} y={1035} text="RECOGNIZED MOSTLY BY JAPAN'S ALLIES AND FRIENDS" o={ramp(c.abs, wf(332, "recognized") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2e2a38" />
      <circle cx={760} cy={480} r={520} fill="url(#tpGlow)" opacity={0.25} />
      {/* a translucent flag, a borrowed throne, stolen rails, a blueprint */}
      <g opacity={0.55 + 0.15 * Math.sin(s * 1.5)} transform={`translate(0 ${Math.sin(s * 1.2) * 10})`} stroke="#e8e4d8" strokeWidth={4}>
        <line x1={460} y1={860} x2={460} y2={260} strokeWidth={8} />
        <rect x={460} y={260} width={360} height={240} fill="#f2c41f" fillOpacity={0.5} />
        <rect x={460} y={260} width={130} height={84} fill="none" />
        <path d="M 900 860 L 900 560 Q 900 520 940 520 L 1100 520 Q 1140 520 1140 560 L 1140 860 Z" fill="#d8a32a" fillOpacity={0.4} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={300 + i * 120} y1={930} x2={340 + i * 120} y2={1000} strokeWidth={10} />)}
        <line x1={260} y1={940} x2={900} y2={940} strokeWidth={6} />
        <rect x={1180} y={300} width={240} height={180} fill="#1f4f8f" fillOpacity={0.5} />
        <circle cx={1300} cy={390} r={50} fill="none" />
      </g>
    </Stage>
  );
};

export const p19: Shot[] = [
  { b: 317, kind: "draw", note: "Fushun classroom: three prisoners write at desks while a teacher at the blackboard reads from a book; INTENSIVE IDEOLOGICAL RE-EDUCATION", draw: classroom },
  { b: 318, kind: "draw", note: "Puyi in prison clothes kneels scrubbing laundry in a washtub; TIE HIS SHOELACES · BRUSH HIS TEETH · PATCH HIS TROUSERS · WASH HIS LAUNDRY tick on; host explains", draw: chores, sfx: [[0.3, "pin"], [0.45, "pin"], [0.6, "pin"], [0.75, "pin"]] },
  { b: 319, kind: "draw", note: "Puyi sits, head bowed, while a former palace attendant, a farmer and a woman testify, pointing", draw: testimony },
  { b: 320, kind: "close", note: "Host: whether through remorse, survival instinct, or both, he stopped defending the myth of his innocence", heading: "REMORSE, SURVIVAL — OR BOTH?", mood: "smug" },
  { b: 321, kind: "card", note: "Host card: 4 December 1959, released under a special pardon", title: "4 DECEMBER 1959", host: "r", mood: "happy", body: { quote: "Released under a special pardon", who: "after nearly ten years at Fushun" } },
  { b: 322, kind: "draw", note: "Beijing Botanical Garden greenhouse: Puyi sweeps the path, then waters plants, then pots a seedling at a bench; host explains", draw: garden },
  { b: 324, kind: "draw", note: "1962: Puyi in a jacket and Li Shuxian in a qipao smile at each other as small hearts float up; LI SHUXIAN · A HOSPITAL NURSE", draw: marriage },
  { b: 325, kind: "draw", note: "Puyi writes at a desk; the book FROM EMPEROR TO CITIZEN appears; the room dims: DIED OCTOBER 1967 · AGED 61", draw: memoir },
  { b: 326, kind: "draw", note: "The Forbidden City gate (red wall, golden roofs): tourists file in through the arches and Puyi walks in among them; AS AN ORDINARY VISITOR; host explains", draw: forbiddenCity },
  { b: 327, kind: "close", note: "Host: yet Manchukuo itself never truly disappeared", heading: "MANCHUKUO NEVER TRULY DISAPPEARED", mood: "smug" },
  { b: 328, kind: "draw", note: "1945–46: Soviet trucks haul machinery away from a factory while a Soviet officer waves them on", draw: dismantled },
  { b: 328, at: wf(328, "fell") - 0.3, kind: "draw", note: "Steel mill and smokestacks under a red flag; two PLA soldiers stand guard, a worker shovels; INTO THE HANDS OF MAO'S ARMIES · POWERING THE NORTHEAST FOR DECADES", draw: heartland },
  { b: 329, kind: "draw", note: "Postwar Japan: three bureaucrats with a suitcase and clipboards walk off a ship onto the quay; MANCHUKUO'S PLANNERS RETURN HOME", draw: homecoming },
  { b: 330, kind: "draw", note: "1957: Kishi Nobusuke speaks at a podium beside the Japanese flag; PRIME MINISTER OF JAPAN · THE MAN WHO RAN THE FIVE-YEAR PLAN", draw: primeMinister },
  { b: 331, kind: "card", note: "Host card: Manchukuo lasted barely thirteen and a half years", title: "MANCHUKUO LASTED", host: "r", mood: "smug", body: { num: "13½ years", caption: "barely · 1932–1945" } },
  { b: 332, kind: "draw", note: "Ghostly in the dark: a translucent flag, an empty throne, a stretch of rails and a blueprint float; ON PAPER, A PHANTOM; host explains", draw: phantom },
];
