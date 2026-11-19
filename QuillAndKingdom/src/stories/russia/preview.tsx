// 01 Russia — preview frames (style frames for the user's review before the voiceover, 2026-11-18).
// One frame per shot type from VIDEO-RULES §2, taken from the opening of the script, plus the story's cast sheet.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { P } from "../../branding/art";
import { Host } from "../../branding/Host";
import { Person, type PersonProps } from "../../kit/People";
import { City, SatMap, ringsPath, routePath, type MapMeta } from "../../kit/SatMap";
import { ArchiveFrame, BigNumber, CardTitle, DatePill, HAND, NUM, Parchment, TITLE, Tape } from "../../kit/ui";
import overview from "../../../public/maps/ru-overview.json";
import rivers from "../../../public/maps/ru-rivers.json";
import russia from "../../../public/maps/outline-russia.json";
import netherlands from "../../../public/maps/outline-netherlands.json";

const OV = overview as MapMeta;
/** Zoom that shows `deg` degrees of latitude top to bottom. */
const zoomForLatSpan = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);
const RV = rivers as MapMeta;

/** P1 — hook: host close-up over the blurred map, caps heading. */
export const PrevHook: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter: "blur(14px) brightness(0.8)" }}>
      <SatMap name="ru-overview" meta={OV} center={[100, 60]} zoom={1.05}>
        {(p) => <path d={ringsPath(russia.rings, p)} fill="rgba(220,59,51,0.45)" stroke="#fff" strokeWidth={3} />}
      </SatMap>
    </AbsoluteFill>
    <div style={{ position: "absolute", top: 46, width: "100%", textAlign: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 70, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.6)", letterSpacing: 3 }}>
      LOST IN 1991
    </div>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={960} y={1075} scale={1.5} mood="surprised" leftArm={70} rightArm={70} quill="none" />
    </svg>
    <div style={{ position: "absolute", left: 1290, top: 430, fontFamily: NUM, fontWeight: 700, fontSize: 96, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.6)", lineHeight: 1 }}>
      5,000,000 km²
      <div style={{ fontFamily: HAND, fontWeight: 400, fontSize: 44 }}>...and still the biggest</div>
    </div>
  </AbsoluteFill>
);

/** P2 — satellite map: Russia today, the two clocks. */
const Clock: React.FC<{ x: number; y: number; time: string; label: string }> = ({ x, y, time, label }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -100%)", textAlign: "center" }}>
    <div style={{ background: "rgba(255,246,224,0.95)", borderRadius: 14, padding: "6px 18px", boxShadow: "0 4px 12px rgba(0,0,0,0.4)" }}>
      <div style={{ fontFamily: NUM, fontWeight: 700, fontSize: 52, color: P.royalDeep, lineHeight: 1.1 }}>{time}</div>
      <div style={{ fontFamily: HAND, fontSize: 30, color: P.ink }}>{label}</div>
    </div>
  </div>
);
export const PrevMapToday: React.FC = () => {
  const m = OV;
  const center: [number, number] = [105, 58];
  const zoom = 1.04;
  // screen position of a lon/lat (same maths as SatMap) for the HTML clock cards
  const k = (1920 / m.width) * zoom;
  const sx = (lon: number, lat: number) => {
    const px = ((lon - m.lonW) / (m.lonE - m.lonW)) * m.width;
    const py = ((m.latN - lat) / (m.latN - m.latS)) * m.height;
    const cx = ((center[0] - m.lonW) / (m.lonE - m.lonW)) * m.width;
    const cy = ((m.latN - center[1]) / (m.latN - m.latS)) * m.height;
    return [960 + (px - cx) * k, 540 + (py - cy) * k];
  };
  const [kx, ky] = sx(20.5, 54.7);
  const [cx2, cy2] = sx(158.6, 53.0);
  return (
    <AbsoluteFill>
      <SatMap name="ru-overview" meta={m} center={center} zoom={zoom}>
        {(p, kk) => (
          <g>
            <path d={ringsPath(russia.rings, p)} fill="rgba(220,59,51,0.38)" stroke="#ffe08a" strokeWidth={3.2 / kk} strokeLinejoin="round" />
            <City p={p} k={kk} lon={37.62} lat={55.75} label="Moscow" font={HAND} dx={16} dy={34} />
            <circle cx={p(20.5, 54.7)[0]} cy={p(20.5, 54.7)[1]} r={7 / kk} fill="#fff" stroke="#111" strokeWidth={2.5 / kk} />
            <circle cx={p(158.6, 53)[0]} cy={p(158.6, 53)[1]} r={7 / kk} fill="#fff" stroke="#111" strokeWidth={2.5 / kk} />
          </g>
        )}
      </SatMap>
      <Clock x={Math.max(150, kx)} y={ky - 22} time="8 PM" label="Kaliningrad" />
      <Clock x={cx2} y={cy2 - 22} time="6 AM" label="Kamchatka, next day" />
      <div style={{ position: "absolute", left: 960, top: 470, transform: "translate(-50%, 0)", fontFamily: TITLE, fontWeight: 900, fontSize: 96, color: "#fff", letterSpacing: 18, textShadow: "0 4px 16px rgba(0,0,0,0.7)" }}>
        RUSSIA
      </div>
      <DatePill text="TODAY" />
    </AbsoluteFill>
  );
};

