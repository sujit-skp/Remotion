// 001 Cuba — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4).
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 → 2160×2160.
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Host } from "../../branding/HostV4";
import { Cheque, Maine, ReasonFile } from "./props";
import { Desk, MissileSite, Water } from "./sets";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; host?: boolean; hostX?: number; children: React.ReactNode }> = ({ n, title, caption, cta, host = true, hostX = 1700, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 34, left: 40, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 34, right: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", top: 82, left: 60, right: 60, height: 190, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 56, lineHeight: 1.08, color: P.ink }}>{title}</div>
    <div style={{ position: "absolute", left: 70, top: 290, width: 940, height: 529, borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
      <svg width={924} height={513} viewBox="0 0 1920 1066">{children}{host && <Host x={hostX} y={1040} scale={0.62} mood="smug" point={70} facing={-1} />}</svg>
    </div>
    <div style={{ position: "absolute", top: 846, left: 70, right: 70, height: 110, display: "flex", alignItems: "center", justifyContent: "center", background: P.royal, borderRadius: 16, padding: "0 28px", textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: "#fff", boxSizing: "border-box" }}>{caption}</div>
    {cta && <div style={{ position: "absolute", bottom: 46, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 34, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>}
  </AbsoluteFill>
);
export const CuPost1: React.FC = () => (
  <Card n={1} title="THE CHECK CUBA WILL NOT CASH" caption="$4,085 a year for Guantánamo Bay. That is about eleven dollars a day.">
    <Desk><Cheque x={190} y={350} s={1.55} rot={-4} /></Desk>
  </Card>
);
export const CuPost2: React.FC = () => (
  <Card n={2} title="1898: REMEMBER THE MAINE" caption="The reason given was a mine. Most likely, it was an accident. It was never proven.">
    <rect width={1920} height={1080} fill="#bfe7f5" /><path d="M 0 640 Q 500 520 1000 610 Q 1500 540 1920 630 L 1920 800 L 0 800 Z" fill="#8fbf7a" stroke={P.ink} strokeWidth={5} /><Water y={720} /><Maine x={800} y={800} s={1.5} />
  </Card>
);
export const CuPost3: React.FC = () => (
  <Card n={3} title="1962: THIS TIME, IT WAS TRUE" caption="The missiles were real, and the danger was worse than Washington knew." hostX={960}>
    <MissileSite />
  </Card>
);
export const CuPost4: React.FC = () => (
  <Card n={4} title="2026: THE BOX IS STILL EMPTY" caption="A mine, a cover story, real missiles. Which one will 2026 look like?" cta>
    <Desk><ReasonFile x={330} y={150} s={1.05} year="2026" place="PORT OF HAVANA" lines={[["Drones and", "missiles"], ["Unjustified", "attack"], null]} stamp="EMPTY" stampColor="#8a8578" /></Desk>
  </Card>
);
