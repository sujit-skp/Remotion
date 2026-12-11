// Part 5 (10:00–12:30): the end of chapter 2 (b81–b88: the Han story, the regents, the two seals) + chapter 3 "Eight
// regents, two seals, one coup" to b103 (Cixi wins Ci'an over). Host: Narrator, two closes, the names card.

import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  CJK, Desk, Edict, Fig, INK, Interior, Memorials, Narrator, SealMark, SealStone, Stage, Tag, Throne, Pavilion, Lake, Tree, Sky, Paving,
  Chip, lerp, look, osc, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b81–b82: Sushun whispers the Han precedent; the emperor refuses
const whisper = (c: Ctx) => {
  const s = c.sec;
  const no = ramp(c.abs, wf(82, "could"), 0.6);
  const bub = ramp(c.abs, wf(81, "precedent") - 0.5, 0.6) * (1 - no);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={700} y={1035} text="ACCORDING TO ONE LATER STORY" o={ramp(c.abs, c.from + 0.3)} size={24} dark={false} />
      <Tag x={1300} y={150} text="HE COULD NOT DO IT" o={no} size={28} />
    </>}>
      <Interior dim={0.15} />
      <rect x={760} y={760} width={560} height={150} rx={10} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <Fig x={1000} y={900} scale={0.66} {...look("xianfeng")} pose="sit" facing={-1} lean={-6} mood={no > 0.5 ? "angry" : "worried"} rightArm={lerp(20, 110, no)} nod={no * osc(s, 0.5, -10, 10)} />
      <Fig x={lerp(640, 600, no)} y={990} scale={0.68} {...look("sushun")} facing={1} lean={lerp(12, 4, no)} rightArm={osc(s, 1.2, 50, 80)} mood="sly" />
      {bub > 0 && (
        <g opacity={bub} transform="translate(420 330)">
          <ellipse rx={300} ry={190} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
          <circle cx={170} cy={210} r={22} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
          <text x={0} y={-110} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>THE HAN PRECEDENT</text>
          <text x={0} y={-70} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={22} fill="#6b5536">Emperor Wu removed his heir's mother</text>
          <Fig x={-90} y={150} scale={0.38} outfit="king" coat="#2a2a3a" trim={P.gold} hat="crown" mood="stern" rightArm={80} />
          <g opacity={0.35}><Fig x={100} y={150} scale={0.38} {...look("lan")} coat="#9a9aa0" mood="worried" /></g>
        </g>
      )}
      <Fig x={1650} y={990} scale={0.56} {...look("yi")} facing={-1} holdR="none" lean={8} look={-0.8} mood="worried" />
      <Fig x={1780} y={990} scale={0.42} {...look("tongzhiChild")} facing={-1} leftArm={60} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b83: a "constitutional cage" closes around her
const cage = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(83, "cage") - 1.2, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={760} y={150} text="DEATHBED · AUGUST 1861" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Interior dim={0.1} />
      <Fig x={760} y={960} scale={0.72} {...look("yi")} holdR="none" leftArm={osc(s, 2, 30, 60)} mood="stern" look={osc(s, 3, -0.6, 0.6)} />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 520 + i * 60;
        const y0 = lerp(-400, 330, k);
        return <rect key={i} x={x - 12} y={y0} width={24} height={660} rx={8} fill="#f7ecc8" stroke={INK} strokeWidth={4} />;
      })}
      <path d={`M 480 ${lerp(-420, 330, k)} Q 760 ${lerp(-620, 130, k)} 1040 ${lerp(-420, 330, k)}`} fill="none" stroke={P.gold} strokeWidth={16} />
      <rect x={460} y={lerp(240, 980, k)} width={600} height={30} rx={8} fill={P.gold} stroke={INK} strokeWidth={4} opacity={k} />
      <Tag x={760} y={lerp(200, 300, k)} text="A CONSTITUTIONAL CAGE" o={ramp(c.abs, wf(83, "constitutional"))} size={28} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b84–b85: the boy emperor and the eight regents; two empty seats
