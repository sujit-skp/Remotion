// Static SVG sheet of Bazi, the host (no Remotion render): React's renderToStaticMarkup on src/core/Host.tsx.
//   npx tsx "Stories/08 WhyBeingToAwareHurts/scripts/host-svg.tsx"     (from BazingaReality/)
// → Stories/08 WhyBeingToAwareHurts/media/images/preview/host-sheet.svg (open it in any browser)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Host, HostProps } from "../../../src/core/Host";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "media", "images", "preview", "host-sheet.svg");

const POSES: readonly { readonly label: string; readonly p: Omit<HostProps, "x" | "y"> }[] = [
  { label: "talking (rest stance)", p: { mood: "happy", talk: 0.8 } },
  { label: "pointing with the star", p: { mood: "happy", pose: "free", rightArm: 118, pointer: "point", leftArm: 30, look: 1, talk: 0.4 } },
  { label: "surprised", p: { mood: "surprised", pose: "free", leftArm: 115, rightArm: 115 } },
  { label: "thinking", p: { mood: "thinking", lookUp: true, look: -0.6, tilt: -6 } },
  { label: "presenting", p: { mood: "happy", pose: "free", leftArm: 100, rightArm: 28, pointer: "up", talk: 0.5 } },
  { label: "wink (end card)", p: { mood: "wink" } },
];

const W = 1920;
const H = 1080;
const cell = W / 3;
const sheet = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffe9d6" />
        <stop offset="0.45" stopColor="#fff7dc" />
        <stop offset="1" stopColor="#dff0ff" />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#bg)" />
    <text x={W / 2} y={58} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize={40} fill="#3d405b">
      BAZI · the Bazinga Reality host (draft 5 · stick-figure host)
    </text>
    {POSES.map((pose, i) => {
      const cx = cell * (i % 3) + cell / 2;
      const base = i < 3 ? 545 : 1050;
      return (
        <g key={pose.label}>
          <Host x={cx} y={base - 40} scale={0.66} {...pose.p} />
          <text x={cx} y={base} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={24} fill="#1d1d1f">
            {pose.label}
          </text>
        </g>
      );
    })}
  </svg>
);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `<?xml version="1.0" encoding="UTF-8"?>\n${renderToStaticMarkup(sheet)}\n`, "utf8");
console.log("wrote", OUT);
