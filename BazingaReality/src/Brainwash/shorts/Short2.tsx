// Short 2 v3 — "The baby and the rat" (Watson & Rayner, Little Albert, 1920) as ONE continuous scene (user, 2026-10-23: like
// Short 1 — open on the whole room in one frame, then the camera travels to wherever the story is; no cuts). ElevenLabs "Brian".
// A 1080×1920 cutaway of the lab built for the vertical frame: the real 1920 photo framed on the wall, the baby on a mattress
// with the rat, the man with the hammer and the steel bar right behind the baby's head, and — in the room from the start — the
// things the fear spreads to, in one column on the right wall: a Santa Claus mask, a fur coat, a rabbit, a dog.
import React from "react";
import { Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey, camAt } from "../../WhenYouDie/lib/camera";
import { Baby, DrMid, Dog, PAL, Rat, toonHandAt } from "../lib/cast";
import { O, SteelBar } from "../lib/places";
import { FurCoat, Rabbit, SantaMask } from "../lib/props";
import data from "./vo2.json";
import { CX, SH, SW, ShortShell, Stamp, Txt, Word, makeWords } from "./kit";

const W = makeWords((data as { words: Word[] }).words);
const T = {
  reaches: W.at("and he reaches out"),
  every: W.at("But every time he does"),
  struck: W.at("struck right behind"),
  bang: W.at("The bang makes him scream"),
  tries: W.at("After a few tries"),
  alone: W.at("the rat alone"),
  rabbit: W.at("Then a rabbit"),
  dog: W.at("A dog"),
  coat: W.at("A fur coat"),
  santa: W.at("Even a Santa Claus mask"),
  left: W.at("And he left the hospital"),
  undo: W.at("undo it"),
};
export const S2_END = W.last + 1.2;

// ---------- the set (world 1080 × 1920) ----------
const FLOOR = 1500;
const K = 1.1;
const TABLE = { x0: 260, x1: 700, top: 1230 };
const BABY = { x: 420, y: 1190, s: 1.5 };
const RAT = { x: 580, y: 1190 };
const MAN_X = 150;
const HAND = toonHandAt(MAN_X, FLOOR, K, 1, 150);
const BAR = { x: 330, y: 1030 };
const PHOTO = { x: 210, y: 440, w: 220, h: 170 };
// one column on the right wall, top to bottom: mask, coat, rabbit on a shelf, dog on the floor
const ITEMS = {
  mask: { x: 860, y: 640 },
  coat: { x: 860, y: 1010 },
  rabbit: { x: 860, y: 1260 },
  dog: { x: 860, y: FLOOR },
};

const KEYS: readonly CamKey[] = [
  [0, 1, 500, 960], // the whole room
  [1.2, 1, 500, 960],
  [2.0, 2.3, 500, 1080], // the baby and the white rat
  [T.every, 2.3, 500, 1080],
  [T.every + 0.8, 1.8, 330, 960], // the man, the hammer and the steel bar behind the baby's head
  [T.bang, 1.8, 330, 960],
  [T.bang + 0.5, 2.3, 518, 1060], // the scream
  [T.tries, 2.3, 518, 1060],
  [T.tries + 0.5, 2.3, 500, 1080], // the rat alone
  [T.rabbit - 0.3, 2.3, 500, 1080],
  [T.rabbit + 0.2, 1.4, 666, 900], // the fear spreads: the crying baby and everything he now fears, one by one
  [T.left - 0.1, 1.4, 666, 900],
  [T.left + 1.2, 1, 500, 960], // the whole room again: he's gone
  [S2_END, 1, 500, 960],
];
const cam = (now: number) => {
  const [, z0, fx0, fy0] = camAt(now, KEYS);
  const z = Math.max(1, z0);
  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  return { z, fx: clamp(fx0, CX / z, 1080 - (SW - CX) / z), fy: clamp(fy0, 960 / z, 1920 - 960 / z) };
};

