// 1.1 Norway — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4).
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 → 2160×2160 (entry: community-entry.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Host } from "../../branding/HostV4";
import { TITLE } from "../../kit/ui";
import { Cell19, Defs, F, Hall, KarlJohan, PinSheet, Shop } from "./draw";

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
const Post1: React.FC = () => <Card n={1} title="THE MOST DANGEROUS HAT IN NORWAY" caption="Trondheim, February 1942: people in red hats will be punished, say the police."><KarlJohan m="snow" sec={2} /><F k="redman" x={230} y={1040} s={1.36} walk={1} /><F k="redgirl" x={590} y={1040} s={1.44} mood="happy" /><F k="redman2" x={950} y={1040} s={1.36} walk={2} /><F k="wehr" x={1340} y={1040} s={1.36} facing={-1} mood="surprised" /></Card>;
const Post2: React.FC = () => <Card n={2} title="FOURTEEN HOURS, FOR BUTTER" caption="Oslo, spring 1943. Even the women of Quisling’s own party complained."><Shop sec={1} />{([["borghild", 920], ["housewife", 1120], ["nslady", 1320], ["gentleman", 1520]] as const).map(([k, x]) => <F key={k} k={k} x={x} y={1040} s={1.16} facing={-1} holdR="none" rightArm={14} />)}</Card>;
const Post3: React.FC = () => <Card n={3} host={false} title="HE WROTE HIS DIARY WITH A PIN" caption="Petter Moen, Oslo, 1944: more than a thousand sheets of prison paper, pushed into an air duct."><Cell19 pin={false} /><F k="pettercell" x={720} y={1040} s={1.5} nod={12} rightArm={68} holdNode={(x, y) => <PinSheet x={x + 110} y={y - 70} s={0.72} />} /></Card>;
const Post4: React.FC = () => <Card n={4} host={false} title="SOMEBODY KNOCKS. WHAT DO YOU DO?" caption="A letter, a hidden child, a list to burn: most people had about a minute to decide. Vote in the poll!" cta><Hall /><g fill="none" stroke="#fdf6e2" strokeWidth={11} strokeLinecap="round"><path d="M 1040 560 q 30 40 0 80 M 1080 530 q 52 70 0 140 M 920 560 q -30 40 0 80 M 880 530 q -52 70 0 140" /></g><F k="cook" x={280} y={1040} s={1.42} look={0.9} /><F k="kid" x={540} y={1040} s={1.5} look={0.9} /><F k="petter" x={1560} y={1040} s={1.42} facing={-1} look={0.9} holdR="none" mood="worried" /></Card>;
export const POSTS = [Post1, Post2, Post3, Post4];
