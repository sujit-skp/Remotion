#!/usr/bin/env bash
# After the render queue: wait for Part 18, re-render Part 1 (Crimea hatch + new furs prop), then join the film.
# Run from QuillAndKingdom/:  bash tools/finish_film.sh > Stories/01_Russia/media/videos/finish.log 2>&1
set -u
V=Stories/01_Russia/media/videos
until grep -q "Part 18 complete with audio" "$V/render-p18.log" 2>/dev/null; do sleep 30; done
echo "$(date '+%H:%M:%S') part 18 done — re-rendering part 1"
if ! grep -q "RERENDER" "$V/render-p1.log" 2>/dev/null; then
  for try in 1 2; do
    rm -f "$V/parts/Russia-4K-01.mp4"
    { echo "RERENDER $(date)"; node ../tools/render-parts.mjs RU-Film "$V/Russia-4K.mp4" --4k --only 1; } > "$V/render-p1.log" 2>&1
    grep -q "Part 1 complete with audio" "$V/render-p1.log" && break
    echo "part 1 re-render FAILED (try $try)"
  done
fi
grep -q "Part 1 complete with audio" "$V/render-p1.log" || { echo "part 1 failed twice — stopping"; exit 1; }
echo "$(date '+%H:%M:%S') part 1 re-rendered — joining"
bash tools/join_film.sh
