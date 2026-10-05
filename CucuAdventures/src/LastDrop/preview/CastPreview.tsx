import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Name } from "../names";
import { BASE, CHARS, Drop, Pose, SHADOW, TOP } from "../cast";
import { FONT, P, ol } from "../theme";

// Art check for the Cast kit: one page per second (frame 0, 30, 60 …), each a labelled lineup on a pale background.
type Item = { name: Name | "DROP"; x: number; s: number; p?: Partial<Pose>; label: string; seed?: number };
type Page = { title: string; floor: number; items: Item[] };

const W = (p: Partial<Pose>): Partial<Pose> => p;
const walk = (ph: number) => W({ walk: 1, phase: ph });
const cheer = W({ armL: 160, armR: 160, elbowL: 10, elbowR: 10, expr: "grin", happy: true, hop: 16 });
const talk = W({ mouth: 0.8, armR: 60, elbowR: 50 });
const sad = W({ expr: "sad", slant: 1, droop: 1, look: [0, 0.6], cry: 0.8 });
const surprised = W({ big: 1, wide: 1, brow: 1, expr: "o", armL: 40, armR: 40, elbowL: 60, elbowR: 60 });
const happy = W({ happy: true, expr: "grin" });

// A little glass of water for holdR tests
const Glass: React.FC = () => (
  <g>
    <path d="M-16 -44 L16 -44 L12 4 L-12 4Z" fill="#e6f8ff" {...ol("#e6f8ff")} />
    <path d="M-14 -24 L14 -24 L12 2 L-12 2Z" fill={P.water} opacity={0.8} />
  </g>
);
const Brush: React.FC = () => (
  <g transform="rotate(-60)">
    <rect x={-6} y={-90} width={12} height={110} rx={6} fill="#3fd0ff" {...ol("#3fd0ff")} />
    <rect x={-8} y={-110} width={16} height={22} rx={4} fill="#ffffff" {...ol("#ffffff")} />
  </g>
);

const all = (): Item[] => {
  const list: [Name | "DROP", number][] = [
    ["MAX", 175],
    ["EMMA", 175],
    ["MOM", 175],
    ["DAD", 175],
    ["LADY", 175],
    ["GRANDPA", 175],
    ["BOY", 175],
    ["GIRL", 175],
    ["WALLY", 140],
    ["DROPLET", 110],
    ["TINY DROP", 110],
    ["DROP", 100],
    ["FLOWER", 140],
    ["MR DRIP", 640],
    ["MONSTER", 600],
    ["WASTE MONSTER", 1080],
  ];
  const s = 0.4;
  const total = list.reduce((a, [, w]) => a + w, 0) * s;
  let x = (1920 - total) / 2;
  return list.map(([name, w]) => {
    const it: Item = { name, x: x + (w * s) / 2, s, label: name === "DROP" ? "Drop" : name };
    x += w * s;
    return it;
  });
};

