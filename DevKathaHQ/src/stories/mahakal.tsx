import React from "react";
import {
  AbsoluteFill,
  Easing,
  Html5Audio,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Flash, Overlays } from "../Katha/Effects";

export const FPS = 30;
export const MAHAKAL_DURATION_SECONDS = 321.72;
export const MAHAKAL_DURATION_FRAMES = Math.ceil(MAHAKAL_DURATION_SECONDS * FPS); // 9652 frames

const FADE_TIME = 0.6; // crossfade duration in seconds
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type FocusTarget =
  | "wide"
  | "mahakal_face"
  | "dushan"
  | "trishul"
  | "beam"
  | "burning"
  | "armies"
  | "runes";

export type CameraMove =
  | "push-in"
  | "pull-out"
  | "pan-left"
  | "pan-right"
  | "rise"
  | "drift";

export interface MahakalShot {
  id: number;
  img: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  start: number;
  end: number;
  focus: FocusTarget;
  move: CameraMove;
  fx: ("glow" | "rays" | "mist" | "smoke" | "dust" | "embers" | "petals" | "lightning" | "shake")[];
  flash?: boolean;
}

export const SHOTS: MahakalShot[] = [
  // 1. Intro (0 - 32s): Om Namah Shivaya... Har Har Mahadev... Avantika
  {
    id: 1,
    img: 4, // Close-up portrait of Mahakal with third eye radiant beam
    start: 0.0,
    end: 16.0,
    focus: "mahakal_face",
    move: "push-in",
    fx: ["rays", "glow", "dust"],
  },
  {
    id: 2,
    img: 1, // Wide battlefield & dark presence rising
    start: 16.0,
    end: 32.0,
    focus: "wide",
    move: "rise",
    fx: ["mist", "embers", "glow"],
  },

  // 2. Verse 1 (32 - 82s): Naam tha Dushan, man mein aag jalti thi...
  {
    id: 3,
    img: 1, // Dushan with flaming sword
    start: 32.0,
    end: 58.0,
    focus: "dushan",
    move: "pan-right",
    fx: ["embers", "smoke"],
  },
  {
    id: 4,
    img: 1, // Wide battlefield confrontation
    start: 58.0,
    end: 82.0,
    focus: "wide",
    move: "drift",
    fx: ["embers", "glow"],
  },

  // 3. Pre-Chorus (82 - 105s): Rajya jale, senaein gireen... lau ab bhi jalti thi
  {
    id: 5,
    img: 7, // Demon warlord & scorched battlefield / Mahakal's power
    start: 82.0,
    end: 105.0,
    focus: "wide",
    move: "push-in",
    fx: ["rays", "embers", "glow"],
  },

  // 4. Chorus 1 (105 - 142s): Har Har Mahadev! Jahan bhakt pukaare...
  {
    id: 6,
    img: 3, // Frontal towering Mahakal with Sanskrit runes ring
    start: 105.0,
    end: 124.0,
    focus: "wide",
    move: "pull-out",
    flash: true,
    fx: ["lightning", "rays", "glow"],
  },
  {
    id: 7,
    img: 2, // Cosmic rune vortex & electric Trishul
    start: 124.0,
    end: 142.0,
    focus: "trishul",
    move: "pan-left",
    fx: ["rays", "petals", "glow"],
  },

  // 5. Verse 2 (142 - 175s): Chaar bhai nidar khade... Talwar utha ke Dushan ne...
  {
    id: 8,
    img: 1, // Dushan advancing
    start: 142.0,
    end: 160.0,
    focus: "dushan",
    move: "push-in",
    fx: ["embers", "smoke"],
  },
  {
    id: 9,
    img: 1, // Final step of arrogance
    start: 160.0,
    end: 175.0,
    focus: "wide",
    move: "pan-left",
    fx: ["embers", "lightning", "glow"],
  },

  // 6. Chorus 2 (175 - 222s): Har Har Mahadev! Bhakti ki jyoti jale!
  {
    id: 10,
    img: 6, // Mahakal charging with dual lightning Trishul!
    start: 175.0,
    end: 198.0,
    focus: "wide",
    move: "push-in",
    flash: true,
    fx: ["lightning", "rays", "petals", "glow"],
  },
  {
    id: 11,
    img: 3, // Frontal Mahakal with glowing runes ring
    start: 198.0,
    end: 222.0,
    focus: "runes",
    move: "rise",
    fx: ["glow", "rays", "dust"],
  },

  // 7. Bridge: Earth Splits & Tandav (222 - 262s): Dharti fati! Agni uthi! Goonja Trishul ka vaar...
  {
    id: 12,
    img: 5, // Third eye fire beam incinerating demon army!
    start: 222.0,
    end: 242.0,
    focus: "beam",
    move: "push-in",
    flash: true,
    fx: ["lightning", "shake", "embers", "smoke"],
  },
  {
    id: 13,
    img: 6, // Dual lightning Trishul & flying demon soldiers
    start: 242.0,
    end: 262.0,
    focus: "armies",
    move: "pan-right",
    fx: ["lightning", "embers", "rays"],
  },

  // 8. Bridge: Spoken Declaration (262 - 275s): "Main rakshak hoon, main samhaarak hoon..."
  {
    id: 14,
    img: 4, // Deep close-up on Mahakal's third eye & fiery eyes
    start: 262.0,
    end: 275.0,
    focus: "mahakal_face",
    move: "push-in",
    fx: ["mist", "glow", "rays"],
  },

  // 9. Climax (275 - 296s): "Main Kaal hoon!" Dushan garja... Ek hi prahaar mein Mahakal ne...
  {
    id: 15,
    img: 1, // Dushan's desperate final sword strike
    start: 275.0,
    end: 285.0,
    focus: "dushan",
    move: "push-in",
    fx: ["embers", "lightning", "smoke"],
  },
  {
    id: 16,
    img: 7, // Decisive Trishul strike & crushed demon warlord
    start: 285.0,
    end: 296.0,
    focus: "trishul",
    move: "pull-out",
    flash: true,
    fx: ["lightning", "shake", "rays", "embers"],
  },

  // 10. Final Chorus (296 - 315s): Har Har Mahadev! Jyotirling bana amar...
  {
    id: 17,
    img: 2, // Full cosmic glory of Mahakal
    start: 296.0,
    end: 315.0,
    focus: "wide",
    move: "rise",
    fx: ["rays", "petals", "glow", "lightning"],
  },

  // 11. Outro (315 - 321.72s): Jai Mahakal! Jai Mahakal!
  {
    id: 18,
    img: 4, // Peaceful divine portrait fading out
    start: 315.0,
    end: MAHAKAL_DURATION_SECONDS,
    focus: "mahakal_face",
    move: "drift",
    fx: ["glow", "dust"],
  },
];

