// Sets for Story 11 (look-sheet versions, 1920 × 1080 each; the build widens them into Story 03-style travelling sets).
// Calm, bright places with 2–4 props (user rule), every <text> stroke="none", blue vs orange for meaning.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";

const INK = PAL.ink;
const O = {
  stroke: INK,
  strokeWidth: 2.4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};
type Kids = { readonly children?: React.ReactNode };

const Label: React.FC<{
  x: number;
  y: number;
  t: string;
  size?: number;
  fill?: string;
  anchor?: "middle" | "start";
}> = ({ x, y, t, size = 30, fill = INK, anchor = "middle" }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontFamily={TITLE_FONT}
    fontSize={size}
    fill={fill}
    stroke="none"
  >
    {t}
  </text>
);
const Floor: React.FC<{ y?: number; c: string; line?: string }> = ({
  y = 860,
  c,
  line,
}) => (
  <g>
    <rect x={0} y={y} width={1920} height={1080 - y} fill={c} />
    <path d={`M 0 ${y} L 1920 ${y}`} {...O} stroke={line ?? INK} />
  </g>
);
const Window: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  sky: string;
  children?: React.ReactNode;
}> = ({ x, y, w, h, sky, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill={sky} {...O} />
    <g>{children}</g>
    <path
      d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`}
      {...O}
      stroke="#ffffff"
      strokeWidth={8}
    />
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={8}
      fill="none"
      {...O}
      strokeWidth={6}
      stroke="#7a5236"
    />
  </g>
);

/** The PLAYBOOK binder: red, 8 tabs (chapters). `open` 0 = closed, 1 = open flat. */
export const Playbook: React.FC<{
  x: number;
  y: number;
  s?: number;
  tab?: number;
}> = ({ x, y, s = 1, tab = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 8 }, (_, i) => (
      <rect
        key={i}
        x={150}
        y={-150 + i * 18}
        width={24}
        height={15}
        rx={3}
        fill={
          i + 1 === tab
            ? PAL.mustard
            : [PAL.sky, PAL.orange, PAL.sage, PAL.lavender][i % 4]
        }
        {...O}
        strokeWidth={1.8}
      />
    ))}
    <rect
      x={-160}
      y={-170}
      width={316}
      height={190}
      rx={14}
      fill="#d64545"
      {...O}
    />
    <rect
      x={-160}
      y={-170}
      width={34}
      height={190}
      rx={10}
      fill="#a83232"
      {...O}
    />
    <rect
      x={-100}
      y={-120}
      width={210}
      height={56}
      rx={8}
      fill="#fffaf0"
      {...O}
    />
    <Label x={5} y={-80} t="PLAYBOOK" size={36} />
  </g>
);

// 1 · Trump's office: desk + PLAYBOOK, window, lamp, plant
export const HostOffice: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#ffe6a8" />
    <rect x={0} y={0} width={1920} height={70} fill="#ffd77a" />
    <Window x={1180} y={170} w={520} h={380} sky="#bfe6ff">
      <path
        d="M 1180 470 L 1260 470 L 1260 380 L 1330 380 L 1330 430 L 1400 430 L 1400 330 L 1470 330 L 1470 450 L 1560 450 L 1560 400 L 1700 400 L 1700 550 L 1180 550 Z"
        fill="#9fc3d9"
        {...O}
        strokeWidth={1.6}
      />
    </Window>
    <Floor c="#d9a36a" />
    <rect
      x={380}
      y={640}
      width={820}
      height={40}
      rx={8}
      fill="#a9744f"
      {...O}
    />
    <rect x={420} y={680} width={40} height={180} fill="#7a5236" {...O} />
    <rect x={1120} y={680} width={40} height={180} fill="#7a5236" {...O} />
    <Playbook x={790} y={640} s={0.9} />
    <ellipse cx={500} cy={636} rx={40} ry={9} fill="#3d405b" {...O} />
    <path
      d="M 500 630 L 520 540 L 470 500"
      fill="none"
      {...O}
      strokeWidth={6}
      stroke="#3d405b"
    />
    <path
      d="M 430 470 L 500 470 L 520 520 L 410 520 Z"
      fill="#f4a261"
      {...O}
      transform="rotate(-18 465 495)"
    />
    <g transform="translate(1680 860)">
      <rect
        x={-40}
        y={-80}
        width={80}
        height={80}
        rx={8}
        fill="#e07a5f"
        {...O}
      />
      {[-40, -10, 20, 45].map((a, i) => (
        <ellipse
          key={i}
          cx={Math.sin((a * Math.PI) / 180) * 70}
          cy={-150 - i * 6}
          rx={22}
          ry={60}
          transform={`rotate(${a} ${Math.sin((a * Math.PI) / 180) * 70} ${-150 - i * 6})`}
          fill="#81b29a"
          {...O}
        />
      ))}
    </g>
    {children}
  </g>
);

// 2 · Ethan's flat: sofa, kitchen table with bills, window, lamp
export const Flat: React.FC<Kids & { readonly dusk?: boolean }> = ({
  children,
  dusk,
}) => (
  <g>
    <rect width={1920} height={1080} fill={dusk ? "#c9d6f0" : "#cdeee9"} />
    <Window x={760} y={160} w={400} h={330} sky={dusk ? "#f4a261" : "#bfe6ff"}>
      <circle
        cx={dusk ? 1060 : 1080}
        cy={dusk ? 420 : 240}
        r={36}
        fill={dusk ? "#ffd27a" : "#fff3b0"}
        stroke="none"
      />
    </Window>
    <Floor c="#e8c79a" />
    {/* sofa */}
    <g transform="translate(330 860)">
      <rect
        x={-260}
        y={-200}
        width={520}
        height={110}
        rx={30}
        fill={PAL.orange}
        {...O}
      />
      <rect
        x={-280}
        y={-110}
        width={560}
        height={90}
        rx={24}
        fill={PAL.coral}
        {...O}
      />
      <rect
        x={-300}
        y={-160}
        width={60}
        height={140}
        rx={24}
        fill={PAL.coral}
        {...O}
      />
      <rect
        x={240}
        y={-160}
        width={60}
        height={140}
        rx={24}
        fill={PAL.coral}
        {...O}
      />
      <rect
        x={-250}
        y={-20}
        width={20}
        height={20}
        fill={PAL.woodDark}
        {...O}
      />
      <rect x={230} y={-20} width={20} height={20} fill={PAL.woodDark} {...O} />
    </g>
    {/* kitchen table (top at seated elbow height for a Toon at scale 1.25 sitting at x 1180) with bills + calculator */}
    <g transform="translate(1555 860)">
      <rect
        x={-230}
        y={-172}
        width={460}
        height={26}
        rx={8}
        fill={PAL.wood}
        {...O}
      />
      <rect
        x={-200}
        y={-146}
        width={22}
        height={146}
        fill={PAL.woodDark}
        {...O}
      />
      <rect
        x={178}
        y={-146}
        width={22}
        height={146}
        fill={PAL.woodDark}
        {...O}
      />
      <rect
        x={-120}
        y={-186}
        width={90}
        height={14}
        fill="#ffffff"
        {...O}
        transform="rotate(-5 -75 -179)"
      />
      <rect
        x={-20}
        y={-184}
        width={90}
        height={12}
        fill="#fdf6e3"
        {...O}
        transform="rotate(3 25 -178)"
      />
      <rect
        x={110}
        y={-202}
        width={50}
        height={30}
        rx={5}
        fill={PAL.navy}
        {...O}
      />
    </g>
    {/* chair: seat at the Toon's seated hip height (98 units × 1.25 ≈ 122 px), back behind his back */}
    <g transform="translate(1180 860)">
      <rect
        x={-66}
        y={-124}
        width={150}
        height={18}
        rx={6}
        fill={PAL.wood}
        {...O}
      />
      <rect
        x={-60}
        y={-106}
        width={14}
        height={106}
        fill={PAL.woodDark}
        {...O}
      />
      <rect
        x={66}
        y={-106}
        width={14}
        height={106}
        fill={PAL.woodDark}
        {...O}
      />
      <rect
        x={-84}
        y={-300}
        width={18}
        height={300}
        rx={6}
        fill={PAL.woodDark}
        {...O}
      />
      <rect
        x={-84}
        y={-300}
        width={18}
        height={70}
        rx={6}
        fill={PAL.wood}
        {...O}
      />
    </g>
    {/* floor lamp */}
    <path d="M 700 860 L 700 560" {...O} strokeWidth={6} />
    <path
      d="M 650 560 L 750 560 L 730 500 L 670 500 Z"
      fill={PAL.mustard}
      {...O}
    />
    {children}
  </g>
);

// 3 · Inside Ethan's head: the control room, levers TRUST · FEAR · HURRY · GREED · KINDNESS
export const LEVERS = ["TRUST", "FEAR", "HURRY", "GREED", "KINDNESS"] as const;
export const HeadRoom: React.FC<
  Kids & { readonly down?: readonly number[]; readonly red?: number }
> = ({ children, down = [], red = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#f3dff0" />
    <path
      d="M 0 0 L 1920 0 L 1920 120 Q 960 200 0 120 Z"
      fill="#e9c6e4"
      {...O}
    />
    <rect width={1920} height={1080} fill="#ff4d4d" opacity={red * 0.22} />
    {/* screen */}
    <rect
      x={640}
      y={190}
      width={640}
      height={300}
      rx={22}
      fill="#2c3e57"
      {...O}
    />
    <rect
      x={664}
      y={212}
      width={592}
      height={256}
      rx={14}
      fill="#bfe6ff"
      {...O}
    />
    <Label x={960} y={356} t="OUTSIDE VIEW" size={34} fill="#3d405b" />
    <Floor c="#d8b4d4" y={880} />
    {/* desk with levers */}
    <rect
      x={380}
      y={690}
      width={1160}
      height={70}
      rx={16}
      fill="#8d6a9f"
      {...O}
    />
    <rect x={430} y={760} width={1060} height={120} fill="#6e5480" {...O} />
    {LEVERS.map((l, i) => {
      const x = 520 + i * 220;
      const isDown = down.includes(i);
      return (
        <g key={l}>
          <rect
            x={x - 36}
            y={644}
            width={72}
            height={46}
            rx={10}
            fill="#5a4668"
            {...O}
          />
          <path
            d={isDown ? `M ${x} 660 L ${x + 60} 610` : `M ${x} 660 L ${x} 560`}
            {...O}
            strokeWidth={12}
            stroke="#3b3f4a"
          />
          <circle
            cx={isDown ? x + 60 : x}
            cy={isDown ? 610 : 560}
            r={22}
            fill={l === "FEAR" ? "#e76f51" : PAL.blue}
            {...O}
          />
          <rect
            x={x - 80}
            y={706}
            width={160}
            height={40}
            rx={8}
            fill="#fffaf0"
            {...O}
          />
          <Label x={x} y={736} t={l} size={26} />
        </g>
      );
    })}
    {children}
  </g>
);

// 4 · Paris 1925: hotel room, chandelier, round table, the tower through the window (sepia-gold)
export const Paris1925: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#f3dfb5" />
    <rect x={0} y={0} width={1920} height={60} fill="#e2c387" />
    <Window x={1240} y={150} w={440} h={460} sky="#f9e7c2">
      <path
        d="M 1460 590 L 1430 590 L 1448 480 L 1455 330 L 1460 220 L 1465 330 L 1472 480 L 1490 590 Z"
        fill="#8a6a4a"
        {...O}
        strokeWidth={1.8}
      />
      <path
        d="M 1440 500 L 1480 500 M 1448 420 L 1472 420"
        {...O}
        strokeWidth={1.8}
      />
    </Window>
    <Floor c="#b98a5a" />
    {/* chandelier */}
    <path d="M 760 60 L 760 150" {...O} />
    <path
      d="M 680 150 Q 760 210 840 150"
      fill="none"
      {...O}
      strokeWidth={4}
      stroke="#c9a14a"
    />
    {[690, 730, 760, 790, 830].map((x) => (
      <g key={x}>
        <rect
          x={x - 5}
          y={140}
          width={10}
          height={20}
          fill="#fffaf0"
          {...O}
          strokeWidth={1.6}
        />
        <path
          d={`M ${x} 140 q -6 -12 0 -20 q 6 8 0 20`}
          fill="#ffd27a"
          stroke="none"
        />
      </g>
    ))}
    {/* round table */}
    <ellipse cx={745} cy={700} rx={180} ry={36} fill="#8a2c3c" {...O} />
    <path
      d="M 725 734 L 725 860 M 765 734 L 765 860"
      {...O}
      strokeWidth={8}
      stroke={PAL.woodDark}
    />
    <rect
      x={700}
      y={672}
      width={110}
      height={30}
      rx={4}
      fill="#fffaf0"
      {...O}
      transform="rotate(-4 755 687)"
    />
    {children}
  </g>
);

// 5 · Bank branch: counter with a glass screen, sign, clock
export const BankBranch: React.FC<
  Kids & { readonly back?: React.ReactNode }
> = ({ children, back }) => (
  <g>
    <rect width={1920} height={1080} fill="#d6efe2" />
    <rect
      x={560}
      y={90}
      width={800}
      height={110}
      rx={16}
      fill={PAL.blue}
      {...O}
    />
    <Label x={960} y={166} t="CITY SAVINGS BANK" size={52} fill="#ffffff" />
    <circle cx={1660} cy={250} r={70} fill="#fffaf0" {...O} />
    <path
      d="M 1660 250 L 1660 205 M 1660 250 L 1690 268"
      {...O}
      strokeWidth={4}
    />
    <Floor c="#c8b79a" />
    {back}
    <rect x={820} y={560} width={1000} height={300} fill={PAL.sand} {...O} />
    <rect
      x={800}
      y={540}
      width={1040}
      height={30}
      rx={8}
      fill={PAL.wood}
      {...O}
    />
    <rect
      x={840}
      y={300}
      width={960}
      height={240}
      fill="#e8f6ff"
      opacity={0.55}
      {...O}
    />
    <rect x={1240} y={480} width={150} height={60} rx={6} fill="none" {...O} />
    {children}
  </g>
);

// 6 · A street at dusk: front steps, a parked car (the shoe-box hand-over)
export const DuskStreet: React.FC<Kids & { readonly noCar?: boolean }> = ({
  children,
  noCar,
}) => (
  <g>
    <defs>
      <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7d6fb8" />
        <stop offset="0.6" stopColor="#f4a6a0" />
        <stop offset="1" stopColor="#ffd59e" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#duskSky)" />
    {/* brownstone */}
    <rect x={120} y={180} width={760} height={700} fill="#c9785a" {...O} />
    {[200, 520].map((x) =>
      [260, 470].map((y) => (
        <rect
          key={`${x}${y}`}
          x={x}
          y={y}
          width={180}
          height={150}
          rx={6}
          fill="#ffe7a8"
          {...O}
        />
      )),
    )}
    <rect
      x={380}
      y={640}
      width={150}
      height={240}
      rx={8}
      fill="#5a3a2a"
      {...O}
    />
    <path d="M 340 880 L 570 880 L 600 940 L 310 940 Z" fill="#a7a19a" {...O} />
    {/* street lamp */}
    <path d="M 1000 940 L 1000 520" {...O} strokeWidth={8} stroke="#3b3f4a" />
    <circle cx={1000} cy={510} r={26} fill="#ffe7a8" {...O} />
    <rect x={0} y={940} width={1920} height={140} fill="#6b6f78" />
    <path d="M 0 940 L 1920 940" {...O} />
    {/* car (left out when a scene animates its own) */}
    {!noCar && (
      <g transform="translate(1460 960)">
        <path
          d="M -330 -40 L -330 -120 Q -320 -150 -280 -150 L -180 -150 L -110 -230 L 140 -230 L 220 -150 L 300 -140 Q 340 -130 340 -90 L 340 -40 Z"
          fill="#4f6d8f"
          {...O}
        />
        <path
          d="M -160 -150 L -100 -214 L 10 -214 L 10 -150 Z"
          fill="#cfe6f5"
          {...O}
        />
        <path
          d="M 30 -150 L 30 -214 L 130 -214 L 196 -150 Z"
          fill="#cfe6f5"
          {...O}
        />
        <circle cx={-200} cy={-40} r={48} fill="#2b2b33" {...O} />
        <circle cx={210} cy={-40} r={48} fill="#2b2b33" {...O} />
        <circle cx={-200} cy={-40} r={18} fill="#9aa0aa" {...O} />
        <circle cx={210} cy={-40} r={18} fill="#9aa0aa" {...O} />
      </g>
    )}
    {children}
  </g>
);

// 7 · Small-town Kansas: wide sky, plains, a modest bank, a grain elevator
export const SmallTown: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#bfe6ff" />
    <circle cx={1700} cy={170} r={70} fill="#fff3b0" stroke="none" />
    <path
      d="M 0 700 Q 480 660 960 690 Q 1440 720 1920 680 L 1920 1080 L 0 1080 Z"
      fill="#e9c46a"
      {...O}
    />
    <g transform="translate(1520 700)">
      <rect x={-60} y={-360} width={120} height={360} fill="#d8d2c4" {...O} />
      <rect x={-90} y={-250} width={50} height={250} fill="#c4bdac" {...O} />
      <path d="M -60 -360 L 0 -400 L 60 -360 Z" fill="#a9a293" {...O} />
    </g>
    <g transform="translate(700 880)">
      <rect x={-300} y={-300} width={600} height={300} fill="#e8d9bf" {...O} />
      <path d="M -330 -300 L 0 -400 L 330 -300 Z" fill={PAL.navy} {...O} />
      <rect
        x={-200}
        y={-276}
        width={400}
        height={56}
        rx={6}
        fill="#fffaf0"
        {...O}
      />
      <Label x={0} y={-236} t="HEARTLAND BANK" size={34} />
      {[-240, -160, 160, 240].map((x) => (
        <rect
          key={x}
          x={x - 16}
          y={-200}
          width={32}
          height={200}
          fill="#f7f1e3"
          {...O}
        />
      ))}
      <rect
        x={-60}
        y={-170}
        width={120}
        height={170}
        rx={6}
        fill="#5a3a2a"
        {...O}
      />
    </g>
    <rect x={0} y={880} width={1920} height={200} fill="#cdbb8a" />
    <path d="M 0 880 L 1920 880" {...O} />
    {children}
  </g>
);

// 8 · The compound: rows of desks with phones, a high window with razor wire, a guard by the door (calm, not dark)
export const Compound: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#cfd8e3" />
    <rect
      x={720}
      y={110}
      width={480}
      height={150}
      rx={8}
      fill="#f4c27a"
      {...O}
    />
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        d={`M ${740 + i * 52} 150 l 12 -14 l 12 14 l 12 -14`}
        fill="none"
        {...O}
        strokeWidth={2}
        stroke="#5a5f6a"
      />
    ))}
    <path d="M 720 185 L 1200 185" {...O} strokeWidth={2} stroke="#5a5f6a" />
    <Floor c="#a9b3bf" y={880} />
    <rect
      x={1590}
      y={360}
      width={220}
      height={520}
      rx={8}
      fill="#8a939f"
      {...O}
    />
    <rect
      x={1640}
      y={392}
      width={120}
      height={50}
      rx={4}
      fill="#5a5f6a"
      {...O}
    />
    {[0, 1, 2].map((c) => {
      const x = 420 + c * 470;
      return (
        <g key={c}>
          <rect
            x={x - 150}
            y={680}
            width={300}
            height={24}
            rx={6}
            fill="#8d97a3"
            {...O}
          />
          <rect
            x={x - 140}
            y={704}
            width={14}
            height={176}
            fill="#6b7480"
            {...O}
          />
          <rect
            x={x + 126}
            y={704}
            width={14}
            height={176}
            fill="#6b7480"
            {...O}
          />
          {[-100, -40, 20, 80].map((dx) => (
            <rect
              key={dx}
              x={x + dx}
              y={628}
              width={34}
              height={52}
              rx={6}
              fill="#2c3e57"
              {...O}
              strokeWidth={1.8}
            />
          ))}
          <rect
            x={x - 250}
            y={736}
            width={96}
            height={18}
            rx={6}
            fill="#6b7480"
            {...O}
          />
          <rect
            x={x - 210}
            y={754}
            width={14}
            height={126}
            fill="#5a626d"
            {...O}
          />
        </g>
      );
    })}
    {children}
  </g>
);

// 9 · Hong Kong office: glass wall with the skyline, a desk, a big monitor with a 2 × 2 video grid
export const HKOffice: React.FC<Kids & { readonly glitch?: number }> = ({
  children,
  glitch = 0,
}) => (
  <g>
    <rect width={1920} height={1080} fill="#e6f1fb" />
    <rect x={0} y={80} width={1920} height={560} fill="#bfe0f7" />
    {[
      [60, 330],
      [190, 250],
      [300, 380],
      [430, 180],
      [560, 300],
      [1340, 260],
      [1460, 160],
      [1600, 320],
      [1720, 220],
      [1840, 350],
    ].map(([x, h], i) => (
      <rect
        key={i}
        x={x}
        y={640 - h}
        width={110}
        height={h}
        fill={i % 2 ? "#9fc3d9" : "#88b2cc"}
        {...O}
        strokeWidth={1.6}
      />
    ))}
    {[480, 960, 1440].map((x) => (
      <path
        key={x}
        d={`M ${x} 80 L ${x} 640`}
        {...O}
        strokeWidth={6}
        stroke="#ffffff"
      />
    ))}
    <Floor c="#b8c4cf" y={860} />
    <rect
      x={560}
      y={640}
      width={800}
      height={36}
      rx={8}
      fill="#f2f2f2"
      {...O}
    />
    <rect x={600} y={676} width={30} height={184} fill="#9aa0aa" {...O} />
    <rect x={1290} y={676} width={30} height={184} fill="#9aa0aa" {...O} />
    <rect
      x={700}
      y={300}
      width={520}
      height={320}
      rx={16}
      fill="#2c3e57"
      {...O}
    />
    <rect x={940} y={620} width={40} height={20} fill="#2c3e57" {...O} />
    {[0, 1, 2, 3].map((i) => {
      const x = 720 + (i % 2) * 245;
      const y = 320 + Math.floor(i / 2) * 145;
      return (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width={235}
            height={135}
            rx={8}
            fill={["#f7d7c4", "#d9e8d0", "#e0d6ef", "#f6e3b4"][i]}
            {...O}
            strokeWidth={1.8}
          />
          <circle
            cx={x + 117}
            cy={y + 58}
            r={28}
            fill="#fadcc4"
            {...O}
            strokeWidth={1.8}
            opacity={1 - glitch * 0.5}
          />
          <path
            d={`M ${x + 70} ${y + 135} Q ${x + 117} ${y + 86} ${x + 164} ${y + 135}`}
            fill={["#3d405b", "#2a9d8f", "#8d6a9f", "#457b9d"][i]}
            {...O}
            strokeWidth={1.8}
          />
          <circle
            cx={x + 107}
            cy={y + 55}
            r={3.4}
            fill={INK}
            stroke="none"
            opacity={1 - glitch * 0.5}
          />
          <circle
            cx={x + 127}
            cy={y + 55}
            r={3.4}
            fill={INK}
            stroke="none"
            opacity={1 - glitch * 0.5}
          />
          <path
            d={`M ${x + 108} ${y + 68} Q ${x + 117} ${y + 75} ${x + 126} ${y + 68}`}
            fill="none"
            stroke={INK}
            strokeWidth={2}
            opacity={1 - glitch * 0.5}
          />
          {glitch > 0 && (
            <path
              d={`M ${x + 85} ${y + 40} L ${x + 150} ${y + 40} M ${x + 85} ${y + 58} L ${x + 150} ${y + 58} M ${x + 85} ${y + 76} L ${x + 150} ${y + 76}`}
              stroke="#57d3ff"
              strokeWidth={2}
              opacity={glitch}
            />
          )}
        </g>
      );
    })}
    {children}
  </g>
);
