// 16 Baltic Fleet — the places: decks, the bridge, Politovsky's cabin, the wireless room, Madagascar, Port Arthur,
// St Petersburg, Portsmouth, Hull. Same flat style as the ships (thick ink outlines, bright flat colours).
import React from "react";
import { P } from "../../branding/art";
import { INK } from "./ships";

const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** a ship's wooden deck seen from the side/front, top edge at y */
export const Deck: React.FC<{ y?: number; c?: string; coal?: number }> = ({ y = 860, c = "#c99a5e", coal = 0 }) => (
  <g {...S}>
    <rect x={-60} y={y} width={2040} height={1200 - y} fill={c} />
    {Array.from({ length: 8 }, (_, i) => (
      <line key={i} x1={-60} y1={y + 26 + i * (24 + i * 6)} x2={1980} y2={y + 26 + i * (24 + i * 6)} stroke="#a47a44" strokeWidth={3} />
    ))}
    {coal > 0 && <rect x={-60} y={y} width={2040} height={1200 - y} fill="#1e1c20" opacity={0.55 * coal} stroke="none" />}
  </g>
);

/** ship's rail across the frame (stanchions + two lines) with its foot at y */
export const Rail: React.FC<{ y?: number; x0?: number; x1?: number; c?: string }> = ({ y = 860, x0 = -60, x1 = 1980, c = "#fbfaf6" }) => (
  <g {...S} strokeWidth={4}>
    <line x1={x0} y1={y - 90} x2={x1} y2={y - 90} stroke={c} strokeWidth={9} />
    <line x1={x0} y1={y - 90} x2={x1} y2={y - 90} strokeWidth={3} />
    <line x1={x0} y1={y - 45} x2={x1} y2={y - 45} strokeWidth={4} />
    {Array.from({ length: Math.ceil((x1 - x0) / 120) + 1 }, (_, i) => <line key={i} x1={x0 + i * 120} y1={y} x2={x0 + i * 120} y2={y - 94} strokeWidth={6} />)}
  </g>
);

/** the bridge of a warship at night: canvas dodger, binnacle, the telegraph, a searchlight platform */
export const Bridge: React.FC<{ night?: boolean; y?: number }> = ({ night = true, y = 950 }) => (
  <g {...S}>
    <rect x={-60} y={y} width={2040} height={300} fill={night ? "#3a3026" : "#b88a52"} />
    <rect x={-60} y={y - 130} width={2040} height={130} fill={night ? "#4a4a52" : "#e9e2cf"} />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={i * 130} y1={y - 130} x2={i * 130} y2={y} stroke={night ? "#2a2a30" : "#c9c2b0"} strokeWidth={3} />)}
    <line x1={-60} y1={y - 130} x2={1980} y2={y - 130} strokeWidth={8} />
    {/* binnacle */}
    <g transform={`translate(1420 ${y})`}>
      <rect x={-40} y={-210} width={80} height={210} rx={10} fill="#8a6a3a" />
      <path d="M -56 -210 Q 0 -290 56 -210 Z" fill="#c9a24a" />
      <circle cx={0} cy={-236} r={20} fill="#ffe9a8" strokeWidth={3} />
    </g>
    {/* engine telegraph */}
    <g transform={`translate(560 ${y})`}>
      <rect x={-12} y={-190} width={24} height={190} fill="#c9a24a" />
      <circle cx={0} cy={-210} r={44} fill="#e9e2cf" />
      <line x1={0} y1={-210} x2={26} y2={-238} strokeWidth={6} />
    </g>
  </g>
);

/** Politovsky's cabin: panelled wall, a porthole (sea outside), a bunk, his wife's portrait. Draw <Cabin/>, then the
 *  figure, then <CabinDesk/> in front so he really sits at the desk. */
