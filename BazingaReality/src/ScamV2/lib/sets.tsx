// Sets for Story 11 (look-sheet versions, 1920 × 1080 each; the build widens them into Story 03-style travelling sets).
// Calm, bright places with 2–4 props (user rule), every <text> stroke="none", blue vs orange for meaning.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { NEON, PAL } from "./neon";
import { LightPool, NeonLine, circlePath, rectPath } from "./neonFx";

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
const NEON_FILLS: readonly string[] = ["#FF2E88", "#00FFA3", "#00E5FF", "#A855F7", "#FF3B3B", "#246BFD"];
const Floor: React.FC<{ y?: number; c: string; line?: string }> = ({
  y = 860,
  c,
  line,
}) => (
  // v2: neon floors are a dark slab with a glowing edge in that colour (a solid neon floor was too loud)
  NEON_FILLS.includes(c.toUpperCase()) ? (
    <g>
      <rect x={-40} y={y} width={2000} height={1120 - y} fill="#0E1330" />
      <path d={`M -40 ${y} L 1960 ${y}`} stroke={c} strokeWidth={14} opacity={0.22} />
      <path d={`M -40 ${y} L 1960 ${y}`} stroke={c} strokeWidth={3.5} />
    </g>
  ) : (
    <g>
      <rect x={0} y={y} width={1920} height={1080 - y} fill={c} />
      <path d={`M 0 ${y} L 1920 ${y}`} {...O} stroke={line ?? INK} />
    </g>
  )
);
const Window: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  sky: string;
  children?: React.ReactNode;
  /** SparkPlan id for this frame's shooting star (hero windows only) */
  star?: string;
}> = ({ x, y, w, h, sky, children, star }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill={sky} {...O} />
    <g>{children}</g>
    <path
      d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`}
      {...O}
      stroke="#2A3570"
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
      stroke="#272E5E"
    />
    {/* v2: neon window frame */}
    <NeonLine d={rectPath(x, y, w, h, 8)} color={NEON.purple} w={3} glow={0.7} star={star} />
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
      fill="#FF3B3B"
      {...O}
    />
    <rect
      x={-160}
      y={-170}
      width={34}
      height={190}
      rx={10}
      fill="#FF3B3B"
      {...O}
    />
    <rect
      x={-100}
      y={-120}
      width={210}
      height={56}
      rx={8}
      fill="#100B21"
      {...O}
    />
    <Label x={5} y={-80} t="PLAYBOOK" size={36} />
  </g>
);

// 1 · Trump's office: desk + PLAYBOOK, window, lamp, plant
export const HostOffice: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#1A1134" />
    <rect x={0} y={0} width={1920} height={70} fill="#201540" />
    <Window x={1180} y={170} w={520} h={380} sky="#0F222D">
      <path
        d="M 1180 470 L 1260 470 L 1260 380 L 1330 380 L 1330 430 L 1400 430 L 1400 330 L 1470 330 L 1470 450 L 1560 450 L 1560 400 L 1700 400 L 1700 550 L 1180 550 Z"
        fill="#153040"
        {...O}
        strokeWidth={1.6}
      />
    </Window>
    <Floor c="#FF2E88" />
    <rect
      x={380}
      y={640}
      width={820}
      height={40}
      rx={8}
      fill="#2E3770"
      {...O}
    />
    <rect x={420} y={680} width={40} height={180} fill="#272E5E" {...O} />
    <rect x={1120} y={680} width={40} height={180} fill="#272E5E" {...O} />
    <Playbook x={790} y={640} s={0.9} />
    <ellipse cx={500} cy={636} rx={40} ry={9} fill="#15367E" {...O} />
    <path
      d="M 500 630 L 520 540 L 470 500"
      fill="none"
      {...O}
      strokeWidth={6}
      stroke="#15367E"
    />
    <path
      d="M 430 470 L 500 470 L 520 520 L 410 520 Z"
      fill="#FF2E88"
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
        fill="#FF2E88"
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
          fill="#00FFA3"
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
    <rect width={1920} height={1080} fill={dusk ? "#101A2F" : "#0F2E2A"} />
    <Window x={760} y={160} w={400} h={330} sky={dusk ? "#2A1458" : "#0F222D"} star="flatwin">
      <circle
        cx={dusk ? 1060 : 1080}
        cy={dusk ? 420 : 240}
        r={36}
        fill={dusk ? "#FF2E88" : "#AAB4CC"}
        stroke="none"
      />
    </Window>
    <Floor c="#1F143D" />
    {/* sofa */}
    <g transform="translate(330 860)">
      <rect
        x={-260}
        y={-200}
        width={520}
        height={110}
        rx={30}
        fill="#34206A"
        {...O}
      />
      <rect
        x={-280}
        y={-110}
        width={560}
        height={90}
        rx={24}
        fill="#4B2A86"
        {...O}
      />
      <rect
        x={-300}
        y={-160}
        width={60}
        height={140}
        rx={24}
        fill="#4B2A86"
        {...O}
      />
      <rect
        x={240}
        y={-160}
        width={60}
        height={140}
        rx={24}
        fill="#4B2A86"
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
        fill="#0B0E1C"
        {...O}
        transform="rotate(-5 -75 -179)"
      />
      <rect
        x={-20}
        y={-184}
        width={90}
        height={12}
        fill="#120C25"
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
    {/* v2: neon edges on the sofa back and the kitchen table top */}
    <NeonLine d={rectPath(70, 660, 520, 110, 30)} color={NEON.purple} w={2.6} glow={0.7} />
    <NeonLine d={rectPath(1325, 688, 460, 26, 8)} color={NEON.cyan} w={2.4} glow={0.7} />
    {/* floor lamp — v2: a neon tube lamp; its light spills down the wall to the floor */}
    <LightPool cx={700} cy={700} rx={190} ry={230} color={NEON.green} opacity={0.16} />
    <LightPool cx={700} cy={862} rx={170} ry={26} color={NEON.green} opacity={0.4} />
    <path d="M 700 860 L 700 560" stroke="#1A2550" strokeWidth={6} />
    <path d="M 660 860 L 740 860" stroke="#1A2550" strokeWidth={8} strokeLinecap="round" />
    <path d="M 650 560 L 750 560 L 730 500 L 670 500 Z" fill="#0B2A24" stroke="none" />
    <NeonLine d="M 700 856 L 700 562" color={NEON.green} w={3} glow={0.7} />
    <NeonLine d="M 650 560 L 750 560 L 730 500 L 670 500 Z" color={NEON.green} w={4} star="lamp" />
    {children}
  </g>
);

// 3 · Inside Ethan's head: the control room, levers TRUST · FEAR · HURRY · GREED · KINDNESS
export const LEVERS = ["TRUST", "FEAR", "HURRY", "GREED", "KINDNESS"] as const;
export const HeadRoom: React.FC<
  Kids & { readonly down?: readonly number[]; readonly red?: number }
> = ({ children, down = [], red = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#280D24" />
    <path
      d="M 0 0 L 1920 0 L 1920 120 Q 960 200 0 120 Z"
      fill="#31102D"
      {...O}
    />
    <rect width={1920} height={1080} fill="#FF3B3B" opacity={red * 0.22} />
    {/* screen */}
    <rect
      x={640}
      y={190}
      width={640}
      height={300}
      rx={22}
      fill="#15367E"
      {...O}
    />
    <rect
      x={664}
      y={212}
      width={592}
      height={256}
      rx={14}
      fill="#0F222D"
      {...O}
    />
    <Label x={960} y={356} t="OUTSIDE VIEW" size={34} fill="#00E5FF" />
    <NeonLine d={rectPath(640, 190, 640, 300, 22)} color={NEON.cyan} w={3.4} />
    <Floor c="#3B1436" y={880} />
    {/* desk with levers */}
    <rect
      x={380}
      y={690}
      width={1160}
      height={70}
      rx={16}
      fill="#2A1752"
      {...O}
    />
    <rect x={430} y={760} width={1060} height={120} fill="#1E1040" {...O} />
    <NeonLine d={rectPath(380, 690, 1160, 70, 16)} color={NEON.purple} w={3.4} star="console" />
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
            fill="#502C7B"
            {...O}
          />
          <path
            d={isDown ? `M ${x} 660 L ${x + 60} 610` : `M ${x} 660 L ${x} 560`}
            {...O}
            strokeWidth={12}
            stroke="#2A3357"
          />
          <circle
            cx={isDown ? x + 60 : x}
            cy={isDown ? 610 : 560}
            r={22}
            fill={l === "FEAR" ? "#FF2E88" : PAL.blue}
            {...O}
          />
          <NeonLine d={circlePath(isDown ? x + 60 : x, isDown ? 610 : 560, 22)} color={l === "FEAR" || isDown ? NEON.pink : NEON.cyan} w={2.6} />
          <rect
            x={x - 80}
            y={706}
            width={160}
            height={40}
            rx={8}
            fill="#100B21"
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
    <rect width={1920} height={1080} fill="#1A1133" />
    <rect x={0} y={0} width={1920} height={60} fill="#221744" />
    {/* v2: soft glow under the chandelier */}
    <LightPool cx={760} cy={300} rx={420} ry={300} color={NEON.green} opacity={0.12} />
    <Window x={1240} y={150} w={440} h={460} sky="#170F2E" star="suitewin">
      <path
        d="M 1460 590 L 1430 590 L 1448 480 L 1455 330 L 1460 220 L 1465 330 L 1472 480 L 1490 590 Z"
        fill="#2A3267"
        {...O}
        strokeWidth={1.8}
      />
      <path
        d="M 1440 500 L 1480 500 M 1448 420 L 1472 420"
        {...O}
        strokeWidth={1.8}
      />
    </Window>
    <Floor c="#FF2E88" />
    {/* chandelier (v2: a neon arc with glowing candle flames) */}
    <path d="M 760 60 L 760 150" {...O} />
    <path d="M 680 150 Q 760 210 840 150" fill="none" stroke="#2C3870" strokeWidth={6} strokeLinecap="round" />
    <NeonLine d="M 680 150 Q 760 210 840 150" color={NEON.green} w={3.4} star="chandelier" />
    {[690, 730, 760, 790, 830].map((x) => (
      <g key={x}>
        <rect
          x={x - 5}
          y={140}
          width={10}
          height={20}
          fill="#100B21"
          {...O}
          strokeWidth={1.6}
        />
        <path d={`M ${x} 140 q -6 -12 0 -20 q 6 8 0 20`} fill={NEON.green} opacity={0.35} stroke="none" transform={`translate(${x} 130) scale(1.7) translate(${-x} -130)`} />
        <path d={`M ${x} 140 q -6 -12 0 -20 q 6 8 0 20`} fill="#E9FFF6" stroke="none" />
      </g>
    ))}
    {/* round table (v2: dark top, neon rim) */}
    <ellipse cx={745} cy={700} rx={180} ry={36} fill="#2A1F55" {...O} />
    <NeonLine d="M 565 700 A 180 36 0 1 0 925 700 A 180 36 0 1 0 565 700 Z" color={NEON.pink} w={3} glow={0.8} />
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
      fill="#100B21"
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
    <rect width={1920} height={1080} fill="#0F242C" />
    <rect
      x={560}
      y={90}
      width={800}
      height={110}
      rx={16}
      fill={NEON.panel}
      {...O}
      stroke="none"
    />
    {/* v2: neon bank sign */}
    <NeonLine d={rectPath(560, 90, 800, 110, 16)} color={NEON.blue} w={4} />
    <Label x={960} y={166} t="CITY SAVINGS BANK" size={52} fill={NEON.white} />
    <circle cx={1660} cy={250} r={70} fill="#100B21" {...O} />
    <NeonLine d={circlePath(1660, 250, 70)} color={NEON.pink} w={3.2} />
    <path
      d="M 1660 250 L 1660 205 M 1660 250 L 1690 268"
      {...O}
      strokeWidth={4}
    />
    <Floor c="#FF2E88" />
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
      fill="#0C1A23"
      opacity={0.55}
      {...O}
    />
    <rect x={1240} y={480} width={150} height={60} rx={6} fill="none" {...O} />
    {/* v2: neon glass screen (the bank's hero prop) + counter edge */}
    <NeonLine d="M 1190 300 L 840 300 L 840 540 L 1800 540 L 1800 300 L 1420 300" color={NEON.cyan} w={3.2} star="bankcounter" />
    <NeonLine d="M 806 556 L 1834 556" color={NEON.purple} w={2.6} glow={0.7} />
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
        <stop offset="0" stopColor="#2A1458" />
        <stop offset="0.6" stopColor="#1C1339" />
        <stop offset="1" stopColor="#4A1D5C" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#duskSky)" />
    {/* brownstone (v2: dark front, pink neon outline, softly lit windows) */}
    <rect x={120} y={180} width={760} height={700} fill="#2A1F55" {...O} />
    <NeonLine d={rectPath(120, 180, 760, 700, 0)} color={NEON.pink} w={3.6} star="brownstone" />
    {[200, 520].map((x) =>
      [260, 470].map((y) => (
        <rect
          key={`${x}${y}`}
          x={x}
          y={y}
          width={180}
          height={150}
          rx={6}
          fill="#1A1134"
          {...O}
        />
      )),
    )}
    {[200, 520].map((x) =>
      [260, 470].map((y) => (
        <g key={`n${x}${y}`}>
          <rect x={x + 8} y={y + 8} width={164} height={134} rx={4} fill={NEON.cyan} opacity={0.1} stroke="none" />
          <NeonLine d={rectPath(x, y, 180, 150, 6)} color={NEON.cyan} w={2.4} glow={0.6} />
        </g>
      )),
    )}
    <rect
      x={380}
      y={640}
      width={150}
      height={240}
      rx={8}
      fill="#222953"
      {...O}
    />
    <path d="M 340 880 L 570 880 L 600 940 L 310 940 Z" fill="#727FA5" {...O} />
    {/* street lamp */}
    <path d="M 1000 940 L 1000 520" {...O} strokeWidth={8} stroke="#2A3357" />
    <LightPool cx={1000} cy={600} rx={260} ry={300} color={NEON.green} opacity={0.14} />
    <circle cx={1000} cy={510} r={26} fill="#E9FFF6" {...O} />
    <NeonLine d={circlePath(1000, 510, 26)} color={NEON.green} w={3.4} />
    <rect x={0} y={940} width={1920} height={140} fill="#0E1330" />
    <path d="M 0 940 L 1920 940" stroke={NEON.purple} strokeWidth={14} opacity={0.22} />
    <path d="M 0 940 L 1920 940" stroke={NEON.purple} strokeWidth={3.5} />
    {/* car (left out when a scene animates its own) */}
    {!noCar && (
      <g transform="translate(1460 960)">
        <path
          d="M -330 -40 L -330 -120 Q -320 -150 -280 -150 L -180 -150 L -110 -230 L 140 -230 L 220 -150 L 300 -140 Q 340 -130 340 -90 L 340 -40 Z"
          fill="#246BFD"
          {...O}
        />
        <path
          d="M -160 -150 L -100 -214 L 10 -214 L 10 -150 Z"
          fill="#0F202C"
          {...O}
        />
        <path
          d="M 30 -150 L 30 -214 L 130 -214 L 196 -150 Z"
          fill="#0F202C"
          {...O}
        />
        <circle cx={-200} cy={-40} r={48} fill="#252D4D" {...O} />
        <circle cx={210} cy={-40} r={48} fill="#252D4D" {...O} />
        <circle cx={-200} cy={-40} r={18} fill="#7480A6" {...O} />
        <circle cx={210} cy={-40} r={18} fill="#7480A6" {...O} />
      </g>
    )}
    {children}
  </g>
);

// 7 · Small-town Kansas: wide sky, plains, a modest bank, a grain elevator
export const SmallTown: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#0F222D" />
    <circle cx={1700} cy={170} r={70} fill="#AAB4CC" stroke="none" />
    {/* v2: dark plains with a green neon ridge (a solid neon hill was too loud) */}
    <path
      d="M 0 700 Q 480 660 960 690 Q 1440 720 1920 680 L 1920 1080 L 0 1080 Z"
      fill="#0F3B33"
      {...O}
    />
    <NeonLine d="M -20 701 Q 480 660 960 690 Q 1440 720 1940 679" color={NEON.green} w={3} glow={0.8} />
    <g transform="translate(1520 700)">
      <rect x={-60} y={-360} width={120} height={360} fill="#141A35" {...O} />
      <rect x={-90} y={-250} width={50} height={250} fill="#182040" {...O} />
      <path d="M -60 -360 L 0 -400 L 60 -360 Z" fill="#6F7CA3" {...O} />
      <NeonLine d="M -60 0 L -60 -360 L 0 -400 L 60 -360 L 60 0" color={NEON.purple} w={2.6} glow={0.7} />
    </g>
    <g transform="translate(700 880)">
      <rect x={-300} y={-300} width={600} height={300} fill="#1A1134" {...O} />
      <path d="M -330 -300 L 0 -400 L 330 -300 Z" fill="#2A1F55" {...O} />
      <NeonLine d="M -300 0 L -300 -300 L -330 -300 L 0 -400 L 330 -300 L 300 -300 L 300 0" color={NEON.blue} w={3.4} star="townbank" />
      <NeonLine d={rectPath(-200, -276, 400, 56, 6)} color={NEON.cyan} w={2.6} />
      <rect
        x={-200}
        y={-276}
        width={400}
        height={56}
        rx={6}
        fill="#100B21"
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
          fill="#130D26"
          {...O}
        />
      ))}
      <rect
        x={-60}
        y={-170}
        width={120}
        height={170}
        rx={6}
        fill="#222953"
        {...O}
      />
    </g>
    <rect x={0} y={880} width={1920} height={200} fill="#0E1330" />
    <path d="M 0 880 L 1920 880" stroke={NEON.purple} strokeWidth={14} opacity={0.22} />
    <path d="M 0 880 L 1920 880" stroke={NEON.purple} strokeWidth={3.5} />
    {children}
  </g>
);

// 8 · The compound: rows of desks with phones, a high window with razor wire, a guard by the door (calm, not dark)
export const Compound: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#101F31" />
    <rect
      x={720}
      y={110}
      width={480}
      height={150}
      rx={8}
      fill="#211642"
      {...O}
    />
    {Array.from({ length: 9 }, (_, i) => (
      <path
        key={i}
        d={`M ${740 + i * 52} 150 l 12 -14 l 12 14 l 12 -14`}
        fill="none"
        {...O}
        strokeWidth={2}
        stroke="#414A65"
      />
    ))}
    <path d="M 720 185 L 1200 185" {...O} strokeWidth={2} stroke="#414A65" />
    {/* v2: neon on the barred window (hero prop), the door and the desk edges */}
    <NeonLine d={rectPath(720, 110, 480, 150, 8)} color={NEON.purple} w={3.2} star="compoundwin" />
    <NeonLine d={rectPath(1590, 360, 220, 520, 8)} color={NEON.red} w={2.8} glow={0.7} />
    <Floor c="#192142" y={880} />
    <rect
      x={1590}
      y={360}
      width={220}
      height={520}
      rx={8}
      fill="#65739C"
      {...O}
    />
    <rect
      x={1640}
      y={392}
      width={120}
      height={50}
      rx={4}
      fill="#414A65"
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
            fill="#69769F"
            {...O}
          />
          <rect
            x={x - 140}
            y={704}
            width={14}
            height={176}
            fill="#4F5A7B"
            {...O}
          />
          <rect
            x={x + 126}
            y={704}
            width={14}
            height={176}
            fill="#4F5A7B"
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
              fill="#15367E"
              {...O}
              strokeWidth={1.8}
            />
          ))}
          <NeonLine d={`M ${x - 146} 682 L ${x + 146} 682`} color={NEON.cyan} w={2.2} glow={0.6} />
          <rect
            x={x - 250}
            y={736}
            width={96}
            height={18}
            rx={6}
            fill="#4F5A7B"
            {...O}
          />
          <rect
            x={x - 210}
            y={754}
            width={14}
            height={126}
            fill="#424B67"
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
    <rect width={1920} height={1080} fill="#0C1924" />
    <rect x={0} y={80} width={1920} height={560} fill="#102330" />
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
        fill={i % 2 ? "#153040" : "#246BFD"}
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
        stroke="#0B0E1C"
      />
    ))}
    <Floor c="#161D3A" y={860} />
    <rect
      x={560}
      y={640}
      width={800}
      height={36}
      rx={8}
      fill="#0D1122"
      {...O}
    />
    <rect x={600} y={676} width={30} height={184} fill="#7480A6" {...O} />
    <rect x={1290} y={676} width={30} height={184} fill="#7480A6" {...O} />
    <rect
      x={700}
      y={300}
      width={520}
      height={320}
      rx={16}
      fill="#15367E"
      {...O}
    />
    <rect x={940} y={620} width={40} height={20} fill="#15367E" {...O} />
    {/* v2: neon monitor bezel + desk edge */}
    <NeonLine d={rectPath(700, 300, 520, 320, 16)} color={NEON.cyan} w={3.4} star="hkmonitor" />
    <NeonLine d="M 566 642 L 1354 642" color={NEON.purple} w={2.6} glow={0.7} />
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
            fill={["#2A1F3D", "#10272F", "#1A0F2C", "#191133"][i]}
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
            fill={["#15367E", "#00E5FF", "#A855F7", "#246BFD"][i]}
            {...O}
            strokeWidth={1.8}
          />
          <circle
            cx={x + 107}
            cy={y + 55}
            r={3.4}
            fill="#1A1A2E"
            stroke="none"
            opacity={1 - glitch * 0.5}
          />
          <circle
            cx={x + 127}
            cy={y + 55}
            r={3.4}
            fill="#1A1A2E"
            stroke="none"
            opacity={1 - glitch * 0.5}
          />
          <path
            d={`M ${x + 108} ${y + 68} Q ${x + 117} ${y + 75} ${x + 126} ${y + 68}`}
            fill="none"
            stroke="#1A1A2E"
            strokeWidth={2}
            opacity={1 - glitch * 0.5}
          />
          {glitch > 0 && (
            <path
              d={`M ${x + 85} ${y + 40} L ${x + 150} ${y + 40} M ${x + 85} ${y + 58} L ${x + 150} ${y + 58} M ${x + 85} ${y + 76} L ${x + 150} ${y + 76}`}
              stroke="#00E5FF"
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
