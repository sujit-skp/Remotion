// Story 10 · 1-minute sample: the opening of the film with the real voiceover.
//   cold open (Milo on sleeping Leo's nose → ACHOO, freeze) → rewind swirl → s1 jungle wide (butterflies, birds,
//   "spot the blue butterfly") → Leo walks in → medium shots → "Roar like Leo!" → wide.
// Render: npx remotion render src/lion.ts LM-Sample "Stories/10 TheTinyMouseWhoSavedtheKing/media/videos/Sample-720p.mp4" --scale=0.6667 --gl=angle
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Leo } from "../characters/leo/Leo";
import { Milo } from "../characters/milo/Milo";
import { RimDefs } from "../characters/rig";
import { TITLE_FONT, ease, ramp } from "../characters/theme";
import { CUES, FPS, LINES, gapBefore, lineAt, lineEnd, lineWith, talkOf, wordAt } from "./timing";
import { Bird, Butterfly, FallingLeaves } from "./world";

const W = 1920;
const H = 1080;

// ---- the sample's lines (found by their words, so a re-voiced script still lines up)
const L_HOOK = lineWith("What would you do");
const L_TODAY = lineWith("Today, the biggest lion");
const L_SPOT = lineWith("Can you find the blue butterfly");
const L_LEO = lineWith("mighty lion named Leo");
const L_BIG = lineWith("biggest and strongest");
const L_FUR = lineWith("golden-orange fur");
const L_ROAR = lineWith("Can you roar like Leo");
const L_WOW = lineWith("what a mighty roar");
const L_NEXT = lineWith("monkeys waved");
export const SAMPLE_SEC = gapBefore(L_NEXT) + 1.2;

// ---- key times
const T_SNEEZE = 2.6;
const T_SWIRL = lineEnd(L_HOOK) - 0.05;
const T_WALK_IN = lineAt(L_LEO) - 0.3;
const T_MED = lineAt(L_BIG) - 0.15;
const T_LEO_STOP = Math.min(wordAt(L_LEO, "Leo") + 0.6, T_MED - 0.25);
const T_ROAR = lineEnd(L_ROAR) + 0.25; // Leo roars while the kids roar
const T_WIDE2 = lineAt(L_WOW) - 0.1;

const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;

