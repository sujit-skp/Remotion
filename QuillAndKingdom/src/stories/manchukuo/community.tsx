// 11 Manchukuo — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4) pointing.
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 --frame=0 → 2160×2160 PNG.
//   1 hook: August 1945, the emperor on the runway · 2 five feet of track, 1931 · 3 42 votes to 1, Japan walks out
//   4 from emperor to gardener + "Full video on the channel now ▶"
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Bean } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { Defs, INK, MkDefs, Plane, Rails, Sorghum, look } from "./draw";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; children: React.ReactNode }> = ({ n, title, caption, cta, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 34, left: 40, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 34, right: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", top: 90, left: 60, right: 60, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 62, lineHeight: 1.08, color: INK }}>{title}</div>
    <div style={{ position: "absolute", left: 70, top: 290, width: 940, height: 529, borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
      <svg width={940} height={529} viewBox="0 0 1920 1080">
        <Defs />
        <MkDefs />
        {children}
        {/* the host, bottom right, pointing into the picture */}
        <ellipse cx={1760} cy={1060} rx={90} ry={14} fill="#000" opacity={0.2} />
        <Host x={1760} y={1062} scale={0.62} mood="smug" point={70} facing={-1} />
      </svg>
    </div>
    <div style={{ position: "absolute", top: 840, left: 70, right: 70, height: 110, display: "flex", alignItems: "center", justifyContent: "center", background: P.royal, borderRadius: 16, padding: "0 28px", textAlign: "center", fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 34, lineHeight: 1.2, color: "#fbfaf6" }}>{caption}</div>
    {cta && (
      <div style={{ position: "absolute", bottom: 40, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 34, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>
    )}
  </AbsoluteFill>
);

export const MkPost1: React.FC = () => (
  <Card n={1} title="AUGUST 1945 · SHENYANG AIRFIELD" caption="China's last emperor waits for the next plane to Japan. Soviet paratroopers land first.">
    <rect width={1920} height={1080} fill="#8ab0c8" />
    <rect x={-40} y={-40} width={2000} height={600} fill="url(#mkStorm)" />
    <rect x={-40} y={700} width={2000} height={420} fill="#6a5a42" stroke={INK} strokeWidth={6} />
    <Plane x={1180} y={600} s={0.95} facing={-1} mark="su" gear />
    <Bean x={1240} y={1000} scale={0.95} {...look("sovietPara")} rightArm={60} facing={-1} mood="stern" />
    <Bean x={480} y={1060} scale={1.25} {...look("puyiCoat")} rightArm={10} look={1} mood="surprised" />
    {[0, 1].map((i) => <rect key={i} x={700 + i * 110} y={920 - i * 50} width={140} height={100} rx={12} fill="#7a4a26" stroke={INK} strokeWidth={6} />)}
  </Card>
);

export const MkPost2: React.FC = () => (
  <Card n={2} title="FIVE FEET OF TRACK · 1931" caption="By most accounts the blast damaged barely five feet of rail. Manchuria fell within five months.">
    <rect width={1920} height={1080} fill="#141a2e" />
    <circle cx={1000} cy={640} r={480} fill="url(#tpGlow)" opacity={0.8} />
    <Sorghum y={760} n={30} night h={240} />
    <rect x={-40} y={760} width={2000} height={360} fill="#2a2420" />
    <Rails y={840} night />
    <g transform="translate(1000 820)">
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i * Math.PI * 2) / 14;
        const r = i % 2 ? 220 : 360;
        return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r * 0.7} stroke={i % 3 ? "#ffd84a" : "#f08a2a"} strokeWidth={20} strokeLinecap="round" />;
      })}
      <circle r={100} fill="#fff6c8" />
    </g>
    <Bean x={420} y={1000} scale={1.1} {...look("kawamoto")} pose="kneel" rightArm={70} lean={10} mood="surprised" />
  </Card>
);

export const MkPost3: React.FC = () => (
  <Card n={3} title="42 VOTES TO 1" caption="February 1933: the League adopted the Lytton Report. Japan walked out, and the League did nothing.">
    <rect width={1920} height={1080} fill="#f1ead8" />
    {[160, 420, 1100, 1360].map((x) => <rect key={x} x={x} y={140} width={140} height={360} rx={70} fill="#bcd8ec" stroke={INK} strokeWidth={5} />)}
    <rect x={-40} y={700} width={2000} height={420} fill="#8a5a2b" stroke={INK} strokeWidth={5} />
    <g stroke={INK} strokeWidth={6}>
      <rect x={560} y={150} width={480} height={330} rx={12} fill="#1d2a24" />
      {Array.from({ length: 42 }, (_, i) => <circle key={i} cx={600 + (i % 10) * 44} cy={200 + Math.floor(i / 10) * 50} r={14} fill="#5ad07a" strokeWidth={2} />)}
      <circle cx={600 + 2 * 44} cy={200 + 4 * 50} r={14} fill={P.crimson} strokeWidth={2} />
    </g>
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={140 + i * 220} y={820} width={180} height={40} fill="#6a4020" stroke={INK} strokeWidth={4} /><Bean x={230 + i * 220} y={860} scale={0.62} outfit="suit" coat={["#3a3a40", "#4a3a5a", "#2a3a4a", "#5a4a3a"][i]} trim={P.gold} hair="parted" pose="sit" rightArm={140} mood="happy" /></g>)}
    <Bean x={1240} y={1010} scale={0.95} {...look("matsuoka")} rightArm={20} facing={1} walk={2} mood="angry" />
  </Card>
);

export const MkPost4: React.FC = () => (
  <Card n={4} title="FROM EMPEROR TO GARDENER" caption="Manchukuo lasted barely thirteen and a half years. Its emperor ended up potting seedlings in Beijing." cta>
    <rect width={1920} height={1080} fill="#a8d890" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 220} y1={-40} x2={i * 220} y2={1120} stroke="#fbfaf6" strokeWidth={10} opacity={0.7} />)}
    <line x1={-40} y1={300} x2={1960} y2={300} stroke="#fbfaf6" strokeWidth={10} opacity={0.7} />
    <rect x={-40} y={860} width={2000} height={260} fill="#7a5a3a" stroke={INK} strokeWidth={6} />
    {[1100, 1300].map((x) => <g key={x} stroke={INK} strokeWidth={5}><path d={`M ${x - 50} 860 L ${x + 50} 860 L ${x + 36} 760 L ${x - 36} 760 Z`} fill="#c8643a" /><path d={`M ${x} 760 q -40 -80 -10 -150 q 30 70 10 150 q 40 -90 70 -110 q 0 80 -70 110`} fill="#4f9a4a" /></g>)}
    <Bean x={720} y={1000} scale={1.15} {...look("puyiGardener")} rightArm={60} facing={1} mood="happy" />
  </Card>
);
