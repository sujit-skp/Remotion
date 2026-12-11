// Part 1 (0:00–2:30) = the cold open "Twenty-four hours in November" (b0–b20) + the title.
// Host from the first seconds (user, 2026-12-10) and in about half the shots: Narrator in scenes, photos, cards, close-ups.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import type { IconName } from "../../../kit/icons";
import {
  CJK, Chip, Cloud, Fig, Gate, INK, LabBench, MarbleBoat, MuleCart, Narrator, Pavilion, Bridge, Paving, Photo, Pine, SealStone, Sky,
  Slide, SpikeChart, Stage, Tag, lerp, look, osc, popIn, ramp, wf, JADE, WALL, TILE, Hall, Lake,
} from "../draw";

// ---------------------------------------------------------------- the 2008 lab
const LabRoom: React.FC = () => (
  <g>
    <Sky id="cxLab" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 240} y1={0} x2={i * 240} y2={860} stroke="#9fb6c6" strokeWidth={4} />)}
    <rect x={-60} y={860} width={2040} height={300} fill="#b9c8d2" stroke={INK} strokeWidth={5} />
  </g>
);

const lab2008 = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 560]} over={<>
      <Chip text="BEIJING · NOVEMBER 2008" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="FORENSIC POLICE · HISTORIANS · NUCLEAR PHYSICISTS" o={ramp(c.abs, wf(0, "forensic"))} size={22} />
      <Narrator c={c} mood="smug" />
    </>}>
      <LabRoom />
      <LabBench x={760} y={860} sec={s} />
      <Fig x={250} y={960} scale={0.78} {...look("scientist")} rightArm={osc(s, 1.6, 60, 95)} nod={8} />
      <Fig x={1320} y={960} scale={0.78} {...look("scientist2")} facing={-1} holdR="none" rightArm={osc(s, 2.2, 110, 130)} leftArm={40} mood="stern" />
      {(() => {
        const k = popIn(c.abs, wf(0, "strands"));
        return k > 0 ? (
          <g transform={`translate(760 200) scale(${0.8 * k})`}>
            <Slide x={0} y={0} />
            <Tag x={0} y={115} text="A FEW STRANDS OF HAIR" size={26} />
          </g>
        ) : null;
      })()}
    </Stage>
  );
};

