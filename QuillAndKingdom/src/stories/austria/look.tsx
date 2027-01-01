// 005 Austria — look sheet (AT-Look, one page per frame): every new set with people in it, flags and props, then the whole cast.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Defs } from "../baltic/draw";
import { CAST } from "./cast";
import { F } from "./figure";
import * as A from "./sets";
import * as P from "./props";
const four = <><P.Jeep x={960} y={1030} s={1.35} back /><P.Riders x={960} y={1030} s={1.35}><F k="french" x={690} y={1010} s={1.02} flat /><F k="red" x={830} y={1010} s={1.02} holdR="none" flat /><F k="brit" x={970} y={1010} s={1.02} flat /><F k="ami" x={1090} y={1010} s={1.02} flat /></P.Riders><P.Jeep x={960} y={1030} s={1.35} /></>;
const women = ["ukr", "ukr2", "margcamp", "ukr", "ukr2", "ukr", "ukr2"];
const PG: [string, React.ReactNode][] = [
  ["Plane to Moscow", <><A.Cabin sec={1} snow /><F k="raab" x={250} y={1050} s={1.25} /><F k="figl" x={720} y={1050} s={1.25} /><F k="scharf" x={1190} y={1050} s={1.25} look={-1} /><F k="kreisky" x={1660} y={1050} s={1.25} facing={-1} /></>],
  ["Vienna 1945", <><A.Wien era="ruin" sec={1} /><F k="red" x={560} y={1050} /><F k="wienerin" x={960} y={1050} /><F k="kid" x={1180} y={1050} /><F k="redkind" x={1380} y={1050} facing={-1} /></>],
  ["Four in a jeep", <><A.Wien flags sec={1} />{four}</>],
  ["Prater", <><A.Wien wheel era="ruin" sec={1} /><F k="wiener" x={560} y={1050} /><F k="mother" x={1340} y={1050} facing={-1} /></>],
  ["Enns bridge, 1948", <><A.Enns sec={1} /><P.Sedan x={470} y={1030} s={1.1} door={0.6} /><F k="margcoat" x={960} y={1055} /><F k="guard" x={1270} y={1050} facing={-1} /></>],
  ["Enns bridge, today", <><A.Enns now sec={1} /><P.Sedan x={900} y={1030} s={1.1} c="#3f8ac8" /></>],
  ["The niche in Baden", <><A.Niche /><F k="margcell" x={960} y={940} s={1.05} flat /><g opacity={0.9}><A.Niche front shut={0.9} /></g><F k="nkvd" x={1480} y={1050} facing={-1} /></>],
  ["Ministry", <><A.Ministry /><F k="marg" x={800} y={1050} /><F k="krauland" x={1240} y={1050} facing={-1} /></>],
  ["Oil field", <><A.Oil flag="su" sec={1} /><F k="redoff" x={1540} y={1050} facing={-1} /><P.Barrel x={260} y={1040} s={1.2} /><P.Barrel x={380} y={1050} s={1.2} /></>],
  ["Seven women, one horse", <><A.Country t="snow" id="atSn" /><P.Wagon x={260} y={1020} s={1} rope={1500} />{women.map((k, i) => <F key={i} k={k} x={640 + i * 180} y={1040 + 14 * (i % 2)} s={1.12} lean={13} walk={i * 1.3} leftArm={70} rightArm={60} />)}</>],
  ["Moscow, the airfield", <><A.Country t="snow" id="atAir" trees={false} /><P.Plane x={820} y={900} s={1.25} door /><F k="raab" x={520} y={1050} leftArm={58} rightArm={58} lean={4} /><F k="molotov" x={1480} y={1050} facing={-1} /><P.Flag x={1680} y={960} k="su" h={100} pole={560} /><P.Flag x={1180} y={940} k="at" h={100} pole={560} /></>],
  ["The gramophone", <><A.Guest sec={1} mic={1} /><P.Gramophone x={960} y={880} s={1.05} notes sec={2} /><rect x={760} y={880} width={400} height={60} fill="#7a4a2c" stroke={P.INK} strokeWidth={6} /><path d="M 790 940 V 1060 M 1130 940 V 1060" stroke={P.INK} strokeWidth={20} /><F k="raab" x={250} y={1050} /><F k="figl" x={550} y={1050} /><F k="scharf" x={1340} y={1050} facing={-1} /><F k="kreisky" x={1660} y={1050} facing={-1} /></>],
  ["Dinner: water in the glass", <A.Banquet front={<><P.Carafe x={700} y={960} t="VODKA" /><P.Carafe x={1220} y={960} t="WATER" c="#bfe6fb" />{[300, 560, 860, 1060, 1400, 1660].map((x) => <P.Glass key={x} x={x} y={960} />)}</>}><F k="figl" x={340} y={1000} s={1.25} holdR="glass" rightArm={110} /><F k="molotov" x={760} y={1000} s={1.25} /><F k="bulganin" x={1160} y={1000} s={1.25} facing={-1} /><F k="khrushchev" x={1560} y={1000} s={1.25} facing={-1} /></A.Banquet>],
  ["Kremlin table", <><A.Kreml><F k="raab" x={360} y={1000} s={1.25} /><F k="scharf" x={660} y={1000} s={1.25} /><F k="khrushchev" x={1270} y={1000} s={1.25} facing={-1} /><F k="molotov" x={1570} y={1000} s={1.25} facing={-1} /></A.Kreml></>],
  ["Belvedere, 15 May 1955", <A.Belvedere crowd sec={1}>{["molotov", "dulles", "figl", "pinay", "macmillan"].map((k, i) => <F key={k} k={k} x={760 + i * 100} y={664} s={0.56} flat />)}<P.Treaty x={960} y={520} s={0.17} sign={1} /></A.Belvedere>],
  ["Marble Hall", <A.Marble front={<P.Treaty x={960} y={880} s={0.55} sign={1} />}>{["molotov", "dulles", "figl", "macmillan", "pinay"].map((k, i) => <F key={k} k={k} x={320 + i * 320} y={980} s={1.25} facing={i > 2 ? -1 : 1} />)}</A.Marble>],
  ["Parliament", <><A.Chamber hands={1} sec={1} /><F k="raab" x={960} y={1060} s={1.2} /></>],
  ["Wiener Neustadt, 1955", <><A.Rails sign="WIENER NEUSTADT" /><P.Stretcher x={960} y={880} s={1.05} /><F k="bearer" x={600} y={1050} rightArm={52} /><F k="bearer" x={1320} y={1050} facing={-1} rightArm={52} /><F k="press" x={1660} y={1050} facing={-1} /><F k="mother" x={260} y={1050} /></>],
  ["Soviet memorial", <><A.Memorial sec={1} /><F k="redhome" x={620} y={1050} facing={-1} walk={1} /><F k="redhome" x={380} y={1050} facing={-1} walk={2.2} /><F k="wienerin" x={1400} y={1050} facing={-1} /></>],
  ["Wotruba Church", <><A.Wotruba sec={1} /><F k="margold" x={260} y={1050} /></>],
  ["Flags", <><rect width={1920} height={1080} fill="#8fb4a0" />{(["at", "us", "uk", "fr", "su", "hu", "nato", "ch", "de"] as const).map((k, i) => <g key={k} transform={`translate(${90 + (i % 3) * 610} ${70 + Math.floor(i / 3) * 340})`}><P.Cloth k={k} h={250} /></g>)}</>],
  ["Props", <><rect width={1920} height={1080} fill="#8fb4a0" /><P.Pass x={290} y={240} /><P.Treaty x={830} y={260} sign={1} /><P.Gramophone x={1290} y={500} s={0.9} notes sec={2} /><P.Derrick x={1680} y={520} sec={1} /><P.Price x={300} y={760} n="10 million" t="TONS OF OIL"><P.Barrel x={-60} y={0} /><P.Barrel x={60} y={0} /></P.Price><P.Price x={860} y={760} n="$150 million" t="IN GOODS"><rect x={-70} y={-130} width={140} height={110} fill="#b8834a" stroke={P.INK} strokeWidth={6} /><path d="M 0 -130 V -20 M -70 -76 H 70" stroke={P.INK} strokeWidth={5} /></P.Price><P.Stretcher x={1480} y={700} s={0.9} /><P.Sedan x={1500} y={1040} s={0.9} /></>],
];
const names = Object.keys(CAST);
export const LOOK_PAGES = PG.length + Math.ceil(names.length / 14);
export const Look: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#d9cdb4" }}><svg viewBox="0 0 1920 1080"><Defs />{f < PG.length ? <>{PG[f][1]}<text x={20} y={44} fontSize={36} fontFamily="Arial" fontWeight={700} fill="#fff" stroke="#000" strokeWidth={7} paintOrder="stroke">{PG[f][0]}</text></> : names.slice((f - PG.length) * 14, (f - PG.length + 1) * 14).map((k, i) => <g key={k}><F k={k} x={150 + (i % 7) * 270} y={500 + Math.floor(i / 7) * 530} s={1.05} /><text x={150 + (i % 7) * 270} y={535 + Math.floor(i / 7) * 530} textAnchor="middle" fontSize={26} fontFamily="Arial">{k}</text></g>)}</svg></AbsoluteFill>; };
