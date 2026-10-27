#!/usr/bin/env bash
# Part 1 (voice 0:00–5:23) at 720p in 6 small pieces cut on scene changes (src/Pigs/Part1.tsx PART1_PIECES).
#   bash "Stories/7 ThreeLittlePig/render-part1.sh"          render missing pieces, then join
#   bash "Stories/7 ThreeLittlePig/render-part1.sh" 2 5      re-render pieces 2 and 5 only, then join
#   AUDIO=1 bash ...                                         also re-render the sound (after an audio change)
#   RES=4k bash ...                                          final: 3840×2160 (default 720p review)
# Pieces are kept in media/videos/part1/pieces/ so a fix only costs the piece it touches.
set -e
cd "$(dirname "$0")/../.."
OUT="Stories/7 ThreeLittlePig/media/videos/part1"
RES=${RES:-720p}
if [ "$RES" = "4k" ]; then Q=(--scale=2 --image-format=jpeg --jpeg-quality=95 --crf=16 --x264-preset=medium); NAME="ThreeLittlePigs-Part1-4K.mp4"; P="$OUT/pieces-4k"
else Q=(--scale=0.6667 --image-format=jpeg --crf=23); NAME="ThreeLittlePigs-Part1-720p.mp4"; P="$OUT/pieces"; fi
mkdir -p "$P"
CUTS=(0 762 3324 5367 6552 8466 9681) # frames = PART1_PIECES × 30 fps (ends 322.7 s)
R=(npx remotion render src/pigs.ts PG-Part1)

for i in 1 2 3 4 5 6; do
  f="$P/piece-$i.mp4"
  if [ $# -gt 0 ]; then [[ " $* " == *" $i "* ]] || continue; elif [ -f "$f" ]; then continue; fi
  a=${CUTS[$((i - 1))]}
  b=$((${CUTS[$i]} - 1))
  echo "== piece $i: frames $a-$b"
  "${R[@]}" "$f" --frames=$a-$b --muted --gl=angle "${Q[@]}"
done

A="$OUT/pieces/audio.wav" # one sound track for every resolution
if [ -n "$AUDIO" ] || [ ! -f "$A" ]; then mkdir -p "$OUT/pieces"; "${R[@]}" "$A" --codec=wav; fi

AF=()
[ "$RES" = "4k" ] && AF=(-af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000) # final: YouTube loudness
: > "$P/list.txt"
for i in 1 2 3 4 5 6; do echo "file 'piece-$i.mp4'" >> "$P/list.txt"; done
ffmpeg -v error -y -f concat -safe 0 -i "$P/list.txt" -i "$A" -map 0:v -map 1:a -c:v copy "${AF[@]}" -c:a aac -b:a 192k -shortest "$OUT/$NAME"
echo "joined: $OUT/$NAME"
