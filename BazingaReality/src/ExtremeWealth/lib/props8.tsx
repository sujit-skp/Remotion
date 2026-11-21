import React from "react";
import { HandText } from "./draw";
import { FLOOR_Y, GOLD, INK, RED, TITLE_FONT, WHITE } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

export const Iceberg: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number }> = ({ x, y, s = 1, now }) => (
  <g transform={`translate(${x} ${y + Math.sin(now * 1.5) * 6}) scale(${s})`}>
    <path d="M -520 0 L -380 260 L -120 420 L 200 390 L 460 230 L 540 0 Z" fill="#9fd3ff" fillOpacity={0.75} strokeWidth={7} />
    <path d="M -150 0 L -60 -170 L 20 -120 L 90 -210 L 170 0 Z" fill={WHITE} strokeWidth={7} />
  </g>
);

export const EmptyHeart: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <path
    d="M 0 60 C -150 -40 -90 -170 0 -100 C 90 -170 150 -40 0 60 Z"
    transform={`translate(${x} ${y}) scale(${s})`}
    fill="none"
    stroke="#9a9a9a"
    strokeWidth={8}
    strokeDasharray="16 14"
  />
);

export const PictureFrame: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-180} width={460} height={360} rx={10} fill="#c68a52" strokeWidth={8} />
    <rect x={-190} y={-140} width={380} height={280} fill="#f4efe6" strokeWidth={5} />
    {children}
  </g>
);

export const MonsterShadow: React.FC<{ readonly x: number; readonly s?: number; readonly opacity?: number }> = ({ x, s = 1, opacity = 1 }) => (
  <g transform={`translate(${x} ${FLOOR_Y}) scale(${s})`} opacity={opacity}>
    <path
      d="M -260 0 Q -300 -300 -200 -500 Q -160 -600 -120 -560 L -90 -660 L -40 -580 Q 0 -620 40 -580 L 90 -660 L 120 -560 Q 160 -600 200 -500 Q 300 -300 260 0 Z"
      fill="#140a24"
      stroke="none"
    />
    <ellipse cx={-60} cy={-470} rx={26} ry={14} fill="#ff4d4d" stroke="none" />
    <ellipse cx={60} cy={-470} rx={26} ry={14} fill="#ff4d4d" stroke="none" />
  </g>
);

export const Armchair: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-200} y={-420} width={400} height={300} rx={60} fill="#7b4bd6" />
    <rect x={-240} y={-240} width={100} height={200} rx={40} fill="#6a3fc0" />
    <rect x={140} y={-240} width={100} height={200} rx={40} fill="#6a3fc0" />
    <rect x={-150} y={-190} width={300} height={110} rx={30} fill="#8c5ee6" />
    <path d="M -180 -40 L -190 0 M 180 -40 L 190 0" strokeWidth={12} />
  </g>
);

export const Villain: React.FC<Pos & { readonly laughing?: boolean }> = ({ x, y = FLOOR_Y, s = 1, laughing = true }) => (
  <g transform={at(x, y, s)}>
    <path d="M -80 -230 L -140 0 L 140 0 L 80 -230 Z" fill="#2b0f3a" />
    <path d="M -14 -97 L -30 0 M 14 -97 L 30 0" strokeWidth={6} />
    <rect x={-48} y={-218} width={96} height={125} rx={6} fill="#1b1b1b" strokeWidth={6} />
    <circle cx={0} cy={-270} r={48} fill={WHITE} strokeWidth={6} />
    <path d="M -34 -300 L -8 -288 M 34 -300 L 8 -288" strokeWidth={6} />
    <circle cx={-16} cy={-278} r={6} fill={INK} stroke="none" />
    <circle cx={16} cy={-278} r={6} fill={INK} stroke="none" />
    <path d="M -34 -250 Q -16 -262 0 -252 Q 16 -262 34 -250 Q 20 -242 0 -246 Q -20 -242 -34 -250 Z" fill={INK} strokeWidth={3} />
    {laughing ? <path d="M -18 -236 Q 0 -212 18 -236 Z" fill={INK} strokeWidth={3} /> : null}
    <rect x={-50} y={-345} width={100} height={30} fill={INK} />
    <path d="M -75 -318 L 75 -318" strokeWidth={10} />
  </g>
);

