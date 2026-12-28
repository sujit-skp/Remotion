// 16 Baltic Fleet — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4).
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 → 2160×2160.
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Host } from "../../branding/HostV4";
import { CxDefs } from "../boxer/sets";
import { Defs, F, Fog, HullSection, INK, Merchant, SeaFront, SeaSky, Searchlight, Trawler, Warship } from "./draw";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; children: React.ReactNode }> = ({ n, title, caption, cta, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 34, left: 40, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 34, right: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", top: 82, left: 60, right: 60, height: 190, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 56, lineHeight: 1.08, color: INK }}>{title}</div>
    <div style={{ position: "absolute", left: 70, top: 290, width: 940, height: 529, borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
      <svg width={940} height={529} viewBox="0 0 1920 1080"><Defs /><CxDefs />{children}<Host x={1760} y={1050} scale={0.62} mood="smug" point={70} facing={-1} /></svg>
    </div>
    <div style={{ position: "absolute", top: 846, left: 70, right: 70, height: 110, display: "flex", alignItems: "center", justifyContent: "center", background: P.royal, borderRadius: 16, padding: "0 28px", textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: "#fff", boxSizing: "border-box" }}>{caption}</div>
    {cta && <div style={{ position: "absolute", bottom: 46, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 34, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>}
  </AbsoluteFill>
);
export const BfPost1: React.FC = () => (
  <Card n={1} title="ONE LIT SHIP IN THE FOG" caption="A lit hospital ship trailed 38 Russian ships trying to slip past Japan in the dark.">
    <SeaSky mood="fog" hy={560} /><g opacity={0.35}><Warship x={1200} y={590} s={0.3} night /><Warship x={1520} y={590} s={0.3} night kind="oslyabya" /></g><Fog k={0.7} y={450} /><Merchant x={760} y={840} s={1.1} kind="hospital" lights sec={1} /><SeaFront mood="fog" y0={870} />
  </Card>
);
export const BfPost2: React.FC = () => (
  <Card n={2} title="22 OCTOBER 1904: THE WRONG TARGET" caption="In the North Sea mist, the fleet fired on British fishing boats for about twenty minutes.">
    <SeaSky mood="night" hy={560} /><Searchlight x={560} y={600} a={10} len={1500} /><Warship x={420} y={820} s={0.74} night fire={0.9} sec={1} /><Trawler x={1200} y={840} s={1} lit num="H" facing={-1} sec={1} /><SeaFront mood="night" y0={870} />
  </Card>
);
export const BfPost3: React.FC = () => (
  <Card n={3} title="ARMOUR UNDER THE SEA" caption="So much coal was piled aboard that the armour belt sank below the waterline.">
    <rect width={1920} height={1080} fill="#bfe3f4" /><HullSection x={800} y={590} s={1.15} load={1} water={false} /><rect x={-10} y={590} width={1940} height={500} fill="#2a7ab8" opacity={0.55} /><path d={`M -10 590 ${Array.from({ length: 18 }, (_, i) => `q 30 ${i % 2 ? 10 : -10} 60 0 t 60 0`).join(" ")}`} fill="none" stroke="#fff" strokeWidth={6} />
  </Card>
);
export const BfPost4: React.FC = () => (
  <Card n={4} title="BEATEN BY TOGO, OR BY ITS OWN EMPIRE?" caption="18,000 miles, seven months, and a mission that had died on the way. What do you think?" cta>
    <SeaSky mood="dusk" hy={600} /><Warship x={900} y={690} s={0.5} sec={1} /><SeaFront mood="dusk" y0={720} /><F k="togo" x={420} y={1050} s={1.35} /><F k="nicholas" x={1290} y={1050} s={1.35} facing={-1} mood="worried" />
  </Card>
);