// soft glow behind a feared thing while it's named
const Glow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly k: number }> = ({ x, y, r, k }) =>
  k <= 0 ? null : <circle cx={x} cy={y} r={r * (0.9 + 0.1 * k)} fill="#ffe14d" opacity={0.35 * k} stroke="none" />;

export const Short2: React.FC = () => (
  <ShortShell voice="audio/bw-short2.mp3" cues={S2_SFX}>
    {(now) => {
      const c = cam(now);
      const hit = now >= T.struck && now < T.struck + 0.25;
      const scared = (now >= T.struck + 0.15 && now < T.tries + 0.6) || now >= T.alone;
      const fear = scared ? 1 : now >= T.tries + 0.6 ? 0.3 : 0;
      const reach = now >= T.reaches && now < T.struck + 0.15 ? 1 : 0;
      const ratX = now >= T.tries + 0.6 ? RAT.x - 30 * ramp(now, T.tries + 0.6, T.alone) : RAT.x;
      const named = (t: number, next: number) => (now >= t && now < next ? ramp(now, t, t + 0.25) : 0);
      const gone = ramp(now, T.left + 0.4, T.left + 1.2);
      return (
        <>
          <rect width={SW} height={SH} fill="#f6e7c8" stroke="none" />
          <g stroke="none" transform={`translate(${CX} 960) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}>
            {/* the room */}
            <rect x={0} y={0} width={1080} height={FLOOR} fill="#f6e7c8" />
            <rect x={0} y={0} width={1080} height={110} fill="#efd9aa" />
            <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#9c7a5a" />
            <path d={`M 0 ${FLOOR} L 1080 ${FLOOR}`} {...O} />
            <rect x={668} y={188} width={264} height={244} rx={8} fill={PAL.paper} {...O} />
            <rect x={680} y={200} width={240} height={220} fill="#cde9f5" {...O} />
            <path d="M 800 200 L 800 420 M 680 310 L 920 310" {...O} />
            {/* the real 1920 photo, framed on the wall */}
            <rect x={PHOTO.x - 14} y={PHOTO.y - 14} width={PHOTO.w + 28} height={PHOTO.h + 52} rx={6} fill="#7a5a3a" {...O} />
            <foreignObject x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h}>
              <Img src={staticFile("brainwash/archival/ch1-little-albert.jpg")} style={{ width: PHOTO.w, height: PHOTO.h, objectFit: "cover", objectPosition: "50% 15%", filter: "contrast(1.1)" }} />
            </foreignObject>
            <Txt x={PHOTO.x + PHOTO.w / 2} y={PHOTO.y + PHOTO.h + 28} t="REAL PHOTO · 1920" size={17} c={PAL.paper} />
            {/* the things he'll come to fear, in the room from the start */}
            <path d={`M ${ITEMS.mask.x} ${ITEMS.mask.y - 132} l 0 -14 M ${ITEMS.coat.x} ${ITEMS.coat.y - 195} l 0 -16`} {...O} strokeWidth={6} />
            <Glow x={ITEMS.mask.x} y={ITEMS.mask.y - 10} r={120} k={named(T.santa, T.left)} />
            <SantaMask x={ITEMS.mask.x} y={ITEMS.mask.y} s={1.2} />
            <Glow x={ITEMS.coat.x} y={ITEMS.coat.y - 95} r={130} k={named(T.coat, T.santa)} />
            <FurCoat x={ITEMS.coat.x} y={ITEMS.coat.y} s={1.3} />
            <rect x={ITEMS.rabbit.x - 95} y={ITEMS.rabbit.y} width={190} height={16} rx={4} fill="#b8875c" {...O} />
            <Glow x={ITEMS.rabbit.x} y={ITEMS.rabbit.y - 80} r={110} k={named(T.rabbit, T.dog)} />
            <Rabbit x={ITEMS.rabbit.x} y={ITEMS.rabbit.y} s={1} facing={-1} />
            {/* the steel bar, right behind the baby's head */}
            <SteelBar x={BAR.x} y={BAR.y} />
            {/* the table, the dog under it, the mattress, the baby and the rat */}
            <Glow x={ITEMS.dog.x} y={ITEMS.dog.y - 70} r={115} k={named(T.dog, T.coat)} />
            <Dog x={ITEMS.dog.x} y={ITEMS.dog.y} s={0.75} facing={-1} />
            <g {...O}>
              <rect x={TABLE.x0} y={TABLE.top} width={TABLE.x1 - TABLE.x0} height={26} rx={6} fill="#b8875c" />
              <path d={`M ${TABLE.x0 + 30} ${TABLE.top + 26} L ${TABLE.x0 + 30} ${FLOOR} M ${TABLE.x1 - 30} ${TABLE.top + 26} L ${TABLE.x1 - 30} ${FLOOR}`} strokeWidth={10} stroke={PAL.woodDark} />
              <rect x={TABLE.x0 + 20} y={BABY.y} width={TABLE.x1 - TABLE.x0 - 40} height={40} rx={14} fill="#eef3f7" />
            </g>
            <Rat x={ratX} y={RAT.y} s={1} facing={-1} />
            {gone < 1 && (
              <g opacity={1 - gone}>
                <Baby x={BABY.x} y={BABY.y} s={BABY.s} fear={fear} reach={reach} />
              </g>
            )}
            {/* the man with the hammer */}
            <DrMid x={MAN_X} y={FLOOR} scale={K} expression="neutral" leftArm={20} rightArm={150} />
            <g transform={`translate(${HAND.x} ${HAND.y}) rotate(${hit ? 40 : -10})`} {...O}>
              <path d="M 0 0 L 0 -90" stroke={PAL.woodDark} strokeWidth={10} />
              <rect x={-34} y={-118} width={68} height={32} rx={6} fill="#9aa3ad" />
            </g>
            {now >= T.struck && now < T.struck + 0.9 &&
              [1, 2, 3].map((k) => {
                const r = ramp(now, T.struck, T.struck + 0.8);
                return <circle key={k} cx={BAR.x} cy={BAR.y + 11} r={36 * k * r} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={1 - r * 0.7} />;
              })}
          </g>

          {/* key words, top band */}
          {now < T.reaches && <Stamp y={230} t="1920" s={popAt(now, 0.3)} size={110} color={PAL.blue} />}
          {now >= T.struck && now < T.tries && <Stamp y={230} t="BANG!" s={popAt(now, T.struck + 0.05)} size={140} />}
          {now >= T.alone && now < T.rabbit && <Stamp y={230} t="JUST THE RAT" s={popAt(now, T.alone)} size={96} />}
          {now >= T.rabbit && now < T.dog && <Stamp y={230} t="A RABBIT" s={popAt(now, T.rabbit)} size={100} />}
          {now >= T.dog && now < T.coat && <Stamp y={230} t="A DOG" s={popAt(now, T.dog)} size={110} />}
          {now >= T.coat && now < T.santa && <Stamp y={230} t="A FUR COAT" s={popAt(now, T.coat)} size={100} />}
          {now >= T.santa && now < T.left && <Stamp y={230} t="SANTA?!" s={popAt(now, T.santa + 0.3)} size={120} />}
          {now >= T.undo - 0.3 && <Stamp y={230} t="NEVER UNDONE" s={popAt(now, T.undo - 0.3)} size={96} />}
        </>
      );
    }}
  </ShortShell>
);

export const S2_SFX: SfxCue[] = [
  { at: 0.05, name: "whoosh-soft" },
  { at: 0.3, name: "pop" },
  { at: 1.3, name: "whoosh-soft" },
  { at: T.reaches, name: "squeak" },
  { at: T.every, name: "whoosh" },
  { at: T.struck, name: "clank", gain: 0.8 },
  { at: T.bang, name: "whoosh-soft" },
  { at: T.tries, name: "whoosh-soft" },
  { at: T.alone, name: "pop" },
  { at: T.rabbit, name: "pop" },
  { at: T.dog, name: "pop" },
  { at: T.coat, name: "pop" },
  { at: T.santa, name: "pop" },
  { at: T.left, name: "whoosh-soft" },
  { at: T.undo - 0.3, name: "power-down" },
];