// Focus anchors: [x%, y%, baseScale] per image
const ANCHORS: Record<1 | 2 | 3 | 4 | 5 | 6 | 7, Record<FocusTarget, [number, number, number]>> = {
  1: {
    wide: [50, 50, 1.03],
    mahakal_face: [77, 26, 1.45],
    dushan: [34, 44, 1.4],
    trishul: [60, 26, 1.35],
    beam: [50, 50, 1.1],
    burning: [50, 80, 1.25],
    armies: [50, 80, 1.25],
    runes: [50, 50, 1.1],
  },
  2: {
    wide: [50, 50, 1.03],
    mahakal_face: [34, 28, 1.5],
    dushan: [34, 28, 1.3],
    trishul: [74, 28, 1.45],
    beam: [50, 50, 1.1],
    burning: [76, 68, 1.4],
    armies: [76, 68, 1.4],
    runes: [44, 68, 1.35],
  },
  3: {
    wide: [50, 50, 1.03],
    mahakal_face: [40, 22, 1.45],
    dushan: [50, 50, 1.1],
    trishul: [22, 28, 1.4],
    beam: [50, 50, 1.1],
    burning: [60, 75, 1.35],
    armies: [68, 65, 1.35],
    runes: [55, 52, 1.3],
  },
  4: {
    wide: [50, 50, 1.03],
    mahakal_face: [50, 40, 1.25],
    dushan: [50, 50, 1.1],
    trishul: [50, 50, 1.1],
    beam: [50, 30, 1.35],
    burning: [50, 50, 1.1],
    armies: [50, 50, 1.1],
    runes: [50, 50, 1.1],
  },
  5: {
    wide: [50, 50, 1.03],
    mahakal_face: [32, 28, 1.4],
    dushan: [78, 25, 1.4],
    trishul: [22, 26, 1.35],
    beam: [52, 38, 1.3],
    burning: [62, 70, 1.4],
    armies: [80, 60, 1.3],
    runes: [34, 20, 1.4],
  },
  6: {
    wide: [50, 50, 1.03],
    mahakal_face: [28, 25, 1.45],
    dushan: [84, 65, 1.35],
    trishul: [56, 32, 1.4],
    beam: [50, 50, 1.1],
    burning: [50, 80, 1.3],
    armies: [72, 35, 1.4],
    runes: [50, 50, 1.1],
  },
  7: {
    wide: [50, 50, 1.03],
    mahakal_face: [40, 26, 1.4],
    dushan: [76, 58, 1.35],
    trishul: [22, 24, 1.45],
    beam: [50, 50, 1.1],
    burning: [50, 80, 1.3],
    armies: [48, 55, 1.35],
    runes: [50, 50, 1.1],
  },
};

