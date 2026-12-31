// 001 Cuba — look sheets for the user's OK (every character + every main set, as stills, before any scene is built).
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Host } from "../../branding/HostV4";
import { Bean } from "../../kit/Bean";
import { TITLE } from "../../kit/ui";
import { CAST } from "./cast";
import { B26, Cessna, Cheque, Cloth, Drone, F35, type FlagKey, Maine, ReasonFile, U2 } from "./props";
import { Beach, Blackout, CaneField, Casino, Council, Desk, Embassy, Fence, Glow, LittleHavana, Malecon, MissileSite, Port, Raft, Water } from "./sets";

const BG = `radial-gradient(ellipse at 50% 40%, #fbf1d8 0%, ${P.parch} 60%, ${P.parchDeep} 120%)`;
const Sheet: React.FC<{ t: string; children: React.ReactNode }> = ({ t, children }) => (
  <AbsoluteFill style={{ background: BG }}><svg width={1920} height={1080} viewBox="0 0 1920 1080"><text x={960} y={54} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.ink}>{t}</text>{children}</svg></AbsoluteFill>
);
const Label: React.FC<{ x: number; y: number; n: string; r: string; fs?: number }> = ({ x, y, n, r, fs = 18 }) => (
  <g textAnchor="middle"><text x={x} y={y} fontFamily={TITLE} fontWeight={900} fontSize={fs} fill={P.ink}>{n}</text><text x={x} y={y + fs + 3} fontFamily="Georgia, serif" fontStyle="italic" fontSize={fs - 1} fill="#5a4630">{r}</text></g>
);
export const Fig: React.FC<{ k: string; x: number; y: number; s: number } & Partial<React.ComponentProps<typeof Bean>>> = ({ k, x, y, s, ...e }) => {
  const { name: _n, role: _r, scale = 1, ...l } = CAST[k];
  return <Bean {...l} x={x} y={y} scale={s * scale} {...e} />;
};
const People: React.FC<{ rows: string[][] }> = ({ rows }) => (
  <>{rows.map((row, r) => row.map((k, i) => { const step = 1880 / row.length; const x = 20 + step * (i + 0.5); const y = r ? 985 : 500; return <g key={k}><ellipse cx={x} cy={y} rx={88} ry={12} opacity={0.12} /><Fig k={k} x={x} y={y} s={0.78} /><Label x={x} y={y + 38} n={CAST[k].name} r={CAST[k].role} fs={17} /></g>; }))}</>
);
export const CuCastA: React.FC = () => <Sheet t="001 CUBA — THE CAST, 1823 TO 1961"><People rows={[["adams", "marti", "weyler", "hearst", "mckinley", "garcia", "mambi"], ["usSailor", "rider", "platt", "batista", "fidel", "raul", "che"]]} /></Sheet>;
export const CuCastB: React.FC = () => <Sheet t="001 CUBA — THE CAST, 1961 TO 2026"><People rows={[["eisenhower", "kennedy", "stevenson", "khrushchev", "exile", "sovSoldier", "rafter"], ["pilot", "obama", "raulOld", "canel", "trump", "mother", "miami"]]} /></Sheet>;

