// 002 Canada — look sheets: every figure, every flag and prop, every place (entry: look-entry in entry.tsx, comp CA-Look)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bean } from "../../kit/Bean";
import { CAST } from "./cast";
import { BallotBox, Cannon, Cloth, Defs, Envelope, F, Gunboat, INK, Lectern, Leaf, Mailbox, Phone, Pig, Potato, RouteSign, S, SecretFile, Sheet, Stamp, Steamboat, TITLE, Train, Warship, OldCar, type FlagKey } from "./draw";
import { Arch, City, Country, Court, Desk, Farm, Fort, Hall, Podium, QuebecWalls, Rink, River, Room, Sea, Snow, Table, Town, Windmill } from "./sets";

const keys = Object.keys(CAST);
const PER = 18;
const Cast: React.FC<{ n: number }> = ({ n }) => <g><rect width={1920} height={1080} fill="#a9d3ea" />{keys.slice(n * PER, (n + 1) * PER).map((k, i) => { const { name, role, scale = 1, ...l } = CAST[k]; const x = 120 + (i % 9) * 210, y = 460 + Math.floor(i / 9) * 520; return <g key={k}><Bean {...l} x={x} y={y} scale={0.86 * scale} /><text x={x} y={y + 30} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={17} fill={INK}>{name}</text><text x={x} y={y + 50} textAnchor="middle" fontFamily="Arial" fontSize={14} fill={INK}>{role}</text></g>; })}</g>;
const FL: FlagKey[] = ["us13", "us15", "us26", "us33", "us36", "us46", "us48", "us", "gb1774", "gb", "ensign", "ca", "fenian"];
const SETS: [string, React.ReactNode][] = [
  ["summer", <Country key={1} sec={1} />], ["autumn", <Country key={2} t="autumn" />], ["snow", <g key={3}><Country t="snow" /><Snow sec={2} /></g>], ["wheat", <Country key={4} t="wheat" />], ["dusk", <Country key={5} t="dusk" />], ["room", <g key={6}><Room win /><Table y={860} /></g>],
  ["hall", <Hall key={7} flag="us36" />], ["quebec", <QuebecWalls key={8} />], ["quebec night", <QuebecWalls key={9} night />], ["river", <River key={10} sec={1} />], ["river night", <River key={11} sec={1} t="night" falls />], ["fort", <Fort key={12} sec={1} white={1} />],
  ["windmill", <Windmill key={13} sec={1} smoke />], ["town", <Town key={14} snow sign="J. A. MACDONALD" />], ["court", <Court key={15} />], ["farm", <Farm key={16} sec={1} />], ["sea", <Sea key={17} sec={1} />], ["desk", <Desk key={18} />], ["rink", <Rink key={19} sec={1} />], ["podium", <Podium key={20} l="us" r="ca" />], ["arch", <Arch key={21} sec={1} l="CHILDREN OF A COMMON MOTHER" />], ["city", <City key={22} sec={1} />],
];
const Props1 = () => <g><rect width={1920} height={1080} fill="#8cc868" />{FL.map((k, i) => <g key={k} transform={`translate(${30 + (i % 5) * 380} ${20 + Math.floor(i / 5) * 230})`}><Cloth k={k} h={170} /><text y={200} fontFamily="Arial" fontSize={22}>{k}</text></g>)}<Pig x={1300} y={690} /><Potato x={1600} y={690} /><Potato x={1760} y={690} up={1} /><Cannon x={300} y={1040} /><OldCar x={760} y={1040} /><Train x={1500} y={1040} /></g>;
const Props2 = () => <g><rect width={1920} height={1080} fill="#4f9ac8" /><Warship x={360} y={480} k="gb" s={0.9} /><Steamboat x={1050} y={400} fire={1} s={0.9} sec={1} /><Gunboat x={1600} y={400} k="us36" s={0.8} /><Envelope x={300} y={800} s={0.8} year="1774" /><Stamp x={330} y={960} s={0.7} /><Mailbox x={700} y={1060} s={1.1} stuffed /><SecretFile x={860} y={520} s={0.62} title={["DEFENCE", "SCHEME No. 1"]} year="1921" /><RouteSign x={1360} y={640} /><Phone x={1650} y={760} s={0.8} /><BallotBox x={1400} y={1050} s={0.9} /><Sheet x={1860} y={600} s={0.6} /><Leaf x={1850} y={950} h={150} /></g>;
const PAGES: React.ReactNode[] = [...Array.from({ length: Math.ceil(keys.length / PER) }, (_, i) => <Cast key={i} n={i} />), <Props1 key="a" />, <Props2 key="b" />, ...SETS.map(([n, el]) => <g key={n}>{el}<F k="macYoung" x={300} y={1040} s={1.3} /><F k="franklin" x={1640} y={1040} s={1.3} /><text x={20} y={50} fontFamily={TITLE} fontWeight={900} fontSize={40} {...S} strokeWidth={0} fill={INK}>{n}</text></g>)];
export const LOOK_N = PAGES.length;
export const Look: React.FC = () => <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Defs />{PAGES[Math.min(useCurrentFrame(), LOOK_N - 1)]}</svg></AbsoluteFill>;
void Lectern;
