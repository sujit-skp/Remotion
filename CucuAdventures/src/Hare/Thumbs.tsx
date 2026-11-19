// Thumbnails (16:9) + Short covers (9:16) + Pinterest pins for "The Tortoise and the Hare".
// Thumbnails and covers are the user's own Gemini art (watermark removed with tools/gemini-dewm.py:
// media/images/thumbnails/art-N-clean.png and media/images/shorts/cover-art-N-clean.png, hard-linked to public/hare/)
// + big kids' lettering where no character is. Each thumbnail is paired with a title in Package.md (title.py 98; the
// lettering never repeats its title's words).
// 8K PNG:  npx remotion still src/hare.ts HR-Thumb1 "<out>.png" --scale=4 --frame=0   ·   covers: HR-Cover1 … --scale=4
// Pins (exactly 1000×1500): HR-Pin1 … --frame=0
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { PIN_H, PIN_W, PinFooter, PinMoral } from "../brand/PinFrame";
import { TITLE_FONT } from "../characters/theme";
import { HareFilm } from "./Film";

const INK = "#2a1a5e";
// thick navy outline, a coloured drop, a slight tilt (the Cucu thumbnail lettering)
export const Title: React.FC<{ text: string; x: number; y: number; size: number; fill?: string; drop?: string; rot?: number }> = ({ text, x, y, size, fill = "#ffe14a", drop = "#ff4f7a", rot = -4 }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <text x={x} y={y + size * 0.09} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={drop} stroke={INK} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke fill">
      {text}
    </text>
    <text x={x} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.13} strokeLinejoin="round" paintOrder="stroke fill">
      {text}
    </text>
  </g>
);
export const Art: React.FC<{ src: string; w: number; h: number; children: React.ReactNode }> = ({ src, w, h, children }) => (
  <AbsoluteFill style={{ backgroundColor: "#000000" }}>
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
        {children}
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

// 1 · Dash asleep under the tree, Pebble walking on with the cup — title: "The Tortoise and the Hare | Can 1 Little Turtle Win? 🐢"
// 2 · Dash shocked, Pebble stepping over the ribbon — title: "The Tortoise and the Hare | The Bunny Took 3 Naps! 🐰"
// 3 · Dash licking honey with Queen Rosie while Pebble walks past — title: "The Tortoise and the Hare | 5 Checkpoints, 3 Naps 🏆"
// 4 · Pebble and Dash holding the cup together, Ollie cheering — title: "The Tortoise and the Hare | Bedtime Story, 3 Naps 🌙"
export const THUMBS: React.FC[] = [
  () => (
    <Art src="hare/thumbs/art-1.png" w={1920} h={1080}>
      <Title text="3 NAPS?!" x={1190} y={215} size={180} />
    </Art>
  ),
  () => (
    <Art src="hare/thumbs/art-2.png" w={1920} h={1080}>
      <Title text="TOO LATE?!" x={640} y={190} size={160} fill="#ffffff" drop="#ff6a2a" />
    </Art>
  ),
  () => (
    <Art src="hare/thumbs/art-3.png" w={1920} h={1080}>
      <Title text="WAIT FOR ME!" x={880} y={190} size={150} fill="#ffe14a" drop="#2f8cff" />
    </Art>
  ),
  () => (
    <Art src="hare/thumbs/art-4.png" w={1920} h={1080}>
      <Title text="BEST FRIENDS WIN!" x={960} y={140} size={120} fill="#ffe14a" drop="#2fa84f" rot={-3} />
    </Art>
  ),
];

// ---------- Short covers (9:16, 8K): the user's cover art + each Short's own words, in the sky above everyone
const Cover: React.FC<{ n: number; text: string[]; fill?: string; drop?: string; y0?: number }> = ({ n, text, fill, drop, y0 = 250 }) => (
  <Art src={`hare/covers/cover-${n}.png`} w={1080} h={1920}>
    {text.map((l, i) => (
      <Title key={l} text={l} x={540} y={y0 + i * 165} size={140} fill={fill} drop={drop} rot={-5} />
    ))}
  </Art>
);
export const COVERS: React.FC[] = [
  () => <Cover n={1} text={["WAKE UP,", "DASH!"]} fill="#ffffff" drop="#5a8cff" />,
  () => <Cover n={2} text={["SAY THE", "COLOURS!"]} fill="#ffe14a" drop="#a85cf0" />,
  () => <Cover n={3} text={["SHARE", "THE CUP!"]} fill="#ffe14a" drop="#2fa84f" />,
];

// ---------- Pinterest pins (exactly 1000×1500 PNG): the moral at the top, a clean still of the film below
const EDGE = "#2f8a5a";
const PIN_ART: [number, number, number][] = [
  // [film second, the crop's centre x on the 1920 frame, scale]
  [846.6, 1125, 1.0], // Pebble steps over the finish line, the ribbon breaking
  [786, 760, 1.0], // Pebble climbing Big Berry Hill on the last chant, Ollie beside her
  [905, 990, 1.0], // Pebble and Dash lift the Golden Berry Cup together
];
const MORALS: [string, string][] = [
  ["Slow and steady wins the race", "One little step, then one step more 🐢"],
  ["Finish what you start", "Keep your heart steady, one step at a time 💛"],
  ["Be a kind winner", "Share the cup with your friends 🏆"],
];
export const Pin: React.FC<{ n: number }> = ({ n }) => {
  const [t, cx, sc] = PIN_ART[n - 1];
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fe0ff" }}>
      <div style={{ position: "absolute", left: 0, top: PIN_H - 1080 * sc, width: PIN_W, height: 1080 * sc, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: PIN_W / 2 - cx * sc, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: "0 0" }}>
          <HareFilm still from={t} />
        </div>
      </div>
      <PinMoral big={MORALS[n - 1][0]} sub={MORALS[n - 1][1]} color="#ffe14a" edge={EDGE} size={n === 1 ? 92 : 104} />
      <PinFooter story="The Tortoise and the Hare" edge={EDGE} />
    </AbsoluteFill>
  );
};
export { PIN_H, PIN_W };
