#!/usr/bin/env bash
# Round-3 fixes (2026-10-05): natural (non-"sad") narration, Henry's new waistcoat, Jack's thoughts side by side and in colour,
# the hilltop egg no longer cropped, "Please subscribe!" ending. Everything on the GPU; replaces files in place.
# Run from CucuAdventures/:  bash "Stories/2 The Goose With The Golden Eggs/fix-round3.sh"
set -e
D="Stories/2 The Goose With The Golden Eggs"
R="$D/renders"
NV="$(cd ../node_modules/@remotion/compositor-win32-x64-msvc && pwd)/ffmpeg.exe"
GRADE="eq=saturation=1.28:contrast=1.06:brightness=0.015:gamma=1.02"
log() { echo "[$(date +%H:%M:%S)] $*"; }

# 1. film parts 5–9 (7:39 → end): frames on the GPU without the CSS grade, the identical ffmpeg grade, NVENC; new audio; join
log "film parts 5-9"
node ../tools/render-parts.mjs Golden-Goose "$R/Golden-Goose-4K.mp4" --4k --gpu --grade "$GRADE" --only 5,6,7,8,9 \
  --vo "$D/voiceover.json" -- "--props=$D/render-props-nograde.json" --log=error
log "film done"

# 2. Shorts 4 and 5 (their narration changed): caption slots, GPU frames, NVENC, fresh audio
T="$R/.work"
mkdir -p "$T"
for pair in "Short-4-Too-Greedy:3" "Short-5-Greatest-Treasure:4"; do
  id="${pair%%:*}"
  n="${pair##*:}"
  log "$id: caption slots"
  node ../tools/caption-slots.mjs src/goose.ts "Golden-Goose-$id" "src/GoldenGoose/caption-slots/$id.json" "{\"n\":$n}" 2>&1 | grep -v -i deprecation
  log "$id: frames + audio"
  FR="$T/frames-$id"
  rm -rf "./$FR"
  mkdir -p "$FR"
  npx remotion render src/goose.ts "Golden-Goose-$id" "$FR" --sequence --image-format=jpeg --jpeg-quality=95 --scale=2 --gl=angle --log=error
  npx remotion render src/goose.ts "Golden-Goose-$id" "$T/$id.wav" --codec=wav --log=error
  "$NV" -hide_banner -loglevel error -y -framerate 30 -i "$FR/element-%04d.jpeg" -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -b:v 0 -pix_fmt yuv420p "$T/$id-video.mp4"
  ffmpeg -hide_banner -loglevel error -y -i "$T/$id-video.mp4" -i "$T/$id.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest -movflags +faststart "$R/shorts/Golden-Goose-$id.mp4"
  rm -rf "./$FR" "$T/$id-video.mp4" "$T/$id.wav"
  log "$id done"
done
rmdir "$T" 2>/dev/null || true
log "ALL DONE"
