// 004 Kaliningrad — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4).
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 → 2160×2160 (entry: community-entry.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Host } from "../../branding/HostV4";
import { TITLE } from "../../kit/ui";
import { Defs, Dog, Doc, Farmyard, NameTag, OldTown, Street, Bowl, Loaf } from "./draw";
import { F } from "./figure";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; hostX?: number; host?: boolean; children: React.ReactNode }> = ({ n, title, caption, cta, hostX = 1730, host = true, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 36, left: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 36, right: 48, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", inset: 0, transform: cta ? undefined : "translateY(26px)" }}>
      <div style={{ position: "absolute", top: 82, left: 60, right: 60, height: 190, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", textWrap: "balance", fontFamily: TITLE, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: P.ink } as React.CSSProperties}>{title}</div>
      <div style={{ position: "absolute", left: 70, top: 290, width: 940, height: 529, boxSizing: "border-box", borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
        <svg width={924} height={513} viewBox="0 0 1920 1066"><Defs />{children}{host && <Host x={hostX} y={1040} scale={0.62} mood="smug" point={70} facing={-1} />}</svg>
      </div>
      <div style={{ position: "absolute", top: 846, left: 70, right: 70, height: 118, display: "flex", alignItems: "center", justifyContent: "center", background: P.royal, borderRadius: 16, padding: "0 28px", textAlign: "center", textWrap: "balance", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: "#fff", boxSizing: "border-box" } as React.CSSProperties}>{caption}</div>
    </div>
    {cta && <div style={{ position: "absolute", bottom: 46, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 34, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>}
  </AbsoluteFill>
);
const Post1: React.FC = () => <Card n={1} title="GERMAN FOR ALMOST 700 YEARS. THEN EVERYONE WAS GONE." caption="Before the war, 372,000 people lived in Königsberg. Today it is Kaliningrad, Russia."><OldTown sec={1} /><F k="frau" x={520} y={1030} s={1.5} holdR="suitcase" rightArm={14} /><F k="girl" x={840} y={1035} s={1.7} /></Card>;
const Post2: React.FC = () => <Card n={2} title="THE PAPER THAT FORGOT 100,000 PEOPLE" caption="Potsdam, August 1945: a new border, and not one word about the people."><rect x={-60} y={-60} width={2040} height={1200} fill="#7a2f34" /><Doc x={150} y={170} w={1300} head="CITY OF KOENIGSBERG AND THE ADJACENT AREA" lines={["The new border runs from the", "Bay of Danzig to the east …", "_"]} size={66} /></Card>;
const Post3: React.FC = () => <Card n={3} host={false} title="THE PRICE OF BREAD WAS HER NAME" caption="Thousands of children walked to Lithuania. To stay, they had to become somebody else."><Farmyard sec={1} /><F k="girl" x={700} y={1030} s={2} rightArm={70} /><F k="farmwife" x={1330} y={1030} s={1.55} facing={-1} mood="calm" rightArm={78} holdNode={(x, y) => <Loaf x={x} y={y + 18} s={0.6} />} /><NameTag x={420} y={250} s={1.15} rot={-4} t="HER NAME" cross={1} /></Card>;
const Post4: React.FC = () => <Card n={4} title="WHAT HAD YOU NEVER HEARD BEFORE?" caption="The forgotten paper, the wolf children, the teacher’s letter or the famine? Vote in the poll!" cta><Street sec={1} mode="snow" /><F k="korkina" x={330} y={1030} s={1.5} mood="worried" rightArm={30} /><F k="girl" x={760} y={1036} s={1.6} pose="kneel" lean={16} /><F k="boy" x={1100} y={1036} s={1.6} pose="kneel" facing={-1} lean={16} /><Bowl x={940} y={1046} s={1.4} n={0.5} /><Dog x={1330} y={990} s={0.9} sec={0} /></Card>;
export const POSTS = [Post1, Post2, Post3, Post4];
