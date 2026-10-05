import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Cam, VERTICAL, ViewCtx } from "../../RedHen/stage";
import { FONT } from "../theme";
import {
  BUSH,
  Backyard,
  Bathroom,
  DOOR,
  Fountain,
  KITCHEN,
  Kitchen,
  LADDER,
  MIRROR,
  School,
  SINK,
  SPOT,
  Square,
  TANK,
  TankPeek,
  Tap,
  TapDrip,
  TAP_TIP,
  TinyDoor,
  Town,
  WaterTank,
  WaterTower,
} from "../town";

// Art check for the Town kit (Sunnyville): one page per second (frame 0, 30, 60 …).
const CAM: Cam = { x: 960, y: 540, z: 1 };

// A labelled panel: the set fills it (its svg keeps 16:9 inside)
const Panel: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly label: string; readonly children: React.ReactNode }> = ({ x, y, w, h, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: 10, outline: "4px solid #ffffff" }}>
    {children}
    <div style={{ position: "absolute", left: 12, top: 10, fontFamily: FONT, fontWeight: 800, fontSize: Math.max(22, w / 34), color: "#ffffff", background: "rgba(31,134,224,0.85)", padding: "2px 14px", borderRadius: 12 }}>{label}</div>
  </div>
);
const Grid: React.FC<{ readonly items: [string, React.ReactNode][] }> = ({ items }) => (
  <>
    {items.map(([label, node], i) => (
      <Panel key={label} x={(i % 2) * 960} y={Math.floor(i / 2) * 540} w={960} h={540} label={label}>
        {node}
      </Panel>
    ))}
  </>
);
// A 9:16 frame shown at 1080 px tall
const Vertical: React.FC<{ readonly x: number; readonly label: string; readonly children: React.ReactNode }> = ({ x, label, children }) => (
  <div style={{ position: "absolute", left: x, top: 0, width: 1080 * 0.5625, height: 1080, overflow: "hidden", outline: "4px solid #ffffff" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: "scale(0.5625)", transformOrigin: "0 0" }}>
      <ViewCtx.Provider value={VERTICAL}>{children}</ViewCtx.Provider>
    </div>
    <div style={{ position: "absolute", left: 12, top: 10, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "#ffffff", background: "rgba(31,134,224,0.85)", padding: "2px 14px", borderRadius: 12 }}>{label}</div>
  </div>
);

const Sheet: React.FC<{ readonly t: number; readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: "#e6f8ff" }}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      {children}
    </svg>
  </AbsoluteFill>
);
const Label: React.FC<{ readonly x: number; readonly y: number; readonly children: React.ReactNode }> = ({ x, y, children }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#1f86e0" textAnchor="middle">
    {children}
  </text>
);

