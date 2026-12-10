// 10 Taiping — YouTube community-post carousel (4 cards, 1:1) in the film's Bean style. Every line states only what the
// film says. Designed at 1080×1080; render --scale=2 → 2160×2160 PNG.
//   1 hook: 19 July 1864, 40,000 lb of powder under Nanjing's walls · 2 four failed exams and a pamphlet
//   3 "God the Father outranks his younger son" · 4 20–30 million dead + "Full video on the channel now ▶"
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { Bean } from "../../kit/Bean";
import { CityWall, Defs, Flames, Fuse, INK, Kegs, Stamp, Tunnel, look } from "./draw";
import { FATHER } from "./shots/common";

const Card: React.FC<{ title: string; caption: string; cta?: boolean; children: React.ReactNode }> = ({ title, caption, cta, children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <div style={{ position: "absolute", inset: 18, border: `5px solid ${P.goldDeep}`, borderRadius: 26 }} />
    <div style={{ position: "absolute", top: 60, left: 60, right: 60, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 64, lineHeight: 1.08, color: INK }}>{title}</div>
    <div style={{ position: "absolute", left: 70, top: 300, width: 940, height: 529, borderRadius: 22, overflow: "hidden", border: `8px solid ${P.gold}`, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
      <svg width={940} height={529} viewBox="0 0 1920 1080">
        <Defs />
        {children}
      </svg>
    </div>
    <div style={{ position: "absolute", top: 862, left: 70, right: 70, textAlign: "center", fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 40, lineHeight: 1.2, color: "#5a4020" }}>{caption}</div>
    {cta && (
      <div style={{ position: "absolute", bottom: 46, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 36, color: P.crimsonDeep }}>FULL VIDEO ON THE CHANNEL NOW ▶</div>
    )}
  </AbsoluteFill>
);

export const TpPost1: React.FC = () => (
  <Card title="19 JULY 1864 · NANJING" caption="Roughly 40,000 lb of black powder, stacked in a tunnel under the walls of a kingdom on no modern map.">
    <Tunnel sec={1} />
    <Kegs x={1330} y={900} n={4} />
    <Fuse x0={120} x1={1290} y={890} burn={0.6} sec={1.2} />
    <Bean x={420} y={900} scale={0.9} {...look("xiangSoldier")} facing={-1} holdR="torch" rightArm={70} walk={2} lean={12} mood="surprised" />
  </Card>
);

export const TpPost2: React.FC = () => (
  <Card title="FOUR FAILED EXAMS · ONE PAMPHLET" caption="1827, 1836, 1837, 1843 — then he finally read the booklets he'd been handed in Canton.">
    <rect width={1920} height={1080} fill="#1f3b8f" />
    <circle cx={1400} cy={420} r={520} fill="url(#tpGlow)" opacity={0.4} />
    {["1827", "1836", "1837", "1843"].map((y, i) => (
      <Stamp key={y} x={1180 + (i % 2) * 380} y={220 + Math.floor(i / 2) * 200} year={y} text="FAILED" k={1} rot={i % 2 ? 6 : -8} />
    ))}
    <Bean x={560} y={1060} scale={1.9} {...look("hongYoung")} holdR="tracts" rightArm={75} nod={10} look={1} mood="surprised" />
  </Card>
);

export const TpPost3: React.FC = () => (
  <Card title="“GOD THE FATHER OUTRANKS HIS YOUNGER SON”" caption="Yang Xiuqing's trances let a charcoal burner command the Heavenly King himself.">
    <rect width={1920} height={1080} fill="#2a1d14" />
    <circle cx={1260} cy={420} r={600} fill="url(#tpGlow)" opacity={0.55} />
    <g opacity={0.55}><Bean x={1260} y={820} scale={1.7} {...FATHER} rightArm={130} leftArm={60} mood="angry" /></g>
    <Bean x={1260} y={1000} scale={1.2} {...look("yang")} rightArm={160} leftArm={110} mood="angry" />
    <Bean x={560} y={1020} scale={1.15} {...look("hongKing")} holdL="none" holdR="none" pose="kneel" lean={28} nod={14} rightArm={20} mood="worried" />
  </Card>
);

export const TpPost4: React.FC = () => (
  <Card title="20–30 MILLION DEAD" caption="The deadliest civil war in recorded history — and up to 70 million by broader estimates." cta>
    <rect width={1920} height={1080} fill="#2a1414" />
    <CityWall top={420} foot={1100} />
    <Flames x={0} y={430} w={1920} h={200} sec={1.4} />
    {[300, 960, 1600].map((x) => <circle key={x} cx={x} cy={240} r={220} fill="#555" opacity={0.5} />)}
    <rect width={1920} height={1080} fill="#c8323a" opacity={0.12} />
  </Card>
);
