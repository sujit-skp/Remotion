// 16 Baltic Fleet — YouTube thumbnails, designed 1920×1080, rendered --scale=4 PNG (Bean style, drawn in code).
//   BfTh1 — BEATEN BEFORE THE BATTLE: the raging admiral in front of a burning, listing battleship
//   BfTh2 — WRONG TARGET: a searchlight pins a Hull trawler, a shocked fisherman in front
//   BfTh3 — NO WAY HOME: the sweating admiral, a ship heaped with coal, palms and a monkey in his cap
//   BfTh4 — 21 SUNK: Togo calm in front, a Russian battleship going down behind him
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { CxDefs } from "../boxer/sets";
import { BattleSmoke, CoalHeap, Defs, F, Island, SeaFront, SeaSky, Searchlight, Splash, Trawler, Warship } from "./draw";
import { Blast, Monkey } from "./sets2";

const { fontFamily: MONT } = loadFont("normal", { weights: ["900"], subsets: ["latin"] });
const Box: React.FC<{ x: number; y: number; size: number; text: string; bg?: string; fg?: string; rot?: number }> = ({ x, y, size, text, bg = "#dc3b33", fg = "#fff", rot = -2 }) => (
  <div style={{ position: "absolute", left: x, top: y, background: bg, color: fg, fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.16}px ${size * 0.28}px`, transform: `rotate(${rot}deg)`, boxShadow: "0 10px 30px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>{text}</div>
);
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><Defs /><CxDefs />{children}<rect width={1920} height={1080} fill="url(#tpVig)" /></svg>
);
const Y = "#f7bd2f";

export const BfTh1: React.FC = () => (
  <AbsoluteFill><Svg>
    <SeaSky mood="dusk" hy={600} /><Warship x={1270} y={842} s={1.02} kind="borodino" sec={3} damage={0.7} roll={-9} smoke={1} /><Blast x={1100} y={680} s={0.85} t={0.5} /><Splash x={1790} y={860} t={0.8} s={1} />
    <SeaFront mood="dusk" y0={860} sec={2} /><F k="rozh" x={400} y={1240} s={1.75} mood="angry" glass={undefined} leftArm={140} rightArm={140} />
  </Svg><Box x={760} y={36} size={130} text="BEATEN" /><Box x={800} y={222} size={84} text="BEFORE THE BATTLE" bg={Y} fg="#111" /></AbsoluteFill>
);
export const BfTh2: React.FC = () => (
  <AbsoluteFill><Svg>
    <SeaSky mood="night" hy={600} /><Searchlight x={1356} y={588} a={160} len={1700} o={1} /><Warship x={1490} y={780} s={0.74} kind="borodino" facing={-1} sec={2} fire={1} />
    <Trawler x={860} y={850} s={1.15} sec={1} lit num="H" /><Splash x={1112} y={890} t={0.8} s={0.55} /><SeaFront mood="night" y0={870} sec={2} />
    <F k="fisher" x={340} y={1230} s={1.7} mood="surprised" holdR="none" leftArm={140} rightArm={140} />
  </Svg><Box x={650} y={60} size={126} text="WRONG TARGET" /></AbsoluteFill>
);
export const BfTh3: React.FC = () => (
  <AbsoluteFill><Svg>
    <SeaSky mood="tropic" hy={600} /><Island x={1500} y={606} s={0.8} /><Warship x={1190} y={850} s={1.15} kind="borodino" sec={2} smoke={0.6} /><g transform="translate(0 -4)"><CoalHeap x={1180} y={760} w={420} /></g><Monkey x={1180} y={596} s={1} sec={0.3} hat />
    <SeaFront mood="tropic" y0={850} sec={2} /><F k="rozh" x={400} y={1230} s={1.7} mood="worried" glass={undefined} leftArm={20} rightArm={120} />
  </Svg><Box x={750} y={60} size={122} text="NO WAY HOME" /></AbsoluteFill>
);
export const BfTh4: React.FC = () => (
  <AbsoluteFill><Svg>
    <SeaSky mood="battle" hy={600} /><BattleSmoke k={0.7} sec={2} y={470} /><Warship x={1270} y={840} s={1} kind="borodino" sec={3} damage={0.9} roll={26} sink={60} smoke={0} /><Blast x={1120} y={710} s={0.85} t={0.4} /><Splash x={1760} y={870} t={0.8} s={1} />
    <SeaFront mood="battle" y0={860} sec={2} /><F k="togo" x={400} y={1230} s={1.75} mood="calm" />
  </Svg><Box x={800} y={36} size={180} text="21 SUNK" /></AbsoluteFill>
);