export const Cabin: React.FC<{ sec?: number; heat?: number; night?: boolean; port?: [number, number] }> = ({ sec = 0, heat = 0, night = false, port = [1230, 420] }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={1200} fill={heat > 0 ? "#d9b07c" : "#c99a66"} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={40 + i * 220} y={170} width={180} height={560} rx={8} fill="none" stroke="#9a6c3e" strokeWidth={4} />)}
    {/* porthole */}
    <g transform={`translate(${port[0]} ${port[1]})`}>
      <circle r={140} fill="#d8ad48" />
      <circle r={112} fill={night ? "#14234a" : "#7cc6f4"} />
      <path d={`M -111 ${14 + 6 * Math.sin(sec * 2)} Q 0 ${-6 + 8 * Math.sin(sec * 2 + 1)} 111 ${14 + 6 * Math.sin(sec * 2 + 2)} A 112 112 0 0 1 -111 14 Z`} fill={night ? "#0a1430" : "#2f7fc1"} stroke="#cfeefd" strokeWidth={5} />
      <circle r={112} fill="none" />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={Math.cos((i / 8) * Math.PI * 2) * 126} cy={Math.sin((i / 8) * Math.PI * 2) * 126} r={7} fill="#8a6a2a" strokeWidth={2.5} />)}
    </g>
    {/* his wife's portrait */}
    <g transform="translate(330 420)">
      <rect x={-66} y={-84} width={132} height={168} rx={6} fill="#d8ad48" />
      <rect x={-48} y={-66} width={96} height={132} fill="#f3e6c8" strokeWidth={3} />
      <path d="M -36 66 Q -34 16 0 14 Q 34 16 36 66 Z" fill="#7a4a8a" strokeWidth={3} />
      <circle cx={0} cy={-12} r={26} fill="#fdfcf8" strokeWidth={3} />
      <path d="M -26 -8 Q -30 -42 0 -42 Q 30 -42 26 -8 Q 14 -28 0 -28 Q -14 -28 -26 -8 Z" fill="#5a3a22" strokeWidth={3} />
      <circle cx={0} cy={-46} r={10} fill="#5a3a22" strokeWidth={3} />
      {[-9, 9].map((k) => <circle key={k} cx={k} cy={-10} r={3} fill={INK} stroke="none" />)}
    </g>
    <rect x={-60} y={930} width={2040} height={300} fill="#7a5230" />
    {/* bunk */}
    <g>
      <rect x={1480} y={700} width={390} height={250} rx={10} fill="#8a5a34" />
      <rect x={1496} y={640} width={358} height={84} rx={22} fill="#fbfaf6" />
      <path d="M 1610 640 L 1832 640 Q 1854 640 1854 662 L 1854 724 L 1600 724 Q 1590 680 1610 640 Z" fill="#2f5fae" />
      <line x1={1510} y1={820} x2={1840} y2={820} stroke="#6a4224" strokeWidth={5} />
    </g>
    {heat > 0 && <rect x={-60} y={-60} width={2040} height={1200} fill="#ff8a2a" opacity={0.12 * heat} stroke="none" />}
  </g>
);

/** the desk in front of him: top at y = 760, the letter under his right hand (x ≈ 960) */
export const CabinDesk: React.FC<{ sec?: number }> = ({ sec = 0 }) => (
  <g {...S}>
    <defs>
      <radialGradient id="bfLamp">
        <stop offset="0" stopColor="#ffd77a" stopOpacity={0.6} />
        <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={500} cy={690} r={190 + 8 * Math.sin(sec * 3)} fill="url(#bfLamp)" stroke="none" />
    <rect x={400} y={796} width={800} height={250} fill="#8a5a34" />
    {[0, 1, 2].map((k) => (
      <g key={k}>
        <rect x={430 + k * 256} y={830} width={228} height={180} rx={8} fill="#9a6a40" strokeWidth={4} />
        <circle cx={544 + k * 256} cy={920} r={10} fill="#d8ad48" strokeWidth={3} />
      </g>
    ))}
    <path d="M 400 740 L 1200 740 L 1240 800 L 360 800 Z" fill="#b07a48" />
    <path d="M 850 742 L 1030 742 L 1050 790 L 846 790 Z" fill="#fbfaf6" strokeWidth={3} />
    {[759, 769, 779].map((yy) => <line key={yy} x1={866} y1={yy} x2={yy === 779 ? 930 : 1016} y2={yy} stroke="#5a6aa0" strokeWidth={3} />)}
    <g transform="translate(500 770)">
      <rect x={-34} y={-30} width={68} height={30} rx={8} fill="#d8ad48" />
      <path d="M -22 -30 Q -38 -96 -14 -138 L 14 -138 Q 38 -96 22 -30 Z" fill="#fff4cc" opacity={0.92} />
      <path d="M -8 -34 Q -12 -66 0 -88 Q 12 -66 8 -34 Z" fill="#ffb02e" strokeWidth={3} />
    </g>
    <g transform="translate(1130 776)">
      <path d="M -26 0 L -20 -34 L 20 -34 L 26 0 Z" fill="#24314f" />
      <rect x={-13} y={-46} width={26} height={12} rx={3} fill="#24314f" strokeWidth={3} />
    </g>
  </g>
);

