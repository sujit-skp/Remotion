// Story 17 (Witness) community-post cards — 1080×1080 → --scale=2 → 2160×2160 PNG. Facts only from the film + its sources.
//  1 SAME CRASH · TWO STORIES (hook) · 2 ONE WORD: HIT 32 vs SMASHED 41 mph (Loftus & Palmer 1974) ·
//  3 TALK FIRST? 71 % picked up a partner's detail (Gabbert, Memon & Allan 2003) · 4 WRITE IT DOWN + "Full video…".
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Bea, INK, PAL, Vic } from "./lib/cast";
import { Burst, Gauge, PhoneIcon, Thought } from "./thumbs";

const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, children }) => {
  const capSize = caption.length > 64 ? 26 : caption.length > 52 ? 30 : 34;
  return (
    <div style={{ position: "absolute", inset: 0, background: bg }}>
      <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          {children}
          <text x={540} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
            {title}
          </text>
          {title2 && (
            <text x={540} y={232} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill="#ffd34e" stroke={INK} strokeWidth={16} paintOrder="stroke">
              {title2}
            </text>
          )}
          <rect x={60} y={900} width={960} height={86} rx={22} fill="#fbf4e2" />
          <text x={540} y={954} textAnchor="middle" fontFamily={HAND_FONT} fontSize={capSize} fill={PAL.navy} stroke="none">
            {caption}
          </text>
          <rect x={60} y={1006} width={330} height={50} rx={14} fill={PAL.navy} stroke="none" />
          <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
            BAZINGA REALITY
          </text>
          <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill="#fff" stroke="none">
            {n}/4
          </text>
        </g>
      </svg>
    </div>
  );
};
const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly size?: number }> = ({ x, y, t, c = PAL.navy, size = 34 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={c} stroke="#fff" strokeWidth={8} paintOrder="stroke">
    {t}
  </text>
);

// 1 · hook: same crash, two stories
export const Post1: React.FC = () => (
  <Frame bg="#3f6fb5" n={1} title="SAME CRASH" title2="TWO DIFFERENT STORIES" caption="Two honest witnesses. One small accident. Two versions.">
    <Thought x={290} y={400} w={360} h={220} tx={260} ty={540}>
      <Burst x={290} y={400} r={100} c="#ffd23f" />
      <text x={290} y={418} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={42} fill="#d62828" stroke="none">
        CRASH!
      </text>
    </Thought>
    <Thought x={790} y={400} w={340} h={220} tx={830} ty={540}>
      <PhoneIcon x={750} y={400} s={0.65} />
      <text x={840} y={430} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={100} fill="#d62828" stroke="none">
        ?
      </text>
    </Thought>
    <Bea x={250} y={885} scale={0.9} facing={1} expression="shock" />
    <Vic x={830} y={885} scale={0.9} facing={-1} expression="angry" />
  </Frame>
);

// 2 · one word (Loftus & Palmer 1974)
export const Post2: React.FC = () => (
  <Frame bg="#e76f51" n={2} title="ONE WORD" title2="SMASHED = FASTER" caption="Ask how fast they “smashed”, and people guess higher than “hit”.">
    <g transform="translate(-130 150) scale(0.62)">
      <Gauge x={520} y={640} mph={32} word="HIT" c="#5b8fd6" />
      <Gauge x={1360} y={640} mph={41} word="SMASHED" c="#d62828" big />
    </g>
    <Label x={540} y={860} t="LOFTUS & PALMER, 1974" size={30} />
  </Frame>
);

// 3 · talking first (Gabbert, Memon & Allan 2003)
export const Post3: React.FC = () => (
  <Frame bg="#2a9d8f" n={3} title="TALK FIRST?" title2="DETAILS SWAP OWNERS" caption="71% of witnesses who talked reported a detail only their partner saw.">
    <g>
      <rect x={110} y={320} width={340} height={220} rx={18} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <Label x={280} y={380} t="WHAT I SAW" size={34} />
      <rect x={630} y={320} width={340} height={220} rx={18} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <Label x={800} y={380} t="WHAT YOU SAW" size={34} />
      <rect x={180} y={420} width={60} height={30} rx={4} fill="#e0402f" stroke={INK} strokeWidth={3} />
      <path d="M 260 470 C 420 600 600 600 760 470" fill="none" stroke="#ffd23f" strokeWidth={12} />
      <path d="M 760 470 l -40 -6 m 40 6 l -16 36" stroke="#ffd23f" strokeWidth={12} fill="none" />
      <rect x={770} y={420} width={60} height={30} rx={4} fill="#e0402f" stroke={INK} strokeWidth={3} opacity={0.85} />
      <Label x={540} y={720} t="71%" size={120} c="#ffd23f" />
      <Label x={540} y={800} t="GABBERT, MEMON & ALLAN, 2003" size={28} />
    </g>
  </Frame>
);

// 4 · the habit + the full video
export const Post4: React.FC = () => (
  <Frame bg="#7b4fb0" n={4} title="WRITE IT DOWN" title2="FIRST ANSWER + CONFIDENCE" caption="Full video on the channel now ▶">
    <g transform="rotate(-3 540 560)">
      <rect x={210} y={320} width={660} height={480} rx={18} fill="#fbf4e2" stroke={INK} strokeWidth={5} />
      <Label x={540} y={400} t="MY STATEMENT" size={44} />
      <text x={260} y={500} fontFamily={HAND_FONT} fontSize={44} fill={PAL.navy} stroke="none">
        What I saw: ...
      </text>
      <text x={260} y={590} fontFamily={HAND_FONT} fontSize={44} fill={PAL.navy} stroke="none">
        What I heard later: ...
      </text>
      <text x={260} y={690} fontFamily={HAND_FONT} fontSize={48} fill="#c0392b" stroke="none">
        Confidence: 7 / 10
      </text>
      <text x={260} y={770} fontFamily={HAND_FONT} fontSize={40} fill={PAL.navy} stroke="none">
        Written alone, before anyone talks.
      </text>
    </g>
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "TW-Post1", C: Post1 },
  { id: "TW-Post2", C: Post2 },
  { id: "TW-Post3", C: Post3 },
  { id: "TW-Post4", C: Post4 },
];
