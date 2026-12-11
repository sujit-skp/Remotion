// Part 9 (20:00–22:30): chapter 4 — b173 (Tongzhi's night outings) to b192 (alone behind the curtain). Deaths are told on
// text cards, never shown. Host: closes, the succession tree, two cards.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Chip, Curtain, Fig, INK, Interior, Narrator, Sedan, Sky, Stage, Tag, Throne, Desk, Edict,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const DISGUISE: Look = { outfit: "gown", coat: "#5a5a6a", trim: "#3a3a46", hat: "skullcap", hair: "queue", mood: "happy" };
const GOSSIP = (coat: string): Look => ({ outfit: "gown", coat, trim: "#3a2a1c", hat: "skullcap", hair: "queue", beard: "moustache", mood: "sly" });

// ---------------------------------------------------------------- b173: night outings (persistent rumours)
const Teahouse: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g stroke={INK} strokeWidth={5}>
    <rect x={x - 300} y={y - 300} width={600} height={300} fill="#8a4a2a" />
    <path d={`M ${x - 360} ${y - 290} L ${x - 300} ${y - 360} L ${x + 300} ${y - 360} L ${x + 360} ${y - 290} Z`} fill="#3a3a40" />
    {[-180, 0, 180].map((dx) => <rect key={dx} x={x + dx - 60} y={y - 240} width={120} height={140} fill="#ffd77a" />)}
    <rect x={x - 70} y={y - 120} width={140} height={120} fill="#2a1d14" />
    <rect x={x - 110} y={y - 352} width={220} height={44} rx={6} fill={P.crimson} />
    <text x={x} y={y - 320} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={30} fill={P.goldLight} stroke="none">茶館</text>
  </g>
);
const nightOut = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / c.dur);
  return (
    <Stage c={c} z0={1} z1={1.04} pan={[-60, 0]} over={<Tag x={760} y={150} text="ACCORDING TO PERSISTENT RUMORS" o={ramp(c.abs, c.from + 0.4)} size={26} dark={false} />}>
      <Sky id="cxNight" />
      <Teahouse x={1300} y={860} />
      {[300, 700, 1700].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={300} x2={x} y2={380} stroke={INK} strokeWidth={4} />
          <ellipse cx={x} cy={420} rx={34 + (i % 2) * 6} ry={44} fill="#e8442e" stroke={INK} strokeWidth={4} />
          <circle cx={x} cy={420} r={90} fill="url(#cxLamp)" />
        </g>
      ))}
      <rect x={-60} y={860} width={2160} height={320} fill="#4a4a52" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(-100, 1100, k)} y={1000} scale={0.62} {...look("tongzhi")} {...DISGUISE} walk={s * 5} look={0.5} />
      <Fig x={lerp(-300, 900, k)} y={1000} scale={0.56} {...look("eunuch")} holdR="lantern" rightArm={40} walk={s * 5 + 1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b174: smallpox, says the palace; whispers say otherwise
const illness = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Chip text="DECEMBER 1874" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={480} y={1035} text="THE PALACE: SMALLPOX" o={ramp(c.abs, wf(174, "smallpox"))} size={26} />
      <Tag x={1440} y={1035} text="THE WHISPERS: SYPHILIS" o={ramp(c.abs, wf(174, "syphilis"))} size={26} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#e8dcc0" />
      <rect x={960} y={-60} width={1020} height={1200} fill="#3a2a3a" />
      <rect x={957} y={-60} width={6} height={1200} fill={INK} />
      <Desk x={420} y={960} w={380} />
      <Edict x={420} y={540} w={420} h={260} lines={5} title="IMPERIAL NOTICE" />
      <Fig x={720} y={990} scale={0.64} {...look("doctor")} facing={-1} rightArm={osc(s, 1.6, 50, 90)} nod={osc(s, 1.6, 0, 10)} />
      <Fig x={220} y={990} scale={0.58} {...look("eunuch")} facing={1} holdR="papers" rightArm={60} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={1350} y={850} width={140} height={18} fill="#6a4a2a" />
        <rect x={1366} y={868} width={14} height={122} fill="#5a3a1a" />
        <rect x={1460} y={868} width={14} height={122} fill="#5a3a1a" />
        <rect x={1380} y={826} width={30} height={24} rx={6} fill="#fbfaf6" />
        <rect x={1430} y={826} width={30} height={24} rx={6} fill="#fbfaf6" />
      </g>
      <Fig x={1240} y={990} scale={0.62} {...GOSSIP("#5a3a2a")} facing={1} lean={osc(s, 2, 8, 12)} rightArm={osc(s, 1.4, 80, 110)} />
      <Fig x={1600} y={990} scale={0.62} {...GOSSIP("#2a4a5a")} facing={-1} lean={osc(s, 2, 8, 12, 1)} mood="surprised" leftArm={60} />
      <circle cx={1420} cy={560} r={70} fill="#fbfaf6" stroke={INK} strokeWidth={5} opacity={ramp(c.abs, wf(174, "whispers"))} />
      <text x={1420} y={590} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={80} fill={P.crimson} opacity={ramp(c.abs, wf(174, "whispers"))}>?</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b177–b181: the succession tree — down a generation, or sideways
const Node: React.FC<{ x: number; y: number; who: Parameters<typeof look>[0]; label: string; k?: number; sub?: string; dim?: boolean }> = ({ x, y, who, label, k = 1, sub, dim }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1, k)})`} opacity={dim ? 0.4 : 1}>
      <circle r={86} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
      <g transform="translate(0 96)"><Fig x={0} y={0} scale={0.34} {...look(who)} /></g>
      <rect x={-130} y={96} width={260} height={46} rx={8} fill={INK} />
      <text y={128} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={P.goldLight}>{label}</text>
      {sub && <text y={166} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={22} fill="#5a4a3a">{sub}</text>}
    </g>
  );
const tree = (c: Ctx, o: { stage: 0 | 1 }) => {
  const s = c.sec;
  const down = o.stage === 0 ? ramp(c.abs, wf(177, "next"), 0.6) : 1;
  const up = o.stage === 0 ? ramp(c.abs, wf(178, "kicked"), 0.8) : 0;
  const side = o.stage === 1 ? ramp(c.abs, wf(180, "Zaitian"), 0.8) : 0;
  const adopt = o.stage === 1 ? ramp(c.abs, wf(181, "adopted"), 0.8) : 0;
  return (
    <Stage c={c} z0={1} z1={1.02} over={<>
      {o.stage === 0 && <Tag x={760} y={1035} text="ANCESTRAL LAW: THE NEXT GENERATION DOWN" o={down} size={24} />}
      {o.stage === 1 && <Tag x={760} y={1035} text="ADOPTED AS XIANFENG'S SON — CIXI IS 'MOTHER' AGAIN" o={adopt} size={22} />}
      <Narrator c={c} mood={o.stage === 0 ? "grumpy" : "surprised"} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <line x1={600} y1={250} x2={600} y2={460} stroke={INK} strokeWidth={6} />
      <Node x={600} y={170} who="xianfeng" label="XIANFENG" />
      <Node x={600} y={540} who="tongzhi" label="TONGZHI · D. 1875" dim={o.stage === 1} />
      {down > 0 && (
        <g opacity={down}>
          <line x1={600} y1={626} x2={600} y2={780} stroke={INK} strokeWidth={6} strokeDasharray="14 10" />
          <circle cx={600} cy={860} r={70} fill="#efe4c8" stroke={INK} strokeWidth={5} strokeDasharray="12 8" />
          <text x={600} y={884} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={70} fill="#8a7a6a">?</text>
          {o.stage === 1 && <g stroke={P.crimson} strokeWidth={18} strokeLinecap="round"><line x1={540} y1={800} x2={660} y2={920} /><line x1={660} y1={800} x2={540} y2={920} /></g>}
        </g>
      )}
      {up > 0 && (
        <g transform={`translate(${lerp(1100, 1180, up)} ${lerp(700, 250, up)})`}>
          <rect x={-170} y={60} width={340} height={20} fill="#8a6a3a" stroke={INK} strokeWidth={4} />
          <Fig x={0} y={60} scale={0.4} {...look("cixi")} holdR="none" pose="sit" mood="worried" />
          <Tag x={0} y={130} text={'"GRAND EMPRESS DOWAGER"'} size={20} />
          <Tag x={0} y={190} text="POWERLESS" size={20} dark={false} />
        </g>
      )}
      {o.stage === 1 && (
        <g>
          <path d={`M 690 540 L ${lerp(690, 1010, side)} 540`} stroke={P.crimson} strokeWidth={10} />
          <Node x={1100} y={540} who="guangxuChild" label="ZAITIAN · AGED 3" k={side * 1.2} sub="Prince Chun + her sister Wanzhen" />
          {adopt > 0 && <path d={`M 690 200 Q 1100 200 1100 440`} fill="none" stroke={P.gold} strokeWidth={10} strokeDasharray="20 12" opacity={adopt} />}
        </g>
      )}
      {o.stage === 0 && up === 0 && <Fig x={1150} y={980} scale={0.62} {...look("cixi")} holdR="none" facing={-1} mood="stern" leftArm={osc(s, 2, 20, 50)} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b179: a freezing night of debate
const debate = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={760} y={150} text="ONE FREEZING NIGHT · JANUARY 1875" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <Interior dim={0.3} />
      <g stroke={INK} strokeWidth={5}>
        <path d="M 860 900 L 1060 900 L 1020 980 L 900 980 Z" fill="#5a5a60" />
        <circle cx={960} cy={880} r={110} fill="url(#cxLamp)" stroke="none" />
      </g>
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={[360, 560, 1400][i]} y={990} scale={0.6} {...look(i === 2 ? "chun" : i ? "gong" : "minister")} facing={i < 2 ? 1 : -1}
          rightArm={osc(s, 0.9 + i * 0.2, 60, 140)} leftArm={osc(s, 1.1 + i * 0.2, 20, 80)} mood="angry" />
      ))}
      <Fig x={1150} y={990} scale={0.7} {...look("cixi")} holdR="none" facing={-1} rightArm={osc(s, 2.2, 90, 110)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b182–b183: the toddler is carried off to the palace
const carried = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(4, c.dur - 2));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="ACCORDING TO ACCOUNTS OF THAT NIGHT" o={ramp(c.abs, c.from + 0.3)} size={24} dark={false} />
      <Tag x={760} y={1035} text="THE GUANGXU EMPEROR" o={ramp(c.abs, wf(183, "Guangxu"))} size={32} />
    </>}>
      <Sky id="cxNight" />
      {Array.from({ length: 30 }, (_, i) => {
        const u = (s * 0.25 + i / 30) % 1;
        return <circle key={i} cx={(i * 131 + s * 20) % 1960} cy={u * 1080} r={4} fill="#eef4ff" opacity={0.7} />;
      })}
      <g stroke={INK} strokeWidth={5}>
        <rect x={60} y={480} width={520} height={420} fill="#8a6a5a" />
        <path d="M 20 490 L 80 420 L 560 420 L 620 490 Z" fill="#3a3a40" />
        <rect x={250} y={640} width={150} height={260} fill="#ffd77a" />
      </g>
      <rect x={-60} y={900} width={2040} height={280} fill="#dfe6ee" stroke={INK} strokeWidth={5} />
      <Fig x={290} y={960} scale={0.5} {...look("chun")} facing={1} leftArm={100} mood="worried" />
      <Fig x={380} y={960} scale={0.5} {...look("lan")} coat="#8a6ab0" facing={1} rightArm={120} mood="worried" />
      <g transform={`translate(${lerp(560, 1250, k)} 0)`}>
        <g transform="translate(-88 850)">
          <Fig x={0} y={0} scale={0.3} {...look("guangxuChild")} mood="worried" leftArm={osc(s, 0.6, 100, 160)} />
          {[0, 1].map((t) => <ellipse key={t} cx={-14 + t * 28} cy={-90 + ((s * 2 + t) % 1) * 40} rx={4} ry={6} fill="#7fc8f0" />)}
        </g>
        <Fig x={0} y={1000} scale={0.62} {...look("eunuch")} walk={k < 1 ? s * 5 : undefined} leftArm={110} rightArm={110} />
        
      </g>
      <Sedan x={1600} y={960} s={0.66} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b186 + b191: the curtain goes back up — and later she is alone behind it
const curtainAgain = (c: Ctx, o: { alone?: boolean }) => {
  const s = c.sec;
  const down = o.alone ? 1 : ramp(c.abs, wf(186, "curtain") - 0.2, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 560]} over={o.alone ? <Tag x={760} y={1035} text="FOR THE FIRST TIME: COMPLETELY ALONE" o={ramp(c.abs, wf(191, "alone") - 0.6)} size={28} /> : undefined}>
      <Interior />
      <g opacity={0.75}>
        {!o.alone && <Fig x={620} y={700} scale={0.46} {...look("cian")} pose="sit" />}
        <Fig x={o.alone ? 760 : 900} y={700} scale={0.46} {...look("cixiOld")} pose="sit" rightArm={osc(s, 2, 40, 70)} />
      </g>
      <Curtain x0={420} x1={1100} y={210} h={560} sec={s} up={1 - down} />
      <Throne x={760} y={950} s={0.66} screen={false} />
      <Fig x={760} y={850} scale={0.4} {...look("guangxuChild")} pose="sit" mood="worried" leftArm={osc(s, 0.5, 14, 24)} />
      {o.alone && <Fig x={1400} y={990} scale={0.58} {...look("minister")} pose="kneel" facing={-1} nod={osc(s, 2.2, 0, 14)} lean={osc(s, 2.2, 0, 6)} holdR="papers" rightArm={60} />}
    </Stage>
  );
};

export const p9: Shot[] = [
  { b: 173, kind: "draw", note: "Night street with red lanterns and a teahouse 茶館; the teenage emperor in a plain gown slips along with a lantern-carrying eunuch; ACCORDING TO PERSISTENT RUMORS", draw: nightOut },
  { b: 174, kind: "draw", note: "December 1874, split: a physician by an IMPERIAL NOTICE — THE PALACE: SMALLPOX | two men whisper in a teahouse, a '?' — THE WHISPERS: SYPHILIS", draw: illness },
  { b: 175, kind: "text", note: "Candle card: 12 January 1875 — the Tongzhi Emperor dies, aged 18, with no heir (told, not shown)", lines: ["12 January 1875", "The Tongzhi Emperor dies, aged eighteen", "He leaves no heir"] },
  { b: 176, kind: "close", note: "Host: the most dangerous constitutional crisis of her career", heading: "HER MOST DANGEROUS CRISIS", mood: "surprised" },
  { b: 177, kind: "draw", note: "Family tree: Xianfeng → Tongzhi → a dotted '?' one generation down (ancestral law); Cixi is lifted onto a high shelf: \"GRAND EMPRESS DOWAGER\" — POWERLESS; host", draw: (c) => tree(c, { stage: 0 }) },
  { b: 179, kind: "draw", note: "A freezing night: princes argue round a brazier; Cixi stands firm; ONE FREEZING NIGHT · JANUARY 1875", draw: debate },
  { b: 180, kind: "draw", note: "Family tree: the downward '?' is crossed out; a red line jumps sideways to ZAITIAN, AGED 3 (son of Prince Chun and her sister Wanzhen); a gold dotted line adopts him to Xianfeng; host", draw: (c) => tree(c, { stage: 1 }) },
  { b: 182, kind: "draw", note: "Snowy night: the parents in a lit doorway; a eunuch carries the crying toddler to a yellow sedan; ACCORDING TO ACCOUNTS OF THAT NIGHT → THE GUANGXU EMPEROR", draw: carried },
  { b: 184, kind: "card", note: "Host card: Lady Alute dies two months later — official reason vs rumour", title: "LADY ALUTE · MARCH 1875", host: "r", mood: "grumpy", body: { vs: [{ h: "THE COURT SAID", lines: ["grief", "illness"], c: P.royal }, { h: "TEAHOUSES WHISPERED", lines: ["forced suicide", "(never proven)"], c: P.crimson }] } },
  { b: 186, kind: "draw", note: "The yellow silk curtain comes down again: the little Guangxu Emperor on the throne, Ci'an and Cixi behind the silk", draw: (c) => curtainAgain(c, {}) },
  { b: 187, kind: "text", note: "Candle card: April 1881 — Ci'an falls ill and dies that evening, aged 43 (told, not shown)", lines: ["April 1881", "Ci'an falls ill and dies that evening,", "aged forty-three"] },
  { b: 188, kind: "close", note: "Host: historians think a stroke; rumours of poisoned cakes lingered", heading: "A STROKE — OR POISONED CAKES?", mood: "smug" },
  { b: 189, kind: "card", note: "Host card: the arithmetic of 1881", title: "THE ARITHMETIC · 1881", host: "r", mood: "grumpy", body: { list: ["Prince Gong — humbled", "Tongzhi — dead", "Ci'an — dead", "the emperor — a boy of nine"] } },
  { b: 191, kind: "draw", note: "Cixi alone behind the yellow silk; the nine-year-old Guangxu trembles on the throne; a minister kowtows with papers; FOR THE FIRST TIME: COMPLETELY ALONE", draw: (c) => curtainAgain(c, { alone: true }) },
  { b: 192, kind: "close", note: "Host: she was about to walk into the controversy that still defines her name", heading: "THE CONTROVERSY THAT DEFINES HER", mood: "surprised" },
];

void React; void popIn;