const PAGES: Page[] = [
  { title: "The whole cast at one scale (0.4)", floor: 760, items: all() },
  {
    title: "MAX — stand · walk · cheer · talk · sad · surprised · pyjamas + foam + brush · badge + glass",
    floor: 900,
    items: [
      { name: "MAX", x: 130, s: 0.82, label: "stand" },
      { name: "MAX", x: 350, s: 0.82, p: walk(1.2), label: "walk" },
      { name: "MAX", x: 580, s: 0.82, p: cheer, label: "cheer" },
      { name: "MAX", x: 810, s: 0.82, p: talk, label: "talk" },
      { name: "MAX", x: 1030, s: 0.82, p: sad, label: "sad + cry" },
      { name: "MAX", x: 1250, s: 0.82, p: surprised, label: "surprised" },
      { name: "MAX", x: 1480, s: 0.82, p: { outfit: "pj", foam: 1, armR: 120, elbowR: 70, holdR: <Brush />, open: 0.5 }, label: "pj + foam" },
      { name: "MAX", x: 1720, s: 0.82, p: { badge: true, armR: 40, elbowR: 80, holdR: <Glass />, ...happy }, label: "badge + holdR" },
    ],
  },
  {
    title: "EMMA — stand · walk · cheer · talk · worried · surprised · pyjamas + bunny slippers · wet + blush",
    floor: 900,
    items: [
      { name: "EMMA", x: 130, s: 0.9, label: "stand" },
      { name: "EMMA", x: 350, s: 0.9, p: walk(2), label: "walk" },
      { name: "EMMA", x: 580, s: 0.9, p: cheer, label: "cheer" },
      { name: "EMMA", x: 800, s: 0.9, p: { ...talk, expr: "smile" }, label: "talk" },
      { name: "EMMA", x: 1020, s: 0.9, p: { expr: "worried", slant: 1, armL: -20, armR: -20, elbowL: -60, elbowR: -60 }, label: "worried" },
      { name: "EMMA", x: 1250, s: 0.9, p: surprised, label: "surprised" },
      { name: "EMMA", x: 1480, s: 0.9, p: { outfit: "pj", ...happy }, label: "pj" },
      { name: "EMMA", x: 1720, s: 0.9, p: { wet: 1, blush: 1, expr: "flat", badge: true }, label: "wet + blush + badge" },
    ],
  },
  {
    title: "MOM and DAD — stand · talk · glass · dressing gowns · one sock · surprised · walk",
    floor: 940,
    items: [
      { name: "MOM", x: 130, s: 0.62, label: "Mom" },
      { name: "MOM", x: 360, s: 0.62, p: { ...talk, holdL: <Glass />, armL: 40, elbowL: 70 }, label: "talk + empty glass" },
      { name: "MOM", x: 590, s: 0.62, p: { outfit: "pj", ...happy }, label: "gown" },
      { name: "MOM", x: 820, s: 0.62, p: walk(0.8), label: "walk" },
      { name: "DAD", x: 1060, s: 0.62, label: "Dad" },
      { name: "DAD", x: 1290, s: 0.62, p: { sock: true, ...surprised, hop: 20 }, label: "one sock!" },
      { name: "DAD", x: 1520, s: 0.62, p: { outfit: "pj", ...talk }, label: "gown" },
      { name: "DAD", x: 1760, s: 0.62, p: { ...walk(2.4), ...happy }, label: "walk" },
    ],
  },
  {
    title: "LADY · GRANDPA · BOY · GIRL",
    floor: 920,
    items: [
      { name: "LADY", x: 130, s: 0.66, label: "Lady" },
      { name: "LADY", x: 360, s: 0.66, p: { ...surprised, expr: "o", mouth: 0.9 }, label: "no bath water!" },
      { name: "GRANDPA", x: 600, s: 0.66, label: "Grandpa" },
      { name: "GRANDPA", x: 830, s: 0.66, p: { ...talk, holdR: <Brush /> }, label: "talk + brush" },
      { name: "BOY", x: 1040, s: 0.85, label: "Boy" },
      { name: "BOY", x: 1220, s: 0.85, p: { ...cheer }, label: "cheer" },
      { name: "GIRL", x: 1440, s: 0.85, label: "Girl" },
      { name: "GIRL", x: 1640, s: 0.85, p: { armL: 50, armR: 50, elbowL: -40, elbowR: -40, expr: "flat", look: [0.8, -0.4] }, label: "shrug" },
      { name: "GIRL", x: 1830, s: 0.85, p: walk(1), label: "walk" },
    ],
  },
  {
    title: "WALLY — idle · talk · happy · sad · glow · squash −1 · stretch +1 · wave · walk",
    floor: 780,
    items: [
      { name: "WALLY", x: 120, s: 1.3, label: "idle" },
      { name: "WALLY", x: 320, s: 1.3, p: { mouth: 0.8 }, label: "talk" },
      { name: "WALLY", x: 520, s: 1.3, p: { ...happy, armL: 150, armR: 150 }, label: "happy" },
      { name: "WALLY", x: 720, s: 1.3, p: { expr: "sad", slant: 1, cry: 0.8, look: [0, 0.5] }, label: "sad" },
      { name: "WALLY", x: 920, s: 1.3, p: { glow: 1, expr: "grin" }, label: "glow" },
      { name: "WALLY", x: 1120, s: 1.3, p: { squash: -1, happy: true }, label: "squash" },
      { name: "WALLY", x: 1320, s: 1.3, p: { squash: 1, big: 1, wide: 1, expr: "o" }, label: "stretch" },
      { name: "WALLY", x: 1520, s: 1.3, p: { armR: 160, elbowR: 20, mouth: 0.5 }, label: "wave" },
      { name: "WALLY", x: 1720, s: 1.3, p: walk(1.3), label: "walk" },
    ],
  },
  {
    title: "DROPLET · TINY DROP · a crowd of Drops (seeds, waving, cheering) · Droplet held by Max",
    floor: 860,
    items: [
      { name: "DROPLET", x: 110, s: 1.4, label: "Droplet" },
      { name: "DROPLET", x: 280, s: 1.4, p: { cry: 1, expr: "sad", slant: 1 }, label: "cry" },
      { name: "TINY DROP", x: 450, s: 1.4, p: { look: [0.2, 0.6], blush: 0.6 }, label: "Tiny Drop (shy)" },
      { name: "TINY DROP", x: 620, s: 1.4, p: { ...happy, armL: 140, armR: 140 }, label: "happy" },
      ...new Array(10).fill(0).map(
        (_, i): Item => ({
          name: "DROP",
          x: 760 + i * 74,
          s: 1,
          seed: i,
          p: i % 3 === 0 ? { armR: 160, elbowR: 10, mouth: 0.6 } : i % 3 === 1 ? { armL: 150, armR: 150, mouth: 0.9, happy: true, hop: 10 } : { expr: "grin" },
          label: i === 4 ? "crowd" : "",
        }),
      ),
      { name: "MAX", x: 1700, s: 0.8, p: { armR: 50, elbowR: 70, holdR: <Droplet2 />, look: [0.9, 0.2] }, label: "holdR Droplet" },
    ],
  },
  {
    title: "MR. DRIP — stand · twirls moustache (armR 150, elbowR 95) · talk · walk · sad",
    floor: 960,
    items: [
      { name: "MR DRIP", x: 220, s: 0.6, label: "stand" },
      { name: "MR DRIP", x: 600, s: 0.6, p: { armR: 150, elbowR: 95, expr: "grin", look: [0.6, -0.3] }, label: "twirl" },
      { name: "MR DRIP", x: 980, s: 0.6, p: { mouth: 0.9, armL: 70, elbowL: 30 }, label: "talk" },
      { name: "MR DRIP", x: 1360, s: 0.6, p: walk(1.2), label: "walk" },
      { name: "MR DRIP", x: 1720, s: 0.6, p: { expr: "sad", slant: 1, droop: 1, cry: 0.6 }, label: "sad" },
    ],
  },
  {
    title: "MONSTER — grin · talk · sitting (seat 1) · surprised · hug arms",
    floor: 960,
    items: [
      { name: "MONSTER", x: 220, s: 0.6, label: "grin" },
      { name: "MONSTER", x: 590, s: 0.6, p: { mouth: 0.9, armR: 70, elbowR: 40 }, label: "talk" },
      { name: "MONSTER", x: 960, s: 0.6, p: { seat: 1, happy: true, armL: 60, armR: 60 }, label: "sitting" },
      { name: "MONSTER", x: 1330, s: 0.6, p: surprised, label: "surprised" },
      { name: "MONSTER", x: 1700, s: 0.6, p: { armL: -40, armR: -40, elbowL: -70, elbowR: -70, happy: true, blush: 1 }, label: "hug" },
    ],
  },
  {
    title: "WASTE MONSTER — buckets 1 · 0.5 · 0",
    floor: 1000,
    items: [
      { name: "WASTE MONSTER", x: 330, s: 0.5, p: { expr: "grin", mouth: 0.4 }, label: "buckets 1" },
      { name: "WASTE MONSTER", x: 960, s: 0.5, p: { buckets: 0.5, expr: "o", wide: 1 }, label: "buckets 0.5" },
      { name: "WASTE MONSTER", x: 1590, s: 0.5, p: { buckets: 0, expr: "sad", slant: 1 }, label: "buckets 0" },
    ],
  },
  {
    title: "FLOWER — happy · talk · droop 0.5 · droop 1 · sneeze 0.7 · ACHOO (1) · colours",
    floor: 860,
    items: [
      { name: "FLOWER", x: 130, s: 1.4, p: happy, label: "happy" },
      { name: "FLOWER", x: 380, s: 1.4, p: { mouth: 0.8, armR: 120 }, label: "talk" },
      { name: "FLOWER", x: 630, s: 1.4, p: { droop: 0.5, expr: "sad", slant: 1 }, label: "droop 0.5" },
      { name: "FLOWER", x: 880, s: 1.4, p: { droop: 1, expr: "sad", slant: 1, open: 0.5 }, label: "droop 1" },
      { name: "FLOWER", x: 1130, s: 1.4, p: { sneeze: 0.7 }, label: "sneeze 0.7" },
      { name: "FLOWER", x: 1380, s: 1.4, p: { sneeze: 1 }, label: "ACHOO" },
      { name: "FLOWER", x: 1580, s: 1.1, p: { color: "#ffd23f", expr: "grin" }, label: "yellow" },
      { name: "FLOWER", x: 1720, s: 1.1, p: { color: "#a05cff" }, label: "purple" },
      { name: "FLOWER", x: 1850, s: 1.1, p: { color: "#ff4a4a", mouth: 0.5 }, label: "red" },
    ],
  },
];

