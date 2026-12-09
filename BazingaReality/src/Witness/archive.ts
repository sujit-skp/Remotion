// Archive image manifest for Story 17 (Witness). The film is an invented, cartoon reconstruction; no archive photos so far.
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {} as const satisfies Record<string, ArchiveItem>;
