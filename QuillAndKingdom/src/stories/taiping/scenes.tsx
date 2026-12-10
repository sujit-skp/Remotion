// 10 Taiping — sample scenes in the Bean style (look test, user 2026-12-09: "draw the characters fast and few scenes").
// Big characters on rich, bright, simply shaded sets, like the user's reference stills.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean } from "../../kit/Bean";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { CAST } from "./cast";

const INK = "#1d1712";
const CJK = "'Microsoft YaHei','SimHei','Noto Sans SC',sans-serif";
const C = (k: keyof typeof CAST) => {
  const { name: _n, role: _r, ...look } = CAST[k];
  return look;
};

const Caption: React.FC<{ text: string }> = ({ text }) => (
  <g>
    <rect x={60} y={50} width={text.length * 17 + 60} height={60} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
    <text x={90} y={92} fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>
      {text}
    </text>
  </g>
);

// a south-China shophouse: plastered wall, curved tiled roof with up-turned eaves, shop sign, lantern
const Shophouse: React.FC<{ x: number; w: number; h: number; wall: string; sign: string; lantern?: boolean }> = ({ x, w, h, wall, sign, lantern = true }) => {
  const g = 780; // ground line
  const top = g - h;
  return (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={x} y={top} width={w} height={h} fill={wall} />
      <rect x={x} y={top} width={w} height={h} fill="url(#wallshade)" stroke="none" />
      <path d={`M ${x - 40} ${top + 6} Q ${x - 20} ${top - 6} ${x - 10} ${top - 40} L ${x + w + 10} ${top - 40} Q ${x + w + 20} ${top - 6} ${x + w + 40} ${top + 6} Q ${x + w / 2} ${top - 14} ${x - 40} ${top + 6} Z`} fill="#3d4a5c" />
      {Array.from({ length: Math.floor(w / 26) }, (_, i) => (
        <line key={i} x1={x + 10 + i * 26} y1={top - 34} x2={x + 6 + i * 26} y2={top - 2} stroke="#2a3340" strokeWidth={3} />
      ))}
      <rect x={x + w * 0.18} y={top + h * 0.42} width={w * 0.64} height={h * 0.58} fill="#7a4a26" />
      <rect x={x + w * 0.22} y={top + h * 0.46} width={w * 0.56} height={h * 0.54} fill="#3a2414" />
      <rect x={x + w * 0.3} y={top + 30} width={w * 0.4} height={h * 0.3} rx={6} fill="#7a1f1a" />
      <text x={x + w / 2} y={top + 30 + h * 0.15 + 18} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={Math.min(46, w * 0.15)} fill={P.gold} stroke="none">
        {sign}
      </text>
      {lantern && (
        <g>
          <line x1={x + w - 30} y1={top + 4} x2={x + w - 30} y2={top + 40} strokeWidth={3} />
          <ellipse cx={x + w - 30} cy={top + 74} rx={26} ry={34} fill={P.crimson} />
          <ellipse cx={x + w - 30} cy={top + 74} rx={10} ry={34} fill="none" stroke="#8f1f18" strokeWidth={3} />
          <rect x={x + w - 42} y={top + 106} width={24} height={10} fill={P.gold} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="wallshade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0.18} />
      <stop offset="0.3" stopColor="#000" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5fb4ef" />
      <stop offset="1" stopColor="#cdeefc" />
    </linearGradient>
    <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity={0} />
      <stop offset="1" stopColor="#fff" stopOpacity={0.75} />
    </linearGradient>
    <radialGradient id="glow">
      <stop offset="0" stopColor="#fff2b0" stopOpacity={0.95} />
      <stop offset="1" stopColor="#f7bd2f" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.6" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.28} />
    </radialGradient>
  </defs>
);

const Shadow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <ellipse cx={x} cy={y} rx={90 * s} ry={14 * s} fill="#000" opacity={0.18} />;

// 1. Canton, 1836: Liang Fa hands Hong the nine tracts; Edwin Stevens beside him
export const TpScene1: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Defs />
      <rect width={1920} height={1080} fill="url(#sky1)" />
      {[[180, 150], [1500, 110], [900, 190]].map(([cx, cy]) => (
        <g key={cx} fill="#fff" opacity={0.9}>
          <ellipse cx={cx} cy={cy} rx={110} ry={34} />
          <ellipse cx={cx + 60} cy={cy - 20} rx={70} ry={34} />
        </g>
      ))}
      <Shophouse x={-60} w={420} h={430} wall="#e9d3a6" sign="茶行" />
      <Shophouse x={420} w={360} h={500} wall="#f2c98a" sign="書坊" />
      <Shophouse x={1140} w={380} h={460} wall="#e8b990" sign="絲綢" />
      <Shophouse x={1580} w={400} h={410} wall="#efdcb2" sign="藥" />
      <rect x={0} y={780} width={1920} height={300} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M ${i * 130 - 40} 1080 L ${i * 130 + 60} 780`} stroke="#b08f62" strokeWidth={4} />
      ))}
      <path d="M 0 860 L 1920 860 M 0 960 L 1920 960" stroke="#b08f62" strokeWidth={4} />
      <Shadow x={620} y={990} s={1.3} />
      <Shadow x={1000} y={990} s={1.3} />
      <Shadow x={1360} y={990} s={1.3} />
      <Bean x={620} y={990} scale={1.2} {...C("stevens")} holdR="none" rightArm={20} mood="happy" look={1} />
      <Bean x={1000} y={990} scale={1.2} {...C("liangFa")} rightArm={70} look={1} />
      <Bean x={1360} y={990} scale={1.2} facing={-1} {...C("hongYoung")} holdR="none" rightArm={64} mood="calm" look={1} />
      <rect width={1920} height={1080} fill="url(#vig)" />
      <Caption text="CANTON · 1836" />
    </svg>
  </AbsoluteFill>
);

// 2. 1837: the pass list on the wall — Hong's name is missing
export const TpScene2: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Defs />
      <rect width={1920} height={1080} fill="#f6d9a8" />
      <rect x={0} y={0} width={1920} height={780} fill="#d9a46a" />
      {Array.from({ length: 13 }, (_, r) =>
        Array.from({ length: 22 }, (_, c) => <rect key={`${r}${c}`} x={c * 92 - (r % 2) * 46} y={r * 60} width={92} height={60} fill="none" stroke="#b9844e" strokeWidth={3} />),
      )}
      <path d="M -40 120 Q 960 60 1960 120 L 1960 40 L -40 40 Z" fill="#3d4a5c" stroke={INK} strokeWidth={5} />
      {/* the pass list: columns of names */}
      <rect x={430} y={190} width={1060} height={480} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
      <rect x={430} y={190} width={1060} height={70} fill={P.crimson} stroke={INK} strokeWidth={6} />
      <text x={960} y={243} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={46} fill={P.gold}>
        榜
      </text>
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i}>
          {Array.from({ length: 6 }, (_, j) => (
            <rect key={j} x={470 + i * 56} y={290 + j * 58} width={22} height={40} rx={4} fill="#3a2a1c" opacity={0.75} />
          ))}
        </g>
      ))}
      <rect x={0} y={780} width={1920} height={300} fill="#b89068" stroke={INK} strokeWidth={5} />
      <Shadow x={330} y={1000} s={1.1} />
      <Shadow x={1600} y={1000} s={1.1} />
      <Shadow x={960} y={1020} s={1.4} />
      <Bean x={330} y={1000} scale={1.0} {...C("farmer")} outfit="gown" coat="#8a7aa8" mood="happy" leftArm={150} rightArm={150} />
      <Bean x={1600} y={1000} scale={1.0} facing={-1} {...C("farmer")} outfit="gown" coat="#6aa088" mood="surprised" rightArm={120} />
      <Bean x={960} y={1020} scale={1.35} facing={-1} {...C("hongYoung")} holdR="none" rightArm={14} mood="worried" />
      <rect width={1920} height={1080} fill="url(#vig)" />
      <Caption text="CANTON · 1837 · THE PASS LIST" />
    </svg>
  </AbsoluteFill>
);

// karst peaks of Guangxi
const Karst: React.FC<{ y: number; c: string; seed: number; h: number }> = ({ y, c, seed, h }) => {
  const pts = Array.from({ length: 9 }, (_, i) => {
    const x = i * 260 - 100 + ((seed * 37 + i * 53) % 90);
    const hh = h * (0.6 + (((seed * 13 + i * 29) % 40) / 100));
    return `M ${x - 130} ${y} Q ${x - 120} ${y - hh * 0.9} ${x - 40} ${y - hh} Q ${x + 10} ${y - hh * 1.04} ${x + 50} ${y - hh * 0.9} Q ${x + 130} ${y - hh * 0.5} ${x + 140} ${y} Z`;
  });
  return (
    <g fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      {pts.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  );
};

// 3. Jintian, 11 January 1851: the Heavenly Kingdom is proclaimed
export const TpScene3: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Defs />
      <rect width={1920} height={1080} fill="url(#sky1)" />
      <Karst y={640} c="#7fbf9a" seed={1} h={420} />
      <rect x={0} y={380} width={1920} height={270} fill="url(#mist)" />
      <Karst y={720} c="#4f9e6b" seed={4} h={300} />
      <rect x={0} y={700} width={1920} height={380} fill="#79b84f" stroke={INK} strokeWidth={5} />
      {/* banners */}
      {[200, 520, 1400, 1720].map((bx, i) => (
        <g key={bx} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <line x1={bx} y1={860} x2={bx} y2={300} stroke="#6b3f1e" strokeWidth={10} />
          <path d={`M ${bx} 310 L ${bx + (i < 2 ? 1 : -1) * 150} 320 L ${bx + (i < 2 ? 1 : -1) * 140} 520 L ${bx} 510 Z`} fill={P.gold} />
          <text x={bx + (i < 2 ? 1 : -1) * 72} y={i % 2 ? 430 : 400} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={54} fill={P.crimson} stroke="none">
            {i % 2 ? "天國" : "太平"}
          </text>
        </g>
      ))}
      {/* the crowd behind */}
      {Array.from({ length: 11 }, (_, i) => (
        <Bean key={i} x={120 + i * 170} y={900} scale={0.55} {...C("tpSoldier")} mood={i % 3 ? "happy" : "angry"} rightArm={i % 2 ? 150 : 25} holdR={i % 2 ? "none" : "spear"} facing={i < 6 ? 1 : -1} />
      ))}
      {/* platform */}
      <rect x={700} y={880} width={520} height={90} fill="#8a5a32" stroke={INK} strokeWidth={5} />
      <rect x={700} y={880} width={520} height={20} fill="#a8743f" stroke={INK} strokeWidth={4} />
      <circle cx={960} cy={580} r={330} fill="url(#glow)" />
      <Bean x={960} y={884} scale={1.25} {...C("hongKing")} holdL="none" leftArm={150} mood="happy" />
      <Shadow x={330} y={1050} s={1.2} />
      <Shadow x={1590} y={1050} s={1.2} />
      <Bean x={330} y={1050} scale={1.1} {...C("tpSoldier")} mood="happy" />
      <Bean x={1590} y={1050} scale={1.1} facing={-1} {...C("tpWoman")} mood="happy" />
      <rect width={1920} height={1080} fill="url(#vig)" />
      <Caption text="JINTIAN · 11 JANUARY 1851" />
    </svg>
  </AbsoluteFill>
);

// 4. Tianjing, August 1856: Yang, speaking as God the Father, demands "Ten Thousand Years"
export const TpScene4: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Defs />
      <rect width={1920} height={1080} fill="#5a1d1a" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#vig)" />
      {/* lattice back wall */}
      <rect x={160} y={140} width={1600} height={640} fill="#8a2a22" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 15 }, (_, i) => (
        <line key={`v${i}`} x1={160 + i * 114} y1={140} x2={160 + i * 114} y2={780} stroke="#6a1d17" strokeWidth={6} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <line key={`h${i}`} x1={160} y1={140 + i * 128} x2={1760} y2={140 + i * 128} stroke="#6a1d17" strokeWidth={6} />
      ))}
      {/* pillars */}
      {[110, 1810].map((px) => (
        <g key={px} stroke={INK} strokeWidth={5}>
          <rect x={px - 50} y={0} width={100} height={880} fill={P.crimson} />
          <rect x={px - 50} y={0} width={30} height={880} fill="#fff" opacity={0.12} stroke="none" />
          <rect x={px - 64} y={840} width={128} height={50} fill="#c9a24a" />
        </g>
      ))}
      <path d="M 0 0 L 1920 0 L 1920 90 Q 960 150 0 90 Z" fill="#2d3a4e" stroke={INK} strokeWidth={5} />
      <rect x={0} y={780} width={1920} height={300} fill="#3a2a22" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={i * 260} y1={780} x2={i * 260 - 200} y2={1080} stroke="#2a1d17" strokeWidth={4} />
      ))}
      {/* the two titles on banners */}
      {[[560, "萬歲", "TEN THOUSAND YEARS"], [1360, "九千歲", "NINE THOUSAND YEARS"]].map(([bx, ch, en]) => (
        <g key={String(bx)}>
          <rect x={Number(bx) - 150} y={130} width={300} height={260} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} />
          {Array.from(String(ch)).map((c, k, a) => (
            <text key={k} x={Number(bx)} y={(a.length > 2 ? 205 : 225) + k * (a.length > 2 ? 58 : 82)} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={a.length > 2 ? 54 : 74} fill={P.crimsonDeep}>
              {c}
            </text>
          ))}
          <text x={Number(bx)} y={372} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={21} fill={P.crimsonDeep}>
            {en}
          </text>
        </g>
      ))}
      <circle cx={1360} cy={640} r={320} fill="url(#glow)" opacity={0.75} />
      <Shadow x={560} y={1010} s={1.4} />
      <Shadow x={1360} y={1010} s={1.4} />
      <Bean x={560} y={1010} scale={1.15} {...C("hongKing")} holdL="none" holdR="none" leftArm={14} rightArm={14} mood="worried" look={1} />
      <Bean x={1360} y={1010} scale={1.15} facing={-1} {...C("yang")} rightArm={150} mood="angry" />
      <Caption text="TIANJING · AUGUST 1856" />
    </svg>
  </AbsoluteFill>
);
