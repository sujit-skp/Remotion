// 001 Cuba — the places. Each set fills 1920 × 1080; the ground line is at y ≈ 880 unless noted.
import React from "react";
import { NUM, TITLE } from "../../kit/ui";
import { Cloth, Flag, INK, S } from "./props";

const R = (n: number) => { const v = Math.sin(n * 91.7) * 43758.5; return v - Math.floor(v); };
const Sky: React.FC<{ a: string; b: string; id: string }> = ({ a, b, id }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect x={-60} y={-60} width={2040} height={1200} fill={`url(#${id})`} /></g>
);
export const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 0.95 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="#fff" d="M -110 20 Q -130 -20 -80 -26 Q -64 -72 -10 -58 Q 26 -90 62 -50 Q 122 -50 112 0 Q 116 20 92 20 Z" />
);
export const Water: React.FC<{ y: number; c?: string; l?: string; h?: number }> = ({ y, c = "#1fa3b8", l = "#8fe0e6", h = 1200 }) => (
  <g><rect x={-60} y={y} width={2040} height={h} fill={c} />{Array.from({ length: 26 }, (_, i) => { const x = R(i) * 1900; const q = y + 26 + R(i + 40) * Math.min(h - 40, 300); return <path key={i} d={`M ${x} ${q} q 22 -9 44 0 t 44 0`} fill="none" stroke={l} strokeWidth={5} strokeLinecap="round" />; })}</g>
);
export const Palm: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3fa35a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -14 0 Q -4 -150 6 -290 L 26 -290 Q 20 -150 20 0 Z" fill="#a9825a" />
    {[-50, -100, -150, -200, -250].map((q) => <path key={q} d={`M -8 ${q} q 14 8 28 0`} fill="none" strokeWidth={3} />)}
    {[-165, -130, -95, -60, -20, 15].map((a) => <path key={a} transform={`translate(16 -290) rotate(${a})`} d="M 0 0 Q 70 -44 156 14 Q 76 -8 0 10 Z" fill={c} strokeWidth={4} />)}
  </g>
);
const PASTEL = ["#f6a57a", "#f9d56e", "#7fcfc0", "#f08c9a", "#8fbce6", "#f4e3c1"];
/** one old Havana house front with arches and balconies */
export const House: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; lit?: number; dark?: boolean }> = ({ x, y, w = 210, h = 420, c = PASTEL[0], lit = 0, dark }) => {
  const win = (on: boolean) => (on ? "#ffe28a" : dark ? "#1b2233" : "#35607a");
  const floors = Math.floor((h - 150) / 120);
  return (
    <g transform={`translate(${x} ${y})`} {...S}>
      <rect y={-h} width={w} height={h} fill={c} />
      <rect x={-8} y={-h - 16} width={w + 16} height={26} fill={dark ? "#4a5266" : "#fff4dc"} />
      {[0.27, 0.73].map((k) => <path key={k} d={`M ${w * k - 36} 0 L ${w * k - 36} -80 Q ${w * k} -128 ${w * k + 36} -80 L ${w * k + 36} 0 Z`} fill={dark ? "#141a28" : "#5a3f33"} strokeWidth={4} />)}
      {Array.from({ length: floors }, (_, f) => (
        <g key={f}>
          {[0.27, 0.73].map((k, i) => <rect key={k} x={w * k - 24} y={-h + 34 + f * 120} width={48} height={74} fill={win(R(x + f * 3 + i) < lit)} strokeWidth={4} />)}
          <path d={`M 10 ${-h + 110 + f * 120} H ${w - 10} M 10 ${-h + 84 + f * 120} H ${w - 10}`} strokeWidth={4} fill="none" />
          {Array.from({ length: 9 }, (_, i) => <line key={i} x1={14 + (i * (w - 28)) / 8} y1={-h + 84 + f * 120} x2={14 + (i * (w - 28)) / 8} y2={-h + 110 + f * 120} strokeWidth={2.5} />)}
        </g>
      ))}
    </g>
  );
};
export const Row: React.FC<{ y: number; dark?: boolean; lit?: number; x0?: number; n?: number }> = ({ y, dark, lit = 0, x0 = -40, n = 10 }) => (
  <g>{Array.from({ length: n }, (_, i) => <House key={i} x={x0 + i * 214} y={y} h={390 + (i % 3) * 60} c={dark ? ["#2f3a55", "#364263", "#2a344c"][i % 3] : PASTEL[i % 6]} dark={dark} lit={lit} />)}</g>
);
/** a 1950s American car, still running */
export const Car: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e2574a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -210 -30 Q -214 -84 -150 -88 L -92 -92 Q -60 -146 0 -146 L 40 -146 Q 82 -142 108 -90 L 190 -84 Q 216 -72 212 -30 Z" fill={c} />
    <path d="M -72 -92 Q -46 -130 -4 -130 L -4 -92 Z M 12 -130 L 40 -130 Q 66 -126 84 -92 L 12 -92 Z" fill="#cfeefa" strokeWidth={4} />
    <path d="M -206 -58 L 208 -56" stroke="#fbfaf6" strokeWidth={9} />
    <path d="M -210 -66 L -234 -104 L -168 -88 Z" fill={c} />
    {[-126, 128].map((q) => <g key={q}><circle cx={q} cy={-26} r={36} fill="#2a2a30" /><circle cx={q} cy={-26} r={16} fill="#e9e4da" strokeWidth={4} /></g>)}
    <circle cx={204} cy={-62} r={11} fill="#ffe9a8" strokeWidth={3} />
  </g>
);

