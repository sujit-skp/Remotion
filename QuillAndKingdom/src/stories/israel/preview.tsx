// 03 Israel — look sheets: the cast of era figures (one design system: headwear + one garment colour) and the sets.
// Rules for this film: the Prophet Muhammad is never drawn (maps, calligraphy-style cards, the Dome of the Rock instead);
// Jesus appears only through classic archival art; no figure stands for God.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneView, type SceneSpec } from "../../kit/sets";
import type { Ctx } from "../../kit/film";
import { P } from "../../branding/art";
import { Person, type PersonProps } from "../../kit/People";
import { CardTitle, HAND, Parchment } from "../../kit/ui";

type Entry = { p: Partial<PersonProps>; label: string };

const CAST_A: Entry[] = [
  { p: { hat: "conical", coat: "#7a3a8a", beard: "#3a2414", mood: "calm" }, label: "Canaanite king" },
  { p: { hat: "nemes", coat: "#fbfbf6", mood: "angry" }, label: "pharaoh" },
  { p: { hat: "feathers", coat: "#e2d6b8", mood: "angry" }, label: "Philistine" },
  { p: { hat: "headband", coat: "#c98a3a", hair: "#5a3a22", beard: "#5a3a22", mood: "calm" }, label: "Israelite" },
  { p: { hat: "headscarf", hatColor: "#e9dcc0", dress: true, outfit: "fringed", coat: "#3f7a8a", mood: "happy" }, label: "Judean woman" },
  { p: { hat: "crown", outfit: "mantle", coat: P.royal, beard: "#6b4226", mood: "happy" }, label: "king of Judah" },
  { p: { hat: "polos", coat: "#8a2a2a", beard: "#1f1a16", mood: "angry" }, label: "Assyrian king" },
  { p: { hat: "assyrian", coat: "#b8452f", beard: "#1f1a16", mood: "angry" }, label: "Assyrian soldier" },
  { p: { hat: "persian", coat: "#6b3a8a", beard: "#2a1d12", mood: "happy" }, label: "Cyrus" },
  { p: { hat: "greek", coat: "#3f7a4a", mood: "angry" }, label: "Seleucid soldier" },
  { p: { hat: "headband", hatColor: "#f3ecda", coat: "#4f7a4a", beard: "#3a2414", mood: "angry" }, label: "Maccabee" },
  { p: { hat: "roman", coat: "#b03a2e", mood: "angry" }, label: "Roman legionary" },
  { p: { hat: "crown", outfit: "robe", coat: "#6b3a8a", beard: "#2a1d12", mood: "angry" }, label: "Herod" },
  { p: { hat: "kippah", coat: "#3a3a48", beard: "#bdb6aa", mood: "calm" }, label: "rabbi" },
];

