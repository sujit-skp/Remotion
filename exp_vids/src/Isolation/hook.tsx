// Story 09 · hook + turn (0:00 → just before "On July sixteenth, 1962"). Script: Stories/09 …/script-beats.md (HOOK, TURN).
//  1 "You could lose twenty-five days… 1962… So what does…"  Flow ice-cave still, slow push; ring on the lamp; NO CLOCK.
//                                                           NO SUN.; two calendar pages (real SEPT 14 / his count AUG 20);
//                                                           darkens, handwritten question
//  2 "Scientists have spent seventy years… Antarctic ice."  real world map (Natural Earth); Trump presents; five sites pop
//                                                           on their words; the camera pans down to Antarctica
//  3 "…the same thing." → "…an emergency."                  lines from the sites meet in a pink brain → HeadDive into the
//                                                           HeadRoom; REST? → the ALARM lamp goes off: EMERGENCY
//  4 "Isolation takes seven things…" → "…what it's missing." zoom OUT of the HeadRoom: it was behind door 1; seven doors open on their words; three teasers (squirrels,
//                                                           a ghost, a glass world); doors shrink; three fix icons
//  5 "It starts with… a hole in a mountain."                zoom through the CLOCK door into the Cave set (surface)
// Every beat is anchored to a spoken word (words.ts). Trump (the host) is the only mouth that moves.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { SceneDef } from "../ExtremeWealth/Timeline";
import { Chip, Svg } from "./lib/bits";
import { Brain, PAL, Person } from "./lib/cast";
import { HostLive } from "./lib/host";
import { CAVE, CAVE_H, CAVE_W, Cave, FEET, HEAD_W, HeadRoom, O } from "./lib/places";
import { HeadDive, PortalZoom } from "./lib/transitions";
import { ArchivePhoto, HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";
import { LAND_PX_PER_DEG, WORLD_LAND } from "./lib/worldLand";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const HOOK_START = 0;
const T = {
  dark: at("in the dark"),
  notice: at("never notice"),
  oneMan: at("One man did"),
  y1962: at("in 1962"),
  so: at("So what does"),
  soEnd: endOf("to your brain"),
  scientists: at("Scientists have spent"),
  seventy: at("seventy years"),
  caves: at("caves"),
  rooms: at("soundproof rooms"),
  tanks: at("tanks of warm"),
  dome: at("glass dome"),
  station: at("research station"),
  same: at("And they kept"),
  sameThing: at("same thing"),
  rest: at("as rest"),
  emergency: at("emergency"),
  seven: at("Isolation takes seven"),
  clock: at("Your clock"),
  reality: at("Your reality"),
  edges: at("Your edges"),
  map: at("Your map"),
  defences: at("defences"),
  radar: at("social radar"),
  peace: at("peace with other"),
  squirrels: at("marching squirrels"),
  ghost: at("a ghost"),
  glass: at("glass world"),
  byEnd: at("By the end"),
  three: at("three simple ways"),
  simple: at("simple ways"),
  ways: at("ways to give"),
  starts: at("It starts with"),
  next: at("On July sixteenth"),
};
export const HOOK_END = T.next - 0.02;

// Scene windows (absolute voice seconds); each boundary sits in a pause.
const B = {
  s2: T.scientists - 0.3,
  s3: T.seven - 0.3,
};
const DIVE = { at: T.sameThing + 0.85, dur: 1.15 }; // map brain → HeadRoom
const DOOR_DIVE = { at: T.starts + 0.1, dur: 1.5 }; // CLOCK door → Cave
const DOOR_OUT = { at: B.s3, dur: 1.3 }; // HeadRoom → zoom out through door 1 (reverse portal)
const DOOR1_SHUT = DOOR_OUT.at + DOOR_OUT.dur + 0.15;

// ================================================================ 1 · the ice cave (Flow still)
const FOCUS = { x: 1000, y: 600 };
const LAMP = { x: 1075, y: 600 };
/** ArchivePhoto translate that keeps frame point (px, py) still while scaling to z. */
const toward = (z: number, px: number, py: number) => ({ z, x: -(px - 960) * (z - 1), y: -(py - 540) * (z - 1) });
/** Where a frame point lands after toward(z, px, py). */
const onPhoto = (z: number, px: number, py: number, x: number, y: number) => ({
  x: (x - 960) * z + 960 - (px - 960) * (z - 1),
  y: (y - 540) * z + 540 - (py - 540) * (z - 1),
});

/** A dashed orange target ring that draws on (`p` 0–1) and turns slowly. */
const Ring: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p: number }> = ({ x, y, r, p }) => {
  const frame = useCurrentFrame();
  if (p <= 0) return null;
  return (
    <g transform={`rotate(${frame * 0.6} ${x} ${y})`}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={PAL.orange} strokeWidth={7} strokeDasharray="18 14" pathLength={1000} strokeDashoffset={(1 - p) * 1000} />
    </g>
  );
};

