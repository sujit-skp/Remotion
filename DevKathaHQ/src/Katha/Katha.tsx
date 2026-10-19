import React from "react";
import { AbsoluteFill, Easing, Html5Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadTiro } from "@remotion/google-fonts/TiroDevanagariHindi";
import type { StoryConfig } from "./types";
import { CARD, FADE, FPS, INTRO, INTRO_FADE, TITLE_HOLD, buildTimeline } from "./timeline";
import { Flash, Overlays, cameraTransform } from "./Effects";
import { EndScreen, NameCard, TitleCard } from "./Cards";

const tiro = loadTiro("normal", { subsets: ["devanagari", "latin"] }).fontFamily;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const f = (s: number) => Math.round(s * FPS);
// gentle start: everything that sounds in the first seconds swells in from silence
const swell = (t: number) => interpolate(t, [0, INTRO_FADE], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });

// scenes.txt uses short names; the shared library stores some under longer ones
const SFX_ALIAS: Record<string, string> = {
  bell: "bell-synth",
  bowl: "bowl-synth",
  sparkle: "sparkle-synth",
  thud: "thud-synth",
  rumble: "rumble-synth",
  fire: "fire-synth",
  riser: "tension-riser",
  shimmer: "heavenly-shimmer",
  tick: "clock-tick",
  wind: "tunnel-wind",
};
const SFX_VOL = 0.75; // library files are pre-mixed quiet
const MUSIC_VOL = 0.55;
const MUSIC_DUCK = 0.3; // under the voice

export const WATERMARK = { size: 96, margin: 26, opacity: 0.85 }; // px of the 1080-px frame

const Placeholder: React.FC<{ n: number; text: string; mode: string }> = ({ n, text, mode }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 35%, ${mode === "B" ? "#3B2A6B" : "#1F3A5A"}, #0B0A18)`,
      alignItems: "center",
      justifyContent: "center",
      padding: 140,
    }}
  >
    <div style={{ fontFamily: tiro, color: "#FFE7A0", fontSize: 42, opacity: 0.8 }}>Scene {n} · Mode {mode}</div>
    <div style={{ fontFamily: tiro, color: "#FFF6E0", fontSize: 50, lineHeight: 1.5, textAlign: "center", marginTop: 24 }}>{text}</div>
  </AbsoluteFill>
);

