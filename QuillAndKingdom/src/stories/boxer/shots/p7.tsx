// Part 7 (15:00–17:30): the councils — invulnerability doubted, Prince Duan and the tiger of popular rage; the Dagu
// Forts stormed (17 June); the most likely forged note; the 24-hour ultimatum (19 June); Ketteler shot on Hatamen Street
// (20 June); 4 pm — the siege begins; the war edict (21 June); "the twist most histories skip" (b137–b158).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Charm, Chip, Desk, Edict, Fig, Flag, Interior, Ironclad, Legation, Narrator, Paving, Photo, Sandbags, Sedan, Sky, Smoke,
  Stage, Tag, TartarWall, Throne, INK, CJK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b137: "the Boxers' invulnerability could not be trusted"
const notTrusted = (c: Ctx) => {
  const s = c.sec;
  const hole = ramp(c.abs, wf(137, "trusted") - 0.6, 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="INVULNERABLE? 'IT CANNOT BE TRUSTED'" o={ramp(c.abs, wf(137, "invulnerability") - 0.3)} size={30} />}>
      <Interior lamp />
      <g transform="translate(1180 560)">
        <Charm x={0} y={0} s={2.2} />
        {hole > 0 && <circle cx={10} cy={-20} r={26 * hole} fill="#2a1d12" stroke="#7a5a3a" strokeWidth={6} />}
      </g>
      <Fig x={720} y={1010} scale={0.56} {...look("moderate")} holdR="none" rightArm={osc(s, 1.4, 100, 130)} mood="worried" />
      <Fig x={480} y={1010} scale={0.52} {...look("moderate")} coat="#3a5a5a" beard="moustache" leftArm={osc(s, 1.7, 40, 80)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b138: Prince Duan (archive)
const duanPhoto = (c: Ctx) => (
  <Photo c={c} img="prince_duan.jpg" cap="ZAIYI, PRINCE DUAN" sub="leader of the hardliners · his son named heir to the throne · Commons, public domain" w={640} h={820} x={760} focus={[0.5, 0.35]} mood="grumpy" />
);

// ---------------------------------------------------------------- b139: Duan — the powers mean to carve up China and push Cixi aside
const duanArgues = (c: Ctx) => {
  const s = c.sec;
  const carve = ramp(c.abs, wf(139, "carve") - 0.3, 0.8);
  const push = ramp(c.abs, wf(139, "push") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={760} y={150} text="'THEY MEAN TO CARVE UP CHINA'" o={carve} size={28} />
      <Tag x={760} y={1035} text="'…AND PUSH YOU ASIDE'" o={push} size={28} />
    </>}>
      <Interior lamp />
      <Throne x={1400} y={720} s={0.7} />
      <Fig x={1400} y={690} scale={0.44} {...look("cixi")} pose="sit" holdR="none" rightArm={osc(s, 2.2, 20, 40)} mood="stern" />
      <Desk x={760} y={780} w={460} />
      <g transform="translate(760 700)" stroke={INK} strokeWidth={4}>
        <path d="M -150 -40 Q -60 -90 40 -60 Q 150 -80 170 -10 Q 90 40 -40 30 Q -150 20 -150 -40 Z" fill="#f2c41f" />
        {carve > 0 && [-80, 0, 80].map((x, i) => <line key={x} x1={x} y1={-80} x2={x + 20 * (i - 1)} y2={40} stroke={P.crimson} strokeWidth={6} strokeDasharray="14 8" opacity={carve} />)}
      </g>
      <Fig x={1040} y={1010} scale={0.58} {...look("duan")} holdR="none" rightArm={osc(s, 0.9, 80, 130)} lean={6} mood="angry" />
      <Fig x={420} y={1010} scale={0.5} {...look("moderate")} facing={1} leftArm={osc(s, 2, 20, 40)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b141: ride the tiger of popular rage
const Tiger: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => (
  <g transform={`translate(${x} ${y + osc(sec, 0.6, 0, -10)}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    {[-150, -60, 70, 160].map((lx, i) => <rect key={lx} x={lx - 26} y={-40} width={52} height={150 + osc(sec, 0.6, 0, 16, i)} rx={20} fill="#f28a24" />)}
    <path d="M 240 -60 Q 340 -160 300 -240" fill="none" stroke="#f28a24" strokeWidth={26} />
    <ellipse cx={0} cy={-80} rx={260} ry={110} fill="#f28a24" />
    {[-160, -80, 0, 80, 160].map((sx) => <path key={sx} d={`M ${sx} -185 Q ${sx + 20} -120 ${sx - 4} -60`} fill="none" stroke={INK} strokeWidth={14} />)}
    <circle cx={-270} cy={-150} r={100} fill="#f28a24" />
    <circle cx={-330} cy={-230} r={30} fill="#f28a24" />
    <circle cx={-210} cy={-235} r={30} fill="#f28a24" />
    <ellipse cx={-300} cy={-110} rx={50} ry={36} fill="#fbf2e0" />
    <circle cx={-310} cy={-170} r={11} fill={INK} />
    <circle cx={-240} cy={-170} r={11} fill={INK} />
    <path d="M -330 -100 L -300 -86 L -270 -100" fill="none" />
    {[-290, -250].map((sx) => <path key={sx} d={`M ${sx} -230 L ${sx + 10} -200`} />)}
  </g>
);
const tigerRide = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 620]} over={<>
      <Tag x={860} y={150} text="RIDE THE TIGER OF POPULAR RAGE" o={ramp(c.abs, wf(141, "tiger") - 0.3)} size={32} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={880} width={2040} height={240} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <Tiger x={860} y={860} s={0.95} sec={s} />
      <Fig x={880} y={720} scale={0.5} {...look("duan")} pose="sit" holdR="sword" rightArm={osc(s, 1, 120, 160)} mood="angry" />
      {[300, 1440].map((x, i) => <Fig key={x} x={x} y={1020} scale={0.46} {...look(i ? "boxerSpear" : "boxer")} facing={i ? -1 : 1} rightArm={osc(s, 0.8, 120, 160, i)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b143: the allied fleet off Dagu (archive print)
const daguPrint = (c: Ctx) => (
  <Photo c={c} img="dagu_forts.jpg" cap="THE ALLIED FLEETS AT TIANJIN AND DAGU" sub="Japanese print, 1900 · Library of Congress via DPLA, public domain" w={1120} h={700} x={760} focus={[0.5, 0.5]} zoom={1.12} mood="surprised" />
);

// ---------------------------------------------------------------- b144: 17 June — the gunboats bombard and storm the Dagu Forts
const daguBombard = (c: Ctx) => {
  const s = c.sec;
  const flash = (s * 1.4) % 1 < 0.12;
  const storm = ramp(c.abs, wf(144, "stormed") - 0.2, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="THE DAGU FORTS · 17 JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="THE GARRISON REFUSED — THE FORTS WERE STORMED" o={ramp(c.abs, wf(144, "refused") - 0.3)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={640} width={2040} height={480} fill="#6f9ab0" stroke={INK} strokeWidth={5} />
      <g transform="translate(1440 700)" stroke={INK} strokeWidth={5}>
        <path d="M -380 60 L -320 -120 L 320 -120 L 380 60 Z" fill="#b8a07a" />
        {[-260, -130, 0, 130, 260].map((x) => <rect key={x} x={x - 34} y={-160} width={68} height={40} fill="#b8a07a" />)}
        <rect x={-20} y={-330} width={8} height={170} fill="#5a4a3a" />
        {storm < 0.5 ? <rect x={-12} y={-330} width={110} height={70} fill="#f2c41f" /> : <rect x={-12} y={-330} width={110} height={70} fill="#fbfaf6" />}
      </g>
      {flash && <circle cx={1300 + ((s * 300) % 300)} cy={600} r={60} fill="#ffe08a" opacity={0.85} />}
      <Smoke x={1380} y={520} s={0.9} sec={s} c="#6a6260" />
      <Ironclad x={380} y={860} s={0.5} hull="#3a3e4a" flag="none" sec={s} />
      <Ironclad x={820} y={940} s={0.45} hull="#4a4e5a" flag="jp" sec={s + 1} />
      {flash && <circle cx={600} cy={780} r={30} fill="#ffe08a" />}
      {storm > 0 && [0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(1020 + i * 90, 1180 + i * 100, storm)} y={700 + i * 8} scale={0.34} {...look(["brSailor", "deSoldier", "ruSailor"][i] as "brSailor")} walk={s * 6} holdR="rifle" rightArm={70} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b146: the note — most likely forged, many historians believe
const forgedNote = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["power", "POWER BACK TO THE EMPEROR"], ["revenues", "CHINA'S REVENUES"], ["armies", "CHINA'S ARMIES"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={760} y={150} text="MOST LIKELY FORGED — MANY HISTORIANS BELIEVE" o={ramp(c.abs, wf(146, "forged") - 0.3)} size={28} />
      {items.map(([w, t], i) => (
        <Tag key={w} x={1480} y={420 + i * 90} text={t} o={ramp(c.abs, wf(146, w) - 0.2)} size={26} dark={false} />
      ))}
    </>}>
      <Interior lamp />
      <Throne x={760} y={720} s={0.7} />
      <Fig x={760} y={690} scale={0.44} {...look("cixi")} pose="sit" holdR="papers" rightArm={70} mood="surprised" />
      <Fig x={360} y={1010} scale={0.5} {...look("duan")} holdR="none" rightArm={osc(s, 2, 20, 40)} mood="sly" nod={-4} />
      <Fig x={1120} y={1010} scale={0.5} {...look("ronglu")} facing={-1} leftArm={osc(s, 1.8, 20, 50)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b148: 19 June — 24 hours to leave Beijing for Tianjin
const ultimatum = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(148, "twenty") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="19 JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      {(() => {
        const p = popIn(c.abs, wf(148, "twenty") - 0.2);
        return p > 0 ? (
          <g transform={`translate(1480 330) scale(${p})`}>
            <rect x={-250} y={-110} width={500} height={240} rx={18} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={84} fill={P.crimson}>24 HOURS</text>
            <text x={0} y={80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>LEAVE BEIJING FOR TIANJIN</text>
          </g>
        ) : null;
      })()}
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <Legation x={560} y={880} s={0.9} flag={["#c0392b", "#fbfaf6", "#c0392b", "#fbfaf6", "#c0392b"]} />
      <Fig x={lerp(1900, 1160, Math.min(1, s / 3))} y={1010} scale={0.52} {...look("moderate")} coat="#5a3a2a" facing={-1} walk={s < 3 ? s * 5 : undefined} holdR="scroll" rightArm={s < 3 ? 30 : 80} />
      <Fig x={900} y={1010} scale={0.54} {...look("macdonald")} holdR="none" leftArm={lerp(30, 110, k)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b149: the ministers stare at the message in terror
const terror = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.1} focus={[960, 640]} over={<Tag x={960} y={150} text="80 MILES THROUGH BOXER COUNTRY?" o={ramp(c.abs, wf(150, "eighty") - 0.3)} size={30} />}>
      <Interior lamp={false} />
      <Desk x={960} y={790} w={640} />
      <Edict x={960} y={720} w={260} h={120} lines={3} />
      {(["macdonald", "diplomat", "ketteler", "lady"] as const).map((k, i) => (
        <Fig key={k} x={420 + i * 360} y={1010} scale={0.54} {...look(k)} facing={i < 2 ? 1 : -1} holdR="none" leftArm={osc(s, 1.4, 60, 100, i)} rightArm={osc(s, 1.6, 30, 60, i)} mood={i === 2 ? "angry" : "surprised"} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b151: Baron von Ketteler (archive)
const kettelerPhoto = (c: Ctx) => (
  <Photo c={c} img="ketteler.jpg" cap="BARON CLEMENS VON KETTELER" sub="German minister in Beijing · Commons, public domain" w={620} h={820} x={760} focus={[0.5, 0.38]} mood="grumpy" />
);

// ---------------------------------------------------------------- b152–b153: Hatamen Street, 20 June — the sedan chair; a bannerman steps up
const hatamen = (c: Ctx) => {
  const s = c.sec;
  const shot = c.abs >= wf(153, "shot") - 0.05;
  const stepUp = ramp(c.abs, wf(153, "stepped") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<>
      <Chip text="HATAMEN STREET · 20 JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="A BANNERMAN OF THE TIGER AND DIVINE CORPS" o={ramp(c.abs, wf(153, "bannerman") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <TartarWall y={760} h={340} />
      <Paving y={880} />
      <Sedan x={lerp(1500, 1040, Math.min(1, s / 4))} y={1000} s={0.75} c="#3a4a6a" />
      <Fig x={lerp(1500, 1040, Math.min(1, s / 4)) - 230} y={1010} scale={0.46} {...look("boatman")} coat="#5a6a7a" facing={-1} walk={s < 4 ? s * 6 : undefined} holdR="none" rightArm={shot ? 140 : 60} mood={shot ? "surprised" : "calm"} />
      <Fig x={lerp(1500, 1040, Math.min(1, s / 4)) + 230} y={1010} scale={0.46} {...look("boatman")} coat="#5a6a7a" facing={-1} walk={s < 4 ? s * 6 : undefined} holdR="none" leftArm={shot ? 140 : 60} mood={shot ? "surprised" : "calm"} />
      <Fig x={lerp(1760, 1500, Math.min(1, s / 4))} y={1010} scale={0.48} {...look("diplomat")} beard="none" facing={-1} walk={s < 4 ? s * 5 : undefined} mood={shot ? "surprised" : "worried"} />
      <Fig x={lerp(280, 560, stepUp)} y={1010} scale={0.52} {...look("banner")} walk={stepUp > 0 && stepUp < 1 ? s * 6 : undefined} holdR="rifle" rightArm={lerp(15, 85, stepUp)} mood="angry" />
      {shot && c.abs < wf(153, "shot") + 0.25 && <circle cx={760} cy={860} r={50} fill="#ffe08a" />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b154: 4 pm — the deadline expires; first rifle fire on the legation walls
const fourPm = (c: Ctx) => {
  const s = c.sec;
  const go = c.abs >= wf(154, "first") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <g transform="translate(1660 220)">
        <circle r={110} fill={P.cream} stroke={INK} strokeWidth={6} />
        <line x1={0} y1={0} x2={0} y2={-80} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={0} x2={52} y2={30} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <text x={0} y={160} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream} stroke={INK} strokeWidth={4} paintOrder="stroke">4 PM</text>
      </g>
      <Tag x={760} y={150} text="THE DEADLINE EXPIRES" o={ramp(c.abs, wf(154, "deadline") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <Legation x={760} y={860} s={0.85} flag={["#2a3a7a", "#c0392b", "#2a3a7a"]} />
      <Sandbags x0={420} x1={1100} y={900} rows={3} />
      <Fig x={600} y={1000} scale={0.5} {...look("brSailor")} holdR="rifle" rightArm={go ? 85 : 15} facing={1} />
      <Fig x={900} y={1000} scale={0.5} {...look("usMarine")} holdR="rifle" rightArm={go ? 85 : 15} facing={1} />
      {go && [0, 1, 2, 3].map((i) => ((s * 1.7 + i * 0.29) % 1 < 0.15 ? <circle key={i} cx={1380 + i * 140} cy={800 + (i % 2) * 60} r={26} fill="#ffe08a" /> : null))}
      {go && [0, 1].map((i) => <Smoke key={i} x={1420 + i * 220} y={700} s={0.5} sec={s + i} c="#d8d0c0" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b156: 21 June — the edict declaring war
const warEdict = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, c.from + 0.4, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<>
      <Chip text="21 JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1240} y={90} text="WAR ON ALL THE POWERS AT ONCE" o={ramp(c.abs, wf(156, "effectively") - 0.3)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Interior lamp />
      <g transform={`translate(860 520) scale(${0.6 + 0.4 * k})`} opacity={k}>
        <rect x={-380} y={-260} width={760} height={460} fill="#f6d65a" stroke={INK} strokeWidth={6} />
        <rect x={-410} y={-280} width={30} height={500} rx={12} fill="#8a3a1e" stroke={INK} strokeWidth={5} />
        <rect x={380} y={-280} width={30} height={500} rx={12} fill="#8a3a1e" stroke={INK} strokeWidth={5} />
        <text x={0} y={-60} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={150} fill={P.crimson}>宣戰</text>
        <text x={0} y={110} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK}>THE THRONE DECLARES WAR</text>
      </g>
      {Array.from({ length: 8 }, (_, i) => <Flag key={i} x={160 + i * 190} y={1040} k={["uk", "us", "fr", "de", "ru", "jp", "it", "at"][i]} s={0.44} sec={s + i} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 7)
export const p7: Shot[] = [
  { b: 137, kind: "draw", note: "Council: two moderates point at a big Boxer paper charm; a bullet hole punches through it; INVULNERABLE? 'IT CANNOT BE TRUSTED'", draw: notTrusted },
  { b: 138, kind: "draw", note: "Archive: Zaiyi, Prince Duan (Commons PD), framed; host", draw: duanPhoto, sfx: [[0.02, "archive"]] },
  { b: 139, kind: "draw", note: "Prince Duan leans over a desk with a yellow map of China, red dashed cut lines appear; Cixi on the throne listens; 'THEY MEAN TO CARVE UP CHINA' · '…AND PUSH YOU ASIDE'", draw: duanArgues },
  { b: 140, kind: "card", note: "Host card: the hardliners' logic — turn the army on the Boxers → lose millions of subjects → still be carved up", title: "THE HARDLINERS' LOGIC", host: "r", mood: "grumpy", body: { chain: ["army on the Boxers", "lose millions of subjects", "still carved up"] } },
  { b: 141, kind: "draw", note: "Prince Duan rides a big striped tiger, sword up; Boxers cheer on both sides; host; RIDE THE TIGER OF POPULAR RAGE", draw: tigerRide },
  { b: 142, kind: "close", note: "Host: two pieces of news blew away the last shred of moderation", heading: "TWO PIECES OF NEWS", mood: "surprised" },
  { b: 143, kind: "draw", note: "Archive: Japanese print of the allied fleets at Tianjin and Dagu (LoC/DPLA PD), framed; host", draw: daguPrint, sfx: [[0.02, "archive"]] },
  { b: 144, kind: "draw", note: "The Dagu Forts: gunboats fire (flashes), smoke over the fort; sailors storm it and the yellow flag comes down; THE GARRISON REFUSED — THE FORTS WERE STORMED", draw: daguBombard },
  { b: 145, kind: "card", note: "Host card: 17 JUNE — to the court, an act of war on Chinese soil", title: "THE DAGU FORTS", host: "r", mood: "grumpy", body: { num: "17 JUNE", caption: "TO THE COURT: AN ACT OF WAR ON CHINESE SOIL" } },
  { b: 146, kind: "draw", note: "Cixi reads a note on the throne; Prince Duan watches slyly, Ronglu frets; the claimed demands pop: POWER BACK TO THE EMPEROR · CHINA'S REVENUES · CHINA'S ARMIES; MOST LIKELY FORGED", draw: forgedNote, sfx: [[0.5, "card"], [0.6, "card"], [0.7, "card"]] },
  { b: 147, kind: "close", note: "Host: whether she believed or saw no exit, Cixi made her gamble", heading: "THE GAMBLE", mood: "grumpy" },
  { b: 148, kind: "draw", note: "19 June: a Qing messenger brings a scroll to a legation; MacDonald throws up a hand; 24 HOURS · LEAVE BEIJING FOR TIANJIN pops", draw: ultimatum, sfx: [[0.6, "card"]] },
  { b: 149, kind: "draw", note: "The ministers and a legation wife stare at the message on a desk in terror; 80 MILES THROUGH BOXER COUNTRY?", draw: terror },
  { b: 151, kind: "draw", note: "Archive: Baron Clemens von Ketteler (Commons PD), framed; host", draw: kettelerPhoto, sfx: [[0.02, "archive"]] },
  { b: 152, kind: "draw", note: "Hatamen Street, 20 June: Ketteler's sedan chair carried along under the city wall, his interpreter walking behind; a Manchu bannerman steps up and raises his rifle — a muzzle flash (nothing graphic); A BANNERMAN OF THE TIGER AND DIVINE CORPS", draw: hatamen },
  { b: 154, kind: "draw", note: "A clock at 4 PM; legation behind sandbags; British and US guards raise rifles as the first shots flash from outside; THE DEADLINE EXPIRES", draw: fourPm },
  { b: 155, kind: "card", note: "Host card: 55 DAYS — the siege had begun", title: "20 JUNE 1900", host: "r", mood: "surprised", body: { num: "55 DAYS", caption: "THE SIEGE OF THE LEGATIONS HAD BEGUN" } },
  { b: 156, kind: "draw", note: "21 June: a yellow imperial scroll unrolls — 宣戰 THE THRONE DECLARES WAR; eight flags along the bottom; host; WAR ON ALL THE POWERS AT ONCE", draw: warEdict },
  { b: 157, kind: "card", note: "Host card: the edict, paraphrased — announced in tears at the ancestral shrines; better to fight than cling to life in disgrace", title: "THE WAR EDICT · PARAPHRASED", host: "r", mood: "grumpy", body: { list: ["announced in tears at the ancestral shrines", "better to fight than cling to life in disgrace"] } },
  { b: 158, kind: "close", note: "Host: the twist that most popular histories skip", heading: "THE TWIST MOST HISTORIES SKIP", mood: "smug" },
];

void PL; void Flag; void Ironclad;
