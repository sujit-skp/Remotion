// Archive image manifest for Story 17.3 (DarkLevels): real Commons photos of the named researchers (filled as parts need them).
// Dennis Regan (Cornell, 1971): a web search on 2026-12-21 found no Commons/Wikipedia photo → plain figure + name tag (Part 1).
// Asch, Bickman, Hasher, J. Freedman: standard web search on Commons/Wikipedia (2026-12-22) found no portrait → plain
// figures + name tags. Fraser, Goldstein, Toppino: not searched one by one (plain figures).
// Amos Tversky: Wikipedia's infobox file could not be confirmed as free (2026-12-22) → plain figure + name tag (Part 2).
// Daniel Kahneman: File:Daniel Kahneman (3283955327) (cropped).jpg — CC BY-SA 2.0, nrkbeta on Flickr (licence read from its
// Commons page for Story 17.2, 2026-12-21); hard-linked from 17.2's media/images/archive/ to public/archive/dl/.
export interface ArchiveItem {
  readonly src: string;
  readonly credit: string;
  readonly w: number;
  readonly h: number;
}

export const ARCHIVE = {
  kahneman: { src: "archive/dl/kahneman.jpg", credit: "nrkbeta / Wikimedia Commons / CC BY-SA 2.0", w: 688, h: 818 },
} as const satisfies Record<string, ArchiveItem>;