export const Katha: React.FC<{ story: StoryConfig }> = ({ story }) => {
  const frame = useCurrentFrame();
  const T = frame / FPS;
  const tl = React.useMemo(() => buildTimeline(story), [story]);
  const { scenes, assets, slug } = { scenes: story.scenes, assets: story.assets, slug: story.slug };
  const sfxHave = new Set(assets.sfx ?? []);
  const sfxFile = (name: string) => {
    const n = SFX_ALIAS[name] ?? name;
    return sfxHave.size && !sfxHave.has(n) ? null : staticFile(`sfx/${n}.mp3`);
  };

  // which scenes are on screen now (current + the one fading in)
  const visible = tl.scenes.filter((s, i) => T >= s.start - (i ? FADE : 0) && T < s.end);

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {visible.map((ts) => {
        const sc = scenes.scenes[ts.n - 1];
        const shownFrom = ts.n === 1 ? 0 : ts.start - FADE;
        const t = T - shownFrom;
        const len = ts.end - shownFrom;
        const fadeIn = ts.n === 1 ? interpolate(T, [0, INTRO + 0.4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) }) : interpolate(T, [shownFrom, ts.start], [0, 1], clamp);
        const sectionChange = ts.n > 1 && scenes.scenes[ts.n - 2].section !== sc.section;
        const hasVideo = assets.videos?.includes(ts.n);
        const hasImg = assets.images.includes(ts.n);
        return (
          <AbsoluteFill key={ts.n} style={{ opacity: fadeIn }}>
            <AbsoluteFill style={{ transform: cameraTransform(sc.fx, t, len, ts.n), transformOrigin: "50% 45%" }}>
              {hasVideo ? (
                <OffthreadVideo
                  src={staticFile(`${slug}/video/scene${ts.n}.mp4`)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : hasImg ? (
                <Img
                  src={staticFile(`${slug}/img/scene${ts.n}.jpg`)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.08) contrast(1.03)" }}
                />
              ) : (
                <Placeholder n={ts.n} text={sc.text} mode={sc.mode} />
              )}
            </AbsoluteFill>
            <Overlays fx={sc.fx} mode={sc.mode} t={t} len={len} n={ts.n} />
            {sc.fx.includes("flash") ? <Flash t={T - ts.start} /> : null}
            {sectionChange ? (
              <AbsoluteFill style={{ background: "#000", opacity: interpolate(T, [shownFrom, ts.start - FADE / 2, ts.start + 0.25], [0, 0.85, 0], clamp) }} />
            ) : null}
          </AbsoluteFill>
        );
      })}

      {/* name cards: first appearance of each character */}
      {tl.scenes.map((ts) =>
        scenes.scenes[ts.n - 1].cards
          .filter((k) => scenes.cards[k]?.scene === ts.n)
          .map((k, i) => {
            const c = scenes.cards[k];
            const at = ts.start + CARD.delay + i * 0.5;
            return (
              <NameCard
                key={k}
                t={T - at}
                style={story.cardStyle?.[k] ?? "ink"}
                slot={c.slot === "auto" ? "bottom" : c.slot}
                png={assets.cards.includes(k) ? staticFile(`${slug}/cards/${k}.png`) : null}
                title={c.title}
                sub={c.sub}
                seed={k}
              />
            );
          }),
      )}

      {/* title card in the voice pause after the title scene */}
      {tl.titleAt !== null && T >= tl.titleAt && T < tl.titleAt + TITLE_HOLD ? (
        <TitleCard t={T - tl.titleAt} dur={TITLE_HOLD} title={story.title} subtitle={story.subtitle} />
      ) : null}

      {T >= tl.endAt ? <EndScreen t={T - tl.endAt} /> : null}

      {/* channel logo */}
      <Img
        src={staticFile("brand/logo.png")}
        style={{
          position: "absolute",
          top: WATERMARK.margin,
          right: WATERMARK.margin,
          width: WATERMARK.size,
          height: WATERMARK.size,
          opacity: WATERMARK.opacity * interpolate(T, [tl.endAt, tl.endAt + 0.8], [1, 0], clamp),
          filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.6))",
        }}
      />

      {/* ---------- audio ---------- */}
      {assets.voiceover ? (
        tl.voCut === null ? (
          <Sequence from={f(INTRO)} layout="none">
            <Html5Audio src={staticFile(`${slug}/voiceover.wav`)} />
          </Sequence>
        ) : (
          <>
            <Sequence from={f(INTRO)} durationInFrames={f(tl.voCut)} layout="none">
              <Html5Audio src={staticFile(`${slug}/voiceover.wav`)} />
            </Sequence>
            <Sequence from={f(INTRO + tl.voCut + TITLE_HOLD)} layout="none">
              <Html5Audio src={staticFile(`${slug}/voiceover.wav`)} trimBefore={f(tl.voCut)} />
            </Sequence>
          </>
        )
      ) : null}

      {assets.music ? (
        <Html5Audio
          src={staticFile(`${slug}/music.mp3`)}
          volume={(fr) => {
            const t = fr / FPS;
            // duck under speech with 0.35 s ramps
            let d = 0;
            for (const [a, b] of tl.speech) {
              if (t > a - 0.35 && t < b + 0.35) {
                d = Math.max(d, Math.min(1, (t - (a - 0.35)) / 0.35, (b + 0.35 - t) / 0.35));
              }
            }
            const fadeOut = interpolate(t, [tl.duration - 3, tl.duration], [1, 0], clamp);
            return (MUSIC_VOL - (MUSIC_VOL - MUSIC_DUCK) * d) * fadeOut * swell(t);
          }}
        />
      ) : null}

      {tl.scenes.map((ts) => {
        const sc = scenes.scenes[ts.n - 1];
        const len = ts.end - ts.start;
        const at = [0.1, 0.45, 0.72];
        return sc.sfx.map((name, i) => {
          const src = sfxFile(name);
          if (!src) return null;
          const from = f(ts.start + (ts.n === 1 ? INTRO * 0.6 : 0) + at[Math.min(i, 2)] * (i ? len : 1));
          const dur = Math.max(f(1.2), f(ts.end + 1.0) - from); // let tails ring a little past the cut
          return (
            <Sequence key={`${ts.n}-${i}`} from={from} durationInFrames={dur} layout="none">
              <Html5Audio src={src} volume={(fr) => SFX_VOL * swell((from + fr) / FPS) * interpolate(fr, [dur - f(0.8), dur], [1, 0], clamp)} />
            </Sequence>
          );
        });
      })}

      {/* name-card and title sounds */}
      {Object.entries(scenes.cards).map(([k, c]) => {
        const ts = tl.scenes[c.scene - 1];
        const idx = scenes.scenes[c.scene - 1].cards.indexOf(k);
        const at = ts.start + CARD.delay + Math.max(0, idx) * 0.5;
        const src = sfxFile("shimmer");
        return src ? (
          <Sequence key={`card-${k}`} from={f(at)} durationInFrames={f(3)} layout="none">
            <Html5Audio src={src} volume={0.5} />
          </Sequence>
        ) : null;
      })}
      {tl.titleAt !== null && sfxFile("shankh") ? (
        <Sequence from={f(tl.titleAt)} durationInFrames={f(TITLE_HOLD + 2)} layout="none">
          <Html5Audio src={sfxFile("shankh")!} volume={(fr) => 0.8 * interpolate(fr, [f(TITLE_HOLD), f(TITLE_HOLD + 2)], [1, 0], clamp)} />
        </Sequence>
      ) : null}
      {sfxFile("bell") ? (
        <Sequence from={f(tl.endAt)} durationInFrames={f(4)} layout="none">
          <Html5Audio src={sfxFile("bell")!} volume={0.7} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};

export const kathaDuration = (story: StoryConfig) => Math.ceil(buildTimeline(story).duration * FPS);
