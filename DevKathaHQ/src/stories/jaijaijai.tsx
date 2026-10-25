import React from "react";
import {
  AbsoluteFill,
  Easing,
  Html5Audio,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Flash, Overlays } from "../Katha/Effects";

export const FPS = 30;
export const SONG_DURATION_SECONDS = 120.48;
export const SONG_DURATION_FRAMES = Math.ceil(SONG_DURATION_SECONDS * FPS); // 3615 frames

const FADE_TIME = 0.6; // crossfade duration in seconds
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type CameraMove =
  | "push-in"
  | "pull-out"
  | "pan-left"
  | "pan-right"
  | "rise"
  | "drift";

export interface BhajanShot {
  id: number;
  img: number; // sceneN.png under public/jaijaijai/img/
  video?: string; // sceneN.mp4 under public/jaijaijai/videos/
  start: number;
  end: number;
  move: CameraMove;
  fx: ("glow" | "rays" | "mist" | "dust" | "embers" | "petals")[];
  flash?: boolean;
}

// 9 SHOTS STORYBOARD FOR JAI JAI JAI BAJRANGBALI (120.48s)
export const JAIJAIJAI_SHOTS: BhajanShot[] = [
  {
    id: 1,
    img: 1, // Temple Courtyard dawn with dholak & flags
    start: 0.0,
    end: 14.0,
    move: "push-in",
    fx: ["rays", "glow", "dust"],
  },
  {
    id: 2,
    img: 2, // Blissful Bajrangbali chanting Ram
    video: "scene2.mp4",
    start: 14.0,
    end: 23.0,
    move: "drift",
    fx: ["glow", "rays"],
    flash: true,
  },
  {
    id: 3,
    img: 3, // Lal Langot Gada protector & boat of devotees
    start: 23.0,
    end: 32.0,
    move: "push-in",
    fx: ["rays", "glow", "mist"],
  },
  {
    id: 4,
    img: 4, // Dancing Veer Hanuman with cymbals & falling petals
    video: "scene4.mp4",
    start: 32.0,
    end: 49.0,
    move: "rise",
    fx: ["petals", "glow", "rays"],
    flash: true,
  },
  {
    id: 5,
    img: 6, // Interlude: Sacred sanctum altar & golden bells (reused from song 01)
    start: 49.0,
    end: 61.5,
    move: "pull-out",
    fx: ["rays", "dust", "glow"],
  },
  {
    id: 6,
    img: 7, // Sanjeevani flight soaring in twilight (reused from song 01)
    video: "scene7.mp4",
    start: 61.5,
    end: 69.5,
    move: "rise",
    fx: ["rays", "glow", "dust"],
    flash: true,
  },
  {
    id: 7,
    img: 5, // Hridaya Darshan: Ram & Sita in Hanuman's heart
    video: "scene5.mp4",
    start: 69.5,
    end: 78.0,
    move: "push-in",
    fx: ["embers", "glow", "rays"],
    flash: true,
  },
  {
    id: 8,
    img: 8, // Heroic Abhay Mudra blessing portrait (reused from song 01)
    video: "scene8.mp4",
    start: 78.0,
    end: 96.0,
    move: "push-in",
    fx: ["rays", "glow", "dust"],
    flash: true,
  },
  {
    id: 9,
    img: 9, // Supreme Ram Darbar celestial throne (reused from song 01)
    video: "scene9.mp4",
    start: 96.0,
    end: 120.48,
    move: "drift",
    fx: ["rays", "petals", "glow"],
    flash: true,
  },
];

export interface LyricCue {
  start: number;
  end: number;
  text: string;
}

