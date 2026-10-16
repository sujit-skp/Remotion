#!/usr/bin/env bash
# Render the Boo film part by part in 4K on the GPU, then join the parts into the final film.
# Run from CucuAdventures/:
#   bash "Stories/6 TheLittleGhost/render-all.sh" 3 4 5 6 7     render just these parts (skips parts that already exist)
#   bash "Stories/6 TheLittleGhost/render-all.sh" join            join all 11 parts + the audio into the final film
#   FORCE=1 bash ... 7                                           re-render part 7 even if it exists (after a fix)
# Background jobs stop at 2 h, so render ~4–5 parts per run (each 4K part takes ~15–25 min on the RTX 3050).
#
# Parts (film seconds, from src/Boo/timing.ts PARTS): 1 0–95.5 · 2 –196.0 · 3 –274.6 · 4 –357.1 · 5 –437.5 · 6 –527.8 ·
# 7 –671.9 · 8 –751.1 · 9 –844.1 · 10 –977.0 · 11 –1053.0
set -euo pipefail
S="Stories/6 TheLittleGhost"
R="$S/media/videos/parts"
A="$S/media/audio"
OUT="$S/media/videos/Boo the Little Ghost Who Was Afraid of the Dark-4K.mp4"
NVENC="../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
# frames per part on the film grid G[n] = round(PARTS[n] * 30) (31589 in all)
NEED=(2864 3017 2357 2476 2411 2709 4323 2376 2791 3985 2284)
mkdir -p "$R"

join() {
  for i in $(seq 1 11); do [ -f "$R/Boo-Part$i-4K.mp4" ] || { echo "missing part $i"; exit 1; }; done
  echo "== audio for the whole film (once)"
  npx remotion render src/boo.ts Boo "$A/film-audio.wav" --codec=wav
  echo "== video: trim each part to its frames, join, encode on the GPU"
  inputs=()
  filter=""
  for i in $(seq 0 10); do
    inputs+=(-i "$R/Boo-Part$((i + 1))-4K.mp4")
    filter+="[$i:v]trim=end_frame=${NEED[$i]},setpts=PTS-STARTPTS[v$i];"
  done
  filter+="$(for i in $(seq 0 10); do printf '[v%d]' "$i"; done)concat=n=11:v=1:a=0,scale=in_range=full:out_range=tv,format=yuv420p[v]"
  ffmpeg -hide_banner -loglevel error "${inputs[@]}" -filter_complex "$filter" -map "[v]" -c:v rawvideo -f avi - |
    "$NVENC" -hide_banner -loglevel error -y -f avi -i - -c:v h264_nvenc -preset p5 -rc vbr -cq 16 -b:v 0 -pix_fmt yuv420p "$R/film-video.mp4"
  echo "== mux"
  ffmpeg -hide_banner -loglevel error -y -i "$R/film-video.mp4" -i "$A/film-audio.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest "$OUT"
  rm -f "$R/film-video.mp4" "$A/film-audio.wav"
  echo "== check"
  ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames -show_entries format=duration -of compact "$OUT"
  echo "done: $OUT"
}

for p in "$@"; do
  if [ "$p" = "join" ]; then join; continue; fi
  f="$R/Boo-Part$p-4K.mp4"
  if [ -f "$f" ] && [ -z "${FORCE:-}" ]; then echo "== part $p exists, skipping"; continue; fi
  echo "== part $p"
  node ../tools/render-parts.mjs "Boo-Part$p" "$f" --4k --gpu --force
  ffprobe -v error -show_entries stream=width,height -show_entries format=duration -of compact "$f"
done
