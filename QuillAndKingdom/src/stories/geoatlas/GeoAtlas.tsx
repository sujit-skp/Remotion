// Style test: "flat atlas & border timelapse" look (explainer-video styles/geohistory-map-chronicle) rebuilt in Remotion.
// Topic: the opening of the Korean War, 25 June 1950 (for Quill 34 Chosin Reservoir).
// Borders: Natural Earth 1:50m (public domain), cut by Stories/00_GeoAtlasStyleTest/scripts/extract-geo.mjs.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Host } from "../../branding/HostV4";
import GEO from "./geo.json";

export const GA_FPS = 30;
export const GA_SECONDS = 6;

const C = {
  sea: "#1585AB",
  land: "#F2F2F2",
  border: "#a3a9ad",
  north: "#F55464",
  south: "#8EA2F9",
  contour: "#5a2849",
  gold: "#FFDE14",
  ink: "#1d1d1f",
  tab: "rgba(38,40,44,0.82)",
  arrow: "#a3162c",
};
const FONT = "'Gill Sans MT','Gill Sans','Trebuchet MS',Verdana,sans-serif";

// Local equirectangular projection centred on Korea.
const LON0 = 127.2;
const LAT0 = 38.2;
const K = 85; // px per degree of latitude
const KX = K * Math.cos((38 * Math.PI) / 180);
const CX = 1060;
const CY = 560;
const px = (lon: number, lat: number): [number, number] => [CX + (lon - LON0) * KX, CY + (LAT0 - lat) * K];

type Country = { iso: string; name: string; rings: number[][][] };
const COUNTRIES = GEO as Country[];
const ringPath = (ring: number[][]) =>
  ring.map(([lon, lat], i) => {
    const [x, y] = px(lon, lat);
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join("") + "Z";
const countryPath = (c: Country) => c.rings.map(ringPath).join("");
const KOREA = COUNTRIES.filter((c) => c.iso === "PRK" || c.iso === "KOR").map(countryPath).join("");
const OTHERS = COUNTRIES.filter((c) => c.iso !== "PRK" && c.iso !== "KOR");
const Y38 = px(0, 38)[1];

const CITIES: { name: string; lon: number; lat: number; anchor: "above" | "below" }[] = [
  { name: "Pyongyang", lon: 125.75, lat: 39.02, anchor: "above" },
  { name: "Seoul", lon: 126.98, lat: 37.57, anchor: "below" },
  { name: "Busan", lon: 129.08, lat: 35.18, anchor: "above" },
];

// Thrust arrows across the parallel (schematic, not exact unit routes).
const ARROWS: [number, number, number, number][] = [
  [127.2, 38.62, 127.06, 37.8],
  [127.85, 38.6, 127.78, 37.92],
  [128.6, 38.6, 128.88, 37.9],
];

const Arrow: React.FC<{ a: [number, number, number, number]; grow: number }> = ({ a, grow }) => {
  const [x0, y0] = px(a[0], a[1]);
  const [x1f, y1f] = px(a[2], a[3]);
  const x1 = x0 + (x1f - x0) * grow;
  const y1 = y0 + (y1f - y0) * grow;
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const len = Math.hypot(x1 - x0, y1 - y0);
  if (len < 4) return null;
  const head = 26;
  return (
    <g transform={`translate(${x0} ${y0}) rotate(${(ang * 180) / Math.PI})`}>
      <path
        d={`M 0 -7 L ${len - head} -9 L ${len - head} -20 L ${len} 0 L ${len - head} 20 L ${len - head} 9 L 0 7 Z`}
        fill={C.arrow}
        stroke="#fff"
        strokeWidth={3}
        strokeLinejoin="round"
      />
    </g>
  );
};

/** Yellow disk with a black ring, holding a pictogram. */
const Disk: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={50} fill="rgba(0,0,0,0.25)" cy={4} />
    <circle r={50} fill={C.gold} stroke={C.ink} strokeWidth={5} />
    {children}
  </g>
);

const FlagDPRK: React.FC = () => (
  <g transform="translate(-34 -22)">
    <rect width={68} height={44} fill="#024fa2" />
    <rect y={7} width={68} height={30} fill="#fff" />
    <rect y={9} width={68} height={26} fill="#ed1c27" />
    <circle cx={23} cy={22} r={10} fill="#fff" />
    <path
      d={Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
        return `${i ? "L" : "M"}${(23 + 9 * Math.cos(a)).toFixed(2)} ${(22 + 9 * Math.sin(a)).toFixed(2)}`;
      }).join("") + "Z"}
      fill="#ed1c27"
    />
    <rect width={68} height={44} fill="none" stroke={C.ink} strokeWidth={2.5} />
  </g>
);

