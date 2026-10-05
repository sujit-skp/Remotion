import React from "react";
import { important } from "./hide";
import { AbsoluteFill, random } from "remotion";
import { Defs } from "../RedHen/props";
import { Sky, Tint, skyAt as skyAtRH } from "../RedHen/world";
import { ol } from "./cast";
import { Cam, Layer, useView } from "./stage";
import { G, colorMix, mix } from "./theme";

// "Golden Valley" — this film's own look (not the Red Hen meadow): a watercolour sky with a plain glowing sun,
// streaky clouds, lavender mountains, patchwork hills with hedgerows and a river, poplars, a drystone wall,
// a stepping-stone path, a thatched cottage and a stone-and-timber barn. Every shape has a thin self-coloured outline.
//
// Jack's farm, world x: poplars · cottage 620 · veg patch 1000–1450 · barn 2000 · coop 2620 · goat pen 2950–3450.
// Ground line ~ y 740; characters stand around y 880–1000.
export const SPOT = { house: 620, door: 735, veg: 1220, barn: 2000, coop: 2620, pen: 3200, pond: 4150, newBarn: -420, tractor: 1700 };
// On the farm the buildings are drawn bigger than their art, and the cast smaller than in close sets
export const HOUSE_S = 1.35;
export const BARN_S = 1.25;
export const FARM_S = { JACK: 0.52, GOLDIE: 0.62, HENRY: 0.52, GOLDSMITH: 0.52, EMMA: 0.55, NOAH: 0.55, LILY: 0.55 };

export const SKY = {
  day: { top: "#7cc3d6", mid: "#cfeedd", bot: "#fdeec2", sun: 0.85, night: 0, warm: 0 },
  noon: { top: "#6ab9d4", mid: "#c3eadb", bot: "#fdf0c8", sun: 1, night: 0, warm: 0.04 },
  dawn: { top: "#a6b5e2", mid: "#f6cbb8", bot: "#ffe3ad", sun: 0.25, night: 0, warm: 0.1 },
  sunset: { top: "#6b62b0", mid: "#f39c74", bot: "#ffd486", sun: 0.12, night: 0, warm: 0.28 },
  night: { top: "#0f1b3c", mid: "#25385f", bot: "#41557c", sun: -0.3, night: 1, warm: 0 },
} satisfies Record<string, Sky>;
export const skyAt = skyAtRH;

const shade = (c: string, night: number, k = 0.8) => colorMix(c, "#2d3a55", night * k);

// ---------------------------------------------------------------- sky, sun, clouds, mountains
const Streak: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly fill: string; readonly under: string }> = ({ x, y, s, fill, under }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={6} width={300} height={22} rx={11} fill={under} />
    <rect x={-170} y={-8} width={260} height={26} rx={13} fill={fill} />
    <rect x={-60} y={-26} width={200} height={26} rx={13} fill={fill} />
    <rect x={-120} y={-40} width={110} height={20} rx={10} fill={fill} />
  </g>
);
const STREAKS = [
  { x: 300, y: 140, s: 1.1, v: 6 },
  { x: 1100, y: 90, s: 0.9, v: 4 },
  { x: 1750, y: 210, s: 1.2, v: 7 },
  { x: 700, y: 260, s: 0.7, v: 9 },
  { x: 2400, y: 120, s: 1, v: 5 },
];