const CAST_B: Entry[] = [
  { p: { hat: "turban", coat: "#e9dcc0", beard: "#2a1d12", mood: "calm" }, label: "Caliph Umar" },
  { p: { hat: "helmet", coat: "#f4efe2", mood: "angry" }, label: "crusader (Templar)" },
  { p: { hat: "turban", hatColor: "#f2c94c", coat: "#e2d6b8", beard: "#2a1d12", mood: "calm" }, label: "Saladin" },
  { p: { hat: "mamluk", coat: "#b8452f", beard: "#2a1d12", mood: "angry" }, label: "Mamluk" },
  { p: { hat: "ottoman", coat: "#2f6b3a", beard: "#2a1d12", mood: "calm" }, label: "Suleiman" },
  { p: { hat: "bicorne", coat: "#1f3a7a", hair: "#3a2414", mood: "calm" }, label: "Napoleon" },
  { p: { hat: "keffiyeh", coat: "#e9e2cf", moustache: "#2a1d12", mood: "calm" }, label: "Palestinian farmer" },
  { p: { hat: "headscarf", hatColor: "#fbfbf6", dress: true, outfit: "tatreez", coat: "#2a2a38", mood: "happy" }, label: "Palestinian woman" },
  { p: { hat: "kova", coat: "#8aa6c8", mood: "happy" }, label: "Zionist pioneer" },
  { p: { hat: "none", outfit: "suit", coat: "#2a2a30", hair: "#4a3324", beard: "#4a3324", mood: "calm" }, label: "Herzl" },
  { p: { hat: "peaked", coat: "#a89a6a", moustache: "#e9e1d0", mood: "calm" }, label: "Allenby" },
  { p: { hat: "idf", coat: "#6b7444", mood: "calm" }, label: "Israeli soldier" },
  { p: { hat: "none", outfit: "jacket", coat: P.royal, hair: "#3a2414", mood: "happy" }, label: "Israeli today" },
  { p: { hat: "keffiyeh", hatColor: "#1f1f24", outfit: "jacket", coat: "#5a6a7a", mood: "calm" }, label: "Palestinian today" },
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

export const IsraelCastA: React.FC = () => (
  <AbsoluteFill>
    <Sheet title="03 ISRAEL — THE CAST (1)" cast={CAST_A} />
  </AbsoluteFill>
);
export const IsraelCastB: React.FC = () => (
  <AbsoluteFill>
    <Sheet title="03 ISRAEL — THE CAST (2)" cast={CAST_B} />
  </AbsoluteFill>
);
/** Big close-up of one figure (hands, neck, hat seating) — `?i=` index into A then B. */
export const IsraelCastClose: React.FC<{ i?: number }> = ({ i = 0 }) => {
  const all = [...CAST_A, ...CAST_B];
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
  { set: "tel", tape: "MEGIDDO", figs: [{ x: 1300, hat: "nemes", coat: "#fbfbf6", s: 0.85 }, { x: 1560, hat: "conical", coat: "#7a3a8a", beard: "#3a2414", s: 0.85, facing: -1 }] },
  { set: "jerusalem", tape: "THE OLD CITY OF JERUSALEM", figs: [{ x: 760, hat: "keffiyeh", coat: "#e9e2cf", moustache: "#2a1d12", s: 0.85 }, { x: 1180, hat: "kippah", coat: "#3a3a48", beard: "#bdb6aa", s: 0.85, facing: -1 }] },
  { set: "temple", tape: "JERUSALEM, AROUND 20 BC", figs: [{ x: 760, hat: "headband", coat: "#c98a3a", beard: "#5a3a22", s: 0.85 }, { x: 1160, hat: "roman", coat: "#b03a2e", s: 0.85, facing: -1 }] },
  { set: "hills", tape: "THE HILL COUNTRY", figs: [{ x: 700, hat: "headband", coat: "#c98a3a", beard: "#5a3a22", s: 0.85 }, { x: 1000, hat: "headscarf", hatColor: "#e9dcc0", dress: true, outfit: "fringed", coat: "#3f7a8a", s: 0.85, facing: -1 }] },
  { set: "desert", tape: "MASADA", figs: [{ x: 760, hat: "headband", hatColor: "#f3ecda", coat: "#4f7a4a", beard: "#3a2414", s: 0.85 }, { x: 1000, hat: "roman", coat: "#b03a2e", s: 0.85, facing: -1 }] },
  { set: "coast", tape: "ACRE, 1799", figs: [{ x: 1500, hat: "bicorne", coat: "#1f3a7a", hair: "#3a2414", s: 0.85 }, { x: 1760, hat: "turban", coat: "#b8452f", beard: "#2a1d12", s: 0.85, facing: -1 }] },
  { set: "babylon", tape: "BABYLON", figs: [{ x: 420, hat: "headband", coat: "#c98a3a", beard: "#5a3a22", s: 0.85, mood: "scared" }, { x: 1500, hat: "polos", coat: "#8a2a2a", beard: "#1f1a16", s: 0.85, facing: -1 }] },
  { set: "dunes", tape: "OUTSIDE JAFFA, 1909", figs: [{ x: 820, hat: "kova", coat: "#8aa6c8", s: 0.85 }, { x: 1100, hat: "none", dress: true, outfit: "gown", coat: "#5a7a9a", hair: "#6b4226", s: 0.85, facing: -1 }] },
  { set: "camp", tape: "A REFUGEE CAMP, 1949", figs: [{ x: 860, hat: "keffiyeh", coat: "#e9e2cf", moustache: "#2a1d12", s: 0.85 }, { x: 1120, hat: "headscarf", hatColor: "#fbfbf6", dress: true, outfit: "tatreez", coat: "#2a2a38", s: 0.85, facing: -1 }] },
  { set: "assembly", tape: "NEW YORK, 29 NOVEMBER 1947", figs: [{ x: 960, hat: "none", outfit: "suit", coat: "#2a2a30", hair: "#3a2a1a", s: 0.7, y: 700 }], front: [{ k: "lectern", x: 960, y: 724, s: 0.7 }] },
  { set: "city", tape: "TEL AVIV TODAY", figs: [{ x: 760, hat: "none", outfit: "jacket", coat: "#2552c4", hair: "#3a2414", s: 0.85 }, { x: 1040, hat: "keffiyeh", hatColor: "#1f1f24", outfit: "jacket", coat: "#5a6a7a", s: 0.85, facing: -1 }] },
];

export const IsraelSets: React.FC = () => {
  const f = useCurrentFrame();
  const spec = SET_SHEET[f % SET_SHEET.length];
  const figs = spec.figs?.map((g) => ({ y: 1010, ...g }));
  const c: Ctx = { t: 0.5, from: 0, sec: 2, dur: 6, abs: 2, frame: f, talk: 0, mouth: null, blink: false };
  return <SceneView spec={{ ...spec, figs }} c={c} />;
};
