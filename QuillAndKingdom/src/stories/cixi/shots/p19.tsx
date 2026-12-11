// Part 19 (45:00–46:26): the end of chapter 10 — b364 (the reburial, the real 1928 photograph) to b373, then the fade.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { FILM_SECONDS } from "../kit";
import { Exhibit } from "./p1";
import {
  Bridge, Curtain, Fig, INK, Interior, MarbleBoat, Narrator, Pavilion, Photo, SealStone, Stage, Tag, Throne,
  look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b364: the reburial — the real 1928 photographs of the damage
const tombPhoto = (c: Ctx) => (
  <Photo c={c} img="tomb.jpg" cap="HER LOOTED TOMB · 1928" sub="photographs of the damage · public domain" w={640} h={780} x={760} focus={[0.5, 0.5]} zoom={1.1} mood="grumpy">
    <Tag x={1290} y={620} text="REBURIED BY PUYI'S OFFICIALS" o={ramp(c.abs, wf(364, "rebury"))} size={22} />
  </Photo>
);

// ---------------------------------------------------------------- b366: neither caricature
const neither = (c: Ctx) => {
  const s = c.sec;
  const x1 = ramp(c.abs, wf(366, "monster") + 0.4, 0.3);
  const x2 = ramp(c.abs, wf(366, "savior") + 0.3, 0.3);
  const Frame: React.FC<{ x: number; label: string; bg: string; k: number; children: React.ReactNode }> = ({ x, label, bg, k, children }) => (
    <g transform={`translate(${x} 520)`}>
      <rect x={-300} y={-380} width={600} height={700} rx={14} fill="#c9a24a" stroke={INK} strokeWidth={6} />
      <rect x={-270} y={-350} width={540} height={560} fill={bg} stroke={INK} strokeWidth={5} />
      {children}
      <rect x={-260} y={230} width={520} height={60} rx={10} fill={INK} />
      <text y={270} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={P.goldLight}>{label}</text>
      {k > 0 && <g opacity={k} stroke={P.crimson} strokeWidth={26} strokeLinecap="round"><line x1={-240} y1={-320} x2={240} y2={180} /><line x1={240} y1={-320} x2={-240} y2={180} /></g>}
    </g>
  );
  return (
    <Stage c={c} z0={1} z1={1.03}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a2a24" />
      <Frame x={520} label="THE MONSTER WHO SANK THE NAVY" bg="#b8322a" k={x1}>
        <Fig x={0} y={170} scale={0.72} {...look("cixiOld")} mood="angry" rightArm={osc(s, 1.2, 100, 130)} />
      </Frame>
      <Frame x={1400} label="THE SAVIOR UNDONE BY BAD LUCK" bg="#5aa0c8" k={x2}>
        <Fig x={0} y={170} scale={0.72} {...look("cixi")} mood="happy" holdR="book" rightArm={osc(s, 1.6, 60, 90)} />
      </Frame>
    </Stage>
  );
};

// ---------------------------------------------------------------- b367: the survivor (her real photograph again)
const survivor = (c: Ctx) => (
  <Photo c={c} img="cixi1903.jpg" cap="EMPRESS DOWAGER CIXI · 1835–1908" sub="photograph by Yu Xunling, about 1903 · public domain" w={640} h={860} x={760} focus={[0.5, 0.6]} zoom={1.3} mood="smug">
    <Tag x={1290} y={520} text="A POLITICAL SURVIVOR" o={ramp(c.abs, wf(367, "survivor"))} size={24} />
    <Tag x={1290} y={620} text="WHO NEVER LET THE SYSTEM" o={ramp(c.abs, wf(367, "never"))} size={20} dark={false} />
    <Tag x={1290} y={680} text="CHANGE AGAINST HER" o={ramp(c.abs, wf(367, "never") + 0.4)} size={20} dark={false} />
  </Photo>
);

// ---------------------------------------------------------------- b368–b370: the five exhibits, one last time
const recap = (c: Ctx) => {
  const xs = [190, 520, 850, 1180, 1510];
  const t = (i: number) => c.from + 0.4 + i * Math.max(1.2, (c.dur - 2) / 5);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={850} y={120} text="SIXTH RANK → HALF A CENTURY OF POWER" o={ramp(c.abs, c.from + 0.3)} size={28} dark={false} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2f3a48" />
      <rect x={-60} y={700} width={2040} height={500} fill="#5a4a3a" stroke={INK} strokeWidth={5} />
      <Exhibit x={xs[0]} n={1} k={popIn(c.abs, t(0))} label="A CARVED SEAL"><SealStone x={0} y={80} s={0.9} text="同道堂" /></Exhibit>
      <Exhibit x={xs[1]} n={2} k={popIn(c.abs, t(1))} label="A STONE BOAT"><g transform="translate(0 70) scale(0.3)"><MarbleBoat x={0} y={0} /></g></Exhibit>
      <Exhibit x={xs[2]} n={3} k={popIn(c.abs, t(2))} label="AN ISLAND BRIDGE">
        <g transform="translate(-20 90) scale(0.4)"><rect x={-300} y={0} width={600} height={60} fill="#5fb6d8" stroke={INK} strokeWidth={6} /><Pavilion x={80} y={10} s={0.8} /><Bridge x0={-300} x1={-70} y={10} /></g>
      </Exhibit>
      <Exhibit x={xs[3]} n={4} k={popIn(c.abs, t(3))} label="A GLASS PLATE">
        <rect x={-100} y={-110} width={200} height={230} fill="#c9d8de" fillOpacity={0.85} stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-40} r={36} fill="#5a6670" /><path d="M -60 110 Q -60 10 0 10 Q 60 10 60 110 Z" fill="#5a6670" />
      </Exhibit>
      <Exhibit x={xs[4]} n={5} k={popIn(c.abs, t(4))} label="A TRACE OF ARSENIC">
        <path d="M -40 -110 L 40 -110 L 40 -80 L 70 80 Q 70 110 40 110 L -40 110 Q -70 110 -70 80 L -40 -80 Z" fill="#e8f4fa" stroke={INK} strokeWidth={4} />
        <text y={80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson}>As</text>
      </Exhibit>
    </Stage>
  );
};