// ---------------------------------------------------------------- b1: Chongling, the Western Qing Tombs
const Mound: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={x - 420} y={y - 150} width={840} height={150} fill={WALL} />
    <path d={`M ${x - 440} ${y - 146} L ${x - 420} ${y - 176} L ${x + 420} ${y - 176} L ${x + 440} ${y - 146} Z`} fill={TILE} />
    <path d={`M ${x - 360} ${y - 176} Q ${x} ${y - 470} ${x + 360} ${y - 176} Z`} fill="#7a9a4a" />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x - 240 + i * 80} cy={y - 250 - Math.sin((i / 6) * Math.PI) * 120} r={30} fill="#5a8a3a" />)}
    <path d={`M ${x - 70} ${y} L ${x - 70} ${y - 100} Q ${x} ${y - 150} ${x + 70} ${y - 100} L ${x + 70} ${y} Z`} fill="#2a1d14" />
  </g>
);
const chongling = (c: Ctx) => {
  const s = c.sec;
  const walkK = Math.min(1, s / 6);
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[900, 600]} over={<>
      <Chip text="CHONGLING · THE WESTERN QING TOMBS" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={900} y={1035} text="SAMPLES FROM THE EMPEROR'S COFFIN" o={ramp(c.abs, wf(1, "coffin"))} size={24} />
    </>}>
      <Sky />
      <Cloud x={300} y={150} s={1.1} />
      <Cloud x={1500} y={120} s={1.3} />
      {[120, 330, 1480, 1720].map((x, i) => <Pine key={x} x={x} y={880} s={0.9 + (i % 2) * 0.15} />)}
      <rect x={-60} y={860} width={2040} height={300} fill="#c9b98a" stroke={INK} strokeWidth={5} />
      <Mound x={900} y={880} />
      <Fig x={lerp(520, 760, walkK)} y={970} scale={0.6} {...look("scientist")} holdR="suitcase" rightArm={10} walk={walkK < 1 ? s * 5 : undefined} />
      <Fig x={1240} y={970} scale={0.6} {...look("scientist2")} facing={-1} holdR="clipboard" rightArm={osc(s, 1.8, 40, 70)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b2: the emperor (real photograph)
const guangxuPhoto = (c: Ctx) => (
  <Photo c={c} img="guangxu.jpg" cap="THE GUANGXU EMPEROR · 1871–1908" sub="a photograph widely said to show him" w={660} h={840} focus={[0.5, 0.45]} mood="grumpy">
    <Tag x={760} y={1035} text="THE OFFICIAL STORY: A LONG ILLNESS" o={ramp(c.abs, wf(2, "official"))} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b3: five years of tests
const fiveYears = (c: Ctx) => {
  const s = c.sec;
  const year = 2003 + Math.min(5, Math.floor(s * 1.6));
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<Tag x={960} y={1035} text="FIVE YEARS OF CROSS-CHECKING" o={ramp(c.abs, wf(3, "five"))} size={26} />}>
      <LabRoom />
      <LabBench x={1100} y={860} s={0.9} sec={s} />
      <g transform="translate(330 330)" stroke={INK} strokeWidth={5}>
        <rect x={-150} y={-170} width={300} height={300} rx={14} fill="#fbfaf6" />
        <rect x={-150} y={-170} width={300} height={70} rx={14} fill={P.crimson} />
        {[-90, 90].map((x) => <rect key={x} x={x - 8} y={-190} width={16} height={44} rx={6} fill="#c9c2b0" />)}
        <text x={0} y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={96} fill={INK} stroke="none">{year}</text>
      </g>
      <Fig x={330} y={940} scale={0.64} {...look("scientist2")} holdR="papers" rightArm={osc(s, 1.3, 50, 90)} lean={osc(s, 1.3, 0, 10)} />
      <Fig x={1600} y={940} scale={0.64} {...look("scientist")} facing={-1} rightArm={osc(s, 1.1, 70, 110)} nod={osc(s, 1.1, 0, 10)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b5–b6: not the soil, not medicine — one dose
const Panel: React.FC<{ x: number; k: number; title: string; bad: number; good?: boolean; children: React.ReactNode }> = ({ x, k, title, bad, good, children }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} 400) scale(${k})`}>
      <rect x={-250} y={-250} width={500} height={460} rx={18} fill={good ? "#fff3d6" : "#f4f1ea"} stroke={INK} strokeWidth={6} />
      <g>{children}</g>
      <rect x={-210} y={130} width={420} height={56} rx={10} fill={good ? P.crimson : INK} stroke={INK} strokeWidth={4} />
      <text x={0} y={169} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={good ? "#fff" : P.goldLight}>{title}</text>
      {bad > 0 && (
        <g opacity={bad} stroke={P.crimson} strokeWidth={22} strokeLinecap="round">
          <line x1={-150} y1={-170} x2={150} y2={90} />
          <line x1={150} y1={-170} x2={-150} y2={90} />
        </g>
      )}
    </g>
  );
const notThis = (c: Ctx) => {
  const s = c.sec;
  const k1 = popIn(c.abs, c.from + 0.2);
  const k2 = popIn(c.abs, wf(6, "herbal") - 0.4);
  const k3 = popIn(c.abs, wf(6, "One") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.03}>
      <LabRoom />
      <Panel x={390} k={k1} title="TOMB SOIL" bad={ramp(c.abs, wf(5, "soil"), 0.3)}>
        {["#8a6a4a", "#6a4a32", "#a8845a", "#5a3a24"].map((col, i) => <rect key={col} x={-180} y={-200 + i * 70} width={360} height={70} fill={col} stroke={INK} strokeWidth={4} />)}
      </Panel>
      <Panel x={960} k={k2} title="HERBAL MEDICINE" bad={ramp(c.abs, wf(6, "medicine"), 0.3)}>
        <path d="M -140 0 Q 0 120 140 0 Z" fill="#7a4a2a" stroke={INK} strokeWidth={5} />
        {[-80, -20, 40, 100].map((x, i) => <ellipse key={x} cx={x} cy={-60 - (i % 2) * 40} rx={34} ry={16} fill={i % 2 ? "#5a9a4a" : "#7aba5a"} stroke={INK} strokeWidth={4} transform={`rotate(${-30 + i * 20} ${x} ${-60 - (i % 2) * 40})`} />)}
      </Panel>
      <Panel x={1530} k={k3} title="ONE MASSIVE DOSE" bad={0} good>
        <SpikeChart x={0} y={-50} w={400} h={260} k={Math.min(1, Math.max(0, (c.abs - wf(6, "One")) / 1.2))} />
      </Panel>
      <Fig x={960} y={980} scale={0.6} {...look("scientist")} rightArm={osc(s, 1.4, 120, 150)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b8: two deaths, less than a day apart
const twoDeaths = (c: Ctx) => {
  const s = c.sec;
  const lampL = 1 - ramp(c.abs, wf(8, "died") , 1.0);
  const lampR = 1 - ramp(c.abs, wf(8, "herself"), 1.0);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={480} y={1035} text="14 NOV 1908 · GUANGXU · AGE 37" o={ramp(c.abs, c.from + 0.5)} size={24} />
      <Tag x={1440} y={1035} text="15 NOV 1908 · CIXI · AGE 72" o={ramp(c.abs, wf(8, "woman"))} size={24} />
      {(() => {
        const k = ramp(c.abs, wf(8, "less"), 0.6);
        return k > 0 ? (
          <g opacity={k}>
            <path d="M 480 175 L 480 140 L 1440 140 L 1440 175" fill="none" stroke={P.crimson} strokeWidth={10} strokeLinejoin="round" />
            <rect x={710} y={100} width={500} height={64} rx={12} fill={P.crimson} stroke={INK} strokeWidth={4} />
            <text x={960} y={144} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill="#fff">LESS THAN A DAY APART</text>
          </g>
        ) : null;
      })()}
    </>}>
      <Sky id="cxNight" />
      <circle cx={180} cy={170} r={56} fill="#fff6d8" stroke={INK} strokeWidth={4} />
      <rect x={958} y={-60} width={6} height={1200} fill={P.gold} />
      {/* left: the island pavilion on the lake */}
      <g>
        <Lake y={760} sec={s} h={400} />
        <Pavilion x={480} y={770} s={1.05} />
        <circle cx={480} cy={600} r={110 * lampL} fill="url(#cxLamp)" />
        <Bridge x0={-40} x1={260} y={760} />
        <Fig x={osc(s, 9, 40, 220)} y={742} scale={0.42} {...look("guard")} facing={Math.cos((2 * Math.PI * s) / 9) > 0 ? 1 : -1} walk={s * 5} />
      </g>
      {/* right: a palace hall */}
      <g>
        <rect x={964} y={860} width={1020} height={300} fill="#8a8070" stroke={INK} strokeWidth={5} />
        <Hall x={1440} y={870} s={0.72} w={700} />
        <circle cx={1440} cy={640} r={140 * lampR} fill="url(#cxLamp)" />
        <Fig x={lerp(1900, 1610, Math.min(1, s / 7))} y={1000} scale={0.5} {...look("doctor")} facing={-1} walk={s < 7 ? s * 6 : undefined} holdR="lantern" rightArm={30} />
        <Fig x={1240} y={1000} scale={0.5} {...look("eunuch")} facing={1} holdR="lantern" rightArm={osc(s, 2.4, 25, 45)} lean={8} nod={8} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b9: her real photograph
const cixiPhoto = (c: Ctx) => (
  <Photo c={c} img="cixi1903.jpg" cap="YEHE NARA · EMPRESS DOWAGER CIXI" sub="photograph by Yu Xunling, about 1903" w={660} h={880} focus={[0.5, 0.62]} zoom={1.25} mood="smug" />
);

// ---------------------------------------------------------------- b11–b12 + b20: the north gate, summer 1852
const gateScene = (c: Ctx, o: { cart?: boolean; title?: boolean }) => {
  const s = c.sec;
  const walkK = Math.min(1, Math.max(0, (s - (o.cart ? 1.5 : 0.3)) / (o.cart ? 6.5 : c.dur * 0.6)));
  const inAt = c.dur * 0.64;
  const inK = o.title ? 0 : Math.min(1, Math.max(0, (s - inAt) / 1.6));
  const gx = o.title ? 1250 : 960;
  const gs = o.title ? 0.72 : 0.95;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[gx, 700]} over={<>
      {!o.title && <Chip text="SUMMER 1852 · THE FORBIDDEN CITY" o={ramp(c.abs, c.from + 0.3)} />}
      {!o.title && <Tag x={760} y={1035} text="AGED 16 · THE SIXTH OF EIGHT RANKS" o={ramp(c.abs, wf(12, "sixteen-year-old"))} size={24} />}
      {o.title && (() => {
        const k = ramp(c.abs, c.from + 0.2, 0.8);
        return (
          <g opacity={k} transform={`translate(0 ${(1 - k) * -30})`}>
            <rect x={460} y={60} width={1000} height={250} rx={18} fill="#1d1712" fillOpacity={0.88} stroke={P.gold} strokeWidth={6} />
            <text x={960} y={190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={124} fill={P.goldLight} letterSpacing={18}>CIXI</text>
            <text x={960} y={262} textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight={600} fontSize={44} fill="#f4ead2">From Low-Rank Concubine to China's Real Ruler</text>
          </g>
        );
      })()}
    </>}>
      <Sky id={o.title ? "cxDusk" : "cxDay"} />
      <Cloud x={260} y={170} s={1.1} />
      {!o.title && <Cloud x={1620} y={140} s={1.2} />}
      <Gate x={gx} y={890} s={gs} label="神武門" open={o.title ? 1 : 1 - Math.min(1, Math.max(0, (s - inAt - 1.6) / 1.4))} />
      <Paving y={880} />
      <Fig x={gx - 360 * gs} y={960} scale={0.56} {...look("guard")} facing={1} leftArm={osc(s, 2.4, 10, 30)} />
      <Fig x={gx + 360 * gs} y={960} scale={0.56} {...look("guard")} facing={-1} leftArm={osc(s, 2.6, 10, 30)} />
      {o.cart && <MuleCart x={420} y={990} s={0.7} sec={s < 1.5 ? s : 1.5} facing={1} />}
      {inK < 1 && (
        <g opacity={1 - inK}>
          <Fig x={lerp(o.cart ? 520 : 300, gx, walkK) + inK * 10} y={1000 - inK * 90} scale={0.62 * (1 - 0.35 * inK)} {...look("lan")} facing={1} walk={(walkK > 0 && walkK < 1) || inK > 0 ? s * 5 : undefined} leftArm={20} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b13–b14: the eight ranks; Confucian precedent above her
const RANKS = ["EMPRESS", "IMPERIAL NOBLE CONSORT", "NOBLE CONSORT", "CONSORT", "IMPERIAL CONCUBINE", "NOBLE LADY", "FIRST-CLASS ATTENDANT", "SECOND-CLASS ATTENDANT"];
const ladder = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="grumpy" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      {RANKS.map((r, i) => {
        const y = 170 + i * 92;
        const k = popIn(c.abs, c.from + 0.15 + i * 0.12);
        const me = i === 5;
        const below = i > 5 && ramp(c.abs, wf(13, "Below"), 0.4) > 0;
        return k > 0 ? (
          <g key={r} transform={`translate(640 ${y}) scale(${k})`}>
            <rect x={-420} y={-38} width={840} height={76} rx={12} fill={me ? P.gold : below ? "#cfe0c8" : "#efe4c8"} stroke={INK} strokeWidth={me ? 7 : 4} />
            <circle cx={-370} cy={0} r={28} fill={me ? P.crimson : INK} />
            <text x={-370} y={11} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#fff">{i + 1}</text>
            <text x={-320} y={12} fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>{r}</text>
          </g>
        ) : null;
      })}
      <Fig x={1200} y={720} scale={0.62} {...look("lan")} facing={-1} leftArm={osc(s, 2, 80, 95)} mood="worried" />
      {(() => {
        const k = ramp(c.abs, wf(14, "Above"), 0.8);
        return k > 0 ? (
          <g transform={`translate(1330 ${lerp(-200, 140, k)})`}>
            <rect x={-230} y={-80} width={460} height={190} rx={14} fill={P.crimsonDeep ?? "#8a1f1a"} stroke={INK} strokeWidth={5} />
            <text x={0} y={-22} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={P.goldLight}>CONFUCIAN PRECEDENT</text>
            <text x={0} y={22} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill="#fff">WOMEN STAY OUT OF</text>
            <text x={0} y={58} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill="#fff">AFFAIRS OF STATE</text>
          </g>
        ) : null;
      })()}
    </Stage>
  );
};

// ---------------------------------------------------------------- b15: eight regents fall like dominoes; she holds a seal
const regents = (c: Ctx) => {
  const t0 = wf(15, "toppled");
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={140} text="8 REGENTS · 0 REGIMENTS" o={ramp(c.abs, wf(15, "eight"))} size={34} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f1e3c0" />
      <rect x={-60} y={900} width={2040} height={300} fill="#c9a86a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => {
        const x = 170 + i * 150;
        const k = ramp(c.abs, t0 + 0.25 * (7 - i), 0.45);
        return (
          <g key={i} transform={`rotate(${-80 * k} ${x - 40} 960)`}>
            <Fig x={x} y={960} scale={0.5} {...look(i === 7 ? "sushun" : "regent")} facing={1} mood={k > 0.2 ? "surprised" : "smug"} leftArm={20} />
          </g>
        );
      })}
      <Fig x={1560} y={960} scale={0.62} {...look("cixi")} facing={-1} holdR="seal" rightArm={osc(c.sec, 1.6, 90, 120)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b16: railways, telegraphs, shipyards, ministries — and collapses
const Badge: React.FC<{ x: number; y: number; k: number; icon: IconName; label: string; dark?: boolean }> = ({ x, y, k, icon, label, dark }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r={110} fill={dark ? "#3a3230" : "#fbfaf6"} stroke={INK} strokeWidth={6} />
      <Icon name={icon} x={0} y={-6} size={150} />
      <rect x={-150} y={124} width={300} height={52} rx={10} fill={dark ? P.crimson : INK} stroke={INK} strokeWidth={4} />
      <text y={160} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={dark ? "#fff" : P.goldLight}>{label}</text>
    </g>
  );
const modernAndFall = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03}>
    <rect x={-60} y={-60} width={1080} height={1200} fill="#e6f2d8" />
    <rect x={1020} y={-60} width={1000} height={1200} fill="#4a3a36" />
    <Tag x={480} y={110} text="MODERNIZATION" o={ramp(c.abs, c.from + 0.2)} size={34} dark={false} />
    <Tag x={1470} y={110} text="HUMILIATION" o={ramp(c.abs, c.from + 0.5)} size={34} />
    <Fig x={1020} y={1000} scale={0.6} {...look("cixi")} holdR="seal" rightArm={osc(c.sec, 1.8, 80, 120)} leftArm={osc(c.sec, 2.2, 20, 60)} mood="stern" />
    <Badge x={260} y={300} k={popIn(c.abs, wf(16, "railways"))} icon="train" label="RAILWAYS" />
    <Badge x={700} y={300} k={popIn(c.abs, wf(16, "telegraphs"))} icon="tv" label="TELEGRAPHS" />
    <Badge x={260} y={700} k={popIn(c.abs, wf(16, "shipyards"))} icon="ship" label="SHIPYARDS" />
    <Badge x={700} y={700} k={popIn(c.abs, wf(16, "foreign"))} icon="globe" label="FOREIGN OFFICE" />
    <Badge x={1300} y={420} k={popIn(c.abs, wf(16, "humiliating"))} icon="cannon" label="DEFEATS" dark />
    <Badge x={1640} y={420} k={popIn(c.abs, wf(16, "collapses") - 0.2)} icon="fire" label="COLLAPSE" dark />
    <Tag x={480} y={1035} text="SHE PRESIDED OVER BOTH" o={ramp(c.abs, wf(16, "presided"))} size={26} />
  </Stage>
);

// ---------------------------------------------------------------- b17: two caricatures
const Portrait: React.FC<{ x: number; k: number; bg: string; label: string; children: React.ReactNode }> = ({ x, k, bg, label, children }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} 520) scale(${k})`}>
      <rect x={-330} y={-420} width={660} height={760} rx={16} fill="#c9a24a" stroke={INK} strokeWidth={6} />
      <rect x={-300} y={-390} width={600} height={620} fill={bg} stroke={INK} strokeWidth={5} />
      {children}
      <rect x={-260} y={250} width={520} height={64} rx={10} fill={INK} />
      <text y={294} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={label.length > 18 ? 24 : 32} fill={P.goldLight}>{label}</text>
    </g>
  );
