// Story 12 · Flow "place" inserts (user, 2026-11-20: all 20 Flow images made). One overlay layer over the whole film:
// when a study's real-world setting is first named, the scene dims and a framed photoreal still pops in for ~3 s (never
// full screen; slight tilt; tape caption "Illustration · AI image"), then the cartoon continues — the Story 07 hybrid
// look. Generic places only, no people. Remove a line here to drop an insert; delete the layer from compositions.tsx to
// keep the film fully drawn (then the package goes back to ai-content: no).
import React from "react";
import { Img, staticFile } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { T1 } from "./ch1";
import { T2 } from "./ch2";
import { T4 } from "./ch4";
import { T5 } from "./ch5";
import { T7 } from "./ch7";
import { PAL } from "./lib/cast";
import { FILM_END } from "./ch8";
import { mkScene } from "./lib/scene";
import { NEO, NeonLine, rectPath } from "./lib/neon";
import { Txt } from "./lib/ui";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.6, strokeLinejoin: "round" as const };
type Ins = { readonly at: number; readonly dur?: number; readonly src: string; readonly label: string; readonly x?: number; readonly rot?: number };
export const INSERTS: readonly Ins[] = [
  { at: T1.solve - 0.2, src: "f09-mri.jpg", label: "a brain-scan lab" },
  { at: T1.bare, src: "f10-bare-room.jpg", label: "one chair, one button" },
  { at: T2.y1987, src: "f11-desk-1980s.jpg", label: "a 1980s psychology lab", rot: 2 },
  { at: T2.nag, src: "f12-cabinet.jpg", label: "unfinished business" },
  { at: T4.checks, src: "thumb8-bedside.jpg", label: "1:55 AM", rot: 2 },
  { at: T4.fiftySeven, src: "f13-sleep-lab.jpg", label: "a sleep lab" },
  { at: T5.jams, src: "f14-jam.jpg", label: "five jams, one ranking", rot: 2 },
  { at: T5.golf, src: "f15-putting.jpg", label: "a putting lab" },
  { at: T5.seniors, src: "f16-careers-fair.jpg", label: "so many choices", rot: 2 },
  { at: T7.birds - 0.3, src: "f20-dawn-bedroom.jpg", label: "5:30 AM" },
  { at: T7.exam, src: "f17-exam-hall.jpg", label: "ten minutes before the exam", rot: 2 },
  { at: T7.park, dur: 2.4, src: "f18-park-path.jpg", label: "the park walk", x: 760 },
  { at: T7.road, dur: 2.6, src: "f19-busy-road.jpg", label: "the busy-road walk", x: 1160, rot: 2 },
];

const Card: React.FC<{ readonly now: number; readonly ins: Ins }> = ({ now, ins }) => {
  const dur = ins.dur ?? 3.1;
  if (now < ins.at - 0.05 || now > ins.at + dur) return null;
  const k = Math.min(1, (now - ins.at) / 0.3, (ins.at + dur - now) / 0.3);
  const e = k * k * (3 - 2 * k);
  const push = (now - ins.at) / dur;
  const x = ins.x ?? 960;
  const w = 1000;
  const h = 560;
  const rot = ins.rot ?? -2;
  return (
    <g opacity={e}>
      <rect x={0} y={0} width={1920} height={1080} fill="#1d1d1f" opacity={0.5} stroke="none" />
      <g transform={`translate(${x} 520) rotate(${rot}) scale(${0.9 + 0.1 * e})`}>
        <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={8} fill={PAL.paper} {...O} />
        <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}>
          <div style={{ width: w, height: h, overflow: "hidden" }}>
            <Img src={staticFile(`overthink/flow/${ins.src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.02 + 0.06 * push})` }} />
          </div>
        </foreignObject>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" {...O} />
        <NeonLine d={rectPath(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, 8)} color={NEO.cyan} w={4.4} />
        <rect x={-w / 2 + 24} y={h / 2 - 70} width={ins.label.length * 17 + 60} height={50} rx={8} fill="#f6e7b8" {...O} strokeWidth={2} />
        <Txt x={-w / 2 + 54 + (ins.label.length * 17) / 2} y={h / 2 - 35} t={ins.label} size={28} color={INK} />
      </g>
      <Txt x={1880} y={1050} t="Illustration · AI image" size={24} color={PAL.paper} anchor="end" />
    </g>
  );
};

const Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    {INSERTS.map((ins) => (
      <Card key={ins.src} now={now} ins={ins} />
    ))}
  </g>
);
export const INSERT_SCENES = [mkScene("Inserts", 0.001, FILM_END, Body, "transparent")]; // 0.001: Timeline keys scenes by `from` (the hook starts at 0)
export const INSERT_SFX: SfxCue[] = INSERTS.map((i) => ({ at: i.at, name: "camera-shutter" }));
