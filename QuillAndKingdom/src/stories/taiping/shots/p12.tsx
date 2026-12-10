// Part 12 (27:30–30:00): chapter 4 — Yang demands "Ten Thousand Years", Hong's secret orders, Wei Changhui's night
// attack on the East King's palace, the 20,000 veterans and the mock trial (beats 221–241). The killings are told
// without gore: a falling plaque, fire, empty halls, words on screen.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import {
  CJK, Candle, Chip, CityWall, Desk, Fig, Flames, INK, Panel, Stage, Tag, lerp, look, osc, popIn, ramp, wf, Seat,
} from "../draw";
import { FATHER } from "./common";

const KING = { ...look("hongKing"), holdL: "none" as const, holdR: "none" as const };
const YANG = look("yang");
const WEI = look("wei");
const SHI = look("shi");
const QIN = { ...look("chen"), coat: "#7a5a3a", hatColor: P.crimson };
const OFFICER = (i: number) => ({ ...look("tpSoldier"), outfit: "gown" as const, hat: "redwrap" as const, coat: ["#e8b23a", "#d0a040", "#c89a3a"][i % 3], holdR: "none" as const });
const WEIMEN = (i: number) => ({ ...look("tpSoldier"), coat: i % 2 ? "#6b3f95" : "#7a4fa5", trim: P.gold });
const EASTMEN = (i: number) => ({ ...look("tpSoldier"), coat: i % 2 ? "#2f9a57" : "#3aa864", trim: P.gold });

/** the East King's hall: green pillars, the 東 plaque */
const EastHall: React.FC<{ g?: number; dark?: number; plaque?: number }> = ({ g = 860, dark = 0, plaque = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#e8d08a" />
    {[160, 560, 1360, 1760].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={g} fill="#2f9a57" stroke={INK} strokeWidth={5} />)}
    <g transform={`translate(960 ${150 + plaque * 620}) rotate(${plaque * 24})`}>
      <rect x={-150} y={-70} width={300} height={140} rx={10} fill={P.gold} stroke={INK} strokeWidth={6} />
      <text x={0} y={34} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={96} fill="#1f6a3a">東王</text>
    </g>
    <rect x={-20} y={g} width={1960} height={1100 - g} fill="#a0603a" stroke={INK} strokeWidth={5} />
    {dark > 0 && <rect width={1920} height={1080} fill="#14101c" opacity={dark} />}
  </g>
);

