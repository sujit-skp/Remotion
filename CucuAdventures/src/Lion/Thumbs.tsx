// Story 10 v2 (paper pop-up film) thumbnails: the user's own art (Stories/10 …/media/images/charRef/clean/s5–s7.png,
// hard-linked to public/lion/thumbs/) + Cucu lettering where no character is. Each pairs with a title in v2/Package.md
// (title.py 98; the lettering never repeats its title's words).
// 4K PNG (user 2026-11-18: 4K, not 8K):  npx remotion still src/lionThumbs.ts LM-Thumb1 "<out>.png" --scale=2 --frame=0
import React from "react";
import { Composition } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { Art } from "../Hare/Thumbs";

const POP_FONT = loadFont("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

// Punchy cartoon lettering (user 2026-11-18: the Baloo lettering "is not looking good"): Luckiest Guy, a yellow→orange
// gradient fill, a thick near-black outline, a red 3D drop, a thin white inner edge, and a soft black shade blurred
// behind the words so they read on a bright background.
const PopTitle: React.FC<{ text: string; x: number; y: number; size: number; rot?: number; shadeW?: number; shadeH?: number }> = ({ text, x, y, size, rot = 0, shadeW = 1.0, shadeH = 1.0 }) => {
  const id = text.replace(/\W/g, "");
  const w = text.length * size * 0.62 * shadeW, h = size * 1.15 * shadeH, cy = y - size * 0.36;
  return (
    <g>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7a8" />
          <stop offset="0.45" stopColor="#ffe03a" />
          <stop offset="1" stopColor="#ff9a1f" />
        </linearGradient>
        <filter id={`s${id}`} x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation={size * 0.32} />
        </filter>
      </defs>
      {/* the black shade under the words */}
      <ellipse cx={x} cy={cy} rx={w * 0.58} ry={h * 0.62} fill="#000000" opacity={0.6} filter={`url(#s${id})`} />
      <g transform={`rotate(${rot} ${x} ${y})`} fontFamily={POP_FONT} fontSize={size} textAnchor="middle" strokeLinejoin="round" paintOrder="stroke fill">
        {/* 3D drop */}
        <text x={x} y={y + size * 0.1} fill="#d7261e" stroke="#1a0d05" strokeWidth={size * 0.2}>{text}</text>
        {/* outline + gradient face */}
        <text x={x} y={y} fill={`url(#g${id})`} stroke="#1a0d05" strokeWidth={size * 0.14}>{text}</text>
        {/* thin white inner edge */}
        <text x={x} y={y} fill="none" stroke="#ffffff" strokeWidth={size * 0.025} opacity={0.85}>{text}</text>
      </g>
    </g>
  );
};

// 1 · s7 Milo nibbling the rope, Leo in the net — "The Lion and the Mouse | Can 2 Tiny Teeth Save a King? 🦁"
// 2 · s5 Milo on Leo's nose, the sneeze coming — "The Lion and the Mouse | 1 Sneeze Started It All 🤧"
// 3 · s6 Leo in the hanging net, Milo below     — "The Lion and the Mouse | 1 Tiny Promise, 4 Ropes 🦁"
export const LION_THUMBS: React.FC[] = [
  () => (
    <Art src="lion/thumbs/s7.png" w={1920} h={1080}>
      <PopTitle text="NIBBLE, NIBBLE!" x={985} y={152} size={124} rot={-2} />
    </Art>
  ),
  () => (
    <Art src="lion/thumbs/s5.png" w={1920} h={1080}>
      <PopTitle text="UH OH!" x={480} y={300} size={220} rot={-4} />
    </Art>
  ),
  () => (
    <Art src="lion/thumbs/s6.png" w={1920} h={1080}>
      <PopTitle text="HOLD ON, LEO!" x={590} y={215} size={124} rot={-3} />
    </Art>
  ),
];

export const LionThumbsRoot: React.FC = () => (
  <>
    {LION_THUMBS.map((C, i) => (
      <Composition key={i} id={`LM-Thumb${i + 1}`} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
  </>
);
