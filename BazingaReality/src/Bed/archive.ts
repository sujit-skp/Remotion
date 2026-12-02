// Archive image manifest for Story 16 (Bed). Licences read from each Commons file page via the API; full records in
// Stories/16NeverSleepInABedAgain/media/archival-credits.json. Files hard-linked into public/archive/bd/.
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {
  louisXivBed: { src: "archive/bd/01-louis-xiv-bed-versailles.jpg", credit: "Carolus (nl.wikipedia) / Public domain", w: 1549, h: 2468 },
} as const satisfies Record<string, ArchiveItem>;