/** P3 — illustrated set: Moscow, 1147. */
const Pine: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#2f6b3a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={P.ink} strokeWidth={3} strokeLinejoin="round">
    <rect x={-6} y={-30} width={12} height={30} fill="#6b4a2b" />
    <path d="M 0 -170 L 46 -90 L 26 -90 L 58 -30 L -58 -30 L -26 -90 L -46 -90 Z" fill={c} />
  </g>
);
const LogHouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={P.ink} strokeWidth={3.5} strokeLinejoin="round">
    <rect x={-80} y={-110} width={160} height={110} fill="#b07a45" />
    {[-92, -74, -56, -38, -20].map((ly) => (
      <line key={ly} x1={-80} y1={ly} x2={80} y2={ly} stroke="#7a5230" strokeWidth={3} />
    ))}
    <path d="M -98 -106 L 0 -190 L 98 -106 Z" fill="#8a5a32" />
    <rect x={-22} y={-64} width={44} height={64} fill="#4a3020" />
    <rect x={38} y={-84} width={26} height={22} fill="#f2d48a" />
  </g>
);
export const PrevMoscow1147: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="sky1147" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fc7f0" />
          <stop offset="1" stopColor="#e8f4fb" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#sky1147)" />
      {[
        [260, 150, 1],
        [880, 110, 0.8],
        [1520, 170, 1.1],
      ].map(([cx, cy, s]) => (
        <g key={cx} transform={`translate(${cx} ${cy}) scale(${s})`} fill="#fff" stroke={P.ink} strokeWidth={3}>
          <path d="M -90 20 Q -100 -20 -55 -22 Q -40 -60 0 -50 Q 40 -70 60 -30 Q 105 -28 95 20 Z" />
        </g>
      ))}
      {/* far forest */}
      {Array.from({ length: 22 }, (_, i) => (
        <Pine key={i} x={40 + i * 90} y={560 + (i % 3) * 8} s={0.7 + (i % 4) * 0.08} c={i % 2 ? "#2f6b3a" : "#3a7d45"} />
      ))}
      {/* ground */}
      <path d="M 0 560 Q 960 520 1920 560 L 1920 1080 L 0 1080 Z" fill="#9cc56a" stroke={P.ink} strokeWidth={4} />
      {/* hill with the wooden palisade */}
      <path d="M 360 960 Q 930 520 1560 960" fill="#8bb85e" stroke={P.ink} strokeWidth={4} />
      {/* the river (Moskva) */}
      <path d="M 0 900 Q 500 840 960 900 T 1920 880 L 1920 1000 Q 1400 960 960 1010 T 0 1000 Z" fill="#4f9fd8" stroke={P.ink} strokeWidth={4} />
      {Array.from({ length: 34 }, (_, i) => {
        const x = 560 + i * 24;
        const y = 760 - Math.sin((i / 33) * Math.PI) * 120;
        return <path key={i} d={`M ${x - 10} ${y} L ${x - 10} ${y - 70} L ${x} ${y - 86} L ${x + 10} ${y - 70} L ${x + 10} ${y} Z`} fill="#a26c3c" stroke={P.ink} strokeWidth={3} />;
      })}
      <LogHouse x={780} y={630} s={0.75} />
      <LogHouse x={1000} y={600} s={0.85} />
      <LogHouse x={1200} y={640} s={0.7} />
      <Person x={430} y={846} scale={0.62} hat="peasant" coat="#8b6b4a" beard="#6b4a2b" />
      <Person x={560} y={846} scale={0.58} hat="headscarf" coat="#5d7fb5" dress />
      <Person x={1480} y={866} scale={0.66} hat="boyar" coat={P.crimson} beard="#4a3222" rightArm={95} mood="happy" />
      <Person x={1640} y={866} scale={0.62} hat="boyar" coat="#2f5aa8" beard="#8a6a45" leftArm={40} mood="happy" />
    </svg>
    <Tape x={960} y={34} text="MOSCOW, 1147" sub="a few wooden houses on the Moskva river" />
    <div style={{ position: "absolute", left: 1270, top: 270, width: 520, background: "rgba(255,246,224,0.96)", borderRadius: 16, padding: "16px 24px", fontFamily: HAND, fontSize: 40, color: P.ink, boxShadow: "0 4px 14px rgba(0,0,0,0.25)", textAlign: "center" }}>
      “Come to me, brother, in Moscow.”
      <div style={{ fontSize: 26, opacity: 0.7 }}>Hypatian Chronicle, 1147</div>
    </div>
  </AbsoluteFill>
);

