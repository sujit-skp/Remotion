import React from "react";
import { CAST_PAGES, CastPreview } from "./CastPreview";
import { KINGDOM_PAGES, KingdomPreview } from "./KingdomPreview";
import { PLACES_PAGES, PlacesPreview } from "./PlacesPreview";
import { PROPS_PAGES, PropsPreview } from "./PropsPreview";
import { TOWN_PAGES, TownPreview } from "./TownPreview";

// [composition id suffix, component, pages] — rendered as Last-Drop-Kit-<id>
export const KitPreviews: [string, React.FC, number][] = [
  ["Cast", CastPreview, CAST_PAGES],
  ["Town", TownPreview, TOWN_PAGES],
  ["Kingdom", KingdomPreview, KINGDOM_PAGES],
  ["Places", PlacesPreview, PLACES_PAGES],
  ["Props", PropsPreview, PROPS_PAGES],
];
