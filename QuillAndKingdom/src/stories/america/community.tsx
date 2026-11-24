// 05 America — YouTube community-post carousel (4 cards, 1:1), same pattern as 04 India (src/stories/india/community.tsx):
// card 1 = the hook, cards 2–3 = key takeaways, card 4 = takeaway + "Full video on the channel now ▶".
// Every line states only what the film says (Stories/05_America/Story Script.txt). Historical regions (usa1783, louisiana)
// are the film's approximate outlines; fills are clipped to the coastline like the film's maps.
// Designed at 1080×1080; render --scale=2 --frame=15 → 2160×2160 PNG.
import React from "react";
import { AbsoluteFill } from "remotion";
import land from "../../../public/maps/outline-us-land.json";
import outl from "../../../public/maps/outline-us.json";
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

/** Only the land rings that touch the view (the coastline file is large). */
const landIn = (v: View) =>
  LAND.rings.filter((r) => r.some(([lo, la]) => lo > v.lon0 - 4 && lo < v.lon1 + 4 && la > v.lat0 - 4 && la < v.lat1 + 4));

interface Fill {
  r: string;
  fill: string;
}
const MapPanel: React.FC<{ view: View; id: string; fills: Fill[]; children?: (p: Proj) => React.ReactNode }> = ({ view, id, fills, children }) => {
  const p = proj(view);
  const landD = landIn(view)
    .map((r) => ringD(r, p))
    .join(" ");
  return (
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={MX} y={MY} width={MW} height={MH} rx={22} />
        </clipPath>
        <clipPath id={`${id}-land`}>
          <path d={landD} />
        </clipPath>
      </defs>
      <rect x={MX - 10} y={MY - 10} width={MW + 20} height={MH + 20} rx={30} fill={P.goldDeep} />
      <rect x={MX - 4} y={MY - 4} width={MW + 8} height={MH + 8} rx={25} fill={P.gold} />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={MX} y={MY} width={MW} height={MH} fill="#2f72bb" />
        <path d={landD} fill="#f0c48a" />
        <g clipPath={`url(#${id}-land)`} strokeLinejoin="round">
          {fills.map((f) => (
            <path key={f.r} d={O[f.r].map((r) => ringD(r, p)).join(" ")} fill={f.fill} stroke="#fff" strokeWidth={2.2} />
          ))}
        </g>
        <path d={landD} fill="none" stroke="#6b4a2a" strokeWidth={1.4} strokeLinejoin="round" />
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
        <filter id={`usp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`usp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#usp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#usp${n}-vig)`} />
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

const NE: View = { lon0: -81, lon1: -69, lat0: 37, lat1: 44.5 };
const CONUS: View = { lon0: -126, lon1: -66, lat0: 23.5, lat1: 50 };
const TRENTON: [number, number] = [-74.76, 40.22];
const WILLOW_RUN: [number, number] = [-83.53, 42.24];

/** 1 — the hook: the crossing to Trenton, Christmas night 1776. */
export const UsPost1: React.FC = () => (
  <Card n={1} title="SIX DAYS LEFT" titleSize={96} caption="Christmas night, 1776: 2,400 men, one frozen river. In six days, most enlistments ran out." mood="surprised">
    <MapPanel view={NE} id="usp1" fills={[{ r: "colonies13", fill: "#e9a25a" }]}>
      {(p) => {
        const [x, y] = p(...TRENTON);
        return (
          <g>
            <Star x={x} y={y} r={18} />
            <Label x={x + 26} y={y + 14} text="ACROSS THE DELAWARE" sub="to Trenton, 1776" anchor="start" />
            <Label x={p(-78.6, 42.6)[0]} y={p(-78.6, 42.6)[1]} text="13 COLONIES" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 2 — three cents an acre: the Louisiana Purchase doubles the country. */
export const UsPost2: React.FC = () => (
  <Card n={2} title="THREE CENTS AN ACRE" titleSize={74} caption="A slave revolt in Haiti wrecked Napoleon's plans. He sold Louisiana, and the US doubled." mood="smug">
    <MapPanel
      view={CONUS}
      id="usp2"
      fills={[
        { r: "usa1783", fill: "#4d7ce8" },
        { r: "louisiana", fill: P.gold },
      ]}
    >
      {(p) => (
        <g>
          <Label x={p(-100.5, 41.5)[0]} y={p(-100.5, 41.5)[1]} text="LOUISIANA, 1803" sub="about 828,000 square miles" />
          <Label x={p(-84, 34.5)[0]} y={p(-84, 34.5)[1]} text="THE US IN 1783" />
        </g>
      )}
    </MapPanel>
  </Card>
);

/** 3 — the arsenal: wartime production, with Willow Run pinned. */
export const UsPost3: React.FC = () => (
  <Card n={3} title="THE ARSENAL" titleSize={96} caption="1940–45: about 300,000 aircraft and 86,000 tanks. More aircraft than the Axis combined." mood="happy">
    <MapPanel view={CONUS} id="usp3" fills={[{ r: "usa48", fill: "#4d7ce8" }]}>
      {(p) => {
        const [x, y] = p(...WILLOW_RUN);
        return (
          <g>
            <Star x={x} y={y} r={18} />
            <Label x={x} y={y + 26} text="WILLOW RUN" sub="a B-24 bomber about every hour" />
            <Label x={p(-90, 26.8)[0]} y={p(-90, 26.8)[1]} text="2,700+ LIBERTY SHIPS" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 4 — still arguing: today's map + the pointer. */
export const UsPost4: React.FC = () => (
  <Card n={4} title="STILL ARGUING" titleSize={96} caption="250 years old, and still arguing over what it was founded to be." mood="happy" cta>
    <MapPanel view={CONUS} id="usp4" fills={[{ r: "usa48", fill: P.crimson }]}>
      {(p) => <Label x={p(-98, 39.5)[0]} y={p(-98, 39.5)[1]} text="THE UNITED STATES" sub="about 340 million people" />}
    </MapPanel>
  </Card>
);
