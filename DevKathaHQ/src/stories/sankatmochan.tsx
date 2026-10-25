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
export const PART_DURATION_SECONDS = 175.31;
export const PART_DURATION_FRAMES = Math.ceil(PART_DURATION_SECONDS * FPS); // 5260 frames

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
  img: number; // sceneN.png
  video?: string; // sceneN.mp4 if animated
  start: number;
  end: number;
  move: CameraMove;
  fx: ("glow" | "rays" | "mist" | "dust" | "embers")[];
  flash?: boolean;
}

// PART 1 SHOTS (Scenes 1 to 10)
export const PART1_SHOTS: BhajanShot[] = [
  {
    id: 1,
    img: 1,
    video: "scene1.mp4",
    start: 0.0,
    end: 18.0,
    move: "push-in",
    fx: ["rays", "glow", "dust"],
  },
  {
    id: 2,
    img: 2,
    start: 18.0,
    end: 30.0,
    move: "drift",
    fx: ["mist", "glow"],
  },
  {
    id: 3,
    img: 3,
    video: "scene3.mp4",
    start: 30.0,
    end: 42.0,
    move: "rise",
    fx: ["rays", "glow"],
    flash: true,
  },
  {
    id: 4,
    img: 4,
    start: 42.0,
    end: 54.0,
    move: "drift",
    fx: ["glow", "dust"],
  },
  {
    id: 5,
    img: 5,
    start: 54.0,
    end: 66.0,
    move: "push-in",
    fx: ["rays", "glow"],
  },
  {
    id: 6,
    img: 6,
    video: "scene6.mp4",
    start: 66.0,
    end: 84.0,
    move: "rise",
    fx: ["embers", "glow"],
    flash: true,
  },
  {
    id: 7,
    img: 7,
    video: "scene7.mp4",
    start: 84.0,
    end: 102.0,
    move: "push-in",
    fx: ["rays", "glow", "dust"],
    flash: true,
  },
  {
    id: 8,
    img: 8,
    start: 102.0,
    end: 120.0,
    move: "pan-right",
    fx: ["mist", "glow"],
  },
  {
    id: 9,
    img: 9,
    start: 120.0,
    end: 140.0,
    move: "drift",
    fx: ["dust", "glow"],
  },
  {
    id: 10,
    img: 10,
    video: "scene10.mp4",
    start: 140.0,
    end: 175.31,
    move: "pull-out",
    fx: ["embers", "glow", "rays"],
    flash: true,
  },
];

// PART 2 SHOTS (Scenes 11 to 20)
export const PART2_SHOTS: BhajanShot[] = [
  {
    id: 11,
    img: 11,
    start: 0.0,
    end: 18.0,
    move: "drift",
    fx: ["mist", "glow"],
  },
  {
    id: 12,
    img: 12,
    video: "scene12.mp4",
    start: 18.0,
    end: 36.0,
    move: "rise",
    fx: ["rays", "glow", "dust"],
    flash: true,
  },
  {
    id: 13,
    img: 13,
    start: 36.0,
    end: 54.0,
    move: "push-in",
    fx: ["dust", "glow"],
  },
  {
    id: 14,
    img: 14,
    video: "scene14.mp4",
    start: 54.0,
    end: 72.0,
    move: "pan-left",
    fx: ["rays", "glow", "dust"],
    flash: true,
  },
  {
    id: 15,
    img: 15,
    start: 72.0,
    end: 90.0,
    move: "rise",
    fx: ["rays", "glow"],
  },
  {
    id: 16,
    img: 16,
    start: 90.0,
    end: 108.0,
    move: "push-in",
    fx: ["dust", "glow", "rays"],
  },
  {
    id: 17,
    img: 17,
    video: "scene17.mp4",
    start: 108.0,
    end: 126.0,
    move: "rise",
    fx: ["embers", "glow", "rays"],
    flash: true,
  },
  {
    id: 18,
    img: 18,
    start: 126.0,
    end: 142.0,
    move: "pan-right",
    fx: ["rays", "glow"],
  },
  {
    id: 19,
    img: 19,
    start: 142.0,
    end: 158.0,
    move: "push-in",
    fx: ["dust", "glow"],
  },
  {
    id: 20,
    img: 20,
    video: "scene20.mp4",
    start: 158.0,
    end: 175.31,
    move: "drift",
    fx: ["rays", "glow", "dust", "mist"],
    flash: true,
  },
];