/** A calendar page centred at (x, y): coloured header with `top`, a big date. */
const CalPage: React.FC<{ readonly x: number; readonly y: number; readonly top: string; readonly date: string; readonly accent: string; readonly p: number }> = ({ x, y, top, date, accent, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-150 + 6} y={-110 + 8} width={300} height={220} rx={18} fill={INK} opacity={0.25} stroke="none" />
      <rect x={-150} y={-110} width={300} height={220} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d="M -150 -50 L -150 -92 Q -150 -110 -132 -110 L 132 -110 Q 150 -110 150 -92 L 150 -50 Z" fill={accent} {...O} strokeWidth={3} />
      {[-90, 90].map((rx) => (
        <rect key={rx} x={rx - 8} y={-126} width={16} height={34} rx={8} fill="#5c6672" {...O} />
      ))}
      <Txt x={0} y={-66} t={top} size={28} color={PAL.paper} />
      <Txt x={0} y={42} t={date} size={64} color={PAL.navy} />
    </g>
  ) : null;

const CaveStillScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const p = clamp01((now - t0) / (t1 - t0));
  const z = 1 + 0.08 * smooth(p);
  const lamp = onPhoto(z, FOCUS.x, FOCUS.y, LAMP.x, LAMP.y);
  const cards = 1 - smooth(ramp(now, T.so + 0.5, T.so + 0.95));
  return (
    <AbsoluteFill>
      <ArchivePhoto src="isolation/flow/flow1-s001-CLEAN.png" p={p} from={toward(1, FOCUS.x, FOCUS.y)} to={toward(1.08, FOCUS.x, FOCUS.y)} grade={false} caption="Illustration · AI image" />
      <Svg>
        <g opacity={1 - smooth(ramp(now, T.so, T.so + 0.6))}>
          <Ring x={lamp.x} y={lamp.y} r={70 * z} p={ramp(now, T.dark, T.dark + 0.55)} />
        </g>
        <Chip x={960} y={140} t="NO CLOCK. NO SUN." p={popAt(now, T.notice) * (1 - smooth(ramp(now, T.oneMan - 0.1, T.oneMan + 0.25)))} size={44} color={PAL.paper} fill={INK} />
        <Chip x={960} y={140} t="1962" p={popAt(now, T.y1962) * cards} size={60} color={PAL.navy} />
        <g opacity={cards}>
          <CalPage x={600} y={830} top="REAL DATE" date="SEPT 14" accent={PAL.blue} p={popAt(now, T.y1962 + 0.45)} />
          <CalPage x={1320} y={830} top="HIS COUNT" date="AUG 20" accent={PAL.orange} p={popAt(now, T.y1962 + 0.85)} />
          <Chip x={960} y={830} t="25 DAYS LOST" p={popAt(now, T.y1962 + 1.3)} size={34} color={PAL.paper} fill={PAL.coral} />
        </g>
        <rect x={0} y={0} width={1920} height={1080} fill="#10131c" opacity={ramp(now, T.so, T.so + 0.8, 0, 0.55)} stroke="none" />
        <HandCaption now={now} text="What does isolation do to your brain?" start={T.so + 0.15} end={T.soEnd} x={960} y={300} size={72} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 2 · the world map (real coastlines, Natural Earth)
// World px (10 px / degree, see lib/worldLand.ts). The camera pans from the North Atlantic down to Antarctica on
// "research station", then pulls back to the whole world while the lines meet in the pink brain.
const W_ = (lon: number, lat: number) => ({ x: (lon + 180) * LAND_PX_PER_DEG, y: (85 - lat) * LAND_PX_PER_DEG });
type MapKey = readonly [number, number, number, number]; // time, zoom, centre lon, centre lat
const MAP_KEYS: readonly MapKey[] = [
  [B.s2, 1, -40, 28],
  [T.station - 1.2, 1, -40, 28],
  [T.station, 1, -30, -28],
  [T.same - 0.1, 1, -30, -28],
  [T.same + 0.9, 0.6, -20, 4],
];
const mapCam = (now: number) => {
  let k = 0;
  while (k < MAP_KEYS.length - 1 && now > MAP_KEYS[k + 1][0]) k++;
  const a = MAP_KEYS[k];
  const b = MAP_KEYS[Math.min(k + 1, MAP_KEYS.length - 1)];
  const e = smooth(clamp01((now - a[0]) / Math.max(0.001, b[0] - a[0])));
  const z = a[1] + (b[1] - a[1]) * e;
  const c = W_(a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e);
  return { z, cx: c.x, cy: c.y };
};
/** World px → screen px for the map camera at `now`. */
const mapScreen = (now: number, x: number, y: number) => {
  const c = mapCam(now);
  return { x: 960 + (x - c.cx) * c.z, y: 540 + (y - c.cy) * c.z };
};

type SiteKind = "cave" | "room" | "tank" | "dome" | "station";
// dx/dy = the card's offset from its pin, in world px
const SITES: readonly { readonly k: SiteKind; readonly at: number; readonly lon: number; readonly lat: number; readonly dx: number; readonly dy: number; readonly label: string; readonly place: string }[] = [
  { k: "cave", at: T.caves, lon: 7.7, lat: 44.1, dx: 250, dy: -60, label: "CAVE", place: "ALPS" },
  { k: "room", at: T.rooms, lon: -84.05, lat: 39.8, dx: 30, dy: 300, label: "SILENT ROOM", place: "OHIO" },
  { k: "tank", at: T.tanks, lon: -77.1, lat: 39.0, dx: 330, dy: 80, label: "TANK", place: "MARYLAND" },
  { k: "dome", at: T.dome, lon: -110.8, lat: 32.6, dx: 20, dy: 330, label: "GLASS DOME", place: "ARIZONA" },
  { k: "station", at: T.station, lon: -8.3, lat: -70.7, dx: -330, dy: -150, label: "STATION", place: "ANTARCTICA" },
];
const BRAIN_AT = { x: 960, y: 540, r: 92 };

/** Small site icon centred at (0, 0), about 90 px. */
const SiteIcon: React.FC<{ readonly k: SiteKind }> = ({ k }) => {
  if (k === "cave")
    return (
      <g {...O}>
        <path d="M -48 30 Q -46 -34 0 -36 Q 46 -34 48 30 Z" fill="#8d7bb0" />
        <path d="M -26 30 Q -24 -12 0 -14 Q 24 -12 26 30 Z" fill="#33416e" />
        <circle cx={0} cy={10} r={7} fill="#ffe58a" />
      </g>
    );
  if (k === "room")
    return (
      <g {...O}>
        <rect x={-42} y={-32} width={84} height={64} rx={6} fill="#c9ced6" />
        {[-28, -10, 8, 26].map((x) => (
          <path key={x} d={`M ${x} -24 L ${x + 8} -14 L ${x} -4 L ${x + 8} 6 L ${x} 16`} fill="none" strokeWidth={2} />
        ))}
      </g>
    );
  if (k === "tank")
    return (
      <g {...O}>
        <rect x={-46} y={-20} width={92} height={50} rx={22} fill="#7fb8d6" />
        <path d="M -34 0 Q -24 -8 -14 0 T 6 0 T 26 0 T 38 0" fill="none" stroke={PAL.paper} strokeWidth={3} />
      </g>
    );
  if (k === "dome")
    return (
      <g {...O}>
        <path d="M -46 30 L 0 -34 L 46 30 Z" fill="#bfe6f7" />
        <path d="M -23 -2 L 23 -2 M -34 14 L 34 14 M 0 -34 L 0 30" fill="none" strokeWidth={1.6} />
      </g>
    );
  return (
    <g {...O}>
      <rect x={-40} y={-26} width={80} height={34} rx={4} fill="#d9534f" />
      {[-30, -8, 14].map((x) => (
        <rect key={x} x={x} y={-18} width={14} height={12} fill={PAL.skyLight} />
      ))}
      {[-32, -10, 12, 32].map((x) => (
        <path key={x} d={`M ${x} 8 L ${x} 30`} strokeWidth={4} />
      ))}
      <path d="M -50 30 L 50 30" strokeWidth={3} />
    </g>
  );
};

/** The pink brain the five sites lead to (centre at BRAIN_AT). */
const PinkBrain: React.FC<{ readonly p: number }> = ({ p }) =>
  p > 0.01 ? (
    <g transform={`translate(${BRAIN_AT.x} ${BRAIN_AT.y}) scale(${Math.min(1.08, p)})`}>
      <circle cx={0} cy={0} r={BRAIN_AT.r} fill="#f4a7b9" {...O} strokeWidth={3} />
      <path d="M -50 -40 Q -20 -60 0 -30 Q 20 -62 50 -38 M -66 6 Q -36 -12 -10 10 Q 18 -14 64 4 M -44 46 Q -14 30 6 50 Q 30 34 52 48 M 0 -82 L 0 80" fill="none" stroke="#c8708a" strokeWidth={5} strokeLinecap="round" />
    </g>
  ) : null;

const LAND = WORLD_LAND.map((d) => ({ d, ice: parseFloat(d.slice(1).split(" ")[1]) > 1450 }));
const MapView: React.FC<{ readonly now: number }> = ({ now }) => {
  const c = mapCam(now);
  const meet = smooth(ramp(now, T.same + 0.3, T.same + 1.1));
  const cardsOut = 1 - smooth(ramp(now, T.same - 0.1, T.same + 0.3));
  // the northern cards leave before the camera pans down to Antarctica (nothing slides off the frame)
  const northOut = 1 - smooth(ramp(now, T.station - 1.35, T.station - 1.05));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#bfe3f5" stroke="none" />
      <g transform={`translate(${960 - c.cx * c.z} ${540 - c.cy * c.z}) scale(${c.z})`}>
        {[-60, -30, 0, 30, 60].map((lat) => (
          <path key={lat} d={`M 0 ${(85 - lat) * LAND_PX_PER_DEG} L 3600 ${(85 - lat) * LAND_PX_PER_DEG}`} stroke="#a7d3ea" strokeWidth={2 / c.z} />
        ))}
        {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lon) => (
          <path key={lon} d={`M ${(lon + 180) * LAND_PX_PER_DEG} 0 L ${(lon + 180) * LAND_PX_PER_DEG} 1700`} stroke="#a7d3ea" strokeWidth={2 / c.z} />
        ))}
        {LAND.map((l, i) => (
          <path key={i} d={l.d} fill={l.ice ? "#f2f8fc" : "#9fd49a"} stroke={INK} strokeWidth={2.2 / c.z} strokeLinejoin="round" />
        ))}
      </g>
      <Chip x={360} y={110} t="70 YEARS OF EXPERIMENTS" p={popAt(now, T.seventy) * northOut} size={30} />
      {SITES.map((st) => {
        const w = W_(st.lon, st.lat);
        const pin = mapScreen(now, w.x, w.y);
        const card = mapScreen(now, w.x + st.dx, w.y + st.dy);
        const pp = popAt(now, st.at);
        const cp = popAt(now, st.at + 0.15) * cardsOut * (st.k === "station" ? 1 : northOut);
        const line = ramp(now, st.at + 0.1, st.at + 0.45);
        // after "And they kept finding…": a dashed line runs from each pin to the brain
        const mx = pin.x + (BRAIN_AT.x - pin.x) * meet;
        const my = pin.y + (BRAIN_AT.y - pin.y) * meet;
        return (
          <g key={st.k}>
            {cp > 0.01 && line > 0 && (
              <path d={`M ${pin.x} ${pin.y} L ${pin.x + (card.x - pin.x) * line} ${pin.y + (card.y - pin.y) * line}`} stroke={INK} strokeWidth={3} strokeDasharray="10 8" opacity={Math.min(1, cp)} />
            )}
            {meet > 0 && <path d={`M ${pin.x} ${pin.y} L ${mx} ${my}`} stroke="#c8708a" strokeWidth={5} strokeDasharray="12 10" />}
            {pp > 0.01 && (
              <g transform={`translate(${pin.x} ${pin.y}) scale(${Math.min(1.1, pp)})`}>
                <path d="M 0 0 L -14 -26 A 16 16 0 1 1 14 -26 Z" fill={PAL.coral} {...O} />
                <circle cx={0} cy={-34} r={6} fill={PAL.paper} {...O} strokeWidth={1.6} />
              </g>
            )}
            {cp > 0.01 && (
              <g transform={`translate(${card.x} ${card.y}) scale(${Math.min(1.08, cp)})`} opacity={Math.min(1, cp * 1.5)}>
                <rect x={-130} y={-82} width={260} height={164} rx={16} fill={PAL.paper} {...O} strokeWidth={3} />
                <g transform="translate(0 -24)">
                  <SiteIcon k={st.k} />
                </g>
                <Txt x={0} y={44} t={st.label} size={st.label.length > 8 ? 26 : 32} color={PAL.navy} />
                <Txt x={0} y={70} t={st.place} size={20} color="#5c6672" />
              </g>
            )}
          </g>
        );
      })}
      <PinkBrain p={popAt(now, T.sameThing + 0.4)} />
      <HostLive now={now} x={1760} y={1000} scale={0.6} mood={now > T.same ? "thinking" : "happy"} />
    </g>
  );
};