/** the wireless cabin of Shinano Maru. Draw <RadioRoom/>, then the figures, then <RadioBench/> (key at x ≈ 730, set at right) */
export const RadioRoom: React.FC<{ sec?: number }> = ({ sec = 0 }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4f6a80" />
    {Array.from({ length: 11 }, (_, i) => (
      <g key={i}>
        <line x1={i * 190} y1={-60} x2={i * 190} y2={1140} stroke="#41586c" strokeWidth={5} />
        {[240, 460, 680].map((yy) => <circle key={yy} cx={i * 190 + 18} cy={yy} r={5} fill="#41586c" stroke="none" />)}
      </g>
    ))}
    {/* the hanging lamp */}
    <line x1={960} y1={-60} x2={960} y2={210} strokeWidth={5} />
    <path d="M 890 270 Q 900 206 960 204 Q 1020 206 1030 270 Z" fill="#3a9a5a" />
    <circle cx={960} cy={276} r={24} fill="#ffe9a8" strokeWidth={3} />
    <path d="M 900 276 L 560 1140 L 1360 1140 L 1020 276 Z" fill="#ffe9a8" opacity={0.13 + 0.01 * Math.sin(sec * 3)} stroke="none" />
    {/* clock: 4:45 */}
    <g transform="translate(330 390)">
      <circle r={76} fill="#d8ad48" />
      <circle r={60} fill="#fbfaf6" strokeWidth={3} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={Math.sin((i / 6) * Math.PI) * 48} y1={-Math.cos((i / 6) * Math.PI) * 48} x2={Math.sin((i / 6) * Math.PI) * 56} y2={-Math.cos((i / 6) * Math.PI) * 56} strokeWidth={3} />)}
      <line x1={0} y1={0} x2={Math.sin((4.75 / 6) * Math.PI) * 30} y2={-Math.cos((4.75 / 6) * Math.PI) * 30} strokeWidth={7} />
      <line x1={0} y1={0} x2={-46} y2={0} strokeWidth={5} />
    </g>
  </g>
);

export const RadioBench: React.FC<{ sec?: number; spark?: number }> = ({ sec = 0, spark = 0 }) => (
  <g {...S}>
    <rect x={-60} y={840} width={2040} height={330} fill="#6e4a2a" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 380} y={880} width={330} height={150} rx={10} fill="#80572f" strokeWidth={4} />)}
    <rect x={-60} y={790} width={2040} height={54} fill="#a8733f" />
    {/* the set */}
    <g transform="translate(1540 790)">
      <rect x={-270} y={-330} width={540} height={330} rx={14} fill="#a86f38" />
      {[-180, -60, 60, 180].map((k) => (
        <g key={k}>
          <circle cx={k} cy={-240} r={42} fill="#fbfaf6" />
          <line x1={k} y1={-226} x2={k + 18 + (spark > 0 ? 8 * Math.sin(sec * 20 + k) : 0)} y2={-266} stroke="#c8202a" strokeWidth={5} />
        </g>
      ))}
      <rect x={-220} y={-160} width={440} height={120} rx={8} fill="#2a2a30" />
      {[-165, -65, 35, 135].map((k) => (
        <g key={k}>
          <rect x={k - 8} y={-136} width={60} height={72} rx={6} fill="#d8883a" strokeWidth={3} />
          {[-122, -108, -94, -80].map((yy) => <line key={yy} x1={k - 8} y1={yy} x2={k + 52} y2={yy} stroke="#8a4a1e" strokeWidth={3} />)}
        </g>
      ))}
      {/* spark gap on top */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <line x1={k * 76} y1={-330} x2={k * 76} y2={-378} strokeWidth={8} />
          <line x1={k * 90} y1={-378} x2={k * 30} y2={-378} stroke={INK} strokeWidth={9} />
          <circle cx={k * 26} cy={-378} r={14} fill="#d8ad48" />
        </g>
      ))}
      {spark > 0 && <circle cx={0} cy={-378} r={58} fill="#bfe6ff" opacity={0.4 * spark} stroke="none" />}
      {spark > 0 && <path d={`M -14 -378 L -6 ${-394 + 6 * Math.sin(sec * 40)} L 2 -368 L 14 -378`} fill="none" stroke="#fff" strokeWidth={7} />}
    </g>
    {/* the key */}
    <g transform="translate(730 790)">
      <rect x={-100} y={-22} width={190} height={22} rx={6} fill="#5a3a20" />
      <rect x={-10} y={-44} width={20} height={24} fill="#8e99a5" strokeWidth={3} />
      <line x1={-74} y1={-42 + (spark > 0 ? 6 * Math.max(0, Math.sin(sec * 18)) : 0)} x2={72} y2={-42} stroke="#d8ad48" strokeWidth={12} />
      <circle cx={-76} cy={-50} r={17} fill="#1e1c20" />
    </g>
    {/* message pad */}
    <path d="M 380 786 L 404 752 L 556 752 L 548 786 Z" fill="#fbfaf6" strokeWidth={3} />
    {[762, 773].map((yy) => <line key={yy} x1={420} y1={yy} x2={534} y2={yy} stroke="#5a6aa0" strokeWidth={3} />)}
  </g>
);

