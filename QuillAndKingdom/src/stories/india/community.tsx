// 04 India — YouTube community-post carousel (4 cards, 1:1), same pattern as 03 Israel (src/stories/israel/community.tsx):
// card 1 = the hook, cards 2–3 = key takeaways, card 4 = takeaway + "Full video on the channel now ▶".
// Every line states only what the film says (Story Script.txt). Present-day map: Kashmir hatched as disputed (film rule).
// Designed at 1080×1080; render --scale=2 --frame=15 → 2160×2160 PNG.
import React from "react";
import { AbsoluteFill } from "remotion";
import land from "../../../public/maps/outline-in-land.json";
import outl from "../../../public/maps/outline-in.json";
import { P } from "../../branding/art";
import { Host, HostMood } from "../../branding/HostV4";
import { HAND, NUM, TITLE } from "../../kit/ui";

const LAND = land as { rings: number[][][] };
const O = outl as unknown as Record<string, number[][][]>;

const MX = 300;
const MY = 300;
const MW = 740;
const MH = 500;

interface View {
  lon0: number;
  lon1: number;
  lat0: number;
  lat1: number;
}
type Proj = (lon: number, lat: number) => [number, number];
const proj = (v: View): Proj => {
  const midLat = ((v.lat0 + v.lat1) / 2) * (Math.PI / 180);
  const kx = Math.cos(midLat);
  const k = Math.min(MW / ((v.lon1 - v.lon0) * kx), MH / (v.lat1 - v.lat0));
  const cx = (v.lon0 + v.lon1) / 2;
  const cy = (v.lat0 + v.lat1) / 2;
  return (lon, lat) => [MX + MW / 2 + (lon - cx) * kx * k, MY + MH / 2 - (lat - cy) * k];
};
const ringD = (r: number[][], p: Proj) => r.map(([lo, la], i) => `${i ? "L" : "M"}${p(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";
const lineD = (pts: [number, number][], p: Proj) => pts.map(([lo, la], i) => `${i ? "L" : "M"}${p(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ");

const MapPanel: React.FC<{ view: View; id: string; today?: boolean; children?: (p: Proj) => React.ReactNode }> = ({ view, id, today, children }) => {
  const p = proj(view);
  return (
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={MX} y={MY} width={MW} height={MH} rx={22} />
        </clipPath>
        <pattern id={`${id}-hatch`} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={10} height={10} fill="#b8c2d0" />
          <rect width={4} height={10} fill={P.crimson} />
        </pattern>
      </defs>
      <rect x={MX - 10} y={MY - 10} width={MW + 20} height={MH + 20} rx={30} fill={P.goldDeep} />
      <rect x={MX - 4} y={MY - 4} width={MW + 8} height={MH + 8} rx={25} fill={P.gold} />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={MX} y={MY} width={MW} height={MH} fill="#2f72bb" />
        <path d={LAND.rings.map((r) => ringD(r, p)).join(" ")} fill="#f0c48a" stroke="#6b4a2a" strokeWidth={1.4} strokeLinejoin="round" />
        {today && (
          <g strokeLinejoin="round">
            <path d={O.india.map((r) => ringD(r, p)).join(" ")} fill="#f08a24" stroke="#fff" strokeWidth={2} />
            <path d={[...O.pakistan, ...O.bangladesh].map((r) => ringD(r, p)).join(" ")} fill="#3f9a6a" stroke="#fff" strokeWidth={2} />
            <path d={O.kashmir.map((r) => ringD(r, p)).join(" ")} fill={`url(#${id}-hatch)`} stroke="#fff" strokeWidth={2} />
          </g>
        )}
        {children?.(p)}
      </g>
    </svg>
  );
};

const Star: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 16 }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill={P.gold} stroke={P.ink} strokeWidth={2.4} strokeLinejoin="round" />;
};

const Label: React.FC<{ x: number; y: number; text: string; sub?: string; anchor?: "start" | "middle" | "end" }> = ({ x, y, text, sub, anchor = "middle" }) => {
  const w = Math.max(text.length * 15.5, (sub?.length ?? 0) * 11.5) + 22;
  const h = sub ? 58 : 36;
  const left = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  return (
    <g>
      <rect x={left} y={y} width={w} height={h} rx={8} fill="rgba(255,246,224,0.95)" stroke={P.ink} strokeWidth={2} />
      <text x={left + w / 2} y={y + 26} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={25} fill={P.ink} stroke="none" letterSpacing={0.5}>
        {text}
      </text>
      {sub && (
        <text x={left + w / 2} y={y + 49} textAnchor="middle" fontFamily={HAND} fontSize={21} fill={P.ink} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};

const Arrow: React.FC<{ pts: [number, number][]; p: Proj; color: string }> = ({ pts, p, color }) => {
  const d = lineD(pts, p);
  const [x1, y1] = p(...pts[pts.length - 2]);
  const [x2, y2] = p(...pts[pts.length - 1]);
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = [
    [x2, y2],
    [x2 - 22 * Math.cos(a - 0.45), y2 - 22 * Math.sin(a - 0.45)],
    [x2 - 22 * Math.cos(a + 0.45), y2 - 22 * Math.sin(a + 0.45)],
  ]
    .map((q) => q.map((v) => v.toFixed(1)).join(","))
    .join(" ");
  return (
    <g>
      <path d={d} fill="none" stroke={P.ink} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <polygon points={head} fill={color} stroke={P.ink} strokeWidth={2.5} strokeLinejoin="round" />
    </g>
  );
};

const Card: React.FC<{ n: number; title: string; titleSize?: number; caption: string; mood?: HostMood; cta?: boolean; children: React.ReactNode }> = ({
  n,
  title,
  titleSize = 76,
  caption,
  mood = "happy",
  cta,
  children,
}) => (
  <AbsoluteFill style={{ background: P.parch, overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id={`inp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`inp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#inp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#inp${n}-vig)`} />
      <rect x={18} y={18} width={1044} height={1044} rx={26} fill="none" stroke={P.goldDeep} strokeWidth={5} />
    </svg>
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 60,
        right: 60,
        height: 220,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: TITLE,
        fontWeight: 900,
        fontSize: titleSize,
        lineHeight: 1.08,
        color: P.royalDeep,
        letterSpacing: 1,
      }}
    >
      {title}
    </div>
    {children}
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={132} y={808} scale={0.57} mood={mood} point={88} />
    </svg>
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 838,
        height: 118,
        background: P.royalDeep,
        borderRadius: 18,
        boxShadow: "0 5px 0 rgba(20,48,122,0.35)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: P.cream,
        fontFamily: HAND,
        fontSize: cta ? 34 : 38,
        lineHeight: 1.12,
        textAlign: "center",
        padding: "0 28px",
      }}
    >
      <div>{caption}</div>
      {cta && <div style={{ color: P.goldLight, fontSize: 36, marginTop: 4 }}>Full video on the channel now ▶</div>}
    </div>
    <div style={{ position: "absolute", left: 64, top: 976, fontFamily: TITLE, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: P.crimsonDeep }}>
      QUILL &amp; KINGDOM HISTORY
    </div>
    <div style={{ position: "absolute", right: 64, top: 970, fontFamily: NUM, fontWeight: 700, fontSize: 38, color: P.ink }}>{n}/4</div>
  </AbsoluteFill>
);

const SUB: View = { lon0: 58, lon1: 98, lat0: 5, lat1: 38 };
const NW: View = { lon0: 56, lon1: 92, lat0: 16, lat1: 41 };
const TODAY: View = { lon0: 58, lon1: 98, lat0: 5, lat1: 39.5 };
const WIDE: View = { lon0: 40, lon1: 100, lat0: 0, lat1: 42 };
const KHYBER: [number, number] = [71.2, 34.08];
const HIMALAYA: [number, number][] = [[73.5, 35.6], [76.5, 34.6], [79.5, 31.4], [82.5, 29.4], [85.5, 28.2], [88.5, 27.8], [92.0, 27.9], [95.5, 28.6]];

/** 1 — the hook: the mountain wall and its northwest door. */
export const InPost1: React.FC = () => (
  <Card n={1} title="ONE DOOR" titleSize={100} caption="India's mountain wall has a door in the northwest. Conquerors came through it for 2,500 years." mood="smug">
    <MapPanel view={SUB} id="inp1">
      {(p) => {
        const [x, y] = p(...KHYBER);
        return (
          <g>
            <path d={lineD(HIMALAYA, p)} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            <Star x={x} y={y} r={18} />
            <Label x={x - 22} y={y + 26} text="THE KHYBER PASS" sub="the northwest door" anchor="end" />
            <Label x={p(84, 31.6)[0]} y={p(84, 31.6)[1] - 40} text="HIMALAYAS" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 2 — they came, they stayed. */
export const InPost2: React.FC = () => (
  <Card n={2} title="THEY CAME. THEY STAYED." titleSize={70} caption="Greeks, Kushans, Turks, Mughals: many who came to conquer India ended up Indian." mood="happy">
    <MapPanel view={NW} id="inp2">
      {(p) => (
        <g>
          <Arrow pts={[[63, 39.5], [67.5, 36], [71.2, 34.1], [75, 31.5], [78.5, 28.6]]} p={p} color="#4d7ce8" />
          <Arrow pts={[[60, 35], [65, 33.2], [69.5, 32.4], [73.5, 30.4], [79, 26.5], [83.5, 25.6]]} p={p} color="#dc3b33" />
          <Label x={p(57.2, 28.4)[0]} y={p(57.2, 28.4)[1]} text="THROUGH THE PASSES" anchor="start" />
          <Label x={p(80.5, 22.5)[0]} y={p(80.5, 22.5)[1]} text="AND THEY STAYED" />
        </g>
      )}
    </MapPanel>
  </Card>
);

/** 3 — the sea door: the British came by sea, and left. */
export const InPost3: React.FC = () => (
  <Card n={3} title="THE SEA DOOR" titleSize={92} caption="The British came by sea and ruled from outside. Fighting them made one people." mood="surprised">
    <MapPanel view={WIDE} id="inp3">
      {(p) => (
        <g>
          <Arrow pts={[[44, 9], [56, 11], [66, 14], [72.6, 18.8]]} p={p} color={P.gold} />
          <Arrow pts={[[96, 9], [92, 14], [88.4, 21.8]]} p={p} color={P.gold} />
          <Label x={p(50, 6)[0]} y={p(50, 6)[1]} text="BY SEA" />
          <Label x={p(80, 25)[0]} y={p(80, 25)[1]} text="INDIA" />
        </g>
      )}
    </MapPanel>
  </Card>
);

/** 4 — one country? Today's map (Kashmir hatched as disputed) + the pointer. */
export const InPost4: React.FC = () => (
  <Card n={4} title="ONE COUNTRY?" titleSize={96} caption="In 1947 the land split in two. India today: more than 1.4 billion people." mood="happy" cta>
    <MapPanel view={TODAY} id="inp4" today>
      {(p) => (
        <g>
          <Label x={p(78.5, 21)[0]} y={p(78.5, 21)[1]} text="INDIA" />
          <Label x={p(68, 27.5)[0]} y={p(68, 27.5)[1]} text="PAKISTAN" anchor="end" />
          <Label x={p(89.2, 20.6)[0]} y={p(89.2, 20.6)[1]} text="BANGLADESH" anchor="start" />
          <Label x={p(79.8, 35.6)[0]} y={p(79.8, 35.6)[1] - 18} text="KASHMIR (DISPUTED)" anchor="start" />
        </g>
      )}
    </MapPanel>
  </Card>
);