// ---------------------------------------------------------------- b221–222: summoned to the East King's palace — the trance
const summoned = (c: Ctx) => {
  const s = c.sec;
  const t = ramp(c.abs, wf(222, "snapped"), 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Chip text="AUGUST 1856 · THE EAST KING'S PALACE" o={ramp(c.abs, c.from + 0.2)} />}>
      <EastHall />
      <circle cx={1250} cy={520} r={320} fill="url(#tpGlow)" opacity={0.6 * t} />
      <Fig x={lerp(-100, 640, Math.min(1, s / 3.5))} y={980} scale={1.1} {...KING} walk={s < 3.5 ? s * 5 : undefined} rightArm={20} mood="calm" />
      <g transform={`translate(${t > 0 ? 8 * Math.sin(s * 40) : 0} 0)`}>
        <Fig x={1250} y={980} scale={1.15} facing={-1} {...YANG} rightArm={t > 0 ? osc(s, 0.3, 40, 150) : 40} leftArm={t > 0 ? osc(s, 0.35, 150, 40) : 30} mood={t > 0 ? "surprised" : "smug"} />
      </g>
      {[0, 1].map((i) => <Fig key={i} x={1550 + i * 180} y={1000} scale={0.85} facing={-1} {...EASTMEN(i)} holdR="spear" rightArm={25} lean={t * 20} mood="stern" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b223: "God" demands Yang be made Ten Thousand Years
const demand = (c: Ctx) => {
  const s = c.sec;
  const d = ramp(c.abs, wf(223, "demanded"), 0.5);
  const w = ramp(c.abs, wf(223, "Wansui"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 520]} over={<>
      <Tag x={520} y={1030} text="“YANG'S UNMATCHED SACRIFICES…”" o={ramp(c.abs, wf(223, "sacrifices"))} size={24} />
      <Tag x={1400} y={1030} text="“MAKE HIM EQUAL TO THE HEAVENLY KING”" o={ramp(c.abs, wf(223, "equal"))} size={24} />
    </>}>
      <EastHall />
      <g opacity={0.6}><Bean x={1240} y={760} scale={1.6} {...FATHER} rightArm={osc(s, 1.4, 100, 150)} mood="angry" /></g>
      <Fig x={1240} y={980} scale={1.15} facing={-1} {...YANG} rightArm={osc(s, 1, 130, 165)} leftArm={lerp(40, 120, d)} mood="angry" />
      <Fig x={620} y={980} scale={1.1} {...KING} rightArm={20} leftArm={20} nod={8} mood="worried" />
      <g transform={`translate(1580 470) scale(${0.8 + 0.2 * popIn(c.abs, wf(223, "Wansui"))})`}>
        <rect x={-200} y={-70} width={400} height={140} rx={12} fill={P.gold} stroke={INK} strokeWidth={6} />
        <text x={0} y={34} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={90} fill={P.crimsonDeep} opacity={1 - w}>九千歲</text>
        <text x={0} y={34} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={90} fill={P.crimsonDeep} opacity={w}>萬歲</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b224: a puppet — or a dead man
const puppet = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(224, "coup"), 0.6);
  const p2 = ramp(c.abs, wf(224, "puppet"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 520]} over={<>
      <Tag x={960} y={150} text="A QUIET COUP" o={k} size={36} />
      <Tag x={960} y={1030} text="A POWERLESS PUPPET — OR A DEAD MAN" o={p2} />
    </>}>
      <EastHall dark={0.25} />
      <Fig x={960} y={980} scale={1.25} {...KING} rightArm={lerp(20, 70, p2)} leftArm={lerp(20, 70, p2)} mood="worried" />
      {p2 > 0 && (
        <g stroke="#e8e4dc" strokeWidth={3} opacity={p2}>
          <line x1={880} y1={0} x2={880} y2={620} /><line x1={1040} y1={0} x2={1040} y2={620} /><line x1={960} y1={0} x2={960} y2={490} />
          <rect x={820} y={-10} width={280} height={24} fill="#6b3f1e" stroke={INK} />
        </g>
      )}
      {/* witnesses freeze and steal glances at each other */}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={[220, 420, 1500, 1700][i]} y={1000} scale={0.85} facing={i < 2 ? 1 : -1} {...OFFICER(i)} look={osc(s + i, 1.8, -1, 1)} nod={osc(s + i, 2.2, 0, 8)} rightArm={20} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b225–226: he did not argue with God — he smiled and agreed
const consent = (c: Ctx) => {
  const s = c.sec;
  const bow = ramp(c.abs, wf(226, "consented"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="HE DID NOT ARGUE WITH “GOD”" o={ramp(c.abs, wf(225, "argue"))} />
      <Tag x={1400} y={150} text="THE CEREMONY: YANG'S BIRTHDAY, LATE SEPTEMBER" o={ramp(c.abs, wf(226, "birthday"))} size={24} />
    </>}>
      <EastHall />
      <Fig x={680} y={980} scale={1.1} {...KING} lean={bow * 26} nod={bow * 12} rightArm={lerp(20, 80, bow)} leftArm={lerp(20, 80, bow)} mood="smug" />
      <Fig x={1240} y={980} scale={1.15} facing={-1} {...YANG} rightArm={osc(s, 1.4, 130, 160)} leftArm={osc(s, 1.4, 160, 130)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b227: secret blood-sealed orders to three men
const orders = (c: Ctx) => {
  const s = c.sec;
  const men: [string, string, object, number][] = [
    ["WEI CHANGHUI · NORTH KING", "Wei", WEI, 400],
    ["QIN RIGANG · VETERAN GENERAL", "Qin", QIN, 960],
    ["SHI DAKAI · WING KING", "Shi", SHI, 1520],
  ];
  const write = c.abs < wf(227, "Wei") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Tag x={960} y={120} text="SECRET, BLOOD-SEALED ORDERS" o={ramp(c.abs, wf(227, "secret"))} />}>
      <rect width={1920} height={1080} fill="#2a2030" />
      {write ? (
        <g>
          <Desk x={1000} y={780} w={420} />
          <Candle x={820} y={780} sec={s} />
          <rect x={940} y={762} width={160} height={20} fill="#fbf3dc" stroke={INK} strokeWidth={3} />
          <circle cx={1080} cy={772} r={14} fill={P.crimson} opacity={ramp(c.abs, wf(227, "blood-sealed"), 0.3)} />
          <Seat x={860} y={1000} s={1.15} />
          <Fig x={860} y={1000} scale={1.15} {...KING} pose="sit" lean={18} nod={12} holdR="brush" rightArm={osc(s, 0.7, 60, 80)} leftArm={55} mood="stern" />
        </g>
      ) : (
        men.map(([t, w, lk, x], i) => {
          const k = popIn(c.abs, wf(227, w));
          return k > 0 ? (
            <g key={t}>
              <g transform={`translate(${x} 300) scale(${k})`}>
                <rect x={-60} y={-40} width={120} height={80} rx={6} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
                <circle cx={30} cy={10} r={14} fill={P.crimson} />
              </g>
              <Fig x={x} y={940} scale={1.0} facing={i === 2 ? -1 : 1} {...(lk as object)} rightArm={lerp(20, 95, k)} mood={i === 0 ? "sly" : "stern"} />
              <Tag x={x} y={1030} text={t} o={k} size={20} />
            </g>
          ) : null;
        })
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b228: "Return to Tianjing and remove the East King"
const command = (c: Ctx) => {
  const s = c.sec;
  const un = ramp(c.abs, wf(228, "return") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]}>
      <rect width={1920} height={1080} fill="#2a2030" />
      <Panel x={460} y={140} w={1000} h={lerp(80, 560, un)} fill="#fbf3dc" clip="tpCmd">
        <text x={960} y={330} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={INK}>RETURN TO TIANJING.</text>
        <text x={960} y={440} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={P.crimson} opacity={ramp(c.abs, wf(228, "remove"))}>REMOVE THE EAST KING.</text>
        <circle cx={1340} cy={600} r={44} fill={P.crimson} />
      </Panel>
      <Fig x={300} y={1000} scale={1.05} {...WEI} holdR="scroll" rightArm={osc(s, 2, 80, 100)} nod={10} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b229–230: Wei gets there first — the night of 1 September
const weiArrives = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<>
      <Chip text="NANJING · NIGHT OF 1 SEPTEMBER 1856" o={ramp(c.abs, wf(230, "September"))} />
      <Tag x={500} y={150} text="WEI GOT THERE FIRST" o={ramp(c.abs, wf(229, "first"))} />
      <Tag x={1400} y={1030} text="3,000 HAND-PICKED SOLDIERS" o={ramp(c.abs, wf(230, "three"))} />
    </>}>
      <rect width={1920} height={1080} fill="#1c2448" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={40 + ((i * 131) % 260)} r={2 + (i % 3)} fill="#fff8d8" opacity={0.6} />)}
      <CityWall top={360} foot={840} />
      <rect width={1920} height={1080} fill="#0a1030" opacity={0.35} />
      <path d="M 860 840 L 860 640 Q 960 560 1060 640 L 1060 840 Z" fill="#0a0808" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={840} width={1960} height={240} fill="#3a3020" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => (
        <Fig key={i} x={lerp(-300 + i * 160, 420 + i * 115, Math.min(1, (s - i * 0.3) / 7))} y={960 + (i % 2) * 40} scale={0.85} {...(i === 0 ? WEI : WEIMEN(i))} holdR={i === 0 ? "sword" : i % 2 ? "torch" : "spear"} rightArm={i === 0 ? osc(s, 1.4, 90, 120) : i % 2 ? 60 : 25} walk={s < 7 + i * 0.3 ? s * 5 + i : undefined} mood="stern" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b231: a ledger of grudges
const grudges = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["HUMILIATED IN PUBLIC", "humiliated"], ["HIS FAMILY PUNISHED", "punished"], ["HIS TROOPS TAKEN AWAY", "stripped"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]}>
      <rect width={1920} height={1080} fill="#1c1a24" />
      <circle cx={520} cy={620} r={420} fill="url(#tpLamp)" />
      <Seat x={520} y={1000} s={1.2} />
      <Fig x={520} y={1000} scale={1.2} {...WEI} pose="sit" lean={5} nod={12} holdR="lantern" rightArm={70} leftArm={osc(s, 2, 60, 80)} mood="angry" />
      <Panel x={980} y={200} w={760} h={640} fill="#f4e8c8">
        <text x={1360} y={290} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill={INK}>WEI'S LEDGER OF GRUDGES</text>
        {items.map(([t, w], i) => (
          <g key={t} opacity={ramp(c.abs, wf(231, w), 0.4)}>
            <text x={1060} y={420 + i * 130} fontFamily={TITLE} fontWeight={900} fontSize={42} fill={P.crimsonDeep}>✗ {t}</text>
          </g>
        ))}
        <text x={1360} y={800} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill="#6b5536">— all by Yang Xiuqing</text>
      </Panel>
    </Stage>
  );
};

// ---------------------------------------------------------------- b234: before dawn, 2 September — the palace stormed
const storm = (c: Ctx) => {
  const s = c.sec;
  const smash = ramp(c.abs, wf(234, "smashed"), 0.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<Chip text="BEFORE DAWN · 2 SEPTEMBER 1856" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#1c2030" />
      <rect x={360} y={360} width={1200} height={500} fill="#3a5a40" stroke={INK} strokeWidth={6} />
      <path d="M 300 370 L 960 200 L 1620 370 Z" fill="#2a3a30" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${smash * -60} 0) rotate(${-smash * 20} 860 860)`}><rect x={860} y={620} width={100} height={240} fill="#4a2a1a" stroke={INK} strokeWidth={5} /></g>
      <g transform={`translate(${smash * 60} 0) rotate(${smash * 20} 1060 860)`}><rect x={960} y={620} width={100} height={240} fill="#4a2a1a" stroke={INK} strokeWidth={5} /></g>
      <rect x={-20} y={860} width={1960} height={220} fill="#2a2420" stroke={INK} strokeWidth={5} />
      {/* soldiers with torches ring the palace; two drive a ram at the doors */}
      {Array.from({ length: 6 }, (_, i) => <Fig key={i} x={[120, 300, 1620, 1800, 470, 1450][i]} y={[960, 1000, 960, 1000, 1040, 1040][i]} scale={0.75} facing={i % 2 ? -1 : 1} {...WEIMEN(i)} holdR="torch" rightArm={osc(s + i, 2, 60, 90)} mood="angry" />)}
      <g transform={`translate(${smash > 0 ? 0 : osc(s, 0.8, -40, 0)} 0)`}>
        <Fig x={680} y={1000} scale={0.8} {...WEIMEN(0)} holdR="none" rightArm={85} leftArm={85} lean={20} walk={smash > 0 ? s * 8 : undefined} mood="angry" />
        <Fig x={860} y={1000} scale={0.8} {...WEIMEN(1)} holdR="none" rightArm={85} leftArm={85} lean={20} walk={smash > 0 ? s * 8 + 1 : undefined} mood="angry" />
        <rect x={620} y={870} width={340} height={34} rx={14} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b235–236: the East King and his household killed (told, not shown)
const massacre = (c: Ctx) => {
  const s = c.sec;
  const fall = ramp(c.abs, wf(235, "hacked") - 0.4, 0.9);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} vig={false} over={<>
      <Tag x={960} y={150} text="YANG XIUQING KILLED" o={ramp(c.abs, wf(235, "hacked"))} size={36} />
      <Tag x={960} y={1030} text="HIS WIVES, CHILDREN, BROTHERS AND ATTENDANTS KILLED" o={ramp(c.abs, wf(236, "butchered"))} size={26} />
    </>}>
      <EastHall dark={0.55} plaque={fall} />
      <Flames x={0} y={880} w={1920} h={150} sec={s} />
      <rect width={1920} height={1080} fill="#c8323a" opacity={0.15} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b237–238: 20,000 of Yang's veterans still inside the walls
const veterans = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(238, "twenty"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="IT COULD HAVE ENDED AT SUNRISE" o={ramp(c.abs, wf(237, "sunrise")) * (1 - k)} />
      <Tag x={1380} y={150} text="20,000+ OF YANG'S LOYAL VETERANS" o={k} />
    </>}>
      <rect width={1920} height={1080} fill="#f0b888" />
      <circle cx={1600} cy={240} r={120} fill="#ffe08a" />
      <rect x={-20} y={560} width={1960} height={520} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 14 }, (_, i) => {
          const o = Math.min(1, Math.max(0, k * 2 - (r * 14 + i) / 56));
          return o > 0 ? <g key={`${r}${i}`} opacity={o}><Fig x={300 + i * 110 + (r % 2) * 55} y={620 + r * 70} scale={0.26 + r * 0.04} {...EASTMEN(i + r)} holdR="spear" rightArm={osc(s + i * 0.1, 1.4, 25, 70)} mood="angry" /></g> : null;
        }),
      )}
      <Fig x={200} y={1040} scale={1.1} {...WEI} holdR="sword" rightArm={30} leftArm={osc(s, 1.2, 20, 50)} look={1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b239–240: the trap — a staged confession and mock flogging
const mockTrial = (c: Ctx) => {
  const s = c.sec;
  const flog = c.abs > wf(240, "flogged") - 0.5;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={520} y={150} text="WITH HONG'S SILENT CONSENT" o={ramp(c.abs, wf(239, "silent"))} />
      <Tag x={1400} y={150} text="A THEATRICAL MOCK TRIAL" o={ramp(c.abs, wf(240, "mock"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c9b08a" />
      <rect x={1380} y={300} width={460} height={260} fill="#c8323a" stroke={INK} strokeWidth={6} />
      <rect x={1340} y={540} width={540} height={30} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <Fig x={1600} y={540} scale={0.8} facing={-1} {...KING} rightArm={lerp(20, 100, flog ? 1 : 0)} leftArm={20} mood="calm" />
      <rect x={-20} y={860} width={1960} height={220} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      <Fig x={900} y={990} scale={1.05} facing={-1} {...WEI} pose="kneel" lean={lerp(0, 30, ramp(c.abs, wf(240, "confessed"), 0.6))} nod={12} rightArm={20} mood="worried" />
      <Fig x={1120} y={990} scale={0.9} facing={-1} {...OFFICER(0)} holdR="cane" rightArm={flog ? osc(s, 0.8, 160, 60) : 20} mood="stern" />
      {/* Yang's angry veterans watch */}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={80 + i * 130} y={1000 + (i % 2) * 30} scale={0.8} {...EASTMEN(i)} holdR="spear" rightArm={osc(s + i, 0.9, 25, 80)} mood="angry" look={1} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b241: stack your weapons, file inside unarmed
const disarm = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="STACK YOUR WEAPONS · FILE IN UNARMED" o={ramp(c.abs, wf(241, "stack"))} />}>
      <rect width={1920} height={1080} fill="#b8c8d0" />
      <rect x={1100} y={300} width={860} height={560} fill="#8f949c" stroke={INK} strokeWidth={6} />
      <path d="M 1400 860 L 1400 600 Q 1520 520 1640 600 L 1640 860 Z" fill="#1a1414" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={860} width={1960} height={220} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {/* the spear stack grows */}
      {Array.from({ length: Math.min(14, 3 + Math.floor(s * 2)) }, (_, i) => <line key={i} x1={700 + i * 8} y1={880} x2={760 - i * 6} y2={560} stroke="#7a4a22" strokeWidth={8} />)}
      {Array.from({ length: 5 }, (_, i) => {
        const ph = (s * 0.16 + i * 0.2) % 1;
        const hasSpear = ph < 0.35;
        return <Fig key={i} x={lerp(200, 1520, ph)} y={980} scale={0.85} {...EASTMEN(i)} holdR={hasSpear ? "spear" : "none"} rightArm={hasSpear ? 25 : 14} walk={s * 5 + i} nod={hasSpear ? 0 : 10} mood={hasSpear ? "angry" : "worried"} />;
      })}
      <Fig x={1760} y={990} scale={0.9} facing={-1} {...WEIMEN(0)} holdR="sword" rightArm={osc(s, 2, 80, 110)} mood="sly" />
    </Stage>
  );
};

export const p12: Shot[] = [
  { b: 221, kind: "draw", note: "August 1856, the East King's green-pillared hall (東王 plaque): Hong walks in; Yang snaps into a shaking trance", draw: summoned },
  { b: 223, kind: "draw", note: "Yang as 'God the Father' (a giant golden-bearded silhouette behind him) lectures Hong; the plaque 九千歲 above Yang turns into 萬歲", draw: demand },
  { b: 224, kind: "draw", note: "Hong stands frozen as puppet strings appear above his hands; witnesses steal glances: A QUIET COUP · A POWERLESS PUPPET — OR A DEAD MAN", draw: puppet },
  { b: 225, kind: "draw", note: "Hong smiles and bows his consent; Yang throws up his arms in triumph: THE CEREMONY ON YANG'S BIRTHDAY, LATE SEPTEMBER", draw: consent },
  { b: 227, kind: "draw", note: "Night: Hong writes and blood-seals secret orders; three sealed scrolls pop up over Wei Changhui, Qin Rigang and Shi Dakai", draw: orders, sfx: [[0.52, "card"], [0.66, "card"], [0.79, "card"]] },
  { b: 228, kind: "draw", note: "A scroll unrolls: RETURN TO TIANJING. REMOVE THE EAST KING. — Wei reads it, sly", draw: command },
  { b: 229, kind: "draw", note: "Night of 1 September 1856: Wei leads a column with torches and spears to Nanjing's dark gate: 3,000 HAND-PICKED SOLDIERS", draw: weiArrives },
  { b: 231, kind: "draw", note: "Wei by lantern-light; his ledger of grudges against Yang: HUMILIATED IN PUBLIC / FAMILY PUNISHED / TROOPS TAKEN AWAY", draw: grudges },
  { b: 232, kind: "close", note: "Host: Wei did not come to arrest a rival — he came to exterminate a clan", heading: "NOT AN ARREST — AN EXTERMINATION", mood: "grumpy" },
  { b: 234, kind: "draw", note: "Before dawn, 2 September: Wei's men ring the East King's palace with torches and ram the doors open", draw: storm },
  { b: 235, kind: "draw", note: "The dark, burning hall: the 東王 plaque crashes down (no bodies shown): YANG XIUQING KILLED · HIS HOUSEHOLD KILLED", draw: massacre },
  { b: 237, kind: "draw", note: "Sunrise: Wei watches ranks of Yang's green-coated veterans fill the yard: 20,000+ OF YANG'S LOYAL VETERANS", draw: veterans },
  { b: 239, kind: "draw", note: "A public square: Wei kneels and 'confesses'; an officer swings the rod in a mock flogging; Hong watches from a balcony; Yang's veterans glare", draw: mockTrial },
  { b: 241, kind: "draw", note: "Yang's soldiers stack their spears in a growing pile and file unarmed through a compound gate; one of Wei's men watches", draw: disarm },
];