const caricatures = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a2a24" />
      <Portrait x={520} k={popIn(c.abs, c.from + 0.3)} bg="#b8322a" label="THE DRAGON LADY">
        <Icon name="coin" x={-260} y={-360} size={110} />
        <Icon name="coin" x={160} y={-330} size={90} />
        <g transform="translate(0 0)">
          <Fig x={0} y={200} scale={0.75} {...look("cixiOld")} mood="angry" holdR="none" rightArm={osc(s, 1.2, 100, 130)} />
        </g>
        <g transform="translate(-170 170) scale(0.22)"><MarbleBoat x={0} y={0} /></g>
      </Portrait>
      <Portrait x={1400} k={popIn(c.abs, Math.min(wf(17, "misunderstood"), c.from + 4))} bg="#5aa0c8" label="THE MISUNDERSTOOD REFORMER">
        <Icon name="train" x={140} y={-360} size={110} />
        <Fig x={0} y={200} scale={0.75} {...look("cixi")} mood="happy" holdR="book" rightArm={osc(s, 1.6, 60, 90)} />
      </Portrait>
    </Stage>
  );
};

// ---------------------------------------------------------------- b19: five exhibits
export const Exhibit: React.FC<{ x: number; k: number; n: number; label: string; children: React.ReactNode }> = ({ x, k, n, label, children }) =>
  k <= 0 ? (
    <g transform={`translate(${x} 420)`}>
      <rect x={-150} y={-200} width={300} height={380} rx={14} fill="#3e4a5a" stroke={INK} strokeWidth={5} strokeDasharray="14 10" />
      <text y={20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={96} fill="#6a7a8a">?</text>
      <text y={-150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#8a9aaa">EXHIBIT {n}</text>
    </g>
  ) : (
    <g transform={`translate(${x} 420) scale(${k})`}>
      <rect x={-150} y={-200} width={300} height={380} rx={14} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
      <rect x={-150} y={-200} width={300} height={56} rx={14} fill={P.crimson} stroke={INK} strokeWidth={5} />
      <text y={-160} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill="#fff">EXHIBIT {n}</text>
      <g>{children}</g>
      <text y={150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>{label}</text>
    </g>
  );
const exhibits = (c: Ctx) => {
  const xs = [190, 520, 850, 1180, 1510];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="happy" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2f3a48" />
      <rect x={-60} y={700} width={2040} height={500} fill="#5a4a3a" stroke={INK} strokeWidth={5} />
      <Tag x={850} y={120} text="FIVE OBJECTS SHE LEFT BEHIND" o={ramp(c.abs, c.from + 0.3)} size={34} dark={false} />
      <Exhibit x={xs[0]} n={1} k={popIn(c.abs, wf(19, "seal"))} label="A CARVED SEAL">
        <SealStone x={0} y={80} s={0.9} text="同道堂" />
      </Exhibit>
      <Exhibit x={xs[1]} n={2} k={popIn(c.abs, wf(19, "boat"))} label="A STONE BOAT">
        <g transform="translate(0 70) scale(0.3)"><MarbleBoat x={0} y={0} /></g>
      </Exhibit>
      <Exhibit x={xs[2]} n={3} k={popIn(c.abs, wf(19, "island"))} label="AN ISLAND BRIDGE">
        <g transform="translate(-20 90) scale(0.4)">
          <rect x={-300} y={0} width={600} height={60} fill="#5fb6d8" stroke={INK} strokeWidth={6} />
          <Pavilion x={80} y={10} s={0.8} />
          <Bridge x0={-300} x1={-70} y={10} />
        </g>
      </Exhibit>
      <Exhibit x={xs[3]} n={4} k={popIn(c.abs, wf(19, "glass-plate"))} label="A GLASS PLATE">
        <rect x={-100} y={-110} width={200} height={230} fill="#c9d8de" fillOpacity={0.85} stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-40} r={36} fill="#5a6670" />
        <path d="M -60 110 Q -60 10 0 10 Q 60 10 60 110 Z" fill="#5a6670" />
      </Exhibit>
      <Exhibit x={xs[4]} n={5} k={popIn(c.abs, wf(19, "arsenic"))} label="A TRACE OF ARSENIC">
        <path d="M -40 -110 L 40 -110 L 40 -80 L 70 80 Q 70 110 40 110 L -40 110 Q -70 110 -70 80 L -40 -80 Z" fill="#e8f4fa" stroke={INK} strokeWidth={4} />
        <path d="M -58 30 L 58 30 L 66 80 Q 66 104 40 104 L -40 104 Q -66 104 -60 80 Z" fill="#f4f4ee" stroke="none" />
        <text y={80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson}>As</text>
      </Exhibit>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={xs[i] + 150} y1={420} x2={xs[i + 1] - 150} y2={420} stroke={P.gold} strokeWidth={5} strokeDasharray="12 10" opacity={ramp(c.abs, wf(19, "arsenic"))} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list
export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "Lab, Beijing 2008: spectrometer bench; two scientists at work; a glass slide with a strand of hair pops up; host walks in", draw: lab2008, sfx: [[0.6, "card"]] },
  { b: 1, kind: "draw", note: "Chongling, the Western Qing Tombs: red wall + tumulus among pines; a scientist carries a sample case", draw: chongling },
  { b: 2, kind: "draw", note: "Real photograph said to show the Guangxu Emperor (Commons, PD), framed; host; THE OFFICIAL STORY: A LONG ILLNESS", draw: guangxuPhoto, sfx: [[0.02, "archive"]] },
  { b: 3, kind: "draw", note: "Lab: a calendar flips 2003 → 2008 while scientists work; FIVE YEARS OF CROSS-CHECKING", draw: fiveYears },
  { b: 4, kind: "card", note: "Host card: arsenic in his hair more than 2,000× normal", title: "THE RESULT", host: "r", mood: "surprised", body: { num: "2,000×", caption: "more arsenic in his hair than normal", note: "neutron activation + atomic spectrometry" } },
  { b: 5, kind: "draw", note: "Three panels: TOMB SOIL ✗, HERBAL MEDICINE ✗, ONE MASSIVE DOSE (a spike chart draws); a scientist points", draw: notThis, sfx: [[0.05, "card"], [0.4, "card"], [0.7, "card"]] },
  { b: 7, kind: "close", note: "Host: the Guangxu Emperor had been poisoned", heading: "POISONED", mood: "surprised" },
  { b: 8, kind: "draw", note: "Split night: island pavilion on the lake (14 Nov 1908, Guangxu, 37) | palace hall (15 Nov 1908, Cixi, 72); lamps go out; LESS THAN A DAY APART (no deaths shown)", draw: twoDeaths },
  { b: 9, kind: "draw", note: "Real photograph of Cixi by Yu Xunling, about 1903 (Commons, PD), framed; host", draw: cixiPhoto, sfx: [[0.02, "archive"]] },
  { b: 10, kind: "card", note: "Host card: 47 years at the centre, 1861–1908, an empire of 400 million", title: "AT THE CENTRE OF POWER", host: "r", mood: "happy", body: { num: "47 years", caption: "1861 – 1908", note: "an empire of four hundred million people" } },
  { b: 11, kind: "draw", note: "Summer 1852: the north gate of the Forbidden City (神武門), banner guards; a 16-year-old girl walks toward it; AGED 16 · SIXTH OF EIGHT RANKS", draw: (c) => gateScene(c, {}) },
  { b: 13, kind: "draw", note: "Parchment: the eight consort ranks as bars, NOBLE LADY (6) in gold, two attendant ranks below; Lan points; CONFUCIAN PRECEDENT drops in above; host", draw: ladder },
  { b: 15, kind: "draw", note: "Eight regents topple like dominoes (power, not death) while Cixi holds a seal; 8 REGENTS · 0 REGIMENTS", draw: regents },
  { b: 16, kind: "draw", note: "Split: RAILWAYS, TELEGRAPHS, SHIPYARDS, FOREIGN OFFICE pop on green | DEFEATS, COLLAPSE on dark", draw: modernAndFall, sfx: [[0.15, "card"], [0.3, "card"], [0.45, "card"], [0.6, "card"], [0.8, "card"]] },
  { b: 17, kind: "draw", note: "Two framed caricatures: THE DRAGON LADY (coins, stone boat) | THE MISUNDERSTOOD REFORMER (book, train)", draw: caricatures, sfx: [[0.25, "card"], [0.6, "card"]] },
  { b: 18, kind: "close", note: "Host: neither caricature survives the evidence", heading: "NEITHER SURVIVES THE EVIDENCE", mood: "smug" },
  { b: 19, kind: "draw", note: "Five exhibits on a museum wall: a carved seal, a stone boat, an island bridge, a glass plate, a trace of arsenic; host", draw: exhibits, sfx: [[0.45, "card"], [0.55, "card"], [0.65, "card"], [0.75, "card"], [0.88, "card"]] },
  { b: 20, kind: "draw", note: "Title CIXI — From Low-Rank Concubine to China's Real Ruler over the gate at dusk; a mule cart stops, the girl steps out and walks to the gate", draw: (c) => gateScene(c, { cart: true, title: true }), sfx: [[0.02, "card"]] },
];

// keep tree-shaking quiet about helpers used only in later parts
void CJK; void JADE; void Narrator; void Lake;
