// Part 8 (17:30–20:00): chapter 4 — b150 (arsenals and shipyards) to b172 (Tongzhi's wedding choice).
// Host: two closes, the balance scale, the China-vs-Japan card.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Chip, Curtain, Edict, Fig, INK, Interior, Ironclad, Narrator, PalaceWall, Paving, SealMark, Sky, Smoke, Stage, Tag, Throne, Pine, Cloud,
  lerp, look, osc, ramp, wf,
} from "../draw";

const CONSERVATIVE = { ...look("minister"), coat: "#7a1e1e", beard: "droopy" as const, beardColor: "#4a4440", mood: "angry" as const };
const MODERNIZER = { outfit: "gown" as const, coat: "#2f5a9a", trim: P.gold, hat: "skullcap" as const, hair: "queue" as const, beard: "moustache" as const, mood: "happy" as const };
const WORKER = { outfit: "peasant" as const, coat: "#4f6a8a", trim: "#3a2a1c", hair: "queue" as const, mood: "calm" as const };

// ---------------------------------------------------------------- b150: the Taiping crushed; arsenals, shipyards, mines, telegraphs
const Factory: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <rect x={-160} y={-200} width={320} height={200} fill="#b85a3a" />
    <path d="M -160 -200 L -100 -260 L -40 -200 L 20 -260 L 80 -200 L 140 -260 L 160 -200 Z" fill="#8a3a2a" />
    <rect x={100} y={-380} width={40} height={180} fill="#6a3a2a" />
    {[-110, -40, 30].map((xx) => <rect key={xx} x={xx} y={-140} width={46} height={60} fill="#ffe08a" />)}
    <Smoke x={120} y={-380} s={0.5} sec={sec} c="#7a7270" />
  </g>
);
const industry = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string, number, number][] = [
    ["JIANGNAN ARSENAL", "Jiangnan", 330, 170],
    ["FUZHOU SHIPYARD", "Fuzhou", 960, 170],
    ["MINES", "mines", 1500, 170],
    ["TELEGRAPHS", "telegraphs", 1500, 250],
    ["STEAMSHIPS", "steamship", 960, 250],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} pan={[-60, 0]} over={<Chip text="1864 · THE TAIPING CRUSHED" o={ramp(c.abs, wf(150, "crushed"))} />}>
      <Sky />
      <Cloud x={700} y={110} />
      <rect x={-60} y={760} width={2160} height={420} fill="#b9a26a" stroke={INK} strokeWidth={5} />
      <rect x={760} y={820} width={600} height={360} fill="#5fa8cf" stroke={INK} strokeWidth={5} />
      <Factory x={330} y={780} s={1} sec={s} />
      <Ironclad x={1060} y={880} s={0.5} sec={s} flag="qing" smoke={0.6} />
      {[1500, 1680, 1860].map((x) => (
        <g key={x} stroke={INK} strokeWidth={4}>
          <rect x={x - 8} y={420} width={16} height={360} fill="#7a4a22" />
          <rect x={x - 50} y={440} width={100} height={12} fill="#7a4a22" />
        </g>
      ))}
      <path d="M 1500 446 Q 1590 476 1680 446 Q 1770 476 1860 446" fill="none" stroke={INK} strokeWidth={3} />
      <Fig x={620} y={990} scale={0.54} {...WORKER} holdR="hammer" rightArm={osc(s, 0.6, 60, 150)} lean={osc(s, 0.6, 0, 12)} />
      <Fig x={1600} y={990} scale={0.54} {...WORKER} coat="#6a5a3a" holdR="pickaxe" rightArm={osc(s, 0.8, 70, 160)} lean={osc(s, 0.8, 0, 12)} />
      {items.map(([t, w, x, y]) => <Tag key={t} x={x} y={y} text={t} o={ramp(c.abs, wf(150, w))} size={24} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b152–b154: a keeper of balance
const balance = (c: Ctx) => {
  const s = c.sec;
  const tilt = osc(s, 3.2, -10, 10);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={140} text="NOT A REFORMER · NOT A REACTIONARY" o={ramp(c.abs, wf(153, "reformer"))} size={26} />
      <Tag x={760} y={1035} text="A KEEPER OF BALANCE" o={ramp(c.abs, wf(154, "balance"))} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <path d="M 700 960 L 820 960 L 780 520 L 740 520 Z" fill="#8a6a3a" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${tilt} 760 520)`}>
        <rect x={260} y={505} width={1000} height={30} rx={10} fill="#c9a24a" stroke={INK} strokeWidth={6} />
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${760 + sd * 460} 520) rotate(${-tilt})`}>
            <line x1={-90} y1={160} x2={0} y2={0} stroke={INK} strokeWidth={4} />
            <line x1={90} y1={160} x2={0} y2={0} stroke={INK} strokeWidth={4} />
            <path d="M -120 160 L 120 160 Q 100 220 0 220 Q -100 220 -120 160 Z" fill="#d8b86a" stroke={INK} strokeWidth={5} />
            <text x={0} y={205} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>{sd < 0 ? "REFORM" : "REACTION"}</text>
            <Fig x={0} y={160} scale={0.38} {...(sd < 0 ? MODERNIZER : CONSERVATIVE)} rightArm={osc(s, 1.4, 60, 120)} />
          </g>
        ))}
        <Fig x={760} y={505} scale={0.48} {...look("cixi")} holdR="none" pose="sit" leftArm={osc(s, 3.2, 60, 100)} rightArm={osc(s, 3.2, 100, 60)} mood="smug" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b155: whoever grew too powerful — she clipped his wings
