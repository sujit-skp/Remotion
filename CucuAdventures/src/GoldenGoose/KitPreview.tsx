import React from "react";
import { useCurrentFrame } from "remotion";
import { GoldenEgg } from "./props";
import { Bedroom, BED, GoldPile, GoldenCar, Kitchen, Magnifier, Mansion, Paper, Scales, SCALES_AT, Shop, TABLE } from "./interiors";
import { Actors, stage } from "./stage";
import { AppleTree, Bench, Farm, FARM_S, HenryCottage, Hilltop, HILL_TOP, Outdoor, SKY, Swing, Tractor, TRACTOR_SEAT } from "./world";
import { Coin } from "./props";

// A preview of the shared kit (characters, sets, props) — one set per second. For checking the art, not part of the film.
export const KIT_FRAMES = 8 * 30;
export const KitPreview: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const k = Math.floor(t);
  if (k === 0) {
    const cast = stage(t, [
      ["JACK", 300, 1000, {}],
      ["HENRY", 640, 1000, {}],
      ["GOLDSMITH", 980, 1000, {}],
      ["EMMA", 1260, 1000, {}],
      ["NOAH", 1480, 1000, {}],
      ["LILY", 1700, 1000, { face: -1 }],
    ]);
    return <Outdoor t={t} cam={{ x: 960, y: 620, z: 1 }} sky={SKY.day} children={<Actors list={cast} t={t} />} />;
  }
  if (k === 1) {
    const cast = stage(t, [
      ["GOLDSMITH", 1200, 960, { face: -1, armR: 60, elbowR: 40, holdR: <Magnifier s={0.9} /> }],
      ["JACK", 560, 1000, {}],
    ]);
    return (
      <Shop
        t={t}
        cam={{ x: 960, y: 600, z: 1 }}
        behind={<Actors list={cast.filter((a) => a.name === "GOLDSMITH")} t={t} />}
        onCounter={
          <g transform={`translate(${SCALES_AT[0]} ${SCALES_AT[1]})`}>
            <Scales tip={0.4} left={<GoldenEgg s={0.6} />} />
          </g>
        }
        children={<Actors list={cast.filter((a) => a.name === "JACK")} t={t} />}
      />
    );
  }
  if (k === 2) {
    const cast = stage(t, [["JACK", 960, 960, { seat: 1, armL: -20, elbowL: -40, armR: -20, elbowR: -40 }]]);
    return (
      <Kitchen
        t={t}
        cam={{ x: 960, y: 600, z: 1 }}
        behind={<Actors list={cast} t={t} />}
        onTable={
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${TABLE.x0 + 120 + i * 30} ${TABLE.top - 10 - i * 8})`}>
                <Coin s={0.8} />
              </g>
            ))}
            <g transform={`translate(${TABLE.x1 - 160} ${TABLE.top - 10})`}>
              <Paper />
            </g>
          </g>
        }
      />
    );
  }
  if (k === 3) {
    const cast = stage(t, [["JACK", 0, 0, { s: 1, open: 0.05, noHat: true, shadow: false }]]);
    return <Bedroom t={t} cam={{ x: 960, y: 600, z: 1 }} toss={1} head={<g transform="translate(74 -139) rotate(-90) scale(0.75)"><Actors list={cast} t={t} /></g>} />;
  }
  if (k === 4) {
    const cast = stage(t, [
      ["HENRY", 1030, 990, { seat: 1 }],
      ["JACK", 1300, 990, { seat: 1 }],
    ]);
    return (
      <Outdoor
        t={t}
        cam={{ x: 1100, y: 600, z: 1 }}
        sky={SKY.day}
        behind={
          <>
            <HenryCottage x={1700} />
            <AppleTree x={900} y={880} t={t} s={1.3} />
            <Bench x={1165} y={990} w={560} />
          </>
        }
        children={<Actors list={cast} t={t} />}
      />
    );
  }
  if (k === 5) {
    const cast = stage(t, [
      ["JACK", HILL_TOP[0] - 120, HILL_TOP[1], { seat: 1, s: 0.8 }],
      ["GOLDIE", HILL_TOP[0] + 140, HILL_TOP[1], { s: 0.85, sit: 1, face: -1 }],
    ]);
    return <Hilltop t={t} cam={{ x: 960, y: 560, z: 1 }} sky={SKY.sunset} children={<Actors list={cast} t={t} />} />;
  }
  if (k === 6) {
    const cast = stage(t, [["JACK", 0, 0, { seat: 1, s: FARM_S.JACK / 0.52 * 0.52 }]]);
    return (
      <Farm
        t={t}
        cam={{ x: 900, y: 640, z: 0.75 }}
        sky={SKY.day}
        fixed={1}
        rich={1}
        tractor={false}
        children={
          <g transform="translate(1200 960)">
            <Tractor t={t} wheel={t * 200} bounce={1} driver={<g transform="scale(0.52)"><Actors list={cast} t={t} /></g>} />
          </g>
        }
      />
    );
  }
  const cast = stage(t, [["LILY", 0, 0, { seat: 1 }]]);
  return (
    <Outdoor
      t={t}
      cam={{ x: 960, y: 600, z: 1 }}
      sky={SKY.day}
      behind={
        <>
          <AppleTree x={960} y={900} t={t} s={1.4} />
          <g transform="translate(400 500)">
            <Mansion s={0.8} />
          </g>
          <g transform="translate(1500 700)">
            <GoldPile s={0.7} t={t} />
          </g>
          <g transform="translate(1500 950)">
            <GoldenCar s={0.7} t={t} />
          </g>
        </>
      }
      children={<Swing x={1000} y={560} a={Math.sin(t * 2) * 20} rider={<g transform="translate(0 -6) scale(0.85)"><Actors list={cast} t={t} /></g>} />}
    />
  );
};
export const unusedSeat = TRACTOR_SEAT;
export const unusedBed = BED;
