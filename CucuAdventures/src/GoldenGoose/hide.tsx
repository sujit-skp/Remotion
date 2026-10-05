import React from "react";

// "Mask mode" for caption placement in the Shorts: with HideCtx = true, the characters and the important props
// draw nothing. Rendering a Short normally and with HideCtx on, the pixels that differ are exactly where the
// important things are — tools/caption-slots.mjs measures that, and the captions move away from them.
export const HideCtx = React.createContext(false);

// Wrap a component so it disappears in mask mode
export const important = <P extends object>(C: React.FC<P>): React.FC<P> => {
  const Wrapped: React.FC<P> = (props) => (React.useContext(HideCtx) ? null : <C {...props} />);
  Wrapped.displayName = `Important(${C.displayName ?? C.name ?? "Prop"})`;
  return Wrapped;
};
