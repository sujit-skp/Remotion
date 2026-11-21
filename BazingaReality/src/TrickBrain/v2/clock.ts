// The clock of the v2 scenes. They were written in the times of the first v2 take; the scene wrapper in
// ./index.tsx provides a map from the current take to those times (take-map.json), word by word.
import { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";
import { FPS } from "../../ExtremeWealth/lib/theme";

export const V2Clock = createContext<((local: number) => number) | null>(null);

export const useV2Now = (t0: number) => {
  const f = useContext(V2Clock);
  const local = useCurrentFrame() / FPS;
  return f ? f(local) : t0 + local;
};
