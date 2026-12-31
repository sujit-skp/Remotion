// Entry of 004 Kaliningrad only (keeps it out of Root.tsx): KG-Film (the film), KG-Check (stills check with the layout guard).
import { Composition, registerRoot } from "remotion";
import { KaliningradCheck, KaliningradFilm, FPS, checkTimes } from "./film";
import { FILM_SECONDS } from "./kit";
const o = { durationInFrames: FILM_SECONDS * FPS, fps: FPS, width: 1920, height: 1080 };
registerRoot(() => <><Composition id="KG-Film" component={KaliningradFilm} {...o} /><Composition id="KG-Check" component={KaliningradCheck} {...o} defaultProps={{ n: checkTimes().length }} /></>);
