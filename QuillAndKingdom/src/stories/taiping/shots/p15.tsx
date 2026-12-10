// Part 15 (35:00–37:30): chapter 5 "The scholar's army" — Zeng in mourning, the edict, why the Qing army collapsed, the
// Xiang Army (gentry officers, clan recruiting, double pay from the likin tax, Confucian drill), the river fleet,
// his despair, "hard fortresses and dull battles" (beats 279–294). Every figure acts.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Banner, CJK, Chip, Coin, Desk, Fig, Flames, INK, Karst, Panel, Ship, Stage, Tag, Village, lerp, look, osc, popIn, ramp, wf, Seat,
} from "../draw";

const ZENG = look("zeng");
const MOURN = { ...look("zeng"), outfit: "gown" as const, coat: "#f2efe6", trim: "#cfc8b8", hat: "skullcap" as const, hatColor: "#f2efe6" };
const XIANG = (i: number) => ({ ...look("xiangSoldier"), coat: i % 2 ? "#2f63b0" : "#3a70c0" });
const GENTRY = (i: number) => ({ ...look("zeng"), hat: "skullcap" as const, outfit: "gown" as const, coat: ["#3a4a6a", "#4a3a5a", "#3a5a4a"][i % 3], beard: i % 2 ? ("goatee" as const) : ("none" as const) });
const FARMBOY = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#6a5a48", "#5a7a5a"][i % 3] });
const QS = look("qingSoldier");
const p = (lon: number, lat: number) => [lon, lat] as [number, number];

