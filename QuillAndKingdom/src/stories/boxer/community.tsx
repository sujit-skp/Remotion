// 13 Boxer Rebellion — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4)
// pointing. Every line states only what the film says. Designed at 1080×1080; render --scale=2 --frame=0 → 2160×2160.
//   1 hook: 450 million taels, about one per person · 2 the 55-day siege and Old Betsy · 3 the forgotten siege of Beitang
//   4 the silver that became Tsinghua + "Full video on the channel now ▶"
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Bean } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { Cathedral, CxDefs, Defs, Flames, Ingot, IngotPile, INK, Legation, OldBetsy, Sandbags, Steamship, TsinghuaGate, look } from "./draw";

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

export const BxPost1: React.FC = () => (
  <Card n={1} title="450,000,000 TAELS · 1901" caption="The Boxer Protocol's bill came to about one tael of silver for every person in China.">
    <rect width={1920} height={1080} fill="url(#cxDusk)" />
    <rect y={860} width={1920} height={220} fill="#c9b88a" stroke={INK} strokeWidth={5} />
    <IngotPile x={460} y={880} s={1.5} rows={5} />
    {(["farmer", "farmWife", "boatman"] as const).map((k, i) => (
      <g key={k}>
        <Bean x={980 + i * 200} y={1060} scale={0.75} {...look(k)} mood="worried" rightArm={60} />
        <Ingot x={980 + i * 200} y={740} s={0.7} />
      </g>
    ))}
  </Card>
);

export const BxPost2: React.FC = () => (
  <Card n={2} title="55 DAYS · THE LEGATIONS" caption="Silk sandbags, pony for dinner, and a cannon built from four countries' parts: Old Betsy.">
    <rect width={1920} height={1080} fill="url(#cxDay)" />
    <rect y={860} width={1920} height={220} fill="#d8d0bf" stroke={INK} strokeWidth={5} />
    <Legation x={1180} y={860} s={0.8} flag={["#2a3a7a", "#c0392b", "#2a3a7a"]} />
    <Sandbags x0={60} x1={1000} y={900} rows={3} />
    <OldBetsy x={480} y={780} s={1} kick={0.5} flash={1} />
  </Card>
);

export const BxPost3: React.FC = () => (
  <Card n={3} title="THE FORGOTTEN SIEGE · BEITANG" caption="Two miles away, ~40 sailors and 3,000+ Chinese Catholics held a cathedral. Hundreds died.">
    <rect width={1920} height={1080} fill="#2a1e2a" />
    <rect y={300} width={1920} height={560} fill="#c8602a" opacity={0.35} />
    <Cathedral x={760} y={900} s={0.95} hit={1} />
    <Flames x={1000} y={520} s={0.8} sec={1} />
    <rect y={900} width={1920} height={180} fill="#5a4434" stroke={INK} strokeWidth={5} />
    <Bean x={1300} y={1060} scale={0.8} {...look("henry")} mood="stern" rightArm={60} />
  </Card>
);

export const BxPost4: React.FC = () => (
  <Card n={4} title="THE SILVER THAT CAME BACK" caption="America returned its over-claim as scholarships. A confiscated garden became Tsinghua University." cta>
    <rect width={1920} height={1080} fill="url(#cxDay)" />
    <rect y={620} width={960} height={460} fill="#5f9ac8" stroke={INK} strokeWidth={5} />
    <Steamship x={480} y={720} s={0.7} sec={0} />
    <rect x={960} y={860} width={960} height={220} fill="#8ac06a" stroke={INK} strokeWidth={5} />
    <TsinghuaGate x={1320} y={860} s={0.75} />
  </Card>
);
