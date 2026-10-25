// Story 08 thumbnails (1920×1080 → rendered --scale=4 --frame=15 to 8K PNG; wrapped in branded() = logo top-left).
// Layout after the user's reference (Stories/07 …/media/images/thumbnails/th_new1.png, user 2026-10-25): a big photoreal face
// close-up on the right (Flow image, person cut out with rembg), a blurred dark copy of the same photo behind, a tilted
// "evidence" print on the left with a red glowing ring on the key detail, a white curved arrow from it to the face, a 2–3 word
// white title in a black box across the top and one red chip with a fact the film states.
//   npx remotion bundle src/Aware/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> AW-Thumb1 "Stories/08 WhyBeingToAwareHurts/media/images/thumbnails/Thumb1-TooAware-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const RED = "#e0262b";

const Title: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number }> = ({ x, y, t, size }) => (
  <div style={{ position: "absolute", left: x, top: y, background: "#0a0a0a", padding: `${size * 0.08}px ${size * 0.24}px ${size * 0.1}px`, lineHeight: 1 }}>
    <span style={{ fontFamily: HEAVY, fontSize: size, color: "#fff", letterSpacing: 1 }}>{t}</span>
  </div>
);
const RedChip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number }> = ({ x, y, t, size }) => (
  <div style={{ position: "absolute", left: x, top: y, background: RED, padding: `${size * 0.14}px ${size * 0.3}px`, lineHeight: 1, boxShadow: "0 6px 18px rgba(0,0,0,0.5)" }}>
    <span style={{ fontFamily: HEAVY, fontSize: size, color: "#fff" }}>{t}</span>
  </div>
);

/** A tilted photo print: shows the crop (cx, cy, cw, ch) of `src` (source pixels, srcW wide) inside a white border, with a red
 *  glowing ellipse at (rx, ry) source pixels, radii (ex, ey) source pixels. Centre of the print at (x, y). */