// ---------------------------------------------------------------- b279: late 1852 — mourning in Hunan, an edict arrives
const mourning = (c: Ctx) => {
  const s = c.sec;
  const arrive = ramp(c.abs, wf(279, "edict"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="HUNAN · LATE 1852" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={760} y={1030} text="THREE YEARS' MOURNING FOR HIS MOTHER" o={ramp(c.abs, wf(279, "mourning"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#e8e0d0" />
      <rect x={-20} y={840} width={1960} height={240} fill="#8a7a68" stroke={INK} strokeWidth={5} />
      <rect x={300} y={300} width={180} height={360} rx={12} fill="#2a2420" stroke={INK} strokeWidth={6} />
      <rect x={260} y={660} width={260} height={30} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
      {[340, 440].map((x, i) => <line key={x} x1={x} y1={660} x2={x} y2={600 - 10 * Math.sin(s + i)} stroke="#aaa" strokeWidth={3} />)}
      <Fig x={720} y={980} scale={1.1} facing={-1} {...MOURN} pose="kneel" lean={lerp(28, 0, arrive)} nod={lerp(14, 0, arrive)} rightArm={20} look={arrive > 0.5 ? 1 : 0} mood="calm" />
      <Fig x={lerp(2050, 1300, arrive)} y={990} scale={1.05} facing={-1} {...QS} holdR="none" walk={arrive < 1 ? s * 9 : undefined} rightArm={lerp(40, 100, arrive)} leftArm={lerp(40, 100, arrive)} mood="worried" />
      <rect x={lerp(1880, 1130, arrive)} y={690} width={90} height={60} rx={6} fill={P.gold} stroke={INK} strokeWidth={4} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b280: the Emperor's order — raise the Hunan militias
const edict = (c: Ctx) => {
  const s = c.sec;
  const order = ramp(c.abs, wf(280, "ordered"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<Tag x={500} y={150} text="IMPERIAL DIVISIONS DISSOLVING ON CONTACT" o={ramp(c.abs, wf(280, "dissolving"))} size={24} />}>
      <rect width={1920} height={1080} fill="#e8e0d0" />
      <rect x={-20} y={840} width={1960} height={240} fill="#8a7a68" stroke={INK} strokeWidth={5} />
      <Panel x={820} y={180} w={880} h={560} fill={P.gold}>
        <rect x={860} y={220} width={800} height={480} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
        <text x={1260} y={330} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill={P.crimsonDeep}>上諭</text>
        <text x={1260} y={460} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK} opacity={order}>ORGANIZE THE HUNAN</text>
        <text x={1260} y={520} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK} opacity={order}>GENTRY MILITIAS.</text>
        <text x={1260} y={610} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson} opacity={ramp(c.abs, wf(280, "save"))}>SAVE THE PROVINCE.</text>
      </Panel>
      <Fig x={480} y={990} scale={1.15} {...MOURN} holdR="scroll" rightArm={osc(s, 2.4, 80, 100)} leftArm={80} nod={10} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b283: why Qing soldiers broke — despised officers, skimmed wages
const skimmed = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={520} y={150} text="DISTANT, DESPISED OFFICERS" o={ramp(c.abs, wf(283, "officers"))} />
      <Tag x={1400} y={150} text="STARVATION WAGES — SKIMMED" o={ramp(c.abs, wf(283, "starvation"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c8c0a8" />
      <rect x={-20} y={800} width={1960} height={280} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      <Desk x={960} y={780} w={360} />
      {/* the paymaster drops one coin per man and pockets the rest; the line of soldiers grumbles */}
      <Fig x={1100} y={980} scale={1.05} facing={-1} {...look("lihz")} hat="official" coat="#3a3a5a" pose="sit" rightArm={osc(s, 1.2, 60, 100)} leftArm={osc(s, 1.2, 100, 40)} mood="sly" />
      {[0, 1, 2].map((i) => <Coin key={i} x={lerp(980, 1180, (s * 0.8 + i * 0.33) % 1)} y={760 - Math.sin(((s * 0.8 + i * 0.33) % 1) * Math.PI) * 50} r={12} />)}
      <circle cx={1200} cy={800} r={26} fill="#b8322b" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={700 - i * 160} y={990} scale={0.9} {...QS} holdR={i ? "musket" : "none"} rightArm={i === 3 ? osc(s, 1.6, 100, 140) : i ? 20 : osc(s, 1.2, 70, 90)} nod={8} mood={i % 2 ? "angry" : "worried"} />)}
      <Seat x={1700} y={900} s={0.6} />
      <Fig x={1700} y={900} scale={0.6} facing={-1} {...look("lihz")} hat="official" coat="#2f4a7a" pose="sit" rightArm={osc(s, 2, 40, 70)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b284: the rulebook torn — the Xiang Army 湘軍
const xiangArmy = (c: Ctx) => {
  const s = c.sec;
  const tear = ramp(c.abs, wf(284, "ripped"), 0.6);
  const army = ramp(c.abs, wf(284, "Xiang"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={1030} text="THE XIANG ARMY · 湘軍 · THE HUNAN ARMY" o={army} />}>
      <Karst sec={s} g={860} />
      <g transform={`translate(${-tear * 140} ${tear * 60}) rotate(${-tear * 25} 500 600)`}><rect x={420} y={460} width={90} height={200} fill="#fbf3dc" stroke={INK} strokeWidth={5} /><text x={465} y={560} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>IMPERIAL</text></g>
      <g transform={`translate(${tear * 140} ${tear * 60}) rotate(${tear * 25} 600 600)`}><rect x={510} y={460} width={90} height={200} fill="#fbf3dc" stroke={INK} strokeWidth={5} /><text x={555} y={560} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>RULES</text></g>
      <Fig x={520} y={990} scale={1.1} {...ZENG} rightArm={lerp(95, 150, tear)} leftArm={lerp(95, 150, tear)} mood="stern" />
      <g opacity={army}>
        <Banner x={1200} y={900} h={520} text="湘" wave={s * 2.4} s={1.1} />
        {[0, 1, 2].map((i) => <Fig key={i} x={1380 + i * 160} y={990} scale={0.9} facing={-1} {...XIANG(i)} holdR="spear" rightArm={osc(s + i * 0.2, 1.2, 25, 80)} lean={osc(s, 1.2, 0, 10)} mood="stern" />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b285–286: the chain of trust — gentry officers → battalion leaders → farm boys
const chainOfTrust = (c: Ctx) => {
  const s = c.sec;
  const k1 = ramp(c.abs, wf(285, "scholar-gentry"), 0.6);
  const k2 = ramp(c.abs, wf(286, "battalion"), 0.6);
  const k3 = ramp(c.abs, wf(286, "farm"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={1660} y={330} text="SCHOLAR-GENTRY OFFICERS" o={k1} size={22} />
      <Tag x={1660} y={620} text="BATTALION LEADERS" o={k2} size={22} />
      <Tag x={1660} y={960} text="FARM BOYS FROM THEIR OWN VALLEYS" o={k3} size={22} />
    </>}>
      <rect width={1920} height={1080} fill={P.parch} />
      <Fig x={720} y={220} scale={0.5} {...ZENG} rightArm={osc(s, 2, 60, 100)} mood="stern" />
      {[0, 1, 2].map((i) => {
        const x = 300 + i * 420;
        return (
          <g key={i}>
            <line x1={720} y1={230} x2={x} y2={340} stroke={INK} strokeWidth={5} opacity={k1} />
            <g opacity={k1}><Fig x={x} y={500} scale={0.42} {...GENTRY(i)} lean={osc(s + i, 2.4, 0, 20)} rightArm={osc(s + i, 2.4, 40, 80)} mood="calm" /></g>
            {[-1, 1].map((d) => (
              <g key={d}>
                <line x1={x} y1={510} x2={x + d * 120} y2={620} stroke={INK} strokeWidth={4} opacity={k2} />
                <g opacity={k2}><Fig x={x + d * 120} y={790} scale={0.4} {...XIANG(i + d)} holdR="flag" rightArm={osc(s + i, 1.6, 120, 150)} mood="stern" /></g>
                {[-1, 1].map((e) => (
                  <g key={e}>
                    <line x1={x + d * 120} y1={800} x2={x + d * 120 + e * 50} y2={890} stroke={INK} strokeWidth={3} opacity={k3} />
                    <g opacity={k3}><Fig x={x + d * 120 + e * 50} y={1050} scale={0.36} {...FARMBOY(i + d + e)} holdR="shovel" lean={20} rightArm={osc(s + i + e, 1.2, 30, 70)} mood="calm" /></g>
                  </g>
                ))}
              </g>
            ))}
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b287: desert or loot — and your clan is shamed
const clanShame = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={150} text="DESERT OR LOOT — AND YOU SHAME YOUR CLAN" o={ramp(c.abs, wf(287, "shamed"))} />}>
      <Village sec={s} g={860} />
      <rect x={760} y={380} width={400} height={400} fill="#a06a36" stroke={INK} strokeWidth={6} />
      <path d="M 720 390 L 960 280 L 1200 390 Z" fill="#4a5566" stroke={INK} strokeWidth={6} />
      <rect x={860} y={420} width={200} height={70} rx={6} fill="#2a2420" stroke={INK} strokeWidth={4} />
      <text x={960} y={472} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={48} fill={P.gold}>祠堂</text>
      <Fig x={640} y={990} scale={1.0} {...XIANG(0)} holdR="none" pose="kneel" lean={28} nod={18} rightArm={20} mood="worried" />
      <Fig x={1060} y={990} scale={1.05} facing={-1} {...look("farmer")} beard="long" beardColor="#d8d4cc" hat="skullcap" coat="#4a3a30" holdR="cane" rightArm={osc(s, 0.7, 100, 150)} mood="angry" />
      {[0, 1].map((i) => <Fig key={i} x={1400 + i * 180} y={1000} scale={0.85} facing={-1} {...(i ? look("hakkaWoman") : FARMBOY(1))} rightArm={osc(s + i, 2, 20, 50)} nod={12} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b288: double pay, from the likin transit tax
const likin = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={1400} y={150} text="MORE THAN 2× IMPERIAL WAGES" o={ramp(c.abs, wf(288, "double"))} />
      <Tag x={520} y={150} text="釐金 LIKIN · A TRANSIT TAX" o={ramp(c.abs, wf(288, "likin"))} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <rect x={-20} y={760} width={1960} height={320} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* a toll barrier: a merchant with a cart pays; coins travel to the Xiang pay table */}
      <rect x={380} y={560} width={260} height={200} fill="#a06a36" stroke={INK} strokeWidth={5} />
      <rect x={420} y={590} width={180} height={50} fill="#2a2420" stroke={INK} strokeWidth={4} />
      <text x={510} y={628} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={34} fill={P.gold}>釐金局</text>
      <line x1={640} y1={700} x2={900} y2={lerp(700, 640, osc(s, 4, 0, 1))} stroke={P.crimson} strokeWidth={14} strokeLinecap="round" />
      <Fig x={lerp(1000, 800, osc(s, 4, 0, 1))} y={960} scale={0.9} facing={-1} {...look("farmer")} coat="#6a4a7a" hat="skullcap" holdR="pole" rightArm={112} walk={s * 3} mood="worried" />
      {[0, 1, 2].map((i) => <Coin key={i} x={lerp(560, 1380, ((s * 0.4 + i * 0.33) % 1))} y={520 - Math.sin(((s * 0.4 + i * 0.33) % 1) * Math.PI) * 160} r={16} />)}
      <Desk x={1480} y={800} w={300} />
      {[0, 1, 2, 3].map((i) => <Coin key={`a${i}`} x={1420} y={790 - i * 12} r={16} />)}
      {[0, 1, 2, 3].map((i) => <Coin key={`b${i}`} x={1500} y={790 - i * 12} r={16} />)}
      <Fig x={1700} y={990} scale={1.0} facing={-1} {...XIANG(0)} holdR="none" rightArm={lerp(30, 90, osc(s, 2, 0, 1))} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b289: Confucian duty and marksmanship — a moral crusade
const crusade = (c: Ctx) => {
  const s = c.sec;
  const values: [string, string][] = [["ANCESTORS", "ancestors"], ["FAMILIES", "families"], ["CLASSICAL LEARNING", "classical"]];
  const her = ramp(c.abs, wf(289, "foreign"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="CONFUCIAN DUTY + MARKSMANSHIP" o={ramp(c.abs, wf(289, "Confucian"))} />
      <Tag x={1400} y={150} text="3,000 YEARS OF CIVILIZATION TO RESCUE" o={ramp(c.abs, wf(289, "three"))} size={26} />
    </>}>
      <Karst sec={s} g={860} />
      {/* targets downrange; a rank fires; Zeng reads from the classics behind them */}
      {[1500, 1680, 1840].map((x) => <g key={x}><circle cx={x} cy={760} r={46} fill="#fbf3dc" stroke={INK} strokeWidth={5} /><circle cx={x} cy={760} r={22} fill={P.crimson} /></g>)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Fig x={700 + i * 200} y={990} scale={0.9} {...XIANG(i)} holdR="musket" rightArm={90} leftArm={95} lean={6} mood="stern" />
          {osc(s + i * 0.4, 1.6, 0, 1) > 0.85 && <circle cx={900 + i * 200} cy={820} r={30} fill="#ddd" opacity={0.8} />}
        </g>
      ))}
      <Fig x={300} y={990} scale={1.05} {...ZENG} holdR="book" rightArm={osc(s, 2, 110, 140)} leftArm={40} mood="stern" />
      {values.map(([t, w], i) => {
        const k = popIn(c.abs, wf(289, w));
        return k > 0 ? <g key={t} transform={`translate(${560 + i * 400} 380) scale(${k})`}><rect x={-170} y={-40} width={340} height={70} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>{t}</text></g> : null;
      })}
      <text x={960} y={520} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.crimsonDeep} opacity={her}>— FROM HONG'S “FOREIGN HERESY”</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b290–291: whoever holds the Yangtze — Zeng builds a river fleet
const fleetYard = (c: Ctx) => {
  const s = c.sec;
  const build = ramp(c.abs, wf(291, "built"), 1.2);
  const sail = ramp(c.abs, wf(291, "strangle"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={960} y={150} text="NOBODY BEATS THE TAIPING ON LAND WHILE THEY HOLD THE YANGTZE" o={ramp(c.abs, wf(290, "nobody"))} size={24} />
      <Tag x={960} y={1030} text="SHALLOW-DRAFT WAR JUNKS · HEAVY IRON GUNS" o={ramp(c.abs, wf(291, "shallow-draft"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#b8d8e8" />
      <rect x={-20} y={640} width={1960} height={440} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={560} width={760} height={140} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* carpenters at the slipway; a gun hoisted aboard; then the fleet slides out */}
      <g transform={`translate(${lerp(0, 700, sail)} 0)`}>
        <Ship x={500} y={720} sec={s} s={0.9} junk flag="#2f63b0" />
        <g opacity={build}><rect x={600} y={lerp(560, 640, build)} width={80} height={30} rx={14} fill="#3a3a40" stroke={INK} strokeWidth={4} /></g>
      </g>
      {sail > 0 && [0, 1, 2].map((i) => <Ship key={i} x={lerp(-300, 400 + i * 380, sail)} y={860 + (i % 2) * 90} sec={s + i} s={0.6} junk flag="#2f63b0" />)}
      <Fig x={140} y={600} scale={0.7} {...FARMBOY(0)} holdR="hammer" rightArm={osc(s, 0.6, 100, 160)} mood="stern" />
      <Fig x={680} y={600} scale={0.7} facing={-1} {...FARMBOY(1)} rightArm={osc(s, 1.4, 130, 160)} leftArm={osc(s, 1.4, 160, 130)} mood="stern" />
      <Fig x={330} y={600} scale={0.6} {...ZENG} rightArm={osc(s, 2, 80, 110)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b292: early defeats — twice he tried to drown himself
const despair = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(292, "twice"), 1.0);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="NO FLASHY BATTLEFIELD GENIUS" o={ramp(c.abs, wf(292, "flashy"))} />
      <Tag x={1400} y={1030} text="EARLY DEFEATS · TWICE HE TRIED TO DROWN HIMSELF" o={ramp(c.abs, wf(292, "drown"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#7a8898" />
      <rect x={-20} y={720} width={1960} height={360} fill="#3f6a8a" stroke={INK} strokeWidth={5} />
      <path d="M -20 720 L 1100 720 L 980 820 L -20 820 Z" fill="#6a6a5a" stroke={INK} strokeWidth={5} />
      {[0, 1].map((i) => <Ship key={i} x={1400 + i * 250} y={860} sec={s + i} s={0.45} junk flag="#2f63b0" />)}
      <Flames x={1300} y={820} w={420} h={90} sec={s} />
      <Fig x={900} y={760} scale={1.0} facing={1} {...ZENG} lean={20} nod={18} rightArm={14} leftArm={14} mood="worried" />
      {/* an aide runs up and catches his arm */}
      <Fig x={lerp(300, 760, k)} y={760} scale={0.95} {...XIANG(1)} holdR="none" walk={k < 1 ? s * 9 : undefined} rightArm={lerp(30, 95, k)} lean={10} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b293–294a: glacial patience — hard fortresses, dull battles
const dullBattles = (c: Ctx) => {
  const s = c.sec;
  const dig = Math.min(1, s / 10);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="GLACIAL, SUFFOCATING PATIENCE" o={ramp(c.abs, wf(293, "glacial"))} />
      <Tag x={1300} y={1030} text="結硬寨，打呆仗 · “BUILD HARD FORTRESSES, FIGHT DULL BATTLES”" o={ramp(c.abs, wf(294, "building"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#c8d0c0" />
      <rect x={1100} y={300} width={760} height={360} fill="#8f949c" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={1100 + i * 96} y={270} width={60} height={32} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
      <Banner x={1500} y={300} h={300} text="太" wave={s * 1.4} s={0.6} />
      <rect x={-20} y={660} width={1960} height={420} fill="#a8a070" stroke={INK} strokeWidth={5} />
      {/* the trench line grows; men dig and pile the earth */}
      <path d={`M 80 760 L ${lerp(120, 1040, dig)} 760`} stroke="#6a4a2a" strokeWidth={50} strokeLinecap="round" />
      <path d={`M 80 720 L ${lerp(120, 1040, dig)} 720`} stroke="#8a6a3a" strokeWidth={24} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={130 + i * 200} y={980} scale={0.85} {...XIANG(i)} holdR="shovel" lean={30} rightArm={osc(s + i * 0.3, 1.1, 30, 75)} leftArm={osc(s + i * 0.3, 1.1, 60, 30)} mood="stern" />)}
      <Fig x={1080} y={990} scale={0.95} facing={-1} {...ZENG} holdR="scroll" rightArm={osc(s, 2.6, 70, 95)} mood="calm" />
    </Stage>
  );
};

const CITIES: [string, [number, number]][] = [["WUCHANG", PL.wuchang], ["JIUJIANG", p(116.0, 29.7)], ["ANQING", p(117.05, 30.52)], ["WUHU", p(118.38, 31.33)]];

export const p15: Shot[] = [
  { b: 279, kind: "draw", note: "Hunan, late 1852: Zeng in white mourning kneels before his mother's tablet; a soldier runs in holding up a yellow imperial edict", draw: mourning },
  { b: 280, kind: "draw", note: "The edict 上諭: ORGANIZE THE HUNAN GENTRY MILITIAS. SAVE THE PROVINCE. — Zeng reads it, worried", draw: edict },
  { b: 281, kind: "close", note: "Host: Zeng had never led a single soldier — but he understood Chinese society", heading: "HE HAD NEVER LED A SINGLE SOLDIER", mood: "smug" },
  { b: 283, kind: "draw", note: "A Qing paymaster drops one coin per man and pockets the rest; soldiers grumble in line; their officer lounges far off: STARVATION WAGES — SKIMMED", draw: skimmed },
  { b: 284, kind: "draw", note: "Zeng tears the IMPERIAL RULES book in two; a blue 湘 banner rises with drilling Xiang soldiers: THE XIANG ARMY", draw: xiangArmy },
  { b: 285, kind: "draw", note: "A branching tree grows: Zeng → scholar-gentry officers → battalion leaders with flags → farm boys with spades from their own valleys", draw: chainOfTrust },
  { b: 287, kind: "draw", note: "Outside the clan hall 祠堂 a soldier kneels in shame while an elder shakes his cane; family members look on: DESERT OR LOOT — AND YOU SHAME YOUR CLAN", draw: clanShame },
  { b: 288, kind: "draw", note: "A 釐金局 likin toll post: a merchant pays at the barrier; coins arc to the Xiang pay table, two stacks per man: MORE THAN 2× IMPERIAL WAGES", draw: likin },
  { b: 289, kind: "draw", note: "A Xiang rank fires at targets while Zeng reads from the classics; ANCESTORS / FAMILIES / CLASSICAL LEARNING pop up — FROM HONG'S 'FOREIGN HERESY'", draw: crusade },
  { b: 290, kind: "draw", note: "A slipway on the river: carpenters hammer, an iron gun is hoisted aboard a war junk, then a fleet of blue-flagged junks slides out", draw: fleetYard },
  { b: 292, kind: "draw", note: "A grey riverbank after a lost battle, junks burning: Zeng stands at the edge, head bowed; an aide runs up and catches his arm", draw: despair },
  { b: 293, kind: "draw", note: "Xiang soldiers dig a long trench before a Taiping-held walled city while Zeng watches: 結硬寨，打呆仗 'BUILD HARD FORTRESSES, FIGHT DULL BATTLES'", draw: dullBattles },
  {
    b: 294,
    w: 21,
    kind: "terrain",
    note: "3D Yangtze: one city at a time — Wuchang, Jiujiang, Anqing, Wuhu — the Xiang ring creeps downriver toward Nanjing",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 115.0, lat: 29.6, dist: 1700, pitch: 60 },
      { at: 1, lon: 117.4, lat: 30.8, dist: 1700, pitch: 56 },
    ],
    layers: [
      ...CITIES.map(([t, ll], i) => ({ city: ll, text: t, at: 0.08 + i * 0.18 })),
      ...CITIES.map(([, ll], i) => ({ pulse: ll, color: "#2f63b0", at: 0.1 + i * 0.18 })),
      { city: PL.nanjing, text: "NANJING", capital: true, at: 0.85 },
    ],
  },
];
