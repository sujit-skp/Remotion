// Archive photos for Story 18.2 (Wikimedia Commons). Credits + licences from media/images/archival-credits.json (each file's own Commons page, 2026-12-29).
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {
  binet: { src: "archive/iq/binet.jpg", credit: "Unidentified photographer / Wikimedia Commons / Public domain", w: 1920, h: 2468 },
  binetPhotogravure: { src: "archive/iq/binet-photogravure.jpg", credit: "Wellcome Collection / Wikimedia Commons / CC BY 4.0", w: 1143, h: 1573 },
  simon: { src: "archive/iq/simon.jpg", credit: "Unknown author / Wikimedia Commons / Public domain", w: 1517, h: 2209 },
  binetSimonTest: { src: "archive/iq/binet-simon-test.jpg", credit: "J. E. Wallace Wallin / Wikimedia Commons / CC BY 4.0", w: 643, h: 989 },
  oldClassroom: { src: "archive/iq/old-classroom.jpg", credit: "Unuaiga / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1280 },
  sorbonne: { src: "archive/iq/sorbonne.jpg", credit: "Ismael zniber / Wikimedia Commons / CC BY 4.0", w: 1920, h: 2560 },
  recruitTest: { src: "archive/iq/recruit-test.jpg", credit: "Malindine E G (Lt), War Office official photographer / Wikimedia Commons / Public domain", w: 760, h: 800 },
  wechsler: { src: "archive/iq/wechsler.jpg", credit: "New York University. School of Medicine / Wikimedia Commons / CC BY 4.0", w: 600, h: 617 },
  raven: { src: "archive/iq/raven.jpg", credit: "Quester67 / Wikimedia Commons / CC0", w: 1920, h: 2709 },
  ravenExample: { src: "archive/iq/raven-example.png", credit: "User:Life of Riley / Wikimedia Commons / CC BY-SA 3.0", w: 1920, h: 1920 },
  stanford: { src: "archive/iq/stanford.jpg", credit: "Unknown author / Wikimedia Commons / Public domain", w: 1920, h: 1480 },
  morseKeys: { src: "archive/iq/morse-keys.jpg", credit: "Rodhullandemu / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 898 },
  vonNeumann: { src: "archive/iq/von-neumann.jpg", credit: "Los Alamos Laboratory / Wikimedia Commons / Attribution", w: 1920, h: 2546 },
  vonNeumannOppenheimer: { src: "archive/iq/von-neumann-oppenheimer.jpg", credit: "Unknown author / Wikimedia Commons / Public domain", w: 1920, h: 1139 },
  vonNeumannCommittee: { src: "archive/iq/von-neumann-committee.png", credit: "Unknown author / Wikimedia Commons / Public domain", w: 1920, h: 1483 },
  iasMachine: { src: "archive/iq/ias-machine.jpg", credit: "Apomerene / Wikimedia Commons / CC BY-SA 4.0", w: 1388, h: 2048 },
  eniac: { src: "archive/iq/eniac.jpg", credit: "Unidentified U.S. Army photographer / Wikimedia Commons / Public domain", w: 1920, h: 1388 },
  eniac2: { src: "archive/iq/eniac-2.png", credit: "U.S. Army Photo / Wikimedia Commons / Public domain", w: 1920, h: 1539 },
  kahan: { src: "archive/iq/kahan.jpg", credit: "BDEngler / Wikimedia Commons / CC BY-SA 3.0", w: 1920, h: 1280 },
  yaleLaw: { src: "archive/iq/yale-law.jpg", credit: "Kenneth C. Zirkel / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1122 },
  ross: { src: "archive/iq/ross.jpg", credit: "UQx Think101 / Wikimedia Commons / CC BY 3.0", w: 589, h: 736 },
  dunning: { src: "archive/iq/dunning.jpg", credit: "Karl Withakay / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 2481 },
  cornellUris: { src: "archive/iq/cornell-uris.jpg", credit: "Kenneth C. Zirkel / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1280 },
  flynn: { src: "archive/iq/flynn.jpg", credit: "Alan Dove / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1277 },
  flynn2001: { src: "archive/iq/flynn-2001.jpg", credit: "Alan Dove, University of Otago / Wikimedia Commons / CC BY 4.0", w: 1920, h: 1944 },
  flynnGainsChart: { src: "archive/iq/flynn-gains-chart.png", credit: "Mohamed Nagdy / Wikimedia Commons / CC BY 4.0", w: 1163, h: 878 },
} as const satisfies Record<string, ArchiveItem>;
