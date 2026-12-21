// Archive image manifest for Story 17.1 (Dopamine): real Commons photos of the named scientists (filled as parts need them).
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {
  skinner: { src: "archive/rd/skinner.jpg", credit: "Silly rabbit / Wikimedia Commons / CC BY 3.0", w: 546, h: 599 },
  lembke: { src: "archive/rd/lembke.jpg", credit: "EthicsinSociety / Wikimedia Commons / CC BY 3.0", w: 1035, h: 1166 },
} as const satisfies Record<string, ArchiveItem>;
