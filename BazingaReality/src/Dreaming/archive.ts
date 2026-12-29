// Archive photos for Story 18.1 (Wikimedia Commons). Credits + licences come from media/images/archival-credits.json (read from each
// file's own Commons page data, 2026-12-28). uchicago-eckhart = campus only, not the 1953 lab; eeg-machine-1970s = not Hearne's machine.
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {
  stickgold: { src: "archive/dream/stickgold.jpg", credit: "Travellers & Tinkers / Wikimedia Commons / CC BY-SA 4.0", w: 1958, h: 1958 },
  walker: { src: "archive/dream/walker.jpg", credit: "Remdreamer / Wikimedia Commons / CC BY-SA 4.0", w: 1498, h: 2247 },
  loewiPortrait: { src: "archive/dream/loewi-portrait.jpg", credit: "Unknown author / Wikimedia Commons / CC BY 4.0", w: 2717, h: 3872 },
  loewiLabGraz: { src: "archive/dream/loewi-lab-graz.jpg", credit: "Institute of Pharmacology, Graz / Wikimedia Commons / CC BY-SA 3.0 de", w: 3840, h: 2916 },
  loewiDale1936: { src: "archive/dream/loewi-dale-1936.jpg", credit: "Unknown author / Wikimedia Commons / CC BY 4.0", w: 2833, h: 3900 },
  nobel1936: { src: "archive/dream/nobel-1936.jpg", credit: "Unknown author / Wikimedia Commons / CC BY 4.0", w: 1470, h: 1028 },
  llinas: { src: "archive/dream/llinas.png", credit: "Rodolfo Llinas / Wikimedia Commons / Public domain", w: 1000, h: 1309 },
  uchicagoEckhart: { src: "archive/dream/uchicago-eckhart.jpg", credit: "Warren LeMay / Wikimedia Commons / CC BY-SA 2.0", w: 1920, h: 1440 },
  eegMachine1970s: { src: "archive/dream/eeg-machine-1970s.jpg", credit: "NearEMPTiness / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1135 },
  sleepStudy2: { src: "archive/dream/sleep-study-2.jpg", credit: "Clinique Somnomed / Wikimedia Commons / CC BY-SA 4.0", w: 1920, h: 1440 },
  remRecording: { src: "archive/dream/rem-recording.png", credit: "NascarEd / Wikimedia Commons / CC BY-SA 3.0", w: 844, h: 611 },
  nightmarePainting: { src: "archive/dream/nightmare-painting.jpg", credit: "Henry Fuseli / Wikimedia Commons / Public domain", w: 1920, h: 1556 },
  hullVenn: { src: "archive/dream/hull-venn.jpg", credit: "Stephen Horncastle / Wikimedia Commons / CC BY-SA 2.0", w: 640, h: 480 },
} as const satisfies Record<string, ArchiveItem>;