export const Backdrop: React.FC<{ readonly sky: Sky; readonly t: number; readonly cam: Cam; readonly sunX?: number }> = ({ sky, t, cam, sunX = 1300 }) => {
  const v = useView();
  const sunY = mix(860, 200, Math.max(0, Math.min(1, sky.sun)));
  const cloud = colorMix(colorMix("#fffaf0", "#ffd7c2", sky.warm * 2.5), "#4f5f8f", sky.night);
  const under = colorMix(colorMix("#f3dccb", "#f2a98a", sky.warm * 2.5), "#3d4b78", sky.night);
  return (
    <>
      <defs>
        <linearGradient id="ggSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky.top} />
          <stop offset="0.62" stopColor={sky.mid} />
          <stop offset="1" stopColor={sky.bot} />
        </linearGradient>
        <radialGradient id="ggSunHalo">
          <stop offset="0" stopColor="#fff8d6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff8d6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="url(#ggSky)" />
      {sky.night > 0.02 &&
        new Array(70).fill(true).map((_, i) => (
          <path
            key={i}
            transform={`translate(${random(`gs${i}`) * v.w} ${random(`gt${i}`) * v.h * 0.55}) scale(${0.5 + random(`gu${i}`) * 0.8})`}
            d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5Z"
            fill="#fff6d0"
            opacity={sky.night * (0.5 + 0.5 * Math.sin(t * 2.5 + i))}
          />
        ))}
      <Layer cam={cam} p={0.05}>
        {sky.sun > -0.2 && (
          <g transform={`translate(${sunX} ${sunY})`}>
            <circle r={260} fill="url(#ggSunHalo)" />
            {[150, 120].map((r, i) => (
              <circle key={r} r={r + Math.sin(t * 1.2 + i) * 4} fill="#fff6cf" opacity={0.25} />
            ))}
            <circle r={88} fill={colorMix("#fff1b0", "#ffb36b", sky.warm * 2.5)} {...ol("#ffe08a", 2)} />
          </g>
        )}
        {sky.night > 0.05 && (
          <g transform={`translate(1450 ${mix(900, 200, sky.night)})`} opacity={sky.night}>
            <circle r={90} fill="#fff9d6" opacity={0.18} />
            <circle r={58} fill="#fdf3c8" {...ol("#fdf3c8", 2)} />
            <circle cx={-18} cy={-10} r={10} fill="#efe2a8" />
            <circle cx={16} cy={14} r={7} fill="#efe2a8" />
          </g>
        )}
      </Layer>
      <Layer cam={cam} p={0.12}>
        {STREAKS.map((c, i) => (
          <Streak key={i} x={((c.x + t * c.v + 700) % 3600) - 700} y={c.y} s={c.s} fill={cloud} under={under} />
        ))}
      </Layer>
      <Layer cam={cam} p={0.2}>
        <Mountains night={sky.night} warm={sky.warm} />
      </Layer>
      <Layer cam={cam} p={0.38}>
        <Valley night={sky.night} t={t} />
      </Layer>
    </>
  );
};

const Mountains: React.FC<{ readonly night: number; readonly warm: number }> = ({ night, warm }) => {
  const far = shade(colorMix("#b9b4dd", "#d9a6b8", warm * 2), night, 0.9);
  const near = shade(colorMix("#9fa9d6", "#c993a8", warm * 2), night, 0.9);
  return (
    <g>
      <path d="M-1800 640 L-1300 360 L-1050 470 L-700 300 L-350 480 L0 340 L380 500 L760 330 L1100 470 L1500 290 L1850 460 L2200 350 L2600 500 L3000 330 L3500 480 L3900 640Z" fill={far} {...ol(far, 2)} />
      {[
        [-700, 300],
        [0, 340],
        [760, 330],
        [1500, 290],
        [2200, 350],
        [3000, 330],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} L${x - 70} ${y + 50} Q${x - 30} ${y + 40} ${x} ${y + 58} Q${x + 30} ${y + 40} ${x + 70} ${y + 50}Z`} fill={shade("#fbf7ff", night, 0.7)} />
      ))}
      <path d="M-1800 680 L-1200 500 L-800 600 L-300 470 L200 600 L700 480 L1200 610 L1700 470 L2300 600 L2800 480 L3400 600 L3900 680Z" fill={near} {...ol(near, 2)} />
    </g>
  );
};

// Patchwork hills with hedgerows, a river, a stone bridge and the village
const Valley: React.FC<{ readonly night: number; readonly t: number }> = ({ night, t }) => {
  const hill = shade("#8fc7a0", night);
  const hill2 = shade("#a7d39a", night);
  const hedge = shade("#4e8f5a", night);
  const patches = ["#e9cf6a", "#c9d97a", "#d9b25a", "#a9cf7f", "#efd98a"];
  return (
    <g>
      <path d="M-1500 690 C-1100 600 -700 620 -300 670 C100 600 500 610 900 660 C1300 590 1800 620 2200 670 C2600 600 3100 620 3800 680 L3800 1600 L-1500 1600Z" fill={hill} {...ol(hill, 2)} />
      {new Array(12).fill(true).map((_, i) => {
        const x = -1300 + i * 430;
        const y = 650 + (i % 3) * 14;
        const c = shade(patches[i % 5], night);
        return (
          <g key={i}>
            <path d={`M${x} ${y} Q${x + 190} ${y - 34} ${x + 380} ${y} L${x + 360} ${y + 70} Q${x + 190} ${y + 58} ${x + 20} ${y + 70}Z`} fill={c} {...ol(c, 1.6)} />
            {[0, 1, 2].map((r) => (
              <path key={r} d={`M${x + 40} ${y + 16 + r * 17} Q${x + 190} ${y + 6 + r * 17} ${x + 340} ${y + 16 + r * 17}`} stroke={colorMix(c, "#8a6a2a", 0.25)} strokeWidth={3} fill="none" opacity={0.6} />
            ))}
            {/* hedgerow: a line of little round bushes */}
            {new Array(9).fill(true).map((_, k) => (
              <circle key={k} cx={x + 10 + k * 44} cy={y + 72 + Math.sin(k + i) * 3} r={11} fill={hedge} />
            ))}
          </g>
        );
      })}
      {/* The river with a little stone bridge */}
      <path d="M-1500 760 C-900 720 -500 790 0 760 C500 730 900 790 1400 760 C1900 730 2400 790 3800 750" stroke={shade("#6ec1e0", night)} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M-1500 760 C-900 720 -500 790 0 760 C500 730 900 790 1400 760 C1900 730 2400 790 3800 750" stroke={shade("#b9e6f5", night)} strokeWidth={6} fill="none" strokeDasharray="40 70" strokeDashoffset={-t * 30} strokeLinecap="round" />
      <g transform="translate(980 772)">
        <path d="M-110 6 Q0 -60 110 6 L110 22 L-110 22Z" fill={shade("#c9bfae", night)} {...ol("#c9bfae", 2)} />
        <path d="M-50 22 Q0 -16 50 22Z" fill={shade("#5f8fa6", night)} />
      </g>
      <path d="M-1500 800 C-800 770 0 810 800 790 C1600 770 2400 805 3800 790 L3800 1600 L-1500 1600Z" fill={hill2} {...ol(hill2, 2)} />
      {/* The village on its hill */}
      <g transform="translate(-200 668)">
        {[
          [0, 0, "#f6c6a0"],
          [80, -14, "#fbe3a6"],
          [170, 2, "#cfe3f2"],
          [270, -10, "#f7cdd8"],
          [360, 0, "#d9ebb8"],
        ].map(([x, y, c], i) => {
          const wall = shade(c as string, night);
          const roof = shade(i % 2 ? "#c76b4a" : "#9a5c8c", night);
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={-28} y={-44} width={56} height={44} fill={wall} {...ol(wall, 1.6)} />
              <path d="M-34 -42 L0 -74 L34 -42Z" fill={roof} {...ol(roof, 1.6)} />
              <rect x={-7} y={-28} width={14} height={14} rx={7} fill={night > 0.3 ? "#ffd86b" : "#fff4d6"} />
            </g>
          );
        })}
        <g transform="translate(222 -12)">
          <rect x={-20} y={-130} width={40} height={130} fill={shade("#efe2c6", night)} {...ol("#efe2c6", 1.6)} />
          <path d="M-28 -128 L0 -178 L28 -128Z" fill={shade("#4e8f8a", night)} {...ol("#4e8f8a", 1.6)} />
          <circle cy={-100} r={12} fill="#fffbe8" {...ol("#e8dcc0", 1.6)} />
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- the near band: poplars + hay rolls on a golden field
const Poplar: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly night: number }> = ({ x, y, s, t, night }) => {
  const leaf = shade(x % 2 ? "#5aa66a" : "#4f9a63", night);
  const hi = shade("#7cc285", night);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.1 + x) * 1.4} 0 0)`}>
      <rect x={-7} y={-60} width={14} height={60} fill={shade("#8b6a4a", night)} {...ol("#8b6a4a", 2)} />
      <path d="M0 -330 C40 -280 52 -160 34 -90 C24 -56 -24 -56 -34 -90 C-52 -160 -40 -280 0 -330Z" fill={leaf} {...ol(leaf, 2)} />
      <path d="M-8 -290 C-24 -230 -26 -170 -18 -120" stroke={hi} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  );
};
const HayRoll: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly night: number }> = ({ x, y, s, night }) => {
  const c = shade("#e6c25a", night);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-60} y={-90} width={90} height={90} rx={12} fill={colorMix(c, "#b88a2a", 0.15)} {...ol(c, 2)} />
      <ellipse cx={30} cy={-45} rx={30} ry={45} fill={c} {...ol(c, 2)} />
      <path d="M30 -45 m-16 0 a16 22 0 1 0 32 0 a16 22 0 1 0 -32 0" stroke={colorMix(c, "#8a6a2a", 0.4)} strokeWidth={3} fill="none" />
    </g>
  );
};
const NearBand: React.FC<{ readonly t: number; readonly night: number }> = ({ t, night }) => {
  const field = shade("#e9cf6a", night);
  return (
    <g>
      <path d="M-1600 760 C-600 730 600 750 1800 732 C2800 720 3800 748 5200 736 L5200 820 L-1600 820Z" fill={field} {...ol(field, 2)} />
      {new Array(16).fill(true).map((_, i) => (
        <Poplar key={i} x={-1300 + i * 380 + (i % 3) * 60} y={752} s={0.85 + (i % 4) * 0.08} t={t} night={night} />
      ))}
      {[-700, 300, 1500, 2600, 3500].map((x, i) => (
        <HayRoll key={i} x={x} y={770} s={0.6} night={night} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- ground: mown stripes, drystone wall, stepping stones, wildflower clumps
const CLUMPS = new Array(70).fill(true).map((_, i) => ({ x: -1000 + random(`ccx${i}`) * 5600, y: 800 + Math.pow(random(`ccy${i}`), 0.8) * 400, k: i % 4, ph: random(`ccp${i}`) * 6 }));
const blocked = (x: number, y: number) => (x > 960 && x < 1490 && y > 780 && y < 1000) || (x > 2930 && x < 3470 && y > 770 && y < 990) || (x > 2450 && x < 2800 && y > 780 && y < 860);
const PATH_PTS: [number, number][] = new Array(26).fill(0).map((_, i) => {
  const u = i / 25;
  // cottage door → barn door → coop
  const x = 735 + u * 1950;
  const y = 812 + Math.sin(u * Math.PI) * 150 - u * 10;
  return [x, y];
});

export const Ground: React.FC<{ readonly t: number; readonly night: number }> = ({ t, night }) => {
  const grass = shade("#9fcf72", night, 0.75);
  const stripe = shade("#93c567", night, 0.75);
  const stone = shade("#c8c0b2", night);
  return (
    <g>
      <path d="M-1600 800 C-800 790 0 806 800 796 C1600 788 2400 806 3200 796 C4000 788 4800 802 6600 796 L6600 3400 L-1600 3400Z" fill={grass} />
      {new Array(30).fill(true).map((_, i) => (
        <path key={i} d={`M${-1600 + i * 280} 800 L${-1460 + i * 280} 800 L${-1160 + i * 280} 1400 L${-1300 + i * 280} 1400Z`} fill={stripe} opacity={0.55} />
      ))}
      {/* Drystone wall along the back, with a gap at the path */}
      {new Array(60).fill(true).map((_, i) => {
        const x = -1000 + i * 76;
        if (x > 560 && x < 900) return null;
        const h = 26 + (i % 3) * 6;
        return (
          <g key={i}>
            <rect x={x} y={804 - h} width={72} height={h} rx={12} fill={colorMix(stone, "#a89f90", (i % 4) * 0.12)} {...ol(stone, 1.8)} />
            <rect x={x + 18} y={804 - h - 20} width={50} height={22} rx={10} fill={colorMix(stone, "#b9b0a2", (i % 3) * 0.15)} {...ol(stone, 1.8)} />
          </g>
        );
      })}
      {/* Stepping-stone path */}
      {PATH_PTS.map(([x, y], i) => {
        const c = shade(i % 2 ? "#e6dccb" : "#d8cdb9", night);
        return <ellipse key={i} cx={x + (i % 2 ? 10 : -10)} cy={y} rx={36 + (i % 3) * 4} ry={14} fill={c} {...ol(c, 1.8)} />;
      })}
      {CLUMPS.filter((g) => !blocked(g.x, g.y)).map((g, i) => {
        const s = 0.7 + ((g.y - 800) / 400) * 0.9;
        const blade = shade("#5f9e4a", night);
        return (
          <g key={i} transform={`translate(${g.x} ${g.y}) scale(${s})`}>
            <path d={`M-12 0 Q-16 -24 -22 -34 M0 0 Q${Math.sin(t * 1.5 + g.ph) * 4} -30 2 -44 M12 0 Q16 -22 22 -32`} stroke={blade} strokeWidth={4} strokeLinecap="round" fill="none" />
            {g.k === 0 && (
              <g transform={`rotate(${Math.sin(t * 1.4 + g.ph) * 8} 0 -40)`}>
                {[-10, 0, 10].map((dx, k) => (
                  <circle key={k} cx={dx} cy={-44 - (k % 2) * 8} r={6} fill={shade("#b7a6e6", night)} {...ol("#b7a6e6", 1.4)} />
                ))}
              </g>
            )}
            {g.k === 1 && <circle cx={2} cy={-46} r={7} fill={shade("#fff7e0", night)} {...ol("#f1e3bd", 1.4)} />}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- Jack's thatched cottage: fixed 0 = patched + holey → 1 = new thatch, painted
export const House: React.FC<{ readonly t: number; readonly fixed?: number; readonly lit?: number; readonly door?: number }> = ({ t, fixed = 0, lit = 0, door = 0 }) => {
  const wall = colorMix("#d9c6a5", "#fbf1dc", fixed);
  const beam = colorMix("#8a6a4c", "#7a4f32", fixed);
  const thatch = colorMix("#b99a5c", "#e8c460", fixed);
  const shutter = colorMix("#8aa39a", "#4f8fc6", fixed);
  return (
    <g transform={`translate(${SPOT.house} 790)`}>
      {/* Chimney smoke */}
      {[0, 1, 2].map((i) => {
        const u = (t * 0.25 + i / 3) % 1;
        return <circle key={i} cx={-120 + Math.sin(u * 6 + i) * 16 + u * 40} cy={-430 - u * 220} r={18 + u * 30} fill="#ffffff" opacity={0.5 * (1 - u)} />;
      })}
      <rect x={-150} y={-430} width={56} height={120} fill="#b4aa9b" {...ol("#b4aa9b")} />
      <path d="M-150 -400 L-94 -400 M-150 -370 L-94 -370 M-150 -340 L-94 -340" stroke="#968c7e" strokeWidth={3} />
      {/* Timber-framed walls on a stone footing */}
      <rect x={-200} y={-250} width={400} height={250} fill={wall} {...ol(wall)} />
      <path d="M-200 -170 L200 -170 M-60 -250 L-60 0 M-180 -250 L-120 -170 M180 -250 L120 -170" stroke={beam} strokeWidth={12} />
      <rect x={-206} y={-34} width={412} height={34} fill="#bcb3a4" {...ol("#bcb3a4")} />
      {/* Thatched roof */}
      <path d="M-250 -232 Q-230 -300 -120 -380 Q0 -440 120 -380 Q230 -300 250 -232 Q0 -214 -250 -232Z" fill={thatch} {...ol(thatch)} />
      {[-180, -120, -60, 0, 60, 120, 180].map((x) => (
        <path key={x} d={`M${x} -236 Q${x * 0.8} -300 ${x * 0.55} ${-360 + Math.abs(x) * 0.15}`} stroke={colorMix(thatch, "#7a5a2a", 0.3)} strokeWidth={3.5} fill="none" opacity={0.7} />
      ))}
      <path d="M-240 -238 Q0 -220 240 -238" stroke={colorMix(thatch, "#7a5a2a", 0.35)} strokeWidth={6} fill="none" />
      {fixed < 0.5 && (
        <g opacity={1 - fixed * 2}>
          <path d="M-60 -330 q20 -14 40 0 q-6 18 -22 20 q-16 -4 -18 -20Z" fill="#4a3220" />
          <rect x={60} y={-320} width={60} height={34} rx={6} fill="#c9a36a" {...ol("#c9a36a")} transform="rotate(-10 90 -303)" />
          <path d="M70 -312 l8 8 M84 -316 l8 8" stroke="#8a6a3a" strokeWidth={2.5} />
        </g>
      )}
      {/* Round window with shutters */}
      <g transform="translate(-130 -160)">
        <rect x={-62} y={-40} width={22} height={80} rx={4} fill={shutter} {...ol(shutter)} />
        <rect x={40} y={-40} width={22} height={80} rx={4} fill={shutter} {...ol(shutter)} />
        <circle r={40} fill={lit > 0 ? colorMix("#cfe9f2", "#ffd86b", lit) : "#cfe9f2"} {...ol("#8a6a4c", 3)} />
        <path d="M-40 0 L40 0 M0 -40 L0 40" stroke="#8a6a4c" strokeWidth={5} />
        {fixed > 0.5 && <rect x={-50} y={40} width={100} height={18} rx={6} fill="#9a6b4a" {...ol("#9a6b4a")} />}
        {fixed > 0.5 &&
          [-32, -10, 12, 34].map((x, i) => <circle key={i} cx={x} cy={36} r={9} fill={["#ff8fa8", "#ffd86b", "#c3a6ff", "#ffb07a"][i]} {...ol(["#ff8fa8", "#ffd86b", "#c3a6ff", "#ffb07a"][i], 1.6)} />)}
      </g>
      {/* Arched door (swings open as door 0 → 1) */}
      <path d="M30 0 L30 -140 Q85 -200 140 -140 L140 0Z" fill="#3a2418" {...ol("#3a2418")} />
      <g transform={`translate(30 0) scale(${1 - door * 0.8} 1)`}>
        <path d="M0 0 L0 -140 Q55 -200 110 -140 L110 0Z" fill={colorMix("#9a6b4a", "#4f8fc6", fixed)} {...ol(colorMix("#9a6b4a", "#4f8fc6", fixed))} />
        <path d="M36 -10 L36 -150 M74 -10 L74 -150" stroke={colorMix("#7a5236", "#3f74a6", fixed)} strokeWidth={4} />
        <circle cx={90} cy={-80} r={7} fill={G.gold} {...ol(G.gold, 1.6)} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- vegetable patch (raised wooden bed)
export const VegPatch: React.FC<{ readonly t: number; readonly grow?: number; readonly wet?: number }> = ({ t, grow = 1, wet = 0 }) => {
  const soil = colorMix("#9a6a45", "#6e4a2e", wet);
  const plank = "#b98a5a";
  return (
    <g>
      <path d="M990 800 L1460 800 L1490 990 L960 990Z" fill={soil} {...ol(soil, 2.2)} />
      <path d="M960 990 L1490 990 L1490 1012 L960 1012Z" fill={plank} {...ol(plank, 2.2)} />
      <path d="M990 800 L1460 800" stroke={plank} strokeWidth={10} />
      {[0, 1, 2].map((r) => {
        const y = 830 + r * 62;
        return (
          <g key={r}>
            {new Array(6).fill(true).map((_, c) => {
              const x = 1030 + c * 80 + (r % 2) * 20;
              const s = (0.75 + r * 0.12) * grow;
              const sway = Math.sin(t * 2 + c + r) * 4;
              return r === 1 ? (
                <g key={c} transform={`translate(${x} ${y + 10}) scale(${s})`}>
                  <circle cx={0} cy={-18} r={22} fill="#9ad67a" {...ol("#9ad67a")} />
                  <path d="M-16 -14 Q-8 -28 0 -14 Q8 -28 16 -14" stroke="#5f9e4a" strokeWidth={3} fill="none" />
                  <circle cx={0} cy={-20} r={10} fill="#c6eba6" />
                </g>
              ) : (
                <g key={c} transform={`translate(${x} ${y + 10}) scale(${s}) rotate(${sway})`}>
                  <path d="M0 0 L-10 -34 M0 0 L0 -40 M0 0 L10 -34" stroke="#5aa64e" strokeWidth={5} strokeLinecap="round" />
                  <path d="M-10 2 L10 2 L0 12Z" fill="#ff9a4a" {...ol("#ff9a4a", 1.4)} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- Goldie's barn: stone base, timber top, thatched gable, green doors
export const Barn: React.FC<{ readonly door?: number; readonly glow?: number; readonly t: number }> = ({ door = 0, glow = 0, t }) => {
  const stone = "#c9c0b0";
  const timber = "#b98557";
  const thatch = "#d9b356";
  const doorC = "#5f9e7a";
  return (
    <g transform={`translate(${SPOT.barn} 790)`}>
      {/* timber gable */}
      <path d="M-200 -170 L-200 -260 L0 -400 L200 -260 L200 -170Z" fill={timber} {...ol(timber)} />
      {[-150, -100, -50, 0, 50, 100, 150].map((x) => (
        <path key={x} d={`M${x} -172 L${x} ${-262 - (200 - Math.abs(x)) * 0.68}`} stroke={colorMix(timber, "#6b4226", 0.35)} strokeWidth={3} />
      ))}
      {/* stone lower half */}
      <rect x={-200} y={-172} width={400} height={172} fill={stone} {...ol(stone)} />
      {new Array(18).fill(true).map((_, i) => {
        const r = Math.floor(i / 6);
        const c = i % 6;
        return <rect key={i} x={-190 + c * 64 + (r % 2) * 30} y={-160 + r * 52} width={50} height={36} rx={10} fill={colorMix(stone, "#a89f90", ((i * 7) % 5) * 0.08)} {...ol(stone, 1.6)} />;
      })}
      {/* thatch */}
      <path d="M-250 -238 L0 -440 L250 -238 Q236 -222 214 -232 L0 -404 L-214 -232 Q-236 -222 -250 -238Z" fill={thatch} {...ol(thatch)} />
      <path d="M-230 -244 L0 -424 L230 -244" stroke={colorMix(thatch, "#8a6a2a", 0.3)} strokeWidth={5} fill="none" />
      {/* loft door */}
      <rect x={-40} y={-330} width={80} height={70} rx={8} fill="#7a5236" {...ol("#7a5236")} />
      <path d="M0 -330 L0 -260" stroke="#5a3a22" strokeWidth={4} />
      {/* doorway with the golden glow, then two green doors that slide apart */}
      <path d="M-100 0 L-100 -160 Q0 -230 100 -160 L100 0Z" fill={colorMix("#2b1a10", "#ffcf4d", glow * (0.75 + Math.sin(t * 4) * 0.1))} {...ol("#2b1a10")} />
      <g transform={`translate(${-door * 92} 0)`}>
        <path d="M-100 0 L-100 -160 Q-50 -200 0 -196 L0 0Z" fill={doorC} {...ol(doorC)} />
        <path d="M-80 -20 L-20 -160 M-80 -160 L-20 -20" stroke={colorMix(doorC, "#2f5f45", 0.4)} strokeWidth={5} />
      </g>
      <g transform={`translate(${door * 92} 0)`}>
        <path d="M100 0 L100 -160 Q50 -200 0 -196 L0 0Z" fill={doorC} {...ol(doorC)} />
        <path d="M80 -20 L20 -160 M80 -160 L20 -20" stroke={colorMix(doorC, "#2f5f45", 0.4)} strokeWidth={5} />
      </g>
      {/* a lantern on a hook */}
      <path d="M130 -200 L160 -200 L160 -186" stroke="#5a3a22" strokeWidth={4} fill="none" />
      <rect x={150} y={-186} width={22} height={30} rx={5} fill="#ffe08a" {...ol("#c9a040", 2)} />
      {/* hay bale */}
      <g transform="translate(-270 0)">
        <rect x={-60} y={-66} width={120} height={66} rx={14} fill={G.straw} {...ol(G.straw)} />
        <path d="M-60 -34 L60 -34" stroke="#c9963a" strokeWidth={5} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- chicken coop + goat pen
export const Coop: React.FC = () => (
  <g transform={`translate(${SPOT.coop} 780)`}>
    {[-80, 80].map((x) => (
      <rect key={x} x={x - 6} y={-70} width={12} height={70} fill="#8b6a4a" {...ol("#8b6a4a")} />
    ))}
    <rect x={-110} y={-200} width={220} height={130} rx={8} fill="#a9c9a0" {...ol("#a9c9a0")} />
    <path d="M-130 -196 L0 -280 L130 -196Z" fill="#c9634a" {...ol("#c9634a")} />
    <path d="M-40 -70 Q-40 -150 0 -150 Q40 -150 40 -70Z" fill="#3a2418" />
    <path d="M30 -70 L110 0" stroke="#b98a5a" strokeWidth={12} strokeLinecap="round" />
    <circle cx={-70} cy={-160} r={14} fill="#fff4e6" {...ol("#d9c9a8")} />
  </g>
);

export const PEN = { x0: 2950, x1: 3450 };
export const PenFence: React.FC<{ readonly front?: boolean }> = ({ front }) => {
  const y = front ? 980 : 800;
  const wood = "#a9a094";
  return (
    <g>
      {new Array(6).fill(true).map((_, i) => {
        const x = PEN.x0 + i * ((PEN.x1 - PEN.x0) / 5);
        return <rect key={i} x={x - 10} y={y - 110} width={20} height={110} rx={4} fill={wood} {...ol(wood)} transform={`rotate(${Math.sin(i * 2.1) * 3} ${x} ${y})`} />;
      })}
      {[y - 86, y - 44].map((yy, k) => (
        <path key={yy} d={`M${PEN.x0 - 24} ${yy} L${PEN.x1 + 24} ${yy + (k ? -4 : 4)}`} stroke={wood} strokeWidth={14} strokeLinecap="round" />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- the whole farm under a camera
export const Farm: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly sky: Sky;
  readonly fixed?: number;
  readonly lit?: number;
  readonly houseDoor?: number;
  readonly barnDoor?: number;
  readonly glow?: number;
  readonly wet?: number;
  readonly rich?: number; // 0 → 1: the big new barn, flower boxes and the parked red tractor appear
  readonly tractor?: boolean; // draw the parked tractor (default: when rich > 0.5); scenes that drive it pass false and draw their own
  readonly behind?: React.ReactNode; // world layer, behind the set pieces
  readonly children?: React.ReactNode; // world layer, in front of the set
  readonly front?: React.ReactNode; // world layer, in front of the front fence
  readonly overlay?: React.ReactNode; // screen space
}> = ({ t, cam, sky, fixed = 0, lit = 0, houseDoor = 0, barnDoor = 0, glow = 0, wet = 0, rich = 0, tractor, behind, children, front, overlay }) => {
  const v = useView();
  return (
    <AbsoluteFill style={{ backgroundColor: sky.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <Backdrop sky={sky} t={t} cam={cam} sunX={1300} />
        <Layer cam={cam} p={0.65}>
          <NearBand t={t} night={sky.night} />
        </Layer>
        <Layer cam={cam} p={1}>
          <Ground t={t} night={sky.night} />
          <Pond t={t} night={sky.night} />
          {rich > 0.01 && (
            <g transform={`translate(${SPOT.newBarn} 790) scale(${backOutClamp(rich) * 1.3}) translate(${-SPOT.newBarn} -790)`}>
              <NewBarn />
            </g>
          )}
          {behind}
          <g transform={`translate(${SPOT.house} 790) scale(${HOUSE_S}) translate(${-SPOT.house} -790)`}>
            <House t={t} fixed={fixed} lit={lit} door={houseDoor} />
          </g>
          <VegPatch t={t} wet={wet} />
          <g transform={`translate(${SPOT.barn} 790) scale(${BARN_S}) translate(${-SPOT.barn} -790)`}>
            <Barn t={t} door={barnDoor} glow={glow} />
          </g>
          <Coop />
          <PenFence />
          {(tractor ?? rich > 0.5) && (
            <g transform={`translate(${SPOT.tractor} 900)`}>
              <Tractor t={t} />
            </g>
          )}
          {children}
          <PenFence front />
          {front}
        </Layer>
        <Tint sky={sky} />
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- inside the barn (a wide room; floor y 760)
export const NEST = { x: 1240, y: 880 }; // the nest's rim centre
export const POST = { x: 560, y: 960 };
export const BarnInside: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly light?: number; // daylight through the window 0..1 (0 = night)
  readonly glow?: number; // golden glow from the nest
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, light = 1, glow = 0, behind, children, front, overlay }) => {
  const v = useView();
  const dark = 1 - light;
  const d = (c: string) => colorMix(c, "#262040", dark * 0.82);
  const wall = d("#d2a878");
  const plank = d("#c09468");
  const stone = d("#c9c0b0");
  const beam = d("#9a6b44");
  const floor = d("#e8c98a");
  return (
    <AbsoluteFill style={{ backgroundColor: wall }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <defs>
          <radialGradient id="ggNestGlow">
            <stop offset="0" stopColor="#fff3a3" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#ffd84d" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffd84d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ggBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff6cf" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff6cf" stopOpacity="0" />
          </linearGradient>
        </defs>
        <Layer cam={cam} p={1}>
          <rect x={-1200} y={-1400} width={4400} height={2200} fill={wall} />
          {new Array(40).fill(true).map((_, i) => (
            <path key={i} d={`M${-1200 + i * 110} -1400 L${-1200 + i * 110} 500`} stroke={plank} strokeWidth={4} />
          ))}
          {/* stone lower wall */}
          <rect x={-1200} y={500} width={4400} height={270} fill={stone} />
          {new Array(120).fill(true).map((_, i) => {
            const r = Math.floor(i / 40);
            const c = i % 40;
            const sc = colorMix(stone, d("#a89f90"), ((i * 7) % 5) * 0.1);
            return <rect key={i} x={-1200 + c * 112 + (r % 2) * 50} y={512 + r * 84} width={96} height={70} rx={18} fill={sc} {...ol(stone, 1.8)} />;
          })}
          {/* Beams */}
          <rect x={-1200} y={120} width={4400} height={40} fill={beam} {...ol(beam, 2)} />
          {[-300, 300, 1000, 1700, 2300].map((x) => (
            <rect key={x} x={x - 24} y={120} width={48} height={650} fill={beam} {...ol(beam, 2)} />
          ))}
          {/* Window: day sky or night with the moon */}
          <g transform="translate(1600 330)">
            <path d="M-130 110 L-130 -40 Q0 -150 130 -40 L130 110Z" fill={colorMix("#bfe6f0", "#16204a", dark)} {...ol(beam, 3)} />
            {dark > 0.5 && <circle cx={50} cy={-30} r={30} fill="#fff6c4" opacity={dark} />}
            {dark < 0.5 && <path d="M-130 60 Q-40 20 40 50 Q90 30 130 44 L130 110 L-130 110Z" fill="#a9d39a" opacity={1 - dark * 2} />}
            <path d="M0 -94 L0 110 M-130 30 L130 30" stroke={beam} strokeWidth={8} />
          </g>
          <path d="M1480 430 L1720 430 L1500 900 L1060 900Z" fill="url(#ggBeam)" opacity={light * 0.8} />
          {/* Tools on the wall */}
          <g transform="translate(260 300)">
            <rect x={-5} y={-130} width={10} height={290} rx={5} fill={d("#b98a5a")} {...ol("#b98a5a", 1.8)} />
            <path d="M-34 160 L34 160 L26 214 L-26 214Z" fill={d("#a9b2c0")} {...ol("#a9b2c0", 1.8)} />
            <rect x={115} y={-100} width={10} height={260} rx={5} fill={d("#b98a5a")} {...ol("#b98a5a", 1.8)} />
            <path d="M92 160 L148 160 M98 160 L98 206 M111 160 L111 210 M124 160 L124 210 M138 160 L138 206" stroke={d("#8a93a3")} strokeWidth={5} strokeLinecap="round" />
          </g>
          {/* Floor */}
          <rect x={-1200} y={760} width={4400} height={1400} fill={floor} />
          <path d="M-1200 760 L3200 760" stroke={d("#b99a5e")} strokeWidth={3} />
          {new Array(60).fill(true).map((_, i) => {
            const x = -1100 + random(`bs${i}`) * 4200;
            const y = 790 + random(`bt${i}`) * 300;
            return <path key={i} d={`M${x} ${y} l${18 + random(`bu${i}`) * 20} ${-6 + random(`bv${i}`) * 12}`} stroke={d("#d2a94a")} strokeWidth={4} strokeLinecap="round" />;
          })}
          {/* Hay bales at the back */}
          {[
            [1850, 800, 1.2],
            [1980, 800, 1.1],
            [1910, 720, 1],
            [-80, 800, 1.1],
          ].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <rect x={-60} y={-70} width={120} height={70} rx={14} fill={d(G.straw)} {...ol(G.straw, 2)} />
              <path d="M-60 -36 L60 -36" stroke={d("#c9963a")} strokeWidth={5} />
            </g>
          ))}
          {/* The wooden post Jack taps the egg on */}
          <rect x={POST.x - 32} y={140} width={64} height={POST.y - 140} fill={d("#a8743f")} {...ol("#a8743f", 2.2)} />
          <path d={`M${POST.x - 10} 300 L${POST.x - 6} 520 M${POST.x + 12} 600 L${POST.x + 14} 820`} stroke={d("#8a5a30")} strokeWidth={3} />
          {glow > 0.01 && <circle cx={NEST.x} cy={NEST.y - 40} r={360} fill="url(#ggNestGlow)" opacity={glow * (0.85 + Math.sin(t * 3.4) * 0.15)} />}
          {behind}
          <NestBack x={NEST.x} y={NEST.y} dark={dark} />
          {children}
          <NestFront x={NEST.x} y={NEST.y} dark={dark} />
          {front}
        </Layer>
        {dark > 0.01 && <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="#10183a" opacity={dark * 0.3} style={{ mixBlendMode: "multiply" }} />}
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// The nest: a straw ring on a low crate; draw NestBack, then whatever sits in it, then NestFront
export const NestBack: React.FC<{ readonly x: number; readonly y: number; readonly dark?: number }> = ({ x, y, dark = 0 }) => {
  const d = (c: string) => colorMix(c, "#262040", dark * 0.8);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-170} y={10} width={340} height={110} rx={6} fill={d("#c08a55")} {...ol("#c08a55", 2.2)} />
      <path d="M-170 64 L170 64" stroke={d("#9a6a3a")} strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={160} ry={46} fill={d("#ddb34e")} {...ol("#ddb34e", 2.2)} />
      <ellipse cx={0} cy={4} rx={118} ry={28} fill={d("#b98a38")} />
    </g>
  );
};
export const NestFront: React.FC<{ readonly x: number; readonly y: number; readonly dark?: number }> = ({ x, y, dark = 0 }) => {
  const d = (c: string) => colorMix(c, "#262040", dark * 0.8);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-160 0 Q-150 46 0 50 Q150 46 160 0 Q120 26 0 30 Q-120 26 -160 0Z" fill={d(G.straw)} {...ol(G.straw, 2.2)} />
      {new Array(14).fill(true).map((_, i) => {
        const a = -150 + i * 23;
        return <path key={i} d={`M${a} ${20 + Math.abs(a) * -0.06} l${random(`ns${i}`) * 30 - 15} ${-26 - random(`nt${i}`) * 14}`} stroke={d("#d2a23a")} strokeWidth={4} strokeLinecap="round" />;
      })}
    </g>
  );
};

const backOutClamp = (u: number) => (u >= 1 ? 1 : Math.max(0, 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2)));

// ---------------------------------------------------------------- the pond beyond the goat pen (reeds where Goldie hides)
export const POND = { cx: SPOT.pond, cy: 920, rx: 330, ry: 80 };
export const Pond: React.FC<{ readonly t: number; readonly night: number }> = ({ t, night }) => {
  const water = shade("#7cc6e0", night);
  const reed = shade("#6aa35a", night);
  return (
    <g>
      <ellipse cx={POND.cx} cy={POND.cy + 6} rx={POND.rx + 20} ry={POND.ry + 14} fill={shade("#c9b48a", night)} {...ol("#c9b48a", 2)} />
      <ellipse cx={POND.cx} cy={POND.cy} rx={POND.rx} ry={POND.ry} fill={water} {...ol("#7cc6e0", 2)} />
      <ellipse cx={POND.cx - 50} cy={POND.cy - 16} rx={POND.rx * 0.6} ry={POND.ry * 0.4} fill={shade("#b3e2f0", night)} opacity={0.7} />
      {[0, 1, 2].map((i) => {
        const u = (t * 0.35 + i / 3) % 1;
        return <ellipse key={i} cx={POND.cx + 90} cy={POND.cy + 8} rx={20 + u * 80} ry={6 + u * 20} fill="none" stroke="#ffffff" strokeWidth={2.5} opacity={0.6 * (1 - u)} />;
      })}
      <PondReeds t={t} night={night} side={-1} />
      <PondReeds t={t} night={night} side={1} />
      <ellipse cx={POND.cx - 160} cy={POND.cy + 26} rx={30} ry={11} fill={reed} {...ol("#6aa35a", 1.6)} />
      <circle cx={POND.cx - 166} cy={POND.cy + 20} r={8} fill={shade("#ffb3c7", night)} {...ol("#ffb3c7", 1.4)} />
    </g>
  );
};
// A clump of tall reeds at one end of the pond (draw again in front of a hiding goose with front=true)
export const PondReeds: React.FC<{ readonly t: number; readonly night: number; readonly side: number; readonly front?: boolean }> = ({ t, night, side, front }) => {
  const reed = shade("#6aa35a", night);
  const head = shade("#9a6b44", night);
  const x0 = POND.cx + side * (POND.rx - 30);
  const n = front ? 7 : 5;
  return (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const x = x0 + (i - n / 2) * 18 * side;
        const h = 150 + ((i * 37) % 60) + (front ? 30 : 0);
        const y = POND.cy + (front ? 40 : -10);
        return (
          <g key={i} transform={`rotate(${Math.sin(t * 1.5 + i) * 4} ${x} ${y})`}>
            <path d={`M${x} ${y} Q${x + 6} ${y - h * 0.5} ${x + 2} ${y - h}`} stroke={reed} strokeWidth={6} fill="none" strokeLinecap="round" />
            <rect x={x - 5} y={y - h - 30} width={14} height={36} rx={7} fill={head} {...ol("#9a6b44", 1.6)} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- what Jack buys: the big new barn and a shiny red tractor
export const NewBarn: React.FC = () => {
  const wall = "#e8634a";
  const roof = "#6b8fb8";
  return (
    <g transform={`translate(${SPOT.newBarn} 790)`}>
      <path d="M-180 0 L-180 -220 L0 -330 L180 -220 L180 0Z" fill={wall} {...ol(wall)} />
      <path d="M-206 -214 L0 -350 L206 -214" stroke={roof} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x={-70} y={-150} width={140} height={150} fill="#fff4e6" {...ol("#fff4e6")} />
      <rect x={-60} y={-140} width={120} height={140} fill="#c94a35" {...ol("#c94a35")} />
      <path d="M-60 -140 L60 0 M60 -140 L-60 0" stroke="#fff4e6" strokeWidth={8} />
      <circle cx={0} cy={-250} r={26} fill="#fff4e6" {...ol("#fff4e6")} />
      <path d="M-14 -250 L14 -250 M0 -264 L0 -236" stroke="#c94a35" strokeWidth={5} />
    </g>
  );
};

// Tractor (~260 px long, side-on, facing +x). wheel = rotation in degrees; origin at the ground under the middle.
// SEAT is where a driver sits (Jack's feet origin with seat=1 goes there).
export const TRACTOR_SEAT: [number, number] = [-40, -150];
const TractorArt: React.FC<{ readonly t: number; readonly wheel?: number; readonly bounce?: number; readonly driver?: React.ReactNode }> = ({ t, wheel = 0, bounce = 0, driver }) => {
  const red = "#e8473c";
  const dark = "#3a3a44";
  const b = Math.sin(t * 18) * 2 * bounce;
  return (
    <g>
      <g transform={`translate(0 ${b})`}>
        {driver && <g transform={`translate(${TRACTOR_SEAT[0]} ${TRACTOR_SEAT[1]})`}>{driver}</g>}
        {/* cab frame */}
        <path d="M-110 -150 L-100 -260 L10 -260 L20 -150" stroke="#c9c9d2" strokeWidth={10} fill="none" strokeLinejoin="round" />
        <rect x={-116} y={-272} width={140} height={20} rx={8} fill={red} {...ol(red)} />
        {/* body + bonnet */}
        <path d="M-120 -60 L-120 -150 L20 -150 L30 -110 L140 -110 L150 -60Z" fill={red} {...ol(red)} />
        <rect x={40} y={-104} width={96} height={36} rx={6} fill="#f2f2f2" {...ol("#f2f2f2")} />
        {[52, 68, 84, 100, 116].map((x) => (
          <path key={x} d={`M${x} -100 L${x} -72`} stroke="#9a9aa8" strokeWidth={3} />
        ))}
        <rect x={110} y={-150} width={14} height={44} rx={4} fill={dark} />
        {[0, 1, 2].map((i) => {
          const u = (t * 1.6 + i / 3) % 1;
          return <circle key={i} cx={117 + u * 30} cy={-160 - u * 90} r={8 + u * 14} fill="#e8e4dc" opacity={0.6 * (1 - u) * (bounce > 0 ? 1 : 0.4)} />;
        })}
        <circle cx={146} cy={-86} r={9} fill="#fff3a0" {...ol("#fff3a0", 2)} />
      </g>
      {/* wheels */}
      <g transform={`translate(-70 -66) rotate(${wheel})`}>
        <circle r={66} fill={dark} {...ol(dark)} />
        <circle r={36} fill="#ffd23f" {...ol("#ffd23f")} />
        {[0, 60, 120].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M-30 0 L30 0" stroke="#d9a520" strokeWidth={6} />
        ))}
      </g>
      <g transform={`translate(110 -38) rotate(${wheel * 1.7})`}>
        <circle r={38} fill={dark} {...ol(dark)} />
        <circle r={20} fill="#ffd23f" {...ol("#ffd23f")} />
        <path d="M-16 0 L16 0 M0 -16 L0 16" stroke="#d9a520" strokeWidth={5} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- any outdoor place in the Golden Valley (Henry's farm, the hill, the village green)
export const Outdoor: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly sky: Sky;
  readonly band?: boolean; // the poplar + hay band behind (default on)
  readonly path?: boolean; // the stepping-stone path (default off)
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, sky, band = true, behind, children, front, overlay }) => {
  const v = useView();
  return (
    <AbsoluteFill style={{ backgroundColor: sky.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <Backdrop sky={sky} t={t} cam={cam} sunX={1300} />
        {band && (
          <Layer cam={cam} p={0.65}>
            <NearBand t={t} night={sky.night} />
          </Layer>
        )}
        <Layer cam={cam} p={1}>
          <OpenGround t={t} night={sky.night} />
          {behind}
          {children}
          {front}
        </Layer>
        <Tint sky={sky} />
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};
// The Golden Valley ground without the farm path (for places away from Jack's farm)
const OpenGround: React.FC<{ readonly t: number; readonly night: number }> = ({ t, night }) => {
  const grass = shade("#9fcf72", night, 0.75);
  const stripe = shade("#93c567", night, 0.75);
  return (
    <g>
      <path d="M-1600 800 C-800 790 0 806 800 796 C1600 788 2400 806 3200 796 C4000 788 4800 802 6600 796 L6600 3400 L-1600 3400Z" fill={grass} />
      {new Array(30).fill(true).map((_, i) => (
        <path key={i} d={`M${-1600 + i * 280} 800 L${-1460 + i * 280} 800 L${-1160 + i * 280} 1400 L${-1300 + i * 280} 1400Z`} fill={stripe} opacity={0.55} />
      ))}
      {CLUMPS.map((g, i) => {
        const s = 0.7 + ((g.y - 800) / 400) * 0.9;
        return (
          <g key={i} transform={`translate(${g.x} ${g.y}) scale(${s})`}>
            <path d={`M-12 0 Q-16 -24 -22 -34 M0 0 Q${Math.sin(t * 1.5 + g.ph) * 4} -30 2 -44 M12 0 Q16 -22 22 -32`} stroke={shade("#5f9e4a", night)} strokeWidth={4} strokeLinecap="round" fill="none" />
            {g.k === 1 && <circle cx={2} cy={-46} r={7} fill={shade("#fff7e0", night)} {...ol("#f1e3bd", 1.4)} />}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- Henry's place: an old apple tree with a bench, his blue cottage
export const AppleTree: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly night?: number }> = ({ x, y, s = 1, t, night = 0 }) => {
  const trunk = shade("#8b6240", night);
  const leaf = shade("#5aa66a", night);
  const leaf2 = shade("#6cb878", night);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 0.9) * 0.6})`}>
      <path d="M-40 0 C-30 -90 -46 -180 -20 -260 L22 -260 C44 -180 30 -90 44 0Z" fill={trunk} {...ol("#8b6240")} />
      <path d="M-14 -220 C-90 -260 -150 -270 -210 -300 M14 -230 C80 -270 150 -280 200 -310" stroke={trunk} strokeWidth={22} strokeLinecap="round" fill="none" />
      {[
        [-170, -330, 110],
        [170, -340, 110],
        [0, -420, 150],
        [-90, -440, 100],
        [100, -450, 100],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? leaf2 : leaf} {...ol("#5aa66a", 2.2)} />
      ))}
      {[
        [-180, -300],
        [-120, -380],
        [-40, -330],
        [60, -400],
        [140, -320],
        [200, -360],
        [10, -470],
        [-70, -480],
      ].map(([ax, ay], i) => (
        <g key={i}>
          <circle cx={ax} cy={ay} r={16} fill={shade("#ef5a4a", night)} {...ol("#ef5a4a", 1.8)} />
          <circle cx={ax - 5} cy={ay - 5} r={4} fill="#ffffff" opacity={0.7} />
        </g>
      ))}
    </g>
  );
};
// A garden bench, seat top ~70 above y. Sitters stand their feet origin at (seatX, y + 4) with seat: 1 — leave
// room at both ends so the bench shows. Draw it in `behind`.
export const Bench: React.FC<{ readonly x: number; readonly y: number; readonly w?: number }> = ({ x, y, w = 300 }) => {
  const wood = "#b98a5a";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-250} width={w} height={26} rx={8} fill={wood} {...ol(wood)} />
      <rect x={-w / 2} y={-206} width={w} height={26} rx={8} fill={wood} {...ol(wood)} />
      {[-w / 2 + 16, w / 2 - 34].map((lx) => (
        <rect key={lx} x={lx} y={-250} width={18} height={250} rx={5} fill="#8b6240" {...ol("#8b6240")} />
      ))}
      <rect x={-w / 2 - 14} y={-84} width={w + 28} height={30} rx={9} fill={wood} {...ol(wood)} />
    </g>
  );
};
export const HenryCottage: React.FC<{ readonly x: number; readonly night?: number }> = ({ x, night = 0 }) => {
  const wall = shade("#cfe3f2", night);
  const roof = shade("#5b7fa6", night);
  return (
    <g transform={`translate(${x} 790) scale(1.2)`}>
      <rect x={-170} y={-220} width={340} height={220} fill={wall} {...ol("#cfe3f2")} />
      <path d="M-200 -210 L0 -350 L200 -210Z" fill={roof} {...ol("#5b7fa6")} />
      <rect x={-40} y={-140} width={80} height={140} rx={10} fill={shade("#a8643f", night)} {...ol("#a8643f")} />
      <rect x={-140} y={-170} width={70} height={60} rx={6} fill={night > 0.3 ? "#ffd86b" : "#fff4d6"} {...ol("#8a7a6a", 2)} />
      <rect x={70} y={-170} width={70} height={60} rx={6} fill={night > 0.3 ? "#ffd86b" : "#fff4d6"} {...ol("#8a7a6a", 2)} />
      {[-150, -120, -90, 90, 120, 150].map((fx, i) => (
        <circle key={i} cx={fx} cy={-6} r={12} fill={["#ff8fa8", "#ffd86b", "#c3a6ff"][i % 3]} {...ol(["#ff8fa8", "#ffd86b", "#c3a6ff"][i % 3], 1.4)} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- the hill above the farm (Jack sits here at sunset); the farm is small below
export const HILL_TOP: [number, number] = [960, 900]; // where sitters' feet go
export const Hilltop: React.FC<{ readonly t: number; readonly cam: Cam; readonly sky: Sky; readonly children?: React.ReactNode; readonly overlay?: React.ReactNode }> = ({ t, cam, sky, children, overlay }) => {
  const v = useView();
  const hill = shade("#a9d47c", sky.night, 0.7);
  return (
    <AbsoluteFill style={{ backgroundColor: sky.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <Backdrop sky={sky} t={t} cam={cam} sunX={1250} />
        {/* the farm far below */}
        <Layer cam={cam} p={0.55}>
          <g transform="translate(960 780) scale(0.32) translate(-1500 -790)">
            <Ground t={t} night={sky.night} />
            <g transform={`translate(${SPOT.house} 790) scale(${HOUSE_S}) translate(${-SPOT.house} -790)`}>
              <House t={t} fixed={1} lit={sky.night > 0.2 ? 1 : 0} />
            </g>
            <VegPatch t={t} />
            <g transform={`translate(${SPOT.barn} 790) scale(${BARN_S}) translate(${-SPOT.barn} -790)`}>
              <Barn t={t} />
            </g>
            <Coop />
            <PenFence />
            <PenFence front />
            <g transform={`translate(${SPOT.newBarn} 790) scale(1.3) translate(${-SPOT.newBarn} -790)`}>
              <NewBarn />
            </g>
          </g>
        </Layer>
        <Layer cam={cam} p={1}>
          <path d="M-900 1500 C-400 1000 200 860 960 850 C1720 860 2320 1000 2820 1500Z" fill={hill} {...ol("#a9d47c", 2.5)} />
          {new Array(18).fill(true).map((_, i) => {
            const x = 300 + i * 80;
            const y = 880 + Math.abs(i - 8.5) * 12 + (i % 2) * 20;
            return <path key={i} d={`M${x - 8} ${y} Q${x - 10} ${y - 18} ${x - 14} ${y - 26} M${x} ${y} Q${x} ${y - 20} ${x + 2} ${y - 32} M${x + 8} ${y} Q${x + 10} ${y - 16} ${x + 14} ${y - 24}`} stroke={shade("#6aa64e", sky.night)} strokeWidth={4} strokeLinecap="round" fill="none" />;
          })}
          {children}
        </Layer>
        <Tint sky={sky} />
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the village green with a swing hung from a tree
export const Swing: React.FC<{ readonly x: number; readonly y: number; readonly a?: number; readonly rider?: React.ReactNode }> = ({ x, y, a = 0, rider }) => (
  // pivot at (x, y); the seat hangs 300 below. a = swing angle in degrees.
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M-50 0 L-50 300 M50 0 L50 300" stroke="#8b6a4a" strokeWidth={5} />
    {rider && <g transform="translate(0 300)">{rider}</g>}
    <rect x={-70} y={292} width={140} height={20} rx={8} fill="#e8634a" {...ol("#e8634a")} />
  </g>
);

// Hidden in mask mode (caption placement for the Shorts, see hide.tsx)
export const Tractor = important(TractorArt);