export interface LyricCue {
  start: number;
  end: number;
  text: string;
}

// LYRICS FOR PART 1
export const PART1_LYRICS: LyricCue[] = [
  { start: 0.0, end: 30.0, text: "॥ ॐ हनुमते नमः ॥\n[दिव्य संगीत]" },
  { start: 30.0, end: 36.0, text: "जय हनुमान पवन के नंदन" },
  { start: 36.0, end: 42.0, text: "राम भक्त मेरे मन के चंदन" },
  { start: 42.0, end: 48.0, text: "महाबली तुम शक्ति निधान" },
  { start: 48.0, end: 54.0, text: "महाबली तुम शक्ति निधान" },
  { start: 54.0, end: 60.0, text: "दया करो हे कृपा निधान" },
  { start: 60.0, end: 66.0, text: "संकट मोचन नाम तुम्हारा" },
  { start: 66.0, end: 72.0, text: "भक्तों का तुम ही सहारा" },
  { start: 72.0, end: 84.0, text: "जय कपीश जय अंजनी दुलारे" },
  { start: 84.0, end: 90.0, text: "सबके काज संवारन हारे" },
  { start: 90.0, end: 96.0, text: "राम काज लगि आतुर भारी" },
  { start: 102.0, end: 108.0, text: "सीता सुधि लाए लंका जारी" },
  { start: 108.0, end: 114.0, text: "लक्ष्मण प्राण बचाए तुमने" },
  { start: 114.0, end: 120.0, text: "राम लखन उर लाए तुमने" },
  { start: 120.0, end: 126.0, text: "संकट मोचन नाम तुम्हारा" },
  { start: 126.0, end: 133.0, text: "भक्तों का तुम ही सहारा" },
  { start: 133.0, end: 150.0, text: "श्री राम जय राम जय जय राम" },
  { start: 150.0, end: 172.0, text: "राम सीता राम सीता राम" },
  { start: 172.0, end: 175.31, text: "जय जय श्री राम" },
];