// HeadRoom, at the ALARM end (world 3600): the Brain at the memory belt's end, Trump on the left
const HR_KEYS: readonly CamKey[] = [
  [DIVE.at, 1, 2640, 540],
  [B.s3, 1.04, 2660, 550],
];
const HeadView: React.FC<{ readonly now: number }> = ({ now }) => {
  const alarm = now >= T.emergency ? 1 : 0;
  return (
    <SafeShot now={now} keys={HR_KEYS} worldW={HEAD_W}>
      <HeadRoom alarm={alarm} hours="24 h">
        <Brain x={2440} y={FEET} scale={1.1} mood={alarm ? "shock" : "happy"} leftArm={alarm ? 120 : 25} rightArm={alarm ? 120 : 25} />
        <HostLive now={now} x={1960} y={FEET} scale={0.64} mood={alarm ? "surprised" : "thinking"} />
      </HeadRoom>
    </SafeShot>
  );
};

const MapScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const alarm = now >= T.emergency;
  const frame = useCurrentFrame();
  const restP = popAt(now, T.rest - 0.1);
  const cross = ramp(now, T.emergency, T.emergency + 0.35);
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.s2, B.s2 + 0.4))}>
          <HeadDive now={now} start={DIVE.at} dur={DIVE.dur} head={BRAIN_AT} outside={<MapView now={now} />} inside={<HeadView now={now} />} />
        </g>
        {/* screen-space chips over the HeadRoom (Brain at screen x ≈ 760, ALARM at ≈ 1650) */}
        {restP > 0.01 && (
          <g>
            <Chip x={760} y={170} t="ALONE = REST?" p={restP * (1 - smooth(ramp(now, B.s3 - 0.45, B.s3 - 0.1)))} size={38} />
            {cross > 0 && <path d={`M 600 170 L ${600 + 320 * cross} 170`} stroke={PAL.coral} strokeWidth={9} strokeLinecap="round" opacity={1 - smooth(ramp(now, B.s3 - 0.45, B.s3 - 0.1))} />}
          </g>
        )}
        <Chip x={1600} y={170} t="EMERGENCY!" p={popAt(now, T.emergency) * (1 - smooth(ramp(now, B.s3 - 0.45, B.s3 - 0.1)))} size={44} color={PAL.paper} fill={PAL.coral} />
        {alarm && <rect x={0} y={0} width={1920} height={1080} fill="#ff6b4a" opacity={(frame % 16 < 8 ? 0.1 : 0.02) * (1 - ramp(now, B.s3 - 0.45, B.s3 - 0.1))} stroke="none" />}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 4–5 · the seven doors → the Cave
