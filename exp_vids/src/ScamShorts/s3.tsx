// SHORT 3 · "The Bank CEO Who Lost $47 Million" (Shan Hanes, Elkhart, Kansas, 2023). Script: Stories/11 …/shorts/s3/script.txt.
// Word indexes = s3-words.json (lines start at 0, 22, 45, 56, 70; CTA 79). Story 10 Shorts style.
//   A  a small-town bank; the vault doors open and money streams out: −$47,000,000; HOW?
//   B  Hanes in front of HEARTLAND BANK (drawn, case card: no free photo) → a phone with a friendly chat + a rising crypto chart
//   C  the wire counter 1 → 11 (Flow still: banker with the glowing chart, labelled)
//   D  CLOSED on the bank door → 24+ YEARS stamp
//   E  the Pink-free close: a lock on a brain (untouched) vs a heart pulled by a string: THEY TARGET YOUR TRUST
// Facts: Story 11 script lines 172–178 + review.md (DOJ District of Kansas 2024: Heartland Tri-State Bank CEO, pig-butchering
// scheme, 11 wires May–July 2023 of the bank's money, $47.1 M; bank failed July 2023; sentenced Aug 2024 to 293 months).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Hanes } from "../Scam/lib/cast";
import { PinkBrain } from "../Scam/lib/PinkBrain";
import { EndCard, Era, FadeEnd, FlyingHost, Layer, Svg, cutAt, punchAt } from "./common";
import { ColorFilters, Flash, Glitch, Grain, HEAD, Light, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const Bank: React.FC<{ x: number; y: number; s?: number; closed?: number }> = ({ x, y, s = 1, closed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={5}>
    <rect x={-330} y={-360} width={660} height={360} fill="#e8d9bf" />
    <path d="M -370 -360 L 0 -480 L 370 -360 Z" fill={P.navy} />
    <rect x={-240} y={-338} width={480} height={64} rx={8} fill="#fffaf0" />
    <text x={0} y={-292} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={38} fill={P.navy} stroke="none" letterSpacing="2">HEARTLAND BANK</text>
    {[-270, -180, 180, 270].map((cx) => <rect key={cx} x={cx - 18} y={-250} width={36} height={250} fill="#f7f1e3" />)}
    <rect x={-80} y={-210} width={160} height={210} rx={8} fill="#5a3a2a" />
    {closed > 0 && (
      <g transform={`translate(0 -120) rotate(-5) scale(${closed})`}>
        <rect x={-120} y={-40} width={240} height={80} rx={10} fill="#fffaf0" stroke={P.coral} strokeWidth={8} />
        <text x={0} y={18} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={52} fill={P.coral} stroke="none">CLOSED</text>
      </g>
    )}
  </g>
);

/* ---------------------------------------------------------------- A · the bank pours money out (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const LOST = W(13);
  const HOW = W(21);
  const tag = 1 - lerp(f, W(3) - 6, W(3), 0, 1);
  const flow = Math.max(0, f - LOST);
  const money = Math.round(47 * lerp(f, LOST, LOST + 34, 0, 1));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #bfe6ff 0%, #e8f4ff 60%, #e9c46a 60%, #e9c46a 100%)", overflow: "hidden" }}>
      <Svg>
        <circle cx={880} cy={380} r={80} fill="#fff3b0" />
        <Bank x={540} y={1150} s={1.3} />
        {/* bills streaming out of the door */}
        {f >= LOST - 2 && Array.from({ length: 14 }, (_, k) => {
          const t = ((flow * 1.6 + k * 9) % 120) / 120;
          return <rect key={k} x={480 + Math.sin(k * 2.3) * 40 + t * (k % 2 ? 520 : -520)} y={1000 - t * 700 + Math.sin(t * 9 + k) * 30} width={70} height={36} rx={4} fill="#a7d8a0" stroke={P.navy} strokeWidth={2.5} transform={`rotate(${(k * 37) % 60 - 30} ${520 + t * 200} ${1000 - t * 700})`} opacity={1 - t * 0.6} />;
        })}
        <g transform="translate(540 1480)" opacity={f < LOST - 2 ? 0 : 1}>
          <rect x={-360} y={-90} width={720} height={150} rx={28} fill={P.navy} stroke="#fff" strokeWidth={5} />
          <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={86} fill={P.coral}>−${money},000,000</text>
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="You run a bank." at={[W(0), W(1), W(2), W(3)]} size={104} color={P.navy} font={HEAD} highlight={{ "bank.": P.indigo }} />
        <Rise text="You'd never fall for a scam." at={[W(4), W(5), W(6), W(7), W(8), W(9)]} size={70} color={P.navy} font={HEAD} />
      </div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag }}>
        <div style={{ padding: "12px 26px", borderRadius: 28, background: P.coral, border: `5px solid #fff`, fontFamily: HEAD, fontWeight: 800, fontSize: 56, color: "#fff", transform: `rotate(-3deg) scale(${0.97 + 0.03 * Math.sin(f / 5)})` }}>A BANKER. SCAMMED.</div>
      </div>
      <Shake hits={[HOW]} amp={20}>
        <Glitch at={[HOW]} len={6}>
          <div style={{ position: "absolute", top: 1640, left: 0, right: 0, textAlign: "center", opacity: f < HOW ? 0 : 1, transform: `scale(${pop(f, HOW, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 220, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>HOW?</span>
          </div>
        </Glitch>
      </Shake>
      <Flash at={HOW} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · Shan Hanes and the friendly chat */
const Chat: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const PIG = W(35);
  const CRY = W(44);
  const phone = pop(f, W(30));
  return (
    <AbsoluteFill>
      <Light glows={[[300, 500, P.yellow], [800, 1500, P.cyan]]} />
      <Svg>
        <Bank x={540} y={900} s={0.9} />
        <Hanes x={300} y={1560} scale={1.45} facing={1} expression={f > CRY ? "happy" : "neutral"} leftArm={14} rightArm={f > W(30) ? 60 : 14} />
        {/* the phone: friendly chat + a rising chart */}
        <g transform={`translate(760 1290) scale(${f < W(30) ? 0 : phone})`} {...O} strokeWidth={5}>
          <rect x={-170} y={-300} width={340} height={600} rx={44} fill="#2b2f38" />
          <rect x={-150} y={-272} width={300} height={544} rx={28} fill="#f4f7fb" stroke="none" />
          <rect x={-130} y={-240} width={220} height={70} rx={18} fill="#ffffff" strokeWidth={2} />
          <rect x={-90} y={-150} width={220} height={70} rx={18} fill="#cfe3fb" strokeWidth={2} />
          {f > CRY - 4 && (
            <g>
              <rect x={-130} y={-50} width={260} height={180} rx={16} fill="#eef5ff" strokeWidth={2} />
              <path d={`M -110 100 L -60 60 L -10 80 L 40 20 L ${lerp(f, CRY, CRY + 14, 40, 110)} ${lerp(f, CRY, CRY + 14, 20, -30)}`} fill="none" stroke={P.cyan} strokeWidth={8} />
            </g>
          )}
        </g>
      </Svg>
      <Era text="ELKHART, KANSAS" at={A + 6} />
      <div style={{ position: "absolute", top: 270, left: 50, right: 50 }}>
        <Rise text="Shan Hanes ran a small bank" at={[W(22), W(23), W(24), W(25), W(26), W(27)]} size={80} color={P.navy} font={HEAD} highlight={{ Shan: P.coral, Hanes: P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 1700, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: P.coral, border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 44, color: "#fff", opacity: f < PIG ? 0 : 1, transform: `scale(${pop(f, PIG)})` }}>pig butchering</div>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 44, color: P.navy, opacity: f < CRY ? 0 : 1, transform: `scale(${pop(f, CRY)})` }}>“crypto”</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · eleven wire transfers */
const Wires: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(2);
  const EL = W(48);
  const OWN = W(53);
  const n = f < EL ? 0 : Math.min(11, 1 + Math.floor(lerp(f, EL, EL + 36, 0, 10, (x) => x)));
  const z = 1.06 + 0.1 * lerp(f, A, cutAt(3), 0, 1);
  return (
    <AbsoluteFill style={{ background: "#0b0d14", overflow: "hidden" }}>
      <Img src={staticFile("scam/thumbs/thumb5-banker.jpg")} style={{ position: "absolute", height: "100%", left: "50%", transform: `translateX(-57%) scale(${z})`, transformOrigin: "57% 50%", filter: "brightness(1.15) saturate(1.15)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,20,50,.85) 0%, rgba(10,20,50,.15) 40%, rgba(10,20,50,.15) 60%, rgba(10,20,50,.85) 100%)" }} />
      <Era text="2023" at={A + 6} dark />
      <div style={{ position: "absolute", top: 280, left: 50, right: 50 }}>
        <Rise text="Eleven wire transfers" at={[EL, W(49), W(50)]} size={100} color="#fff" font={HEAD} highlight={{ Eleven: P.yellow }} />
      </div>
      <div style={{ position: "absolute", top: 1380, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "18px 40px", borderRadius: 30, background: P.navy, border: "5px solid #fff", fontFamily: HEAD, fontWeight: 800, fontSize: 120, color: P.yellow, opacity: f < EL ? 0 : 1 }}>{n} / 11</div>
      </div>
      <div style={{ position: "absolute", top: 1600, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < OWN ? 0 : 1 }}>
        <div style={{ padding: "12px 30px", borderRadius: 999, background: P.coral, border: "4px solid #fff", fontFamily: UI, fontWeight: 700, fontSize: 48, color: "#fff", transform: `scale(${pop(f, OWN)})` }}>his own bank's money</div>
      </div>
      <div style={{ position: "absolute", bottom: 40, right: 40, padding: "6px 14px", borderRadius: 10, background: "rgba(0,0,0,.55)", fontFamily: UI, fontSize: 24, color: "#fff" }}>Illustration · AI image</div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · the bank failed; 24+ years */
const Failed: React.FC = () => {
  const f = useCurrentFrame();
  const FAIL = W(58);
  const YRS = W(65);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #c9d6f0 0%, #e8eef8 60%, #cdbb8a 60%, #cdbb8a 100%)", overflow: "hidden" }}>
      <Svg>
        <Bank x={540} y={1150} s={1.3} closed={f < FAIL ? 0 : Math.min(1.04, pop(f, FAIL))} />
      </Svg>
      <div style={{ position: "absolute", top: 220, left: 50, right: 50 }}>
        <Rise text="The bank failed." at={[W(56), W(57), FAIL]} size={110} color={P.navy} font={HEAD} highlight={{ "failed.": P.coral }} />
      </div>
      {f >= YRS && (
        <div style={{ position: "absolute", top: 1440, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "10px 34px", border: `8px solid ${P.coral}`, borderRadius: 16, fontFamily: HEAD, fontWeight: 800, fontSize: 74, color: P.coral, background: "#fffaf0", transform: `rotate(-4deg) scale(${2 - Math.min(1, pop(f, YRS))})` }}>24+ YEARS IN PRISON</div>
        </div>
      )}
      <Ring x={540} y={1030} at={FAIL} color={P.coral} size={800} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- E · they target your trust */
const Trust: React.FC = () => {
  const f = useCurrentFrame();
  const BRAIN = W(74);
  const TRUST = W(78);
  return (
    <AbsoluteFill>
      <Light glows={[[300, 800, P.indigo], [800, 1300, P.coral]]} />
      <Svg>
        {/* the brain, safe behind a lock: untouched */}
        <g opacity={f < BRAIN - 6 ? 0 : 1} transform={`translate(330 1180) scale(${f < BRAIN - 6 ? 0 : Math.min(1.04, pop(f, BRAIN - 6))}) translate(-330 -1180)`}>
          <PinkBrain x={300} y={1180} scale={0.75} mood="smug" leftArm={25} rightArm={25} />
          <g transform="translate(480 1050)" {...O} strokeWidth={5}>
            <path d="M -30 0 L -30 -26 Q -30 -58 0 -58 Q 30 -58 30 -26 L 30 0" fill="none" stroke="#5a6170" strokeWidth={11} />
            <rect x={-48} y={-4} width={96} height={76} rx={12} fill={P.yellow} />
          </g>
        </g>
        {/* a heart pulled by a string */}
        <g opacity={f < TRUST - 4 ? 0 : 1}>
          <path d={`M 780 600 L 780 ${lerp(f, TRUST - 4, TRUST + 8, 820, 900)}`} stroke={P.navy} strokeWidth={4} />
          <path transform={`translate(780 ${lerp(f, TRUST - 4, TRUST + 8, 940, 1020)}) scale(3.4)`} d="M 0 14 C -30 -6 -26 -30 -10 -30 C -2 -30 0 -22 0 -18 C 0 -22 2 -30 10 -30 C 26 -30 30 -6 0 14 Z" fill={P.coral} stroke={P.navy} strokeWidth={1.4} />
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 220, left: 40, right: 40 }}>
        <Rise text="Scams don't target your brain." at={[W(70), W(71), W(72), W(73), BRAIN]} size={84} color={P.navy} font={HEAD} highlight={{ "brain.": P.indigo }} />
      </div>
      <div style={{ position: "absolute", top: 1290, left: 40, right: 40, opacity: f < W(75) ? 0 : 1 }}>
        <Rise text="They target your trust." at={[W(75), W(76), W(77), TRUST]} size={104} color={P.coral} font={HEAD} />
      </div>
    </AbsoluteFill>
  );
};

export const Short3: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { ch: cutAt(1), wi: cutAt(2), fa: cutAt(3), tr: cutAt(4), end: cutAt(5) };
  const punch = [W(21), W(58), W(78)];
  return (
    <AbsoluteFill style={{ background: "#172B4D" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.ch + 12} exit="fade"><Hook /></Layer>
        <Layer id="ch" a={CUTS.ch} b={CUTS.wi + 12} enter="fade"><Chat /></Layer>
        <Layer id="wi" a={CUTS.wi} b={CUTS.fa + 12} enter="fade"><Wires /></Layer>
        <Layer id="fa" a={CUTS.fa} b={CUTS.tr + 12} enter="fade"><Failed /></Layer>
        <Layer id="tr" a={CUTS.tr} b={CUTS.end} enter="fade" exit="up"><Trust /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1250, face: -1, mood: "surprised", ra: 60, wand: "up" },
          { at: 10, x: 130, y: 1850, s: 0.42, face: 1, mood: "surprised", ra: 60, wand: "up" },
          { at: CUTS.ch + 18, x: 910, y: 1840, s: 0.45, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.wi + 16, x: 140, y: 1860, s: 0.42, face: 1, mood: "worried", ra: 120 },
          { at: CUTS.fa + 16, x: 160, y: 1860, s: 0.45, face: 1, mood: "worried", ra: 120 },
          { at: CUTS.tr + 16, x: 930, y: 1880, s: 0.42, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(91) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(3)} />
    </AbsoluteFill>
  );
};