// LYRICS FOR PART 2
export const PART2_LYRICS: LyricCue[] = [
  { start: 0.0, end: 30.0, text: "॥ ॐ हनुमते नमः ॥\n[दिव्य संगीत]" },
  { start: 30.0, end: 36.0, text: "जय हनुमान पवन के नंदन" },
  { start: 36.0, end: 42.0, text: "राम भक्त मेरे मन के चंदन" },
  { start: 42.0, end: 48.0, text: "महाबली तुम शक्ति निधान" },
  { start: 48.0, end: 54.0, text: "महाबली तुम शक्ति निधान" },
  { start: 54.0, end: 60.0, text: "दया करो हे कृपा निधान" },
  { start: 60.0, end: 66.0, text: "संकट मोचन नाम तुम्हारा" },
  { start: 66.0, end: 72.0, text: "भक्तों का तुम ही सहारा" },
  { start: 72.0, end: 84.0, text: "जय कपीश जय अंजनी दुलारे" },
  { start: 84.0, end: 90.0, text: "सबके काज संवारन हारे" },
  { start: 90.0, end: 96.0, text: "राम काज लगि आतुर भारी" },
  { start: 102.0, end: 108.0, text: "सीता सुधि लाए लंका जारी" },
  { start: 108.0, end: 114.0, text: "लक्ष्मण प्राण बचाए तुमने" },
  { start: 114.0, end: 120.0, text: "राम लखन उर लाए तुमने" },
  { start: 120.0, end: 126.0, text: "संकट मोचन नाम तुम्हारा" },
  { start: 126.0, end: 134.0, text: "भक्तों का तुम ही सहारा" },
  { start: 134.0, end: 146.0, text: "श्री राम जय राम जय जय राम" },
  { start: 146.0, end: 160.0, text: "राम सीता राम सीता राम" },
  { start: 160.0, end: 175.31, text: "जय जय श्री राम" },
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

// GENERIC BHAJAN RENDERER (NO BRANDING / NO WATERMARK)
interface BhajanPlayerProps {
  audioSrc: string;
  shots: BhajanShot[];
  lyrics: LyricCue[];
}

export const BhajanPlayer: React.FC<BhajanPlayerProps> = ({
  audioSrc,
  shots,
  lyrics,
}) => {
  const frame = useCurrentFrame();
  const time = frame / FPS;

  const activeShots = shots.filter((s, idx) => {
    const isFirst = idx === 0;
    const isLast = idx === shots.length - 1;
    const winStart = isFirst ? s.start : s.start - FADE_TIME;
    const winEnd = isLast ? s.end : s.end + FADE_TIME;
    return time >= winStart && time <= winEnd;
  });

  const currentLyric = lyrics.find((c) => time >= c.start && time < c.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Background Audio */}
      <Html5Audio src={staticFile(audioSrc)} startFrom={0} />

      {/* Visual Shots with Method 1: Feathered Video on Crisp 4K Still */}
      {activeShots.map((shot) => {
        const isFirst = shot.id === shots[0].id;
        const isLast = shot.id === shots[shots.length - 1].id;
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
                    src={staticFile(`sankatmochan/videos/${shot.video}`)}
                    muted
                    style={{
                      width: "100%",
                      height: "100%",
                    }}
                  />
                </AbsoluteFill>
              </Sequence>
            )}

            {/* 4K Still Image (active for still-only shots, or crossfades in after video finishes) */}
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
                src={staticFile(`sankatmochan/img/scene${shot.img}.png`)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform,
                  transformOrigin: origin,
                }}
              />
            </AbsoluteFill>

            {/* Atmospheric Overlays (rays, mist, embers, glow, dust) */}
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

      {/* NO LOGO / NO BRANDING - PURE CLEAN DEVOTIONAL PRESENTATION */}

      {/* Subtitle / Lyric Card (Clean, Sacred Calligraphy) */}
      {currentLyric && (
        <div
          style={{
            position: "absolute",
            bottom: 64,
            left: "50%",
            transform: "translateX(-50%)",
            maxWidth: "80%",
            textAlign: "center",
            padding: "12px 36px",
            background:
              "linear-gradient(180deg, rgba(20, 10, 0, 0.75) 0%, rgba(5, 5, 5, 0.9) 100%)",
            border: "1px solid rgba(255, 200, 80, 0.5)",
            borderRadius: 16,
            boxShadow:
              "0 8px 32px rgba(0, 0, 0, 0.9), 0 0 16px rgba(255, 170, 0, 0.3)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            style={{
              fontFamily: "'Kalam', 'Cinzel', serif",
              fontSize: 44,
              fontWeight: 700,
              color: "#FFF9E6",
              textShadow:
                "0 2px 8px rgba(0,0,0,0.9), 0 0 18px rgba(255, 180, 50, 0.8)",
              letterSpacing: 1.2,
              whiteSpace: "pre-line",
            }}
          >
            {currentLyric.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// COMPOSITION 1: PART 1
export const SankatMochanPart1Video: React.FC = () => (
  <BhajanPlayer
    audioSrc="sankatmochan/audio/part1.wav"
    shots={PART1_SHOTS}
    lyrics={PART1_LYRICS}
  />
);

// COMPOSITION 2: PART 2
export const SankatMochanPart2Video: React.FC = () => (
  <BhajanPlayer
    audioSrc="sankatmochan/audio/part2.wav"
    shots={PART2_SHOTS}
    lyrics={PART2_LYRICS}
  />
);
