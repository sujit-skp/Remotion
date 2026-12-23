// Part 13 (30:00–32:30) = Nightingale at Uskudar, the first loan (1854), Dolmabahce (1856), default (1875), the Public Debt
// Administration (1881), the constitution and parliament (1876–78), Abdul Hamid II, the 1877–78 war, Berlin 1878,
// thirty years of personal rule, the carpenter sultan, the Hejaz Railway, the caliph, informers and Yildiz
// (chapter 14 "The sultan who trusted no one" opens at 31:16).
// Archive: Nightingale (lithograph after Henrietta Rae), Dolmabahce's gate (CC0), the Debt Administration's own 1887 map,
// Abdul Hamid II (W. & D. Downey), the Congress of Berlin relief in Budapest (CC BY-SA), the Hejaz Railway today (CC BY).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Fig, Moon, Narrator, Photo, Sky, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

const Coin: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cx={0} cy={0} rx={26} ry={26} fill={P.gold} stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={14} ry={14} fill="none" stroke="#c8901a" strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- b350: loan after loan
const loans = (c: Ctx) => {
  const s = c.sec;
  const n = 1 + (c.abs >= wf(350, "another") - 0.2 ? 1 : 0) + (c.abs >= wf(350, "another", 1) - 0.2 ? 1 : 0);
  const items: [string, number][] = [["RAILWAYS", wf(350, "Railways")], ["TELEGRAPHS", wf(350, "telegraphs")], ["WARSHIPS", wf(350, "warships")], ["PALACES", wf(350, "palaces")]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="THEN ANOTHER. AND ANOTHER." o={ramp(c.abs, wf(350, "another") - 0.3)} size={30} />
      <Tag x={960} y={1030} text="ALL ON BORROWED MONEY · HIGH INTEREST" o={ramp(c.abs, wf(350, "borrowed") - 0.3)} size={24} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e8dcc0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
      <rect x={760} y={760} width={420} height={30} fill="#6a4426" stroke={INK} strokeWidth={5} />
      <rect x={780} y={790} width={20} height={90} fill="#6a4426" />
      <rect x={1140} y={790} width={20} height={90} fill="#6a4426" />
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${880 + i * 70} ${740 - i * 8}) rotate(${-6 + i * 5}) scale(${popIn(c.abs, i === 0 ? c.from + 0.1 : wf(350, "another", i - 1) - 0.2)})`}>
          <rect x={-60} y={-40} width={120} height={60} fill="#fbfaf6" stroke={INK} strokeWidth={3} />
          <text x={0} y={-6} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={20} fill={P.crimson}>LOAN</text>
        </g>
      ))}
      <Fig x={560} y={1012} scale={0.56} {...look("banker")} holdR="papers" rightArm={osc(s, 1.6, 60, 90)} mood="smug" />
      <Fig x={1380} y={1012} scale={0.56} {...look("official")} facing={-1} holdR="none" rightArm={100} leftArm={osc(s, 1.2, 70, 100)} mood="worried" />
      {[0, 1, 2].map((i) => {
        const k = ((s * 0.8 + i / 3) % 1);
        return <Coin key={i} x={lerp(660, 1300, k)} y={620 - Math.sin(k * Math.PI) * 140} k={0.8} />;
      })}
      {items.map(([t, at], i) => (
        <g key={t} opacity={ramp(c.abs, at - 0.2, 0.3)}>
          <rect x={250 + i * 390} y={230} width={260} height={64} rx={12} fill={"#f7e8c6"} stroke={INK} strokeWidth={4} />
          <text x={380 + i * 390} y={273} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={28} fill={INK}>{t}</text>
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b351 (from "with chandeliers"): gold leaf, an empty treasury
const chandeliers = (c: Ctx) => {
  const s = c.sec;
  const tr = wf(351, "treasury");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={960} y={150} text="CHANDELIERS · GOLD LEAF" o={ramp(c.abs, c.from + 0.2)} size={30} />
      <Tag x={960} y={220} text="THE TREASURY: ALREADY BORROWING HEAVILY" o={ramp(c.abs, tr - 0.3)} size={26} dark={false} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f4e6c4" />
      {[160, 560, 1360, 1760].map((x) => <rect key={x} x={x - 36} y={260} width={72} height={620} fill="#fbf3dc" stroke={INK} strokeWidth={5} />)}
      {[160, 560, 1360, 1760].map((x) => <rect key={x} x={x - 50} y={240} width={100} height={30} fill={P.gold} stroke={INK} strokeWidth={4} />)}
      <rect x={-60} y={880} width={2040} height={300} fill="#c84a4a" stroke={INK} strokeWidth={5} />
      {[960 - 220, 960 + 220].map((x, i) => (
        <g key={x} transform={`translate(${x} 400) rotate(${osc(s + i, 3, -2, 2)})`}>
          <line x1={0} y1={-80} x2={0} y2={0} stroke={P.gold} strokeWidth={5} />
          <path d="M -90 0 Q 0 70 90 0 Z" fill={P.gold} stroke={INK} strokeWidth={4} />
          {[-80, -40, 0, 40, 80].map((dx) => <path key={dx} d={`M ${dx} ${14} l -9 26 l 9 12 l 9 -12 Z`} fill="#dff2ff" stroke={INK} strokeWidth={2} />)}
        </g>
      ))}
      <Fig x={700} y={1012} scale={0.58} {...look("mahmud2")} coat="#2a3a6a" beard="moustache" holdR="none" rightArm={osc(s, 2, 100, 140)} leftArm={50} mood="happy" />
      <g transform="translate(1180 1000)">
        <rect x={-90} y={-90} width={180} height={90} fill="#7a5232" stroke={INK} strokeWidth={5} />
        <path d={`M -90 -90 L 90 -90 L ${90 - 20} ${-90 - 80 * ramp(c.abs, tr - 0.2, 0.5)} L ${-90 - 20} ${-90 - 80 * ramp(c.abs, tr - 0.2, 0.5)} Z`} fill="#8a6040" stroke={INK} strokeWidth={5} />
      </g>
      <Fig x={1400} y={1012} scale={0.54} {...look("official")} facing={-1} holdR="papers" rightArm={70} leftArm={osc(s, 1.4, 60, 100)} mood={c.abs > tr ? "worried" : "calm"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b355: foreign bondholders tax salt, silk and tobacco
const taxDesk = (c: Ctx) => {
  const s = c.sec;
  const goods: [string, string, string, number][] = [["SALT", "#fbfaf6", "#d8d0c0", wf(355, "salt")], ["SILK", "#d85a8a", "#a8406a", wf(355, "silk")], ["TOBACCO", "#9a6a32", "#6a4422", wf(355, "tobacco")]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text="FOREIGN BONDHOLDERS COLLECT THE TAXES" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <Sky id="cxDay" />
      <rect x={-60} y={880} width={2040} height={300} fill="#cdbd98" stroke={INK} strokeWidth={5} />
      <rect x={1200} y={760} width={440} height={120} fill="#7a5232" stroke={INK} strokeWidth={5} />
      <Fig x={1560} y={1012} scale={0.56} {...look("banker")} facing={-1} holdR="clipboard" rightArm={osc(s, 1.6, 60, 80)} mood="smug" />
      {goods.map(([t, f1, f2, at], i) => (
        <g key={t} transform={`translate(${300 + i * 300} 880) scale(${popIn(c.abs, at - 0.2)})`}>
          <path d="M -80 0 L -70 -130 Q 0 -160 70 -130 L 80 0 Z" fill={f1} stroke={INK} strokeWidth={5} />
          <path d="M -70 -130 Q 0 -100 70 -130" fill="none" stroke={f2} strokeWidth={6} />
          <rect x={-70} y={-200} width={140} height={46} rx={8} fill={"#f7e8c6"} stroke={INK} strokeWidth={3} />
          <text x={0} y={-168} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={22} fill={INK}>{t}</text>
        </g>
      ))}
      <Fig x={1100} y={1012} scale={0.54} {...look("official")} coat="#5a4a3a" holdR="none" rightArm={osc(s, 1.6, 70, 100)} leftArm={40} mood="worried" />
      <Coin x={lerp(1150, 1380, (s * 0.7) % 1)} y={720 - Math.sin(((s * 0.7) % 1) * Math.PI) * 80} k={0.7} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b356–b357: the first parliament, then shut
const parliament = (c: Ctx) => {
  const s = c.sec;
  const shut = wf(357, "shut");
  const close = ramp(c.abs, shut - 0.1, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="1876 · THE FIRST OTTOMAN CONSTITUTION" o={ramp(c.abs, wf(356, "constitution") - 0.4)} size={30} />
      <Tag x={960} y={220} text="1877 · THE FIRST ELECTED PARLIAMENT" o={ramp(c.abs, wf(356, "parliament") - 0.4) * (1 - ramp(c.abs, shut - 0.5, 0.3))} size={26} dark={false} />
      <Tag x={960} y={220} text="SHUT DOWN WITHIN TWO YEARS" o={ramp(c.abs, shut - 0.2)} size={28} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e0d2b0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <path d="M 260 880 L 260 400 Q 960 220 1660 400 L 1660 880 Z" fill="#f2e6cc" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 980 - (i % 2) * 20;
        return (
          <g key={`b${i}`}>
            <rect x={420 + i * 270 - 80} y={y - 96} width={160} height={24} rx={6} fill="#7a5232" stroke={INK} strokeWidth={4} />
            <rect x={420 + i * 270 - 70} y={y - 72} width={14} height={96} fill="#6a4426" stroke={INK} strokeWidth={3} />
            <rect x={420 + i * 270 + 56} y={y - 72} width={14} height={96} fill="#6a4426" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={420 + i * 270} y={980 - (i % 2) * 20} scale={0.46} {...look("official")} coat={["#2a2a3a", "#3a4a5a", "#4a3a2a", "#2a3a2a", "#3a2a3a"][i]} pose="sit" holdR={i === 2 ? "scroll" : "none"} rightArm={osc(s + i * 0.5, 1.6, 50, 120)} mood={c.abs > shut ? "surprised" : "happy"} />
      ))}
      {close > 0 && (
        <g>
          <rect x={260 - 10} y={330} width={700 * close + 10} height={560} fill="#6a4426" stroke={INK} strokeWidth={6} />
          <rect x={1660 - 700 * close} y={330} width={700 * close + 10} height={560} fill="#6a4426" stroke={INK} strokeWidth={6} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b366: the carpenter sultan
const workshop = (c: Ctx) => {
  const s = c.sec;
  const tap = Math.max(0, Math.sin(s * 6));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={760} y={150} text="BY MANY ACCOUNTS · A SKILLED CARPENTER" o={ramp(c.abs, wf(366, "carpenter") - 0.4)} size={28} />
      <Tag x={760} y={220} text="A WORKSHOP INSIDE HIS PALACE" o={ramp(c.abs, wf(366, "workshop") - 0.4)} size={24} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c09a" />
      <rect x={-60} y={880} width={2040} height={300} fill="#9a7048" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <rect key={i} x={240 + i * 30} y={500 + i * 70} width={260} height={20} rx={4} fill="#b88a5a" stroke={INK} strokeWidth={3} />)}
      <rect x={180} y={480} width={20} height={400} fill="#6a4426" />
      <g transform="translate(980 880)">
        <rect x={-110} y={-220} width={30} height={220} fill="#b88a5a" stroke={INK} strokeWidth={4} />
        <rect x={80} y={-120} width={30} height={120} fill="#b88a5a" stroke={INK} strokeWidth={4} />
        <rect x={-120} y={-130} width={240} height={30} fill="#c89a6a" stroke={INK} strokeWidth={4} />
        <rect x={-110} y={-30} width={10} height={30} fill="#b88a5a" />
      </g>
      <Fig x={760} y={1012} scale={0.6} {...look("abdulhamid")} holdR="hammer" rightArm={60 + tap * 50} leftArm={40} lean={6} mood="calm" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={1080 + i * 50} cy={870 - (i % 2) * 6} rx={18} ry={5} fill="#e8c890" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b368: the caliph
const caliph = (c: Ctx) => {
  const s = c.sec;
  const looks: [string, string | undefined, string][] = [["keffiyeh", "#fbfaf6", "#5a6a3a"], ["turban", "#f6f2e6", "#2a5a6a"], ["fez", P.crimson, "#3a3a5a"], ["turban", "#2a5a3a", "#6a4a2a"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={960} y={150} text="CALIPH · LEADER OF THE WORLD'S MUSLIMS" o={ramp(c.abs, wf(368, "caliph") - 0.4)} size={28} />
      <Tag x={960} y={220} text="LOYALTY AT HOME · INFLUENCE ABROAD" o={ramp(c.abs, wf(368, "loyalty") - 0.4)} size={24} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={880} width={2040} height={300} fill="#cdbd98" stroke={INK} strokeWidth={5} />
      <g transform="translate(1440 880)">
        <rect x={-260} y={-520} width={520} height={520} fill="#f2e6cc" stroke={INK} strokeWidth={5} />
        <rect x={-300} y={-300} width={600} height={30} fill="#c8b48e" stroke={INK} strokeWidth={5} />
        {[-220, -110, 0, 110, 220].map((x) => <line key={x} x1={x} y1={-300} x2={x} y2={-240} stroke={INK} strokeWidth={5} />)}
        <line x1={-300} y1={-240} x2={300} y2={-240} stroke={INK} strokeWidth={6} />
        <rect x={-60} y={-160} width={120} height={160} fill="#6a4426" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={1440} y={580} scale={0.5} {...look("abdulhamid")} holdR="none" facing={-1} rightArm={osc(s, 2, 110, 140)} leftArm={40} mood="calm" />
      {looks.map(([hat, hc, coat], i) => (
        <Fig key={i} x={260 + i * 210} y={1012} scale={0.48} {...look("worshipper")} outfit="gown" coat={coat} hat={hat as "fez"} hatColor={hc} hair="none" holdR="none" rightArm={osc(s + i * 0.4, 1.6, 120, 160)} leftArm={40} mood="happy" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b370: informers, censorship, Yildiz
const yildiz = (c: Ctx) => {
  const s = c.sec;
  const cen = wf(370, "censored");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="YILDIZ PALACE" o={ramp(c.abs, wf(370, "Yildiz") - 0.4)} />
      <Tag x={960} y={150} text="A NETWORK OF INFORMERS" o={ramp(c.abs, wf(370, "informers") - 0.4)} size={28} />
      <Tag x={960} y={220} text="A CENSORED PRESS · RARELY LEFT HIS PALACE" o={ramp(c.abs, cen - 0.3)} size={24} dark={false} />
    </>}>
      <Sky id="cxNight" />
      <Moon x={1700} y={220} r={50} />
      <rect x={-60} y={880} width={2040} height={300} fill="#3a4a3a" stroke={INK} strokeWidth={5} />
      <g transform="translate(1320 880)">
        <rect x={-300} y={-460} width={600} height={460} fill="#c8c0b0" stroke={INK} strokeWidth={5} />
        <path d="M -330 -460 L 0 -580 L 330 -460 Z" fill="#7a6a5a" stroke={INK} strokeWidth={5} />
        <rect x={-80} y={-360} width={160} height={140} fill="#f7d878" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={1320} y={700} scale={0.42} {...look("abdulhamid")} holdR="none" facing={-1} rightArm={60} leftArm={30} mood="worried" />
      <rect x={1236} y={662} width={168} height={70} fill="#c8c0b0" />
      <line x1={1240} y1={660} x2={1400} y2={660} stroke={INK} strokeWidth={4} />
      <Fig x={lerp(300, 520, Math.min(1, s / 2))} y={1012} scale={0.48} {...look("official")} coat="#2a2a2a" walk={s < 2 ? s * 4 : undefined} holdR="papers" rightArm={60} lean={10} mood="sly" />
      <Fig x={760} y={1012} scale={0.48} {...look("official")} coat="#3a2a2a" facing={-1} holdR="none" rightArm={osc(s, 1.4, 120, 150)} leftArm={30} lean={8} mood="sly" />
      <g transform={`translate(1000 960) rotate(-6) scale(${popIn(c.abs, cen - 0.2)})`}>
        <rect x={-110} y={-70} width={220} height={140} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-90} y1={-40 + i * 26} x2={90} y2={-40 + i * 26} stroke="#9a9a9a" strokeWidth={5} />)}
        <rect x={-100} y={-26} width={200} height={50} fill="none" stroke={P.crimson} strokeWidth={6} transform="rotate(-10)" />
        <text x={0} y={10} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={30} fill={P.crimson} transform="rotate(-10)">CENSORED</text>
      </g>
    </Stage>
  );
};

export const p13: Shot[] = [
  { b: 348, kind: "draw", note: "Archive: Florence Nightingale with her lamp, a lithograph after Henrietta Rae (PD), framed; host; A BARRACKS HOSPITAL IN USKUDAR", draw: (c: Ctx) => (
    <Photo c={c} img="nightingale.jpg" cap="FLORENCE NIGHTINGALE" sub="Lithograph after Henrietta Rae · public domain" w={700} h={890} x={760} focus={[0.5, 0.4]} zoom={1.1} mood="happy">
      <Tag x={760} y={1050} text="A BARRACKS HOSPITAL IN USKUDAR (SCUTARI)" o={ramp(c.abs, wf(348, "barracks") - 0.3)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 349, kind: "card", note: "Host card: 1854 — the empire's first foreign loan", title: "WINNING COST MONEY", host: "r", mood: "grumpy", body: { num: "1854", caption: "the empire's first foreign loan", still: true } },
  { b: 350, kind: "draw", note: "A European banker passes loan papers across a desk to a worried Ottoman official, coins fly, LOAN slips pile up; RAILWAYS · TELEGRAPHS · WARSHIPS · PALACES pop in; THEN ANOTHER. AND ANOTHER. / ALL ON BORROWED MONEY · HIGH INTEREST", draw: loans },
  { b: 351, kind: "draw", note: "Archive: the entrance gate of Dolmabahce Palace (CC0, Julian Lupyan), framed; host; 1856 · A NEW EUROPEAN-STYLE PALACE ON THE BOSPHORUS", draw: (c: Ctx) => (
    <Photo c={c} img="dolmabahce.jpg" cap="DOLMABAHCE PALACE" sub="The entrance gate · Julian Lupyan · CC0" w={1300} h={430} x={800} focus={[0.5, 0.5]} zoom={1.08} mood="surprised">
      <Tag x={800} y={900} text="1856 · A NEW EUROPEAN-STYLE PALACE ON THE BOSPHORUS" o={ramp(c.abs, wf(351, "1856") - 0.2)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 351, w: 19, kind: "draw", note: "A gilded hall with swinging chandeliers: the sultan admires it; an official opens the treasury chest — empty; CHANDELIERS · GOLD LEAF / THE TREASURY: ALREADY BORROWING HEAVILY; host", draw: chandeliers },
  { b: 352, kind: "card", note: "Host card: DEFAULT — 1875, the Ottoman Empire defaults on its debts", title: "1875", host: "r", mood: "grumpy", body: { num: "DEFAULT", caption: "the Ottoman Empire could not pay its debts", still: true } },
  { b: 353, kind: "draw", note: "Archive: a Black Sea coast map printed by the Ottoman Public Debt Administration, 1887 (PD), framed; host; 1881 · EUROPEAN CREDITORS CONTROL KEY TAX REVENUES", draw: (c: Ctx) => (
    <Photo c={c} img="debt_building.jpg" cap="THE OTTOMAN PUBLIC DEBT ADMINISTRATION" sub="Its own map of the Black Sea coast, 1887 · public domain" w={1340} h={400} x={800} focus={[0.5, 0.5]} zoom={1.04} mood="grumpy">
      <Tag x={800} y={880} text="1881 · EUROPEAN CREDITORS CONTROL KEY TAX REVENUES" o={ramp(c.abs, wf(353, "creditors") - 0.3)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 354, kind: "close", note: "Host close-up: BY SOME ACCOUNTS — MORE STAFF THAN THE FINANCE MINISTRY", heading: "MORE STAFF THAN THE FINANCE MINISTRY?", mood: "surprised" },
  { b: 355, kind: "draw", note: "A tax desk: sacks marked SALT, SILK and TOBACCO pop up; an Ottoman merchant pays coins to a European bondholder with a clipboard; FOREIGN BONDHOLDERS COLLECT THE TAXES", draw: taxDesk },
  { b: 356, kind: "draw", note: "A domed chamber: five deputies in fezzes sit and debate; then two big wooden doors slide shut over them; 1876 · THE FIRST OTTOMAN CONSTITUTION / 1877 · THE FIRST ELECTED PARLIAMENT → SHUT DOWN WITHIN TWO YEARS", draw: parliament },
  { b: 358, kind: "draw", note: "Archive: Abdul Hamid II, photograph by W. & D. Downey (PD), framed; host", draw: (c: Ctx) => (
    <Photo c={c} img="abdulhamid2.jpg" cap="SULTAN ABDUL HAMID II" sub="W. & D. Downey, London · public domain" w={620} h={900} x={760} focus={[0.5, 0.35]} zoom={1.08} mood="surprised" />
  ), sfx: [[0.02, "archive"]] },
  { b: 359, kind: "close", note: "Host close-up: A WAR HE COULD NOT WIN", heading: "A WAR HE COULD NOT WIN", mood: "grumpy" },
  {
    b: 360,
    kind: "terrain",
    note: "3D map: green Russian arrows cross the Danube and the Balkans to the edge of Istanbul; 1877 · RUSSIA ATTACKS AGAIN; SAN STEFANO pinned; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 27.0, lat: 43.5, dist: 1900, pitch: 58 },
      { at: 1, lon: 27.8, lat: 42.6, dist: 1700, pitch: 60 },
    ],
    date: "1877–1878",
    host: "r",
    mood: "surprised",
    layers: [
      { label: [27.5, 46.9], text: "1877 · RUSSIA ATTACKS AGAIN", size: 38, at: 0.05 },
      { route: [[26.0, 46.0], [25.3, 43.7], [25.4, 42.6], [26.6, 41.7], [28.5, 41.05]], color: "#3a9a5a", dash: false, w: 14, at: 0.1, dur: 2 },
      { pin: [28.82, 40.96], title: "SAN STEFANO", sub: "Russian troops at the edge of Istanbul", box: [24.0, 40.0], t: wf(361, "outskirts") - 0.4 },
    ],
  },
  { b: 362, kind: "draw", note: "Archive: the Congress of Berlin, bronze relief on the Andrassy memorial, Budapest (CC BY-SA 4.0, Jakub Halun), framed; host; 1878 · THE GREAT POWERS REDRAW THE BALKANS", draw: (c: Ctx) => (
    <Photo c={c} img="berlin_congress.jpg" cap="THE CONGRESS OF BERLIN, 1878" sub="Bronze relief, Andrassy memorial, Budapest · Jakub Halun · CC BY-SA 4.0" w={1240} h={546} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="grumpy">
      <Tag x={800} y={960} text="THE GREAT POWERS REDRAW THE BALKANS" o={ramp(c.abs, wf(362, "redrew") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 362,
    w: 13,
    kind: "terrain",
    note: "3D map: Berlin 1878 — SERBIA, MONTENEGRO, ROMANIA independent; BULGARIA self-governing; BOSNIA → AUSTRIA; CYPRUS → BRITAIN; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 25.0, lat: 41.0, dist: 2600, pitch: 58 },
      { at: 1, lon: 25.0, lat: 40.2, dist: 2500, pitch: 60 },
    ],
    date: "1878",
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [21.6, 44.6], text: "SERBIA · INDEPENDENT", size: 24, small: true, t: wf(362, "Serbia") - 0.2 },
      { label: [18.6, 41.9], text: "MONTENEGRO · INDEPENDENT", size: 24, small: true, t: wf(362, "Montenegro") - 0.2 },
      { label: [26.0, 46.4], text: "ROMANIA · INDEPENDENT", size: 24, small: true, t: wf(362, "Romania") - 0.2 },
      { label: [25.4, 42.9], text: "BULGARIA · SELF-GOVERNING", size: 24, small: true, t: wf(362, "Bulgaria") - 0.2 },
      { label: [16.4, 45.4], text: "BOSNIA → AUSTRIA", size: 24, small: true, t: wf(362, "Bosnia") - 0.3 },
      { label: [30.2, 35.0], text: "CYPRUS → BRITAIN", size: 24, small: true, t: wf(362, "Britain") - 0.3 },
    ],
  },
  { b: 363, kind: "close", note: "Host close-up: LIBERAL REFORM HAD NOT SAVED THE EMPIRE", heading: "REFORM HAD NOT SAVED THE EMPIRE", mood: "grumpy" },
  { b: 365, kind: "card", note: "Host card timeline: 1878 constitution suspended, parliament closed → 1878–1908 thirty years of personal rule", title: "HIS CONCLUSION", host: "r", mood: "grumpy", body: { timeline: [["1878", "constitution suspended · parliament closed"], ["1878–1908", "thirty years of personal rule"]] } },
  { b: 366, kind: "draw", note: "A palace workshop: Abdul Hamid II taps a small table together with a hammer, planks on a rack, shavings on the floor; BY MANY ACCOUNTS · A SKILLED CARPENTER / A WORKSHOP INSIDE HIS PALACE; host", draw: workshop },
  { b: 367, kind: "draw", note: "Archive: the Hejaz Railway's track today, Wadi Rum, Jordan (CC BY 4.0, Vyacheslav Argenberg), framed; host; SCHOOLS · TELEGRAPH LINES · RAILWAYS", draw: (c: Ctx) => (
    <Photo c={c} img="hejaz_railway.jpg" cap="THE HEJAZ RAILWAY'S TRACK TODAY" sub="Wadi Rum, Jordan · Vyacheslav Argenberg · CC BY 4.0" w={1140} h={760} x={800} focus={[0.5, 0.5]} zoom={1.1} mood="happy">
      <Tag x={800} y={1040} text="SCHOOLS · TELEGRAPH LINES · RAILWAYS" o={ramp(c.abs, wf(367, "schools") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 367,
    w: 9,
    kind: "terrain",
    note: "3D map: the Hejaz Railway draws from Damascus south to Medina; PAID IN PART BY DONATIONS FROM MUSLIMS WORLDWIDE; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 37.0, lat: 30.0, dist: 2300, pitch: 58 },
      { at: 1, lon: 37.5, lat: 29.0, dist: 2200, pitch: 60 },
    ],
    date: "1900–1908",
    host: "r",
    mood: "happy",
    layers: [
      { route: [[36.29, 33.51], [36.1, 32.06], [35.9, 30.2], [36.6, 28.4], [38.0, 26.6], [39.61, 24.47]], color: P.gold, dash: false, w: 13, at: 0.05, dur: 2.2 },
      { city: PL.damascus, text: "DAMASCUS" },
      { city: PL.medina, text: "MEDINA" },
      { label: [31.0, 29.5], text: "PAID IN PART BY DONATIONS", size: 26, t: wf(367, "donations") - 0.4 },
      { label: [31.0, 28.7], text: "FROM MUSLIMS WORLDWIDE", size: 26, t: wf(367, "Muslims") - 0.3 },
    ],
  },
  { b: 368, kind: "draw", note: "Abdul Hamid II waves from a palace balcony; below, men in a keffiyeh, white and green turbans and a fez raise their hands; CALIPH · LEADER OF THE WORLD'S MUSLIMS / LOYALTY AT HOME · INFLUENCE ABROAD", draw: caliph },
  { b: 369, kind: "close", note: "Host close-up: BUT DEEPLY SUSPICIOUS", heading: "BUT DEEPLY SUSPICIOUS", mood: "grumpy" },
  { b: 370, kind: "draw", note: "Night at Yildiz Palace: the sultan peers from a lit window; two informers whisper below; a newspaper stamped CENSORED; A NETWORK OF INFORMERS / A CENSORED PRESS · RARELY LEFT HIS PALACE / YILDIZ PALACE", draw: yildiz },
];

void Narrator;
