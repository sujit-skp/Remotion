// 04 India — look sheets: the cast of era figures (one design system: headwear + one garment colour) and the sets.
// Rules for this film: no figure ever stands for a god; the Buddha, the Sikh Gurus and Hindu deities appear only through
// classic archival art (statues, paintings, temple bronzes); the Prophet Muhammad is never drawn. Real people named in
// the film are shown first in a real photo or period portrait (root "real photo first" rule), then as figures.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneView, type SceneSpec } from "../../kit/sets";
import type { Ctx } from "../../kit/film";
import { P } from "../../branding/art";
import { Person, type PersonProps } from "../../kit/People";
import { CardTitle, HAND, Parchment } from "../../kit/ui";

type Entry = { p: Partial<PersonProps>; label: string };
const BALD = P.skin; // a shaved head: hair the colour of the skin

export const CAST_A: Entry[] = [
  { p: { hat: "none", outfit: "dhoti", coat: "#f4efe2", hair: "#2a1d12", mood: "happy" }, label: "Indus townsman" },
  { p: { hat: "none", outfit: "dhoti", coat: "#f2c94c", hair: "#2a1d12", beard: "#2a1d12", mood: "calm" }, label: "Vedic priest" },
  { p: { hat: "none", outfit: "dhoti", coat: "#e08a2a", hair: BALD, mood: "calm" }, label: "Buddhist monk" },
  { p: { hat: "persian", coat: "#6b3a8a", beard: "#2a1d12", mood: "calm" }, label: "Darius" },
  { p: { hat: "diadem", coat: "#3f6fb0", hair: "#c9a050", mood: "angry" }, label: "Alexander" },
  { p: { hat: "pagri", hatColor: "#fbfbf6", outfit: "dhoti", coat: "#f2c94c", beard: "#2a1d12", mood: "calm" }, label: "Porus" },
  { p: { hat: "crown", outfit: "dhoti", coat: "#e8b04a", moustache: "#2a1d12", mood: "calm" }, label: "Maurya emperor" },
  { p: { hat: "greek", coat: "#3f7a4a", mood: "angry" }, label: "Greek soldier" },
  { p: { hat: "conical", hatColor: "#c0262a", outfit: "kaftan", coat: "#8a3a2a", beard: "#2a1d12", mood: "calm" }, label: "Kushan king" },
  { p: { hat: "none", outfit: "dhoti", coat: "#fbfbf6", hair: "#2a1d12", beard: "#3a2a1a", mood: "happy" }, label: "Gupta scholar" },
  { p: { hat: "crown", outfit: "dhoti", coat: "#c0262a", moustache: "#2a1d12", mood: "happy" }, label: "Chola king" },
  { p: { hat: "none", dress: true, outfit: "sari", coat: "#2f8a6a", hair: "#1f1a16", mood: "happy" }, label: "Tamil woman" },
  { p: { hat: "turban", coat: "#3f6a4a", beard: "#2a1d12", mood: "angry" }, label: "Turkic sultan" },
  { p: { hat: "pagri", hatColor: "#f08a24", coat: "#c0262a", moustache: "#2a1d12", mood: "calm" }, label: "Rajput king" },
];

export const CAST_B: Entry[] = [
  { p: { hat: "mongol", coat: "#5a4a8a", beard: "#3a2414", mood: "angry" }, label: "Timur" },
  { p: { hat: "turban", hatColor: "#fbfbf6", outfit: "jama", coat: "#3f7a4a", moustache: "#2a1d12", mood: "calm" }, label: "Babur" },
  { p: { hat: "mughal", coat: "#e9d4ae", moustache: "#2a1d12", mood: "happy" }, label: "Akbar" },
  { p: { hat: "headscarf", hatColor: "#f2c94c", dress: true, outfit: "jama", coat: "#b03a6a", mood: "happy" }, label: "Mughal noblewoman" },
  { p: { hat: "pagri", hatColor: "#f08a24", coat: "#f4efe2", beard: "#2a1d12", mood: "calm" }, label: "Shivaji" },
  { p: { hat: "dastar", coat: "#f2c94c", beard: "#2a1d12", mood: "calm" }, label: "Sikh warrior" },
  { p: { hat: "tricorn", outfit: "frockcoat", coat: "#b03a2e", hair: "#a08a6a", mood: "calm" }, label: "Company officer" },
  { p: { hat: "pagri", hatColor: "#fbfbf6", outfit: "uniform", coat: "#c0262a", moustache: "#2a1d12", mood: "angry" }, label: "sepoy" },
  { p: { hat: "pagri", hatColor: "#c0262a", dress: true, outfit: "jama", coat: "#f2c94c", mood: "angry" }, label: "Rani of Jhansi" },
  { p: { hat: "topi", coat: "#a89a6a", moustache: "#e9e1d0", mood: "calm" }, label: "Raj officer" },
  { p: { hat: "none", outfit: "dhoti", coat: "#fbfbf6", hair: BALD, glasses: true, mood: "happy" }, label: "Gandhi" },
  { p: { hat: "gandhicap", outfit: "sherwani", coat: "#e9e2cf", mood: "calm" }, label: "Nehru" },
  { p: { hat: "none", outfit: "suit", coat: "#2a2a48", hair: "#2a1d12", glasses: true, mood: "calm" }, label: "Ambedkar" },
  { p: { hat: "none", outfit: "sherwani", coat: "#2a2a30", hair: "#bdb6aa", mood: "calm" }, label: "Jinnah" },
];

