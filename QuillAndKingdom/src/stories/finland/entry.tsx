// Entry of 003 Finland only (keeps it out of Root.tsx): FI-Film (the film), FI-Check (stills check with the layout guard).
import { Composition, registerRoot } from "remotion";
import { FinlandCheck, FinlandFilm, FPS, checkTimes } from "./film";
import { FILM_SECONDS } from "./kit";
const o = { durationInFrames: FILM_SECONDS * FPS, fps: FPS, width: 1920, height: 1080 };
registerRoot(() => <><Composition id="FI-Film" component={FinlandFilm} {...o} /><Composition id="FI-Check" component={FinlandCheck} {...o} defaultProps={{ n: checkTimes().length }} /></>);