/** Trigram: 3 bars, each solid (true) or broken (false), drawn along x. */
const Trigram: React.FC<{ bars: boolean[]; x: number; y: number; rot: number }> = ({ bars, x, y, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fill="#000">
    {bars.map((solid, i) =>
      solid ? (
        <rect key={i} x={-6} y={-6 + i * 4.2} width={12} height={2.8} />
      ) : (
        <g key={i}>
          <rect x={-6} y={-6 + i * 4.2} width={5.2} height={2.8} />
          <rect x={0.8} y={-6 + i * 4.2} width={5.2} height={2.8} />
        </g>
      ),
    )}
  </g>
);

const FlagROK: React.FC = () => (
  <g transform="translate(-34 -22)">
    <rect width={68} height={44} fill="#fff" />
    <g transform="translate(34 22) rotate(33.7)">
      <path d="M -11 0 A 11 11 0 0 1 11 0 A 5.5 5.5 0 0 1 0 0 A 5.5 5.5 0 0 0 -11 0 Z" fill="#cd2e3a" />
      <path d="M 11 0 A 11 11 0 0 1 -11 0 A 5.5 5.5 0 0 1 0 0 A 5.5 5.5 0 0 0 11 0 Z" fill="#0047a0" />
    </g>
    <Trigram bars={[true, true, true]} x={12} y={9} rot={-56.3} />
    <Trigram bars={[false, false, false]} x={56} y={35} rot={-56.3} />
    <Trigram bars={[false, true, false]} x={56} y={9} rot={56.3} />
    <Trigram bars={[true, false, true]} x={12} y={35} rot={56.3} />
    <rect width={68} height={44} fill="none" stroke={C.ink} strokeWidth={2.5} />
  </g>
);

const Tank: React.FC = () => (
  <g fill="#3d4a2a" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round">
    <rect x={-34} y={6} width={68} height={18} rx={9} />
    <path d="M -26 6 L -20 -6 L 22 -6 L 28 6 Z" />
    <path d="M -10 -6 L -8 -18 L 12 -18 L 14 -6 Z" />
    <rect x={12} y={-15} width={30} height={5} rx={2} />
    {[-22, -8, 6, 20].map((x) => (
      <circle key={x} cx={x} cy={15} r={5} fill="#6e7a55" />
    ))}
  </g>
);

const Tab: React.FC<{ x: number; y: number; w: number; h: number; size: number; children: React.ReactNode }> = ({ x, y, w, h, size, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={C.tab} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
    <text x={x + w / 2} y={y + h / 2 + size * 0.35} textAnchor="middle" fontFamily={FONT} fontSize={size} fill="#fff" stroke="none">
      {children}
    </text>
  </g>
);

/** Chronology strip: ticks for the key years, the dot sits on 1950. */
const Chronology: React.FC<{ x: number; y: number; w: number; p: number }> = ({ x, y, w, p }) => {
  const years = [1945, 1948, 1950, 1953];
  const at = (yr: number) => x + ((yr - 1945) / (1953 - 1945)) * w;
  const dotX = interpolate(p, [0, 1], [at(1948), at(1950)]);
  return (
    <g>
      <rect x={x - 22} y={y - 30} width={w + 44} height={74} fill={C.tab} />
      <line x1={x} y1={y} x2={x + w} y2={y} stroke="#fff" strokeWidth={3} />
      {years.map((yr) => (
        <g key={yr}>
          <line x1={at(yr)} y1={y - 9} x2={at(yr)} y2={y + 9} stroke="#fff" strokeWidth={3} />
          <text x={at(yr)} y={y + 32} textAnchor="middle" fontFamily={FONT} fontSize={20} fill="#fff" stroke="none">
            {yr}
          </text>
        </g>
      ))}
      <circle cx={dotX} cy={y} r={10} fill={C.gold} stroke={C.ink} strokeWidth={3} />
    </g>
  );
};

export const GeoAtlasTest: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / GA_FPS;
  const push = interpolate(t, [0, GA_SECONDS], [1, 1.07], { easing: Easing.inOut(Easing.cubic) });
  const arrowGrow = interpolate(t, [1.2, 3.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const diskPop = (start: number) =>
    interpolate(t, [start, start + 0.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(2)) });
  const chrono = interpolate(t, [0.3, 1.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const sw = 1 / push; // keep hairlines fine during the push

  const [pyX, pyY] = px(126.55, 40.35);
  const [rkX, rkY] = px(127.75, 36.45);
  const [tkX, tkY] = px(128.75, 39.0);
  const [lineX0] = px(124.1, 38);
  const [lineX1] = px(129.55, 38);

  return (
    <AbsoluteFill style={{ backgroundColor: C.sea }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <clipPath id="ga-north">
            <rect x={-2000} y={-2000} width={6000} height={2000 + Y38} />
          </clipPath>
          <clipPath id="ga-south">
            <rect x={-2000} y={Y38} width={6000} height={4000} />
          </clipPath>
          <filter id="ga-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <g transform={`translate(${CX} ${CY}) scale(${push}) translate(${-CX} ${-CY})`}>
          {/* neighbours */}
          {OTHERS.map((c) => (
            <path key={c.iso} d={countryPath(c)} fill={C.land} stroke={C.border} strokeWidth={1.6 * sw} strokeLinejoin="round" />
          ))}
          {/* Korea: plum contour underneath, then the two fills (hides the modern internal border) */}
          <path d={KOREA} fill="none" stroke={C.contour} strokeWidth={6 * sw} strokeLinejoin="round" />
          <path d={KOREA} fill={C.north} clipPath="url(#ga-north)" />
          <path d={KOREA} fill={C.south} clipPath="url(#ga-south)" />
          {/* 38th parallel */}
          <line x1={lineX0} y1={Y38} x2={lineX1} y2={Y38} stroke={C.ink} strokeWidth={3.5 * sw} strokeDasharray={`${14 * sw} ${9 * sw}`} />

          {/* cities */}
          {CITIES.map((c) => {
            const [x, y] = px(c.lon, c.lat);
            const above = c.anchor === "above";
            return (
              <g key={c.name}>
                <circle cx={x} cy={y} r={7 * sw} fill={C.ink} />
                <text
                  x={x}
                  y={above ? y - 16 : y + 40}
                  textAnchor="middle"
                  fontFamily={FONT}
                  fontSize={34}
                  fill={C.ink}
                  stroke={C.land}
                  strokeWidth={6}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {c.name}
                </text>
              </g>
            );
          })}

          {ARROWS.map((a, i) => (
            <Arrow key={i} a={a} grow={interpolate(arrowGrow, [i * 0.12, 0.76 + i * 0.12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          ))}

          {/* country names */}
          {[
            { n: "CHINA", lon: 116.6, lat: 39.7 },
            { n: "JAPAN", lon: 137.0, lat: 35.6 },
          ].map((l) => {
            const [x, y] = px(l.lon, l.lat);
            return (
              <text key={l.n} x={x} y={y} textAnchor="middle" fontFamily={FONT} fontSize={30} letterSpacing={6} fill="#8d959b" stroke="none">
                {l.n}
              </text>
            );
          })}
          <text x={lineX1 + 16} y={Y38 + 11} fontFamily={FONT} fontSize={30} fill="#fff" stroke="none" fontStyle="italic">
            38th parallel
          </text>

          <Disk x={pyX} y={pyY} s={diskPop(0.6)}>
            <FlagDPRK />
          </Disk>
          <Disk x={rkX} y={rkY} s={diskPop(0.85)}>
            <FlagROK />
          </Disk>
          <Disk x={tkX} y={tkY} s={diskPop(1.4)}>
            <Tank />
          </Disk>
        </g>

        {/* grain over everything, very faint */}
        <rect width={1920} height={1080} filter="url(#ga-grain)" opacity={0.05} />

        {/* chapter tabs + chronology (screen space) */}
        <Tab x={60} y={40} w={560} h={72} size={40}>North Korea Invades the South</Tab>
        <Tab x={150} y={124} w={380} h={64} size={36}>25 June 1950</Tab>
        <Chronology x={142} y={238} w={396} p={chrono} />

        {/* legend */}
        <g transform="translate(1520 930)">
          {[
            { c: C.north, n: "North Korea" },
            { c: C.south, n: "South Korea" },
          ].map((r, i) => (
            <g key={r.n} transform={`translate(0 ${i * 52})`}>
              <rect width={340} height={44} fill={r.c} stroke={C.ink} strokeWidth={2} />
              <text x={170} y={30} textAnchor="middle" fontFamily={FONT} fontSize={28} fill={C.ink} stroke="none">
                {r.n}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {/* the host, presenting from the left */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <Host x={330} y={1040} scale={0.6} mood="smug" point={106} body="stick" look={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