type DoorKind = "clock" | "reality" | "edges" | "map" | "defences" | "radar" | "peace";
const DOORS: readonly { readonly k: DoorKind; readonly at: number; readonly label: string; readonly c: string }[] = [
  { k: "clock", at: T.clock, label: "CLOCK", c: PAL.blue },
  { k: "reality", at: T.reality, label: "REALITY", c: PAL.mustard },
  { k: "edges", at: T.edges, label: "EDGES", c: PAL.teal },
  { k: "map", at: T.map, label: "MAP", c: PAL.coral },
  { k: "defences", at: T.defences, label: "DEFENCES", c: PAL.plum },
  { k: "radar", at: T.radar, label: "RADAR", c: PAL.orange },
  { k: "peace", at: T.peace, label: "PEACE", c: "#3f8a5f" },
];
const DW = 180;
const DH = 280;
const DGAP = 46;
const DX0 = 192;
const DTOP = 230;
const doorX = (i: number) => DX0 + i * (DW + DGAP);
const SHRINK = { at: T.byEnd, dur: 0.7, k: 0.62, px: 960, py: 300 };
const shrinkK = (now: number) => 1 - (1 - SHRINK.k) * smooth(ramp(now, SHRINK.at, SHRINK.at + SHRINK.dur));
/** Door 1's opening on screen after the shrink (the portal into the Cave). */
const DOOR1 = {
  x: SHRINK.px + (doorX(0) + 14 - SHRINK.px) * SHRINK.k,
  y: SHRINK.py + (DTOP + 14 - SHRINK.py) * SHRINK.k,
  w: (DW - 28) * SHRINK.k,
  h: (DH - 14) * SHRINK.k,
};

