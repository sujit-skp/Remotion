// 1.1 Norway — the full film (NO-Film): shot track + voice + music bed + light SFX.
// Rendered in parts by tools/render-parts.mjs (cuts on shot starts, see shots.md / film-cuts.json).
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { ShotTrack, planShots, speakingAt, type Planned } from "../../kit/film";
import { CHAPTERS, FILM_SECONDS, beats, kit, words } from "./kit";
import { SHOTS } from "./shots";

export { SHOTS };
export const PLAN: Planned[] = planShots(SHOTS, beats, words, FILM_SECONDS);
export const FPS = 30;

// ---------------------------------------------------------------- music: one bed per chapter
type Mood = "diary" | "guns" | "classroom" | "seat" | "queue" | "berries" | "milk" | "actuary" | "letter" | "working" | "gunvor" | "taxis" | "refuse" | "pin" | "burned" | "monday" | "saved" | "quay";
// one bed per chapter from the film's own score (tools/norwaymusic.py)
const MOODS: Mood[] = ["diary", "guns", "classroom", "seat", "queue", "berries", "milk", "actuary", "letter", "working", "gunvor", "taxis", "refuse", "pin", "burned", "monday", "saved", "quay"];
const chapterStarts = CHAPTERS.map((_, i) => beats.find((b) => b.ch === i)?.start ?? 0).map((s, i) => (i === 0 ? 0 : s - 0.6));

/** Music gain: ~27 dB under the voice while it speaks, ~20 dB in the gaps (bed is −24 LUFS, voice −16 LUFS). */
const SPEECH = 0.11;
const GAP = 0.25;
const duck = (sec: number) => {
  // average over ±0.25 s so the bed glides instead of pumping
  let s = 0;
  for (let k = -2; k <= 2; k++) s += speakingAt(words, sec + k * 0.125);
  const sp = s / 5;
  return SPEECH * sp + GAP * (1 - sp);
};

const MusicBed: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {chapterStarts.map((start, i) => {
        const end = i + 1 < chapterStarts.length ? chapterStarts[i + 1] : FILM_SECONDS;
        const from = Math.round(start * fps);
        const len = Math.round((end - start + 1.5) * fps); // 1.5 s overlap for the crossfade
        return (
          <Sequence key={i} from={from} durationInFrames={len} layout="none">
            <Audio
              src={staticFile(`stories/1.1NaziOccupiedNorway/bgm/${MOODS[i]}.wav`)}
              loop
              volume={(f) => {
                const sec = start + f / fps;
                const fadeIn = i === 0 ? interpolate(f, [0, 1.0 * fps], [0, 1], { extrapolateRight: "clamp" }) : interpolate(f, [0, 1.5 * fps], [0, 1], { extrapolateRight: "clamp" });
                const fadeOut = interpolate(f, [len - 1.5 * fps, len], [1, 0], { extrapolateLeft: "clamp" });
                const tail = sec > FILM_SECONDS - 3 ? interpolate(sec, [FILM_SECONDS - 3, FILM_SECONDS], [1, 0], { extrapolateRight: "clamp" }) : 1;
                return duck(sec) * fadeIn * fadeOut * tail;
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- SFX: light, rotated through variants
const FAM: Record<string, string[]> = {
  map: ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
  card: ["pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4"],
  close: ["swipe-v", "swipe-v1", "swipe-v2", "swipe-v3"],
  archive: ["camera-shutter-synth", "camera-shutter-synth1", "camera-shutter-synth2", "camera-shutter-synth3"],
  pin: ["click-v", "click-v1", "click-v2", "click-v3"],
  // jets, the sea, paper and stamps: rare, far under the voice
  boom: ["boom-synth", "boom-synth1", "boom-synth2", "boom-synth3"],
  paper: ["swipe-v", "swipe-v1", "swipe-v2", "swipe-v3"],
  stamp: ["slam-synth", "slam-synth1", "slam-synth2"],
  rain: ["rain"],
  cheer: ["cheer", "cheer1"],
  clock: ["clock-tick-synth", "clock-tick-synth1", "clock-tick-synth2"],
  door: ["door-light"],
  knock: ["knock", "knock1", "knock2"],
  plane: ["plane"],
  fire: ["fire-synth"],
  bell: ["bell-synth"],
  wind: ["wind-synth", "wind-synth1"],
  sea: ["sea-waves-synth", "sea-waves-synth1", "sea-waves"],
};
const GAIN: Record<string, number> = { map: 0.22, card: 0.3, close: 0.24, archive: 0.2, pin: 0.22, boom: 0.26, paper: 0.24, stamp: 0.26, sea: 0.12, rain: 0.14, cheer: 0.12, clock: 0.16, door: 0.2, fire: 0.12, bell: 0.1, wind: 0.1, knock: 0.3, plane: 0.16 };

interface Cue {
  at: number;
  fam: string;
}
const cues = (): Cue[] => {
  const out: Cue[] = [];
  for (const p of PLAN) {
    const s = p.shot;
    if (s.kind === "map") {
      out.push({ at: p.from, fam: "map" });
      for (const L of s.layers) {
        if ("pin" in L || "city" in L) {
          const at = L.t !== undefined ? L.t : p.from + (L.at ?? 0) * (p.to - p.from);
          if (at > p.from + 0.3 && at < p.to) out.push({ at, fam: "pin" });
        }
      }
    } else if (s.kind === "terrain") {
      out.push({ at: p.from, fam: "map" });
      for (const L of s.layers) {
        if ("pin" in L || "city" in L) {
          const at = L.t !== undefined ? L.t : p.from + (L.at ?? 0) * (p.to - p.from);
          if (at > p.from + 0.3 && at < p.to) out.push({ at, fam: "pin" });
        }
      }
    } else if (s.kind === "card") out.push({ at: p.from + 0.2, fam: "card" });
    else if (s.kind === "close") out.push({ at: p.from, fam: "close" });
    else if (s.kind === "archive") out.push({ at: p.from + 0.1, fam: "archive" });
    else if (s.kind === "draw") {
      out.push({ at: p.from, fam: "map" });
      for (const at of s.sfx ?? []) out.push({ at: p.from + at[0] * (p.to - p.from), fam: at[1] });
    }
  }
  const turn: Record<string, number> = {};
  return out.map((c) => ({ ...c, file: FAM[c.fam][(turn[c.fam] = ((turn[c.fam] ?? -1) + 1) % FAM[c.fam].length)] })) as (Cue & { file: string })[];
};
const CUES = cues() as (Cue & { file: string })[];

const Sfx: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {CUES.map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)} durationInFrames={Math.round(3 * fps)} layout="none">
          <Audio src={staticFile(`sfx/norm/${c.file}.mp3`)} volume={GAIN[c.fam]} />
        </Sequence>
      ))}
    </>
  );
};

