// 003 Finland — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4).
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 → 2160×2160 (entry: community-entry.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Host } from "../../branding/HostV4";
import { TITLE } from "../../kit/ui";
import { Defs } from "../baltic/draw";
import { Bureau, Talk } from "./draw";
import { F } from "./figure";
import { Door, Score, SecretFile } from "./props";
import { Carriage, DoorHall } from "./sets";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; hostX?: number; children: React.ReactNode }> = ({ n, title, caption, cta, hostX = 1730, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 36, left: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 36, right: 48, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", inset: 0, transform: cta ? undefined : "translateY(26px)" }}>
      <div style={{ position: "absolute", top: 82, left: 60, right: 60, height: 190, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", textWrap: "balance", fontFamily: TITLE, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: P.ink } as React.CSSProperties}>{title}</div>
      <div style={{ position: "absolute", left: 70, top: 290, width: 940, height: 529, boxSizing: "border-box", borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
        <svg width={924} height={513} viewBox="0 0 1920 1066"><Defs />{children}<Host x={hostX} y={1040} scale={0.62} mood="smug" point={70} facing={-1} /></svg>
      </div>
      <div style={{ position: "absolute", top: 846, left: 70, right: 70, height: 118, display: "flex", alignItems: "center", justifyContent: "center", background: P.royal, borderRadius: 16, padding: "0 28px", textAlign: "center", textWrap: "balance", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: "#fff", boxSizing: "border-box" } as React.CSSProperties}>{caption}</div>
    </div>
    {cta && <div style={{ position: "absolute", bottom: 46, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 34, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>}
  </AbsoluteFill>
);
const Post1: React.FC = () => <Card n={1} title="1939: STALIN’S MEN ORDER THE VICTORY MUSIC" caption="Dmitri Shostakovich got the job. By most accounts it was for a parade in Helsinki."><Bureau winter front={<g transform="translate(1210 600) rotate(5)"><Score x={0} y={0} s={1.1} /></g>}><F k="zhdanov" holdR="none" x={760} y={1010} s={1.6} rightArm={96} mood="smug" /></Bureau></Card>;
const Post2: React.FC = () => <Card n={2} title="1944: THE PLAN TO OCCUPY HELSINKI" caption="Stalin and Molotov crossed it out, “for reasons that the archives do not make clear.”"><Talk map={false} front={<g><SecretFile x={690} y={250} s={0.82} title={["OCCUPY", "HELSINKI"]} year="1944" /><g stroke="#c8262c" strokeWidth={34} strokeLinecap="round"><path d="M 740 330 L 1150 830 M 1150 330 L 740 830" /></g></g>}><F k="stalin" x={400} y={1010} s={1.6} holdR="pen" rightArm={92} mood="stern" /></Talk></Card>;
const Post3: React.FC = () => <Card n={3} title="THE TRAIN WITH CLOSED SHUTTERS" caption="Until 1956, trains from Helsinki crossed a Soviet base. Passengers sat in the dark."><Carriage sec={1} /><F k="passenger" x={400} y={1010} pose="sit" mood="worried" /><F k="editor" x={1060} y={1010} pose="stand" s={1.3} facing={-1} mood="surprised" /></Card>;
const Post4: React.FC = () => <Card n={4} title="WHICH DOOR CAME CLOSEST TO OPENING?" caption="March 1940, summer 1944 or spring 1948? Vote in the poll!" cta><DoorHall />{([["1940", 330, "#2f62a8"], ["1944", 800, "#b8332a"], ["1948", 1270, "#2f7a55"]] as const).map(([y, x, c]) => <Door key={y} x={x} y={905} s={1.3} year={y} c={c} open={0.5} />)}</Card>;
export const POSTS = [Post1, Post2, Post3, Post4];