export const JAIJAIJAI_LYRICS: LyricCue[] = [
  { start: 0.0, end: 14.0, text: "॥ जय श्री राम ॥\n[दिव्य वाद्य संगीत]" },
  { start: 14.0, end: 18.5, text: "जय जय जय बजरंगबली" },
  { start: 18.5, end: 23.0, text: "राम नाम की धुन है चली" },
  { start: 23.0, end: 27.5, text: "लाल लंगोट गदा है हाथ में" },
  { start: 27.5, end: 32.0, text: "भक्तों की नैया तेरे साथ में" },
  { start: 32.0, end: 37.0, text: "नाच रहे हैं वीर हनुमान" },
  { start: 37.0, end: 41.5, text: "गाते गाते श्री राम का नाम" },
  { start: 41.5, end: 45.0, text: "हे महावीर, हे बलवान" },
  { start: 45.0, end: 49.0, text: "चरणों में तेरे मेरा प्रणाम" },
  { start: 49.0, end: 61.5, text: "॥ ॐ हनुमते नमः ॥\n[मधुर बाँसुरी व करताल]" },
  { start: 61.5, end: 65.5, text: "संजीवनी बूटी तुम लाये" },
  { start: 65.5, end: 69.5, text: "लक्ष्मण जी के प्राण बचाये" },
  { start: 69.5, end: 73.5, text: "लंका जला दी पूंछ घुमा के" },
  { start: 73.5, end: 78.0, text: "राम सिया को मन में बसा के" },
  { start: 78.0, end: 82.5, text: "नाच रहे हैं वीर हनुमान" },
  { start: 82.5, end: 87.0, text: "गाते गाते श्री राम का नाम" },
  { start: 87.0, end: 91.0, text: "हे महावीर, हे बलवान" },
  { start: 91.0, end: 96.0, text: "चरणों में तेरे मेरा प्रणाम" },
  { start: 96.0, end: 104.0, text: "जय श्री राम, जय हनुमान" },
  { start: 104.0, end: 112.0, text: "जय श्री राम, जय हनुमान" },
  { start: 112.0, end: 120.48, text: "जय श्री राम, जय हनुमान 🚩" },
];

const ease = Easing.inOut(Easing.sin);

function getShotTransform(shot: BhajanShot, t: number, len: number) {
  const p = ease(Math.min(1, Math.max(0, t / Math.max(len, 0.1))));
  let s = 1.04;
  let tx = 0;
  let ty = 0;

  switch (shot.move) {
    case "push-in":
      s = interpolate(p, [0, 1], [1.02, 1.07]);
      break;
    case "pull-out":
      s = interpolate(p, [0, 1], [1.07, 1.02]);
      break;
    case "pan-left":
      s = 1.04;
      tx = interpolate(p, [0, 1], [1.5, -1.5]);
      break;
    case "pan-right":
      s = 1.04;
      tx = interpolate(p, [0, 1], [-1.5, 1.5]);
      break;
    case "rise":
      s = 1.04;
      ty = interpolate(p, [0, 1], [1.5, -1.5]);
      break;
    case "drift":
    default:
      s = interpolate(p, [0, 1], [1.03, 1.06]);
      tx = interpolate(p, [0, 1], [-0.8, 0.8]);
      break;
  }

  return {
    transform: `scale(${s.toFixed(4)}) translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%)`,
    origin: "50% 50%",
  };
}

// WRITING-ALONG LYRICS COMPONENT (NOT LABEL-BASED)
const WritingLyrics: React.FC<{
  cue: LyricCue;
  time: number;
}> = ({ cue, time }) => {
  const dur = cue.end - cue.start;
  const localTime = time - cue.start;

  // Reveal characters progressively across ~85% of duration, then hold
  const activeFraction = Math.min(1, Math.max(0, localTime / (dur * 0.82)));
  const charCount = cue.text.length;
  const visibleCount = Math.min(charCount, Math.ceil(activeFraction * charCount));
  const displayText = cue.text.slice(0, visibleCount);

  // Soft fade in/out
  const fadeIn = interpolate(localTime, [0, 0.3], [0, 1], clamp);
  const fadeOut = interpolate(localTime, [dur - 0.4, dur], [1, 0], clamp);
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 74,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
      }}
    >
      {/* Soft atmospheric radial gradient glow behind text for 100% legibility (no card box!) */}
      <div
        style={{
          position: "absolute",
          width: "70%",
          height: 140,
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(10, 4, 0, 0.72) 0%, rgba(5, 2, 0, 0.45) 55%, transparent 100%)",
          filter: "blur(12px)",
          pointerEvents: "none",
        }}
      />

      {/* Writing-along sacred text */}
      <div
        style={{
          position: "relative",
          fontFamily: "'Kalam', 'Cinzel', serif",
          fontSize: 52,
          fontWeight: 700,
          color: "#FFFFFF",
          textAlign: "center",
          whiteSpace: "pre-line",
          letterSpacing: 1.5,
          textShadow:
            "0 0 10px rgba(255, 220, 120, 0.9), 0 0 24px rgba(255, 140, 20, 0.8), 0 4px 14px rgba(0, 0, 0, 0.95)",
          padding: "0 30px",
          maxWidth: "88%",
        }}
      >
        {displayText}
        {/* Subtle glowing cursor while writing */}
        {visibleCount < charCount && localTime < dur * 0.82 && (
          <span
            style={{
              display: "inline-block",
              width: 4,
              height: 44,
              backgroundColor: "#FFE27A",
              marginLeft: 6,
              verticalAlign: "middle",
              boxShadow: "0 0 10px #FFB300",
              animation: "none",
            }}
          />
        )}
      </div>
    </div>
  );
};

