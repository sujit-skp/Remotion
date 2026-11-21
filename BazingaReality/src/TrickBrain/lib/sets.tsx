// Shared sets for "How To Trick Your Brain" (story 03). Each part may add its own props in partN/props.tsx.
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Monitor } from "../../ExtremeWealth/lib/props";
import { Chair, Table } from "../../ExtremeWealth/lib/props5";
import { WallClock } from "../../ExtremeWealth/lib/props2";
import { FLOOR_Y, GOLD, WHITE } from "../../ExtremeWealth/lib/theme";

// Desk geometry (1920x1080 set): the desk top is at y = FLOOR_Y - 300 = 650, centred on DESK_X.
// Everyman sits on the chair at (CHAIR_X, FLOOR_Y) facing right (facing={1}), scale ~1.6, `sitting`.
export const DESK_X = 1180;
export const DESK_TOP = FLOOR_Y - 300;
export const CHAIR_X = 760;
// Monitor on the desk; its screen centre is at about (MON_X, MON_Y) in set coordinates
export const MON_X = 1240;
export const MON_Y = 470;
export const MON_S = 0.42;

// Desktop icons inside the monitor (in monitor-local coordinates, before MON_S scaling).
// `order` 0..1 morphs from a messy layout to a neat grid ("organizing your desktop icons").
const ICON_COLORS = ["#ffcf3f", "#4aa3ff", "#ff7a59", "#7bd389", "#c48bff", "#ffd6a5", "#5ad1e0", "#ff8fb1"];
export const DesktopIcons: React.FC<{ readonly order?: number }> = ({ order = 0 }) => (
  <g>
    {ICON_COLORS.map((c, i) => {
      const messyX = -300 + ((i * 197) % 560);
      const messyY = -190 + ((i * 131) % 300);
      const neatX = -310 + (i % 4) * 90;
      const neatY = -190 + Math.floor(i / 4) * 110;
      const x = messyX + (neatX - messyX) * order;
      const y = messyY + (neatY - messyY) * order;
      return (
        <g key={c} transform={`translate(${x} ${y})`}>
          <rect x={-28} y={-28} width={56} height={56} rx={10} fill={c} strokeWidth={4} />
          <rect x={-22} y={36} width={44} height={8} rx={4} fill={WHITE} stroke="none" opacity={0.8} />
        </g>
      );
    })}
  </g>
);

// Warm home office: wall, window with sky, shelf, plant, lamp, wall clock, desk, monitor and chair.
// `screen` replaces what the monitor shows (defaults to the desktop icons); `clock` (hours, e.g. 9.5 = 9:30) shows the wall clock.
export const HomeOffice: React.FC<{
  readonly screen?: React.ReactNode;
  readonly screenColor?: string;
  readonly iconsOrder?: number;
  readonly clock?: number;
  readonly lamp?: boolean;
  readonly chair?: boolean;
  readonly wall?: [string, string];
  readonly children?: React.ReactNode;
}> = ({ screen, screenColor = "#1d3b6e", iconsOrder = 0, clock, lamp = true, chair = true, wall = ["#ffe3b8", "#ffc98a"], children }) => (
  <g>
    <Gradient id="tb-office" top={wall[0]} bottom={wall[1]} />
    {/* window */}
    <rect x={150} y={140} width={420} height={340} rx={14} fill="#9ed8ff" strokeWidth={8} />
    <circle cx={470} cy={230} r={46} fill="#fff1a8" stroke="none" />
    <path d="M 180 420 Q 260 360 340 420 Q 420 370 540 420 L 540 470 L 180 470 Z" fill="#7bc47f" stroke="none" />
    <path d="M 360 140 L 360 480 M 150 310 L 570 310" strokeWidth={8} />
    {/* shelf with books */}
    <rect x={1530} y={250} width={300} height={18} rx={4} fill="#b06a3b" />
    {["#e8372c", "#1f63c6", "#2f9e44", "#f5b700"].map((c, i) => (
      <rect key={c} x={1560 + i * 52} y={150 - (i % 2) * 14} width={40} height={100 + (i % 2) * 14} rx={4} fill={c} strokeWidth={5} />
    ))}
    {clock !== undefined && <WallClock x={980} y={220} r={70} hour={Math.floor(clock)} minute={(clock % 1) * 60} />}
    <Floor color="#c9a27a" stripe="#b88f66" />
    {/* plant */}
    <rect x={1650} y={FLOOR_Y - 120} width={110} height={120} rx={12} fill="#d9774a" />
    {[-50, -20, 10, 40].map((a, i) => (
      <path key={a} d={`M 1705 ${FLOOR_Y - 120} Q ${1705 + a * 2} ${FLOOR_Y - 230 - i * 12} ${1705 + a * 3} ${FLOOR_Y - 290 + i * 10}`} stroke="#2f9e44" strokeWidth={14} />
    ))}
    <Table x={DESK_X} w={820} />
    {/* desk lamp */}
    {lamp && (
      <g>
        <path d={`M 1500 ${DESK_TOP} L 1500 ${DESK_TOP - 30} L 1450 ${DESK_TOP - 170} L 1530 ${DESK_TOP - 230}`} strokeWidth={9} />
        <path d={`M 1495 ${DESK_TOP - 270} L 1600 ${DESK_TOP - 200} L 1560 ${DESK_TOP - 170} Z`} fill={GOLD} />
        <rect x={1460} y={DESK_TOP - 14} width={80} height={14} rx={6} fill="#5b6472" />
      </g>
    )}
    {/* monitor on a stand */}
    <rect x={MON_X - 20} y={DESK_TOP - 70} width={40} height={70} fill="#c9c3b5" />
    <rect x={MON_X - 70} y={DESK_TOP - 12} width={140} height={12} rx={5} fill="#c9c3b5" />
    <Monitor x={MON_X} y={DESK_TOP - 190} scale={MON_S} screen={screenColor}>
      {screen ?? <DesktopIcons order={iconsOrder} />}
    </Monitor>
    {/* keyboard */}
    <rect x={MON_X - 150} y={DESK_TOP - 18} width={220} height={18} rx={5} fill="#e7e2d6" strokeWidth={5} />
    {chair && <Chair x={CHAIR_X} flip />}
    {children}
  </g>
);