const DoorIcon: React.FC<{ readonly k: DoorKind }> = ({ k }) => {
  switch (k) {
    case "clock":
      return (
        <g {...O}>
          <circle cx={0} cy={0} r={40} fill={PAL.paper} strokeWidth={3} />
          <path d="M 0 0 L 0 -26 M 0 0 L 18 10" fill="none" strokeWidth={5} />
        </g>
      );
    case "reality":
      return (
        <g {...O}>
          <path d="M -46 0 Q 0 -40 46 0 Q 0 40 -46 0 Z" fill={PAL.paper} strokeWidth={3} />
          <circle cx={0} cy={0} r={16} fill={PAL.blue} />
          <circle cx={0} cy={0} r={6} fill={INK} stroke="none" />
        </g>
      );
    case "edges":
      return (
        <g fill="none" stroke={INK} strokeWidth={4} strokeDasharray="8 7" strokeLinecap="round">
          <circle cx={0} cy={-30} r={16} />
          <path d="M 0 -14 L 0 22 M 0 22 L -16 50 M 0 22 L 16 50 M -24 0 L 24 0" />
        </g>
      );
    case "map":
      return (
        <g {...O}>
          <path d="M -44 -30 L -14 -38 L 14 -30 L 44 -38 L 44 34 L 14 42 L -14 34 L -44 42 Z" fill="#e9d9a6" />
          <path d="M -14 -38 L -14 34 M 14 -30 L 14 42" fill="none" strokeWidth={2} />
          <path d="M -32 22 Q -10 -4 6 6 T 34 -20" fill="none" stroke={PAL.coral} strokeWidth={4} strokeDasharray="6 6" />
        </g>
      );
    case "defences":
      return (
        <g {...O}>
          <path d="M 0 -44 L 36 -30 Q 38 16 0 44 Q -38 16 -36 -30 Z" fill="#7fb8d6" strokeWidth={3} />
          <path d="M 0 -26 L 0 26 M -20 -4 L 20 -4" fill="none" stroke={PAL.paper} strokeWidth={6} />
        </g>
      );
    case "radar":
      return (
        <g {...O}>
          <path d="M -36 10 A 40 40 0 0 1 30 -36 Z" fill="#c9ced6" strokeWidth={3} />
          <path d="M -4 -12 L -10 40 M -26 40 L 6 40" fill="none" strokeWidth={4} />
          <path d="M 18 -50 Q 34 -44 40 -28 M 26 -62 Q 50 -54 54 -32" fill="none" stroke={PAL.orange} strokeWidth={4} />
        </g>
      );
    default:
      return (
        <g {...O}>
          <circle cx={-22} cy={-14} r={16} fill={PAL.paper} />
          <circle cx={22} cy={-14} r={16} fill={PAL.paper} />
          <path d="M -40 34 Q -22 4 -4 34 Z M 4 34 Q 22 4 40 34 Z" fill={PAL.sky} />
          <path d="M 0 -48 C -10 -60 -24 -46 0 -32 C 24 -46 10 -60 0 -48 Z" fill={PAL.coral} />
        </g>
      );
  }
};