// FULL 4K VIDEO PLAYER FOR JAI JAI JAI BAJRANGBALI
export const JaiJaiJaiBajrangbaliVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const time = frame / FPS;

  const activeShots = JAIJAIJAI_SHOTS.filter((s, idx) => {
    const isFirst = idx === 0;
    const isLast = idx === JAIJAIJAI_SHOTS.length - 1;
    const winStart = isFirst ? s.start : s.start - FADE_TIME;
    const winEnd = isLast ? s.end : s.end + FADE_TIME;
    return time >= winStart && time <= winEnd;
  });

  const currentLyric = JAIJAIJAI_LYRICS.find(
    (c) => time >= c.start && time < c.end
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Background Audio (Lossless PCM 48kHz Stereo) */}
      <Html5Audio src={staticFile("jaijaijai/audio/song.wav")} startFrom={0} />

      {/* Visual Shots with Full-Screen Video & Native High-Res Stills */}
      {activeShots.map((shot) => {
        const isFirst = shot.id === JAIJAIJAI_SHOTS[0].id;
        const isLast = shot.id === JAIJAIJAI_SHOTS[JAIJAIJAI_SHOTS.length - 1].id;
        const len = shot.end - shot.start;
        const localTime = time - shot.start;

        let opacity = 1;
        if (!isFirst && localTime < 0) {
          opacity = interpolate(localTime, [-FADE_TIME, 0], [0, 1], clamp);
        } else if (!isLast && localTime > len) {
          opacity = interpolate(localTime, [len, len + FADE_TIME], [1, 0], clamp);
        }

        const { transform, origin } = getShotTransform(shot, localTime, len);

        // Veo video animation (first 8 seconds if available)
        const hasVideo = Boolean(shot.video);
        const videoDuration = 8.0;

        return (
          <AbsoluteFill
            key={`shot-${shot.id}`}
            style={{
              opacity,
              overflow: "hidden",
            }}
          >
            {/* If shot has video, simply play video full screen */}
            {hasVideo && (
              <Sequence
                from={Math.round(shot.start * FPS)}
                durationInFrames={Math.round((videoDuration + 0.6) * FPS)}
                layout="none"
              >
                <AbsoluteFill
                  style={{
                    opacity:
                      localTime > videoDuration
                        ? interpolate(
                            localTime,
                            [videoDuration, videoDuration + 0.5],
                            [1, 0],
                            clamp
                          )
                        : 1,
                  }}
                >
                  <OffthreadVideo
                    src={staticFile(`jaijaijai/videos/${shot.video}`)}
                    muted
                    style={{
                      width: "100%",
                      height: "100%",
                    }}
                  />
                </AbsoluteFill>
              </Sequence>
            )}

            {/* High-Res Still Image (fades in smoothly as video ends, or runs for entire shot) */}
            <AbsoluteFill
              style={{
                opacity: hasVideo
                  ? interpolate(
                      localTime,
                      [videoDuration - 0.5, videoDuration],
                      [0, 1],
                      clamp
                    )
                  : 1,
              }}
            >
              <Img
                src={staticFile(`jaijaijai/img/scene${shot.img}.png`)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform,
                  transformOrigin: origin,
                }}
              />
            </AbsoluteFill>

            {/* Atmospheric Overlays (rays, mist, embers, glow, dust, petals) */}
            <Overlays
              fx={shot.fx}
              mode="B"
              t={Math.max(0, localTime)}
              len={len}
              n={shot.id}
            />

            {/* Scene transition flash */}
            {shot.flash && localTime >= 0 && localTime < 0.7 && (
              <Flash t={Math.max(0, localTime)} />
            )}
          </AbsoluteFill>
        );
      })}

      {/* @skpsd Official Channel Branding Logo Watermark (Top-Left) */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 44,
          zIndex: 40,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("brand/skp-logo.png")}
          style={{
            width: 96,
            height: "auto",
            opacity: 0.88,
            filter: "drop-shadow(0 3px 8px rgba(0, 0, 0, 0.75))",
          }}
        />
      </div>

      {/* Writing-Along Subtitle Animation (Not label-based) */}
      {currentLyric && (
        <WritingLyrics cue={currentLyric} time={time} />
      )}
    </AbsoluteFill>
  );
};
