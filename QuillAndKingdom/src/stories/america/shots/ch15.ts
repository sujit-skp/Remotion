// Chapter 15 — Reconstruction (35:01–36:23): the three amendments, freed people's gains, 1877, Jim Crow.
import type { Shot } from "../../../kit/film";

export const ch15: Shot[] = [
  {
    b: 404,
    kind: "card",
    note: "Reconstruction amendments",
    title: "RECONSTRUCTION",
    host: "r",
    mood: "happy",
    body: { timeline: [["13th", "slavery abolished"], ["14th", "citizens, equal protection"], ["15th", "no vote denied by race"]] },
  },
  { b: 408, kind: "archive", note: "Archival: the first Black senator and representatives (Currier & Ives, 1872)", img: "c15_revels.jpg", cap: "THE FIRST BLACK MEMBERS OF CONGRESS", sub: "Currier & Ives, 1872 — including Senator Hiram Revels", focus: [0.5, 0.5] },
  { b: 410, kind: "close", note: "Host close-up: then came 1877", heading: "THEN CAME 1877", mood: "grumpy", side: "a political deal", sideSub: "the last federal troops pulled out" },
  { b: 411, kind: "card", note: "Taking power back: literacy tests, poll taxes, grandfather clauses", title: "TAKING POWER BACK", host: "l", mood: "grumpy", body: { list: ["literacy tests", "poll taxes", "so-called grandfather clauses"] } },
  { b: 413, kind: "text", note: "Text card (grave): the Klan and lynchings", lines: ["the Ku Klux Klan and other groups terrorized Black communities", "lynchings became a weapon of fear"] },
  { b: 414, kind: "archive", note: "Archival photo: a segregated waiting room sign", img: "c15_jimcrow.jpg", cap: "JIM CROW", sub: "separate everything — for most of the next 90 years", focus: [0.5, 0.5] },
  { b: 415, kind: "card", note: "Saved the Union, ended slavery; equality postponed", title: "THE BALANCE", host: "r", mood: "grumpy", body: { vs: [{ h: "DONE", lines: ["the Union saved", "slavery ended"], c: "#2552c4" }, { h: "POSTPONED", lines: ["equality"], c: "#dc3b33" }] } },
  { b: 417, kind: "close", note: "Host close-up: racing into the modern age", heading: "INTO THE MODERN AGE", mood: "happy" },
];
