// Thumbnails (16:9) for "The Ant and the Grasshopper: 100 Golden Berries": the user's own art (Gemini watermark removed,
// media/images/thumbnails/art-N-clean.png, hard-linked to public/ants/thumbs/) + big kids' lettering, placed where no
// character is. Each is paired with a title in Package.md (title.py 98; the lettering never repeats its title's words).
// 8K PNG:  npx remotion still src/ants.ts AN-Thumb1 "Stories/8 TheAntAndTheGrasshopper/media/images/thumbnails/thumb-1-let-him-in-8K.png" --scale=4 --frame=0
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { PIN_H, PIN_W, PinFooter, PinMoral } from "../brand/PinFrame";
import { AntFilm } from "./Film";
import { Short1, Short2, Short3 } from "./Shorts";
import { TITLE_FONT } from "./theme";

const INK = "#2a1a5e";
// thick navy outline, a coloured drop, a slight tilt (the Cucu thumbnail lettering)
const Title: React.FC<{ text: string; x: number; y: number; size: number; fill?: string; drop?: string; rot?: number }> = ({ text, x, y, size, fill = "#ffe14a", drop = "#ff4f7a", rot = -4 }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <text x={x} y={y + size * 0.09} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={drop} stroke={INK} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke fill">
      {text}
    </text>
    <text x={x} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.13} strokeLinejoin="round" paintOrder="stroke fill">
      {text}
    </text>
  </g>
);
const Thumb: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <AbsoluteFill style={{ backgroundColor: "#000000" }}>
    <Img src={staticFile(`ants/thumbs/art-${n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {children}
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

// 1 · Sunny shivering in the snow outside Milo's glowing door — title: "Ant and Grasshopper | Should Milo Share 100 Berries? 🐜"
const Thumb1: React.FC = () => (
  <Thumb n={1}>
    <Title text="LET HIM IN?" x={1360} y={175} size={150} />
  </Thumb>
);
// 2 · Sunny fiddling in the autumn meadow, Milo and Rosie — title: "Ant and Grasshopper for Kids | 1 Song, 100 Berries 🎻"
const Thumb2: React.FC = () => (
  <Thumb n={2}>
    <Title text="WORK OR PLAY?" x={1330} y={150} size={120} fill="#ffffff" drop="#2f8cff" />
  </Thumb>
);
// 3 · the giant acorn rolling at Milo, Bramble and Sunny — title: "The Ant and the Grasshopper | 100 Golden Berries 🐜"
const Thumb3: React.FC = () => (
  <Thumb n={3}>
    <Title text="LOOK OUT!" x={1400} y={210} size={180} rot={-6} />
  </Thumb>
);
// 4 · everyone cosy inside, Sunny playing at the table — title: "The Ant and the Grasshopper | Bedtime Story, 100 Berries"
const Thumb4: React.FC = () => (
  <Thumb n={4}>
    <Title text="FRIENDS SHARE!" x={900} y={160} size={140} fill="#ffe14a" drop="#2fa84f" />
  </Thumb>
);
export const THUMBS = [Thumb1, Thumb2, Thumb3, Thumb4];

// ---------- Short covers (9:16, 8K: --scale=4 at COVER_FRAMES[n-1]): one clean frame of each Short + its own words
const Cover: React.FC<{ Scene: React.FC<{ clean?: boolean }>; text: string[]; fill?: string; drop?: string; y0?: number }> = ({ Scene, text, fill, drop, y0 = 260 }) => (
  <AbsoluteFill>
    <Scene clean />
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {text.map((l, i) => (
          <Title key={l} text={l} x={540} y={y0 + i * 170} size={150} fill={fill} drop={drop} rot={-5} />
        ))}
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);
export const COVERS: React.FC[] = [
  () => <Cover Scene={Short1} text={["BOING!"]} y0={1620} />,
  () => <Cover Scene={Short2} text={["WAKE UP,", "OLLIE!"]} fill="#ffffff" drop="#7a6ad8" />,
  () => <Cover Scene={Short3} text={["SHARE?"]} fill="#ffffff" drop="#2fa84f" />,
];

// ---------- Pinterest pins (exactly 1000×1500 PNG): the moral at the top, a still of the film below (no counter, no pills)
const EDGE = "#c2456c";
const PIN_ART: [number, number, number][] = [
  // [film second, the crop's centre x on the 1920 frame, scale]
  [794.5, 1040, 0.66], // Pebble, Milo, Sunny in the blanket, Rosie with the cocoa at the door
  [818, 1240, 0.8], // the cosy night inside: Sunny in the armchair under the blanket, Pebble on her leaf pillow
  [683, 780, 980 / 1080], // Milo pulls and Pebble pushes, together up Shiver Hill on Sunny's beat
];
const MORALS: [string, string][] = [
  ["Friends always share", "Half of these berries belong to you 🍯"],
  ["Hard work fills the pantry, music fills our hearts", "We need them both 🐜🎻"],
  ["Together we go!", "Pull together, on the beat 🎶"],
];
export const Pin: React.FC<{ n: number }> = ({ n }) => {
  const [t, cx, sc] = PIN_ART[n - 1];
  return (
    <AbsoluteFill style={{ backgroundColor: "#7fd0ff" }}>
      <div style={{ position: "absolute", left: 0, top: PIN_H - 1080 * sc, width: PIN_W, height: 1080 * sc, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: PIN_W / 2 - cx * sc, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: "0 0" }}>
          <AntFilm still from={t} />
        </div>
      </div>
      <PinMoral big={MORALS[n - 1][0]} sub={MORALS[n - 1][1]} color="#ffe14a" edge={EDGE} size={n === 2 ? 74 : 96} />
      <PinFooter story="The Ant and the Grasshopper" edge={EDGE} />
    </AbsoluteFill>
  );
};
export { PIN_H, PIN_W };