/** tropical island + palms on the horizon (Nosy Be / Madagascar); y = waterline */
export const Island: React.FC<{ x: number; y: number; s?: number; town?: boolean; sec?: number }> = ({ x, y, s = 1, town = false, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -520 0 Q -400 -240 -180 -260 Q 0 -360 200 -240 Q 420 -200 540 0 Z" fill="#3f9a5a" />
    <path d="M -300 0 Q -200 -140 -60 -150 Q 80 -190 220 -120 Q 320 -80 380 0 Z" fill="#5fbf6a" />
    {[-380, -250, 300, 420].map((px, i) => (
      <g key={px} transform={`translate(${px} 0) rotate(${Math.sin(sec + i) * 3})`}>
        <path d="M 0 0 Q 10 -80 6 -160" fill="none" stroke="#7a5a2a" strokeWidth={10} />
        {[-60, -20, 20, 60, 100].map((a) => <path key={a} d={`M 6 -160 Q ${6 + Math.cos(((a - 90) * Math.PI) / 180) * 50} ${-160 - 30} ${6 + Math.cos(((a - 90) * Math.PI) / 180) * 100} ${-160 + Math.abs(a) * 0.5 - 10}`} fill="none" stroke="#2f8a3a" strokeWidth={14} />)}
      </g>
    ))}
    {town &&
      [-120, -40, 40, 120].map((h, i) => (
        <g key={h}>
          <rect x={h - 34} y={-60 - (i % 2) * 14} width={68} height={60 + (i % 2) * 14} fill={i % 2 ? "#f2e6c8" : "#e9b87a"} />
          <path d={`M ${h - 42} ${-60 - (i % 2) * 14} L ${h} ${-100 - (i % 2) * 14} L ${h + 42} ${-60 - (i % 2) * 14} Z`} fill="#c8602a" />
        </g>
      ))}
  </g>
);

/** brown hills + forts behind a harbour (Port Arthur); y = waterline */
export const HarbourHills: React.FC<{ y?: number; night?: boolean; fort?: boolean }> = ({ y = 600, night = false, fort = true }) => (
  <g {...S}>
    {/* forts first: their feet are buried in the hills in front */}
    {fort &&
      ([[470, 246], [1200, 326]] as const).map(([fx, top]) => (
        <g key={fx}>
          <path d={`M ${fx - 96} ${y - top + 60} L ${fx - 84} ${y - top - 40} L ${fx + 84} ${y - top - 40} L ${fx + 96} ${y - top + 60} Z`} fill={night ? "#4a4a5c" : "#d8c49a"} />
          {[-60, -20, 20, 60].map((k) => <rect key={k} x={fx + k - 13} y={y - top - 60} width={26} height={22} fill={night ? "#4a4a5c" : "#d8c49a"} strokeWidth={4} />)}
          <rect x={fx - 10} y={y - top - 24} width={20} height={16} fill={night ? "#ffd77a" : "#3a2a1c"} strokeWidth={3} />
        </g>
      ))}
    <path d={`M -60 ${y} L -60 ${y - 160} Q 200 ${y - 330} 420 ${y - 220} Q 640 ${y - 380} 900 ${y - 240} Q 1200 ${y - 420} 1500 ${y - 250} Q 1760 ${y - 330} 1980 ${y - 180} L 1980 ${y} Z`} fill={night ? "#2e2e42" : "#b89a6a"} />
    <path d={`M -60 ${y} Q 300 ${y - 120} 700 ${y - 80} Q 1100 ${y - 140} 1500 ${y - 70} Q 1800 ${y - 110} 1980 ${y - 40} L 1980 ${y} Z`} fill={night ? "#20202e" : "#9a7a4a"} />
  </g>
);

/** the Winter Palace in snow (Bloody Sunday). Brick-red: repainted 1901 under Nicholas II, green only after 1945. y = its foot */
export const WinterPalace: React.FC<{ y?: number; sec?: number }> = ({ y = 760, sec = 0 }) => (
  <g {...S}>
    <defs>
      <linearGradient id="bfWinter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fb4d4" />
        <stop offset="1" stopColor="#e6eef5" />
      </linearGradient>
    </defs>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill="url(#bfWinter)" stroke="none" />
    {/* the long wings */}
    <rect x={-60} y={y - 380} width={2040} height={380} fill="#b4543e" />
    {Array.from({ length: 22 }, (_, i) => (
      <g key={i} strokeWidth={3}>
        <rect x={-44 + i * 92} y={y - 366} width={16} height={366} fill="#c9705a" />
        <rect x={-6 + i * 92} y={y - 324} width={44} height={86} rx={20} fill="#3a4f63" />
        <rect x={-6 + i * 92} y={y - 176} width={44} height={96} rx={4} fill="#3a4f63" />
      </g>
    ))}
    <rect x={-60} y={y - 400} width={2040} height={26} fill="#c9705a" />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-36 + i * 92 - 9} ${y - 400} L ${-36 + i * 92 - 7} ${y - 436} Q ${-36 + i * 92} ${y - 452} ${-36 + i * 92 + 7} ${y - 436} L ${-36 + i * 92 + 9} ${y - 400} Z`} fill="#8a6a4a" strokeWidth={3} />)}
    {/* the central block over the three gates */}
    <rect x={700} y={y - 430} width={520} height={430} fill="#b4543e" />
    <path d={`M 690 ${y - 430} L 960 ${y - 510} L 1230 ${y - 430} Z`} fill="#c9705a" />
    {[790, 960, 1130].map((gx) => (
      <g key={gx}>
        <path d={`M ${gx - 50} ${y} L ${gx - 50} ${y - 130} Q ${gx} ${y - 196} ${gx + 50} ${y - 130} L ${gx + 50} ${y} Z`} fill="#3a2a22" />
        <rect x={gx - 30} y={y - 360} width={60} height={110} rx={28} fill="#3a4f63" strokeWidth={3} />
      </g>
    ))}
    {[716, 864, 1032, 1180].map((px) => <rect key={px} x={px} y={y - 420} width={24} height={420} fill="#c9705a" strokeWidth={3} />)}
    <rect x={-60} y={y} width={2040} height={1200 - y} fill="#eef3f8" />
    {[0, 1, 2].map((k) => <path key={k} d={`M ${-60 + k * 200} ${y + 70 + k * 90} Q 700 ${y + 50 + k * 90} 1980 ${y + 80 + k * 90}`} fill="none" stroke="#d3dee9" strokeWidth={6} />)}
  </g>
);
/** falling snow, drawn in front of everything */
export const Snow: React.FC<{ sec?: number }> = ({ sec = 0 }) => (
  <g>{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 211 + sec * 30) % 1980} cy={(i * 97 + sec * 60) % 1080} r={4 + (i % 3)} fill="#fff" opacity={0.85} />)}</g>
);

/** the peace conference at the Portsmouth navy yard (1905). Draw <PeaceRoom/>, the delegates, then <PeaceTable/> in front (top at y = 800) */
export const PeaceRoom: React.FC = () => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#f1e4c4" />
    {[250, 720, 1200, 1670].map((wx) => (
      <g key={wx}>
        <rect x={wx - 120} y={190} width={240} height={420} rx={6} fill="#fbfaf6" />
        <rect x={wx - 102} y={208} width={204} height={384} fill="#a9d6f2" strokeWidth={4} />
        <line x1={wx} y1={208} x2={wx} y2={592} strokeWidth={5} />
        <line x1={wx - 102} y1={400} x2={wx + 102} y2={400} strokeWidth={5} />
        <path d={`M ${wx - 150} 180 L ${wx - 60} 180 Q ${wx - 76} 420 ${wx - 150} 610 Z M ${wx + 150} 180 L ${wx + 60} 180 Q ${wx + 76} 420 ${wx + 150} 610 Z`} fill="#3f7a52" strokeWidth={4} />
      </g>
    ))}
    <rect x={-60} y={660} width={2040} height={560} fill="#9a6440" />
    <rect x={-60} y={644} width={2040} height={22} fill="#fbfaf6" />
  </g>
);
export const PeaceTable: React.FC<{ signed?: boolean }> = ({ signed = true }) => (
  <g {...S}>
    <path d="M 160 846 L 1760 846 L 1740 1100 L 180 1100 Z" fill="#2f7a4a" />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${230 + i * 121} 850 Q ${222 + i * 121} 970 ${232 + i * 121} 1100`} fill="none" stroke="#256340" strokeWidth={5} />)}
    <path d="M 220 780 L 1700 780 L 1780 850 L 140 850 Z" fill="#3f9a5e" />
    {[560, 1230].map((px) => (
      <g key={px}>
        <path d={`M ${px} 836 L ${px + 14} 794 L ${px + 164} 794 L ${px + 170} 836 Z`} fill="#fbfaf6" strokeWidth={3} />
        {[804, 814, 824].map((yy) => <line key={yy} x1={px + 24} y1={yy} x2={px + 146} y2={yy} stroke="#6a6a7a" strokeWidth={3} />)}
        {signed && <circle cx={px + 142} cy={824} r={10} fill={P.crimson} strokeWidth={3} />}
      </g>
    ))}
    {/* inkstand */}
    <rect x={910} y={796} width={100} height={26} rx={6} fill="#d8ad48" />
    {[934, 986].map((k) => <rect key={k} x={k - 14} y={774} width={28} height={26} rx={5} fill="#24314f" strokeWidth={4} />)}
  </g>
);

