// 1.1 Norway — look sheet (NO-Look, one page per frame): every set with its people, then flags, props and the whole cast.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Defs } from "../baltic/draw";
import { CAST } from "./cast";
import { Truck } from "../kaliningrad/rooms";
import { Crawl, F } from "./figure";
import * as A from "./sets";
import * as B from "./sets2";
import * as P from "./props";
const s2 = { s: 1.0 };
const PG: [string, React.ReactNode][] = [
  ["1 Ruth's room, Oslo 1942", <><A.Room sec={3.4} /><F k="ruth" x={900} y={1040} s={1.35} /><A.Room front><g transform="translate(1036 888) scale(0.34 0.15)"><P.Diary x={0} y={0} /></g></A.Room></>],
  ["2 The fjord, 9 April 1940", <B.Fjord sec={2} hit={0.9} />],
  ["3 Fifty tons of gold", <><A.Bank sec={1} /><Truck x={1500} y={1010} s={1.15} c="#5f7a8a" /><P.Gold x={1330} y={792} s={0.85} /><P.Gold x={1500} y={792} s={0.85} /><F k="worker" x={560} y={1050} holdNode={(x, y) => <P.Gold x={x + 20} y={y + 30} s={0.7} />} rightArm={70} /><P.Gold x={300} y={1040} /><P.Gold x={860} y={1040} /><F k="gentleman" x={1080} y={1050} facing={-1} /></>],
  ["4 Sigrid burns the list", <><A.Stove sec={1} /><F k="sigrid" x={1080} y={1050} rightArm={80} holdNode={(x, y) => <P.List x={x + 34} y={y - 40} s={0.95} rot={8} />} /></>],
  ["5 The man on the radio", <><A.Studio /><F k="quisling" x={720} y={1050} s={1.45} /><A.Mic x={1060} y={1060} s={1.3} /></>],
  ["6 The king says no", <><A.LogRoom /><F k="haakon" x={960} y={1010} s={1.3} /><F k="gentleman" x={560} y={1010} s={1.2} holdR="papers" /><F k="envoy" x={1420} y={1010} s={1.2} facing={-1} /><A.LogRoom front /></>],
  ["7 Lillestrøm, spring 1940", <><A.SmallTown sec={5} planes /><F k="ruthgirl" x={800} y={1050} look={0.6} /><F k="wehr" x={1420} y={1050} facing={-1} walk={1} /></>],
  ["8 Soldiers in the classroom", <><A.Barracks /><F k="wehrboy" x={700} y={1050} /><F k="kid" x={1205} y={1060} facing={-1} s={1.4} /><F k="girl" x={1370} y={1060} facing={-1} s={1.4} /></>],
  ["9 The dark street, white posts", <><A.KarlJohan m="night" posts sec={1} /><F k="housewife" x={760} y={1050} walk={2} holdR="none" /><F k="student" x={1060} y={1050} holdR="lantern" walk={1} /></>],
  ["10 Terboven takes over", <><A.Uni occ m="autumn" sec={1} /><F k="terboven" x={960} y={1050} s={1.4} /><F k="offizier" x={1275} y={1050} facing={-1} rightArm={12} /><F k="quislinguni" x={645} y={1050} rightArm={30} /></>],
  ["11 The empty seat", <><A.TramIn sec={2} rule /><A.Bench x={960} y={1060} w={620} /><F k="wehrboy" x={820} y={1050} s={1.25} pose="sit" flat /><F k="gentleman" x={400} y={1050} /><F k="housewife" x={1400} y={1050} facing={-1} holdR="none" /><F k="redman" x={1680} y={1050} facing={-1} /></>],
  ["12 A paper clip", <><A.Uni m="autumn" sec={1} /><F k="student" x={560} y={1050} s={1.4} /><F k="studentw" x={1360} y={1050} s={1.4} facing={-1} /><P.Clip x={614} y={744} s={0.17} rot={8} /><P.Clip x={1312} y={742} s={0.17} rot={-8} /><circle cx={960} cy={590} r={170} fill="#fdf6e2" {...P.S} stroke="#e3b54a" strokeWidth={12} /><P.Clip x={956} y={584} s={0.82} rot={14} /></>],
  ["13 The red hats", <><A.KarlJohan m="snow" tram={960} sec={2} /><F k="redman" x={330} y={1060} walk={1} /><F k="redgirl" x={760} y={1060} s={1.4} /><F k="redman2" x={1160} y={1060} facing={-1} walk={2} /><F k="wehr" x={1600} y={1060} facing={-1} /></>],
  ["13b The girl on the tram", <><A.TramIn sec={4} /><F k="nslady" x={760} y={1050} s={1.4} /><F k="redgirl" x={1130} y={1050} s={1.45} facing={-1} /></>],
  ["14 Santa Claus without a hat", <><A.Cards /><F k="artist" x={1330} y={1030} s={1.3} facing={-1} /><A.Cards front /></>],
  ["15 The queue", <><A.Shop sec={1} /><F k="borghild" x={920} y={1050} s={1.2} facing={-1} /><F k="housewife" x={1150} y={1050} s={1.2} facing={-1} holdR="none" rightArm={14} /><F k="gentleman" x={1385} y={1050} s={1.2} facing={-1} holdR="none" rightArm={12} /><F k="redman2" x={1620} y={1050} s={1.2} facing={-1} rightArm={12} /><F k="girl" x={1805} y={1060} s={1.2} facing={-1} rightArm={14} /></>],
  ["17 Crisis cake", <><A.Kitchen /><F k="cook" x={820} y={1020} s={1.35} /><F k="kid" x={1240} y={1010} s={1.45} facing={-1} /><A.Kitchen front><P.Cake x={1040} y={852} s={0.9} /></A.Kitchen></>],
  ["18 A pig behind the house", <><A.Yard sec={1} dusk /><P.Pig x={960} y={1020} s={1.25} sec={1} /><A.Pen x={960} y={1050} w={720} /><F k="pigman" x={380} y={1050} /><F k="gentleman" x={1580} y={1050} facing={-1} /></>],
  ["18b The king's garden", <><A.PalaceGarden sec={1} /><F k="housewife" x={620} y={1050} holdR="hoe" lean={10} /><F k="gentleman" x={1260} y={1050} facing={-1} holdR="wateringcan" /></>],
  ["19 The berry war", <><A.Berrywood sec={1} /><F k="housewife" x={560} y={1010} pose="kneel" lean={14} holdR="none" /><P.Berries x={800} y={1050} s={1.2} /><F k="kid" x={1060} y={1050} s={1.45} /><P.Berries x={1240} y={1050} s={1.2} /><F k="pigman" x={1640} y={1010} facing={-1} pose="kneel" lean={12} /></>],
  ["20 A wedding dress for a pram", <><A.Wall c="#b8c8d8" c2="#c4d2e0" floor="#a8805a" /><P.Pram x={520} y={1020} s={1.5} /><P.Bride x={1400} y={1040} s={1.7} /></>],
  ["22 Forbidden to dance", <><A.Barn sec={1} /><F k="dancer" x={830} y={1050} s={1.35} /><F k="dancerm" x={1090} y={1050} s={1.35} facing={-1} /><F k="student" x={330} y={1050} holdR="trumpet" rightArm={130} /><F k="girlfriend" x={1600} y={1050} facing={-1} /></>],
  ["23 The milk strike", <><A.Shipyard sec={1} /><F k="apprentice" x={330} y={1050} /><F k="apprentice" x={560} y={1050} coat="#a8713a" holdR="none" rightArm={120} /><F k="wickstrom" x={960} y={1050} s={1.45} /><F k="hansteen" x={1300} y={1050} facing={-1} /><F k="worker" x={1600} y={1050} facing={-1} /></>],
  ["24 The hidden radio", <><A.Living open={1} /><P.Radio x={1520} y={926} s={0.95} on sec={1} /><F k="petter" x={1130} y={1050} /><F k="bergliot" x={760} y={1050} /></>],
  ["25 The insurance office", <><A.Office /><F k="petter" x={860} y={1020} s={1.4} /><A.Office front /></>],
  ["26 Gunnar and his bicycle", <><A.KarlJohan m="autumn" occ sec={1} /><F k="gunnar" x={830} y={1040} s={1.35} rightArm={88} /><P.Bike x={1000} y={1060} s={1.35} /><F k="gestapo" x={1560} y={1050} facing={-1} look={1} /></>],
  ["27 The night boats", <B.NightSea sec={1}><g><F k="skipper" x={960} y={706} s={0.66} flat /><P.Cutter x={920} y={790} s={1.25} sec={1} /></g></B.NightSea>],
  ["28 Telavåg", <><B.Village sec={1} /><F k="fisher" x={560} y={1050} /><F k="northma" x={860} y={1050} /><F k="agent" x={1400} y={1050} facing={-1} /></>],
  ["28b Telavåg, 30 April 1942", <B.Village sec={2} burn={1} />],
  ["29 The letter", <><A.Kitchen night /><F k="teacher" x={960} y={1020} s={1.45} /><A.Kitchen night front><path d="M 1040 850 l 14 -26 h 170 l 16 26 Z" fill="#fdf6e2" {...P.S} /></A.Kitchen></>],
  ["32 Girls", <><A.KarlJohan m="day" sec={1} /><F k="girlfriend" x={770} y={1050} s={1.4} /><F k="wehrboy" x={1152} y={1050} s={1.4} facing={-1} /><F k="borghild" x={330} y={1050} holdR="none" /></>],
  ["33 One letter", <><B.PoliceDesk /><F k="police2" x={700} y={1020} s={1.35} holdR="none" /><F k="herman" x={1260} y={1020} s={1.35} facing={-1} /><B.PoliceDesk front><P.JPass x={994} y={778} s={0.46} /></B.PoliceDesk></>],
  ["34 Ruth and Gunvor", <><A.SmallTown snow sec={1} /><F k="ruthcoat" x={750} y={1050} s={1.4} mood="happy" holdR="none" rightArm={64} /><F k="gunvor" x={1136} y={1050} s={1.4} facing={-1} holdR="none" rightArm={64} outfit="greatcoat" /></>],
  ["34b The sculptor's studio", <><B.Atelier /><F k="vigeland" x={600} y={1050} s={1.4} /></>],
  ["35 A hundred taxis, 4:30", <B.Majorstuen sec={1}>{[300, 900, 1500].map((x, i) => <P.Taxi key={x} x={x} y={930 + 10 * (i % 2)} s={0.72} lit={false} />)}<F k="rod" x={985} y={1068} s={1.2} facing={-1} /><P.Taxi x={360} y={1066} s={1.05} lit /><P.Taxi x={1560} y={1066} s={1.05} lit /></B.Majorstuen>],
  ["36 Two sets of clothes", <><B.BackStairs /><F k="nina" x={420} y={600} s={0.95} flat /><F k="hidden" x={885} y={732} s={1.2} flat /><F k="hidden2" x={1095} y={798} s={1.2} flat /><F k="hidden" x={1305} y={864} s={1.2} flat coat="#c8704a" /><F k="waal" x={1750} y={996} s={1.05} facing={-1} flat /></>],
  ["37 The quay, 26 November 1942", <><B.Quay sec={1} /><F k="ruthcoat" x={710} y={1060} s={1.3} /><F k="police" x={430} y={1060} s={1.25} rightArm={56} /><F k="police2" x={990} y={1060} s={1.25} facing={-1} holdR="none" rightArm={56} /></>],
  ["39 Fourteen children on the floor", <><B.LowRoom beam /><F k="gerda" x={380} y={1050} /><Crawl x={820} y={1030} s={0.95} c="#7a5a86" hair="#3a2618" curly /><Crawl x={1160} y={1060} s={0.85} c="#3f7a6a" hair="#5a3a22" a={2} /><Crawl x={1480} y={1030} s={0.95} c="#c8704a" hair="#2a1f18" a={1} /></>],
  ["39b Towards Sweden", <><B.Woods night snow sec={1} /><F k="rauken" x={1420} y={1050} walk={1} /><F k="hidden" x={1120} y={1050} walk={2} s={1.35} /><F k="hidden2" x={900} y={1050} walk={1} s={1.35} /><F k="nina" x={600} y={1050} walk={2} outfit="greatcoat" /></>],
  ["40 The policeman who said no", <><B.PoliceDesk /><F k="eilifsen" x={860} y={1050} s={1.5} /><F k="police" x={1380} y={1050} facing={-1} holdR="clipboard" rightArm={60} /></>],
  ["41 A housewife in Oslo", <><A.Stove fire={0} c="#b8a0c0" c2="#c4aecb" /><F k="lise" x={860} y={1050} s={1.4} /><F k="bergliot" x={480} y={1050} coat="#5a6a7a" /></>],
  ["42 The fire in the hall", <><B.Aula sec={1} fire={1} /></>],
  ["43 A pin from a curtain", <><B.Cell19 pin={false} /><F k="pettercell" x={760} y={1050} s={1.4} holdNode={(x, y) => <P.PinSheet x={x + 30} y={y - 30} s={0.3} />} /></>],
  ["43b His own diary under his feet", <B.Cell19 cut={1}><F k="pettercell" x={980} y={930} s={1.25} walk={1} flat /><P.Rolls x={1460} y={1070} s={0.95} n={16} /><P.Rolls x={1120} y={1070} s={0.8} n={8} /></B.Cell19>],
  ["44 Potato salad", <><B.CampGate sec={1} /><F k="wanda" x={700} y={1050} s={1.35} holdNode={(x, y) => <P.Jar x={x} y={y + 50} s={0.55} />} /><F k="brother" x={460} y={1050} s={1.4} /><F k="wehr" x={1320} y={1050} facing={-1} /></>],
  ["45 The ship", <B.NightSea storm sec={1.3}><P.Ship x={900} y={800} s={1.05} tilt={11} /></B.NightSea>],
  ["46 Everything will be burned", <><B.North burn={1} sec={2} /><F k="northpa" x={400} y={1060} walk={1} /><F k="northma" x={840} y={1060} walk={2} /><F k="edith" x={1130} y={1060} s={1.4} walk={1} /></>],
  ["47 Edith's cave", <><B.Cave sec={1} /><P.Cow x={1420} y={1010} s={0.95} flip /><P.Goat x={500} y={1050} s={1.05} /><F k="edith" x={742} y={1060} s={1.5} rightArm={16} /><F k="northma" x={200} y={1050} rightArm={40} /></>],
  ["48 Monday, 7 May 1945", <B.Grand sec={1}>{["reporter", "reporter", "reporter"].map((k, i) => <F key={i} k={k} x={810 + i * 150} y={580} s={0.58} flat coat={["#a8905a", "#7a7448", "#8f8058"][i]} />)}</B.Grand>],
  ["49 The crown prince comes home, 13 May 1945", <><A.KarlJohan m="peace" sec={1} /><P.Taxi x={980} y={1040} s={1.3} gas={false} sign={false} c="#26303f" /><F k="milorg" x={350} y={1050} facing={-1} /><F k="olav" x={1680} y={1050} facing={-1} /></>],
  ["50 What had been saved up", <><A.KarlJohan m="day" sec={1} /><F k="cropped" x={960} y={1050} s={1.4} />{[[880, 1062, -10], [1050, 1070, 20], [1110, 1052, -30]].map(([x, y, q]) => <path key={x} transform={`translate(${x} ${y}) rotate(${q})`} d="M -40 6 Q -10 -16 40 -6 Q 6 2 -40 6 Z" fill="#d8ae5c" {...P.S} strokeWidth={4} />)}</>],
  ["51 The girl who could sing", <><B.Show sec={1} /><F k="frida" x={960} y={1050} s={1.6} rightArm={140} /><g {...P.S}><path d="M 1172 612 L 1072 602" strokeWidth={24} /><path d="M 1172 612 L 1072 602" strokeWidth={13} stroke="#5a5a64" /><circle cx={1052} cy={600} r={23} fill="#4a4a52" /><circle cx={1142} cy={606} r={18} fill="#fbfaf6" strokeWidth={7} /></g></>],
  ["52 The trial", <><B.Court /><F k="judge" x={960} y={830} s={1.25} flat /><B.Court front /><F k="rodtrial" x={320} y={1060} /></>],
  ["53 The quay, 2012", <><B.Chairs sec={1} /><F k="stoltenberg" x={900} y={1010} s={1.25} flat holdR="none" rightArm={20} /><g transform="translate(900 1060)" {...P.S}><path d="M -88 0 L -66 -210 H 66 L 88 0 Z" fill="#4a5a6a" /><rect x={-84} y={-236} width={168} height={32} fill="#5f7184" /></g></>],
  ["56 Surprised, in summer", <><B.Park sec={1} /><F k="walker" x={620} y={1050} walk={1} /></>],
  ["56b Surprised, in the snow", <B.Park m="snow" sec={1} />],
  ["Flags", <><rect width={1920} height={1080} fill="#8fb4a0" />{(["no", "occ", "uk", "us", "se", "su"] as const).map((k, i) => <g key={k} transform={`translate(${70 + (i % 3) * 620} ${90 + Math.floor(i / 3) * 480})`}><P.Cloth k={k} h={290} /><text y={350} fontSize={34} fontFamily="Arial" fontWeight={700}>{{ no: "Norway", occ: "German occupation (no symbol)", uk: "Britain", us: "USA (48 stars)", se: "Sweden", su: "Soviet Union" }[k]}</text></g>)}</>],
  ["Props 1", <><rect width={1920} height={1080} fill="#8fb4a0" /><P.Diary x={300} y={230} t="29 October 1942" /><P.PinSheet x={860} y={220} /><P.JPass x={1400} y={230} /><P.Ration x={300} y={620} /><P.Clip x={610} y={620} /><P.RedHat x={880} y={640} s={0.9} /><P.Radio x={1370} y={720} s={1.05} on sec={1} /><P.Milk x={1610} y={700} k={0.4} /><P.Jar x={1750} y={700} /><P.Cake x={240} y={1000} /><P.FishShoe x={700} y={1000} /><P.Gold x={1050} y={1010} s={1.3} /><P.Berries x={1290} y={1010} /><P.Rolls x={1560} y={1010} /><P.Candle x={1810} y={1010} s={0.9} sec={1} /></>],
  ["Props 2", <><rect width={1920} height={1080} fill="#8fb4a0" /><P.Tram x={420} y={480} s={0.85} n="1" /><P.Taxi x={1300} y={460} s={1.0} lit /><P.WhiteBus x={330} y={960} s={0.74} /><P.Bike x={840} y={960} s={1.05} /><P.Pig x={1250} y={960} s={0.95} /><P.Bronze x={1690} y={1020} s={0.95} /></>],
];
const names = Object.keys(CAST);
export const LOOK_PAGES = PG.length + Math.ceil(names.length / 21);
export const LOOK_SETS = PG.length;
export const Look: React.FC = () => { const f = useCurrentFrame(); const c = f - PG.length; return <AbsoluteFill style={{ background: "#d9cdb4" }}><svg viewBox="0 0 1920 1080"><Defs />{f < PG.length ? <>{PG[f][1]}<text x={20} y={44} fontSize={36} fontFamily="Arial" fontWeight={700} fill="#fff" stroke="#000" strokeWidth={7} paintOrder="stroke">{PG[f][0]}</text></> : names.slice(c * 21, (c + 1) * 21).map((k, i) => <g key={k}><F k={k} x={150 + (i % 7) * 270} y={325 + Math.floor(i / 7) * 350} {...s2} s={0.6} /><text x={150 + (i % 7) * 270} y={352 + Math.floor(i / 7) * 350} textAnchor="middle" fontSize={24} fontFamily="Arial" fontWeight={700}>{k}</text></g>)}</svg></AbsoluteFill>; };