export const Vault: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-420} y={-620} width={840} height={620} rx={20} fill="#6b7280" strokeWidth={8} />
    <circle cx={260} cy={-330} r={120} fill="#9aa3af" strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M 260 -330 L ${260 + Math.cos((i * Math.PI) / 2) * 90} ${-330 + Math.sin((i * Math.PI) / 2) * 90}`} strokeWidth={12} />
    ))}
    {new Array(14).fill(true).map((_, i) => (
      <circle key={i} cx={-330 + (i % 7) * 80} cy={-40 - Math.floor(i / 7) * 50} r={34} fill={GOLD} strokeWidth={5} />
    ))}
  </g>
);

export const ProtestSign: React.FC<{ readonly text: string; readonly s?: number }> = ({ text, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 0 L 0 -140" strokeWidth={8} stroke="#8a5a3c" />
    <rect x={-100} y={-230} width={200} height={100} rx={8} fill={WHITE} strokeWidth={6} />
    <HandText x={0} y={-180} text={text} size={40} color={RED} />
  </g>
);

export const Receipt: React.FC<{ readonly x: number; readonly y: number; readonly progress: number; readonly s?: number }> = ({ x, y, progress, s = 1 }) => {
  const h = 640 * progress;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-200} y={-40} width={400} height={50} rx={10} fill="#3a3a44" />
      <defs>
        <clipPath id="receipt-clip">
          <rect x={-190} y={0} width={380} height={h} />
        </clipPath>
      </defs>
      <g clipPath="url(#receipt-clip)">
        <rect x={-170} y={0} width={340} height={640} fill={WHITE} strokeWidth={5} />
        <text x={0} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={INK} stroke="none">
          RECEIPT
        </text>
        <path d="M -140 90 L 140 90" strokeWidth={3} strokeDasharray="10 8" />
        {["no lines", "no traffic", "no “no”", "no waiting"].map((row, i) => (
          <text key={row} x={-140} y={150 + i * 60} fontFamily={TITLE_FONT} fontSize={30} fill={INK} stroke="none">
            {row}
          </text>
        ))}
        <path d="M -140 400 L 140 400" strokeWidth={3} strokeDasharray="10 8" />
        <text x={-140} y={460} fontFamily={TITLE_FONT} fontSize={30} fill={RED} stroke="none">
          PRICE:
        </text>
        <path d="M 60 560 C -30 500 -10 440 60 480 C 130 440 150 500 60 560 Z" fill={RED} strokeWidth={4} />
      </g>
    </g>
  );
};

export const Island: React.FC<Pos & { readonly color?: string; readonly label?: string }> = ({ x, y = 700, s = 1, color = "#8fd97a", label }) => (
  <g transform={at(x, y, s)}>
    <path d="M -260 0 Q -200 -80 0 -90 Q 200 -80 260 0 Q 160 120 0 140 Q -160 120 -260 0 Z" fill="#b5835a" strokeWidth={7} />
    <path d="M -260 0 Q -200 -80 0 -90 Q 200 -80 260 0 Q 0 30 -260 0 Z" fill={color} strokeWidth={7} />
    {label && <HandText x={0} y={70} text={label} size={40} color={WHITE} />}
  </g>
);

export const LikeButton: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pressed?: number }> = ({ x, y, s = 1, pressed = 0 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * (1 - pressed * 0.1)})`}>
      <rect x={-200} y={-80} width={400} height={160} rx={80} fill={pressed > 0.5 ? "#1f63c6" : WHITE} strokeWidth={7} />
      <path d="M -120 40 L -120 -20 L -80 -20 L -60 -70 Q -40 -80 -40 -50 L -46 -20 L 0 -20 Q 20 -16 14 10 L 4 40 Q 0 50 -14 50 L -80 50 Z" fill={pressed > 0.5 ? WHITE : "#1f63c6"} strokeWidth={4} />
      <text x={70} y={18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={pressed > 0.5 ? WHITE : INK} stroke="none">
        LIKE
      </text>
    </g>
  );

export const SubscribeButton: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pressed?: number }> = ({ x, y, s = 1, pressed = 0 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * (1 - pressed * 0.1)})`}>
      <rect x={-270} y={-80} width={540} height={160} rx={24} fill={pressed > 0.5 ? "#9a9a9a" : RED} strokeWidth={7} />
      <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={WHITE} stroke="none">
        {pressed > 0.5 ? "SUBSCRIBED ✓" : "SUBSCRIBE"}
      </text>
    </g>
  );

export const Crosshair: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly now: number }> = ({ x, y, r, now }) => (
  <g transform={`translate(${x} ${y}) rotate(${now * 20})`} stroke={RED} strokeWidth={8}>
    <circle r={r} fill="none" />
    <circle r={r * 0.55} fill="none" />
    <path d={`M ${-r - 40} 0 L ${-r * 0.3} 0 M ${r * 0.3} 0 L ${r + 40} 0 M 0 ${-r - 40} L 0 ${-r * 0.3} M 0 ${r * 0.3} L 0 ${r + 40}`} />
  </g>
);