const Door: React.FC<{ readonly now: number; readonly i: number }> = ({ now, i }) => {
  const d = DOORS[i];
  const x = doorX(i);
  const show = i === 0 ? 1 : popAt(now, DOOR1_SHUT - 0.2 + i * 0.09);
  const named = smooth(ramp(now, d.at, d.at + 0.45));
  const open = i === 0 ? Math.max(named, 1 - smooth(ramp(now, DOOR1_SHUT, DOOR1_SHUT + 0.4))) : named;
  if (show <= 0.01) return null;
  return (
    <g transform={`translate(${x + DW / 2} ${DTOP + DH}) scale(${Math.min(1.06, show)}) translate(${-(x + DW / 2)} ${-(DTOP + DH)})`}>
      {/* frame + lit room behind */}
      <rect x={x} y={DTOP} width={DW} height={DH} rx={8} fill="#6d5a8a" {...O} strokeWidth={3} />
      <rect x={x + 14} y={DTOP + 14} width={DW - 28} height={DH - 14} fill="#fff3c4" {...O} />
      <g opacity={named} transform={`translate(${x + DW / 2} ${DTOP + DH / 2 + 4})`}>
        <DoorIcon k={d.k} />
      </g>
      {/* the panel swings open on its left hinge */}
      <g transform={`translate(${x + 14} 0) scale(${1 - 0.82 * open} 1) translate(${-(x + 14)} 0)`}>
        <rect x={x + 14} y={DTOP + 14} width={DW - 28} height={DH - 14} fill={d.c} {...O} strokeWidth={3} />
        <rect x={x + 34} y={DTOP + 40} width={DW - 68} height={90} rx={6} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />
        <rect x={x + 34} y={DTOP + 150} width={DW - 68} height={90} rx={6} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />
        <circle cx={x + DW - 34} cy={DTOP + DH / 2 + 10} r={8} fill={PAL.mustard} {...O} />
      </g>
      {/* the number plate + the label as it is named */}
      <circle cx={x + DW / 2} cy={DTOP - 4} r={20} fill={PAL.paper} {...O} />
      <Txt x={x + DW / 2} y={DTOP + 6} t={`${i + 1}`} size={26} color={PAL.navy} />
      <g opacity={named}>
        <Txt x={x + DW / 2} y={DTOP + DH + 48} t={d.label} size={d.label.length > 7 ? 28 : 32} color={PAL.navy} />
      </g>
    </g>
  );
};

