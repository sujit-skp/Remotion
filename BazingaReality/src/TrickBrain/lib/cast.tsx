// Cast for "How To Trick Your Brain" — a fresh lead so this story doesn't reuse Everyman's blue cap.
import React from "react";
import { Figure, FigureProps } from "../../ExtremeWealth/lib/Figure";

export const HERO_SHIRT = "#12a39a";
export const HERO_HAIR = "#4a3426";

// "You": teal shirt, messy brown hair, round glasses. Accepts every Figure prop except the look itself.
export const Hero: React.FC<Omit<FigureProps, "shirt" | "hat" | "hatColor" | "outfit" | "hair" | "hairColor" | "glasses">> = (p) => (
  <Figure shirt={HERO_SHIRT} hair="short" hairColor={HERO_HAIR} glasses {...p} />
);