const board = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={420} y={150} text="TONGZHI · AGED FIVE" o={ramp(c.abs, wf(84, "Tongzhi"))} size={26} />
      <Tag x={1180} y={150} text="8 REGENTS · LED BY SUSHUN" o={ramp(c.abs, wf(84, "eight"))} size={26} />
    </>}>
      <Interior />
      <Throne x={300} y={900} s={0.62} />
      <Fig x={300} y={760} scale={0.5} {...look("tongzhiChild")} pose="sit" leftArm={osc(s, 2, 20, 50)} />
      <rect x={640} y={760} width={1260} height={40} rx={8} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => (
        <Fig key={i} x={700 + i * 150} y={760} scale={0.44} {...look(i === 3 ? "sushun" : i < 3 ? "regent" : "minister")} holdR={i % 2 ? "brush" : "scroll"} rightArm={osc(s, 1.4 + i * 0.1, 50, 90)} nod={6} />
      ))}
      {[["PRINCE GONG", wf(85, "Prince")], ["THE BOY'S MOTHER", wf(85, "mother")]].map(([label, t], i) => {
        const k = ramp(c.abs, t as number, 0.4);
        const x = 900 + i * 520;
        return (
          <g key={label as string} opacity={k}>
            <rect x={x - 70} y={880} width={140} height={20} fill="#7a4a22" stroke={INK} strokeWidth={4} />
            <rect x={x - 70} y={820} width={20} height={160} fill="#7a4a22" stroke={INK} strokeWidth={4} />
            <rect x={x - 60} y={900} width={16} height={80} fill="#7a4a22" stroke={INK} strokeWidth={3} />
            <rect x={x + 44} y={900} width={16} height={80} fill="#7a4a22" stroke={INK} strokeWidth={3} />
            <g stroke={P.crimson} strokeWidth={14} strokeLinecap="round"><line x1={x - 60} y1={830} x2={x + 60} y2={960} /><line x1={x + 60} y1={830} x2={x - 60} y2={960} /></g>
            <Tag x={x} y={1040} text={`NO SEAT: ${label}`} size={20} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b86 + b88: two small carved seals — the sharpest legal weapon
const seals = (c: Ctx, o: { weapon?: boolean }) => {
  const s = c.sec;
  const glow = 0.6 + 0.4 * Math.sin(s * 2.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 520]} over={o.weapon ? <Tag x={960} y={1035} text="THE SHARPEST LEGAL WEAPON IN THE EMPIRE" o={ramp(c.abs, wf(88, "sharpest"))} size={28} /> : <Tag x={960} y={1035} text="TWO SMALL CARVED SEALS" o={ramp(c.abs, wf(86, "seals") - 0.6)} size={28} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a1e18" />
      <circle cx={960} cy={560} r={520} fill="url(#cxGlow)" opacity={0.5 * glow} />
      <ellipse cx={960} cy={760} rx={520} ry={90} fill="#c0392b" stroke={INK} strokeWidth={6} />
      <SealStone x={o.weapon ? 760 : 760} y={760} s={1.6} text="御賞" knob="#5fae7a" />
      {!o.weapon && <SealStone x={1160} y={760} s={1.6} text="同道堂" knob="#c9a24a" />}
      {o.weapon && (
        <g>
          <Fig x={1300} y={1000} scale={0.72} {...look("yi")} facing={-1} holdR="seal" rightArm={lerp(30, 120, ramp(c.abs, wf(88, "handed"), 0.8))} mood="smug" />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b90: the regents rule in the boy's name
const regentsRule = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="ON PAPER: THE EIGHT REGENTS RULE" o={ramp(c.abs, c.from + 0.4)} size={28} />}>
      <Interior />
      <Throne x={1500} y={900} s={0.62} />
      <Fig x={1500} y={760} scale={0.5} {...look("tongzhiChild")} pose="sit" leftArm={osc(s, 2, 20, 50)} />
      <Desk x={760} y={960} w={560} />
      <Memorials x={620} y={800} n={6} />
      <Fig x={900} y={990} scale={0.68} {...look("sushun")} facing={1} holdR="brush" rightArm={osc(s, 0.8, 70, 100)} nod={10} />
      <Fig x={lerp(200, 520, (s % 3) / 3)} y={990} scale={0.56} {...look("eunuch")} holdR="papers" rightArm={60} walk={s * 6} facing={1} />
      <Fig x={1150} y={990} scale={0.56} {...look("regent")} facing={-1} holdR="scroll" rightArm={osc(s, 1.5, 40, 80)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b91: a decree needs a seal at its start and its end
const twoStamps = (c: Ctx) => {
  const k1 = ramp(c.abs, wf(91, "beginning") - 0.2, 0.25);
  const k2 = ramp(c.abs, wf(91, "end") - 0.2, 0.25);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={150} text="NO SEALS · NO LAW" o={ramp(c.abs, wf(91, "law"))} size={30} />
      <Narrator c={c} mood="happy" point={95} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#4a2a22" />
      <Edict x={760} y={560} w={1100} h={480} lines={8} title="A DECREE OF THE EIGHT REGENTS" />
      <SealMark x={330} y={420} s={1.2} text="御賞" k={k1} />
      <SealMark x={1190} y={720} s={1.2} text="同道堂" k={k2} />
      <Tag x={330} y={880} text="START" o={k1} size={24} dark={false} />
      <Tag x={1190} y={880} text="END" o={k2} size={24} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b92–b93: who holds which seal
const holders = (c: Ctx) => {
  const s = c.sec;
  const kL = ramp(c.abs, wf(92, "Yushang") - 0.3, 0.5);
  const kR = ramp(c.abs, wf(93, "Tongdaotang") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.02}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <g opacity={0.25 + 0.75 * kL}>
        <rect x={110} y={130} width={760} height={830} rx={20} fill="#e6f2e8" stroke={INK} strokeWidth={6} />
        <text x={490} y={210} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>YUSHANG 御賞</text>
        <text x={490} y={256} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={28} fill="#6b5536">"Imperial Bestowal"</text>
        <SealStone x={300} y={560} s={1.1} text="御賞" knob="#5fae7a" />
        <Fig x={600} y={900} scale={0.66} {...look("cian")} holdL="none" facing={-1} leftArm={osc(s, 2, 30, 60)} />
        <Tag x={490} y={930} text="EMPRESS DOWAGER CI'AN" size={22} />
      </g>
      <g opacity={0.25 + 0.75 * kR}>
        <rect x={1050} y={130} width={760} height={830} rx={20} fill="#fff1d0" stroke={INK} strokeWidth={6} />
        <text x={1430} y={210} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>TONGDAOTANG 同道堂</text>
        <text x={1430} y={256} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={28} fill="#6b5536">"Hall of Shared Principles"</text>
        <SealStone x={1230} y={560} s={1.1} text="同道堂" knob="#c9a24a" />
        <Fig x={1520} y={900} scale={0.66} {...look("cixi")} holdR="none" facing={-1} rightArm={osc(s, 2.2, 30, 60)} mood="smug" />
        <Fig x={1680} y={900} scale={0.42} {...look("tongzhiChild")} facing={-1} />
        <Tag x={1430} y={930} text="THE BOY'S MOTHER · NOW CIXI" o={ramp(c.abs, wf(93, "mother"))} size={22} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b95: Sushun expects the widows to stamp anything
const rubberStamp = (c: Ctx) => {
  const s = c.sec;
  const pile = Math.min(8, 2 + Math.floor(s * 1.2));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text={'"JUST STAMP IT"'} o={ramp(c.abs, wf(95, "stamp"))} size={30} dark={false} />}>
      <Interior />
      <Desk x={1100} y={960} w={520} />
      <Memorials x={1000} y={800} n={pile} />
      <Memorials x={1200} y={800} n={Math.max(1, pile - 2)} />
      <Fig x={1450} y={990} scale={0.6} {...look("cian")} facing={-1} mood="worried" />
      <Fig x={1650} y={990} scale={0.6} {...look("cixi")} holdR="none" facing={-1} mood="stern" />
      <Fig x={560} y={990} scale={0.68} {...look("sushun")} facing={1} rightArm={osc(s, 1, 80, 120)} mood="smug" />
      <Fig x={lerp(60, 400, (s % 3.5) / 3.5)} y={990} scale={0.52} {...look("eunuch")} holdR="book" rightArm={110} walk={s * 6} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b97–b98: the widows refuse to stamp what they haven't read
const refuse = (c: Ctx) => {
  const s = c.sec;
  const push = ramp(c.abs, wf(98, "refused"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="REHE · AUTUMN 1861" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="NOT REVIEWED — NOT STAMPED" o={push} size={28} />
    </>}>
      <Interior />
      <Desk x={960} y={960} w={480} />
      <g transform={`translate(${lerp(1000, 760, push)} 760)`}><Edict x={0} y={0} w={260} h={110} lines={3} /></g>
      <Fig x={1300} y={990} scale={0.66} {...look("cian")} facing={-1} leftArm={lerp(40, 100, push)} nod={push * osc(s, 0.6, -8, 8)} />
      <Fig x={1520} y={990} scale={0.66} {...look("cixi")} facing={-1} holdR="seal" rightArm={lerp(60, 150, push)} mood="stern" />
      <Fig x={560} y={990} scale={0.62} {...look("regent")} facing={1} rightArm={osc(s, 1, 60, 100)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b99–b100: Sushun snaps; Cixi studies the board
const goBoard = (c: Ctx) => {
  const s = c.sec;
  const placed = Math.min(9, Math.floor((c.abs - c.from) * 1.2));
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1200, 640]} over={<Tag x={1200} y={150} text="SHE STUDIED THE BOARD" o={ramp(c.abs, wf(100, "studied"))} size={30} />}>
      <Interior />
      <Fig x={420} y={990} scale={0.7} {...look("sushun")} facing={1} mood="angry" rightArm={osc(s, 0.5, 90, 140)} lean={10} />
      <g transform="translate(1200 760)" stroke={INK} strokeWidth={4}>
        <path d="M -260 0 L 260 0 L 200 -120 L -200 -120 Z" fill="#d8a24a" strokeWidth={5} />
        {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1={-230 + i * 10} y1={-15 - i * 15} x2={230 - i * 10} y2={-15 - i * 15} strokeWidth={2} />)}
        {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={-240 + i * 60} y1={-6} x2={-190 + i * 47} y2={-114} strokeWidth={2} />)}
        {Array.from({ length: placed }, (_, i) => <ellipse key={i} cx={-170 + ((i * 97) % 340)} cy={-30 - ((i * 37) % 80)} rx={13} ry={8} fill={i % 2 ? "#fbfaf6" : "#1d1712"} strokeWidth={2.5} />)}
        <rect x={-200} y={0} width={30} height={120} fill="#7a4a22" />
        <rect x={170} y={0} width={30} height={120} fill="#7a4a22" />
      </g>
      <rect x={1490} y={895} width={150} height={65} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
      <Fig x={1560} y={960} scale={0.68} {...look("cixi")} holdR="none" pose="sit" facing={-1} rightArm={osc(s, 2.4, 70, 100)} nod={10} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b102–b103: Cixi wins Ci'an over in the garden
const garden = (c: Ctx) => {
  const s = c.sec;
  const bow = ramp(c.abs, wf(103, "deferring") - 0.5, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="CI'AN: OFFENDED · FRIGHTENED" o={ramp(c.abs, wf(102, "offended"))} size={26} />
      <Tag x={760} y={1035} text="CIXI WINS HER OVER" o={ramp(c.abs, wf(103, "won"))} size={28} />
    </>}>
      <Sky />
      <Lake y={720} sec={s} h={180} />
      <Pavilion x={1500} y={720} s={0.6} />
      <Tree x={200} y={760} s={1} c="#5aa04a" />
      <Paving y={880} />
      <Fig x={800} y={1000} scale={0.68} {...look("cian")} facing={1} mood={bow > 0.5 ? "calm" : "worried"} nod={bow * 8} leftArm={40} />
      <Fig x={1180} y={1000} scale={0.68} {...look("cixi")} holdR="none" facing={-1} lean={bow * 8} rightArm={lerp(20, 100, bow)} leftArm={lerp(20, 90, bow)} mood="calm" />
    </Stage>
  );
};

export const p5: Shot[] = [
  { b: 81, kind: "draw", note: "Sickroom: Sushun leans to the emperor's ear; a thought bubble THE HAN PRECEDENT (Emperor Wu removed his heir's mother, figure fading, no violence); Yi and the boy at the door; at b82 he refuses: HE COULD NOT DO IT", draw: whisper },
  { b: 83, kind: "draw", note: "Bars of edict paper and a gold frame drop round Consort Yi: A CONSTITUTIONAL CAGE; DEATHBED · AUGUST 1861; host", draw: cage },
  { b: 84, kind: "draw", note: "The five-year-old Tongzhi on a throne; eight regents write at a long table (Sushun in the middle); two empty chairs crossed out: NO SEAT: PRINCE GONG / THE BOY'S MOTHER", draw: board },
  { b: 86, kind: "draw", note: "Two carved seals 御賞 and 同道堂 glow on a red cushion: TWO SMALL CARVED SEALS", draw: (c) => seals(c, {}) },
  { b: 87, kind: "close", note: "Host: it was meant as a polite check and balance", heading: "A POLITE CHECK AND BALANCE", mood: "smug" },
  { b: 88, kind: "draw", note: "Yi lifts the 同道堂 seal; the 御賞 seal glows on the cushion; THE SHARPEST LEGAL WEAPON IN THE EMPIRE", draw: (c) => seals(c, { weapon: true }) },
  { b: 89, kind: "text", note: "Candle card: 22 August 1861 — the Xianfeng Emperor dies, aged 30 (told, not shown)", lines: ["22 August 1861", "The Xianfeng Emperor dies, aged thirty"] },
  { b: 90, kind: "draw", note: "Sushun writes decrees at a desk piled with memorials, a regent reads, a eunuch runs papers; the boy emperor on the throne; ON PAPER: THE EIGHT REGENTS RULE", draw: regentsRule },
  { b: 91, kind: "draw", note: "A decree of the eight regents unrolls; a red 御賞 seal lands at its START and 同道堂 at its END: NO SEALS · NO LAW; host", draw: twoStamps, sfx: [[0.45, "pin"], [0.85, "pin"]] },
  { b: 92, kind: "draw", note: "Two panels: YUSHANG 御賞 'Imperial Bestowal' — Empress Dowager Ci'an | TONGDAOTANG 同道堂 'Hall of Shared Principles' — the boy's mother, now Cixi, with the boy", draw: holders },
  { b: 94, kind: "card", note: "Host card: their new names — Ci'an 慈安 'Motherly and Tranquil', Cixi 慈禧 'Motherly and Auspicious'", title: "TWO NEW NAMES", host: "r", mood: "happy", body: { vs: [{ h: "CI'AN 慈安", lines: ["Motherly", "and Tranquil"], c: "#5fae7a" }, { h: "CIXI 慈禧", lines: ["Motherly", "and Auspicious"], c: "#a8761a" }] } },
  { b: 95, kind: "draw", note: "Sushun waves at a growing pile of decrees on the widows' desk, a eunuch brings more; \"JUST STAMP IT\"", draw: rubberStamp },
  { b: 96, kind: "close", note: "Host: it was the worst miscalculation of his life", heading: "THE WORST MISCALCULATION OF HIS LIFE", mood: "smug" },
  { b: 97, kind: "draw", note: "Rehe, autumn 1861: the widows push a decree back across the desk, Cixi holds the seal away; a regent fumes; NOT REVIEWED — NOT STAMPED", draw: refuse },
  { b: 99, kind: "draw", note: "Sushun shouts and jabs a finger; Cixi, seated calmly, places stones on a weiqi board; SHE STUDIED THE BOARD", draw: goBoard },
  { b: 101, kind: "close", note: "Host: she identified two fatal cracks in Sushun's coalition", heading: "TWO FATAL CRACKS", mood: "happy" },
  { b: 102, kind: "draw", note: "A lakeside garden: Ci'an, worried; Cixi bows and defers to her; CI'AN: OFFENDED · FRIGHTENED → CIXI WINS HER OVER", draw: garden },
];

void CJK; void Memorials;
