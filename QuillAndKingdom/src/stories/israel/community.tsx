// 03 Israel — YouTube community-post carousel (4 cards, 1:1), same pattern as 02 France (src/stories/france/community.tsx):
// card 1 = the hook, cards 2–3 = key takeaways, card 4 = takeaway + "Full video on the channel now ▶".
// Each card: big title, the host, a flat map, a one-line caption strip, the channel tag and an n/4 marker.
// Every line states only what the film says (Story Script.txt). Designed at 1080×1080; render --scale=2 --frame=15 → 2160×2160 PNG.
import React from "react";
import { AbsoluteFill } from "remotion";
import land from "../../../public/maps/outline-land.json";
import il from "../../../public/maps/outline-il.json";
import { P } from "../../branding/art";
import { Host, HostMood } from "../../branding/HostV4";
import { HAND, NUM, TITLE } from "../../kit/ui";

const LAND = land as { rings: number[][][]; names: string[] };
const IL = il as unknown as Record<string, number[][][]>;

// map panel (card coordinates)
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

const MapPanel: React.FC<{ view: View; id: string; regions?: boolean; children?: (p: Proj) => React.ReactNode }> = ({ view, id, regions, children }) => {
  const p = proj(view);
  const pick = (f: (name: string) => boolean) =>
    LAND.rings
      .map((r, i) => (f(LAND.names[i]) ? ringD(r, p) : ""))
      .filter(Boolean)
      .join(" ");
  return (
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={MX} y={MY} width={MW} height={MH} rx={22} />
        </clipPath>
      </defs>
      <rect x={MX - 10} y={MY - 10} width={MW + 20} height={MH + 20} rx={30} fill={P.goldDeep} />
      <rect x={MX - 4} y={MY - 4} width={MW + 8} height={MH + 8} rx={25} fill={P.gold} />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={MX} y={MY} width={MW} height={MH} fill="#2f72bb" />
        <path d={pick(() => true)} fill="#f0c48a" stroke="#6b4a2a" strokeWidth={1.6} strokeLinejoin="round" />
        {regions && (
          <g strokeLinejoin="round">
            <defs>
              <pattern id={`${id}-hatch`} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width={10} height={10} fill="#b8c2d0" />
                <rect width={4} height={10} fill={P.crimson} />
              </pattern>
            </defs>
            <path d={IL.israel.map((r) => ringD(r, p)).join(" ")} fill={P.royal} stroke="#fff" strokeWidth={2.2} />
            <path d={[...IL.westBank, ...IL.gaza].map((r) => ringD(r, p)).join(" ")} fill="#3f9a6a" stroke="#fff" strokeWidth={2.2} />
            <path d={IL.golan.map((r) => ringD(r, p)).join(" ")} fill={`url(#${id}-hatch)`} stroke="#fff" strokeWidth={2.2} />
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

/** A small label box on the map (SVG, so it clips with the panel). */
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
        <filter id={`icp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`icp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#icp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#icp${n}-vig)`} />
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
        fontSize: cta ? 36 : 40,
        lineHeight: 1.12,
        textAlign: "center",
        padding: "0 28px",
      }}
    >
      <div>{caption}</div>
      {cta && <div style={{ color: P.goldLight, fontSize: 38, marginTop: 4 }}>Full video on the channel now ▶</div>}
    </div>
    <div style={{ position: "absolute", left: 64, top: 976, fontFamily: TITLE, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: P.crimsonDeep }}>
      QUILL &amp; KINGDOM HISTORY
    </div>
    <div style={{ position: "absolute", right: 64, top: 970, fontFamily: NUM, fontWeight: 700, fontSize: 38, color: P.ink }}>{n}/4</div>
  </AbsoluteFill>
);

// views (lon/lat): the land itself, and the bridge between Africa and Asia
const LAND_VIEW: View = { lon0: 32.6, lon1: 37.8, lat0: 29.3, lat1: 33.6 };
const BRIDGE_VIEW: View = { lon0: 24, lon1: 48, lat0: 22, lat1: 39 };
const MEGIDDO: [number, number] = [35.1847, 32.5853];
const JERUSALEM: [number, number] = [35.235, 31.778];

/** 1 — the hook: Armageddon is a real hill (Megiddo), at least 34 battles by Eric Cline's count. */
export const IlPost1: React.FC = () => (
  <Card n={1} title="ARMAGEDDON IS A REAL HILL" titleSize={70} caption="Megiddo, in northern Israel: at least 34 battles in 4,000 years. Why there?" mood="smug">
    <MapPanel view={LAND_VIEW} id="ip1" regions>
      {(p) => {
        const [x, y] = p(...MEGIDDO);
        return (
          <g>
            <Star x={x} y={y} r={17} />
            <Label x={x + 24} y={y - 30} text="MEGIDDO" sub="34 battles, by one count" anchor="start" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 2 — the bridge: the road between Africa and Asia runs through the land. */
export const IlPost2: React.FC = () => (
  <Card n={2} title="THE BRIDGE" titleSize={92} caption="Every empire came through it on the way to somewhere else." mood="happy">
    <MapPanel view={BRIDGE_VIEW} id="ip2">
      {(p) => {
        const road = [[31.3, 30.2], [32.6, 31.0], [34.3, 31.3], [34.9, 32.5], [35.6, 33.4], [36.3, 33.5], [38.5, 35.5], [42.5, 36.3]] as [number, number][];
        const d = road.map(([lo, la], i) => `${i ? "L" : "M"}${p(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ");
        const [jx, jy] = p(...JERUSALEM);
        const [ax, ay] = p(28.5, 25.5);
        const [sx, sy] = p(44.5, 36.6);
        return (
          <g>
            <path d={d} fill="none" stroke={P.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke={P.gold} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" strokeLinejoin="round" />
            <Star x={jx} y={jy} r={15} />
            <Label x={ax} y={ay} text="AFRICA" />
            <Label x={sx} y={sy} text="ASIA" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 3 — one hill, two names. */
export const IlPost3: React.FC = () => (
  <Card n={3} title="ONE HILL, TWO NAMES" titleSize={80} caption="The Temple Mount. The Noble Sanctuary. A quarrel over keys or one visit has started wars." mood="surprised">
    <MapPanel view={LAND_VIEW} id="ip3" regions>
      {(p) => {
        const [x, y] = p(...JERUSALEM);
        return (
          <g>
            <Star x={x} y={y} r={17} />
            <Label x={x + 26} y={y - 70} text="TEMPLE MOUNT" anchor="start" />
            <Label x={x + 26} y={y - 24} text="NOBLE SANCTUARY" anchor="start" />
            <Label x={x - 26} y={y + 20} text="JERUSALEM" anchor="end" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 4 — two peoples, one home: today's map (Green Line; West Bank and Gaza apart; Golan hatched) + the pointer. */
export const IlPost4: React.FC = () => (
  <Card n={4} title="TWO PEOPLES, ONE HOME" titleSize={74} caption="The empires could always leave. The two peoples can't." mood="happy" cta>
    <MapPanel view={LAND_VIEW} id="ip4" regions>
      {(p) => {
        const [ix, iy] = p(34.55, 30.7);
        const [wx, wy] = p(35.95, 31.95);
        const [gx, gy] = p(33.75, 31.4);
        return (
          <g>
            <Label x={ix} y={iy} text="ISRAEL" anchor="end" />
            <Label x={wx} y={wy} text="WEST BANK" anchor="start" />
            <Label x={gx} y={gy} text="GAZA" anchor="end" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);
