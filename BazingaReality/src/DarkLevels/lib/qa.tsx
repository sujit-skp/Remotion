// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Story 15 (Teeth): layers for the automatic layout QA (tools/layout-qa.mjs). Every drawn thing is wrapped in <L kind=…>:
//   "cast"    characters (Owen, Nina, the host, scientists, microbes, mascots)
//   "overlay" screen-space text and cards (HandCaption, Panel, ListRows, ActCard, chips, tags, labels, speech)
//   "props"   story props in the set (toothbrushes, pH gauge, archive frames, boards that carry meaning)
//   "bg"      the set itself (walls, floors, furniture)
import React, { createContext, useContext } from "react";

export type QaLayer = "all" | "cast" | "overlay" | "props";
export type Kind = "cast" | "overlay" | "props" | "bg";

const LayerCtx = createContext<QaLayer>("all");
const InsideCtx = createContext(false);
export const QaProvider = LayerCtx.Provider;
export const useQaLayer = () => useContext(LayerCtx);
/** true in a QA render (black background, sets hidden) */
export const useQa = () => useContext(LayerCtx) !== "all";

export const QA_FILTER_ID = "qa-flat";
/** The flat-white filter; put once inside every scene <svg> (Svg in bits.tsx does). */
export const QaDefs: React.FC = () =>
  useQa() ? (
    <defs>
      <filter id={QA_FILTER_ID} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#ffffff" floodOpacity={1} result="w" />
        <feComposite in="w" in2="SourceAlpha" operator="in" />
      </filter>
    </defs>
  ) : null;

export const L: React.FC<{ readonly kind: Kind; readonly children?: React.ReactNode }> = ({ kind, children }) => {
  const layer = useContext(LayerCtx);
  const inside = useContext(InsideCtx);
  if (layer === "all" || inside) return <>{children}</>;
  if (kind === "bg" || kind !== layer) return null;
  return (
    <InsideCtx.Provider value>
      <g filter={`url(#${QA_FILTER_ID})`} opacity={kind === "overlay" ? 0.5 : 1}>
        {children}
      </g>
    </InsideCtx.Provider>
  );
};

/** Higher-order helper: wrap a component so every use of it is one element of `kind`. */
export const layered = <P extends object>(kind: Kind, C: React.FC<P>): React.FC<P> => {
  const W: React.FC<P> = (p) => (
    <L kind={kind}>
      <C {...p} />
    </L>
  );
  W.displayName = `${kind}(${C.displayName ?? C.name ?? "C"})`;
  return W;
};
