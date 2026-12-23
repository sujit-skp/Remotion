// 14 Ottoman Empire — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4)
// pointing. Every line states only what the film says. Designed at 1080×1080; render --scale=2 --frame=0 → 2160×2160.
//   1 hook: one building, four lives (537 church · 1453 mosque · 1934 museum · 2020 mosque)
//   2 1453: some 70 ships hauled over a hill into the Golden Horn · 3 the 'ottoman' footstool
//   4 the last Ottoman in a New York walk-up + "Full video on the channel now ▶"
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Host } from "../../branding/HostV4";
import { CxDefs, Defs, Fig, HagiaSophia, Ship, WalkUp, INK, look } from "./draw";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; children: React.ReactNode }> = ({ n, title, caption, cta, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 34, left: 40, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 34, right: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", top: 90, left: 60, right: 60, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: INK }}>{title}</div>
    <div style={{ position: "absolute", left: 70, top: 290, width: 940, height: 529, borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
      <svg width={940} height={529} viewBox="0 0 1920 1080">
        <Defs />
        <CxDefs />
        {children}
        <ellipse cx={1760} cy={1060} rx={90} ry={14} fill="#000" opacity={0.2} />
        <Host x={1760} y={1062} scale={0.62} mood="smug" point={70} facing={-1} />
      </svg>
    </div>
    <div style={{ position: "absolute", top: 840, left: 70, right: 70, height: 110, display: "flex", alignItems: "center", justifyContent: "center", background: P.royal, borderRadius: 16, padding: "0 28px", textAlign: "center", fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 32, lineHeight: 1.2, color: "#fbfaf6" }}>{caption}</div>
    {cta && <div style={{ position: "absolute", bottom: 40, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 34, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>}
  </AbsoluteFill>
);

export const OtPost1: React.FC = () => (
  <Card n={1} title="ONE BUILDING · FOUR LIVES" caption="Hagia Sophia: a church in 537, a mosque in 1453, a museum in 1934, a mosque again in 2020.">
    <rect width={1920} height={1080} fill="url(#cxDusk)" />
    <HagiaSophia x={860} y={880} s={1.0} minarets={4} />
    <rect y={880} width={1920} height={200} fill="#c8b48e" stroke={INK} strokeWidth={5} />
  </Card>
);

export const OtPost2: React.FC = () => (
  <Card n={2} title="1453 · SHIPS OVER A HILL" caption="Mehmed II had some 70 ships hauled overland into the Golden Horn, around the great chain.">
    <rect width={1920} height={1080} fill="url(#cxDay)" />
    <path d="M -60 1080 L -60 780 Q 700 360 1300 660 Q 1650 820 1980 780 L 1980 1080 Z" fill="#8ab86a" stroke={INK} strokeWidth={6} />
    <g transform="rotate(-14 600 560)"><Ship x={600} y={600} s={0.85} sec={0} oars /></g>
    <g transform="rotate(12 1180 560)"><Ship x={1180} y={600} s={0.75} sec={1} oars /></g>
  </Card>
);

export const OtPost3: React.FC = () => (
  <Card n={3} title="THE 'OTTOMAN' FOOTSTOOL" caption="A French 'ottomane' sofa became, in English, a place to rest your feet.">
    <rect width={1920} height={1080} fill="#e8dcc8" />
    <rect y={880} width={1920} height={200} fill="#a8805a" stroke={INK} strokeWidth={5} />
    <g transform="translate(1100 880)">
      <rect x={-200} y={-140} width={400} height={110} rx={30} fill="#2f6a4a" stroke={INK} strokeWidth={6} />
      {[-160, 160].map((x) => <rect key={x} x={x - 12} y={-30} width={24} height={30} fill="#6a4426" />)}
    </g>
    <g>
      <rect x={520} y={640} width={50} height={300} rx={12} fill="#7a2a2a" stroke={INK} strokeWidth={5} />
      <rect x={520} y={880} width={250} height={50} rx={12} fill="#9a3a3a" stroke={INK} strokeWidth={5} />
      <rect x={530} y={930} width={20} height={70} fill="#6a4426" />
      <rect x={740} y={930} width={20} height={70} fill="#6a4426" />
    </g>
    <Fig x={640} y={1000} scale={0.7} {...look("diplomat")} pose="sit" holdR="newspaper" rightArm={70} mood="happy" />
    <line x1={720} y1={880} x2={1000} y2={730} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <ellipse cx={1012} cy={724} rx={36} ry={16} fill="#1f1d22" />
  </Card>
);

export const OtPost4: React.FC = () => (
  <Card n={4} title="THE LAST OTTOMAN" caption="A grandson of Abdul Hamid II lived for decades in a New York walk-up, and died in Istanbul in 2009." cta>
    <rect width={1920} height={1080} fill="url(#cxDay)" />
    <WalkUp x={1140} y={880} s={0.95} />
    <rect y={880} width={1920} height={200} fill="#9a9aa2" stroke={INK} strokeWidth={5} />
    <Fig x={620} y={1040} scale={0.75} {...look("ertugrulOsman")} holdR="newspaper" rightArm={70} mood="calm" />
  </Card>
);
