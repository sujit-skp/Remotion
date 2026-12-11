// 12 Cixi — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4) pointing.
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 --frame=0 → 2160×2160 PNG.
//   1 hook: two deaths less than a day apart, 1908 · 2 two seals, no battle, 1861 · 3 the Marble Boat question
//   4 the 2008 arsenic finding + "Full video on the channel now ▶"
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Bean } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { CxDefs, Defs, Edict, Hall, INK, Lake, LabBench, MarbleBoat, Pavilion, SealMark, SpikeChart, look } from "./draw";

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

export const CxPost1: React.FC = () => (
  <Card n={1} title="NOVEMBER 1908 · TWO DEATHS" caption="The emperor died on 14 November. The Empress Dowager died the next afternoon.">
    <rect width={1920} height={1080} fill="url(#cxNight)" />
    <Lake y={700} sec={0} h={400} />
    <Pavilion x={520} y={710} s={1.1} />
    <rect x={958} y={0} width={6} height={1080} fill={P.gold} />
    <rect x={964} y={860} width={960} height={220} fill="#8a8070" stroke={INK} strokeWidth={5} />
    <Hall x={1360} y={870} s={0.7} w={700} />
  </Card>
);

export const CxPost2: React.FC = () => (
  <Card n={2} title="TWO SEALS · NO BATTLE · 1861" caption="A stamped edict, two small seals and a faster road overturned an emperor's deathbed will.">
    <rect width={1920} height={1080} fill="url(#cxHall)" />
    <Edict x={1000} y={460} w={900} h={520} lines={7} title="IMPERIAL EDICT" />
    <SealMark x={700} y={560} s={1.4} text="御賞" />
    <SealMark x={1300} y={560} s={1.4} text="同道堂" />
    <Bean x={300} y={1080} scale={1.1} {...look("cixi")} holdR="seal" rightArm={110} mood="smug" />
  </Card>
);

export const CxPost3: React.FC = () => (
  <Card n={3} title="DID A STONE BOAT SINK A NAVY?" caption="Naval money did reach the Summer Palace. But historians find four bigger reasons the fleet lost.">
    <rect width={1920} height={1080} fill="url(#cxDay)" />
    <rect y={620} width={1920} height={460} fill="#5fb6d8" stroke={INK} strokeWidth={5} />
    <MarbleBoat x={860} y={760} s={1.1} />
  </Card>
);

export const CxPost4: React.FC = () => (
  <Card n={4} title="2008 · THE HAIR TEST" caption="Arsenic in the emperor's hair: more than 2,000 times normal. Who gave it is still unproven." cta>
    <rect width={1920} height={1080} fill="url(#cxLab)" />
    <rect y={860} width={1920} height={220} fill="#b9c8d2" stroke={INK} strokeWidth={5} />
    <LabBench x={560} y={860} s={0.9} sec={0} />
    <SpikeChart x={1250} y={380} w={640} h={380} k={1} />
    <Bean x={1100} y={1060} scale={0.9} {...look("scientist2")} mood="surprised" rightArm={120} />
  </Card>
);