function Droplet2() {
  const C = CHARS.DROPLET;
  return (
    <g transform="translate(0 -6) scale(0.6)">
      <C t={0} p={{ ...BASE, cry: 0.6, expr: "sad", look: [-0.6, 0] }} />
    </g>
  );
}

export const CAST_PAGES = PAGES.length;

export const CastPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const page = Math.min(PAGES.length - 1, Math.floor(frame / 30));
  const t = frame / 30;
  const pg = PAGES[page];
  return (
    <AbsoluteFill style={{ backgroundColor: "#eef9ff" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <rect x={0} y={pg.floor} width={1920} height={1080 - pg.floor} fill="#d8f2e0" />
        <path d={`M0 ${pg.floor} L1920 ${pg.floor}`} stroke="#b7e2c6" strokeWidth={3} />
        <text x={40} y={66} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#2d6fd0" stroke="#ffffff" strokeWidth={6} paintOrder="stroke">
          {`Cast ${page + 1}/${PAGES.length} · ${pg.title}`}
        </text>
        {pg.items.map((it, i) => {
          const p: Pose = { ...BASE, ...it.p };
          const sh = it.name === "DROP" ? 26 : SHADOW[it.name];
          const top = it.name === "DROP" ? 96 : TOP[it.name];
          const C = it.name === "DROP" ? null : CHARS[it.name];
          return (
            <g key={i}>
              {sh > 0 && <ellipse cx={it.x} cy={pg.floor + 4} rx={sh * it.s} ry={sh * it.s * 0.16} fill="#7ab89a" opacity={0.35} />}
              {/* TOP marker */}
              <path d={`M${it.x - 14} ${pg.floor - top * it.s} L${it.x + 14} ${pg.floor - top * it.s}`} stroke="#ff5f7e" strokeWidth={2} opacity={0.6} />
              <g transform={`translate(${it.x} ${pg.floor - (it.name === "WALLY" || it.name === "DROPLET" ? 30 * it.s : 0)}) scale(${it.s})`}>
                {C ? <C t={t} p={p} /> : <Drop t={t} p={p} seed={it.seed ?? i} />}
              </g>
              {it.label && (
                <text x={it.x} y={pg.floor + 50 + (i % (page === 0 ? 3 : 2)) * 30} fontFamily={FONT} fontWeight={800} fontSize={24} textAnchor="middle" fill="#2d4a7a" stroke="#ffffff" strokeWidth={5} paintOrder="stroke">
                  {it.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
