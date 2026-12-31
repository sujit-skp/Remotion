// 001 Cuba — flags (one component for the whole film), the Reason File, the rent cheque, ships and aircraft.
import React from "react";
import { NUM, TITLE } from "../../kit/ui";

export const INK = "#1d1712";
export const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const star = (cx: number, cy: number, r: number, rot = 0) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = ((-90 + rot + i * 36) * Math.PI) / 180;
    const q = i % 2 ? r * 0.382 : r;
    return `${i ? "L" : "M"} ${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`;
  }).join(" ") + " Z";

export type FlagKey = "us" | "us45" | "us48" | "cu" | "es" | "su" | "ve";
const RATIO: Record<FlagKey, number> = { us: 1.9, us45: 1.9, us48: 1.9, cu: 2, es: 1.5, su: 2, ve: 1.5 };

/** star rows of the American flag of that time: 45 (1896–1908), 48 (1912–59), 50 (since 1960) */
const usStars = (k: FlagKey, w: number, h: number) => {
  const rows = k === "us" ? [6, 5, 6, 5, 6, 5, 6, 5, 6] : k === "us48" ? [8, 8, 8, 8, 8, 8] : [8, 7, 8, 7, 8, 7];
  const cols = Math.max(...rows);
  return rows.flatMap((n, r) =>
    Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5 + (cols - n) / 2) * w) / cols, y: ((r + 0.65) * h) / (rows.length + 0.3) })),
  );
};

/** the cloth only: top-left at (0,0), height h */
export const Cloth: React.FC<{ k: FlagKey; h: number }> = ({ k, h }) => {
  const w = h * RATIO[k];
  const sw = Math.max(2, h * 0.025);
  let art: React.ReactNode = null;
  if (k.startsWith("us")) {
    const cw = h * 0.76;
    const ch = (h * 7) / 13;
    art = (
      <g>
        {Array.from({ length: 13 }, (_, i) => <rect key={i} x={0} y={(i * h) / 13} width={w} height={h / 13 + 0.4} fill={i % 2 ? "#ffffff" : "#b22234"} />)}
        <rect width={cw} height={ch} fill="#3c3b6e" />
        {usStars(k, cw, ch).map((p, i) => <path key={i} d={star(p.x, p.y, h * 0.03)} fill="#fff" />)}
      </g>
    );
  } else if (k === "cu") {
    art = (
      <g>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} y={(i * h) / 5} width={w} height={h / 5 + 0.4} fill={i % 2 ? "#ffffff" : "#1f4fa8"} />)}
        <path d={`M 0 0 L ${h * 0.866} ${h / 2} L 0 ${h} Z`} fill="#cf142b" />
        <path d={star(h * 0.289, h / 2, h * 0.167)} fill="#fff" />
      </g>
    );
  } else if (k === "es") {
    const x = w * 0.36;
    art = (
      <g>
        <rect width={w} height={h} fill="#c8202f" />
        <rect y={h / 4} width={w} height={h / 2} fill="#ffc72c" />
        <g transform={`translate(${x} ${h / 2}) scale(${h / 100})`} stroke={INK} strokeWidth={1.2}>
          <path d="M -11 -10 L 11 -10 L 11 6 Q 11 17 0 20 Q -11 17 -11 6 Z" fill="#c8202f" />
          <path d="M 0 -10 L 11 -10 L 11 6 Q 11 17 0 20 Z" fill="#fff" />
          <path d="M -8 8 L -8 -2 L -6 -2 L -6 0 L -4.5 0 L -4.5 -4 L -3 -4 L -3 8 Z" fill="#ffc72c" strokeWidth={0.8} />
          <circle cx={5.5} cy={3} r={3.4} fill="#8a3a8a" strokeWidth={0.8} />
          <path d="M -10 -12 L -11 -20 L -5 -16 L 0 -22 L 5 -16 L 11 -20 L 10 -12 Z" fill="#e3a91f" />
        </g>
      </g>
    );
  } else if (k === "su") {
    art = (
      <g>
        <rect width={w} height={h} fill="#cc1f1f" />
        <g transform={`translate(${h * 0.3} ${h * 0.34}) scale(${h / 100})`} fill="none" stroke="#ffd23c" strokeWidth={3.4} strokeLinecap="round">
          <path d="M 3 -13 A 13 13 0 1 1 -11 9" />
          <path d="M -11 9 L -15 13" strokeWidth={4.4} />
          <path d="M -8 -5 L 13 15" />
          <path d="M -13 -1 L -3 -11" strokeWidth={6} strokeLinecap="butt" />
        </g>
        <path d={star(h * 0.3, h * 0.1, h * 0.055)} fill="none" stroke="#ffd23c" strokeWidth={h * 0.014} />
      </g>
    );
  } else if (k === "ve") {
    art = (
      <g>
        {["#ffcc00", "#00247d", "#cf142b"].map((c, i) => <rect key={c} y={(i * h) / 3} width={w} height={h / 3 + 0.4} fill={c} />)}
        {Array.from({ length: 8 }, (_, i) => {
          const a = ((190 + i * (160 / 7)) * Math.PI) / 180;
          return <path key={i} d={star(w / 2 + h * 0.27 * Math.cos(a), h * 0.66 + h * 0.27 * Math.sin(a), h * 0.04)} fill="#fff" />;
        })}
      </g>
    );
  }
  return (
    <g>
      <g stroke="none" strokeWidth={0}>{art}</g>
      <rect width={w} height={h} fill="none" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
    </g>
  );
};

