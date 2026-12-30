// Archive photos for Story 18.3 (Wikimedia Commons). Credits + licences from media/images/archival-credits.json (each file's own Commons page, 2026-12-29).
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {
  marsFace1976: { src: "archive/halluc/mars-face-1976.png", credit: "NASA / JPL / Viking 1 Orbiter, image processing by User:LobStoR / Wikimedia Commons / CC BY-SA 3.0", w: 640, h: 480 },
  marsFace1976Frame: { src: "archive/halluc/mars-face-1976-frame.png", credit: "NASA / JPL / Viking 1 Orbiter / Wikimedia Commons / Public domain", w: 1204, h: 1056 },
  marsFacePerspective: { src: "archive/halluc/mars-face-perspective.jpg", credit: "European Space Agency / Wikimedia Commons / CC BY-SA 3.0 igo", w: 1920, h: 1280 },
  marsFaceWide: { src: "archive/halluc/mars-face-wide.jpg", credit: "Viking 1, NASA / Wikimedia Commons / Public domain", w: 640, h: 472 },
  marsFaceInset: { src: "archive/halluc/mars-face-inset.jpg", credit: "NASA / JPL / University of Arizona / Wikimedia Commons / Public domain", w: 1700, h: 1200 },
  marsFaceLater: { src: "archive/halluc/mars-face-later.png", credit: "NASA / JPL / Malin Space Science Systems / Wikimedia Commons / Public domain", w: 1920, h: 1920 },
  cydoniaColour: { src: "archive/halluc/cydonia-colour.jpg", credit: "European Space Agency / Wikimedia Commons / CC BY-SA 3.0 igo", w: 1920, h: 1367 },
  basaltFace: { src: "archive/halluc/basalt-face.jpg", credit: "Strekeisen / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1280 },
  gozoRockFace: { src: "archive/halluc/gozo-rock-face.jpg", credit: "Merlingenial / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1587 },
  megScanner: { src: "archive/halluc/meg-scanner.jpg", credit: "Unknown NIMH author / Wikimedia Commons / Public domain", w: 1920, h: 2891 },
  fuseliNightmare: { src: "archive/halluc/fuseli-nightmare.jpg", credit: "Henry Fuseli / Wikimedia Commons / Public domain", w: 1920, h: 1556 },
  albtraum19c: { src: "archive/halluc/albtraum-19c.jpg", credit: "Unknown author / Wikimedia Commons / Public domain", w: 1200, h: 909 },
  ganzfeld: { src: "archive/halluc/ganzfeld.jpg", credit: "Original uploader was Nealparr at en.wikipedia / Wikimedia Commons / Public domain", w: 216, h: 148 },
  mcgill: { src: "archive/halluc/mcgill.jpg", credit: "David Wilson / CC BY 2.0", w: 1920, h: 1440 },
  floatTank: { src: "archive/halluc/float-tank.jpg", credit: "SeanMack / Wikimedia Commons / CC BY-SA 3.0", w: 1920, h: 2493 },
  shackleton: { src: "archive/halluc/shackleton.jpg", credit: "G. C. Beresford / Public domain", w: 1920, h: 2650 },
  shackletonExpedition: { src: "archive/halluc/shackleton-expedition.jpg", credit: "Alex Gunn / Wikimedia Commons / Public domain", w: 1920, h: 2760 },
  enduranceNight: { src: "archive/halluc/endurance-night.jpg", credit: "Frank Hurley / Wikimedia Commons / Public domain", w: 1920, h: 2596 },
  jamesCaird: { src: "archive/halluc/james-caird.jpg", credit: "Probably Frank Hurley, the expedition's photographer / Wikimedia Commons / Public domain", w: 1332, h: 822 },
  worsley: { src: "archive/halluc/worsley-head.jpg", credit: "Commons / Public domain", w: 1420, h: 1420 },
  crean: { src: "archive/halluc/crean-head.jpg", credit: "F. Hurley / Public domain", w: 403, h: 403 },
  southGeorgiaGlacier: { src: "archive/halluc/south-georgia-glacier.jpg", credit: "David Stanley from Nanaimo, Canada / Wikimedia Commons / CC BY 2.0", w: 1024, h: 768 },
  blanke: { src: "archive/halluc/blanke-head.jpg", credit: "EPFL-MEDIACOM / CC BY 4.0", w: 1090, h: 1297 },
  tpj: { src: "archive/halluc/tpj.png", credit: "John A. Beal, DavoO, Was a bee / Wikimedia Commons / CC BY 2.5", w: 832, h: 588 },
  epfl: { src: "archive/halluc/epfl.jpg", credit: "Philippe / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1280 },
  bonnet: { src: "archive/halluc/bonnet.jpg", credit: "Jens Juel / Public domain", w: 1016, h: 1282 },
  bonnetPrint: { src: "archive/halluc/bonnet-print.jpg", credit: "Jean François Bozio / Wikimedia Commons / CC0", w: 1590, h: 2328 },
  sacks: { src: "archive/halluc/sacks.jpg", credit: "Luigi Novi / CC BY 3.0", w: 1610, h: 1412 },
  sacksTed: { src: "archive/halluc/sacks-ted.jpg", credit: "Erik Charlton / CC BY 2.0", w: 1920, h: 2880 },
  llanidloes: { src: "archive/halluc/llanidloes.jpg", credit: "firstjaytee / Wikimedia Commons / CC BY-SA 2.0", w: 640, h: 480 },
  llanidloesHall: { src: "archive/halluc/llanidloes-hall.jpg", credit: "Folks at 137 / Wikimedia Commons / CC BY-SA 3.0", w: 1920, h: 1440 },
  seth: { src: "archive/halluc/seth.jpg", credit: "NEXT Conference / Wikimedia Commons / CC BY 2.0", w: 1920, h: 1280 },
  seth2019: { src: "archive/halluc/seth-2019.jpg", credit: "C. Figueroa Rojas / CC BY-SA 4.0", w: 1920, h: 1799 },
} as const satisfies Record<string, ArchiveItem>;
