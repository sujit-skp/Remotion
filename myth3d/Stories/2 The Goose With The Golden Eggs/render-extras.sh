#!/usr/bin/env bash
# Shorts (1080x1920) + thumbnails (8K PNG + upload JPG). Run from myth3d/ after the film render.
set -e
D="Stories/2 The Goose With The Golden Eggs"
mkdir -p "$D/renders/shorts" "$D/thumbnails"
for id in Short-1-Real-Gold Short-2-Are-You-Sure Short-3-Count-The-Eggs Short-4-Too-Greedy Short-5-Greatest-Treasure; do
  npx remotion render src/goose.ts "Golden-Goose-$id" "$D/renders/shorts/Golden-Goose-$id.mp4" --crf=16 --x264-preset=medium --color-space=bt709 --audio-bitrate=320k
done
for n in 1 2 3; do
  for o in H V; do
    npx remotion still src/goose.ts "Golden-Goose-Thumb$n-$o" "$D/thumbnails/Thumb$n-$o-8K.png" --scale=4 --frame=15
    if [ $o = H ]; then sz=1280:720; else sz=720:1280; fi
    ffmpeg -loglevel error -y -i "$D/thumbnails/Thumb$n-$o-8K.png" -vf "scale=$sz:flags=lanczos" -q:v 3 "$D/thumbnails/Thumb$n-$o.jpg"
  done
done
echo "extras done"