const Tiles: React.FC<{ items: [string, string, React.ReactNode][] }> = ({ items }) => (
  <>{items.map(([n, r, el], i) => { const w = 600; const h = 337.5; const x = 40 + (i % 3) * 620; const y = 84 + Math.floor(i / 3) * 490; return <g key={n}><svg x={x} y={y} width={w} height={h} viewBox="0 0 1920 1080">{el}</svg><rect x={x} y={y} width={w} height={h} fill="none" stroke={P.ink} strokeWidth={5} /><Label x={x + w / 2} y={y + h + 36} n={n} r={r} fs={21} /></g>; })}</>
);
export const CuSetsA: React.FC = () => (
  <Sheet t="001 CUBA — THE PLACES (1)"><Tiles items={[
    ["THE MALECÓN", "Havana by day", <Malecon key="a" />],
    ["HAVANA HARBOUR, 1898", "the Maine on her friendly visit", <g key="b"><rect width={1920} height={1080} fill="#bfe7f5" /><path d="M 0 640 Q 500 520 1000 610 Q 1500 540 1920 630 L 1920 800 L 0 800 Z" fill="#8fbf7a" stroke={P.ink} strokeWidth={5} /><Water y={720} /><Maine x={960} y={800} s={1.5} /></g>],
    ["THE FENCE", "Guantánamo Bay", <Fence key="c" />],
    ["THE CANE FIELDS", "a few months of wages a year", <g key="d"><CaneField /><Fig k="mambi" x={1300} y={980} s={1} mood="worried" holdR="sack" rightArm={30} /></g>],
    ["THE PLAYGROUND", "Havana, 1950s", <Casino key="e" />],
    ["BAY OF PIGS", "17 April 1961", <Beach key="f" />],
  ]} /></Sheet>
);
export const CuSetsB: React.FC = () => (
  <Sheet t="001 CUBA — THE PLACES (2)"><Tiles items={[
    ["THE SECURITY COUNCIL", "1961 and 1962", <g key="a"><Council /><Fig k="stevenson" x={1520} y={1040} s={0.95} /></g>],
    ["MISSILE SITE", "October 1962", <g key="b"><MissileSite /><Fig k="sovSoldier" x={960} y={1010} s={0.95} /></g>],
    ["THE STRAITS", "summer 1994", <g key="c"><Raft /><Fig k="rafter" x={760} y={806} s={0.85} /></g>],
    ["THE EMBASSY", "the flag returns, 2015", <Embassy key="d" />],
    ["BLACKOUT", "Havana, 2026", <g key="e"><Blackout /><Glow x={925} y={865} /><Fig k="mother" x={800} y={980} s={1.15} /></g>],
    ["LITTLE HAVANA", "Miami", <g key="f"><LittleHavana /><Fig k="miami" x={700} y={990} s={1.15} rightArm={140} holdR="none" /><Fig k="mother" x={1250} y={990} s={1.1} mood="happy" leftArm={140} rightArm={140} holdR="none" /></g>],
  ]} /></Sheet>
);
export const CuFile: React.FC = () => (
  <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Desk>
    <ReasonFile x={60} y={150} s={1.05} year="1961" place="BAY OF PIGS" lines={[["Castro's own", "pilots are", "rebelling"], ["The United States", "organised this"], ["Planned, paid for", "and run by", "the CIA"]]} stamp="COVER STORY" />
    <Cheque x={1130} y={770} s={0.86} rot={-5} />
    <g transform="translate(1290 180) scale(0.5)"><ReasonFile x={0} y={-130} year="2026" place="PORT OF HAVANA" lines={[["Drones and", "missiles"], ["Unjustified", "attack"], null]} stamp="EMPTY" stampColor="#8a8578" /></g>
    <Host x={1300} y={748} scale={0.36} mood="grumpy" />
  </Desk></svg></AbsoluteFill>
);
const FL: [FlagKey, string, string][] = [["us", "United States", "50 stars · since 1960"], ["us48", "United States", "48 stars · 1912–59"], ["us45", "United States", "45 stars · 1898"], ["cu", "Cuba", "since 1902"], ["es", "Spain", "1898 (arms simplified)"], ["su", "Soviet Union", "1962"], ["ve", "Venezuela", "eight stars"]];
export const CuObjects: React.FC = () => (
  <Sheet t="001 CUBA — FLAGS, AIRCRAFT AND THE STRIKE">
    {FL.map(([k, n, r], i) => { const x = 40 + (i % 4) * 330; const y = 90 + Math.floor(i / 4) * 230; return <g key={k}><g transform={`translate(${x} ${y})`}><Cloth k={k} h={150} /></g><Label x={x + 142} y={y + 178} n={n} r={r} fs={17} /></g>; })}
    <F35 x={1600} y={190} s={1.05} /><Label x={1600} y={290} n="F-35" r="December 2026" />
    <U2 x={1620} y={410} s={0.85} /><Label x={1600} y={480} n="U-2 spy plane" r="October 1962" />
    <B26 x={250} y={700} s={0.85} solid /><Label x={250} y={790} n="THE EXILES' B-26" r="metal nose, false markings" />
    <B26 x={700} y={700} s={0.85} solid={false} /><Label x={700} y={790} n="CUBA'S REAL B-26" r="clear nose" />
    <Cessna x={260} y={920} s={0.85} /><Label x={250} y={1020} n="Rescue plane" r="1996 · unarmed" />
    <Drone x={700} y={910} s={1.1} /><Label x={700} y={1020} n="Attack drone" r="as Washington describes it" />
    <svg x={980} y={560} width={900} height={440} viewBox="0 110 1920 939"><Port hit /></svg><rect x={980} y={560} width={900} height={440} fill="none" stroke={P.ink} strokeWidth={5} /><Label x={1430} y={1030} n="PORT OF HAVANA, 28 DECEMBER 2026" r="the four warehouse units" />
  </Sheet>
);
