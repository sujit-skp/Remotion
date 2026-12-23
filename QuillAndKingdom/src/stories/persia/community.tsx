// 15 Persia — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4) pointing.
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 --frame=0 → 2160×2160.
//   1 539 BC: a clay barrel in Babylon's wall · 2 the tomb of "Solomon's mother" · 3 1971: "Rest in peace, for we are
//   awake" · 4 WHO OWNS CYRUS? + "Full video on the channel now ▶"
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Host } from "../../branding/HostV4";
import { AncientHall, CxDefs, Cylinder, CyrusTomb, Defs, Fig, Plain, Sheep, Vitrine, INK, look } from "./draw";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; children: React.ReactNode }> = ({ n, title, caption, cta, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 34, left: 40, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 34, right: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", top: 90, left: 60, right: 60, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 56, lineHeight: 1.08, color: INK }}>{title}</div>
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

export const PePost1: React.FC = () => (
  <Card n={1} title="539 BC · A CLAY BARREL IN BABYLON'S WALL" caption="A nine-inch cylinder of baked clay, written in Babylonian cuneiform for Cyrus the Great.">
    <AncientHall />
    <rect x={560} y={820} width={600} height={50} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
    <g transform="translate(860 745) scale(0.8)"><Cylinder x={0} y={0} glow={0.5} /></g>
    <Fig x={420} y={1010} scale={0.66} {...look("scribe")} facing={1} rightArm={80} />
  </Card>
);

export const PePost2: React.FC = () => (
  <Card n={2} title="FOR 2,000 YEARS: 'SOLOMON'S MOTHER'" caption="The villagers beside Cyrus's tomb had no idea who was buried there.">
    <rect width={1920} height={1080} fill="url(#cxDusk)" />
    <Plain y={880} />
    <CyrusTomb x={800} y={880} s={0.95} cols={1} />
    <Fig x={1300} y={1010} scale={0.6} {...look("shepherd")} facing={-1} rightArm={30} />
    <Sheep x={300} y={980} s={1} facing={1} />
  </Card>
);

export const PePost3: React.FC = () => (
  <Card n={3} title="1971 · 'REST IN PEACE, FOR WE ARE AWAKE'" caption="The Shah spoke to the dead king at Pasargadae. Seven years later, the throne was empty.">
    <rect width={1920} height={1080} fill="url(#cxDay)" />
    <Plain y={880} />
    <CyrusTomb x={700} y={880} s={0.9} />
    <Fig x={1240} y={1010} scale={0.66} {...look("shah")} facing={-1} rightArm={90} />
  </Card>
);

export const PePost4: React.FC = () => (
  <Card n={4} title="WHO OWNS CYRUS?" caption="Kings borrowed him. Republics borrowed him. A museum keeps his clay. What do you think?" cta>
    <rect width={1920} height={1080} fill="#2a2a38" />
    <circle cx={960} cy={520} r={380} fill="url(#tpGlow)" opacity={0.6} />
    <rect y={900} width={1920} height={180} fill="#3a3530" stroke={INK} strokeWidth={5} />
    <Vitrine x={900} y={980} s={1.05} glow={1} />
    <Fig x={420} y={1040} scale={0.8} {...look("shah")} facing={1} holdR="none" rightArm={95} mood="smug" />
    <Fig x={1380} y={1040} scale={0.8} {...look("cleric")} facing={-1} holdR="none" rightArm={95} mood="stern" />
  </Card>
);