const wings = (c: Ctx) => {
  const s = c.sec;
  const grow = Math.min(1, s / 1.8);
  const cut = ramp(c.abs, wf(155, "clipped"), 0.4);
  const sc = lerp(0.55, 0.85, grow) * lerp(1, 0.7, cut);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={150} text="SHE CLIPPED HIS WINGS" o={cut} size={32} />}>
      <Interior />
      <g transform={`translate(0 ${cut * 30})`}>
        {[-1, 1].map((sd) => (
          <path key={sd} d={`M ${760 + sd * 50} ${980 - 300 * sc} q ${sd * 260 * sc} ${-140 * sc} ${sd * 300 * sc} ${60 * sc} q ${-sd * 80 * sc} ${-10 * sc} ${-sd * 120 * sc} ${60 * sc} q ${-sd * 40 * sc} ${-20 * sc} ${-sd * 180 * sc} ${10 * sc} Z`}
            fill="#f7ecc8" stroke={INK} strokeWidth={5} opacity={1 - cut} />
        ))}
        <Fig x={760} y={990} scale={sc} {...look("minister")} mood={cut > 0.5 ? "worried" : "smug"} leftArm={lerp(150, 14, cut)} rightArm={lerp(150, 14, cut)} />
      </g>
      <Fig x={1320} y={990} scale={0.66} {...look("cixi")} holdR="none" facing={-1} rightArm={lerp(60, 110, cut)} mood="stern" />
      {cut > 0 && cut < 1 && <g transform="translate(1000 640)" stroke={INK} strokeWidth={5}><path d="M -40 -40 L 40 40 M 40 -40 L -40 40" stroke="#9aa8b2" strokeWidth={10} /><circle cx={-50} cy={50} r={18} fill="none" /><circle cx={50} cy={50} r={18} fill="none" /></g>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b156–b159: 1865 — Prince Gong stripped, weeping, half restored
const gong1865 = (c: Ctx) => {
  const s = c.sec;
  const strip = ramp(c.abs, wf(157, "stripped"), 0.4);
  const back = ramp(c.abs, wf(158, "back"), 0.5);
  const weep = ramp(c.abs, wf(158, "wept") - 0.3, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1865" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1000} y={150} text={back > 0.5 ? "MOST POSTS BACK — NEVER PRINCE-REGENT AGAIN" : "STRIPPED OF ALL HIS POSTS"} o={Math.max(strip, back)} size={24} />
    </>}>
      <Interior />
      <Throne x={1450} y={960} s={0.7} screen={false} />
      <Fig x={1450} y={880} scale={0.58} {...look("cixi")} holdR="none" pose="sit" facing={-1} rightArm={osc(s, 2, 50, 100)} mood="stern" />
      <Edict x={760} y={420} w={520} h={260} lines={5} title="EDICT · 1865" />
      <SealMark x={900} y={470} s={0.9} text="革職" k={strip * (1 - back)} />
      {back > 0 && <SealMark x={900} y={470} s={0.9} text="復職" k={back} />}
      <Fig x={760} y={1000} scale={0.7} {...look("gong")} pose={weep > 0.3 ? "kneel" : "stand"} facing={1} hat={strip > 0.5 ? "none" : "official"} hair="queue" mood="worried" nod={weep * 14} lean={weep * 5} holdR="none" />
      {weep > 0 &&
        [0, 1].map((k) => {
          const u = (s * 1.4 + k * 0.5) % 1;
          return <ellipse key={k} cx={780 + k * 30} cy={800 + u * 80} rx={6} ry={9} fill="#7fc8f0" stroke={INK} strokeWidth={2} opacity={weep * (1 - u)} />;
        })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b160: she plays one side against the other — a conductor
const conductor = (c: Ctx) => {
  const s = c.sec;
  const side = Math.sin(s * 1.6);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={420} y={150} text="MANCHU PURISTS" size={24} />
      <Tag x={1500} y={150} text="HAN MODERNIZERS" size={24} dark={false} />
    </>}>
      <Interior />
      <rect x={830} y={820} width={260} height={100} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <Fig x={960} y={820} scale={0.66} {...look("cixi")} holdR="brush" rightArm={osc(s, 0.8, 90, 160)} leftArm={osc(s, 0.8, 140, 70)} mood="smug" />
      {[0, 1, 2].map((i) => (
        <Fig key={`c${i}`} x={240 + i * 170} y={990 - (i % 2) * 20} scale={0.52} {...CONSERVATIVE} facing={1} leftArm={side > 0 ? 150 : 20} rightArm={side > 0 ? 160 : 20} lean={side > 0 ? 0 : 12} mood={side > 0 ? "angry" : "calm"} />
      ))}
      {[0, 1, 2].map((i) => (
        <Fig key={`m${i}`} x={1340 + i * 170} y={990 - (i % 2) * 20} scale={0.52} {...MODERNIZER} facing={-1} holdR={i === 1 ? "book" : "papers"} rightArm={side < 0 ? 150 : 30} lean={side < 0 ? 0 : 12} mood={side < 0 ? "happy" : "calm"} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b161: railways past the graves — protests, then approval
const railway = (c: Ctx) => {
  const s = c.sec;
  const ok = ramp(c.abs, wf(161, "approved"), 0.5);
  const tx = lerp(-700, 2300, Math.max(0, Math.min(1, (c.abs - wf(161, "approved")) / 5)));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={150} text={'"THE RAILWAY DISTURBS THE GRAVES!"'} o={ramp(c.abs, wf(161, "graves"))} size={26} dark={false} />
      <Tag x={760} y={1035} text="IN TIME: APPROVED ANYWAY" o={ok} size={28} />
    </>}>
      <Sky />
      <path d="M -60 700 Q 400 600 900 680 Q 1400 760 1980 640 L 1980 1180 L -60 1180 Z" fill="#8ab86a" stroke={INK} strokeWidth={5} />
      {[300, 520, 1500].map((x) => <path key={x} d={`M ${x - 70} 760 Q ${x} 680 ${x + 70} 760 Z`} fill="#b9a26a" stroke={INK} strokeWidth={4} />)}
      <Pine x={1700} y={760} s={0.8} />
      <rect x={-60} y={820} width={2040} height={26} fill="#6a5a4a" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={i * 85 - 40} y={816} width={14} height={34} fill="#7a4a22" stroke={INK} strokeWidth={2} />)}
      <g transform={`translate(${tx} 0)`} stroke={INK} strokeWidth={5}>
        <rect x={-260} y={680} width={240} height={130} rx={10} fill="#3a3a40" />
        <rect x={-220} y={620} width={40} height={60} fill="#3a3a40" />
        <rect x={0} y={700} width={200} height={110} rx={8} fill="#b8322a" />
        {[-200, -60, 60, 160].map((x) => <circle key={x} cx={x} cy={815} r={26} fill="#2a2a2e" />)}
      </g>
      <Fig x={900} y={990} scale={0.62} {...CONSERVATIVE} facing={1} leftArm={osc(s, 0.6, 120, 170)} rightArm={osc(s, 0.6, 170, 120)} />
      <Fig x={1260} y={990} scale={0.62} {...look("cixi")} holdR="none" facing={-1} nod={ok * osc(s, 1.2, 0, 12)} rightArm={lerp(20, 90, ok)} mood={ok > 0.5 ? "smug" : "calm"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b162: structural reform? — she unleashes the conservatives
const shutDown = (c: Ctx) => {
  const s = c.sec;
  const push = ramp(c.abs, wf(162, "unleashed"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={150} text="LIMIT IMPERIAL POWER? — SHUT DOWN" o={ramp(c.abs, wf(162, "structural"))} size={28} />}>
      <Interior />
      <Fig x={lerp(1200, 1650, push)} y={990} scale={0.64} {...MODERNIZER} facing={-1} holdR="scroll" rightArm={lerp(120, 40, push)} mood={push > 0.5 ? "worried" : "happy"} lean={push * -10} />
      {[0, 1].map((i) => <Fig key={i} x={lerp(500 + i * 170, 900 + i * 200, push)} y={990} scale={0.6} {...CONSERVATIVE} facing={1} leftArm={lerp(20, 95, push)} rightArm={lerp(20, 95, push)} walk={push > 0 && push < 1 ? s * 6 + i : undefined} />)}
      <Fig x={260} y={990} scale={0.64} {...look("cixi")} holdR="none" facing={1} rightArm={lerp(20, 100, push)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b165: her son grows up
const growsUp = (c: Ctx) => {
  const s = c.sec;
  const g = Math.min(1, s / Math.max(1.5, c.dur - 0.3));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={150} text="HER SON GROWS UP" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <Sky />
      <PalaceWall y={430} h={380} />
      <Paving y={810} />
      <Fig x={760} y={1000} scale={lerp(0.46, 0.7, g)} {...look(g > 0.5 ? "tongzhi" : "tongzhiChild")} walk={s * 4} mood={g > 0.6 ? "angry" : "calm"} />
      <Fig x={1300} y={1000} scale={0.66} {...look("cixi")} holdR="none" facing={-1} leftArm={30} look={-0.6} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b166–b168: February 1873 — the curtain goes up; she steps back
const personalRule = (c: Ctx) => {
  const s = c.sec;
  const up = ramp(c.abs, wf(167, "came"), 1.4);
  const out = Math.min(1, Math.max(0, (c.abs - wf(168, "step")) / 2.5));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="FEBRUARY 1873 · PERSONAL RULE" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="AFTER 12 YEARS, SHE STEPS BACK" o={ramp(c.abs, wf(168, "twelve"))} size={26} />
    </>}>
      <Interior />
      <Curtain x0={380} x1={1140} y={150} h={600} sec={s} up={up} />
      <Throne x={760} y={940} s={0.9} />
      <Fig x={760} y={810} scale={0.56} {...look("tongzhi")} pose="sit" mood="smug" rightArm={osc(s, 2, 30, 70)} />
      {out < 1 && <g opacity={1 - Math.max(0, out - 0.6) / 0.4}><Fig x={lerp(1000, 1800, out)} y={990} scale={0.62} {...look("cixi")} holdR="none" facing={1} walk={out > 0 ? s * 4 : undefined} mood="stern" /></g>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b170–b172: the wedding contest — Tongzhi chooses Alute
const wedding = (c: Ctx) => {
  const s = c.sec;
  const pick = ramp(c.abs, wf(172, "chose"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={520} y={150} text="CI'AN'S CHOICE: LADY ALUTE" o={ramp(c.abs, wf(171, "Alute"))} size={24} />
      <Tag x={1340} y={150} text="CIXI'S CHOICE" o={ramp(c.abs, wf(171, "different"))} size={24} dark={false} />
      <Tag x={760} y={1035} text="A SLIGHT SHE DID NOT FORGET" o={ramp(c.abs, wf(172, "slight"))} size={26} />
    </>}>
      <Interior />
      <Fig x={360} y={990} scale={0.62} {...look("cian")} facing={1} leftArm={60} mood="calm" />
      <Fig x={620} y={990} scale={0.62} {...look("alute")} facing={1} mood={pick > 0.5 ? "happy" : "calm"} />
      <Fig x={1220} y={990} scale={0.62} {...look("lan")} coat="#f2b46a" hatColor="#e0567a" facing={-1} mood={pick > 0.5 ? "worried" : "calm"} />
      <Fig x={1480} y={990} scale={0.62} {...look("cixi")} holdR="none" facing={-1} mood={pick > 0.5 ? "angry" : "smug"} rightArm={30} />
      <Fig x={920} y={990} scale={0.66} {...look("tongzhi")} facing={-1} leftArm={lerp(20, 100, pick)} rightArm={osc(s, 1.6, 20, 40)} mood={pick > 0.5 ? "smug" : "angry"} />
    </Stage>
  );
};

export const p8: Shot[] = [
  { b: 150, kind: "draw", note: "1864: an industrial panorama — a smoking arsenal, a warship at the shipyard, telegraph poles, workers hammering and digging; JIANGNAN ARSENAL / FUZHOU SHIPYARD / MINES / TELEGRAPHS / STEAMSHIPS", draw: industry, sfx: [[0.3, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"], [0.9, "card"]] },
  { b: 151, kind: "close", note: "Host: so why did China fall so far behind Japan?", heading: "SO WHY DID CHINA FALL BEHIND JAPAN?", mood: "surprised" },
  { b: 152, kind: "draw", note: "A great balance: Cixi sits at the pivot; REFORM (a modernizer) on one pan, REACTION (a conservative) on the other; it tilts back and forth; A KEEPER OF BALANCE; host", draw: balance },
  { b: 155, kind: "draw", note: "A minister grows paper wings and swells; scissors snip; the wings fall and he shrinks; SHE CLIPPED HIS WINGS", draw: wings },
  { b: 156, kind: "draw", note: "1865: Cixi on the throne; an edict stamps 革職 (dismissed) — Prince Gong loses his hat, kneels and weeps; later 復職 (restored): MOST POSTS BACK — NEVER PRINCE-REGENT AGAIN", draw: gong1865, sfx: [[0.4, "pin"], [0.8, "pin"]] },
  { b: 160, kind: "draw", note: "Cixi conducts with a brush from a podium: Manchu purists on one side and Han modernizers on the other rise and sit in turn", draw: conductor },
  { b: 161, kind: "draw", note: "A railway past grave mounds; a conservative protests (\"THE RAILWAY DISTURBS THE GRAVES!\"); Cixi nods and a train rolls through: IN TIME: APPROVED ANYWAY", draw: railway },
  { b: 162, kind: "draw", note: "A modernizer offers a reform scroll; Cixi waves on two conservatives who push him out; LIMIT IMPERIAL POWER? — SHUT DOWN", draw: shutDown },
  { b: 163, kind: "card", note: "Host card: Qing China fragmented vs Meiji Japan centralized (from 1868)", title: "UPRIGHT — BUT DIVIDED", host: "r", mood: "grumpy", body: { vs: [{ h: "QING CHINA", lines: ["regional armies", "regional fleets", "court rivalries"], c: P.crimson }, { h: "MEIJI JAPAN · 1868–", lines: ["one tax system", "one army, one navy", "national schools"], c: P.royal }] } },
  { b: 165, kind: "draw", note: "The boy emperor walks along the palace wall and grows into a scowling teenager; Cixi watches; HER SON GROWS UP", draw: growsUp },
  { b: 166, kind: "draw", note: "February 1873: the teenage Tongzhi on the throne; the yellow silk curtain rolls up; Cixi walks away; AFTER 12 YEARS, SHE STEPS BACK", draw: personalRule },
  { b: 169, kind: "close", note: "Host: the transition went terribly wrong", heading: "IT WENT TERRIBLY WRONG", mood: "surprised" },
  { b: 170, kind: "draw", note: "The wedding contest: Ci'an with Lady Alute | Cixi with her own candidate; Tongzhi points to Alute; Cixi scowls; A SLIGHT SHE DID NOT FORGET", draw: wedding },
];

void React;
