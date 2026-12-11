// Part 9 (20:00–22:30): b151 → b168 — the commission trailed by police, Puyi recites his answers, a thousand secret letters,
// the Lytton Report and its verdict, the 42–1 vote, Matsuoka's walk-out, Japan quits the League, the League does nothing,
// Rome and Berlin watch, the costume upgrade, the 1934 altar and the Kangde throne. Host in about a third.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { Chip, Desk, Fig, INK, LeagueHall, Narrator, Stage, Tag, VoteBoard, lerp, look, osc, ramp, wf } from "../draw";

const CHIEF = { ...look("puyiChief"), holdR: "none" as const };
const KANGDE = { ...look("puyiKangde"), holdR: "none" as const };
const LYTTON = { ...look("lytton") };
const MATSUOKA = { ...look("matsuoka") };
const JP_OFFICIAL = (c: string) => ({ outfit: "suit" as const, coat: c, trim: "#5a5a64", hair: "parted" as const, glasses: true, mood: "sly" as const });
const SPY = (c: string) => ({ outfit: "suit" as const, coat: c, trim: "#3a3a40", hat: "fedora" as const, hatColor: "#2a2620", mood: "sly" as const });
const DELEGATE = (c: string, t: string, hair = "#5a4030") => ({ outfit: "suit" as const, coat: c, trim: t, hair: "western" as const, hairColor: hair, mood: "calm" as const });
const RESIDENT = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "western" as const, mood: "worried" as const });

