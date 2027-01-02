// 1.1 Norway — the two thumbnails (tools/THUMBNAILS.md): Flow portraits as plain cutouts, no filter on faces. Research and ideas: thumbnail-research.md.
// T1 THEY BANNED THIS: a grey Oslo street (real photo, 1942), a soldier's back, and the red hat as the only colour.
// T2 HE ISN'T GERMAN: a woman with a suitcase, and the Norwegian policeman in the lit doorway behind her.
//   npx remotion still src/stories/norway/thumbs-entry.tsx NO-T1 <out.png> --scale=2 --gl=angle
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import eras from "../../../public/maps/outline-norway-eras.json";
const { fontFamily } = loadFont("normal", { weights: ["400"], subsets: ["latin"] });
const D = "stories/1.1NaziOccupiedNorway";
const Cut: React.FC<{ n: string; h: number; left: number; top: number; flip?: boolean; grey?: boolean }> = ({ n, h, left, top, flip, grey }) => <Img src={staticFile(`${D}/thumbs/${n}-cut.png`)} style={{ position: "absolute", left, top, height: h, maxWidth: "none", transform: flip ? "scaleX(-1)" : undefined, filter: `${grey ? "grayscale(1) brightness(0.72) " : ""}drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff) drop-shadow(0 8px 26px rgba(0,0,0,0.8))` }} />;
const W: React.FC<{ t: string; x: number; y: number; s: number; c?: string }> = ({ t, x, y, s, c = "#fff" }) => <div style={{ position: "absolute", left: x, top: y, fontFamily, fontSize: s, lineHeight: 1, color: c, whiteSpace: "nowrap", letterSpacing: s * 0.005, WebkitTextStroke: `${s * 0.085}px #000`, paintOrder: "stroke fill", filter: "drop-shadow(0 9px 0 rgba(0,0,0,0.55))" }}>{t}</div>;
/** white arrow with a black outline from (a, b) to (c, d) */
const Arrow: React.FC<{ a: number[]; k?: number }> = ({ a: [a, b, c, d], k = 1 }) => { const L = Math.hypot(c - a, d - b) / k, deg = (Math.atan2(d - b, c - a) * 180) / Math.PI; return <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><path d={`M0 -20 L${L - 72} -25 L${L - 72} -62 L${L} 0 L${L - 72} 62 L${L - 72} 25 L0 20 Z`} transform={`translate(${a} ${b}) rotate(${deg}) scale(${k})`} fill="#fff" stroke="#000" strokeWidth={14} strokeLinejoin="round" paintOrder="stroke" /></svg>; };
// The map (user, 2 Jan 2027: "show some map … like how others have created"): a dark satellite map, Norway's real shape in its flag colours on top.
const M = { w: 1, e: 33, s: 57.2, n: 71.6 }, CW = (M.e - M.w) * Math.cos((64.4 * Math.PI) / 180), CH = M.n - M.s;
/** the map with its top-left corner at (x, y), h high; Norway on it as its flag with a white edge */
const NorwayMap: React.FC<{ x: number; y: number; h: number; id: string }> = ({ x, y, h, id }) => { const k = h / CH, w = CW * k, X = (lo: number) => ((lo - M.w) / (M.e - M.w)) * w, Y = (la: number) => (M.n - la) * k, path = (r: string) => (eras as unknown as Record<string, number[][][]>)[r].filter((q) => q[0][0] > 3.5 && q[0][1] < 71.5).map((q) => "M" + q.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join("L") + "Z").join(" "); const nor = path("nor"), ang = (Math.atan2(Y(70.2) - Y(59.2), X(25) - X(8.2)) * 180) / Math.PI, u = h * 0.021;
  return <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><defs><clipPath id={id}><path d={nor} /></clipPath><filter id={id + "s"} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="16" floodColor="#000" floodOpacity="0.85" /></filter><filter id={id + "b"} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={h * 0.035} /></filter></defs><g transform={`translate(${x} ${y})`}><mask id={id + "m"}><rect x={h * 0.07} y={-200} width={w - h * 0.14} height={h * 0.93 + 200} fill="#fff" filter={`url(#${id}b)`} /></mask><image mask={`url(#${id}m)`} href={staticFile(`${D}/thumbs/map-small.jpg`)} width={w} height={h} preserveAspectRatio="none" /><rect x={-3000} y={-3000} width={9000} height={9000} fill="#0d2347" opacity={0.38} /><g filter={`url(#${id}s)`}><path d={nor} fill="#fff" stroke="#fff" strokeWidth={15} strokeLinejoin="round" /></g><g clipPath={`url(#${id})`}><rect x={-200} y={-200} width={w + 400} height={h + 400} fill="#d6202f" /><g transform={`translate(${X(9.3)} ${Y(61.2)}) rotate(${ang})`}><path d="M -2000 0 H 3000 M 0 -2000 V 2000" stroke="#fff" strokeWidth={u * 3.7} /><path d="M -2000 0 H 3000 M 0 -2000 V 2000" stroke="#0a2a6e" strokeWidth={u * 1.9} /></g></g></g></svg>; };
const T1: React.FC = () => <AbsoluteFill style={{ background: "#0d2347", overflow: "hidden" }}>
  <NorwayMap id="m1" x={452} y={-8} h={880} />
  <Cut n="soldier" h={900} left={-215} top={215} grey />
  <Cut n="girlback" h={1400} left={985} top={36} />
  <Arrow a={[915, 590, 1190, 340]} k={1.25} />
  <W t="THEY BANNED" x={60} y={806} s={244} /><W t="THIS" x={1296} y={806} s={244} c="#ffe23a" />
</AbsoluteFill>;
const T2: React.FC = () => <AbsoluteFill style={{ background: "#0d2347", overflow: "hidden" }}>
  <NorwayMap id="m2" x={560} y={-8} h={900} />
  <Cut n="policelook" h={1330} left={1040} top={40} />
  <Cut n="womanback" h={1100} left={-120} top={150} />
  <W t="HE ISN'T GERMAN" x={92} y={770} s={265} />
</AbsoluteFill>;
registerRoot(() => <>{([["NO-T1", T1], ["NO-T2", T2]] as const).map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}</>);
