// 01 Russia — YouTube community-post carousel (4 cards, 1:1), Bazinga Reality pattern (BazingaReality/src/TrickBrain/community.tsx):
// card 1 = the hook, cards 2–3 = key takeaways, card 4 = takeaway + "Full video on the channel now ▶".
// Each card: big title, the host, a flat map, a one-line caption strip, the channel tag and an n/4 marker.
// Every line states only what the film says (Story Script.txt). Crimea follows the film: Ukrainian territory,
// hatched on the "today" map (annexed 2014), plain Ukrainian on the 1991 map.
// Designed at 1080×1080; render with --scale=2 --frame=15 → 2160×2160 PNG.
import React from "react";
import { AbsoluteFill } from "remotion";
import land from "../../../public/maps/outline-land.json";
import { P } from "../../branding/art";
import { Host, HostMood } from "../../branding/HostV4";
import { HAND, NUM, TITLE } from "../../kit/ui";

const LAND = land as { rings: number[][][]; names: string[] };
const SOVIET = ["Ukraine", "Belarus", "Moldova", "Lithuania", "Latvia", "Estonia", "Georgia", "Armenia", "Azerbaijan", "Kazakhstan", "Uzbekistan", "Turkmenistan", "Tajikistan", "Kyrgyzstan"];
const isCrimea = (r: number[][]) => {
  const cx = r.reduce((a, p) => a + p[0], 0) / r.length;
  const cy = r.reduce((a, p) => a + p[1], 0) / r.length;
  return cx > 32 && cx < 37 && cy > 44 && cy < 46.5;
};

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
const proj = (v: View) => {
  const midLat = ((v.lat0 + v.lat1) / 2) * (Math.PI / 180);
  const kx = Math.cos(midLat);
  const k = Math.min(MW / ((v.lon1 - v.lon0) * kx), MH / (v.lat1 - v.lat0));
  const cx = (v.lon0 + v.lon1) / 2;
  const cy = (v.lat0 + v.lat1) / 2;
  return (lon: number, lat: number): [number, number] => {
    const lo = lon < -100 ? lon + 360 : lon; // Chukotka runs past 180°
    return [MX + MW / 2 + (lo - cx) * kx * k, MY + MH / 2 - (lat - cy) * k];
  };
};
const ringD = (r: number[][], p: (lon: number, lat: number) => [number, number]) =>
  r.map(([lo, la], i) => `${i ? "L" : "M"}${p(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";

type Mode = "today" | "1991";
const MapPanel: React.FC<{ view: View; mode?: Mode; id: string; children?: (p: (lon: number, lat: number) => [number, number]) => React.ReactNode }> = ({
  view,
  mode = "today",
  id,
  children,
}) => {
  const p = proj(view);
  const pick = (f: (name: string, r: number[][]) => boolean) =>
    LAND.rings
      .map((r, i) => (f(LAND.names[i], r) ? ringD(r, p) : ""))
      .filter(Boolean)
      .join(" ");
  const russia = pick((n, r) => n === "Russia" && !isCrimea(r));
  const crimea = pick((n, r) => n === "Russia" && isCrimea(r));
  const soviet = mode === "1991" ? pick((n) => SOVIET.includes(n)) : "";
  const other = pick((n) => n !== "Russia" && (mode === "today" || !SOVIET.includes(n)));
  return (
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={MX} y={MY} width={MW} height={MH} rx={22} />
        </clipPath>
        <pattern id={`${id}-hatch`} width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={12} height={12} fill="#f0c48a" />
          <rect width={5} height={12} fill={P.crimson} />
        </pattern>
        <marker id={`${id}-head`} viewBox="0 0 10 10" refX={6} refY={5} markerWidth={4.2} markerHeight={4.2} orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 Z" fill={P.ink} />
        </marker>
      </defs>
      <rect x={MX - 10} y={MY - 10} width={MW + 20} height={MH + 20} rx={30} fill={P.goldDeep} />
      <rect x={MX - 4} y={MY - 4} width={MW + 8} height={MH + 8} rx={25} fill={P.gold} />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={MX} y={MY} width={MW} height={MH} fill="#2f72bb" />
        <path d={other} fill="#f0c48a" stroke="#6b4a2a" strokeWidth={1.6} strokeLinejoin="round" />
        {soviet && <path d={soviet} fill={P.gold} stroke="#6b4a2a" strokeWidth={1.6} strokeLinejoin="round" />}
        <path d={russia} fill={P.crimson} stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" />
        {mode === "today" ? (
          <path d={crimea} fill={`url(#${id}-hatch)`} stroke="#6b4a2a" strokeWidth={1.4} />
        ) : (
          <path d={crimea} fill={P.gold} stroke="#6b4a2a" strokeWidth={1.4} />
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
const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={7} fill="#fff" stroke={P.ink} strokeWidth={2.6} />;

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

const Card: React.FC<{
  n: number;
  title: string;
  titleSize?: number;
  caption: string;
  mood?: HostMood;
  cta?: boolean;
  children: React.ReactNode;
}> = ({ n, title, titleSize = 76, caption, mood = "happy", cta, children }) => (
  <AbsoluteFill style={{ background: P.parch, overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id={`cp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`cp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#cp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#cp${n}-vig)`} />
      <rect x={18} y={18} width={1044} height={1044} rx={26} fill="none" stroke={P.goldDeep} strokeWidth={5} />
    </svg>
    {/* title */}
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
    {/* the host, left of the map, pointing at it */}
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={132} y={808} scale={0.57} mood={mood} point={88} />
    </svg>
    {/* caption strip */}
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
    {/* channel tag + n/4 */}
    <div style={{ position: "absolute", left: 64, top: 976, fontFamily: TITLE, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: P.crimsonDeep }}>
      QUILL &amp; KINGDOM HISTORY
    </div>
    <div style={{ position: "absolute", right: 64, top: 970, fontFamily: NUM, fontWeight: 700, fontSize: 38, color: P.ink }}>{n}/4</div>
  </AbsoluteFill>
);

const WHOLE: View = { lon0: 22, lon1: 186, lat0: 34, lat1: 80 };

/** 1 — the hook: a wooden town that became the biggest country. */
export const Post1: React.FC = () => (
  <Card n={1} title="HOW DID A WOODEN TOWN GET THIS BIG?" titleSize={70} caption="1147: Moscow was a few wooden houses on a muddy river. Today Russia is over 17 million km²." mood="smug">
    <MapPanel view={WHOLE} id="p1">
      {(p) => {
        const [mx, my] = p(37.6, 55.75);
        return (
          <g>
            <Star x={mx} y={my} r={17} />
            <Label x={mx + 18} y={my + 24} text="MOSCOW, 1147" anchor="start" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 2 — soft gold: from the Urals to the Pacific in under sixty years. */
export const Post2: React.FC = () => (
  <Card n={2} title="SOFT GOLD" titleSize={96} caption="Chasing fur, Cossacks crossed northern Asia to the Pacific in under 60 years." mood="happy">
    <MapPanel view={WHOLE} id="p2">
      {(p) => {
        const a = p(60, 58.5);
        const forts = [p(85, 56.5), p(92.2, 58.45), p(129.7, 62.0)];
        const b = p(143.3, 59.4);
        return (
          <g>
            <path
              d={`M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 70} ${b[0] - 12} ${b[1]}`}
              fill="none"
              stroke={P.ink}
              strokeWidth={6}
              strokeDasharray="16 10"
              strokeLinecap="round"
              markerEnd="url(#p2-head)"
            />
            {forts.map(([x, y], i) => (
              <Dot key={i} x={x} y={y} />
            ))}
            <Label x={a[0] + 40} y={a[1] + 30} text="1582" sub="Yermak crosses the Urals" />
            <Label x={b[0] + 4} y={b[1] - 100} text="1639" sub="the Pacific" anchor="end" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 3 — the open plain: invaders came the same way, so the rulers wanted a distant border. */
export const Post3: React.FC = () => (
  <Card n={3} title="THE ONLY SAFE BORDER IS A FAR ONE" titleSize={66} caption="Invaders crossed the same open plain again and again. So Russia kept pushing its border out." mood="grumpy">
    <MapPanel view={{ lon0: 8, lon1: 78, lat0: 39, lat1: 67 }} id="p3">
      {(p) => {
        const m = p(37.6, 55.75);
        const arrows: { from: [number, number]; bend: number; text: string; sub: string; lx: number; ly: number }[] = [
          { from: [23.9, 54.9], bend: -30, text: "NAPOLEON", sub: "1812", lx: -70, ly: -76 },
          { from: [21, 52.2], bend: -8, text: "POLES", sub: "1610", lx: -50, ly: 12 },
          { from: [24, 49.2], bend: 26, text: "HITLER", sub: "1941", lx: -20, ly: 14 },
          { from: [62, 46.5], bend: 30, text: "MONGOLS", sub: "1237", lx: -60, ly: 14 },
        ];
        return (
          <g>
            {arrows.map((ar) => {
              const s = p(...ar.from);
              const mxp = (s[0] + m[0]) / 2;
              const myp = (s[1] + m[1]) / 2 + ar.bend;
              // stop short of the star
              const dx = m[0] - mxp;
              const dy = m[1] - myp;
              const l = Math.hypot(dx, dy);
              const e = [m[0] - (dx / l) * 26, m[1] - (dy / l) * 26];
              return (
                <path
                  key={ar.text}
                  d={`M ${s[0]} ${s[1]} Q ${mxp} ${myp} ${e[0]} ${e[1]}`}
                  fill="none"
                  stroke={P.ink}
                  strokeWidth={6}
                  strokeLinecap="round"
                  markerEnd="url(#p3-head)"
                />
              );
            })}
            <Star x={m[0]} y={m[1]} r={17} />
            {arrows.map((ar) => {
              const s = p(...ar.from);
              return <Label key={ar.text} x={s[0] + ar.lx} y={s[1] + ar.ly} text={ar.text} sub={ar.sub} anchor="start" />;
            })}
            <Label x={m[0] + 20} y={m[1] - 64} text="MOSCOW" anchor="start" />
          </g>
        );
      }}
    </MapPanel>
  </Card>
);

/** 4 — 1991: lost about five million km² and stayed the biggest; + the pointer to the full video. */
export const Post4: React.FC = () => (
  <Card n={4} title="LOST 5 MILLION KM². STILL THE BIGGEST." titleSize={64} caption="1991: the Soviet Union broke into 15 countries. Russia kept Siberia." mood="surprised" cta>
    <MapPanel view={WHOLE} id="p4" mode="1991">
      {() => (
        <g>
          <rect x={MX + MW - 318} y={MY + MH - 96} width={300} height={78} rx={10} fill="rgba(255,246,224,0.95)" stroke={P.ink} strokeWidth={2} />
          <rect x={MX + MW - 304} y={MY + MH - 84} width={26} height={22} fill={P.crimson} stroke={P.ink} strokeWidth={1.5} />
          <text x={MX + MW - 268} y={MY + MH - 66} fontFamily={HAND} fontSize={23} fill={P.ink} stroke="none">
            Russia
          </text>
          <rect x={MX + MW - 304} y={MY + MH - 50} width={26} height={22} fill={P.gold} stroke={P.ink} strokeWidth={1.5} />
          <text x={MX + MW - 268} y={MY + MH - 32} fontFamily={HAND} fontSize={23} fill={P.ink} stroke="none">
            the 14 other Soviet republics
          </text>
        </g>
      )}
    </MapPanel>
  </Card>
);