const Stamp: React.FC<{ now: number; a: number; x: number; y: number; text: string; color?: string; size?: number; rot?: number; w?: number }> = ({ now, a, x, y, text, color = P.crimson, size = 46, rot = -6, w }) => {
  if (now < a) return null;
  const k = Math.min(1, (now - a) / 0.22);
  const ww = w ?? text.length * size * 0.7 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lerp(1.6, 1, k)})`}>
      <rect x={-ww / 2} y={-size * 0.95} width={ww} height={size * 1.6} rx={12} fill="#fff" fillOpacity={0.7} stroke={color} strokeWidth={8} />
      <text y={size * 0.3} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

// ---------------------------------------------------------------- b151: trailed by Japanese plainclothes police
const trailed = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text="TRAILED BY JAPANESE PLAINCLOTHES POLICE" o={ramp(c.abs, wf(151, "trailed"))} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8b8a0" />
      {/* a station platform with a waiting train */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={-40} y={300} width={2000} height={360} fill="#3e6a80" />
        <rect x={-40} y={460} width={2000} height={16} fill="#e8ecef" strokeWidth={3} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={40 + i * 160} y={340} width={100} height={90} rx={8} fill="#cfeaf6" strokeWidth={4} />)}
      </g>
      <rect x={-40} y={660} width={2000} height={500} fill="#a8998a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(400 + i * 160, 900 + i * 160, Math.min(1, s / 6))} y={960} scale={0.68} {...DELEGATE(["#2b2f3a", "#3a3a40", "#2f3a4a"][i], ["#2a55b8", "#c8323a", "#e8c040"][i], ["#9a948a", "#6a5a4a", "#2a201a"][i])} holdR={i === 0 ? "suitcase" : "none"} rightArm={i === 0 ? 8 : 20} walk={s < 6 ? s * 4 + i : undefined} />)}
      {[0, 1].map((i) => <Fig key={i} x={lerp(80 + i * 140, 520 + i * 140, Math.min(1, s / 6.5))} y={980} scale={0.66} {...SPY(["#4a4238", "#3a3a40"][i])} holdR="newspaper" rightArm={95} walk={s < 6.5 ? s * 4 + i : undefined} look={1} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b152: Lytton meets Puyi — officials at his elbow
const interview = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="CHANGCHUN · 1932" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="HE RECITED THE ANSWERS HE HAD BEEN GIVEN" o={ramp(c.abs, wf(152, "recited"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      <rect x={-40} y={820} width={2000} height={340} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      {[[520, 900], [1400, 900]].map(([x, y]) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 80} y={y - 36} width={160} height={24} rx={5} fill="#7a4a26" />
          <line x1={x - 66} y1={y - 12} x2={x - 70} y2={y + 60} strokeWidth={8} />
          <line x1={x + 66} y1={y - 12} x2={x + 70} y2={y + 60} strokeWidth={8} />
        </g>
      ))}
      <Fig x={520} y={960} scale={0.86} {...CHIEF} pose="sit" rightArm={osc(s, 1.6, 40, 70)} mood="worried" look={1} />
      <Fig x={300} y={980} scale={0.76} {...JP_OFFICIAL("#24222a")} lean={18} nod={-8} rightArm={70} facing={1} />
      <Fig x={760} y={980} scale={0.76} {...JP_OFFICIAL("#33313a")} holdR="papers" rightArm={95} facing={-1} lean={10} />
      <Fig x={1400} y={960} scale={0.86} {...LYTTON} pose="sit" facing={-1} holdR="papers" rightArm={osc(s, 2, 90, 110)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b153: over a thousand secret letters
const letters = (c: Ctx) => {
  const s = c.sec;
  const n = Math.min(40, Math.floor(s * 5));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="OVER 1,000 SECRET LETTERS · 'MANCHUKUO IS A FRAUD'" o={ramp(c.abs, wf(153, "thousand"))} size={26} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8a888" />
      {/* hotel corridor (left) and the room (right), a door between */}
      <rect x={-40} y={820} width={2000} height={340} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <rect x={860} y={300} width={60} height={560} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
      <rect x={920} y={300} width={760} height={560} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
      <Fig x={680} y={960} scale={0.76} {...RESIDENT("#4f6a8a")} pose="kneel" lean={30} rightArm={osc(s, 0.8, 60, 80)} facing={1} />
      {/* envelopes slide under the door and pile up */}
      <rect x={lerp(780, 960, (s * 1.25) % 1)} y={830} width={60} height={30} fill="#fbf6e6" stroke={INK} strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={1000 + (i % 8) * 70 + ((i * 13) % 20)} y={840 - Math.floor(i / 8) * 22} width={60} height={30} fill="#fbf6e6" stroke={INK} strokeWidth={3} transform={`rotate(${((i * 37) % 30) - 15} ${1030 + (i % 8) * 70} ${855 - Math.floor(i / 8) * 22})`} />
      ))}
      <Fig x={1300} y={980} scale={0.78} {...LYTTON} holdR="papers" rightArm={osc(s, 1.6, 100, 120)} facing={-1} nod={10} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b156: the verdict — not self-defense, not a real independence movement
const verdict = (c: Ctx) => {
  const s = c.sec;

  const bayonets = ramp(c.abs, wf(156, "bayonets") - 0.8, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Stamp now={c.abs} a={wf(156, "self-defense") - 0.2} x={600} y={330} text="NOT SELF-DEFENSE" />
      <Stamp now={c.abs} a={wf(156, "genuine") - 0.2} x={600} y={520} text="NOT A GENUINE INDEPENDENCE MOVEMENT" size={30} />
      <Tag x={1400} y={1035} text="KEPT ALIVE BY JAPANESE BAYONETS" o={ramp(c.abs, wf(156, "bayonets"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8e2d0" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={160} y={160} width={880} height={760} rx={8} fill="#fbf6e6" />
        <text x={600} y={240} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK} stroke="none">THE LYTTON REPORT</text>
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={220} y1={620 + i * 24} x2={980 - (i % 3) * 60} y2={620 + i * 24} stroke="#c8bca0" strokeWidth={6} />)}
      </g>
      {/* Lytton presents the report until the bayonet board takes over */}
      <g opacity={1 - bayonets}>
        <Fig x={1440} y={980} scale={0.92} {...LYTTON} holdR="papers" rightArm={osc(s, 2, 100, 130)} leftArm={osc(s, 2.4, 20, 50)} facing={-1} />
      </g>
      {/* Manchukuo — a painted board propped up on two bayonets */}
      <g opacity={bayonets} transform={`translate(0 ${(1 - bayonets) * 80})`}>
        <g stroke={INK} strokeWidth={5}>
          <rect x={1220} y={500} width={440} height={250} fill="#f2c41f" />
          {["#d1262c", "#2a55b8", "#fbfaf6", "#1a1a1a"].map((col, i) => <rect key={col} x={1220} y={500 + i * 31} width={140} height={31} fill={col} strokeWidth={0} />)}
          <rect x={1220} y={500} width={440} height={250} fill="none" />
          <text x={1500} y={655} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK} stroke="none">MANCHUKUO</text>
        </g>
        <Fig x={1300} y={980} scale={0.8} {...look("jpSoldier")} rightArm={150} leftArm={150} mood="stern" />
        <Fig x={1580} y={980} scale={0.8} {...look("jpSoldier")} rightArm={150} leftArm={150} mood="stern" facing={-1} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b158–b160: the vote — 42 for, 1 against
const vote = (c: Ctx) => {

  const k = ramp(c.abs, wf(159, "Forty-two") - 0.4, 2.0);
  const red = c.abs > wf(160, "Japan") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="GENEVA · 24 FEBRUARY 1933" o={ramp(c.abs, c.from + 0.3)} />}>
      <LeagueHall />
      <VoteBoard x={1360} y={250} k={red ? 1 : Math.min(0.977, k)} />
      <Desk x={600} y={880} w={900} />
      {[260, 430, 600, 770, 940].map((x, i) => (
        <Fig key={x} x={x} y={870} scale={0.56} {...DELEGATE(["#4a3a5a", "#2f4a3a", "#3a3a40", "#5a4a3a", "#2f3a4a"][i], ["#c8323a", "#e8c040", "#2a55b8", "#5a5a64", P.crimson][i])} pose="sit" rightArm={k > i * 0.18 ? 160 : 20} mood="happy" />
      ))}
      <Fig x={1600} y={960} scale={0.72} {...MATSUOKA} holdR="none" rightArm={red ? 20 : 14} mood={red ? "angry" : "stern"} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b161: Matsuoka leads the delegation out
const walkout = (c: Ctx) => {
  const s = c.sec;
  const go = ramp(c.abs, wf(161, "led") - 0.6, 5);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={1035} text="MATSUOKA YŌSUKE · JAPAN'S CHIEF DELEGATE" o={ramp(c.abs, wf(161, "Matsuoka"))} size={26} />
      <Tag x={1350} y={150} text="'THE LIMIT OF OUR COOPERATION'" o={ramp(c.abs, wf(161, "limit") - 0.3)} size={26} />
    </>}>
      <LeagueHall />
      {/* double doors on the right */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={1640} y={380} width={300} height={480} fill="#6a4020" />
        <line x1={1790} y1={380} x2={1790} y2={860} />
        <circle cx={1770} cy={640} r={8} fill={P.gold} />
        <circle cx={1810} cy={640} r={8} fill={P.gold} />
      </g>
      <Desk x={420} y={880} w={620} />
      {[260, 420, 580].map((x, i) => <Fig key={x} x={x} y={870} scale={0.56} {...DELEGATE(["#4a3a5a", "#2f4a3a", "#3a3a40"][i], ["#c8323a", "#e8c040", "#2a55b8"][i])} pose="sit" rightArm={go > 0.1 ? 20 : osc(s, 1.2, 120, 150)} look={1} mood="surprised" />)}
      {c.abs < wf(161, "led") && <Fig x={960} y={960} scale={0.9} {...MATSUOKA} rightArm={osc(s, 1.2, 100, 130)} mood="angry" />}
      {c.abs >= wf(161, "led") && [0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(960 - i * 180, 1900 - i * 180, go)} y={960} scale={0.86 - i * 0.06} {...(i === 0 ? MATSUOKA : { ...MATSUOKA, glasses: i === 1, beard: "none" as const, coat: ["#24222a", "#2e2c33", "#33313a"][i] })} holdR={i === 2 ? "suitcase" : "papers"} rightArm={i === 2 ? 10 : 30} walk={go < 1 ? s * 4 + i : undefined} mood={i ? "worried" : "angry"} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b165: Rome and Berlin watch — the peacekeepers have no teeth
const watching = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text="THE LESSON: THE PEACEKEEPERS HAD NO TEETH" o={ramp(c.abs, wf(165, "lesson") - 0.3)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2a2a34" />
      {[["ROME", 420, wf(165, "Rome")], ["BERLIN", 1100, wf(165, "Berlin")]].map(([city, x, at]) => {
        const k = ramp(c.abs, (at as number) - 0.3, 0.6);
        return (
          <g key={city as string} opacity={k}>
            <rect x={(x as number) - 220} y={200} width={440} height={520} rx={10} fill="#ffd77a" stroke={INK} strokeWidth={6} />
            <g fill="#1d1712">
              <circle cx={x as number} cy={420} r={90} />
              <rect x={(x as number) - 110} y={500} width={220} height={220} rx={30} />
              <rect x={(x as number) - 70} y={380 + Math.sin(s * 2) * 4} width={60} height={40} rx={14} fill="#3a3a44" />
              <rect x={(x as number) + 10} y={380 + Math.sin(s * 2) * 4} width={60} height={40} rx={14} fill="#3a3a44" />
            </g>
            <rect x={(x as number) - 120} y={740} width={240} height={60} rx={10} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={x as number} y={783} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>{city as string}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b166: Tokyo upgrades its puppet's costume
const costume = (c: Ctx) => {
  const s = c.sec;
  const swap = ramp(c.abs, c.from + 2.4, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text="TOKYO UPGRADES ITS PUPPET'S COSTUME" o={ramp(c.abs, wf(166, "upgrade") - 0.3)} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      <rect x={-40} y={840} width={2000} height={320} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <rect x={760} y={900} width={400} height={50} rx={8} fill="#a8781e" stroke={INK} strokeWidth={5} />
      {/* the puppet on its stand, strings above */}
      <g stroke="#5a4a3a" strokeWidth={3}>
        {[-60, 0, 60].map((dx) => <line key={dx} x1={960 + dx} y1={-40} x2={960 + dx * 1.2} y2={480} />)}
      </g>
      {swap < 0.5 ? <Bean x={960} y={900} scale={0.9} {...CHIEF} rightArm={osc(s, 1, 30, 60)} leftArm={osc(s, 1, 60, 30)} /> : <Bean x={960} y={900} scale={0.9} {...KANGDE} rightArm={osc(s, 1, 30, 60)} leftArm={osc(s, 1, 60, 30)} mood="happy" />}
      {swap > 0 && swap < 1 && <circle cx={960} cy={700} r={260} fill="#fff" opacity={1 - Math.abs(swap - 0.5) * 2} />}
      <Fig x={lerp(1500, 1360, Math.min(1, s / 2))} y={980} scale={0.76} {...look("yoshioka")} holdR="none" facing={-1} rightArm={95} lean={10} walk={s < 2 ? s * 4 : undefined} mood="smug" />
      <Fig x={460} y={980} scale={0.76} {...look("itagaki")} holdR="none" rightArm={osc(s, 1.4, 130, 160)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b167: 1 March 1934 — the earthen altar
const altar = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="1 MARCH 1934 · OUTSIDE CHANGCHUN" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="SACRIFICES TO HEAVEN — LIKE HIS QING ANCESTORS" o={ramp(c.abs, wf(167, "sacrifices"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d8e8" />
      <rect x={-40} y={640} width={2000} height={520} fill="#b8a888" />
      <g stroke={INK} strokeWidth={6}>
        <ellipse cx={960} cy={780} rx={700} ry={90} fill="#a8845a" />
        <ellipse cx={960} cy={740} rx={520} ry={70} fill="#b8946a" />
        <ellipse cx={960} cy={705} rx={340} ry={50} fill="#c8a47a" />
        <rect x={900} y={600} width={120} height={80} fill={P.gold} />
      </g>
      {[0, 1, 2].map((i) => <circle key={i} cx={960 + Math.sin(s + i) * 20} cy={560 - i * 60 - ((s * 30) % 60)} r={24 + i * 8} fill="#d8d8e0" opacity={0.6} />)}
      <Fig x={960} y={800} {...look("puyiChild")} scale={0.82} glasses hair="parted" hat="none" pose="kneel" lean={30} nod={14} rightArm={osc(s, 2, 70, 100)} leftArm={osc(s, 2, 100, 70)} mood="calm" />
      {[400, 1520].map((x, i) => <Fig key={x} x={x} y={980} scale={0.66} outfit="official" coat="#1f2d5c" hat="official" hair="queue" beard="goatee" pose="kneel" lean={30} nod={14} facing={i ? -1 : 1} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b168: Emperor Kangde of the Great Empire of Manchukuo
const kangdeThrone = (c: Ctx) => {
  const s = c.sec;
  const up = ramp(c.abs, wf(168, "ascended") - 0.6, 1.6);
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[960, 560]} over={<Tag x={960} y={1035} text="EMPEROR KANGDE · THE GREAT EMPIRE OF MANCHUKUO" o={ramp(c.abs, wf(168, "Kangde"))} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c23a2e" />
      {[160, 520, 1400, 1760].map((x) => <rect key={x} x={x - 40} y={-40} width={80} height={900} fill="#8f1f18" stroke={INK} strokeWidth={5} />)}
      <rect x={-40} y={860} width={2000} height={300} fill="#d8b46a" stroke={INK} strokeWidth={5} />
      <g transform="translate(960 190)" stroke={INK} strokeWidth={4}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={Math.sin((a * Math.PI) / 180) * 36} cy={-Math.cos((a * Math.PI) / 180) * 36} rx={26} ry={40} fill={P.gold} transform={`rotate(${a} ${Math.sin((a * Math.PI) / 180) * 36} ${-Math.cos((a * Math.PI) / 180) * 36})`} />
        ))}
        <circle r={18} fill={P.goldDeep} />
      </g>
      <g stroke={INK} strokeWidth={6}>
        <path d="M 810 860 L 810 500 Q 810 450 860 450 L 1060 450 Q 1110 450 1110 500 L 1110 860 Z" fill="#d8a32a" />
        <rect x={780} y={720} width={360} height={44} rx={8} fill="#e8b83a" />
        <rect x={700} y={860} width={520} height={40} fill="#a8781e" />
      </g>
      <Fig x={lerp(1380, 960, up)} y={lerp(980, 760, up)} scale={0.8} {...KANGDE} pose={up >= 1 ? "sit" : "stand"} walk={up > 0 && up < 1 ? s * 4 : undefined} rightArm={up >= 1 ? osc(s, 2, 30, 60) : 20} mood="happy" />
      {[380, 1700].map((x, i) => <Fig key={x} x={x} y={980} scale={0.7} {...look("jpSoldier")} rightArm={30} facing={i ? -1 : 1} mood="stern" />)}
    </Stage>
  );
};

export const p9: Shot[] = [
  { b: 151, kind: "draw", note: "A station platform: the commissioners walk with luggage past a train; two plainclothes men in fedoras follow behind newspapers", draw: trailed },
  { b: 152, kind: "draw", note: "Lytton interviews Puyi in Changchun; Japanese officials sit at his elbow, one whispering, one holding papers; HE RECITED THE ANSWERS", draw: interview },
  { b: 153, kind: "draw", note: "A hotel door: a Chinese resident kneels and slides envelopes under it; inside, a pile of letters grows as Lytton reads; OVER 1,000 SECRET LETTERS; host explains", draw: letters },
  { b: 154, kind: "card", note: "Host card: October 1932, more than a year after the first shot, the Lytton Report is published", title: "OCTOBER 1932", host: "r", mood: "happy", body: { num: "The Lytton Report", caption: "published more than a year after the first shot" } },
  { b: 155, kind: "close", note: "Host: its language was diplomatic, even sympathetic to Japan", heading: "POLITE… EVEN SYMPATHETIC", mood: "smug" },
  { b: 156, kind: "draw", note: "The Report: NOT SELF-DEFENSE / NOT A GENUINE INDEPENDENCE MOVEMENT stamps; a MANCHUKUO board held up by two soldiers' arms — KEPT ALIVE BY JAPANESE BAYONETS", draw: verdict },
  { b: 157, kind: "card", note: "Host card: the recommendation — troops back to the railway zone, an autonomous Manchuria under Chinese sovereignty", title: "THE RECOMMENDATION", host: "r", mood: "smug", body: { list: ["Japanese troops back into the railway zone", "an autonomous Manchuria", "under Chinese sovereignty"] } },
  { b: 158, kind: "draw", note: "Geneva, 24 Feb 1933: delegates raise their hands, the vote board lights 42 green; the last lamp turns red as Matsuoka scowls", draw: vote },
  { b: 161, kind: "draw", note: "Matsuoka speaks, then leads the Japanese delegation down the aisle and out through the double doors; seated delegates stare", draw: walkout },
  { b: 162, kind: "card", note: "Host card: 27 March 1933, Japan announces its withdrawal from the League", title: "27 MARCH 1933", host: "r", mood: "surprised", body: { num: "Japan quits", caption: "formal notice of withdrawal from the League of Nations" } },
  { b: 163, kind: "close", note: "Host: and what did the League do next? Nothing.", heading: "AND THE LEAGUE DID… NOTHING", mood: "grumpy" },
  { b: 165, kind: "draw", note: "Two lit windows labelled ROME and BERLIN: silhouettes with binoculars, watching; THE PEACEKEEPERS HAD NO TEETH; host explains", draw: watching },
  { b: 166, kind: "draw", note: "A puppet on strings on a stand: Puyi's frock coat swaps (flash) for a plumed field-marshal uniform while two Japanese officers look on", draw: costume },
  { b: 167, kind: "draw", note: "1 March 1934: Puyi in dragon robes kneels at a three-tier earthen altar outside Changchun, incense rising; officials kneel either side", draw: altar },
  { b: 168, kind: "draw", note: "Puyi in his new uniform walks up and sits on the orchid-crested throne under the gold orchid; guards stand by; EMPEROR KANGDE", draw: kangdeThrone },
];
