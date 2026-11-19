// 02 France — YouTube community-post carousel (4 cards, 1:1), same pattern as 01 Russia (src/stories/russia/community.tsx):
// card 1 = the hook, cards 2–3 = key takeaways, card 4 = takeaway + "Full video on the channel now ▶".
// Each card: big title, the host, a flat map, a one-line caption strip, the channel tag and an n/4 marker.
// Every line states only what the film says (Story Script.txt). Designed at 1080×1080; render --scale=2 --frame=15 → 2160×2160 PNG.
import React from "react";
import { AbsoluteFill } from "remotion";
import land from "../../../public/maps/outline-land.json";
import { P } from "../../branding/art";
import { Host, HostMood } from "../../branding/HostV4";
import { HAND, NUM, TITLE } from "../../kit/ui";

const LAND = land as { rings: number[][][]; names: string[] };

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

const MapPanel: React.FC<{ view: View; id: string; children?: (p: Proj) => React.ReactNode }> = ({ view, id, children }) => {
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
        <path d={pick((n) => n !== "France")} fill="#f0c48a" stroke="#6b4a2a" strokeWidth={1.6} strokeLinejoin="round" />
        <path d={pick((n) => n === "France")} fill={P.crimson} stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" />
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
        <filter id={`fcp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`fcp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#fcp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#fcp${n}-vig)`} />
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

const FRANCE_VIEW: View = { lon0: -6, lon1: 10.5, lat0: 41.2, lat1: 51.6 };
const PARIS: [number, number] = [2.35, 48.85];
// the king's own land in 987 (approximate, as in the film's map)
const DOMAIN_987 = [[1.5, 49.3], [2.9, 49.4], [3.1, 48.8], [2.9, 48.2], [2.4, 47.8], [1.6, 47.8], [1.4, 48.3], [1.7, 48.8], [1.5, 49.3]];

/** 1 — the hook: three kings and two emperors thrown out in under 80 years. */
export const FrPost1: React.FC = () => (
  <Card n={1} title="3 KINGS. 2 EMPERORS. UNDER 80 YEARS." titleSize={68} caption="1792–1870: France threw out three kings and two emperors. Why does it keep doing that?" mood="smug">
    <MapPanel view={FRANCE_VIEW} id="fp1">
      {(p) => {
        const [x, y] = p(...PARIS);
        return (
          <g>
            <Star x={x} y={y} r={17} />
            <Label x={x + 22} y={y - 18} text="PARIS" anchor="start" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 2 — power gathers in one place: from Hugh Capet's strip around Paris to the Fifth Republic. */
export const FrPost2: React.FC = () => (
  <Card n={2} title="POWER IN ONE PLACE" titleSize={84} caption="From Hugh Capet's small strip around Paris to a strong president: power kept gathering in Paris." mood="happy">
    <MapPanel view={FRANCE_VIEW} id="fp2">
      {(p) => {
        const [x, y] = p(...PARIS);
        return (
          <g>
            <path d={ringD(DOMAIN_987, p)} fill={P.gold} stroke={P.ink} strokeWidth={2.4} strokeLinejoin="round" />
            <Star x={x} y={y} r={15} />
            <Label x={x + 40} y={y - 70} text="987" sub="the king's own land" anchor="start" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 3 — the street is part of how France works. */
export const FrPost3: React.FC = () => (
  <Card n={3} title="THE STREET IS PART OF HOW IT WORKS" titleSize={62} caption="Everything is decided at the top, and the proudest memory is taking the top by force." mood="grumpy">
    <MapPanel view={FRANCE_VIEW} id="fp3">
      {(p) => {
        const [x, y] = p(...PARIS);
        return (
          <g>
            <Star x={x} y={y} r={17} />
            <Label x={x - 26} y={y - 4} text="PARIS" anchor="end" />
            <Label x={MX + MW - 24} y={MY + 24} text="1789 · 1830 · 1848" anchor="end" />
            <Label x={MX + MW - 24} y={MY + 70} text="1871 · 1968 · 2018" anchor="end" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 4 — the revolution isn't finished: three blocs today; + the pointer to the full video. */
export const FrPost4: React.FC = () => (
  <Card n={4} title="THE REVOLUTION ISN'T FINISHED" titleSize={66} caption="Today: three blocs in parliament, and none can govern alone." mood="surprised" cta>
    <MapPanel view={FRANCE_VIEW} id="fp4">
      {(p) => {
        const [x, y] = p(...PARIS);
        return (
          <g>
            <Star x={x} y={y} r={17} />
            <Label x={MX + MW - 24} y={MY + 24} text="LEFT · CENTRE · FAR RIGHT" anchor="end" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);
