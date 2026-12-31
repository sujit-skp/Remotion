// Entry of 002 Canada only (keeps it out of Root.tsx): CA-Film (the film), CA-Check (stills check with the layout guard).
import { Composition, registerRoot } from "remotion";
import { CanadaCheck, CanadaFilm, FPS, checkTimes } from "./film";
import { FILM_SECONDS } from "./kit";
const o = { durationInFrames: FILM_SECONDS * FPS, fps: FPS, width: 1920, height: 1080 };
registerRoot(() => <><Composition id="CA-Film" component={CanadaFilm} {...o} /><Composition id="CA-Check" component={CanadaCheck} {...o} defaultProps={{ n: checkTimes().length }} /></>);
