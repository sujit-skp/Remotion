// The brighter, more colourful look the user asked for (2026-10-04: "a little dull… it's a kids story, just a little bright").
// Same grade as brighten.sh applied to the first renders: ffmpeg eq=saturation=1.28:contrast=1.06:brightness=0.015:gamma=1.02.
// Applied as a CSS filter on the film, the thumbnails and the community posts, so any re-render matches the graded files.
export const GRADE_FILTER = "saturate(1.28) contrast(1.06) brightness(1.03)";