type Print = {
  readonly src: string;
  readonly srcW: number;
  readonly crop: readonly [number, number, number, number];
  readonly ring: readonly [number, number, number, number];
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly rot: number;
};
const EvidencePrint: React.FC<Print> = ({ src, srcW, crop: [cx, cy, cw, ch], ring: [rx, ry, ex, ey], x, y, w, rot }) => {
  const k = w / cw;
  const h = ch * k;
  const B = 16;
  return (
    <div style={{ position: "absolute", left: x - w / 2 - B, top: y - h / 2 - B, width: w + 2 * B, height: h + 2 * B, background: "#f4efe6", transform: `rotate(${rot}deg)`, boxShadow: "0 18px 40px rgba(0,0,0,0.7)" }}>
      <div style={{ position: "absolute", left: B, top: B, width: w, height: h, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ position: "absolute", left: -cx * k, top: -cy * k, width: srcW * k }} />
        <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <filter id={`g${rx}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={8} result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <ellipse cx={(rx - cx) * k} cy={(ry - cy) * k} rx={ex * k} ry={ey * k} fill="rgba(255,30,30,0.14)" stroke="#ff2a2a" strokeWidth={9} filter={`url(#g${rx})`} />
          <ellipse cx={(rx - cx) * k} cy={(ry - cy) * k} rx={ex * k} ry={ey * k} fill="none" stroke="#fff" strokeWidth={2.5} />
        </svg>
      </div>
    </div>
  );
};

/** The face: the Flow photo blurred + darkened behind, the rembg cutout on top, scaled so the detected face box
 *  (fx, fy, fs source pixels) is `size` px tall and centred at (ax, ay). */
type Face = { readonly bg: string; readonly cut: string; readonly srcW: number; readonly srcH: number; readonly box: readonly [number, number, number]; readonly size: number; readonly ax: number; readonly ay: number };
const FaceLayer: React.FC<Face> = ({ bg, cut, srcW, srcH, box: [fx, fy, fs], size, ax, ay }) => {
  const k = size / fs;
  const left = ax - (fx + fs / 2) * k;
  const top = ay - (fy + fs / 2) * k;
  return (
    <>
      <Img src={staticFile(bg)} style={{ position: "absolute", left: -60, top: -60, width: 2040, height: 1200, objectFit: "cover", filter: "blur(9px) brightness(0.42) saturate(1.2)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 75% 45%, rgba(255,150,60,0.18) 0%, rgba(0,0,0,0) 55%), linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 55%)" }} />
      <Img src={staticFile(cut)} style={{ position: "absolute", left, top, width: srcW * k, height: srcH * k, filter: "brightness(1.18) saturate(1.3) contrast(1.12) drop-shadow(0 0 26px rgba(0,0,0,0.9))" }} />
    </>
  );
};
const Arrow: React.FC<{ readonly d: string; readonly head: string }> = ({ d, head }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <path d={d} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={34} strokeLinecap="round" transform="translate(4 6)" />
    <path d={head} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" transform="translate(4 6)" />
    <path d={d} fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" />
    <path d={head} fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TS = "aware/thumbsrc/";
const W16 = 2752;
const H16 = 1536;

// 1 — TOO AWARE: the hook's party photo as the print, the host's mouth-only smile ringed; Ethan's wide eyes on the right.
export const Thumb1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <FaceLayer bg={`${TS}thumb-s001-CLEAN.png`} cut={`${TS}cutout-s001.png`} srcW={W16} srcH={H16} box={[1562, 319, 587]} size={560} ax={1460} ay={560} />
    <EvidencePrint src="aware/flow/flow1-party-pov-CLEAN.png" srcW={W16} crop={[860, 230, 640, 560]} ring={[1144, 590, 95, 70]} x={470} y={640} w={560} rot={-5} />
    <Arrow d="M 640 480 Q 860 300 1140 470" head="M 1080 400 L 1150 476 L 1058 512" />
    <Title x={230} y={40} t="TOO AWARE" size={150} />
    <RedChip x={230} y={250} t="ONE FAKE SMILE" size={52} />
  </AbsoluteFill>
);

// 2 — CAN'T SWITCH OFF: Ethan awake in bed; the print = our film's itemised bill, SMILING ANYWAY ringed.
export const Thumb2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <FaceLayer bg={`${TS}thumb-s002-CLEAN.png`} cut={`${TS}cutout-s002.png`} srcW={W16} srcH={H16} box={[1610, 344, 620]} size={560} ax={1470} ay={600} />
    <EvidencePrint src={`${TS}print-bill.png`} srcW={3840} crop={[2860, 0, 920, 1440]} ring={[3330, 1064, 300, 70]} x={420} y={680} w={420} rot={-6} />
    <Arrow d="M 620 600 Q 860 520 1130 640" head="M 1066 580 L 1140 646 L 1058 694" />
    <Title x={230} y={40} t="CAN'T SWITCH OFF" size={118} />
    <RedChip x={230} y={220} t="TIRED 3 HOURS LATER" size={50} />
  </AbsoluteFill>
);

// 3 — TOO LOUD: the woman covering her ears; the print = our film's P50 monitor, the second wave (stays big) ringed.
export const Thumb3: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <FaceLayer bg={`${TS}thumb-s003-CLEAN.png`} cut={`${TS}cutout-s003.png`} srcW={W16} srcH={H16} box={[1577, 312, 835]} size={600} ax={1470} ay={600} />
    <EvidencePrint src={`${TS}print-p50.png`} srcW={3840} crop={[2740, 1100, 920, 600]} ring={[3320, 1340, 110, 150]} x={470} y={680} w={600} rot={-5} />
    <Arrow d="M 700 520 Q 900 380 1120 520" head="M 1050 470 L 1128 526 L 1046 568" />
    <Title x={230} y={40} t="TOO LOUD" size={150} />
    <RedChip x={230} y={250} t="THE GATE WON'T CLOSE" size={50} />
  </AbsoluteFill>
);

// 4 — 11 MILLION: the eye with the party reflected in it, full bleed (no cutout); the film's rough estimate vs < 50 noticed.
export const Thumb4: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Img src={staticFile(`${TS}thumb-s004-CLEAN.png`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.15) saturate(1.3) contrast(1.1)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 35%, rgba(0,0,0,0) 55%)" }} />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="g4" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={10} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx={1355} cy={520} rx={175} ry={160} fill="none" stroke="#ff2a2a" strokeWidth={12} filter="url(#g4)" />
      <ellipse cx={1355} cy={520} rx={175} ry={160} fill="none" stroke="#fff" strokeWidth={3} />
    </svg>
    <Arrow d="M 560 560 Q 860 720 1150 560" head="M 1086 512 L 1160 556 L 1092 618" />
    <Title x={230} y={40} t="11 MILLION" size={150} />
    <RedChip x={230} y={250} t="YOU NOTICE < 50" size={52} />
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "AW-Thumb1", C: Thumb1 },
  { id: "AW-Thumb2", C: Thumb2 },
  { id: "AW-Thumb3", C: Thumb3 },
  { id: "AW-Thumb4", C: Thumb4 },
];
