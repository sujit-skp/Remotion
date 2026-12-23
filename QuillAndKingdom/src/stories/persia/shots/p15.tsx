// Part 15 (35:00–37:30) = rest of chapter 7 "The Dig and the Name": the two signals of 'Iran', 1959, Cyrus in Reza
// Shah's schoolbooks, the railway and the 1941 invasion, the abdication, oil (Abadan 1950), Mosaddegh and
// nationalisation (1951), London's blockade, Truman / Eisenhower, the 1953 coup, the shah flies home (b322–b340).
// Host in about half the shots. Every pop-in shot shows its title (and its people, dimmed) from its first frame.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Plane } from "../../manchukuo/sets";
import { AncientHall, Chip, Cloud, Fig, Ironclad, Narrator, Photo, Plain, Sky, Smoke, Stage, Tag, ThroneP, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- small sets for this part
/** a 1950 refinery: storage tanks, a cracking tower, a flare stack. (x, y) = ground centre. */
export const Refinery: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-420, -250].map((dx) => (
      <g key={dx}>
        <rect x={dx - 70} y={-150} width={140} height={150} fill="#d8d4cc" stroke={INK} strokeWidth={5} />
        <ellipse cx={dx} cy={-150} rx={70} ry={16} fill="#eceae4" stroke={INK} strokeWidth={5} />
        <line x1={dx - 70} y1={-80} x2={dx + 70} y2={-80} stroke="#9a968c" strokeWidth={4} />
      </g>
    ))}
    <rect x={-80} y={-380} width={70} height={380} fill="#b8b2a6" stroke={INK} strokeWidth={5} />
    <rect x={10} y={-300} width={56} height={300} fill="#c8c2b6" stroke={INK} strokeWidth={5} />
    {[-340, -260, -180, -100].map((yy) => <line key={yy} x1={-80} y1={yy} x2={-10} y2={yy} stroke={INK} strokeWidth={3} />)}
    <path d="M -45 -380 L -45 -420" stroke={INK} strokeWidth={8} />
    <rect x={150} y={-460} width={26} height={460} fill="#9a3a2a" stroke={INK} strokeWidth={4} />
    <path d={`M 163 -462 Q ${140 + osc(sec, 0.5, -8, 8)} -520 163 ${-560 - osc(sec, 0.7, 0, 25)} Q ${186 + osc(sec, 0.6, -8, 8)} -520 163 -462 Z`} fill="#f7a02f" stroke="#c8402a" strokeWidth={3} />
    <path d="M -10 -200 L 150 -200 M -10 -120 L 150 -120 M -180 -60 L -80 -60" stroke="#6a665c" strokeWidth={8} fill="none" />
  </g>
);

/** a shanty hut: tin roof, patched walls. (x, y) = bottom centre. */
const Shanty: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#a8906a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={120} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -110 -112 L 0 -170 L 110 -118 Z" fill="#8a8a8a" stroke={INK} strokeWidth={5} />
    <rect x={-30} y={-70} width={50} height={70} fill="#4a3a2a" stroke={INK} strokeWidth={4} />
    <rect x={40} y={-100} width={36} height={30} fill="#7a8a9a" stroke={INK} strokeWidth={3} />
  </g>
);

/** a stack of gold coins `h` coins high. (x, y) = bottom centre. */
const Coins: React.FC<{ x: number; y: number; h: number; k?: number }> = ({ x, y, h, k = 1 }) => {
  const n = Math.max(0, Math.round(h * k));
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <ellipse cx={x} cy={y - i * 18} rx={70} ry={16} fill={P.gold} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {n > 0 && <ellipse cx={x} cy={y - (n - 1) * 18 - 4} rx={60} ry={11} fill={P.goldLight} />}
    </g>
  );
};

