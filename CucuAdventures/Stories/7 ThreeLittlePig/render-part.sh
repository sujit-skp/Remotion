#!/usr/bin/env bash
# Render one part of the film (1, 2 or 3) in 6 small pieces cut on scene changes (src/Pigs/PartN.tsx PARTN_PIECES).
#   RES=4k bash "Stories/7 ThreeLittlePig/render-part.sh" 2          final 3840×2160 (default: 720p review)
#   RES=4k bash "Stories/7 ThreeLittlePig/render-part.sh" 2 3 5      re-render pieces 3 and 5 of part 2 only, then join
#   AUDIO=1 …                                                       also re-render the part's sound (after an audio change)
# Pieces stay in media/videos/partN/pieces*/ so a fix only costs the piece it touches. The 4K join brings the sound to
# YouTube loudness (-14 LUFS, peaks ≤ -1.5 dB). Part 1 also has its own script (render-part1.sh); both give the same file.
set -e
cd "$(dirname "$0")/../.."
N=$1
shift
case $N in
  1) CUTS=(0 762 3324 5367 6552 8466 9681) ;;
  2) CUTS=(0 1581 3140 5319 7023 8169 9378) ;;
  3) CUTS=(0 1779 3522 5479 7503 8628 10386) ;;
  *) echo "usage: render-part.sh 1|2|3 [pieces…]"; exit 1 ;;
esac
OUT="Stories/7 ThreeLittlePig/media/videos/part$N"
RES=${RES:-720p}
if [ "$RES" = "4k" ]; then Q=(--scale=2 --image-format=jpeg --jpeg-quality=95 --crf=16 --x264-preset=medium); NAME="ThreeLittlePigs-Part$N-4K.mp4"; P="$OUT/pieces-4k"
else Q=(--scale=0.6667 --image-format=jpeg --crf=23); NAME="ThreeLittlePigs-Part$N-720p.mp4"; P="$OUT/pieces"; fi
mkdir -p "$P"
R=(npx remotion render src/pigs.ts "PG-Part$N")

for i in 1 2 3 4 5 6; do
  f="$P/piece-$i.mp4"
  if [ $# -gt 0 ]; then [[ " $* " == *" $i "* ]] || continue; elif [ -f "$f" ]; then continue; fi
  a=${CUTS[$((i - 1))]}
  b=$((${CUTS[$i]} - 1))
  echo "== part $N piece $i: frames $a-$b"
  "${R[@]}" "$f" --frames=$a-$b --muted --gl=angle "${Q[@]}"
done

A="$OUT/pieces/audio.wav" # one sound track for every resolution
if [ -n "$AUDIO" ] || [ ! -f "$A" ]; then mkdir -p "$OUT/pieces"; "${R[@]}" "$A" --codec=wav; fi

AF=()
[ "$RES" = "4k" ] && AF=(-af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000)
: > "$P/list.txt"
for i in 1 2 3 4 5 6; do echo "file 'piece-$i.mp4'" >> "$P/list.txt"; done
ffmpeg -v error -y -f concat -safe 0 -i "$P/list.txt" -i "$A" -map 0:v -map 1:a -c:v copy "${AF[@]}" -c:a aac -b:a 192k -shortest "$OUT/$NAME"
echo "joined: $OUT/$NAME"