/** A still camera on a set image + an svg layer in the same world coordinates. */
const Shot: React.FC<{ set: string; cam: [number, number, number]; shake?: number; children: React.ReactNode }> = ({ set, cam, shake = 0, children }) => {
  const [z, cx, cy] = cam;
  const tf = `translate(${W / 2 + shake} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#9fe0ff" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <RimDefs />
        <g transform={tf}>
          <image href={staticFile(`lion/sets/${set}.svg`)} x={0} y={0} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
          {children}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Big comic word that pops in and floats. */
const Pow: React.FC<{ text: string; x: number; y: number; t0: number; now: number; dur?: number; size?: number; color?: string }> = ({ text, x, y, t0, now, dur = 1.4, size = 150, color = "#ffd23d" }) => {
  const u = now - t0;
  if (u < 0 || u > dur) return null;
  const s = u < 0.18 ? ease(u / 0.18) * 1.15 : 1.15 - 0.15 * Math.min(1, (u - 0.18) / 0.2);
  const o = u > dur - 0.25 ? (dur - u) / 0.25 : 1;
  return (
    <g transform={`translate(${x} ${y - u * 30}) scale(${s}) rotate(-6)`} opacity={o}>
      <text textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={color} stroke="#7a2e12" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

/** A join-in pill (top centre, clear of the watermark and of faces). */
const Pill: React.FC<{ text: string; t0: number; t1: number; now: number }> = ({ text, t0, t1, now }) => {
  if (now < t0 || now > t1) return null;
  const s = Math.min(1, ease((now - t0) / 0.3));
  const o = Math.min(1, (t1 - now) / 0.3);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 70,
          left: "50%",
          transform: `translateX(-50%) scale(${s})`,
          opacity: o,
          background: "#ff8b79",
          color: "#ffffff",
          fontFamily: TITLE_FONT,
          fontWeight: 800,
          fontSize: 64,
          padding: "10px 46px",
          borderRadius: 60,
          border: "6px solid #ffffff",
          boxShadow: "0 8px 0 rgba(122,46,18,0.35)",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

/** Burned-in subtitles: short chunks, cream text with a dark outline; `top` moves them clear of a close-up face. */
const Subtitles: React.FC<{ now: number; top: boolean }> = ({ now, top }) => {
  const c = CUES.find((q) => now >= q.s - 0.05 && now <= q.e + 0.25);
  if (!c) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          [top ? "top" : "bottom"]: top ? 175 : 42,
          textAlign: "center",
          fontFamily: TITLE_FONT,
          fontWeight: 800,
          fontSize: 58,
          color: "#fff6dc",
          WebkitTextStroke: "11px #3b1a0e",
          paintOrder: "stroke fill",
          textShadow: "0 5px 8px rgba(0,0,0,0.35)",
        }}
      >
        {c.text}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ shots
/** Cold open: close on sleeping Leo's face (set s2 behind), Milo tiptoes along his nose; ACHOO; Milo flies up; freeze. */
const ColdOpen: React.FC<{ now: number }> = ({ now }) => {
  const k = 3.2;
  const X0 = 1330;
  const Y0 = 2240;
  const noseTop = Y0 - (1568 - 452) * (700 / 1538) * k;
  const build = ramp(now, T_SNEEZE - 1.1, T_SNEEZE - 0.05);
  const after = now >= T_SNEEZE;
  const fly = ramp(now, T_SNEEZE, T_SNEEZE + 0.75);
  const freeze = now > T_SNEEZE + 0.75;
  // Milo: tiptoes right-to-left along the nose, then flies up in an arc and freezes mid-air
  const walkX = interpolate(now, [0, T_SNEEZE - 1.1], [X0 + 60, X0 - 10], { extrapolateRight: "clamp" });
  const mx = after ? walkX - 330 * ease(fly) : walkX;
  const my = after ? noseTop - 250 * Math.sin(fly * Math.PI * 0.62) : noseTop + 4;
  const spin = after ? -140 * ease(fly) : 0;
  const leoExpr = after ? (now < T_SNEEZE + 0.35 ? "sneeze" : "surprised") : "sleep";
  const drift = freeze ? (now - T_SNEEZE - 0.75) * 6 : 0;
  return (
    <Shot set="s2" cam={[1.35 + drift * 0.004, 960 - 260 * 0.35, 540 - 240 * 0.35]} shake={after && now < T_SNEEZE + 0.35 ? Math.sin(now * 90) * 10 : 0}>
      {at(X0, Y0 + (build > 0 && !after ? -build * 14 : 0), <Leo s={k} expr={leoExpr as "sleep"} look={after ? [-0.7, -0.8] : undefined} t={now} headTilt={after && now < T_SNEEZE + 0.3 ? -4 : 0} />)}
      <g transform={`translate(${mx} ${my}) rotate(${spin} 0 -50)`}>
        <Milo s={1.25} view="side" flip walk={after ? undefined : now} expr={after ? "surprised" : "curious"} armL={after ? 60 : 0} t={now} />
      </g>
      <Butterfly x={1050 + Math.sin(now * 1.4) * 40} y={420 + Math.cos(now * 1.9) * 24} s={1} t={now} />
      <Pow text="ACHOO!" x={560} y={640} t0={T_SNEEZE} now={now} dur={1.6} size={170} />
    </Shot>
  );
};

/** The s1 jungle: wide, then cuts to Leo. */
const Jungle: React.FC<{ now: number }> = ({ now }) => {
  // Leo walks in from the left along the path, stops at his tree, turns to face us
  const walking = now >= T_WALK_IN && now < T_LEO_STOP;
  const lx = interpolate(now, [T_WALK_IN, T_LEO_STOP], [-200, 690], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shown = now >= T_WALK_IN;
  const roaring = now >= T_ROAR && now < T_ROAR + 1.6;
  const shake = roaring ? Math.sin(now * 70) * 9 * (1 - (now - T_ROAR) / 1.6) : 0;
  // camera: wide → medium on Leo (L_BIG) → wide again for "Wow" (cuts, no pans)
  const cam: [number, number, number] =
    now < T_MED || now >= T_WIDE2 ? [1, 960, 540] : now < lineAt(L_ROAR) ? [1.6, 700, 590] : [1.22, 780, 600];
  const expr = roaring ? "roar" : now >= T_WIDE2 ? "happy" : now >= lineAt(L_FUR) ? "happy" : "neutral";
  const birdsOff = Math.max(0, now - T_ROAR);
  return (
    <Shot set="s1" cam={cam} shake={shake}>
      {/* birds crossing the sky; at the roar two more burst off the tree */}
      <Bird x={-100 + ((now * 70) % 2300)} y={170 + Math.sin(now) * 20} s={0.8} t={now} />
      <Bird x={-300 + ((now * 70) % 2300)} y={220 + Math.sin(now + 1) * 20} s={0.6} t={now + 0.3} color="#ffcf3d" />
      {now >= T_ROAR && (
        <>
          <Bird x={820 + birdsOff * 260} y={260 - birdsOff * 160} s={0.7} t={now} color="#3ec8ff" />
          <Bird x={760 - birdsOff * 240} y={300 - birdsOff * 170} s={0.6} t={now + 0.2} color="#ff6fb0" flip />
          <FallingLeaves x={300} y={150} w={900} h={700} t={now - T_ROAR} n={8} />
        </>
      )}
      {shown && at(lx, 975, walking ? <Leo s={0.8} view="side" flip walk={now} expr="happy" t={now} /> : <Leo s={0.8} expr={expr} armL={roaring ? 35 : 0} armR={roaring ? 35 : now >= T_WIDE2 ? 110 : 0} talk={talkOf(now, "LEO")} t={now} />)}
      {/* the blue butterfly (the kids spot it) + two more */}
      <Butterfly x={1180 + Math.sin(now * 0.9) * 220} y={640 + Math.sin(now * 1.7) * 70} s={1.1} t={now} rot={Math.sin(now) * 12} />
      <Butterfly x={330 + Math.cos(now * 1.1) * 60} y={720 + Math.sin(now * 1.3) * 30} s={0.7} t={now + 0.4} color="#ff8bd0" />
      <Butterfly x={1600 + Math.sin(now * 1.2) * 50} y={560 + Math.cos(now * 1.6) * 40} s={0.6} t={now + 0.8} color="#ffb13d" />
      <Pow text="ROAR!" x={1150} y={560} t0={T_ROAR} now={now} dur={1.5} size={160} color="#ff9a3d" />
    </Shot>
  );
};

/** Rewind swirl: the old shot spins down into a white dip, the new one spins out (no two scenes on top of each other). */
const swirl = (now: number) => {
  const u = (now - T_SWIRL) / 0.9;
  if (u < 0 || u > 1) return null;
  const k = u < 0.5 ? u * 2 : (1 - u) * 2;
  return { white: ease(k), rot: (u < 0.5 ? -1 : 1) * 200 * ease(k), scale: 1 + 0.6 * ease(k) };
};

// ------------------------------------------------------------------ sound: [time s, sfx/norm name, volume, seconds]
const SFX: [number, string, number, number?][] = [
  [0.05, "tweet", 0.35, 4],
  [0.4, "pop-small-v", 0.22, 1],
  [0.9, "pop-small-v1", 0.22, 1],
  [1.4, "pop-small-v2", 0.22, 1],
  [T_SNEEZE - 0.02, "whoosh-synth", 0.55, 1.5],
  [T_SNEEZE + 0.05, "boing", 0.45, 1.5],
  [T_SWIRL, "whoosh-soft-synth", 0.4, 1.5],
  [lineAt(L_TODAY) + 0.6, "tweet", 0.3, 5],
  [lineAt(L_SPOT) + 0.1, "pop-v", 0.45, 1],
  [lineEnd(L_SPOT) + 0.3, "sparkle-twinkle", 0.17, 2],
  [T_WALK_IN + 0.2, "footsteps-synth", 0.35, Math.max(1, T_LEO_STOP - T_WALK_IN - 0.2)],
  [lineAt(L_ROAR) + 0.1, "pop-v1", 0.45, 1],
  [T_ROAR, "roar-synth", 0.27, 2.2],
  [lineAt(L_WOW) + 0.05, "ding-synth", 0.12, 2],
];

export const LionSample: React.FC = () => {
  const f = useCurrentFrame();
  const now = f / FPS;
  const sw = swirl(now);
  const inOpen = now < T_SWIRL + 0.45;
  const end = Math.min(1, Math.max(0, (now - (SAMPLE_SEC - 1.2)) / 1.1));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: sw ? `rotate(${sw.rot}deg) scale(${sw.scale})` : undefined }}>{inOpen ? <ColdOpen now={now} /> : <Jungle now={now} />}</AbsoluteFill>
      {sw && <AbsoluteFill style={{ background: "#ffffff", opacity: sw.white }} />}
      <Pill text="Spot the blue butterfly!" t0={lineAt(L_SPOT)} t1={lineEnd(L_SPOT) + 2.2} now={now} />
      <Pill text="Roar like Leo!" t0={lineAt(L_ROAR)} t1={T_ROAR + 1.6} now={now} />
      <Subtitles now={now} top={inOpen} />
      {end > 0 && <AbsoluteFill style={{ background: "#000", opacity: end }} />}
      {/* audio */}
      <Html5Audio src={staticFile("lion/voiceover.wav")} volume={() => 1 - end} />
      <Html5Audio
        src={staticFile("lion/music.mp3")}
        volume={(fr) => {
          const sec = fr / FPS;
          const gap = LINES.reduce((m, l) => Math.min(m, sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0), 99);
          return (0.05 + 0.08 * Math.min(1, gap / 0.4)) * (1 - Math.min(1, Math.max(0, (sec - (SAMPLE_SEC - 1.2)) / 1.1)));
        }}
      />
      {SFX.map(([t, name, v, d], i) => (
        <Sequence key={i} from={Math.round(t * FPS)} durationInFrames={Math.round((d ?? 3) * FPS)}>
          <Html5Audio src={staticFile(`sfx/norm/${name}.mp3`)} volume={(fr) => v * Math.min(1, ((d ?? 3) * FPS - fr) / 12)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
