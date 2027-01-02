// Entry of 1.1 Norway only (keeps it out of Root.tsx): NO-Film (the film), NO-Check (stills check with the layout guard).
import { Composition, registerRoot } from "remotion";
import { NorwayCheck, NorwayFilm, FPS, checkTimes } from "./film";
import { FILM_SECONDS } from "./kit";
const o = { durationInFrames: FILM_SECONDS * FPS, fps: FPS, width: 1920, height: 1080 };
registerRoot(() => <><Composition id="NO-Film" component={NorwayFilm} {...o} /><Composition id="NO-Check" component={NorwayCheck} {...o} defaultProps={{ n: checkTimes().length }} /></>);
