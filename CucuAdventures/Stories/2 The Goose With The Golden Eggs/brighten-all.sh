#!/usr/bin/env bash
# Final colour + Shorts update for this story, on the GPU. Replaces every deliverable in place (old versions deleted).
# Run from CucuAdventures/:  bash "Stories/2 The Goose With The Golden Eggs/brighten-all.sh"
#  1. film: grade the 9 silent 4K parts (3 at a time, GPU encode), join, copy the film's audio back
#  2. shorts: Short 1 = the approved v2; Shorts 2–5 = measure caption slots, render frames on the GPU, NVENC encode, original audio
#  3. thumbnails (8K PNG) and community posts: graded in place
set -e
D="Stories/2 The Goose With The Golden Eggs"
R="$D/renders"
NV="$(cd ../node_modules/@remotion/compositor-win32-x64-msvc && pwd)/ffmpeg.exe"
GRADE="eq=saturation=1.28:contrast=1.06:brightness=0.015:gamma=1.02"
T="$R/.work"
mkdir -p "$T"
log() { echo "[$(date +%H:%M:%S)] $*"; }

grade() { # <in> <out video-only>
  ffmpeg -hide_banner -loglevel error -i "$1" -vf "$GRADE" -pix_fmt yuv420p -c:v rawvideo -an -f avi - |
    "$NV" -hide_banner -loglevel error -y -f avi -i - -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -b:v 0 -pix_fmt yuv420p "$2"
}
jobs3() { while [ "$(jobs -rp | wc -l)" -ge 3 ]; do sleep 1; done; }

# ---------- 1. film
log "film: grading 9 parts"
rm -f "$R/parts/Golden-Goose-4K-01-v2.mp4"
for f in "$R"/parts/Golden-Goose-4K-0[1-9].mp4; do
  jobs3
  grade "$f" "$T/$(basename "$f")" &
done
wait
for f in "$T"/Golden-Goose-4K-0[1-9].mp4; do echo "file '$(basename "$f")'"; done > "$T/list.txt"
(cd "$T" && ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i list.txt -c copy film-video.mp4)
ffmpeg -hide_banner -loglevel error -y -i "$T/film-video.mp4" -i "$R/Golden-Goose-4K.mp4" -map 0:v -map 1:a -c copy -movflags +faststart "$T/Golden-Goose-4K.mp4"
mv -f "$T/Golden-Goose-4K.mp4" "$R/Golden-Goose-4K.mp4"
for f in "$T"/Golden-Goose-4K-0[1-9].mp4; do mv -f "$f" "$R/parts/$(basename "$f")"; done   # graded parts replace the old ones
rm -f "$T/film-video.mp4" "$T/list.txt"
log "film done"

# ---------- 2. shorts
mv -f "$R/shorts/Golden-Goose-Short-1-Real-Gold-v2.mp4" "$R/shorts/Golden-Goose-Short-1-Real-Gold.mp4"
n=1
for id in Short-2-Are-You-Sure Short-3-Count-The-Eggs Short-4-Too-Greedy Short-5-Greatest-Treasure; do
  log "$id: measuring caption slots"
  node ../tools/caption-slots.mjs src/goose.ts "Golden-Goose-$id" "src/GoldenGoose/caption-slots/$id.json" "{\"n\":$n}" 2>&1 | grep -v Deprecation | grep -v trace-deprecation
  log "$id: rendering 4K frames on the GPU"
  FR="$T/frames-$id"
  rm -rf "./$FR"
  mkdir -p "$FR"
  npx remotion render src/goose.ts "Golden-Goose-$id" "$FR" --sequence --image-format=jpeg --jpeg-quality=95 --scale=2 --gl=angle --log=error
  "$NV" -hide_banner -loglevel error -y -framerate 30 -i "$FR/element-%04d.jpeg" -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -b:v 0 -pix_fmt yuv420p "$T/$id-video.mp4"
  ffmpeg -hide_banner -loglevel error -y -i "$T/$id-video.mp4" -i "$R/shorts/Golden-Goose-$id.mp4" -map 0:v -map 1:a -c copy -movflags +faststart "$T/Golden-Goose-$id.mp4"
  mv -f "$T/Golden-Goose-$id.mp4" "$R/shorts/Golden-Goose-$id.mp4"
  rm -rf "./$FR" "$T/$id-video.mp4"
  n=$((n + 1))
  log "$id done"
done

# ---------- 3. stills
log "thumbnails + community posts"
for f in "$D"/thumbnails/*.png "$D"/community-post/*.png; do
  ffmpeg -hide_banner -loglevel error -y -i "$f" -vf "format=yuv444p,$GRADE,format=rgb24" "$T/still.png"
  mv -f "$T/still.png" "$f"
done
rmdir "$T" 2>/dev/null || true
log "ALL DONE"
