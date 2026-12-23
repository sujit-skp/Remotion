// 14 Ottoman Empire — approximate period extents for the terrain maps, made by tools/ottoman_regions.py (rough borders
// clipped to Natural Earth land). Re-run the tool after adding an era there.
import type { Rings } from "../../kit/film";
import data from "./regions.json";

export const REGIONS = data as unknown as Record<string, Rings>;
