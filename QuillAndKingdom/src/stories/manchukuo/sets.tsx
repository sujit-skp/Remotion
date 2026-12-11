// 11 Manchukuo — reusable sets and machines (Bean style: thick ink outlines, bright flat colours, soft shading).
// Ground line ≈ 860 in a 1920×1080 frame unless a set says otherwise.
import React from "react";
import { P } from "../../branding/art";
import { shade } from "../../kit/Bean";

export const INK = "#1d1712";
const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const star = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${i ? "L" : "M"} ${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ") + " Z";

export const MkDefs: React.FC = () => (
  <defs>
    <linearGradient id="mkDay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4fa8ec" />
      <stop offset="1" stopColor="#cdeefc" />
    </linearGradient>
    <linearGradient id="mkStorm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7d93a8" />
      <stop offset="1" stopColor="#d6dde2" />
    </linearGradient>
    <linearGradient id="mkNight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#141c3c" />
      <stop offset="1" stopColor="#38407a" />
    </linearGradient>
    <linearGradient id="mkWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0.16} />
      <stop offset="0.3" stopColor="#000" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="mkBeam" cx="0" cy="0.5" r="1">
      <stop offset="0" stopColor="#fff6c8" stopOpacity={0.9} />
      <stop offset="1" stopColor="#fff6c8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mkGlow">
      <stop offset="0" stopColor="#ffe9a0" stopOpacity={0.9} />
      <stop offset="1" stopColor="#ffbe3c" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="mkVig" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.6" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.26} />
    </radialGradient>
  </defs>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#fbfdff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M -120 30 Q -130 -10 -84 -14 Q -70 -60 -20 -50 Q 10 -84 56 -54 Q 110 -60 112 -10 Q 140 6 124 30 Z" fill={c} />
  </g>
);

// ---------- aircraft (side view, nose toward `facing`; origin = fuselage centre; wheels touch y + 134·s) ----------
export const Plane: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; body?: string; mark?: "jp" | "su" | "none"; sec?: number; tilt?: number; gear?: boolean }> = ({
  x, y, s = 1, facing = 1, body = "#b9bfc4", mark = "jp", sec = 0, tilt = 0, gear = true,
}) => {
  const dark = shade(body, -0.25);
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s * facing} ${s})`} {...S}>
      {gear && (
        <g>
          <line x1={90} y1={36} x2={96} y2={108} strokeWidth={8} />
          <circle cx={96} cy={110} r={24} fill="#26221f" />
          <circle cx={96} cy={110} r={9} fill="#8a8f96" strokeWidth={3} />
          <line x1={-290} y1={30} x2={-296} y2={62} strokeWidth={6} />
          <circle cx={-296} cy={66} r={12} fill="#26221f" />
        </g>
      )}
      <path d="M -300 -36 L -352 -156 L -292 -156 L -226 -48 Z" fill={body} />
      <ellipse cx={-300} cy={-4} rx={72} ry={11} fill={dark} />
      <path d="M -344 -28 Q -200 -62 150 -60 Q 296 -58 340 -4 Q 302 46 150 46 Q -200 42 -344 4 Z" fill={body} />
      <path d="M 250 -50 Q 300 -46 322 -18 L 260 -18 Z" fill="#2c4f74" strokeWidth={4} />
      {[-150, -100, -50, 0, 50, 100, 150].map((wx) => (
        <circle key={wx} cx={wx} cy={-22} r={10} fill="#bfe4f7" strokeWidth={3.5} />
      ))}
      <ellipse cx={-10} cy={22} rx={250} ry={17} fill={dark} />
      <rect x={30} y={-6} width={130} height={40} rx={18} fill={dark} />
      <ellipse cx={168} cy={14} rx={10} ry={78} fill="#fff" opacity={0.32} stroke="none" />
      <line x1={168} y1={14 - 74 * Math.cos(sec * 40)} x2={168} y2={14 + 74 * Math.cos(sec * 40)} strokeWidth={6} />
      {mark === "jp" && <circle cx={-170} cy={-6} r={24} fill="#d1262c" stroke="#fbfaf6" strokeWidth={6} />}
      {mark === "su" && <path d={star(-170, -4, 28)} fill="#d1262c" stroke="#fbfaf6" strokeWidth={4} />}
    </g>
  );
};

// ---------- railway ----------
export const Rails: React.FC<{ y: number; x0?: number; x1?: number; gap?: { x: number; w: number }; night?: boolean }> = ({ y, x0 = -40, x1 = 1960, gap, night = false }) => (
  <g {...S}>
    <rect x={x0} y={y - 6} width={x1 - x0} height={46} fill={night ? "#3a3a48" : "#9a8f80"} stroke="none" />
    {Array.from({ length: Math.ceil((x1 - x0) / 70) }, (_, i) => (
      <rect key={i} x={x0 + i * 70 + 10} y={y + 4} width={42} height={30} rx={3} fill={night ? "#4a3a2e" : "#7a5a3a"} strokeWidth={3} />
    ))}
    {[0, 22].map((dy) =>
      gap ? (
        <g key={dy}>
          <rect x={x0} y={y - 2 + dy} width={gap.x - x0} height={9} fill="#8a9096" strokeWidth={3} />
          <rect x={gap.x + gap.w} y={y - 2 + dy} width={x1 - gap.x - gap.w} height={9} fill="#8a9096" strokeWidth={3} />
        </g>
      ) : (
        <rect key={dy} x={x0} y={y - 2 + dy} width={x1 - x0} height={9} fill="#8a9096" strokeWidth={3} />
      ),
    )}
  </g>
);

// streamlined "Asia Express" locomotive + coaches; nose at x (toward +x), rails at y
export const AsiaExpress: React.FC<{ x: number; y: number; s?: number; sec?: number; coaches?: number; light?: boolean }> = ({ x, y, s = 1, sec = 0, coaches = 2, light = false }) => {
  const blue = "#4a7f9a";
  const wheel = (cx: number, r: number) => (
    <g key={cx}>
      <circle cx={cx} cy={-26} r={r} fill="#2a2a2e" />
      <line x1={cx} y1={-26} x2={cx + Math.cos(sec * 6) * r * 0.8} y2={-26 + Math.sin(sec * 6) * r * 0.8} stroke="#9aa0a6" strokeWidth={4} />
      <circle cx={cx} cy={-26} r={6} fill="#9aa0a6" strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      {light && <path d="M 0 -90 L 700 -200 L 700 60 Z" fill="url(#mkBeam)" stroke="none" />}
      {Array.from({ length: coaches }, (_, k) => {
        const cx = -560 - k * 500;
        return (
          <g key={k}>
            <rect x={cx - 470} y={-214} width={470} height={174} rx={22} fill="#3e6a80" />
            <rect x={cx - 470} y={-126} width={470} height={14} fill="#e8ecef" strokeWidth={3} />
            {Array.from({ length: 7 }, (_, i) => (
              <rect key={i} x={cx - 450 + i * 64} y={-190} width={44} height={46} rx={6} fill="#cfeaf6" strokeWidth={3.5} />
            ))}
            {wheel(cx - 400, 22)}
            {wheel(cx - 340, 22)}
            {wheel(cx - 130, 22)}
            {wheel(cx - 70, 22)}
            <rect x={cx - 6} y={-170} width={12} height={110} fill="#222" strokeWidth={3} />
          </g>
        );
      })}
      <path d="M -540 -226 L -180 -226 Q -24 -220 10 -104 Q 16 -64 -14 -44 L -540 -44 Z" fill={blue} />
      <path d="M -540 -136 L -40 -136 Q -10 -132 4 -120 L -540 -120 Z" fill="#e8ecef" strokeWidth={3} />
      <path d="M -250 -206 L -190 -206 Q -150 -204 -134 -176 L -250 -176 Z" fill="#cfeaf6" strokeWidth={3.5} />
      <rect x={-540} y={-62} width={530} height={20} fill="#2b4c5e" />
      <circle cx={-6} cy={-150} r={12} fill={light ? "#fff6c8" : "#e8ecef"} strokeWidth={3.5} />
      {[-120, -210, -300, -390].map((cx) => wheel(cx, 34))}
      <line x1={-120} y1={-26} x2={-390} y2={-26} stroke="#9aa0a6" strokeWidth={6} transform={`translate(${Math.cos(sec * 6) * 10} ${Math.sin(sec * 6) * 10})`} />
      <text x={-420} y={-168} fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill="#f2c41f" stroke="none">
        あじあ
      </text>
    </g>
  );
};

export const Sorghum: React.FC<{ y: number; n?: number; sec?: number; night?: boolean; h?: number }> = ({ y, n = 34, sec = 0, night = false, h = 170 }) => (
  <g {...S} strokeWidth={4}>
    {Array.from({ length: n }, (_, i) => {
      const sx = (i * 1960) / n + (i % 3) * 14 - 20;
      const sway = Math.sin(sec * 1.3 + i) * 6;
      const hh = h + (i % 4) * 18;
      return (
        <g key={i}>
          <path d={`M ${sx} ${y} Q ${sx + sway * 0.5} ${y - hh / 2} ${sx + sway} ${y - hh}`} fill="none" stroke={night ? "#2a3a2a" : "#5a7a3a"} strokeWidth={6} />
          <path d={`M ${sx} ${y - hh * 0.4} Q ${sx - 30} ${y - hh * 0.5} ${sx - 44} ${y - hh * 0.36}`} fill="none" stroke={night ? "#2a3a2a" : "#6a8a42"} strokeWidth={5} />
          <ellipse cx={sx + sway} cy={y - hh - 18} rx={13} ry={24} fill={night ? "#5a2a24" : "#b8462e"} />
        </g>
      );
    })}
  </g>
);

// a Manchukuo ministry in the new pagoda-roofed modern style (State Council type); centre x, ground y
export const Ministry: React.FC<{ x: number; y: number; s?: number; wall?: string; roof?: string }> = ({ x, y, s = 1, wall = "#dcc69c", roof = "#2f7a6a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-460} y={-270} width={920} height={270} fill={wall} />
    <rect x={-460} y={-270} width={920} height={270} fill="url(#mkWall)" stroke="none" />
    <rect x={-476} y={-290} width={952} height={24} fill={shade(wall, -0.2)} />
    {[-1, 1].map((k) =>
      Array.from({ length: 4 }, (_, c) =>
        [0, 1].map((r) => <rect key={`${k}${c}${r}`} x={k * (160 + c * 74) - 22} y={-240 + r * 104} width={44} height={70} rx={4} fill="#6f9ab8" strokeWidth={3.5} />),
      ),
    )}
    <rect x={-120} y={-430} width={240} height={430} fill={shade(wall, -0.06)} />
    {[-80, -27, 27, 80].map((cx) => (
      <rect key={cx} x={cx - 13} y={-150} width={26} height={150} fill={shade(wall, 0.2)} strokeWidth={3.5} />
    ))}
    {[-60, 0, 60].map((cx) => <rect key={cx} x={cx - 18} y={-390} width={36} height={60} rx={4} fill="#6f9ab8" strokeWidth={3.5} />)}
    <path d="M -180 -430 Q -150 -444 -140 -470 L 140 -470 Q 150 -444 180 -430 Q 0 -452 -180 -430 Z" fill={roof} />
    <rect x={-100} y={-520} width={200} height={50} fill={shade(wall, -0.06)} />
    <path d="M -150 -520 Q -120 -532 -112 -566 L 112 -566 Q 120 -532 150 -520 Q 0 -540 -150 -520 Z" fill={roof} />
    <path d="M -100 -566 L 0 -610 L 100 -566 Z" fill={shade(roof, -0.2)} />
    <circle cx={0} cy={-614} r={9} fill={P.gold} strokeWidth={3} />
    <path d="M -126 -150 L 126 -150 L 110 -170 L -110 -170 Z" fill={shade(wall, -0.25)} />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#4f9a4a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-10} y={-90} width={20} height={90} fill="#7a4a22" />
    <ellipse cx={0} cy={-150} rx={66} ry={78} fill={c} />
    <ellipse cx={-20} cy={-176} rx={22} ry={26} fill="#fff" opacity={0.16} stroke="none" />
  </g>
);

// League of Nations assembly hall (back wall, windows, podium)
export const LeagueHall: React.FC = () => (
  <g {...S}>
    <rect x={-20} y={-20} width={1960} height={1120} fill="#efe6cf" stroke="none" />
    {[180, 520, 1400, 1740].map((wx) => (
      <g key={wx}>
        <path d={`M ${wx - 70} 560 L ${wx - 70} 230 Q ${wx} 140 ${wx + 70} 230 L ${wx + 70} 560 Z`} fill="#bfe0f2" />
        <line x1={wx} y1={170} x2={wx} y2={560} strokeWidth={4} />
        <line x1={wx - 70} y1={360} x2={wx + 70} y2={360} strokeWidth={4} />
      </g>
    ))}
    <rect x={-20} y={600} width={1960} height={500} fill="#9a6a42" stroke="none" />
    <rect x={-20} y={596} width={1960} height={12} fill="#6a4628" stroke="none" />
    <rect x={760} y={170} width={400} height={64} rx={8} fill="#2a55b8" />
    <text x={960} y={214} textAnchor="middle" fontFamily="Cinzel, Georgia, serif" fontWeight={900} fontSize={34} fill="#fbfaf6" stroke="none">
      LEAGUE OF NATIONS
    </text>
  </g>
);

export const Desk: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 280, c = "#7a4a26" }) => (
  <g {...S}>
    <rect x={x - w / 2} y={y - 84} width={w} height={84} fill={c} />
    <rect x={x - w / 2 - 10} y={y - 96} width={w + 20} height={16} rx={4} fill={shade(c, 0.15)} />
  </g>
);

// "42 for · 1 against" vote board: 42 green lamps and one red (Japan)
export const VoteBoard: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const lit = Math.round(43 * k);
  return (
    <g {...S}>
      <rect x={x} y={y} width={470} height={300} rx={14} fill="#26303a" />
      {Array.from({ length: 43 }, (_, i) => {
        const col = i % 9, row = Math.floor(i / 9);
        const red = i === 42;
        return <circle key={i} cx={x + 40 + col * 49} cy={y + 46 + row * 46} r={16} fill={i < lit ? (red ? "#e33a30" : "#4cd06a") : "#3a4652"} strokeWidth={3} />;
      })}
      <text x={x + 235} y={y + 282} textAnchor="middle" fontFamily="Cinzel, Georgia, serif" fontWeight={900} fontSize={30} fill="#fbfaf6" stroke="none">
        42 FOR · 1 AGAINST
      </text>
    </g>
  );
};

export const Terminal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-260} y={-230} width={520} height={230} fill="#a8794a" />
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={-260 + i * 40} y1={-230} x2={-260 + i * 40} y2={0} stroke="#8a5e36" strokeWidth={3} />)}
    <path d="M -300 -226 L 0 -330 L 300 -226 Z" fill="#5a4a3e" />
    {[-170, 170].map((wx) => <rect key={wx} x={wx - 50} y={-180} width={100} height={70} fill="#ffe7a0" strokeWidth={4} />)}
    <rect x={-50} y={-150} width={100} height={150} fill="#5a3a22" />
  </g>
);

// a rifle lying on the ground (a guard has put it down)
export const RifleDown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M -150 -8 L 90 -6 L 90 6 L -150 8 Q -190 14 -196 0 Q -190 -14 -150 -8 Z" fill="#8a5a2b" />
    <line x1={88} y1={0} x2={170} y2={0} stroke="#4d555d" strokeWidth={6} />
    <path d="M 168 -3 L 230 0 L 168 3 Z" fill="#cfd6dc" strokeWidth={3} />
  </g>
);

export const Rain: React.FC<{ sec: number; n?: number; o?: number }> = ({ sec, n = 90, o = 0.35 }) => (
  <g stroke="#e8f2ff" strokeWidth={3} opacity={o} strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const x = ((i * 137.5) % 1960) - 20;
      const y = (((i * 89.3) % 1100) + sec * 900) % 1100 - 20;
      return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} />;
    })}
  </g>
);

// an ordinary 1920s–30s steam train (black loco, chimney, red wheels); nose at x (toward +x), rails at y
export const SteamTrain: React.FC<{ x: number; y: number; s?: number; sec?: number; coaches?: number; light?: boolean; smoke?: boolean }> = ({ x, y, s = 1, sec = 0, coaches = 2, light = false, smoke = true }) => {
  const wheel = (cx: number, r: number, c = "#b8322b") => (
    <g key={cx}>
      <circle cx={cx} cy={-r} r={r} fill={c} />
      <line x1={cx} y1={-r} x2={cx + Math.cos(sec * 6) * r * 0.8} y2={-r + Math.sin(sec * 6) * r * 0.8} stroke="#f1ede2" strokeWidth={4} />
      <circle cx={cx} cy={-r} r={6} fill="#f1ede2" strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      {light && <path d="M 0 -110 L 700 -220 L 700 40 Z" fill="url(#mkBeam)" stroke="none" />}
      {smoke &&
        [0, 1, 2, 3].map((i) => (
          <circle key={i} cx={-110 - i * 70 - (sec * 40) % 70} cy={-300 - i * 30} r={30 + i * 12} fill="#d8d8d8" opacity={0.55 - i * 0.1} strokeWidth={3} />
        ))}
      {Array.from({ length: coaches }, (_, k) => {
        const cx = -480 - k * 460;
        return (
          <g key={k}>
            <rect x={cx - 440} y={-200} width={440} height={160} rx={10} fill="#2f5a3a" />
            <rect x={cx - 452} y={-214} width={464} height={18} rx={6} fill="#24242a" />
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} x={cx - 420 + i * 70} y={-180} width={46} height={50} rx={5} fill={light ? "#ffe7a0" : "#cfeaf6"} strokeWidth={3.5} />
            ))}
            {wheel(cx - 380, 22, "#2a2a2e")}
            {wheel(cx - 320, 22, "#2a2a2e")}
            {wheel(cx - 120, 22, "#2a2a2e")}
            {wheel(cx - 60, 22, "#2a2a2e")}
          </g>
        );
      })}
      <rect x={-470} y={-260} width={150} height={210} rx={8} fill="#26262b" />
      <rect x={-440} y={-236} width={70} height={60} rx={6} fill={light ? "#ffe7a0" : "#cfeaf6"} strokeWidth={3.5} />
      <rect x={-330} y={-190} width={320} height={130} rx={40} fill="#2e2e34" />
      <rect x={-130} y={-270} width={44} height={90} fill="#26262b" />
      <rect x={-140} y={-280} width={64} height={18} rx={4} fill="#26262b" />
      <path d="M -10 -60 L 40 -20 L -10 -20 Z" fill="#8a8f96" />
      <circle cx={-6} cy={-150} r={16} fill={light ? "#fff6c8" : "#e8ecef"} strokeWidth={3.5} />
      {[-80, -190, -300].map((cx) => wheel(cx, 40))}
      <line x1={-80} y1={-40} x2={-300} y2={-40} stroke="#c9cdd2" strokeWidth={7} transform={`translate(${Math.cos(sec * 6) * 12} ${Math.sin(sec * 6) * 12})`} />
    </g>
  );
};