/** inputProps {stem: "novoice"} renders music + SFX only (to measure them against the voice). */
export const NorwayFilm: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <ShotTrack plan={PLAN} kit={kit} chapters={CHAPTERS} />
    {(getInputProps() as { stem?: string }).stem !== "novoice" && <Audio src={staticFile("stories/1.1NaziOccupiedNorway/voiceover.wav")} />}
    <MusicBed />
    <Sfx />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- stills check (dense QA): one frame per check time
import { LayoutGuard } from "../../kit/LayoutGuard";
import { Freeze, getInputProps, useCurrentFrame } from "remotion";
const CHECK = (getInputProps() as { from?: number; to?: number; step?: number; times?: number[] });
export const checkTimes = (from = CHECK.from ?? 0, to = CHECK.to ?? 150, step = CHECK.step ?? 2) => {
  if (CHECK.times) return CHECK.times.map((t) => Math.round(t * FPS));
  const ts: number[] = [];
  for (let t = from + 0.5; t < to; t += step) ts.push(t);
  for (const p of PLAN) if (p.to > from && p.to <= to) ts.push(p.to - 0.15);
  // while the chapter card is on screen (0.7 to 3.6 s after a chapter starts): LayoutGuard marks any text it covers (COVER)
  for (const p of PLAN) if (p.firstOfChapter) for (const q of [1.2, 3.3]) if (p.from + q > from && p.from + q < to) ts.push(p.from + q);
  // the middle of every dissolve (kit.xfade): both shots on screen at half strength
  if (kit.xfade) for (const p of PLAN) if (p.to > from && p.to + kit.xfade / 2 < to) ts.push(p.to + kit.xfade / 2);
  return [...new Set(ts.map((t) => Math.round(t * FPS)))].sort((a, b) => a - b);
};
/** `n` = how many check frames there are (for tools/check_stills.mjs). The comp keeps the film's length: Freeze clamps to it. */
export const NorwayCheck: React.FC<{ n?: number }> = () => {
  const f = useCurrentFrame();
  const ts = checkTimes();
  const at = ts[Math.min(f, ts.length - 1)];
  return (
    <Freeze frame={at}>
      <LayoutGuard>
        <ShotTrack plan={PLAN} kit={kit} chapters={CHAPTERS} />
      </LayoutGuard>
      <div style={{ position: "absolute", right: 10, bottom: 6, background: "rgba(0,0,0,0.7)", color: "#ff0", fontSize: 34, fontFamily: "monospace", padding: "2px 10px" }}>
        {`${Math.floor(at / FPS / 60)}:${String(Math.floor((at / FPS) % 60)).padStart(2, "0")}.${String(Math.round(((at / FPS) % 1) * 10))}`}
      </div>
    </Freeze>
  );
};