/** Hessle Road, Hull: terraced houses + the plinth of the fishermen's memorial (1906). Plinth top at y − 170; the
 *  inscription is left blank (the exact words are not verified). */
export const HullStreet: React.FC<{ y?: number; statue?: boolean }> = ({ y = 860, statue = true }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill="#c3d6e6" />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = -20 + i * 330;
      const c = i % 2 ? "#b86a50" : "#cb8060";
      return (
        <g key={i}>
          <rect x={x + 226} y={y - 520} width={50} height={110} fill={c} />
          {[0, 1].map((k) => <rect key={k} x={x + 230 + k * 24} y={y - 544} width={18} height={26} fill="#d8a05a" strokeWidth={3} />)}
          <path d={`M ${x - 8} ${y - 380} L ${x + 24} ${y - 470} L ${x + 306} ${y - 470} L ${x + 338} ${y - 380} Z`} fill="#5a6470" />
          <rect x={x} y={y - 380} width={330} height={380} fill={c} />
          {[46, 206].map((k) => (
            <g key={k}>
              <rect x={x + k} y={y - 334} width={78} height={100} fill="#fbfaf6" strokeWidth={4} />
              <rect x={x + k + 10} y={y - 324} width={58} height={80} fill="#6f97b4" strokeWidth={3} />
            </g>
          ))}
          <rect x={x + 46} y={y - 172} width={100} height={110} fill="#fbfaf6" strokeWidth={4} />
          <rect x={x + 56} y={y - 162} width={80} height={90} fill="#6f97b4" strokeWidth={3} />
          <rect x={x + 212} y={y - 176} width={78} height={176} fill={i % 3 === 0 ? "#2f5fae" : i % 3 === 1 ? "#3a7a4a" : "#8a2f2a"} strokeWidth={4} />
          <circle cx={x + 276} cy={y - 90} r={6} fill="#d8ad48" strokeWidth={2.5} />
        </g>
      );
    })}
    <rect x={-60} y={y} width={2040} height={40} fill="#d3cdc2" />
    <rect x={-60} y={y + 40} width={2040} height={1200 - y} fill="#a29c94" />
    {statue && (
      <g transform={`translate(960 ${y + 110})`}>
        <rect x={-210} y={-34} width={420} height={40} rx={4} fill="#c9c2b0" />
        <path d="M -140 -34 L -118 -250 L 118 -250 L 140 -34 Z" fill="#ddd6c6" />
        <rect x={-138} y={-280} width={276} height={34} rx={4} fill="#c9c2b0" />
        <rect x={-84} y={-190} width={168} height={100} rx={4} fill="#c9c2b0" strokeWidth={4} />
      </g>
    )}
  </g>
);