/** Teaser cards under the doors (card centre x, y); `kind` picks the drawing. */
const Teaser: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly kind: "squirrels" | "ghost" | "glass"; readonly t: string }> = ({ x, y, p, kind, t }) => {
  const frame = useCurrentFrame();
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-140} y={-100} width={280} height={200} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
      {kind === "squirrels" &&
        [-56, 34].map((sx, k) => (
          <g key={sx} transform={`translate(${sx + ((frame * 0.8) % 20)} ${-4 + (k ? 6 : 0)})`} {...O}>
            <path d="M -30 10 Q -66 -6 -52 -40 Q -36 -54 -30 -30 Q -40 -14 -22 -2" fill="#b5793f" />
            <ellipse cx={0} cy={6} rx={28} ry={20} fill="#c98a4b" />
            <circle cx={26} cy={-12} r={14} fill="#c98a4b" />
            <path d="M 22 -24 L 26 -36 L 32 -24" fill="#c98a4b" />
            <circle cx={30} cy={-14} r={2.5} fill={INK} stroke="none" />
            <path d="M -14 -10 Q -6 -30 10 -14 Z" fill="#e9d9a6" />
            <path d="M -10 24 L -14 36 M 12 24 L 16 36" fill="none" />
          </g>
        ))}
      {kind === "ghost" && (
        <g {...O}>
          <g opacity={0.45} transform="translate(30 0)">
            <circle cx={0} cy={-44} r={22} fill="#8d949c" strokeDasharray="8 6" />
            <path d="M -26 60 L -24 -14 Q 0 -26 24 -14 L 26 60 Z" fill="#8d949c" strokeDasharray="8 6" />
          </g>
          <circle cx={-40} cy={-38} r={20} fill="#f6d6c0" />
          <path d="M -62 64 L -60 -10 Q -40 -20 -20 -10 L -18 64 Z" fill={PAL.teal} />
        </g>
      )}
      {kind === "glass" && (
        <g {...O}>
          <path d="M -100 60 L -100 40 L 100 40 L 100 60 Z" fill="#e9c99a" />
          <path d="M -80 40 L 0 -70 L 80 40 Z" fill="#bfe6f7" />
          <path d="M -44 -10 L 44 -10 M -62 14 L 62 14 M 0 -70 L 0 40 M -40 -14 L -40 40 M 40 -14 L 40 40" fill="none" strokeWidth={1.6} />
        </g>
      )}
      <Txt x={0} y={90} t={t} size={22} color="#5c6672" />
    </g>
  );
};

const FixIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly kind: "sun" | "talk" | "voice" }> = ({ x, y, p, kind }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <circle cx={0} cy={0} r={84} fill={PAL.paper} strokeWidth={3} />
      {kind === "sun" && (
        <g>
          {Array.from({ length: 8 }, (_, k) => (
            <path key={k} d={`M ${Math.cos((k * Math.PI) / 4) * 40} ${Math.sin((k * Math.PI) / 4) * 40} L ${Math.cos((k * Math.PI) / 4) * 60} ${Math.sin((k * Math.PI) / 4) * 60}`} stroke={PAL.orange} strokeWidth={6} />
          ))}
          <circle cx={0} cy={0} r={28} fill="#ffd166" />
        </g>
      )}
      {kind === "talk" && (
        <g>
          <path d="M -50 -34 L 50 -34 Q 58 -34 58 -26 L 58 16 Q 58 24 50 24 L -6 24 L -28 44 L -24 24 L -50 24 Q -58 24 -58 16 L -58 -26 Q -58 -34 -50 -34 Z" fill={PAL.sky} />
          <path d="M -34 -10 L 34 -10 M -34 6 L 14 6" fill="none" strokeWidth={4} />
        </g>
      )}
      {kind === "voice" && (
        <g>
          <rect x={-40} y={-50} width={44} height={96} rx={10} fill="#5c6672" />
          <rect x={-34} y={-38} width={32} height={66} rx={4} fill={PAL.skyLight} />
          <path d="M 18 -24 Q 32 -4 18 16 M 32 -38 Q 54 -4 32 30" fill="none" stroke={PAL.coral} strokeWidth={5} />
        </g>
      )}
    </g>
  ) : null;

const DoorsView: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = shrinkK(now);
  const teaserOut = 1 - smooth(ramp(now, SHRINK.at - 0.2, SHRINK.at + 0.2));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#ece6f6" stroke="none" />
      <rect x={-20} y={900} width={1960} height={200} fill="#d9cfe9" {...O} />
      <g transform={`translate(${SHRINK.px} ${SHRINK.py}) scale(${k}) translate(${-SHRINK.px} ${-SHRINK.py})`}>
        {DOORS.map((d, i) => (
          <Door key={d.k} now={now} i={i} />
        ))}
      </g>
      <g opacity={teaserOut}>
        <Teaser x={490} y={750} p={popAt(now, T.squirrels)} kind="squirrels" t="marching squirrels" />
        <Teaser x={830} y={750} p={popAt(now, T.ghost)} kind="ghost" t="a ghost copy" />
        <Teaser x={doorX(6) + DW / 2 - 20} y={750} p={popAt(now, T.glass)} kind="glass" t="a glass world" />
      </g>
      <FixIcon x={700} y={660} p={popAt(now, T.three)} kind="sun" />
      <FixIcon x={960} y={660} p={popAt(now, T.simple)} kind="talk" />
      <FixIcon x={1220} y={660} p={popAt(now, T.ways)} kind="voice" />
      <Chip x={960} y={830} t="3 WAYS TO HELP" p={popAt(now, T.ways + 0.4)} size={32} />
      <HostLive now={now} x={200} y={1010} scale={0.6} mood="happy" />
    </g>
  );
};