export const TOWN_PAGES = 12;
export const TownPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const page = Math.floor(frame / 30);
  const t = 3 + frame / 30;
  const wide: Cam = { x: 1200, y: 560, z: 0.62 };
  switch (page) {
    case 0:
      return (
        <Panel x={0} y={0} w={1920} h={1080} label="Town · normal (wide, z 0.62)">
          <Town t={t} cam={wide} />
        </Panel>
      );
    case 1:
      return (
        <Grid
          items={[
            ["Town · dry", <Town key="a" t={t} cam={wide} dry={1} />],
            ["Town · rain", <Town key="b" t={t} cam={wide} rain={1} />],
            ["Town · night", <Town key="c" t={t} cam={wide} night={1} />],
            ["Town · bloom", <Town key="d" t={t} cam={wide} bloom={1} />],
          ]}
        />
      );
    case 2:
      return (
        <Grid
          items={[
            ["River dirty (clean 0)", <Town key="a" t={t} cam={{ x: 3000, y: 600, z: 0.75 }} clean={0} />],
            ["River clean + bloom", <Town key="b" t={t} cam={{ x: 3000, y: 600, z: 0.75 }} bloom={1} />],
            ["Home + street (cam z 1)", <Town key="c" t={t} cam={{ x: SPOT.home + 300, y: 620, z: 1 }} homeDoor={1} />],
            ["Water tower low (level 0.1)", <Town key="d" t={t} cam={{ x: SPOT.tower, y: 440, z: 1.1 }} level={0.1} />],
          ]}
        />
      );
    case 3:
      return (
        <AbsoluteFill style={{ backgroundColor: "#1f86e0" }}>
          <Vertical x={0} label="9:16 Town">
            <Town t={t} cam={{ x: SPOT.home + 100, y: 560, z: 1 }} />
          </Vertical>
          <Vertical x={640} label="9:16 Backyard">
            <Backyard t={t} cam={{ x: 1500, y: 560, z: 1 }} prints={4} />
          </Vertical>
          <Vertical x={1280} label="9:16 Bathroom">
            <Bathroom t={t} cam={{ x: 1000, y: 560, z: 1 }} tap={1} />
          </Vertical>
        </AbsoluteFill>
      );
    case 4:
      return <Backyard t={t} cam={{ x: 1500, y: 560, z: 0.85 }} />;
    case 5:
      return (
        <Grid
          items={[
            ["Tank empty, lid open", <Backyard key="a" t={t} cam={{ x: 1400, y: 520, z: 1 }} tank={0.04} lid={1} />],
            ["4 footprints + bush open", <Backyard key="b" t={t} cam={{ x: 2200, y: 760, z: 1.2 }} tank={0.04} prints={4} bushOpen={1} />],
            ["Tiny door open (close-up z 4)", <Backyard key="c" t={t} cam={{ x: DOOR.x, y: DOOR.y - 80, z: 4 }} bushOpen={1} doorOpen={1} />],
            ["Words close-up (door closed)", <Backyard key="d" t={t} cam={{ x: DOOR.x, y: DOOR.y - 80, z: 4.2 }} bushOpen={1} doorOpen={0} />],
          ]}
        />
      );
    case 6:
      return <Bathroom t={t} cam={CAM} tap={1} turn={90} />;
    case 7:
      return (
        <Grid
          items={[
            ["Hook: dark, tap off, drip", <Bathroom key="a" t={t} cam={{ x: SINK.spout[0], y: SINK.spout[1] + 20, z: 2.6 }} dark={0.7} drip shine={1} />],
            ["Shower + steam, curtain half", <Bathroom key="b" t={t} cam={{ x: 1500, y: 540, z: 1 }} showerOn={1} steam={1} curtain={0.5} />],
            ["Night + mirror slot", <Bathroom key="c" t={t} cam={CAM} night={1} mirror={<circle cx={MIRROR.x} cy={MIRROR.y} r={60} fill="#38b6ff" />} />],
            ["Curtain closed", <Bathroom key="d" t={t} cam={{ x: 1500, y: 540, z: 1 }} showerOn={1} steam={0.4} curtain={1} />],
          ]}
        />
      );
    case 8:
      return (
        <Grid
          items={[
            ["Kitchen · day", <Kitchen key="a" t={t} cam={CAM} />],
            ["Kitchen · night", <Kitchen key="b" t={t} cam={CAM} night={1} />],
            ["Kitchen tap running (z 2)", <Kitchen key="c" t={t} cam={{ x: KITCHEN.sink[0], y: 500, z: 2 }} tap={1} turn={90} />],
            ["Wide (z 0.7)", <Kitchen key="d" t={t} cam={{ x: 1100, y: 540, z: 0.7 }} />],
          ]}
        />
      );
    case 9:
      return (
        <Grid
          items={[
            ["School · sign 0", <School key="a" t={t} cam={CAM} sign={0} />],
            ["School · sign 1, two taps on", <School key="b" t={t} cam={CAM} sign={1} taps={[1, 0, 1, 0]} turns={[90, 0, 90, 0]} />],
            ["Sign popping (0.6)", <School key="c" t={t} cam={CAM} sign={0.6} />],
            ["Wide (z 0.65)", <School key="d" t={t} cam={{ x: 1100, y: 540, z: 0.65 }} />],
          ]}
        />
      );
    case 10:
      return (
        <Grid
          items={[
            ["Square · sign down", <Square key="a" t={t} cam={CAM} sign={0} />],
            ["Square · sign rising 0.5", <Square key="b" t={t} cam={CAM} sign={0.5} />],
            ["Square · sign up", <Square key="c" t={t} cam={CAM} sign={1} />],
            ["Square · up + bloom (wide)", <Square key="d" t={t} cam={{ x: 960, y: 560, z: 0.7 }} sign={1} bloom={1} />],
          ]}
        />
      );
    default:
      return (
        <Sheet t={t}>
          {[0, 45, 90].map((turn, i) => (
            <g key={turn} transform={`translate(${130 + i * 170} 300) scale(1.4)`}>
              <Tap t={t} turn={turn} flow={i / 2} fall={90} />
              {i === 0 && <TapDrip t={t} x={TAP_TIP[0]} y={TAP_TIP[1]} fall={90} period={1.2} />}
            </g>
          ))}
          <Label x={300} y={480}>
            Tap: turn 0 / 45 / 90, flow 0 / .5 / 1
          </Label>
          {[1, 0.5, 0.05].map((lv, i) => (
            <g key={lv} transform={`translate(${720 + i * 330} 470) scale(0.6)`}>
              <WaterTank t={t} level={lv} lid={i === 2 ? 1 : 0} />
            </g>
          ))}
          <Label x={1050} y={520}>
            WaterTank level 1 / .5 / .05 (lid open)
          </Label>
          <g transform="translate(1660 260) scale(0.55)">
            <TankPeek t={t} level={0.06} r={300} />
          </g>
          <Label x={1660} y={480}>
            TankPeek
          </Label>
          {[0, 0.5, 1].map((o, i) => (
            <g key={o} transform={`translate(${170 + i * 200} 900) scale(1.4)`}>
              <TinyDoor t={t} open={o} />
            </g>
          ))}
          <Label x={370} y={1000}>
            TinyDoor open 0 / .5 / 1
          </Label>
          <Fountain t={t} x={860} y={960} s={0.9} />
          <Fountain t={t} x={1160} y={960} s={0.9} on={0} />
          <Label x={1010} y={1020}>
            Fountain on / dry
          </Label>
          {[1, 0.15].map((lv, i) => (
            <WaterTower key={lv} t={t} x={1500 + i * 300} y={1000} s={0.55} level={lv} />
          ))}
          <Label x={1650} y={1050}>
            WaterTower 1 / .15
          </Label>
          <text x={20} y={40} fontFamily={FONT} fontWeight={800} fontSize={24} fill="#1f86e0">
            TANK {TANK.x},{TANK.y} · LADDER {LADDER.foot.join(",")} → {LADDER.top.join(",")} · BUSH {BUSH.x} · DOOR {DOOR.x},{DOOR.y} · SINK spout {SINK.spout.map((v) => v.toFixed(0)).join(",")}
          </text>
        </Sheet>
      );
  }
};