/** P4 — host card: the teaser of who built it. */
const tiles: { label: string; who: PersonProps["hat"]; coat: string; beard?: string; dress?: boolean; mood?: PersonProps["mood"] }[] = [
  { label: "Viking traders", who: "viking", coat: "#6f7f5a", beard: "#c9893a" },
  { label: "Mongol khans", who: "mongol", coat: "#3f6fa8", mood: "angry" },
  { label: "a tsar who killed his son", who: "crown", coat: "#4a2a5a", beard: "#2a1d12", mood: "angry" },
  { label: "a beard-cutting giant", who: "tricorn", coat: "#2a5b3a", mood: "happy" },
  { label: "a German princess", who: "crown", coat: "#7aa5d8", dress: true, mood: "happy" },
  { label: "a man who erased photos", who: "none", coat: "#6c6f4a", mood: "calm" },
];
export const PrevTeaser: React.FC = () => (
  <Parchment>
    <CardTitle text="WHO BUILT IT?" />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      {tiles.map((t, i) => {
        const cx = 300 + (i % 3) * 400;
        const cy = 500 + Math.floor(i / 3) * 380;
        return (
          <g key={t.label}>
            <rect x={cx - 170} y={cy - 280} width={340} height={340} rx={18} fill="rgba(255,246,224,0.7)" stroke={P.parchDeep} strokeWidth={4} />
            <Person x={cx} y={cy + 2} scale={0.5} hat={t.who} coat={t.coat} beard={t.beard ?? null} dress={t.dress} mood={t.mood} />
            <text x={cx} y={cy + 42} textAnchor="middle" fontFamily={HAND} fontSize={31} fill={P.ink}>
              {t.label}
            </text>
          </g>
        );
      })}
      <Host x={1700} y={960} scale={1.12} rightArm={102} quill="point" facing={-1} mood="smug" look={-1} />
    </svg>
  </Parchment>
);

/** P5 — host card: the big number. */
const Netherlands: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => {
  const pts = netherlands.rings.flat();
  const lo = pts.map((q) => q[0]);
  const la = pts.map((q) => q[1]);
  const [l0, l1, a0, a1] = [Math.min(...lo), Math.max(...lo), Math.min(...la), Math.max(...la)];
  const kx = Math.cos((52 * Math.PI) / 180);
  const sc = h / (a1 - a0);
  const d = netherlands.rings
    .map((r) => r.map(([q, w], i) => `${i ? "L" : "M"}${x + (q - l0) * kx * sc} ${y + (a1 - w) * sc}`).join(" ") + " Z")
    .join(" ");
  void l1;
  return <path d={d} fill="#f08a2a" stroke={P.ink} strokeWidth={4} strokeLinejoin="round" />;
};
export const PrevNumber: React.FC = () => (
  <Parchment>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={330} y={960} scale={1.12} rightArm={95} quill="point" look={1} />
      <Netherlands x={1440} y={640} h={230} />
      <text x={1540} y={930} textAnchor="middle" fontFamily={HAND} fontSize={38} fill={P.ink}>
        = one Netherlands
      </text>
    </svg>
    <BigNumber x={1000} y={300} value="35,000 km²" caption="added every year, for 150 years" note="1550 to 1700, by one estimate" />
  </Parchment>
);

