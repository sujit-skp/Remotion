// 005 Austria — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4).
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 → 2160×2160 (entry: community-entry.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Host } from "../../branding/HostV4";
import { TITLE } from "../../kit/ui";
import { Banquet, Carafe, Country, Defs, Door, Enns, F, Glass, Sedan } from "./draw";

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
/** a glass of water in the hand */
const W = (x: number, y: number) => <Glass x={x} y={y + 16} s={0.95} c="#9fd8f7" />;
const Post1: React.FC = () => <Card n={1} title="NOBODY GETS RID OF THE RED ARMY. FOUR MEN DID." caption="In April 1955 they flew to Moscow. Five months later, the last Soviet soldier was gone."><Country t="dusk" id="atP1" /><F k="raab" x={210} y={1030} s={1.34} /><F k="figl" x={500} y={1030} s={1.34} rightArm={130} /><F k="scharf" x={790} y={1030} s={1.34} holdR="none" /><F k="kreisky" x={1080} y={1030} s={1.34} /><F k="redhome" x={1420} y={1030} s={1.34} walk={1} /></Card>;
const Post2: React.FC = () => <Card n={2} host={false} title="SHE WAS TAKEN OFF A BRIDGE. HER BOSS DROVE ON." caption="November 1948: Margarethe Ottillinger, 29. She came home in June 1955, on a stretcher."><Enns sec={1} /><F k="krauland" x={610} y={1000} s={1.3} flat /><Sedan x={560} y={1030} s={1.15} door={0.9} /><F k="margcoat" x={1040} y={1040} s={1.46} rightArm={70} leftArm={70} /><F k="guard" x={1385} y={1040} s={1.46} facing={-1} holdR="none" rightArm={88} /></Card>;
const Post3: React.FC = () => <Card n={3} title="THE SOVIETS DRANK WATER" caption="Adolf Schärf wrote it down in shorthand: at the dinner in Moscow, their vodka glasses held water."><Banquet front={<><Carafe x={820} y={980} t="WATER" c="#bfe6fb" s={1.5} /><Glass x={1040} y={980} s={1.5} c="#9fd8f7" /><Glass x={330} y={980} s={1.5} /></>}><F k="scharf" x={300} y={1000} s={1.4} holdR="none" look={1} mood="surprised" /><F k="bulganin" x={690} y={1000} s={1.4} holdR="none" holdNode={W} rightArm={120} /><F k="molotov" x={1230} y={1000} s={1.4} facing={-1} holdR="none" holdNode={W} rightArm={100} /></Banquet></Card>;
const Post4: React.FC = () => <Card n={4} title="SKILL OR LUCK?" caption="The word “neutrality”, Stalin’s death, the oil and the money, or pure luck? Vote in the poll!" cta><rect x={-60} y={-60} width={2040} height={1200} fill="#2f5f86" /><Door x={1050} y={1010} s={1.5} year="1955" open={0.5} /><F k="raab" x={480} y={1030} s={1.6} walk={1} rightArm={70} /></Card>;
export const POSTS = [Post1, Post2, Post3, Post4];
