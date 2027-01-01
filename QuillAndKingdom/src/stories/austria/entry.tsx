// Entry of 005 Austria only (keeps it out of Root.tsx): AT-Film (the film), AT-Check (stills check with the layout guard).
import { Composition, registerRoot } from "remotion";
import { AustriaCheck, AustriaFilm, FPS, checkTimes } from "./film";
import { FILM_SECONDS } from "./kit";
const o = { durationInFrames: FILM_SECONDS * FPS, fps: FPS, width: 1920, height: 1080 };
registerRoot(() => <><Composition id="AT-Film" component={AustriaFilm} {...o} /><Composition id="AT-Check" component={AustriaCheck} {...o} defaultProps={{ n: checkTimes().length }} /></>);