// ------------------------------------------------------------------ sets
/** Havana's sea wall by day, the dome behind the houses */
export const Malecon: React.FC = () => (
  <g>
    <Sky id="cuMal" a="#58c4ee" b="#d9f4fb" /><Cloud x={330} y={170} s={1.3} /><Cloud x={1460} y={130} />
    <g transform="translate(1290 330) scale(1.25)" {...S}><rect x={-130} y={-60} width={260} height={260} fill="#fff4dc" /><path d="M -96 -60 Q -96 -180 0 -190 Q 96 -180 96 -60 Z" fill="#f0c25a" /><rect x={-18} y={-226} width={36} height={40} fill="#fff4dc" /><path d="M 0 -262 L 14 -226 L -14 -226 Z" fill="#f0c25a" /></g>
    <Row y={760} />
    <rect x={-60} y={760} width={2040} height={130} fill="#8d8f96" {...S} /><path d="M -40 824 H 1960" stroke="#f7e9b0" strokeWidth={7} strokeDasharray="60 46" />
    <Car x={520} y={866} s={1.05} /><Car x={1370} y={862} c="#4fb3c4" />
    <rect x={-60} y={884} width={2040} height={56} fill="#d8cdb8" {...S} /><Water y={940} />
  </g>
);
/** the port of Havana before dawn, four warehouses: `hit` = after the strike (smoke only, no gore) */
export const Port: React.FC<{ hit?: boolean }> = ({ hit }) => (
  <g>
    <Sky id={hit ? "cuPortH" : "cuPort"} a="#14204a" b={hit ? "#e0784a" : "#3f5c9a"} />
    {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={R(i) * 1920} cy={R(i + 90) * 330} r={2 + R(i + 7) * 2} fill="#fff" />)}
    {[180, 1500].map((x) => <g key={x} transform={`translate(${x} 790)`} {...S} strokeWidth={7}><path d="M 0 0 L 30 -400 L 60 0 M 8 -110 L 52 -110 M 18 -240 L 42 -240" fill="none" stroke="#e8a33a" strokeWidth={13} /><path d="M -90 -390 L 260 -420 L 260 -400 L -90 -370 Z" fill="#e8a33a" /><line x1={220} y1={-404} x2={220} y2={-240} strokeWidth={4} /></g>)}
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${330 + i * 300} 790)`} {...S}>
        <path d="M 0 0 L 0 -180 L 135 -244 L 270 -180 L 270 0 Z" fill={["#6f8fae", "#7d9ab6"][i % 2]} />
        <path d="M -12 -174 L 135 -248 L 282 -174" fill="none" strokeWidth={13} stroke="#3a4a63" />
        <rect x={70} y={-120} width={130} height={120} fill="#3a4a63" /><path d="M 70 -90 H 200 M 70 -60 H 200 M 70 -30 H 200" strokeWidth={3} />
        {!hit && <text x={135} y={-146} textAnchor="middle" fontFamily={NUM} fontSize={42} fill="#fff" stroke="none">{i + 1}</text>}
        {hit && <g stroke="none"><ellipse cx={135} cy={-210} rx={96} ry={56} fill="#ff9a3c" /><ellipse cx={135} cy={-206} rx={54} ry={34} fill="#ffe08a" />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={135 + j * 24 + 20 * R(i + j)} cy={-270 - j * 72} r={52 + j * 14} fill={["#4a4652", "#5a5662"][j % 2]} opacity={0.88 - j * 0.1} />)}</g>}
      </g>
    ))}
    <rect x={-60} y={790} width={2040} height={70} fill="#8a8f9c" {...S} /><Water y={860} c="#1f3f78" l={hit ? "#f2a56a" : "#6f93d0"} />
  </g>
);
/** the Guantánamo fence: Cuba on the left, the base on the right */
export const Fence: React.FC = () => (
  <g>
    <Sky id="cuF" a="#6cc7ea" b="#fdeec2" /><Cloud x={420} y={160} />
    <path d="M -60 700 Q 240 520 520 640 Q 800 540 1100 660 Q 1420 560 1980 690 L 1980 900 L -60 900 Z" fill="#9cb86a" {...S} />
    <rect x={-60} y={800} width={2040} height={400} fill="#e2c078" {...S} />
    <g transform="translate(1540 800)" {...S}><rect x={-190} y={-150} width={380} height={150} fill="#fbf3df" /><path d="M -214 -146 L 0 -230 L 214 -146 Z" fill="#c9563f" />{[-120, 0, 120].map((x) => <rect key={x} x={x - 26} y={-104} width={52} height={56} fill="#9fd4ee" strokeWidth={4} />)}</g>
    <Flag x={1010} y={800} k="us" h={108} pole={440} /><Flag x={120} y={800} k="cu" h={104} pole={380} />
    <g transform="translate(640 810)" {...S}><path d="M -70 0 L -44 -330 M 70 0 L 44 -330 M -60 -110 L 56 -200 M 60 -110 L -56 -200" strokeWidth={11} fill="none" stroke="#7a5636" /><rect x={-84} y={-440} width={168} height={116} fill="#b98a55" /><path d="M -108 -438 L 0 -510 L 108 -438 Z" fill="#7a5636" /><rect x={-54} y={-416} width={108} height={50} fill="#2f3a4a" strokeWidth={4} /></g>
    <g {...S} strokeWidth={4}>{Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 200 - 40} y1={930} x2={i * 200 - 40} y2={690} strokeWidth={13} />)}{Array.from({ length: 5 }, (_, i) => <line key={i} x1={-60} y1={720 + i * 46} x2={1980} y2={720 + i * 46} stroke="#59636f" />)}{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={i * 60 - 30} cy={690} r={19} fill="none" stroke="#59636f" />)}</g>
    {[250, 520, 900].map((x) => <g key={x} transform={`translate(${x} 1010)`} {...S}><path d="M -34 0 L 0 -62 L 34 0 Z" fill="#e2453a" /><text y={-10} textAnchor="middle" fontFamily={NUM} fontSize={32} fill="#fff" stroke="none">!</text></g>)}
  </g>
);
/** a casino on a 1950s night */
export const Casino: React.FC = () => (
  <g>
    <Sky id="cuCas" a="#2a1a5a" b="#b5418a" /><Row y={800} dark lit={0.7} />
    <g transform="translate(960 800)" {...S}>
      <rect x={-390} y={-560} width={780} height={560} fill="#f05a7a" /><rect x={-430} y={-600} width={860} height={130} rx={20} fill="#1f1a3a" />
      <text y={-508} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={82} fill="#ffe28a" stroke="none">CASINO</text>
      {Array.from({ length: 23 }, (_, i) => <circle key={i} cx={-410 + i * 37.3} cy={-586} r={8} fill={i % 2 ? "#ffe28a" : "#7ff0ff"} strokeWidth={2} />)}
      {[-270, -135, 135, 270].map((x) => <rect key={x} x={x - 40} y={-410} width={80} height={120} fill="#ffe28a" />)}
      <path d="M -120 0 L -120 -190 Q 0 -280 120 -190 L 120 0 Z" fill="#ffd36a" /><path d="M -220 -230 L 220 -230 L 260 -180 L -260 -180 Z" fill="#7ff0e0" />
    </g>
    <rect x={-60} y={800} width={2040} height={400} fill="#4a3a6a" {...S} /><Palm x={340} y={820} s={1.35} /><Palm x={1580} y={820} s={1.35} /><Car x={420} y={990} s={1.35} c="#7fd6e6" /><Car x={1500} y={990} s={1.35} c="#f9d56e" />
  </g>
);
/** the Bay of Pigs: swamp, beach, reef */
export const Beach: React.FC = () => (
  <g>
    <Sky id="cuB" a="#f7a65a" b="#fde6b0" /><circle cx={1420} cy={400} r={92} fill="#fff1b8" />
    <path d="M -60 560 Q 300 500 700 548 Q 1200 500 1980 556 L 1980 700 L -60 700 Z" fill="#4f8a5a" {...S} />{[130, 420, 760, 1120, 1690].map((x, i) => <Palm key={x} x={x} y={650} s={0.95 + (i % 2) * 0.25} />)}
    <path d="M -60 640 Q 900 600 1980 650 L 1980 780 Q 900 820 -60 770 Z" fill="#f7dfa0" {...S} /><path d="M -60 770 Q 900 820 1980 780 L 1980 1200 L -60 1200 Z" fill="#27a9bd" />
    {[[320, 900], [820, 950], [1330, 905], [1710, 965]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`} {...S} strokeWidth={4}><path d="M -76 20 Q -84 -30 -54 -40 Q -50 -10 -28 -14 Q -34 -64 -2 -66 Q 4 -20 26 -24 Q 30 -56 56 -40 Q 80 -10 74 20 Z" fill="#e8785a" /></g>)}
    <g transform="translate(1060 900) rotate(-7)" {...S}><path d="M -190 -56 L 170 -56 L 200 -84 L 200 30 L -170 30 Z" fill="#6f7a4a" /><rect x={-170} y={-122} width={86} height={66} fill="#828d5a" /></g>
  </g>
);
/** the Security Council horseshoe with an easel for the photographs */
export const Council: React.FC<{ board?: "missiles" | "none"; plates?: boolean }> = ({ board = "missiles", plates = true }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#2f5f8a" /><rect x={640} y={60} width={640} height={470} fill="#e8b84a" {...S} />
    <g transform="translate(960 290)" fill="none" stroke="#fff" strokeWidth={8}><circle r={120} />{[40, 80].map((r) => <circle key={r} r={r} strokeWidth={5} />)}<path d="M -120 0 H 120 M 0 -120 V 120 M -85 -85 L 85 85 M 85 -85 L -85 85" strokeWidth={5} /><path d="M -170 -50 Q -190 110 -30 170 M 170 -50 Q 190 110 30 170" strokeWidth={14} strokeLinecap="round" /></g>
    <rect x={-60} y={620} width={2040} height={600} fill="#2a4a6a" {...S} /><path d="M 300 1000 Q 300 690 960 690 Q 1620 690 1620 1000 L 1450 1000 Q 1450 800 960 800 Q 470 800 470 1000 Z" fill="#c98f52" {...S} />
    {plates && ["UNITED STATES", "CUBA", "SOVIET UNION"].map((t, i) => <g key={t} transform={`translate(${620 + i * 340} 742)`}><rect x={-116} y={-24} width={232} height={44} fill="#fffdf6" {...S} strokeWidth={4} /><text textAnchor="middle" y={9} fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>{t}</text></g>)}
    <g transform="translate(1735 640)" {...S}><path d="M -110 180 L 0 -270 L 110 180" fill="none" strokeWidth={11} stroke="#7a5636" /><rect x={-150} y={-240} width={300} height={230} fill="#fbfaf6" /><rect x={-132} y={-222} width={264} height={194} fill="#7c8a70" strokeWidth={3} />{board === "missiles" && [-70, 10, 80].map((x) => <path key={x} d={`M ${x - 20} -90 l 14 -60 l 26 0 l 14 60 Z`} fill="#c9cfb8" strokeWidth={3} />)}</g>
  </g>
);
/** a missile site in the palms, October 1962 */
export const MissileSite: React.FC = () => (
  <g>
    <Sky id="cuM" a="#57b7dd" b="#e4f6da" /><Cloud x={1500} y={150} s={1.2} />
    <path d="M -60 640 Q 380 480 820 620 Q 1300 500 1980 640 L 1980 900 L -60 900 Z" fill="#5fa662" {...S} /><rect x={-60} y={800} width={2040} height={400} fill="#cda86a" {...S} />
    {[110, 330, 1640, 1830].map((x) => <Palm key={x} x={x} y={820} s={1.2} />)}
    {[[560, -58], [1390, 0]].map(([x, a]) => <g key={x} transform={`translate(${x} 850)`} {...S}><rect x={-240} y={-74} width={430} height={50} fill="#5f7050" />{[-190, -120, 60, 130].map((q) => <circle key={q} cx={q} cy={-16} r={32} fill="#2a2a30" />)}<g transform={`translate(-170 -90) rotate(${a})`}><path d="M 0 -34 L 330 -34 Q 400 -28 440 0 Q 400 28 330 34 L 0 34 Z" fill="#dfe3d8" /><path d="M 330 -34 Q 400 -28 440 0 Q 400 28 330 34 Z" fill="#b8332a" /><path d="M 0 -34 L -40 -64 L -40 64 L 0 34 Z" fill="#94a088" /></g></g>)}
  </g>
);
/** rafters on the Straits of Florida, 1994 */
export const Raft: React.FC = () => (
  <g>
    <Sky id="cuR" a="#7fb8e6" b="#fde2c4" /><Cloud x={300} y={180} s={1.4} /><Cloud x={1380} y={230} s={1.1} /><Water y={560} c="#2a7fb0" l="#a8dcf0" h={640} />
    <g transform="translate(960 850) rotate(-3)" {...S}>{[-250, -90, 80, 240].map((x) => <ellipse key={x} cx={x} cy={16} rx={92} ry={40} fill="#2f3036" />)}<rect x={-350} y={-46} width={700} height={42} fill="#b98a55" />{[-230, -110, 10, 130, 250].map((x) => <line key={x} x1={x} y1={-46} x2={x} y2={-4} strokeWidth={4} />)}<line x1={-20} y1={-46} x2={-20} y2={-420} strokeWidth={13} /><path d="M -8 -410 Q 190 -300 210 -90 L -8 -90 Z" fill="#f4e3c1" /><path d="M 60 -240 h 56 v 56 h -56 Z" fill="#4fa3b8" strokeWidth={4} /></g>
  </g>
);
/** a Havana street in the blackout, 2026 */
export const Blackout: React.FC<{ lamp?: number }> = ({ lamp = 420 }) => (
  <g>
    <Sky id="cuBl" a="#0b1230" b="#28386a" />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={R(i + 3) * 1920} cy={R(i + 60) * 380} r={2 + R(i) * 2.4} fill="#fff" />)}
    <circle cx={1560} cy={150} r={58} fill="#fdf3cf" /><Row y={800} dark lit={0} /><rect x={-60} y={800} width={2040} height={400} fill="#2c3550" {...S} />
    <g {...S} transform={`translate(${lamp - 420} 0)`}><line x1={420} y1={800} x2={420} y2={300} strokeWidth={15} /><path d="M 420 320 Q 440 260 520 270" fill="none" strokeWidth={13} /><ellipse cx={536} cy={282} rx={42} ry={18} fill="#4a5266" /></g>
    <Car x={1360} y={960} s={1.25} c="#46567e" />
  </g>
);
/** warm lantern light in a dark street */
export const Glow: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 300 }) => (
  <g><defs><radialGradient id={`cuGl${x}`}><stop offset="0" stopColor="#ffd97a" stopOpacity={0.75} /><stop offset="1" stopColor="#ffd97a" stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#cuGl${x})`} /></g>
);
/** the embassy on the Malecón, 2015: flag going up */
export const Embassy: React.FC<{ street?: boolean; flag?: boolean }> = ({ street, flag = true }) => (
  <g>
    <Sky id="cuE" a="#4fb9ea" b="#def5fb" /><Cloud x={360} y={190} s={1.2} />
    <g transform="translate(1080 820)" {...S}><rect x={-440} y={-600} width={880} height={600} fill="#e4ded0" />{Array.from({ length: 6 }, (_, r) => Array.from({ length: 12 }, (_, c) => <rect key={`${r}-${c}`} x={-420 + c * 71} y={-580 + r * 84} width={58} height={66} fill="#6fa8c4" strokeWidth={3} />))}<rect x={-460} y={-70} width={920} height={70} fill="#c9c0ac" /></g>
    <rect x={-60} y={820} width={2040} height={90} fill="#cbbf9f" {...S} /><Water y={910} />{street && <rect x={-60} y={880} width={2040} height={320} fill="#b9b2a4" {...S} />}{flag ? <Flag x={420} y={830} k="us" h={150} pole={600} /> : <path d="M 420 830 V 230" {...S} strokeWidth={13} />}<Palm x={180} y={830} s={1.2} /><Palm x={1720} y={830} s={1.25} />
  </g>
);
/** Little Havana, Miami */
export const LittleHavana: React.FC = () => (
  <g>
    <Sky id="cuL" a="#ff9a6a" b="#ffe0a8" />
    {["CAFÉ", "DOMINÓ", "CIGARROS", "MÚSICA"].map((t, i) => <g key={t} transform={`translate(${-10 + i * 486} 800)`} {...S}><rect y={-440} width={476} height={440} fill={["#f9d56e", "#7fcfc0", "#f08c9a", "#8fbce6"][i]} /><rect x={40} y={-400} width={396} height={92} rx={12} fill="#fffdf6" /><text x={238} y={-336} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill="#b8332a" stroke="none">{t}</text><path d="M 24 -270 L 452 -270 L 476 -210 L 0 -210 Z" fill={i % 2 ? "#e2574a" : "#2f7a9a"} /><rect x={60} y={-180} width={210} height={130} fill="#cfeefa" /><rect x={312} y={-190} width={104} height={190} fill="#7a5636" /></g>)}
    <rect x={-60} y={800} width={2040} height={400} fill="#d9c4a2" {...S} />    <g><path d="M -20 190 Q 480 300 960 190 Q 1440 300 1940 190" fill="none" {...S} strokeWidth={4} />{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${60 + i * 190} ${222 + 26 * Math.abs(Math.sin(i * 1.24))})`}><Cloth k={i % 2 ? "us" : "cu"} h={52} /></g>)}</g>
  </g>
);
/** the drawer full of cheques, and the desk the Reason File lives on (desk top at y 700) */
export const Desk: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g><rect x={-60} y={-60} width={2040} height={1200} fill="#31566a" />{Array.from({ length: 5 }, (_, i) => <rect key={i} x={40 + i * 380} y={40} width={330} height={560} rx={8} fill="#3c6880" {...S} strokeWidth={4} />)}<rect x={-60} y={700} width={2040} height={500} fill="#a8693c" {...S} /><rect x={-60} y={700} width={2040} height={34} fill="#c4824e" {...S} />{children}</g>
);
/** the sugar harvest */
export const CaneField: React.FC = () => (
  <g>
    <Sky id="cuC" a="#62c1ea" b="#fbf3c8" /><Cloud x={1300} y={150} s={1.3} /><path d="M -60 600 Q 500 430 960 560 Q 1500 440 1980 590 L 1980 900 L -60 900 Z" fill="#7dbb62" {...S} />
    <g transform="translate(1500 640)" {...S}><rect x={-200} y={-170} width={400} height={170} fill="#f0d9a8" /><path d="M -224 -166 L 0 -260 L 224 -166 Z" fill="#c9563f" /><rect x={110} y={-400} width={62} height={230} fill="#b8573f" /><g stroke="none">{[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 36} cy={-440 - i * 40} r={36 + i * 10} fill="#e9e4da" opacity={0.85} />)}</g></g>
    <rect x={-60} y={800} width={2040} height={400} fill="#b9793f" {...S} />
    {Array.from({ length: 44 }, (_, i) => { const x = 10 + i * 24 + 6 * R(i); const h = 250 + 90 * R(i + 5); return <g key={i} transform={`translate(${x} 860)`} {...S} strokeWidth={4}><line y2={-h} stroke="#1d1712" strokeWidth={16} /><line y2={-h} stroke="#a9c94f" strokeWidth={9} /><path d={`M 0 ${-h} Q 40 ${-h - 60} 76 ${-h - 10} Q 38 ${-h - 28} 0 ${-h + 12} Q -40 ${-h - 40} -72 ${-h + 6} Q -34 ${-h - 74} 0 ${-h} Z`} fill="#6fae4a" /></g>; })}
  </g>
);
