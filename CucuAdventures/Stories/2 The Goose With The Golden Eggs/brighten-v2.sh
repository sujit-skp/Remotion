#!/usr/bin/env bash
# Brighter colour grade → "<name>-v2.mp4" next to each original (originals untouched). GPU (NVENC) encode.
#   bash "Stories/2 The Goose With The Golden Eggs/brighten-v2.sh" <video> [<video> ...]     (from CucuAdventures/, runs them in parallel)
# Silent film parts get the matching stretch of the full film's audio, so they can be reviewed with sound.
set -e
D="Stories/2 The Goose With The Golden Eggs/renders"
NV="$(cd ../node_modules/@remotion/compositor-win32-x64-msvc && pwd)/ffmpeg.exe"
GRADE="eq=saturation=1.28:contrast=1.06:brightness=0.015:gamma=1.02"
one() {
  in="$1"; out="${in%.mp4}-v2.mp4"; tmp="${out%.mp4}.video.mp4"
  ffmpeg -hide_banner -loglevel error -i "$in" -vf "$GRADE" -pix_fmt yuv420p -c:v rawvideo -an -f avi - |
    "$NV" -hide_banner -loglevel error -y -f avi -i - -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -b:v 0 -pix_fmt yuv420p "$tmp"
  if ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$in" | grep -q .; then
    ffmpeg -hide_banner -loglevel error -y -i "$tmp" -i "$in" -map 0:v -map 1:a -c copy -movflags +faststart "$out"
  else
    # a silent film part: frames from the part's file name → start time in the full film
    start=$(ffprobe -v error -show_entries format=start_time -of csv=p=0 "$in"); n=$(basename "$in" .mp4); n=${n##*-}; n=$((10#$n))
    offset=0
    for p in "$D"/parts/Golden-Goose-4K-0*.mp4; do
      [[ "$p" == *-v2* ]] && continue
      k=$(basename "$p" .mp4); k=$((10#${k##*-}))
      [ "$k" -ge "$n" ] && break
      offset=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$p" | awk -v o="$offset" '{printf "%.3f", o+$1}')
    done
    ffmpeg -hide_banner -loglevel error -y -i "$tmp" -ss "$offset" -i "$D/Golden-Goose-4K.mp4" -map 0:v -map 1:a -c copy -shortest -movflags +faststart "$out"
  fi
  rm -f "$tmp"
  echo "made $out"
}
for f in "$@"; do one "$f" & done
wait