/** a Tehran street: flat-roofed brick houses with balconies. */
const Street: React.FC<{ smoke?: number; sec: number }> = ({ smoke = 0, sec }) => (
  <g>
    <Sky id={smoke > 0.5 ? "cxSmoke" : "cxDay"} />
    {[[-40, 420, "#c9a27a"], [400, 360, "#d8b88a"], [780, 440, "#b8926a"], [1220, 380, "#d0aa7a"], [1600, 420, "#c49a6a"]].map(([x, h, c]) => (
      <g key={x as number}>
        <rect x={x as number} y={880 - (h as number)} width={380} height={h as number} fill={c as string} stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((i) => [0, 1].map((r) => <rect key={`${i}${r}`} x={(x as number) + 50 + i * 110} y={880 - (h as number) + 50 + r * 120} width={60} height={80} rx={26} fill="#4a5a6a" stroke={INK} strokeWidth={3} />))}
        <rect x={(x as number) - 6} y={880 - (h as number) - 16} width={392} height={20} fill="#8a6a4a" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <rect x={-60} y={880} width={2040} height={260} fill="#a89a86" stroke={INK} strokeWidth={5} />
    {smoke > 0 && <g opacity={smoke}>{[380, 1180].map((x, i) => <Smoke key={x} x={x} y={560} s={1.1} sec={sec + i} />)}</g>}
  </g>
);

// ---------------------------------------------------------------- b322: two signals
const PEOPLES: [string, string, string][] = [["PERSIANS", "Persians", "persianM"], ["AZERIS", "Azeris", "azeri"], ["KURDS", "Kurds", "kurd"], ["LURS", "Lurs", "lur"], ["BALUCH", "Baluch", "baluch"]];
const twoSignals = (c: Ctx) => {
  const one = popIn(c.abs, wf(322, "weak") - 0.2);
  const tear = ramp(c.abs, wf(322, "over") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={960} y={70} text="ASKING THE WORLD TO SAY 'IRAN' · TWO SIGNALS" o={ramp(c.abs, c.from + 0.1)} size={30} />
      <Tag x={1240} y={1040} text="ONE ANCIENT NAME FOR EVERY PEOPLE" o={ramp(c.abs, wf(322, "belonged") - 0.3)} size={28} />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <line x1={560} y1={150} x2={560} y2={1000} stroke={INK} strokeWidth={6} strokeDasharray="20 14" />
      {/* signal 1: the Qajar concession paper torn in two */}
      <text x={280} y={200} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill={P.crimson}>SIGNAL 1</text>
      <g opacity={0.35 + 0.65 * Math.min(1, one)}>
        <g transform={`translate(${280 - 60 * tear} 520) rotate(${-8 * tear})`}>
          <path d="M -170 -230 L 0 -230 L -20 -120 L 10 -20 L -15 90 L 0 230 L -170 230 Z" fill="#fbf3dc" stroke={INK} strokeWidth={5} />
          <text x={-90} y={-160} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill="#6a5a4a">QAJAR</text>
          {[-90, -40, 10, 60, 110].map((yy) => <line key={yy} x1={-150} y1={yy} x2={-30} y2={yy} stroke="#9a8a6a" strokeWidth={5} strokeDasharray="22 10" />)}
        </g>
        <g transform={`translate(${280 + 60 * tear} 520) rotate(${8 * tear})`}>
          <path d="M 0 -230 L 170 -230 L 170 230 L 0 230 L -15 90 L 10 -20 L -20 -120 Z" fill="#fbf3dc" stroke={INK} strokeWidth={5} />
          <text x={90} y={-160} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill="#6a5a4a">PERSIA</text>
          {[-90, -40, 10, 60, 110].map((yy) => <line key={yy} x1={30} y1={yy} x2={150} y2={yy} stroke="#9a8a6a" strokeWidth={5} strokeDasharray="22 10" />)}
        </g>
      </g>
      <text x={280} y={850} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK} opacity={ramp(c.abs, wf(322, "concessions") - 0.2)}>FOREIGN CONCESSIONS</text>
      <text x={280} y={900} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={40} fill={P.crimson} opacity={tear}>· OVER ·</text>
      {/* signal 2: the peoples of Iran, one by one */}
      <text x={1240} y={200} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill="#2a7a4a">SIGNAL 2</text>
      {PEOPLES.map(([n, w, k], i) => {
        const p = popIn(c.abs, wf(322, w) - 0.1);
        const x = 720 + i * 260;
        return (
          <g key={n} opacity={p > 0 ? 1 : 0.28}>
            <g transform={`translate(${x} 820) scale(${p > 0 ? p : 1}) translate(${-x} -820)`}>
              <Fig x={x} y={820} scale={0.56} {...look(k)} facing={1} leftArm={osc(c.sec + i, 1.6, 20, 60)} rightArm={i === 4 ? osc(c.sec, 1.6, 20, 60) : undefined} />
            </g>
            <text x={x} y={890} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK}>{p > 0 ? n : "?"}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b324: Cyrus in Reza Shah's schoolbooks (real photo)
const schoolbooks = (c: Ctx) => (
  <Photo c={c} img="reza_persepolis.jpg" cap="REZA SHAH AT PERSEPOLIS" sub="Photo: public domain" w={1000} h={720} x={780} focus={[0.7, 0.35]} zoom={1.1} mood="smug">
    <Tag x={780} y={985} text="IN THE NEW SCHOOLBOOKS: CYRUS · FOUNDING FATHER OF THE NATION" o={ramp(c.abs, wf(324, "Cyrus") - 0.3)} size={22} />
    <Tag x={780} y={1045} text="REBUILT FROM BRITISH MUSEUM TRANSLATIONS + GREEK HISTORIES" o={ramp(c.abs, wf(324, "British") - 0.3)} size={20} />
  </Photo>
);

// ---------------------------------------------------------------- b327 (from "forced"): the abdication, the son on the throne
const abdication = (c: Ctx) => {
  const s = c.sec;
  const out = ramp(c.abs, wf(327, "abdicate") - 0.2, 1.2);
  const son = popIn(c.abs, wf(327, "son") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="TEHRAN · SEPTEMBER 1941" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1250} y={170} text="REZA SHAH FORCED TO ABDICATE" o={ramp(c.abs, c.from + 0.1)} size={28} />
      <Tag x={1250} y={250} text="HIS SON · 21 · SWISS-EDUCATED" o={ramp(c.abs, wf(327, "twenty-one-year-old") - 0.3)} size={26} />
      <Tag x={1250} y={330} text="MOHAMMAD REZA PAHLAVI" o={ramp(c.abs, wf(327, "Mohammad") - 0.3)} size={32} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <AncientHall />
      <ThroneP x={960} y={900} s={0.9} />
      <g opacity={1 - out * 0.85}>
        <Fig x={lerp(700, 330, out)} y={1010} scale={0.66} {...look("rezaShah")} facing={-1} holdR="suitcase" rightArm={15} walk={out > 0 && out < 1 ? s * 6 : undefined} mood="worried" />
      </g>
      {son > 0 && (
        <g transform={`translate(960 1010) scale(${son}) translate(-960 -1010)`}>
          <Fig x={960} y={1010} scale={0.62} {...look("shah")} holdR="none" rightArm={osc(s, 2, 20, 45)} mood="worried" />
        </g>
      )}
      <Fig x={1340} y={1010} scale={0.56} {...look("tommy")} facing={-1} />
      <Fig x={1530} y={1010} scale={0.56} {...look("soviet")} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b329: Abadan 1950 — tax to Britain vs royalties to Iran
const abadan = (c: Ctx) => {
  const s = c.sec;
  const tax = ramp(c.abs, wf(329, "tax") - 0.6, 1.2);
  const roy = ramp(c.abs, wf(329, "royalties") - 0.6, 0.8);
  const shanty = ramp(c.abs, wf(329, "shanty") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="ABADAN · 1950 · THE ANGLO-IRANIAN OIL COMPANY" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1450} y={1040} text="IRANIAN WORKERS · SHANTY TOWNS" o={shanty} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={420} y={190} s={0.7} />
      <Plain y={860} c="#d9c39a" hills="#b8a27a" />
      <Refinery x={1100} y={860} s={1} sec={s} />
      {/* the two coin stacks — no numbers on screen, only the comparison the script makes */}
      <rect x={90} y={300} width={500} height={600} rx={18} fill="#fbf3dc" stroke={INK} strokeWidth={5} opacity={0.94} />
      <text x={340} y={350} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK}>1950</text>
      <Coins x={220} y={800} h={18} k={tax} />
      <Coins x={460} y={800} h={6} k={roy} />
      <text x={220} y={850} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={22} fill={P.crimson}>TAX TO BRITAIN</text>
      <text x={460} y={850} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={22} fill="#2a7a4a">ROYALTIES TO IRAN</text>
      <g opacity={0.3 + 0.7 * shanty}>
        <Shanty x={1500} y={1000} s={0.8} />
        <Shanty x={1760} y={1010} s={0.7} c="#9a8a6a" />
        <Fig x={1350} y={1010} scale={0.5} {...look("worker")} facing={-1} rightArm={osc(s, 1.2, 30, 70)} />
        <Fig x={1640} y={1020} scale={0.48} {...look("worker")} coat="#6a5a4a" facing={-1} holdR="none" rightArm={osc(s + 1, 1.4, 20, 40)} />
      </g>
      <Fig x={780} y={1000} scale={0.56} {...look("briton")} facing={-1} holdR="clipboard" rightArm={osc(s, 2, 50, 80)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b330: 1951 — oil nationalised, Mosaddegh prime minister
const nationalise = (c: Ctx) => {
  const s = c.sec;
  const ban = popIn(c.abs, wf(330, "nationalised") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="TEHRAN · 1951 · THE PARLIAMENT" o={ramp(c.abs, c.from + 0.1)} />
      <Narrator c={c} mood="happy" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={150} s={0.8} />
      <Plain y={880} c="#d2c29a" />
      <g transform="translate(860 880)">
        <rect x={-320} y={-260} width={640} height={260} fill="#efe4ca" stroke={INK} strokeWidth={5} />
        <path d="M -360 -260 L 0 -380 L 360 -260 Z" fill="#c9a26a" stroke={INK} strokeWidth={5} />
        {[-240, -120, 0, 120, 240].map((x) => <rect key={x} x={x - 20} y={-240} width={40} height={240} fill="#fbf7ee" stroke={INK} strokeWidth={4} />)}
      </g>
      {/* the banner is on the building from the start (dim), and lights up on "nationalised" */}
      <g transform={`translate(860 560) scale(${ban > 0 ? ban : 1}) translate(-860 -560)`} opacity={ban > 0 ? 1 : 0.35}>
        <rect x={500} y={515} width={720} height={90} rx={10} fill={P.crimson} stroke={INK} strokeWidth={5} />
        <text x={860} y={575} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={42} fill="#fbf3dc">OIL NATIONALISED</text>
      </g>
      {[340, 520, 1200, 1380].map((x, i) => <Fig key={x} x={x} y={1010 - (i % 2) * 10} scale={0.52} {...look(i % 2 ? "bazaari" : "worker")} holdR="flag" facing={(x < 860 ? 1 : -1) as 1 | -1} rightArm={osc(s + i, 1.1, 130, 160)} mood="happy" />)}
      <Fig x={860} y={1010} scale={0.66} {...look("mosaddegh")} rightArm={osc(s, 1.6, 60, 110)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b331: London furious — technicians out, the blockade
const blockade = (c: Ctx) => {
  const s = c.sec;
  const walk = ramp(c.abs, wf(331, "pulled") - 0.2, 2.5);
  const ship = ramp(c.abs, wf(331, "blockaded") - 0.4, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="1951 · LONDON IS FURIOUS" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={500} y={180} text="TECHNICIANS PULLED OUT" o={ramp(c.abs, wf(331, "technicians") - 0.3)} size={26} />
      <Tag x={1300} y={180} text="IRAN'S OIL EXPORTS BLOCKADED" o={ramp(c.abs, wf(331, "blockaded") - 0.3)} size={26} />
      <Tag x={960} y={1040} text="→ WASHINGTON: HELP REMOVE HIM" o={ramp(c.abs, wf(331, "Washington") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={640} width={2040} height={500} fill="#3a7ab8" stroke={INK} strokeWidth={5} />
      {[700, 760, 820].map((yy, i) => <path key={yy} d={`M ${-60 + osc(s + i, 3, 0, 60)} ${yy} q 120 -14 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0`} fill="none" stroke="#9ad0f0" strokeWidth={4} />)}
      {/* quay with the leaving technicians */}
      <rect x={-60} y={840} width={760} height={300} fill="#b8a888" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(500 - i * 130, 40 - i * 130, walk)} y={1000} scale={0.5} {...look("briton")} holdR="suitcase" rightArm={15} facing={-1} walk={walk > 0 && walk < 1 ? s * 6 + i : undefined} mood="angry" />
      ))}
      {/* an oil tanker held in port, a warship across its way */}
      <g transform={`translate(1060 700)`}>
        <path d="M -260 0 L 260 0 L 220 90 L -230 90 Z" fill="#2a2a2a" stroke={INK} strokeWidth={5} />
        <rect x={-180} y={-40} width={300} height={40} fill="#8a3a2a" stroke={INK} strokeWidth={4} />
        <rect x={150} y={-110} width={80} height={110} fill="#efe4ca" stroke={INK} strokeWidth={4} />
        <text x={-30} y={60} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill="#efe4ca">IRANIAN OIL</text>
      </g>
      <g opacity={ship}>
        <Ironclad x={lerp(2150, 1620, ship)} y={720} s={0.9} facing={-1} hull="#5a6470" flag="none" sec={s} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b333: August 1953 — the CIA and MI6 plan a coup
const plotters = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[900, 640]} over={<>
      <Chip text="AUGUST 1953 · THE CIA + BRITAIN'S MI6" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1300} y={180} text="A COUP" o={ramp(c.abs, wf(333, "coup") - 0.3)} size={40} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect width={1920} height={1080} fill="#2a2a34" />
      <circle cx={900} cy={260} r={300} fill="url(#tpLamp)" />
      <path d="M 880 0 L 880 170" stroke="#1a1a1a" strokeWidth={6} />
      <path d="M 840 170 L 920 170 L 900 210 L 860 210 Z" fill="#c9a23a" stroke={INK} strokeWidth={4} />
      {/* a map of Tehran pinned on the wall */}
      <rect x={1080} y={300} width={420} height={300} fill="#e8dcbc" stroke={INK} strokeWidth={5} />
      <path d="M 1110 480 Q 1200 400 1290 450 T 1470 380" fill="none" stroke="#3a7ab8" strokeWidth={6} />
      {[[1180, 360], [1300, 520], [1420, 440]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={14} fill={P.crimson} stroke={INK} strokeWidth={3} />)}
      <text x={1290} y={580} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK}>TEHRAN</text>
      <rect x={560} y={820} width={640} height={50} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <Fig x={520} y={1010} scale={0.66} {...look("agent")} facing={1} rightArm={osc(s, 2, 60, 95)} />
      <Fig x={1240} y={1010} scale={0.62} {...look("briton")} facing={-1} hat="fedora" hatColor="#3a3a3a" holdR="papers" rightArm={osc(s + 1, 2, 60, 90)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b335–b337: 19 August 1953 — the coup in Tehran's streets
const coup = (c: Ctx) => {
  const s = c.sec;
  const fight = ramp(c.abs, wf(336, "Fighting") - 0.3, 0.8);
  const march = s * 40;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="TEHRAN · 19 AUGUST 1953" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1350} y={170} text="CIA OFFICERS LED BY KERMIT ROOSEVELT" o={ramp(c.abs, wf(335, "Kermit") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="PAID CROWDS · CLERICS · ROYALIST ARMY UNITS" o={ramp(c.abs, wf(335, "paid") - 0.3)} size={24} />
      <Tag x={1350} y={330} text="A FEW HUNDRED KILLED" o={ramp(c.abs, wf(336, "hundred") - 0.3)} size={28} />
    </>}>
      <Street smoke={fight} sec={s} />
      {/* the paid crowd and the royalist soldiers move right to left across the street */}
      {[0, 1, 2, 3].map((i) => <Fig key={`m${i}`} x={((1500 + i * 170 - march) % 1700 + 1700) % 1700 + 200} y={1000 - (i % 2) * 12} scale={0.46} {...look(i === 2 ? "cleric" : "crowdMan")} facing={-1} walk={s * 6 + i} rightArm={i === 2 ? osc(s, 1, 60, 110) : osc(s + i, 0.9, 130, 165)} />)}
      {[0, 1].map((i) => <Fig key={`r${i}`} x={420 + i * 160} y={1010} scale={0.5} {...look("royalist")} facing={1} rightArm={osc(s + i, 2, 10, 30)} />)}
      <Fig x={140} y={1010} scale={0.5} {...look("agent")} facing={1} holdR="papers" rightArm={osc(s, 1.6, 50, 80)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b330 (from "and"): Mosaddegh (real photo) · b337: his house after the fighting
const mosaddeghPhoto = (c: Ctx) => (
  <Photo c={c} img="mosaddegh.jpg" cap="MOHAMMAD MOSADDEGH" sub="Prime minister 1951–1953 · photo: Mossadegh Foundation, public domain" w={600} h={760} x={760} focus={[0.5, 0.3]} zoom={1.08} mood="happy" />
);
const housePhoto = (c: Ctx) => (
  <Photo c={c} img="mosaddegh_house.jpg" cap="MOSADDEGH'S HOUSE AFTER THE FIGHTING" sub="Tehran, August 1953 · photo: William Arthur Cram, public domain" w={1040} h={740} x={780} focus={[0.5, 0.5]} zoom={1.1} mood="grumpy">
    <Tag x={780} y={1040} text="BY EVENING: GENERAL FAZLOLLAH ZAHEDI · PRIME MINISTER" o={ramp(c.abs, wf(337, "Zahedi") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b338: Mosaddegh — prison, then house arrest
const prison = (c: Ctx) => {
  const s = c.sec;
  const house = ramp(c.abs, wf(338, "house") - 0.4, 0.7);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={960} y={110} text="MOSADDEGH · 3 YEARS IN PRISON" o={ramp(c.abs, c.from + 0.1)} size={32} />
      <Tag x={960} y={190} text="THEN HOUSE ARREST · FOR THE REST OF HIS LIFE" o={ramp(c.abs, wf(338, "house") - 0.3)} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect width={1920} height={1080} fill={house > 0.5 ? "#c9d8a8" : "#5a5a64"} />
      <g opacity={1 - house}>
        <rect x={560} y={300} width={760} height={560} fill="#3a3a44" stroke={INK} strokeWidth={6} />
        <Fig x={940} y={830} scale={0.62} {...look("mosaddegh")} holdR="none" rightArm={osc(s, 3, 5, 15)} mood="stern" />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={590 + i * 85} y={300} width={16} height={560} fill="#9a9aa4" stroke={INK} strokeWidth={3} />)}
      </g>
      <g opacity={house}>
        <Plain y={880} c="#b8c88a" hills="#8aa86a" />
        <rect x={620} y={540} width={600} height={340} fill="#efe0c0" stroke={INK} strokeWidth={6} />
        <path d="M 580 550 L 920 400 L 1260 550 Z" fill="#a85a3a" stroke={INK} strokeWidth={6} />
        <rect x={880} y={720} width={90} height={160} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
        <rect x={700} y={620} width={110} height={80} fill="#9ac8e0" stroke={INK} strokeWidth={4} />
        <rect x={1040} y={620} width={110} height={80} fill="#9ac8e0" stroke={INK} strokeWidth={4} />
        <Fig x={1360} y={1000} scale={0.56} {...look("royalist")} facing={-1} rightArm={15} />
        <Fig x={500} y={1000} scale={0.58} {...look("mosaddegh")} holdR="book" facing={1} rightArm={osc(s, 2.5, 50, 70)} mood="calm" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b339–b340: the shah flies home — an absolute ruler, haunted by legitimacy
const flyHome = (c: Ctx) => {
  const s = c.sec;
  const land = ramp(c.abs, c.from, 2.2);
  const walk = ramp(c.abs, wf(340, "no") - 0.2, 2.5);
  const leg = popIn(c.abs, wf(340, "legitimacy") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="TEHRAN · AUGUST 1953 · THE SHAH FLIES HOME" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1300} y={170} text="AN INCREASINGLY ABSOLUTE RULER" o={ramp(c.abs, wf(340, "absolute") - 0.3)} size={28} />
      <Tag x={1300} y={250} text="BACKED BY WASHINGTON · RICH WITH OIL MONEY" o={ramp(c.abs, wf(340, "backed") - 0.3)} size={24} />
      {leg > 0 && (
        <g transform={`translate(960 560) scale(${leg}) rotate(-6)`}>
          <rect x={-330} y={-70} width={660} height={120} rx={14} fill="#fbf3dc" stroke={P.crimson} strokeWidth={8} />
          <text x={0} y={20} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={68} fill={P.crimson}>LEGITIMACY?</text>
        </g>
      )}
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={300} y={160} s={0.8} />
      <rect x={-60} y={860} width={2040} height={280} fill="#9a9a94" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 340} y={960} width={180} height={14} fill="#f2ecdc" />)}
      <Plane x={lerp(-200, 520, land)} y={lerp(560, 800, land)} s={1.1} facing={1} body="#e8e4dc" mark="none" sec={s} tilt={lerp(-8, 0, land)} gear={land > 0.6} />
      <ThroneP x={1500} y={900} s={0.8} />
      <Fig x={lerp(760, 1350, walk)} y={1010} scale={0.6} {...look("shah")} holdR="none" facing={1} walk={walk > 0 && walk < 1 ? s * 6 : undefined} rightArm={osc(s, 2, 20, 40)} mood="smug" />
    </Stage>
  );
};

export const p15: Shot[] = [
  { b: 322, kind: "draw", note: "ASKING THE WORLD TO SAY 'IRAN' · TWO SIGNALS: SIGNAL 1 — a QAJAR | PERSIA paper tears in two (FOREIGN CONCESSIONS · OVER); SIGNAL 2 — five figures (dim from the start) pop in on their names: PERSIANS · AZERIS · KURDS · LURS · BALUCH; ONE ANCIENT NAME FOR EVERY PEOPLE", draw: twoSignals, sfx: [[0.25, "card"], [0.6, "card"], [0.8, "card"]] },
  { b: 323, kind: "close", note: "Host close-up: 1959 · 'PERSIA' OR 'IRAN' — BOTH ALLOWED", heading: "1959 · 'PERSIA' OR 'IRAN': BOTH ALLOWED", mood: "smug" },
  { b: 324, kind: "draw", note: "Archive: Reza Shah at Persepolis (public domain), framed; host; IN THE NEW SCHOOLBOOKS: CYRUS · FOUNDING FATHER OF THE NATION · REBUILT FROM BRITISH MUSEUM TRANSLATIONS + GREEK HISTORIES", draw: schoolbooks, sfx: [[0.02, "archive"]] },
  {
    b: 325,
    kind: "terrain",
    note: "3D map: the Trans-Iranian Railway (Caspian → Tehran → the Gulf) draws in; SUPPLIES TO STALIN runs north along it; DISTRUSTED: HIS TIES WITH GERMANY; then AUGUST 1941 — Soviet arrows from the north (USSR), British arrows from Iraq and the Gulf (BRITAIN); host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 51.0, lat: 33.5, dist: 2700, pitch: 56 },
      { at: 1, lon: 49.5, lat: 34.5, dist: 3000, pitch: 55 },
    ],
    date: "1941",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[54.08, 36.9], [53.06, 36.56], [52.5, 35.75], PL.tehran, [50.88, 34.64], [49.69, 34.09], [49.06, 33.49], [48.35, 32.46], [48.67, 31.32], [49.08, 30.43]], color: P.gold, t: wf(326, "railway") - 0.6, dur: 1.6, w: 8 },
      { label: [52.4, 33.0], text: "THE TRANS-IRANIAN RAILWAY", size: 28, t: wf(326, "railway") - 0.2 },
      { label: [52.6, 38.6], text: "SUPPLIES → STALIN", size: 30, color: P.goldLight, t: wf(326, "Stalin") - 0.4 },
      { label: [41.0, 39.8], text: "TIES WITH GERMANY?", size: 26, color: P.goldLight, t: wf(326, "Germany") - 0.4 },
      { route: [[46.4, 40.6], [46.3, 38.3]], color: P.crimson, t: wf(327, "August") - 0.3, dur: 0.8, w: 10 },
      { route: [[54.6, 38.6], [54.4, 36.9]], color: P.crimson, t: wf(327, "August") - 0.1, dur: 0.8, w: 10 },
      { label: [48.6, 41.0], text: "USSR", size: 36, t: wf(327, "August") - 0.1 },
      { route: [[45.2, 34.3], [47.0, 34.3]], color: "#2a55b8", t: wf(327, "1941") - 0.3, dur: 0.8, w: 10 },
      { route: [[47.9, 29.9], [48.3, 30.9]], color: "#2a55b8", t: wf(327, "1941") - 0.1, dur: 0.8, w: 10 },
      { label: [45.5, 31.2], text: "BRITAIN", size: 36, t: wf(327, "1941") - 0.1 },
    ],
  },
  { b: 327, w: 6, kind: "draw", note: "Tehran 1941: Reza Shah walks away from the throne carrying a suitcase; British and Soviet soldiers stand by; his son pops up at the throne; REZA SHAH FORCED TO ABDICATE · HIS SON · 21 · SWISS-EDUCATED · MOHAMMAD REZA PAHLAVI; host", draw: abdication },
  { b: 328, kind: "close", note: "Host close-up: IRAN'S LIFEBLOOD: OIL", heading: "IRAN'S LIFEBLOOD: OIL", mood: "grumpy" },
  { b: 329, kind: "draw", note: "Abadan 1950: the refinery with a flare stack; a card with two coin stacks rising — TAX TO BRITAIN (tall) vs ROYALTIES TO IRAN (short), no numbers; a British manager with a clipboard; workers by shanty huts (IRANIAN WORKERS · SHANTY TOWNS)", draw: abadan },
  { b: 330, kind: "draw", note: "Tehran 1951: the parliament with an OIL NATIONALISED banner (dim until the word); crowds wave flags; Mohammad Mosaddegh in front; host", draw: nationalise, sfx: [[0.35, "card"]] },
  { b: 330, w: 7, kind: "draw", note: "Archive: Mohammad Mosaddegh at his desk (public domain), framed; caption MOHAMMAD MOSADDEGH · prime minister 1951–1953; host", draw: mosaddeghPhoto, sfx: [[0.02, "archive"]] },
  { b: 331, kind: "draw", note: "1951: British technicians walk off the quay with suitcases; an Iranian oil tanker held in port as a grey warship sails across; TECHNICIANS PULLED OUT · IRAN'S OIL EXPORTS BLOCKADED · → WASHINGTON: HELP REMOVE HIM", draw: blockade },
  { b: 332, kind: "card", note: "Host card: vs — TRUMAN: HELD BACK / EISENHOWER · 1953: SOLD AS A COLD WAR DANGER, 'THE COMMUNISTS MIGHT TAKE OVER'", title: "WASHINGTON", host: "r", mood: "smug", body: { vs: [{ h: "TRUMAN", lines: ["HELD BACK"], c: "#2a55b8" }, { h: "EISENHOWER · 1953", lines: ["SOLD AS A COLD WAR DANGER", "'COMMUNISTS MIGHT TAKE OVER'"], c: P.crimson }] } },
  { b: 333, kind: "draw", note: "August 1953: a dark room under a lamp; an American agent and a British agent plan over a desk; a map of Tehran with red pins; A COUP; host", draw: plotters },
  {
    b: 334,
    kind: "terrain",
    note: "3D map: TEHRAN · 15 AUGUST 1953 (the first attempt fails); the shah's flight Tehran → Baghdad → on to ROME (arrow off the map to the west); host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 47.5, lat: 35.0, dist: 3400, pitch: 56 },
      { at: 1, lon: 45.0, lat: 35.5, dist: 3800, pitch: 56 },
    ],
    date: "15 August 1953",
    host: "r",
    mood: "surprised",
    layers: [
      { pin: PL.tehran, title: "TEHRAN · 15 AUGUST", sub: "the first attempt fails", box: [53.5, 38.5], t: wf(334, "first") - 0.3 },
      { route: [PL.tehran, PL.baghdad], color: P.gold, t: wf(334, "fled") - 0.4, dur: 0.8, w: 8 },
      { city: PL.baghdad, text: "BAGHDAD", t: wf(334, "Baghdad") - 0.3 },
      { route: [PL.baghdad, [38.0, 34.6], [33.0, 34.0], [29.0, 34.0]], color: P.gold, t: wf(334, "Rome") - 0.6, dur: 0.8, w: 8 },
      { label: [32.5, 32.8], text: "ON TO ROME (ITALY)", size: 30, t: wf(334, "Rome") - 0.3 },
    ],
  },
  { b: 335, kind: "draw", note: "Tehran, 19 August 1953: a street of brick houses; a crowd with flags and a cleric march across, royalist soldiers stand, an American agent hands out papers; smoke rises; CIA OFFICERS LED BY KERMIT ROOSEVELT · PAID CROWDS · CLERICS · ROYALIST ARMY UNITS · A FEW HUNDRED KILLED", draw: coup },
  { b: 337, kind: "draw", note: "Archive: Mosaddegh's house after the fighting, August 1953 (William Arthur Cram, public domain), framed; host; BY EVENING: GENERAL FAZLOLLAH ZAHEDI · PRIME MINISTER", draw: housePhoto, sfx: [[0.02, "archive"]] },
  { b: 338, kind: "draw", note: "Mosaddegh behind prison bars, then a house in the country with a guard at the gate (MOSADDEGH · 3 YEARS IN PRISON · THEN HOUSE ARREST · FOR THE REST OF HIS LIFE); host", draw: prison },
  { b: 339, kind: "draw", note: "An airliner lands; the shah walks from it to the throne; AN INCREASINGLY ABSOLUTE RULER · BACKED BY WASHINGTON · RICH WITH OIL MONEY; a crimson stamp LEGITIMACY? pops up; host", draw: flyHome },
];