export const CAST_C: Entry[] = [
  { p: { hat: "none", dress: true, outfit: "sari", coat: "#c0262a", hair: "#1f1a16", mood: "happy" }, label: "woman today" },
  { p: { hat: "none", outfit: "kurta", coat: "#2f6fb0", hair: "#1f1a16", mood: "happy" }, label: "man today" },
  { p: { hat: "none", outfit: "kurta", coat: "#f08a24", hair: "#bdb6aa", beard: "#bdb6aa", mood: "calm" }, label: "priest at Varanasi" },
  { p: { hat: "none", outfit: "jacket", coat: "#3f9a6a", hair: "#1f1a16", mood: "happy" }, label: "student today" },
  { p: { hat: "headscarf", hatColor: "#e9e2cf", dress: true, outfit: "sari", coat: "#7a3a8a", mood: "calm" }, label: "grandmother" },
  { p: { hat: "none", outfit: "suit", coat: "#3a3a48", hair: "#2a1d12", moustache: "#2a1d12", mood: "calm" }, label: "Indian officer 1947" },
  { p: { hat: "topi", outfit: "suit", coat: "#e9e2cf", hair: "#a08a6a", mood: "calm" }, label: "Radcliffe" },
];

const Sheet: React.FC<{ title: string; cast: Entry[] }> = ({ title, cast }) => (
  <Parchment>
    <CardTitle text={title} y={56} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      {cast.map((c, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const x = 170 + col * 263;
        const y = 560 + row * 450;
        return (
          <g key={i}>
            <Person x={x} y={y} scale={0.66} {...c.p} />
            <text x={x} y={y + 38} textAnchor="middle" fontFamily={HAND} fontSize={27} fill={P.ink}>
              {c.label}
            </text>
          </g>
        );
      })}
    </svg>
  </Parchment>
);