// The Cave (surface), as Chapter 1 opens it: the team at the cabin, the shaft, Trump on the right
const CAVE_KEYS: readonly CamKey[] = [
  [DOOR_DIVE.at, 1, 860, 540],
  [HOOK_END, 1, 940, 540],
];
export const HookCaveView: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={CAVE_KEYS} worldW={CAVE_W} worldH={CAVE_H}>
    <Cave>
      <Person x={CAVE.teamA} y={CAVE.surface} scale={1.0} n={0} sitting expression="neutral" />
      <Person x={CAVE.teamB} y={CAVE.surface} scale={1.0} n={2} expression="happy" leftArm={14} rightArm={40} />
      <HostLive now={now} x={1640} y={CAVE.surface} scale={0.62} mood="happy" />
    </Cave>
  </SafeShot>
);

/** Door 1's opening before the shrink (where the HeadRoom sits at the start of the doors scene). */
const DOOR1_FULL = { x: doorX(0) + 14, y: DTOP + 14, w: DW - 28, h: DH - 14 };
const DoorsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const doors = <DoorsView now={now} />;
  return (
    <AbsoluteFill>
      <Svg>
        {now < DOOR_DIVE.at ? (
          <PortalZoom now={now} start={DOOR_OUT.at} dur={DOOR_OUT.dur} reverse portal={{ kind: "rect", ...DOOR1_FULL, rx: 4 }} outer={doors} inner={<HeadView now={now} />} innerBg="#f6d3df" />
        ) : (
          <PortalZoom
            now={now}
            start={DOOR_DIVE.at}
            dur={DOOR_DIVE.dur}
            portal={{ kind: "rect", ...DOOR1, rx: 4 }}
            outer={doors}
            inner={<HookCaveView now={now} />}
            innerBg="#bfe3f5"
            fadeIn={[0.05, 0.35]}
            flash="#fff3c4"
          />
        )}
      </Svg>
    </AbsoluteFill>
  );
};

export const HOOK_SCENES: SceneDef[] = [
  { from: HOOK_START, to: B.s2, C: CaveStillScene },
  { from: B.s2, to: B.s3, C: MapScene },
  { from: B.s3, to: HOOK_END, C: DoorsScene },
];

// Light cues on on-screen events (names = family originals; rotate09 spreads them over their variants).
export const HOOK_SFX: SfxCue[] = [
  { at: 0.05, name: "tunnel-wind", len: 5.5, gain: 0.04 }, // the file is near full scale: 0.04 keeps it ≥ 10 dB under the voice
  { at: T.dark + 0.05, name: "pop-small" },
  { at: T.notice, name: "click" },
  { at: T.y1962, name: "pop" },
  { at: T.y1962 + 0.45, name: "swipe" },
  { at: T.y1962 + 0.85, name: "swipe" },
  { at: T.y1962 + 1.3, name: "ding" },
  { at: T.so, name: "whoosh-soft" },
  { at: B.s2, name: "swipe" },
  { at: T.seventy, name: "pop-small" },
  { at: T.caves, name: "pop" },
  { at: T.rooms, name: "pop" },
  { at: T.tanks, name: "pop" },
  { at: T.dome, name: "pop" },
  { at: T.station, name: "pop" },
  { at: T.same, name: "whoosh-soft" },
  { at: T.sameThing + 0.4, name: "pop-small" },
  { at: DIVE.at, name: "whoosh" },
  { at: T.rest - 0.1, name: "click" },
  { at: T.emergency, name: "beep-monitor", len: 1.6 },
  { at: B.s3, name: "whoosh-soft" },
  { at: DOOR1_SHUT, name: "creak", len: 0.9, gain: 0.6 },
  ...DOORS.map((d) => ({ at: d.at, name: "click" as const })),
  { at: T.squirrels, name: "pop-small" },
  { at: T.ghost, name: "pop-small" },
  { at: T.glass, name: "pop-small" },
  { at: SHRINK.at, name: "whoosh-soft" },
  { at: T.three, name: "ding" },
  { at: T.simple, name: "pop-small" },
  { at: T.ways, name: "sparkle-twinkle" },
  { at: DOOR_DIVE.at, name: "whoosh" },
];
