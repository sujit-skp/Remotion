// Story 15 layout-QA composition: frame i shows the film at time start + i × step (one sample per frame), in the QA
// layer given by props.qaLayer ("all" | "cast" | "overlay" | "props"). Used by tools/layout-qa.mjs.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS } from "../ExtremeWealth/lib/theme";
import { SceneDef } from "../ExtremeWealth/Timeline";
import { QaLayer, QaProvider } from "./lib/qa";

export type QaProps = { readonly qaLayer: QaLayer; readonly start: number; readonly step: number };
export const QA_STEP = 0.25;

export const makeQa = (scenes: readonly SceneDef[]) => {
  const C: React.FC<QaProps> = ({ qaLayer, start, step }) => {
    const i = useCurrentFrame();
    const T = start + i * step;
    const s = scenes.find((sc) => T >= sc.from && T < sc.to) ?? scenes[scenes.length - 1];
    return (
      <QaProvider value={qaLayer}>
        <AbsoluteFill style={{ background: qaLayer === "all" ? "#1b1b1b" : "#000" }}>
          {/* t0 chosen so the scene's useNow(t0) = t0 + frame / FPS = T */}
          <s.C t0={T - i / FPS} t1={s.to} />
        </AbsoluteFill>
      </QaProvider>
    );
  };
  C.displayName = "LayoutQA";
  return C;
};
