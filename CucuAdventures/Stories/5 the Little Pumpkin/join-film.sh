#!/usr/bin/env bash
# Join the 9 approved 4K parts into the final film, frame-exact, with the audio rendered once for the whole film.
# Run from CucuAdventures/:  bash "Stories/5 the Little Pumpkin/join-film.sh"
#
# Each part starts at a fractional second, so a plain concat would drift up to ~0.3 s by the end. Each part keeps exactly
# the frames that belong to the film's frame grid (G[n] = round(PARTS[n] * 30)); parts that have one extra frame from
# rounding up drop it. The parts use B-frames, so this is one GPU re-encode (NVENC, CQ 16) instead of a stream copy.
set -euo pipefail
R="Stories/5 the Little Pumpkin/media/videos/parts"
A="Stories/5 the Little Pumpkin/media/audio"
OUT="Stories/5 the Little Pumpkin/media/videos/Toby the Little Pumpkin Who Saved Halloween-4K.mp4"
NVENC="../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
NEED=(3016 2230 4387 2593 1976 3811 3502 3690 2080) # frames per part on the film grid (27285 in all)

echo "== audio for the whole film (once)"
npx remotion render src/pumpkin.ts Pumpkin "$A/film-audio.wav" --codec=wav

echo "== video: trim each part to its frames, join, encode on the GPU"
inputs=()
filter=""
for i in $(seq 0 8); do
  inputs+=(-i "$R/Pumpkin-Part$((i + 1))-4K.mp4")
  filter+="[$i:v]trim=end_frame=${NEED[$i]},setpts=PTS-STARTPTS[v$i];"
done
filter+="$(for i in $(seq 0 8); do printf '[v%d]' "$i"; done)concat=n=9:v=1:a=0,scale=in_range=full:out_range=tv,format=yuv420p[v]"
ffmpeg -hide_banner -loglevel error "${inputs[@]}" -filter_complex "$filter" -map "[v]" -c:v rawvideo -f avi - |
  "$NVENC" -hide_banner -loglevel error -y -f avi -i - -c:v h264_nvenc -preset p5 -rc vbr -cq 16 -b:v 0 -pix_fmt yuv420p "$R/film-video.mp4"

echo "== mux"
ffmpeg -hide_banner -loglevel error -y -i "$R/film-video.mp4" -i "$A/film-audio.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest "$OUT"

echo "== check"
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames -show_entries format=duration -of compact "$OUT"
echo "done: $OUT"