/** a flag on a pole; the foot of the pole is at (x, y) */
export const Flag: React.FC<{ x: number; y: number; k: FlagKey; h?: number; pole?: number; sec?: number }> = ({ x, y, k, h = 80, pole = 300, sec = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <line y2={-pole} {...S} strokeWidth={11} />
    <line y2={-pole} stroke="#d8d4cc" strokeWidth={5} />
    <circle cy={-pole} r={8} fill="#e3b54a" {...S} strokeWidth={3} />
    <g transform={`translate(4 ${-pole + 10}) skewY(${(2.2 * Math.sin(sec * 2.4)).toFixed(2)})`}>
      <Cloth k={k} h={h} />
    </g>
  </g>
);

const BOXES = ["THE REASON GIVEN", "THE ANSWER", "WHAT THE RECORDS SHOWED"];
/** the Reason File: an open manila folder with three boxes; top-left at (x, y), 1100 × 660 */
export const ReasonFile: React.FC<{ x: number; y: number; s?: number; year: string; place: string; lines: (string[] | null)[]; stamp?: string; stampColor?: string }> = ({ x, y, s = 1, year, place, lines, stamp, stampColor = "#b8332a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={12} y={16} width={1100} height={660} rx={14} fill="#000" opacity={0.2} />
    <path d="M 0 40 L 0 646 Q 0 660 14 660 L 1086 660 Q 1100 660 1100 646 L 1100 54 Q 1100 40 1086 40 L 540 40 L 508 -22 L 40 -22 Z" fill="#e2b566" {...S} />
    <rect x={44} y={-18} width={460} height={64} fill="#e2b566" />
    <text x={52} y={38} fontFamily={NUM} fontSize={48} fill={INK}>{year}</text>
    <text x={184} y={32} fontFamily={TITLE} fontWeight={900} fontSize={25} fill={INK}>{place}</text>
    <rect x={30} y={70} width={1040} height={560} rx={6} fill="#fdf6e3" {...S} strokeWidth={4} />
    {BOXES.map((b, i) => {
      const bx = 54 + i * 336;
      const l = lines[i];
      return (
        <g key={b}>
          <rect x={bx} y={104} width={320} height={490} rx={10} fill={l ? "#fffdf6" : "#f1ede2"} stroke={INK} strokeWidth={l ? 4 : 5} strokeDasharray={l ? undefined : "16 12"} />
          <rect x={bx} y={104} width={320} height={62} rx={10} fill={["#26508f", "#b8332a", "#2f7a55"][i]} stroke={INK} strokeWidth={4} />
          <text x={bx + 160} y={143} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={i === 2 ? 17 : 22} fill="#fff">{b}</text>
          {l?.map((t, j) => <text key={t} x={bx + 160} y={226 + j * 44} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={29} fill={INK}>{t}</text>)}
        </g>
      );
    })}
    {stamp && (
      <g transform="translate(886 480) rotate(-9)">
        <rect x={-146} y={-42} width={292} height={78} rx={8} fill="none" stroke={stampColor} strokeWidth={7} />
        <text textAnchor="middle" y={12} fontFamily={TITLE} fontWeight={900} fontSize={Math.min(36, 350 / stamp.length)} fill={stampColor}>{stamp}</text>
      </g>
    )}
  </g>
);

/** the Guantánamo rent cheque (a drawing, plainly not a real one); top-left at (x, y), 760 × 340 */
export const Cheque: React.FC<{ x: number; y: number; s?: number; rot?: number; year?: string; amount?: string; words?: string }> = ({ x, y, s = 1, rot = 0, year = "1974", amount = "$4,085", words = "four thousand and eighty-five" }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={8} y={12} width={760} height={340} rx={10} fill="#000" opacity={0.2} />
    <rect width={760} height={340} rx={10} fill="#d9eccf" {...S} />
    <rect x={18} y={18} width={724} height={304} rx={6} fill="none" stroke="#5f9468" strokeWidth={3} />
    <text x={44} y={70} fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#23563a">UNITED STATES TREASURY</text>
    <text x={716} y={70} textAnchor="end" fontFamily={NUM} fontSize={34} fill={INK}>{year}</text>
    <text x={44} y={134} fontFamily="Georgia, serif" fontStyle="italic" fontSize={24} fill={INK}>Pay to</text>
    <text x={126} y={134} fontFamily="Georgia, serif" fontWeight={700} fontSize={27} fill={INK}>Treasurer of the Republic of Cuba</text>
    <line x1={122} y1={144} x2={716} y2={144} stroke={INK} strokeWidth={2} />
    <rect x={486} y={166} width={230} height={66} fill="#fffdf6" stroke={INK} strokeWidth={4} />
    <text x={601} y={214} textAnchor="middle" fontFamily={NUM} fontSize={46} fill={INK}>{amount}</text>
    <text x={44} y={210} fontFamily="Georgia, serif" fontSize={words.length > 34 ? 19 : 25} fill={INK}>{words}</text>
    <line x1={44} y1={220} x2={466} y2={220} stroke={INK} strokeWidth={2} />
    <text x={44} y={290} fontFamily="Georgia, serif" fontStyle="italic" fontSize={24} fill={INK}>For: rent, Guantánamo Bay, one year</text>
    <path d="M 520 288 q 16 -34 30 -4 t 30 -6 t 28 6 t 34 -10 t 40 6" fill="none" stroke="#26508f" strokeWidth={4} />
  </g>
);

type Craft = { x: number; y: number; s?: number; rot?: number; flip?: boolean; sec?: number };
const Tr: React.FC<Craft & { children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, flip, children }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${rot})`} {...S}>{children}</g>
);

/** F-35A from the side, nose to the right */
export const F35: React.FC<Craft> = (p) => (
  <Tr {...p}>
    <path d="M -200 4 L -182 -26 L -60 -40 L 40 -46 Q 60 -78 104 -72 Q 140 -64 156 -34 L 236 -8 Q 200 14 120 22 L -120 28 L -200 20 Z" fill="#7d8896" />
    <path d="M 52 -46 Q 68 -72 104 -68 Q 134 -60 148 -36 Z" fill="#f0c25a" />
    <path d="M -176 -26 L -214 -108 L -164 -108 L -92 -36 Z" fill="#6a7583" />
    <path d="M 40 -6 L -84 58 L -132 58 L -78 0 Z" fill="#94a0ae" />
    <path d="M -140 6 L -212 34 L -232 34 L -200 2 Z" fill="#94a0ae" />
    <path d="M 60 -34 L 28 -34 L 18 2 L 66 6 Z" fill="#59636f" strokeWidth={4} />
    <rect x={-222} y={-10} width={24} height={26} rx={5} fill="#3f464f" />
  </Tr>
);
/** B-26 Invader in false Cuban markings; `solid` = the exiles' gun nose, otherwise the clear nose of the real Cuban ones */
export const B26: React.FC<Craft & { solid?: boolean }> = ({ solid = true, ...p }) => (
  <Tr {...p}>
    <path d="M -230 -14 L -244 -112 Q -206 -116 -168 -30 Z" fill="#b9bcb4" />
    <path d="M -240 -8 Q -120 -48 60 -46 Q 190 -44 214 -4 Q 190 34 60 34 Q -120 30 -240 -2 Z" fill="#c9ccc4" />
    <path d="M 150 -39 Q 200 -30 214 -4 Q 200 26 150 31 Z" fill={solid ? "#8d918a" : "#bfe6f5"} />
    {solid ? [-18, -4, 10].map((y) => <line key={y} x1={204} y1={y} x2={232} y2={y} strokeWidth={6} />) : <path d="M 176 -34 L 176 28 M 150 -4 L 214 -4" strokeWidth={3} fill="none" />}
    <path d="M 40 -46 Q 60 -74 100 -72 Q 124 -66 130 -44 Z" fill="#bfe6f5" />
    <path d="M -90 4 L 90 4 L 60 26 L -60 26 Z" fill="#a5a99f" />
    <ellipse cx={36} cy={18} rx={86} ry={26} fill="#b0b4ab" />
    <ellipse cx={126} cy={18} rx={7} ry={62} fill="#3a3a3a" opacity={0.35} stroke="none" />
    <circle cx={122} cy={18} r={11} fill="#3a3a3a" />
    <g transform="translate(-218 -84)"><rect width={34} height={20} fill="#fff" strokeWidth={2.5} /><rect width={34} height={6.6} fill="#1f4fa8" stroke="none" /><rect y={13.4} width={34} height={6.6} fill="#1f4fa8" stroke="none" /><path d="M 0 0 L 17 10 L 0 20 Z" fill="#cf142b" stroke="none" /></g>
    <text x={-152} y={2} fontFamily={NUM} fontSize={27} fill={INK} stroke="none">FAR</text>
  </Tr>
);
/** U-2 from the side: long thin wings, black */
export const U2: React.FC<Craft> = (p) => (
  <Tr {...p}>
    <path d="M -200 -8 L -212 -76 L -172 -76 L -138 -16 Z" fill="#2c313a" />
    <path d="M -216 0 Q -100 -24 80 -24 Q 180 -22 224 6 Q 160 20 60 20 L -160 12 Z" fill="#3a404b" />
    <path d="M 96 -24 Q 116 -48 146 -40 Q 164 -32 170 -14 Z" fill="#bfe6f5" />
    <path d="M 40 0 L -330 -34 L -330 -22 L -20 16 Z" fill="#4a515d" />
    <circle cx={90} cy={18} r={9} fill="#9fd4ff" strokeWidth={3} />
  </Tr>
);
/** Cessna 337: twin-boom push-pull civilian plane */
export const Cessna: React.FC<Craft> = (p) => (
  <Tr {...p}>
    <path d="M -210 -30 L -226 -92 L -184 -92 L -160 -32 Z" fill="#2a6ab0" />
    <path d="M -214 -36 L 10 -50 L 10 -38 L -210 -22 Z" fill="#dfe6ee" />
    <path d="M -84 8 Q -84 -48 -20 -52 L 70 -50 Q 98 -26 140 -16 Q 156 0 138 16 L -30 32 Q -84 30 -84 8 Z" fill="#fbfaf6" />
    <path d="M -46 -40 L 62 -40 L 88 -14 L -46 -14 Z" fill="#bfe6f5" />
    <path d="M 8 -40 L 8 -14" strokeWidth={4} />
    <path d="M -80 6 L 146 2" stroke="#2a6ab0" strokeWidth={9} />
    <rect x={-60} y={-66} width={140} height={15} rx={7} fill="#dfe6ee" />
    <ellipse cx={156} cy={0} rx={6} ry={48} fill="#3a3a3a" opacity={0.4} stroke="none" />
    <ellipse cx={-94} cy={0} rx={6} ry={44} fill="#3a3a3a" opacity={0.4} stroke="none" />
    {[-10, 100].map((x) => <g key={x}><line x1={x} y1={26} x2={x} y2={52} /><circle cx={x} cy={60} r={13} fill="#3a3a3a" /></g>)}
  </Tr>
);
/** USS Maine, white hull, waterline at y, about 900 wide; `wreck` = what stood out of the water afterwards */
export const Maine: React.FC<Craft & { wreck?: boolean }> = ({ wreck, ...p }) => (
  <Tr {...p}>
    {wreck ? (
      <g>
        <path d="M -420 10 L -400 -40 L -250 -50 L -230 10 Z" fill="#8a7a66" />
        <path d="M -150 10 L -130 -90 L -70 -60 L -20 -120 L 20 -50 L 90 -84 L 130 10 Z" fill="#5a4a3c" />
        <line x1={-300} y1={-50} x2={-270} y2={-330} strokeWidth={13} />
        <path d="M -316 -210 L -246 -200" strokeWidth={9} />
        <path d="M 190 10 L 214 -44 L 262 -20 L 290 10 Z" fill="#5a4a3c" />
        {[-110, -30, 60].map((x, i) => <path key={x} d={`M ${x} -70 q ${20 - i * 18} -40 6 -78`} fill="none" strokeWidth={8} />)}
      </g>
    ) : (
      <g>
        <path d="M -450 -70 L 440 -70 L 470 -84 L 440 10 L -420 10 Z" fill="#fbfaf6" />
        <path d="M -426 -6 L 446 -6 L 440 10 L -420 10 Z" fill="#b8433a" strokeWidth={3} />
        <rect x={-300} y={-126} width={600} height={56} fill="#e2b566" />
        {[-70, 70].map((x) => <g key={x}><rect x={x - 32} y={-262} width={64} height={136} fill="#e2b566" /><rect x={x - 32} y={-262} width={64} height={24} fill="#2a2a30" /></g>)}
        <rect x={170} y={-176} width={110} height={50} fill="#fbfaf6" />
        {[-250, 236].map((x) => <g key={x}><line x1={x} y1={-126} x2={x} y2={-380} strokeWidth={11} /><path d={`M ${x - 32} -250 L ${x + 32} -250 L ${x + 24} -276 L ${x - 24} -276 Z`} fill="#e2b566" /></g>)}
        <g><path d="M 312 -70 Q 312 -108 352 -108 Q 392 -108 392 -70 Z" fill="#cfc8b8" /><line x1={386} y1={-92} x2={456} y2={-98} strokeWidth={13} /></g>
        <g><path d="M -392 -70 Q -392 -108 -352 -108 Q -312 -108 -312 -70 Z" fill="#cfc8b8" /><line x1={-386} y1={-92} x2={-456} y2={-98} strokeWidth={13} /></g>
        {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={-360 + i * 60} cy={-40} r={7} fill="#2a4a6a" strokeWidth={3} />)}
        <g transform="translate(-446 -170)"><line y2={100} strokeWidth={6} /><Cloth k="us45" h={48} /></g>
      </g>
    )}
  </Tr>
);
/** an attack drone (delta wing), and a small sea drone */
export const Drone: React.FC<Craft> = (p) => (
  <Tr {...p}><path d="M 90 0 L -60 -62 L -84 -62 L -60 0 L -84 62 L -60 62 Z" fill="#8a8f86" /><ellipse cx={14} cy={0} rx={76} ry={15} fill="#a6aba1" /><ellipse cx={-74} cy={0} rx={6} ry={30} fill="#3a3a3a" opacity={0.45} stroke="none" /></Tr>
);
