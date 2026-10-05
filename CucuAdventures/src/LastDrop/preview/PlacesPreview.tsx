import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Cam, VERTICAL, ViewCtx } from "../../RedHen/stage";
import { CARD, CastleBath, Castle, Garden, RaceArena, Stadium, Village, W } from "../places";
import { FONT, ol } from "../theme";

// Art check for the Places kit (water kingdom part 2): one page per second (frame 0, 30, 60 …).
const CAM: Cam = { x: 960, y: 540, z: 1 };

const Label: React.FC<{ readonly text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 24, bottom: 20, padding: "6px 18px", borderRadius: 16, background: "rgba(255,255,255,0.88)", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#5a3fc0" }}>{text}</div>
);

// A sample challenge card: a long, long shower
const ShowerCard: React.FC = () => (
  <g>
    <rect x={-CARD.w / 2} y={-CARD.h / 2} width={CARD.w} height={CARD.h} fill="#dff6ff" />
    <path d="M-60 -120 L-60 -150 L60 -150" stroke="#9cbde4" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-110 -90 Q-60 -140 -10 -90Z" fill="#cfe4ff" {...ol("#cfe4ff")} />
    {new Array(7).fill(true).map((_, i) => (
      <path key={i} d={`M${-100 + i * 15} -80 L${-130 + i * 25} 120`} stroke="#38b6ff" strokeWidth={5} strokeLinecap="round" strokeDasharray="16 12" />
    ))}
    <g transform="translate(100 0)">
      <circle r={70} fill="#ffffff" {...ol("#ff86cf", 5)} />
      <path d="M0 0 L0 -48 M0 0 L34 20" stroke="#5a3fc0" strokeWidth={8} strokeLinecap="round" />
      <circle r={8} fill="#5a3fc0" />
    </g>
    <text x={0} y={140} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#ff86cf">LONG SHOWER?</text>
  </g>
);

const Vertical: React.FC<{ readonly x: number; readonly children: React.ReactNode }> = ({ x, children }) => (
  <div style={{ position: "absolute", left: x, top: 0, width: 607, height: 1080, overflow: "hidden", border: "4px solid #fff" }}>
    <ViewCtx.Provider value={VERTICAL}>{children}</ViewCtx.Provider>
  </div>
);

const PAGES: [string, (t: number) => React.ReactNode][] = [
  ["Village — leaks on, tap running, puddles, flower wilting, 0 blue clouds", (t) => <Village t={t} cam={CAM} />],
  ["Village — all fixed, flower up, 3 blue clouds", (t) => <Village t={t} cam={CAM} leaks={[0, 0, 0, 0]} kitchenTap={0} puddles={0.3} blueClouds={3} flower={1} />],
  ["Village — close on kitchen + spray, cloud 2 turning (blueClouds 1.5)", (t) => <Village t={t} cam={{ x: 1150, y: 640, z: 1.7 }} blueClouds={1.5} />],
  ["Castle — exterior", (t) => <Castle t={t} cam={CAM} />],
  ["CastleBath — tap off, overflow 0, bubbles 0.5", (t) => <CastleBath t={t} cam={CAM} tap={0} overflow={0} bubbles={0.5} />],
  ["CastleBath — tap on, overflow 1, bubbles 1", (t) => <CastleBath t={t} cam={CAM} tap={1} overflow={1} bubbles={1} />],
  ["RaceArena — taps off, count 3", (t) => <RaceArena t={t} cam={CAM} taps={[0, 0]} count="3" />],
  ["RaceArena — taps on [1, 0.6], GO!", (t) => <RaceArena t={t} cam={CAM} taps={[1, 0.6]} count="GO!" />],
  ["Garden — droop 1", (t) => <Garden t={t} cam={CAM} droop={1} />],
  ["Garden — droop 0.5 (lifting one by one)", (t) => <Garden t={t} cam={CAM} droop={0.5} />],
  ["Garden — droop 0", (t) => <Garden t={t} cam={CAM} droop={0} />],
  ["Stadium — score 0, calm crowd", (t) => <Stadium t={t} cam={CAM} score={0} cheer={0.2} />],
  ["Stadium — score 3, cheering, sample card", (t) => <Stadium t={t} cam={CAM} score={3} cheer={1} cardNode={<ShowerCard />} />],
  ["Stadium — score 5, flash", (t) => <Stadium t={t} cam={CAM} score={5} cheer={1} flash={1} />],
  [
    "9:16 views — Village, CastleBath, Stadium",
    (t) => (
      <AbsoluteFill style={{ backgroundColor: W.lilacLight }}>
        <Vertical x={20}>
          <Village t={t} cam={CAM} />
        </Vertical>
        <Vertical x={656}>
          <CastleBath t={t} cam={CAM} overflow={0.6} />
        </Vertical>
        <Vertical x={1292}>
          <Stadium t={t} cam={CAM} score={2} cheer={0.6} />
        </Vertical>
      </AbsoluteFill>
    ),
  ],
];

export const PLACES_PAGES = PAGES.length;
export const PlacesPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const page = Math.min(PAGES.length - 1, Math.floor(frame / 30));
  const t = frame / 30;
  const [label, draw] = PAGES[page];
  return (
    <AbsoluteFill style={{ backgroundColor: W.lilacLight }}>
      {draw(t)}
      <Label text={`${page}. ${label}`} />
    </AbsoluteFill>
  );
};
