// Part 18 (42:30–45:00): b300 → b316 — flight from Xinjing, the blackout train to Talizigou, Hirohito on the radio, the
// abdication, Wanrong left behind, the paratroopers at Shenyang (the cold open's moment); chapter 9: no firing squad,
// comfortable Soviet detention, eight days at the Tokyo tribunal, 1949, the handover, Fushun prisoner 981, "living
// proof". Host in about half.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { KHAKI } from "../cast";
import { Chip, Fig, INK, Narrator, Plane, Rails, Stage, SteamTrain, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const KANGDE = { ...look("puyiKangde"), holdR: "none" as const };
const PUYI_COAT = { ...look("puyiCoat") };
const PRISONER = { ...look("puyiPrisoner") };
const WANRONG = { ...look("wanrong") };
const SOVIET = { ...look("sovietPara") };
const OFFICER = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson, hair: "parted" as const, mood: "stern" as const };
const PLA = { outfit: "uniform" as const, coat: "#5a6a3a", trim: P.crimson, hat: "fieldcap" as const, hatColor: "#5a6a3a", hatStar: P.crimson, mood: "stern" as const };

// ---------------------------------------------------------------- b300: the illusion ends in frantic flight
const flight = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="THE 13-YEAR ILLUSION ENDS IN FRANTIC FLIGHT" o={ramp(c.abs, wf(300, "illusion") - 0.4)} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      {/* the palace gate at night, lamps swinging */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={360} y={260} width={1200} height={600} fill="#7a2a24" />
        <path d="M 300 270 Q 960 170 1620 270 L 1600 240 Q 960 140 320 240 Z" fill="#2f5a4a" />
        <rect x={820} y={520} width={280} height={340} fill="#3a1a14" />
      </g>
      {[620, 1300].map((x, i) => <g key={x} transform={`rotate(${Math.sin(s * 3 + i) * 10} ${x} 320)`}><line x1={x} y1={320} x2={x} y2={400} stroke={INK} strokeWidth={4} /><ellipse cx={x} cy={430} rx={30} ry={40} fill="#e8463a" stroke={INK} strokeWidth={4} /></g>)}
      <rect x={-40} y={860} width={2000} height={300} fill="#3a3238" />
      {/* officers hustle out with trunks; Puyi hurries after them */}
      <Fig x={lerp(1000, 1600, Math.min(1, s / 6))} y={980} scale={0.74} {...OFFICER} holdR="suitcase" rightArm={10} walk={s * 5} />
      <Fig x={lerp(780, 1380, Math.min(1, s / 6))} y={990} scale={0.8} {...KANGDE} holdR="suitcase" rightArm={10} walk={s * 5 + 1} mood="worried" />
      <Fig x={lerp(560, 1160, Math.min(1, s / 6))} y={980} scale={0.74} {...OFFICER} holdR="suitcase" rightArm={10} walk={s * 5 + 2} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b301: the blackout train to Talizigou
const blackoutTrain = (c: Ctx) => {
  const s = c.sec;
  const go = ramp(c.abs, wf(301, "train") - 0.2, 8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="NIGHT OF 11 AUGUST 1945" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text={c.abs >= wf(301, "Talizigou") - 0.4 ? "SOUTHEAST TO TALIZIGOU, NEAR THE KOREAN BORDER" : "PUYI, EMPRESS WANRONG AND HIS ENTOURAGE"} o={ramp(c.abs, wf(301, "Puyi") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#141a2a" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 263) % 1920} cy={(i * 97) % 500} r={2} fill="#e8e4d8" opacity={0.6} />)}
      <rect x={-40} y={700} width={2000} height={460} fill="#22242c" />
      <g transform={`translate(${lerp(0, -1500, go)} 0)`}>
        <SteamTrain x={1500} y={700} s={0.66} coaches={3} sec={s} smoke />
      </g>
      <Rails y={700} night />
      {/* officers hurry the couple aboard before the train leaves */}
      <g opacity={1 - ramp(c.abs, wf(301, "train") + 0.6, 0.6)}>
        <Fig x={1040} y={960} scale={0.76} {...OFFICER} holdR="none" rightArm={osc(s, 1, 100, 130)} facing={-1} />
        <Fig x={lerp(600, 880, Math.min(1, s / 3))} y={970} scale={0.78} {...PUYI_COAT} holdR="suitcase" rightArm={10} walk={s * 4} mood="worried" />
        <Fig x={lerp(420, 700, Math.min(1, s / 3))} y={980} scale={0.72} {...WANRONG} rightArm={20} walk={s * 3} mood="worried" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b302: 15 August — Hirohito on the radio
const radio = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[760, 600]} over={<>
      <Chip text="15 AUGUST 1945" o={ramp(c.abs, wf(302, "August") - 0.3)} />
      <Tag x={760} y={1035} text="EMPEROR HIROHITO BROADCASTS JAPAN'S SURRENDER" o={ramp(c.abs, wf(302, "Hirohito") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#8a7a62" />
      <rect x={-40} y={860} width={2000} height={300} fill="#5a4a3a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6}>
        <rect x={560} y={640} width={400} height={40} fill="#5a3a22" />
        <rect x={620} y={440} width={280} height={200} rx={30} fill="#8a5a2b" />
        <circle cx={700} cy={540} r={54} fill="#c8b890" />
        <rect x={790} y={490} width={70} height={110} rx={8} fill="#c8b890" />
      </g>
      {[0, 1, 2].map((i) => { const t = (s * 0.8 + i / 3) % 1; return <path key={i} d={`M ${930 + t * 220} ${400 - t * 60} q 40 ${80 + t * 30} 0 ${180 + t * 60}`} fill="none" stroke="#fbfaf6" strokeWidth={6} opacity={1 - t} />; })}
      <Fig x={300} y={980} scale={0.78} {...OFFICER} holdR="none" rightArm={10} nod={18} lean={8} mood="worried" />
      <Fig x={1240} y={980} scale={0.76} {...OFFICER} beard="moustache" holdR="none" rightArm={10} nod={18} lean={8} facing={-1} mood="worried" />
      <Fig x={1460} y={990} scale={0.62} outfit="jacketW" coat="#a65a4a" trim="#e8c890" hat="scarf" hatColor="#3f6fa8" hair="bun" rightArm={osc(s, 2, 20, 40)} facing={-1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b303–b304: Talizigou, 17 August — the abdication; Manchukuo ceases to exist
const abdication = (c: Ctx) => {
  const s = c.sec;
  const gone = ramp(c.abs, wf(304, "ceased") - 0.4, 1.4);
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[700, 600]} over={<>
      <Chip text="TALIZIGOU · 17 AUGUST 1945" o={ramp(c.abs, wf(303, "August") - 0.3)} />
      <Tag x={760} y={1035} text={gone > 0.3 ? "MANCHUKUO HAD CEASED TO EXIST" : "A BRIEF DECREE OF ABDICATION"} o={ramp(c.abs, wf(303, "decree") - 0.4)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a4030" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 170} y1={-40} x2={i * 170} y2={880} stroke="#4a3022" strokeWidth={8} />)}
      <circle cx={980} cy={540} r={300} fill="url(#tpLamp)" />
      <rect x={-40} y={860} width={2000} height={300} fill="#3a2a20" />
      <g stroke={INK} strokeWidth={5}>
        <rect x={860} y={640} width={260} height={30} fill="#6a4020" />
        <rect x={880} y={670} width={20} height={200} fill="#4a2c16" />
        <rect x={1080} y={670} width={20} height={200} fill="#4a2c16" />
        <rect x={960} y={590} width={36} height={50} fill="#c8b890" />
      </g>
      <circle cx={978} cy={580} r={14 + Math.sin(s * 8) * 2} fill="#ffd877" />
      {/* the Manchukuo flag on the wall fades away as the state ends */}
      <g opacity={1 - gone} stroke={INK} strokeWidth={4}>
        <rect x={300} y={240} width={300} height={200} fill="#f2c41f" />
        <rect x={300} y={240} width={110} height={70} fill="#fbfaf6" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={300} y={240 + i * 17} width={110} height={17} fill={["#d1262c", "#2552c4", "#fbfaf6", "#1d1d22"][i]} strokeWidth={1} />)}
      </g>
      <Fig x={700} y={980} scale={0.9} {...PUYI_COAT} holdR="papers" rightArm={osc(s, 2.6, 95, 110)} nod={10} facing={1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b305: Wanrong left behind; Puyi flies for Shenyang
const leftBehind = (c: Ctx) => {
  const s = c.sec;
  const fly = c.abs >= wf(305, "flew") - 0.4;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="WANRONG LEFT BEHIND · SHE DIED IN A CHINESE JAIL LESS THAN A YEAR LATER" o={ramp(c.abs, wf(305, "Wanrong") - 0.3)} size={24} />
      <Tag x={960} y={1035} text="A DESPERATE RELAY: SHENYANG, THEN JAPAN" o={ramp(c.abs, wf(305, "flew") - 0.4)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d0d4" />
      <rect x={-40} y={680} width={2000} height={480} fill="#8a8a6a" stroke={INK} strokeWidth={4} />
      {/* a small plane on the left strip; Puyi walks to it with two officers */}
      <Plane x={lerp(1520, 1570, fly ? 1 : 0)} y={640} s={0.7} facing={1} mark="jp" sec={s} tilt={fly ? -6 : 0} />
      <Fig x={lerp(760, 1000, Math.min(1, s / 6))} y={940} scale={0.74} {...PUYI_COAT} holdR="suitcase" rightArm={10} walk={s < 6 ? s * 4 : undefined} mood="worried" look={-1} />
      <Fig x={lerp(900, 1140, Math.min(1, s / 6))} y={940} scale={0.72} {...OFFICER} holdR="none" rightArm={20} walk={s < 6 ? s * 4 + 1 : undefined} />
      {/* Wanrong stays seated by the hut */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={140} y={500} width={320} height={200} fill="#9a8a6a" />
        <path d="M 110 510 L 300 410 L 490 510 Z" fill="#6a5a3a" />
      </g>
      <Fig x={360} y={960} scale={0.74} {...WANRONG} pose="sit" rightArm={osc(s, 2.4, 30, 60)} nod={14} look={1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b306: Shenyang, 19 August — the paratroopers (the cold open, from the other side)
const paratroopers = (c: Ctx) => {
  const s = c.sec;
  const land = Math.min(1, s / 4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="SHENYANG AIRFIELD · 19 AUGUST 1945" o={ramp(c.abs, wf(306, "August") - 0.4)} />
      <Tag x={760} y={1035} text="HIS FLIGHT ENDED FOR GOOD" o={ramp(c.abs, wf(306, "ended") - 0.3)} size={32} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkStorm)" />
      <rect x={-40} y={700} width={2000} height={460} fill="#6a5a42" stroke={INK} strokeWidth={5} />
      <Plane x={1220} y={640} s={0.9} facing={-1} mark="su" />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(1240 + i * 120, 820 + i * 170, land)} y={980 + (i % 2) * 14} scale={0.74} {...SOVIET} rightArm={60} facing={-1} walk={land < 1 ? s * 4 + i : undefined} />)}
      {[0, 1].map((i) => <rect key={i} x={360 + i * 110} y={880 - i * 50} width={140} height={100} rx={12} fill="#7a4a26" stroke={INK} strokeWidth={5} />)}
      <Fig x={220} y={990} scale={0.86} {...PUYI_COAT} holdR="none" rightArm={land >= 1 ? 140 : 20} leftArm={land >= 1 ? 140 : 10} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b309: Soviet detention near Khabarovsk — a bargaining chip
const detention = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="NEAR KHABAROVSK · FIVE YEARS" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="HELD COMFORTABLY · A DIPLOMATIC BARGAINING CHIP" o={ramp(c.abs, wf(309, "comfortably") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8b898" />
      <rect x={-40} y={860} width={2000} height={300} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <rect x={1100} y={240} width={360} height={300} fill="#bcd8ec" stroke={INK} strokeWidth={6} />
      <line x1={1280} y1={240} x2={1280} y2={540} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={1120 + (i * 53) % 320} cy={260 + ((i * 71 + s * 40) % 260)} r={4} fill="#fbfdff" />)}
      <g stroke={INK} strokeWidth={5}>
        <rect x={500} y={760} width={260} height={120} rx={30} fill="#a8543a" />
        <rect x={480} y={680} width={40} height={200} rx={14} fill="#a8543a" />
        <rect x={840} y={780} width={160} height={24} fill="#6a4020" />
        <rect x={900} y={740} width={40} height={40} fill="#e8e4d8" />
      </g>
      <Fig x={620} y={860} scale={0.8} {...PUYI_COAT} pose="sit" holdR="book" rightArm={osc(s, 1.6, 70, 90)} mood="calm" />
      <Fig x={1640} y={980} scale={0.76} outfit="soviet" coat="#8a8a52" trim={P.crimson} hat="pilotka" holdR="rifle" rightArm={20} facing={-1} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b310–b311: Tokyo, August 1946 — eight days on the witness stand
const tribunal = (c: Ctx) => {
  const s = c.sec;
  const omit = c.abs >= wf(311, "omitting") - 0.3;
  const claim = ramp(c.abs, wf(311, "kidnapped") - 0.3, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TOKYO · AUGUST 1946" o={ramp(c.abs, wf(310, "August") - 0.3)} />
      <Tag x={760} y={150} text={c.abs >= wf(311, "eight") - 0.3 ? "EIGHT DAYS ON THE WITNESS STAND" : "THE INTERNATIONAL MILITARY TRIBUNAL FOR THE FAR EAST"} o={ramp(c.abs, wf(310, "International") - 0.4)} size={26} />
      <Tag x={760} y={1035} text={omit ? "LEFT OUT: HIS OWN EAGER AMBITION FOR A THRONE" : "A POLISHED, SELF-SERVING PERFORMANCE"} o={ramp(c.abs, wf(311, "polished") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0b0" />
      <rect x={-40} y={860} width={2000} height={300} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      {/* the judges' bench */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={900} y={460} width={720} height={180} fill="#6a4020" />
        <rect x={880} y={440} width={760} height={30} fill="#5a3418" />
      </g>
      {[1000, 1180, 1360, 1540].map((x, i) => <Fig key={x} x={x} y={560} scale={0.5} outfit="suit" coat="#1d1d22" trim="#fbfaf6" hair={i % 2 ? "western" : "parted"} hairColor={i % 2 ? "#8a5a32" : "#3a3a3a"} pose="sit" holdR={i === 1 ? "papers" : "none"} rightArm={20} facing={-1} mood="stern" />)}
      {/* the witness box */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={280} y={760} width={360} height={120} fill="#8a5a2b" />
      </g>
      <Fig x={460} y={860} scale={0.82} outfit="suit" coat="#3a3a40" trim={P.crimson} hair="parted" glasses rightArm={osc(s, 1.2, 90, 150)} leftArm={osc(s, 1.6, 20, 70)} facing={1} mood={omit ? "sly" : "worried"} />
      {claim > 0 && (
        <g opacity={claim} transform={`translate(460 330) scale(${0.9 + 0.1 * popIn(c.abs, wf(311, "kidnapped") - 0.3)}) translate(-460 -330)`}>
          <path d="M 420 420 L 470 520 L 520 420 Z" fill="#fbfaf6" stroke={INK} strokeWidth={5} />
          <rect x={160} y={240} width={600} height={190} rx={28} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
          <text x={460} y={320} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>'I WAS KIDNAPPED…</text>
          <text x={460} y={380} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>FORCED TO SIGN EVERYTHING'</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b313: August 1950 — the handover
const handover = (c: Ctx) => {
  const s = c.sec;
  const walk = Math.min(1, s / 4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="AUGUST 1950" o={ramp(c.abs, wf(313, "August") - 0.3)} />
      <Tag x={960} y={1035} text="STALIN HANDS PUYI TO THE PEOPLE'S REPUBLIC OF CHINA" o={ramp(c.abs, wf(313, "Stalin") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d0d4" />
      <SteamTrain x={1700} y={700} s={0.6} coaches={2} sec={0} smoke={false} />
      <Rails y={700} />
      <rect x={-40} y={760} width={2000} height={400} fill="#9a9490" stroke={INK} strokeWidth={5} />
      <Fig x={1220} y={970} scale={0.78} outfit="soviet" coat="#8a8a52" trim={P.crimson} hat="peaked" hatColor="#8a8a52" hatBand={P.crimson} hair="parted" holdR="papers" rightArm={90} facing={-1} mood="stern" />
      <Fig x={lerp(1060, 860, walk)} y={980} scale={0.78} {...PRISONER} rightArm={10} facing={-1} walk={walk < 1 ? s * 4 : undefined} mood="worried" />
      <Fig x={560} y={970} scale={0.78} {...PLA} holdR="rifle" rightArm={20} facing={1} />
      <Fig x={700} y={970} scale={0.76} {...PLA} holdR="none" rightArm={osc(s, 1.6, 80, 100)} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b314: Fushun — prisoner number 981
const fushun = (c: Ctx) => {
  const s = c.sec;
  const num = popIn(c.abs, wf(314, "Prisoner") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text={c.abs >= wf(314, "ironically") - 0.3 ? "THE SAME COAL TOWN WHOSE MINES FUELED MANTETSU" : "FUSHUN WAR CRIMINALS MANAGEMENT CENTRE"} o={ramp(c.abs, wf(314, "Fushun") - 0.4)} size={28} />
      <Tag x={960} y={1035} text="CONVINCED HE WAS BEING SENT HOME TO BE EXECUTED" o={ramp(c.abs, c.from + 0.3) * (1 - ramp(c.abs, wf(314, "Prisoner") - 0.6, 0.3))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b8b0" />
      {/* the coal-mine headframe beyond the wall */}
      <g stroke={INK} strokeWidth={6}>
        <line x1={1500} y1={480} x2={1600} y2={140} />
        <line x1={1700} y1={480} x2={1600} y2={140} />
        <circle cx={1600} cy={150} r={40} fill="#6a6a72" />
      </g>
      <rect x={-40} y={420} width={2000} height={300} fill="#a09a90" stroke={INK} strokeWidth={6} />
      <rect x={700} y={480} width={520} height={240} fill="#5a4a3a" stroke={INK} strokeWidth={6} />
      <rect x={660} y={420} width={600} height={70} fill="#e8d8b0" stroke={INK} strokeWidth={5} />
      <text x={960} y={466} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>WAR CRIMINALS MANAGEMENT CENTRE</text>
      <rect x={-40} y={720} width={2000} height={440} fill="#8a8478" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(1500, 1040, Math.min(1, s / 6))} y={980} scale={0.84} {...PRISONER} rightArm={10} facing={-1} walk={s < 6 ? s * 4 : undefined} mood="worried" />
      <Fig x={1680} y={980} scale={0.74} {...PLA} holdR="rifle" rightArm={20} facing={-1} />
      {num > 0 && (
        <g transform={`translate(740 820) scale(${num})`}>
          <rect x={-130} y={-60} width={260} height={120} rx={12} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
          <text x={0} y={-12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>PRISONER No.</text>
          <text x={0} y={40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={52} fill={P.crimson}>981</text>
        </g>
      )}
    </Stage>
  );
};

export const p18: Shot[] = [
  { b: 300, kind: "draw", note: "Night at the palace gate in Xinjing: officers hustle out with trunks and Puyi hurries after them with a suitcase; THE ILLUSION ENDS IN FRANTIC FLIGHT", draw: flight },
  { b: 301, kind: "draw", note: "Night of 11 August: an officer waves Puyi (greatcoat, suitcase) and Wanrong toward a blacked-out train, which pulls away; SOUTHEAST TO TALIZIGOU", draw: blackoutTrain },
  { b: 302, kind: "draw", note: "15 August: a crackling radio on a table; two officers and a woman bow their heads; HIROHITO BROADCASTS JAPAN'S SURRENDER", draw: radio },
  { b: 303, kind: "draw", note: "Talizigou, 17 August: in a dim wooden room by a lamp, Puyi reads a paper; the Manchukuo flag on the wall fades away; MANCHUKUO HAD CEASED TO EXIST; host explains", draw: abdication },
  { b: 305, kind: "draw", note: "Wanrong sits alone by a hut while Puyi walks with an officer to a small plane; WANRONG LEFT BEHIND · A DESPERATE RELAY", draw: leftBehind },
  { b: 306, kind: "draw", note: "Shenyang airfield, 19 August (the cold open): Soviet paratroopers walk from their plane; Puyi by his suitcases raises his hands; HIS FLIGHT ENDED FOR GOOD; host explains", draw: paratroopers },
  { b: 307, kind: "close", note: "Chapter 9. Host: most puppet rulers ended at a firing-squad wall — Puyi's transformation was only beginning", heading: "HIS STRANGEST TRANSFORMATION WAS BEGINNING", mood: "smug" },
  { b: 309, kind: "draw", note: "Near Khabarovsk: Puyi reads in an armchair by a snowy window, a Soviet guard at the door; HELD COMFORTABLY · A BARGAINING CHIP", draw: detention },
  { b: 310, kind: "draw", note: "Tokyo tribunal, August 1946: four judges at the bench; Puyi in a suit gestures from the witness box: 'I WAS KIDNAPPED… FORCED TO SIGN EVERYTHING'; LEFT OUT: HIS OWN AMBITION; host explains", draw: tribunal },
  { b: 312, kind: "card", note: "Host card: in 1949 Mao Zedong's Communists won the Chinese Civil War", title: "1949", host: "r", mood: "surprised", body: { quote: "Mao Zedong's Communists win the Chinese Civil War", who: "1 October 1949 · the People's Republic of China is proclaimed" } },
  { b: 313, kind: "draw", note: "August 1950 at a railway platform: a Soviet officer hands the prisoner Puyi over to two Chinese soldiers; STALIN HANDS PUYI TO THE PEOPLE'S REPUBLIC", draw: handover },
  { b: 314, kind: "draw", note: "Fushun: the WAR CRIMINALS MANAGEMENT CENTRE gate under a coal-mine headframe; Puyi walks in, worried; a PRISONER No. 981 card pops up", draw: fushun },
  { b: 315, kind: "close", note: "Host: he was not executed", heading: "HE WAS NOT EXECUTED", mood: "surprised" },
  { b: 316, kind: "card", note: "Host card: the Party saw him as living proof that even an emperor could be remade into an ordinary citizen", title: "LIVING PROOF", host: "r", mood: "smug", body: { quote: "Even a feudal emperor could be remade into an ordinary citizen", who: "what the Chinese Communist Party saw in him" } },
];
