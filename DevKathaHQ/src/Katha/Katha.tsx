import React from "react";
import { AbsoluteFill, Easing, Html5Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadTiro } from "@remotion/google-fonts/TiroDevanagariHindi";
import type { StoryConfig } from "./types";
import { CARD, FADE, FPS, INTRO, INTRO_FADE, TITLE_HOLD, buildTimeline } from "./timeline";
import { Flash, Overlays, cameraTransform, fxEvents } from "./Effects";
import { rotateCues } from "./sfxVariants";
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
const SFX_VOL = 0.85; // level-matched copies (public/sfx/norm, -14 dB peak): the originals sat 20-30 dB under the voice
const MUSIC_VOL = 0.55;
const MUSIC_DUCK = 0.3; // under the voice

export const WATERMARK = { size: 96, margin: 26, opacity: 0.95 }; // px of the 1080-px frame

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

// An animated scene (Flow/Veo, ~8 s, minimal motion) plays over its own still, from the moment the scene
// shows, muted (the film has its own voice, music and SFX). A scene longer than the clip gets the clip slowed
// (never below MIN_RATE); past that, the clip fades into the still, which looks almost the same as its frames.
const MIN_RATE = 0.7;
const SceneVideo: React.FC<{ slug: string; n: number; from: number; t: number; len: number; dur?: number; overStill: boolean }> = ({
  slug, n, from, t, len, dur = 8, overStill,
}) => {
  const rate = Math.max(MIN_RATE, Math.min(1, dur / len));
  const end = dur / rate; // seconds after the scene shows
  const opacity = overStill && end < len ? interpolate(t, [end - 0.7, end - 0.05], [1, 0], clamp) : 1;
  if (opacity <= 0) return null;
  return (
    <Sequence from={f(from)} layout="none">
      <AbsoluteFill style={{ opacity }}>
        <OffthreadVideo
          src={staticFile(`${slug}/video/scene${n}.mp4`)}
          muted
          playbackRate={rate}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.08) contrast(1.03)" }}
        />
      </AbsoluteFill>
    </Sequence>
  );
};

export const Katha: React.FC<{ story: StoryConfig }> = ({ story }) => {
  const frame = useCurrentFrame();
  const T = frame / FPS;
  const tl = React.useMemo(() => buildTimeline(story), [story]);
  const { scenes, assets, slug } = { scenes: story.scenes, assets: story.assets, slug: story.slug };
  const sfxHave = new Set(assets.sfx ?? []);
  const have = (n: string) => !sfxHave.size || sfxHave.has(n);

  // Every sound effect of the film as one list, so repeats can be rotated across variants in time order
  // (user, 2026-10-20). Times are frames; `env` picks the volume shape.
  type Play = { key: string; from: number; dur: number; name: string; gain: number; env: "scene" | "fx" | "title" | "flat" };
  const plays = React.useMemo(() => {
    const ps: Play[] = [];
    for (const ts of tl.scenes) {
      const sc = scenes.scenes[ts.n - 1];
      // sounds tied to one-off effects, on the same frames as the visuals (Effects.tsx fxEvents)
      const shownFrom = ts.n === 1 ? 0 : ts.start - FADE;
      const ev = fxEvents(sc.fx, ts.end - shownFrom, ts.n);
      const fx: [number, string, number][] = [
        ...ev.lightning.map((h): [number, string, number] => [h, "thunder", 0.95]),
        ...(ev.shake !== null ? [[ev.shake, "boom", 0.9] as [number, string, number]] : []),
        ...(ev.beam !== null ? [[ev.beam - 0.35, "whoosh", 0.7] as [number, string, number], [ev.beam, "divine-hit", 0.85] as [number, string, number]] : []),
      ];
      fx.forEach(([at, name, vol], i) => ps.push({ key: `fx-${ts.n}-${i}`, from: f(shownFrom + Math.max(0, at)), dur: f(6), name, gain: vol * SFX_VOL, env: "fx" }));

      // the scene's own sounds; a hand-placed sound the effect now plays itself would double up, so drop it
      const auto = new Set([
        ...(sc.fx.includes("lightning") ? ["thunder"] : []),
        ...(sc.fx.includes("shake") ? ["boom"] : []),
        ...(sc.fx.includes("beam") ? ["divine-hit"] : []),
      ]);
      const len = ts.end - ts.start;
      const at = [0.1, 0.45, 0.72];
      sc.sfx
        .filter((name) => !auto.has(name))
        .forEach((name, i) => {
          const from = f(ts.start + (ts.n === 1 ? INTRO * 0.6 : 0) + at[Math.min(i, 2)] * (i ? len : 1));
          const dur = Math.max(f(1.2), f(ts.end + 1.0) - from); // let tails ring a little past the cut
          ps.push({ key: `${ts.n}-${i}`, from, dur, name, gain: SFX_VOL, env: "scene" });
        });
    }
    // name-card shimmer, title conch, end bell
    for (const [k, c] of Object.entries(scenes.cards)) {
      const ts = tl.scenes[c.scene - 1];
      const idx = scenes.scenes[c.scene - 1].cards.indexOf(k);
      ps.push({ key: `card-${k}`, from: f(ts.start + CARD.delay + Math.max(0, idx) * 0.5), dur: f(3), name: "shimmer", gain: 0.5, env: "flat" });
    }
    if (tl.titleAt !== null) ps.push({ key: "title", from: f(tl.titleAt), dur: f(TITLE_HOLD + 2), name: "shankh", gain: 0.8, env: "title" });
    ps.push({ key: "end", from: f(tl.endAt), dur: f(4), name: "bell", gain: 0.7, env: "flat" });

    const real = ps.map((p) => ({ ...p, name: SFX_ALIAS[p.name] ?? p.name })).filter((p) => have(p.name));
    const pick = rotateCues(real.map((p) => ({ key: p.key, at: p.from, name: p.name })), have);
    return real.map((p) => ({ ...p, name: pick.get(p.key) ?? p.name }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tl, scenes, assets]);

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
              {hasImg ? (
                <Img
                  src={staticFile(`${slug}/img/scene${ts.n}.jpg`)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.08) contrast(1.03)" }}
                />
              ) : hasVideo ? null : (
                <Placeholder n={ts.n} text={sc.text} mode={sc.mode} />
              )}
              {hasVideo ? <SceneVideo slug={slug} n={ts.n} from={shownFrom} t={t} len={len} dur={assets.videoDur?.[String(ts.n)]} overStill={hasImg} /> : null}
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

      {/* channel logo: a 192-px Lanczos copy, drawn 1:1 in the 4K render (Chrome's own 5x downscale of the
          1024-px original blurred the mandala and the "devkathaHQ" text) */}
      <Img
        src={staticFile("brand/logo-192.png")}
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

      {/* every sound effect of the film, variant-rotated (see the `plays` list above) */}
      {plays.map((p) => (
        <Sequence key={p.key} from={p.from} durationInFrames={p.dur} layout="none">
          <Html5Audio
            src={staticFile(`sfx/norm/${p.name}.mp3`)}
            volume={(fr) =>
              p.env === "scene"
                ? p.gain * swell((p.from + fr) / FPS) * interpolate(fr, [p.dur - f(0.8), p.dur], [1, 0], clamp)
                : p.env === "title"
                  ? p.gain * interpolate(fr, [f(TITLE_HOLD), f(TITLE_HOLD + 2)], [1, 0], clamp)
                  : p.gain * interpolate(fr, [p.dur - f(1), p.dur], [1, 0], clamp)
            }
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const kathaDuration = (story: StoryConfig) => Math.ceil(buildTimeline(story).duration * FPS);
