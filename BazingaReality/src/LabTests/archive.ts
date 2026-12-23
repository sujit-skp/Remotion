// Archive image manifest for Story 17.2 (LabTests): real Commons photos of the named scientists (filled as parts need them).
// John Ridley Stroop: no free photo on Commons or Wikipedia (checked 2026-12-21) → plain figure + name tag in Part 1.
// Peter Wason, Shane Frederick: no free photo either (Commons has only Wason's grave) → plain figures + tags (Parts 2, 4).
// Daniel Kahneman: File:Daniel Kahneman (3283955327) (cropped).jpg — licence read from its Commons page (CC BY-SA 2.0,
// nrkbeta on Flickr), 2026-12-21; original in media/images/archive/, hard-linked to public/archive/lt/.
// Christopher Chabris: File:Christopher Chabris, 2012 (cropped).jpg — CC BY-SA 2.5, Agaton Strom for PopTech (read from its
// Commons page, 2026-12-21). Daniel Simons: no free photo on Commons or his Wikipedia page → plain figure + tag (Part 6).
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {
  kahneman: { src: "archive/lt/kahneman.jpg", credit: "nrkbeta / Wikimedia Commons / CC BY-SA 2.0", w: 688, h: 818 },
  chabris: { src: "archive/lt/chabris.jpg", credit: "Agaton Strom for PopTech / Wikimedia Commons / CC BY-SA 2.5", w: 585, h: 827 },
} as const satisfies Record<string, ArchiveItem>;