const ease = Easing.inOut(Easing.sin);

function getShotTransform(shot: MahakalShot, t: number, len: number): {
  transform: string;
  origin: string;
} {
  const [ox, oy, baseScale] = ANCHORS[shot.img][shot.focus] ?? [50, 50, 1.03];
  const p = ease(Math.min(1, Math.max(0, t / Math.max(len, 0.1))));

  let s = baseScale;
  let tx = 0;
  let ty = 0;

  switch (shot.move) {
    case "push-in":
      s = interpolate(p, [0, 1], [baseScale, baseScale * 1.06]);
      break;
    case "pull-out":
      s = interpolate(p, [0, 1], [baseScale * 1.06, baseScale]);
      break;
    case "pan-left":
      s = baseScale * 1.03;
      tx = interpolate(p, [0, 1], [1.5, -1.5]);
      break;
    case "pan-right":
      s = baseScale * 1.03;
      tx = interpolate(p, [0, 1], [-1.5, 1.5]);
      break;
    case "rise":
      s = baseScale * 1.03;
      ty = interpolate(p, [0, 1], [1.5, -1.5]);
      break;
    case "drift":
    default: {
      s = interpolate(p, [0, 1], [baseScale, baseScale * 1.04]);
      const dir = shot.id % 2 ? 1 : -1;
      tx = interpolate(p, [0, 1], [-0.8 * dir, 0.8 * dir]);
      break;
    }
  }

  let sx = 0;
  let sy = 0;
  if (shot.fx.includes("shake") && t < 1.0) {
    const k = (1 - t / 1.0) * 8;
    sx = (random(`sx${shot.id}-${Math.round(t * 30)}`) - 0.5) * 2 * k;
    sy = (random(`sy${shot.id}-${Math.round(t * 30)}`) - 0.5) * 2 * k;
  }

  const transform = `translate(${sx}px, ${sy}px) translate(${tx}%, ${ty}%) scale(${s})`;
  const origin = `${ox}% ${oy}%`;
  return { transform, origin };
}

export const MahakalSong: React.FC = () => {
  const frame = useCurrentFrame();
  const T = frame / FPS;

  // Active shots: current visible shot + fading shots
  const visibleShots = SHOTS.filter(
    (shot, i) => T >= shot.start - (i ? FADE_TIME : 0) && T < shot.end,
  );

  // Intro fade in from black (0 to 1.5s)
  const introFade = interpolate(T, [0, 1.5], [0, 1], clamp);

  // Outro fade to black (last 3 seconds)
  const outroFade = interpolate(
    T,
    [MAHAKAL_DURATION_SECONDS - 2.5, MAHAKAL_DURATION_SECONDS],
    [1, 0],
    clamp,
  );

  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      {/* Visual Shots */}
      {visibleShots.map((shot) => {
        const isFirst = shot.id === 1;
        const shownFrom = isFirst ? 0 : shot.start - FADE_TIME;
        const t = T - shownFrom;
        const len = shot.end - shownFrom;

        const shotOpacity = isFirst
          ? 1
          : interpolate(T, [shownFrom, shot.start], [0, 1], clamp);

        const { transform, origin } = getShotTransform(shot, t, len);

        return (
          <AbsoluteFill key={shot.id} style={{ opacity: shotOpacity }}>
            <AbsoluteFill
              style={{
                transform,
                transformOrigin: origin,
              }}
            >
              <Img
                src={staticFile(`mahakal/img/${shot.img}.jpg`)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "saturate(1.08) contrast(1.04)",
                }}
              />
            </AbsoluteFill>

            {/* Overlays and atmospheric FX */}
            <Overlays
              fx={shot.fx}
              mode={shot.img === 1 ? "A" : "B"}
              t={t}
              len={len}
              n={shot.id}
            />

            {/* Flash on dramatic musical reveals */}
            {shot.flash ? <Flash t={T - shot.start} /> : null}
          </AbsoluteFill>
        );
      })}

      {/* Global Intro and Outro Black Fades */}
      <AbsoluteFill
        style={{
          background: "#000000",
          opacity: 1 - introFade,
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background: "#000000",
          opacity: 1 - outroFade,
          pointerEvents: "none",
        }}
      />

      {/* Pristine Song Audio (no BGM or SFX layered on top) */}
      <Html5Audio
        src={staticFile("mahakal/song.mp3")}
        volume={(fr) => {
          const t = fr / FPS;
          const fadeIn = interpolate(t, [0, 1.2], [0, 1], clamp);
          const fadeOut = interpolate(
            t,
            [MAHAKAL_DURATION_SECONDS - 2.5, MAHAKAL_DURATION_SECONDS],
            [1, 0],
            clamp,
          );
          return fadeIn * fadeOut;
        }}
      />
    </AbsoluteFill>
  );
};
