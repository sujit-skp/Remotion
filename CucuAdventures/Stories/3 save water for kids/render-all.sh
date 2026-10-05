#!/usr/bin/env bash
# The Last Drop — every deliverable, on the GPU when this machine has NVENC (else the CPU): film in 4K (parts), 5 Shorts in 4K with caption placement,
# 8K PNG thumbnails, 2160×2160 community posts, 3 Pinterest pins (1000×1500). Replaces files in place.
# Run from CucuAdventures/:  bash "Stories/3 save water for kids/render-all.sh" [film|shorts|stills] [--only 2,5]
#   (no argument = everything; background jobs stop at 2 h, so run "film --only …" in batches if needed — finished parts are kept)
set -e
D="Stories/3 save water for kids"
R="$D/renders"
NV="$(cd ../node_modules/@remotion/compositor-win32-x64-msvc && pwd)/ffmpeg.exe"
log() { echo "[$(date +%H:%M:%S)] $*"; }
# GPU or CPU, per machine: NVENC available (NVIDIA GPU) → GPU frames + NVENC; otherwise the CPU (x264)
if "$NV" -hide_banner -loglevel error -i ../tools/nvenc-probe.jpg -c:v h264_nvenc -f null - 2>/dev/null; then GPU=1; else GPU=0; fi
log "render path: $([ $GPU = 1 ] && echo GPU || echo CPU)"
what="${1:-all}"
shift || true
mkdir -p "$R/shorts" "$D/thumbnails" "$D/community-post"

if [ "$what" = all ] || [ "$what" = film ]; then
  log "film"
  node ../tools/render-parts.mjs Last-Drop "$R/Last-Drop-4K.mp4" --4k --vo "$D/voiceover.json" "$@" -- --log=error
  log "film done"
fi

if [ "$what" = all ] || [ "$what" = shorts ]; then
  T="$R/.work"
  mkdir -p "$T"
  n=0
  for id in Short-1-No-Water Short-2-Meet-Wally Short-3-Bath-Monster Short-4-Toothbrush-Race Short-5-Water-Challenge; do
    log "$id: caption slots"
    node ../tools/caption-slots.mjs src/lastdrop.ts "Last-Drop-$id" "src/LastDrop/caption-slots/$id.json" "{\"n\":$n}" 2>&1 | grep -v -i deprecation || true
    if [ $GPU = 0 ]; then
      log "$id: CPU render"
      npx remotion render src/lastdrop.ts "Last-Drop-$id" "$R/shorts/Last-Drop-$id.mp4" --scale=2 --crf=14 --x264-preset=medium --color-space=bt709 --audio-bitrate=320k --log=error
      log "$id done"
      n=$((n + 1))
      continue
    fi
    log "$id: frames + audio"
    FR="$T/frames-$id"
    rm -rf "./$FR"
    mkdir -p "$FR"
    npx remotion render src/lastdrop.ts "Last-Drop-$id" "$FR" --sequence --image-format=jpeg --jpeg-quality=95 --scale=2 --gl=angle --log=error
    npx remotion render src/lastdrop.ts "Last-Drop-$id" "$T/$id.wav" --codec=wav --log=error
    "$NV" -hide_banner -loglevel error -y -framerate 30 -i "$FR/element-%04d.jpeg" -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -b:v 0 -pix_fmt yuv420p "$T/$id-video.mp4"
    ffmpeg -hide_banner -loglevel error -y -i "$T/$id-video.mp4" -i "$T/$id.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest -movflags +faststart "$R/shorts/Last-Drop-$id.mp4"
    rm -rf "./$FR" "$T/$id-video.mp4" "$T/$id.wav"
    log "$id done"
    n=$((n + 1))
  done
  rmdir "$T" 2>/dev/null || true
fi

if [ "$what" = all ] || [ "$what" = stills ]; then
  for n in 1 2 3 4 5; do
    for o in H V; do
      npx remotion still src/lastdrop.ts "Last-Drop-Thumb$n-$o" "$D/thumbnails/Thumb$n-$o-8K.png" --scale=4 --frame=15 --log=error
    done
  done
  for n in 1 2 3 4; do
    npx remotion still src/lastdrop.ts "Last-Drop-Post$n" "$D/community-post/post$n.png" --scale=2 --frame=15 --log=error
  done
  mkdir -p "$D/pinterest-pin"
  for n in 1 2 3; do
    npx remotion still src/lastdrop.ts "Last-Drop-Pin$n" "$D/pinterest-pin/pin$n.png" --frame=15 --log=error
  done
  log "stills done"
fi
log "ALL DONE ($what)"
