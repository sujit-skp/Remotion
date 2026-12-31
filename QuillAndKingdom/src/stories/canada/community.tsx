// 002 Canada — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style, with the host (v4).
// Every line states only what the film says. Designed at 1080×1080; render --scale=2 → 2160×2160 (entry: community-entry.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import swap from "../../../public/maps/ca-swap.json";
import { P } from "../../branding/art";
import { Host } from "../../branding/HostV4";
import { NUM, TITLE } from "../../kit/ui";

import { Envelope, INK, Pig, Potato, RouteSign, S, SecretFile, Warship } from "./props";
import { Desk, Sea, Top } from "./sets";

const Card: React.FC<{ n: number; title: string; caption: string; cta?: boolean; hostX?: number; children: React.ReactNode }> = ({ n, title, caption, cta, hostX = 1700, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 36, left: 44, fontFamily: TITLE, fontWeight: 900, fontSize: 22, letterSpacing: 2, color: P.goldDeep }}>QUILL &amp; KINGDOM HISTORY</div>
    <div style={{ position: "absolute", top: 36, right: 48, fontFamily: TITLE, fontWeight: 900, fontSize: 22, color: P.goldDeep }}>{n}/4</div>
    <div style={{ position: "absolute", inset: 0, transform: cta ? undefined : "translateY(26px)" }}>
      <div style={{ position: "absolute", top: 82, left: 60, right: 60, height: 190, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", textWrap: "balance", fontFamily: TITLE, fontWeight: 900, fontSize: 58, lineHeight: 1.08, color: P.ink } as React.CSSProperties}>{title}</div>
      <div style={{ position: "absolute", left: 70, top: 290, width: 940, height: 529, boxSizing: "border-box", borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
        <svg width={924} height={513} viewBox="0 0 1920 1066">{children}<Host x={hostX} y={1040} scale={0.62} mood="smug" point={70} facing={-1} /></svg>
      </div>
      <div style={{ position: "absolute", top: 846, left: 70, right: 70, height: 118, display: "flex", alignItems: "center", justifyContent: "center", background: P.royal, borderRadius: 16, padding: "0 28px", textAlign: "center", textWrap: "balance", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: "#fff", boxSizing: "border-box" } as React.CSSProperties}>{caption}</div>
    </div>
    {cta && <div style={{ position: "absolute", bottom: 46, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 34, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>}
  </AbsoluteFill>
);
const T: React.FC<{ x: number; y: number; t: string; size?: number; c?: string }> = ({ x, y, t, size = 60, c = "#fff" }) => <text x={x} y={y} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round">{t}</text>;

const Post1: React.FC = () => (
  <Card n={1} title="ROUTE 99: THE ARMY'S ROAD TO CANADA" caption="“The best practicable route to Vancouver is via Route 99…” US Army, War Plan Red, 1935">
    <Desk><SecretFile x={110} y={150} s={1} rot={-4} title={["WAR PLAN", "RED"]} year="1935" /><RouteSign x={1170} y={480} s={2.2} n="" /><text x={1170} y={480 + 2.2 * 64} textAnchor="middle" fontFamily={NUM} fontSize={2.2 * 116} fill={INK}>99</text></Desk>
  </Card>
);
const Post2: React.FC = () => (
  <Card n={2} title="1859: 5 WARSHIPS, 461 SOLDIERS, 1 PIG" caption="An American shot a British company’s pig. The admiral refused to start a war over it.">
    <Sea sec={1} />
    {[[170, 700], [465, 680], [760, 700], [1055, 680], [1350, 700]].map(([x, y], i) => <Warship key={i} x={x} y={y} s={0.36} k="gb" />)}
    <path d="M -60 880 Q 600 820 1200 870 Q 1600 840 1980 880 L 1980 1200 L -60 1200 Z" fill="#8cc868" {...S} />
    <Pig x={820} y={1010} s={1.35} /><Potato x={300} y={1000} s={1.2} /><Potato x={480} y={1025} s={1.2} /><Potato x={1240} y={1015} s={1.2} up={1} />
  </Card>
);
const Arrow: React.FC<{ d: string; tip: string }> = ({ d, tip }) => <g strokeLinecap="round" strokeLinejoin="round"><path d={d} fill="none" stroke={INK} strokeWidth={38} /><path d={tip} fill={P.gold} stroke={INK} strokeWidth={10} /><path d={d} fill="none" stroke={P.gold} strokeWidth={24} /></g>;
const Post3: React.FC = () => (
  <Card n={3} title="1866: SWAP CANADA FOR IRELAND" caption="Irish veterans of the American Civil War set out to capture one and trade it for the other." hostX={1740}>
    <rect width={1920} height={1080} fill="#3f9ad0" />
    <path d={swap.canada} fill="#d5473c" {...S} strokeWidth={4} /><path d={swap.ireland} fill="#3f9d54" {...S} strokeWidth={6} />
    <Arrow d="M 660 190 Q 900 70 1120 172" tip="M 1190 212 L 1098 222 L 1144 122 Z" /><Arrow d="M 1090 930 Q 920 1010 755 948" tip="M 684 912 L 776 900 L 732 1000 Z" />
    <T x={470} y={860} t="CANADA" size={76} /><T x={1290} y={900} t="IRELAND" size={76} />
  </Card>
);
const Post4: React.FC = () => (
  <Card n={4} title="WHICH ATTEMPT CAME CLOSEST?" caption="1775, 1812, 1867 or 1911? Vote in the poll!" cta>
    <Top />
    {([["1775", "The army", 400, 285, -4], ["1812", "General Hull", 1070, 275, 3], ["1867", "The Alaska squeeze", 410, 775, 3], ["1911", "The trade deal", 1080, 780, -3]] as [string, string, number, number, number][]).map(([y, to, a, b, r]) => <Envelope key={y} x={a} y={b} s={0.98} rot={r} year={y} to={to} />)}
  </Card>
);
export const POSTS = [Post1, Post2, Post3, Post4];