export const IndiaCastA: React.FC = () => (
  <AbsoluteFill>
    <Sheet title="04 INDIA — THE CAST (1)" cast={CAST_A} />
  </AbsoluteFill>
);
export const IndiaCastB: React.FC = () => (
  <AbsoluteFill>
    <Sheet title="04 INDIA — THE CAST (2)" cast={CAST_B} />
  </AbsoluteFill>
);
export const IndiaCastC: React.FC = () => (
  <AbsoluteFill>
    <Sheet title="04 INDIA — THE CAST (3)" cast={CAST_C} />
  </AbsoluteFill>
);
/** Big close-up of one figure (hands, neck, hat seating) — `i` indexes A, then B, then C. */
export const IndiaCastClose: React.FC<{ i?: number }> = ({ i = 0 }) => {
  const all = [...CAST_A, ...CAST_B, ...CAST_C];
  const c = all[i % all.length];
  return (
    <AbsoluteFill>
      <Parchment>
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <Person x={960} y={1040} scale={2.05} {...c.p} />
        </svg>
      </Parchment>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- sets look sheet: one set per frame (+ two figures for scale)
export const SET_SHEET: SceneSpec[] = [
  { set: "khyber", tape: "THE KHYBER PASS", figs: [{ x: 700, hat: "diadem", coat: "#3f6fb0", hair: "#c9a050", horse: "#8a5a32", s: 0.8 }, { x: 1180, hat: "greek", coat: "#3f7a4a", s: 0.8, facing: -1 }] },
  { set: "indus", tape: "MOHENJO-DARO, ABOUT 2500 BC", figs: [{ x: 560, hat: "none", outfit: "dhoti", coat: "#f4efe2", hair: "#2a1d12", s: 0.85 }, { x: 820, hat: "none", dress: true, outfit: "sari", coat: "#c9763a", hair: "#1f1a16", s: 0.85, facing: -1 }] },
  { set: "ghats", tape: "VARANASI", figs: [{ x: 760, hat: "none", outfit: "kurta", coat: "#f08a24", hair: "#bdb6aa", beard: "#bdb6aa", s: 0.85 }, { x: 1080, hat: "none", dress: true, outfit: "sari", coat: "#c0262a", hair: "#1f1a16", s: 0.85, facing: -1 }] },
  { set: "paddy", tape: "THE GANGES PLAIN", figs: [{ x: 700, hat: "none", outfit: "dhoti", coat: "#f4efe2", hair: "#2a1d12", beard: "#2a1d12", s: 0.85 }, { x: 980, hat: "none", dress: true, outfit: "sari", coat: "#2f8a6a", hair: "#1f1a16", s: 0.85, facing: -1 }] },
  { set: "mughal", tape: "A MUGHAL GARDEN", figs: [{ x: 520, hat: "mughal", coat: "#e9d4ae", moustache: "#2a1d12", s: 0.85 }, { x: 1420, hat: "headscarf", hatColor: "#f2c94c", dress: true, outfit: "jama", coat: "#b03a6a", s: 0.85, facing: -1 }] },
  { set: "gopuram", tape: "THANJAVUR, ABOUT 1010", figs: [{ x: 520, hat: "crown", outfit: "dhoti", coat: "#c0262a", moustache: "#2a1d12", s: 0.85 }, { x: 1440, hat: "none", dress: true, outfit: "sari", coat: "#2f8a6a", hair: "#1f1a16", s: 0.85, facing: -1 }] },
  { set: "gopuram", bare: true, tape: "HAMPI, 1520s", figs: [{ x: 560, hat: "pagri", hatColor: "#fbfbf6", outfit: "jama", coat: "#f2c94c", moustache: "#2a1d12", s: 0.85 }, { x: 1400, hat: "none", outfit: "officer", coat: "#3a3a48", hair: "#3a2414", beard: "#3a2414", s: 0.85, facing: -1 }] },
  { set: "raj", tape: "CALCUTTA, 1900", figs: [{ x: 600, hat: "topi", coat: "#a89a6a", moustache: "#e9e1d0", s: 0.85 }, { x: 1300, hat: "none", outfit: "dhoti", coat: "#fbfbf6", hair: "#2a1d12", s: 0.85, facing: -1 }] },
  { set: "delhi", tape: "DELHI, 1398", tint: "fire", figs: [{ x: 600, hat: "mongol", coat: "#5a4a8a", beard: "#3a2414", horse: "#3a2a1a", s: 0.8 }, { x: 1300, hat: "turban", coat: "#3f6a4a", beard: "#2a1d12", s: 0.85, facing: -1, mood: "scared" }] },
  { set: "metro", tape: "MUMBAI TODAY", figs: [{ x: 640, hat: "none", outfit: "jacket", coat: "#3f9a6a", hair: "#1f1a16", s: 0.85 }, { x: 1100, hat: "none", dress: true, outfit: "sari", coat: "#c0262a", hair: "#1f1a16", s: 0.85, facing: -1 }] },
  { set: "coast", bare: true, tape: "DANDI, 6 APRIL 1930", figs: [{ x: 900, hat: "none", outfit: "dhoti", coat: "#fbfbf6", hair: P.skin, glasses: true, s: 0.85, rightArm: 60 }], props: [{ k: "ship", x: 1600, y: 600, s: 0.6 }] },
  { set: "plain", tape: "PANIPAT, 1526", figs: [{ x: 600, hat: "turban", hatColor: "#fbfbf6", outfit: "jama", coat: "#3f7a4a", moustache: "#2a1d12", horse: "#8a5a32", s: 0.8 }], props: [{ k: "elephant", x: 1350, y: 1000, s: 0.9, f: -1 }, { k: "cannon", x: 900, y: 1000, s: 0.8 }] },
  { set: "study", tape: "GANDHI'S ASHRAM", figs: [{ x: 700, hat: "none", outfit: "dhoti", coat: "#fbfbf6", hair: P.skin, glasses: true, s: 0.85 }], props: [{ k: "charkha", x: 1000, y: 1000, s: 1.2 }, { k: "pillar", x: 1500, y: 1000, s: 0.9 }] },
];

export const IndiaSets: React.FC = () => {
  const f = useCurrentFrame();
  const spec = SET_SHEET[f % SET_SHEET.length];
  const figs = spec.figs?.map((g) => ({ y: 1010, ...g }));
  const c: Ctx = { t: 0.5, from: 0, sec: 2, dur: 6, abs: 2, frame: f, talk: 0, mouth: null, blink: false };
  return <SceneView spec={{ ...spec, figs }} c={c} />;
};