/** P6 — satellite map: the river road from the Varangians to the Greeks. */
const ROUTE: [number, number][] = [
  [24.5, 59.6],
  [29.9, 59.95],
  [31.4, 60.3],
  [32.3, 59.9],
  [31.3, 58.5],
  [31.3, 57.3],
  [31.6, 55.6],
  [32.0, 54.8],
  [30.9, 52.4],
  [30.5, 50.45],
  [32.0, 48.5],
  [32.6, 46.6],
  [31.5, 44.5],
  [29.6, 42.4],
  [28.98, 41.01],
];
export const PrevRiverRoute: React.FC = () => (
  <AbsoluteFill>
    <SatMap name="ru-rivers" meta={RV} center={[30.5, 50.6]} zoom={zoomForLatSpan(RV, 22)}>
      {(p, k) => (
        <g>
          <path d={routePath(ROUTE, p)} fill="none" stroke="#fff" strokeWidth={7 / k} strokeDasharray={`${22 / k} ${14 / k}`} strokeLinecap="round" />
          <path d={routePath(ROUTE, p)} fill="none" stroke={P.gold} strokeWidth={4 / k} strokeDasharray={`${22 / k} ${14 / k}`} strokeLinecap="round" />
          <City p={p} k={k} lon={31.27} lat={58.52} label="Novgorod" font={HAND} />
          <City p={p} k={k} lon={30.52} lat={50.45} label="Kyiv" font={HAND} dx={-80} />
          <City p={p} k={k} lon={28.98} lat={41.01} label="Constantinople" font={HAND} dx={-260} dy={8} />
          <text x={p(17.5, 57.6)[0]} y={p(17.5, 57.6)[1]} fontFamily={HAND} fontSize={30 / k} fill="#dfeeff" stroke="rgba(0,0,0,0.6)" strokeWidth={4 / k} paintOrder="stroke">
            Baltic Sea
          </text>
          <text x={p(32.5, 43.4)[0]} y={p(32.5, 43.4)[1]} fontFamily={HAND} fontSize={30 / k} fill="#dfeeff" stroke="rgba(0,0,0,0.6)" strokeWidth={4 / k} paintOrder="stroke">
            Black Sea
          </text>
        </g>
      )}
    </SatMap>
    <DatePill text="800s CE" />
    <Tape x={1500} y={960} text="the route from the Varangians to the Greeks" size={30} rotate={1} />
  </AbsoluteFill>
);

/** P7 — archival: framed painting on its own blurred copy. */
export const PrevArchive: React.FC = () => (
  <ArchiveFrame src="stories/01_Russia/c04_repin_ivan_son.jpg" caption="Ivan the Terrible and His Son Ivan" sub="Ilya Repin, 1885 · Tretyakov Gallery, Moscow" push={0.4} />
);

/** P8 — the cast of this story (look sheet). */
const CAST: { label: string; p: Partial<PersonProps> }[] = [
  { label: "Slav villager", p: { hat: "peasant", coat: "#8b6b4a", beard: "#6b4a2b" } },
  { label: "Varangian (Rus)", p: { hat: "viking", coat: "#6f7f5a", beard: "#c9893a" } },
  { label: "Mongol rider", p: { hat: "mongol", coat: "#3f6fa8" } },
  { label: "Boyar", p: { hat: "boyar", coat: P.crimson, beard: "#4a3222" } },
  { label: "Cossack", p: { hat: "cossack", coat: "#2f5aa8" } },
  { label: "Villager (woman)", p: { hat: "headscarf", coat: "#5d7fb5", dress: true } },
  { label: "Peter's noble", p: { hat: "tricorn", coat: "#2a5b3a" } },
  { label: "1812 soldier", p: { hat: "shako", coat: "#2a4a8a" } },
  { label: "Factory worker", p: { hat: "worker", coat: "#6b6b75" } },
  { label: "Red Army soldier", p: { hat: "budenovka", coat: "#6c6f4a" } },
];
export const PrevCast: React.FC = () => (
  <Parchment>
    <CardTitle text="01 RUSSIA · CAST" y={36} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      {CAST.map((c, i) => {
        const x = 190 + (i % 5) * 385;
        const y = 560 + Math.floor(i / 5) * 470;
        return (
          <g key={c.label}>
            <Person x={x} y={y - 40} scale={0.8} {...c.p} />
            <text x={x} y={y + 6} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={P.ink}>
              {c.label}
            </text>
          </g>
        );
      })}
    </svg>
  </Parchment>
);

/** All eight frames on one sheet. */
export const PrevSheet: React.FC = () => {
  const frames = [PrevHook, PrevMapToday, PrevMoscow1147, PrevTeaser, PrevNumber, PrevRiverRoute, PrevArchive, PrevCast];
  return (
    <AbsoluteFill style={{ background: "#222" }}>
      {frames.map((F, i) => (
        <div key={i} style={{ position: "absolute", left: (i % 2) * 960, top: Math.floor(i / 2) * 540, width: 1920, height: 1080, transform: "scale(0.5)", transformOrigin: "0 0" }}>
          <F />
        </div>
      ))}
      <Img src={staticFile("maps/ru-overview.jpg")} style={{ display: "none" }} />
    </AbsoluteFill>
  );
};