// ---------------------------------------------------------------- b371–b373: the curtain falls on an empty throne — fade
const finale = (c: Ctx) => {
  const s = c.sec;
  const down = ramp(c.abs, wf(373, "let"), 2.2);
  const fade = ramp(c.abs, FILM_SECONDS - 2.6, 2.4);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 560]} over={<>
      <Tag x={960} y={150} text="1861: SHE SAVED THE QING" o={ramp(c.abs, wf(371, "saved")) * (1 - ramp(c.abs, wf(372, "kept"), 0.4))} size={30} />
      <Tag x={960} y={150} text="FOUR DECADES OF STORMS" o={ramp(c.abs, wf(372, "kept")) * (1 - ramp(c.abs, wf(373, "refusing"), 0.4))} size={30} />
      <Tag x={960} y={150} text="1912: TWO THOUSAND YEARS OF EMPIRE END" o={ramp(c.abs, wf(373, "collapsed"))} size={28} />
      <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={fade} />
    </>}>
      <Interior dim={0.25 * down} />
      <Throne x={960} y={940} s={1} />
      <Curtain x0={520} x1={1400} y={210} h={620} sec={s} up={1 - down} />
      <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={0.3 * down} />
    </Stage>
  );
};

export const p19: Shot[] = [
  { b: 364, kind: "draw", note: "Real 1928 photographs of the damage in her tomb (Commons, public domain), framed; host; REBURIED BY PUYI'S OFFICIALS (no body shown)", draw: tombPhoto, sfx: [[0.02, "archive"]] },
  { b: 365, kind: "close", note: "Host: a savage epilogue — and perhaps the starkest reflection of her 47 years in power", heading: "A SAVAGE EPILOGUE", mood: "grumpy" },
  { b: 366, kind: "draw", note: "The two caricatures return — THE MONSTER WHO SANK THE NAVY and THE SAVIOR UNDONE BY BAD LUCK — and both are crossed out", draw: neither, sfx: [[0.45, "pin"], [0.85, "pin"]] },
  { b: 367, kind: "draw", note: "Her real 1903 portrait by Yu Xunling once more, slow push; host; A POLITICAL SURVIVOR — WHO NEVER LET THE SYSTEM CHANGE AGAINST HER", draw: survivor, sfx: [[0.02, "archive"]] },
  { b: 368, kind: "draw", note: "The five exhibits light up one last time — seal, stone boat, island bridge, glass plate, arsenic; SIXTH RANK → HALF A CENTURY OF POWER; host", draw: recap, sfx: [[0.1, "card"], [0.3, "card"], [0.5, "card"], [0.7, "card"], [0.88, "card"]] },
  { b: 371, kind: "draw", note: "The empty Dragon Throne; the yellow silk curtain slowly falls over it as the room darkens; 1861: SHE SAVED THE QING → FOUR DECADES OF STORMS → 1912: TWO THOUSAND YEARS OF EMPIRE END; fade to black", draw: finale },
];

void React; void Narrator;
