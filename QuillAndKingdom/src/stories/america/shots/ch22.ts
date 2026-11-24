// Chapter 22 — The hangover (53:22–55:14): Watergate, oil, inflation, hostages, Reagan, the Wall, 1991.
import type { Shot } from "../../../kit/film";
import { C, EU, wt, zLat } from "../shotkit";

export const ch22: Shot[] = [
  { b: 598, kind: "close", note: "Host close-up: the hangover", heading: "THE 1970s: THE HANGOVER", mood: "grumpy" },
  {
    b: 600,
    kind: "card",
    note: "Watergate: burglars → reporters → the White House",
    title: "WATERGATE",
    host: "r",
    mood: "smug",
    body: { chain: ["five burglars, June 1972", "two reporters pull the thread", "the White House"] },
  },
  { b: 602, kind: "archive", note: "Real photo first: Richard Nixon leaving office, 1974", img: "c22_nixon.jpg", cap: "RICHARD NIXON, AUGUST 1974", sub: "still the only president who ever resigned", focus: [0.5, 0.4] },
  { b: 605, kind: "archive", note: "Archival photo: a 1973 gas line", img: "c22_gasline.jpg", cap: "THE OIL SHOCKS", sub: "a gas line, 1979 — in 1973 the price of oil quadrupled", focus: [0.5, 0.5] },
  { b: 607, kind: "card", note: "Inflation over 13% by 1980", title: "BY 1980", host: "l", mood: "grumpy", body: { num: "13%+", caption: "inflation" } },
  { b: 608, kind: "archive", note: "Archival photo: the U.S. embassy hostage crisis, Tehran", img: "c22_hostages.jpg", cap: "TEHRAN, 1979", sub: "fifty-two Americans held for 444 days", focus: [0.5, 0.5] },
  { b: 609, kind: "close", note: "Host close-up: tired, and it knew it", heading: "TIRED — AND IT KNEW IT", mood: "grumpy" },
  { b: 610, kind: "archive", note: "Real photo first: Ronald Reagan", img: "c22_reagan.jpg", cap: "RONALD REAGAN", sub: "69, a former Hollywood actor — elected 1980", focus: [0.5, 0.35] },
  { b: 611, kind: "card", note: "Reagan's program", title: "THE REAGAN YEARS", host: "r", mood: "smug", body: { list: ["cut taxes", "cut regulations", "spent heavily on the military", "pressure on a struggling Soviet economy"] } },
  { b: 612, kind: "archive", note: "Archival photo: Reagan at the Brandenburg Gate, 1987", img: "c22_brandenburg.jpg", cap: "BERLIN, 1987", sub: "\"Mr. Gorbachev, tear down this wall!\"", focus: [0.5, 0.45] },
  { b: 614, kind: "archive", note: "Archival photo: the Berlin Wall, November 1989", img: "c22_wall.jpg", cap: "THE BERLIN WALL", sub: "East German guards — on November 9, 1989, the crossings opened", focus: [0.5, 0.5] },
  {
    b: 615,
    kind: "map",
    map: "eu",
    note: "Communist governments fall; December 1991 the Soviet flag comes down",
    c0: [25.0, 52.0],
    z0: zLat(EU, 26),
    c1: [25.0, 52.0],
    z1: zLat(EU, 24),
    date: "1989–1991",
    layers: [
      { r: "russia", fill: C.red, stroke: C.edge, at: 0.02, out: 0.8 },
      { r: "poland", fill: C.blue, stroke: C.edge, at: 0.1 },
      { r: "germany", fill: C.blue, stroke: C.edge, at: 0.2 },
      { text: [22.0, 57.5], label: "Dec 25, 1991: the Soviet flag comes down", size: 34, color: "#ffffff", t: wt(616, 0) },
    ],
  },
  { b: 617, kind: "close", note: "Host close-up: the Soviet Union was gone", heading: "THE SOVIET UNION WAS GONE", mood: "surprised", side: "no direct war", sideSub: "between the superpowers" },
  { b: 619, kind: "card", note: "One superpower", title: "FOR THE FIRST TIME IN MODERN HISTORY", host: "r", mood: "smug", body: { num: "1", caption: "superpower" } },
];
