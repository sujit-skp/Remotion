#!/usr/bin/env bash
# Story 17.1 (copied from Story 17): clean the Flow downloads (Gemini sparkle on stills; sparkle + "Veo" text on clips) into the story folder and
# hard-link them into public/flow/rd/ for Remotion.  Run from anywhere:  bash scripts/flow-clean.sh [<downloads dir>]
#  stills (2752x1536, 2K upscale): tools/gemini-dewm.py --size 100 --margin 205 --alpha 0.34 (mark measured 2026-12-02)
#  clips  (1920x1080, 24 fps):      frames → scripts/veo_clean.py (inpaint over the star + Veo box) → h264_nvenc cq 18 (GPU)
# Output names: media/images/flow/sceneNNN-CLEAN.png, media/videos/flow/sceneNNN-CLEAN.mp4 (originals stay in Downloads
# until the re-render is checked, then they are deleted — one copy of each file).
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"
BR="$(cd "$S/../.." && pwd)"
DL="${1:-$USERPROFILE/Downloads/DevKathaHQ/17.1HowToActuallyResetYourDopamineIn2027}"
IMG="$S/media/images/flow"; VID="$S/media/videos/flow"; PUB="$BR/public/flow/rd"
TMP="${TEMP:-/tmp}/rd-flow-clean"
# the system ffmpeg cannot open h264_nvenc on this laptop; Remotion's bundled ffmpeg can (same as the GPU renders)
RFF="$BR/../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
mkdir -p "$IMG" "$VID" "$PUB" "$TMP"
shopt -s nullglob
for f in "$DL"/scene[0-9][0-9][0-9]__*.png "$DL"/scene[0-9][0-9][0-9]__*.jpg; do
  n=$(basename "$f" | sed -E 's/^(scene[0-9]{3})__.*/\1/')
  out="$IMG/$n-CLEAN.png"
  [ -f "$out" ] && continue
  rm -rf "$TMP/s"; mkdir -p "$TMP/s"
  python -X utf8 "$BR/../tools/gemini-dewm.py" "$f" --out "$TMP/s" --size 100 --margin 205 --alpha 0.34 >/dev/null
  mv "$TMP/s/$(basename "$f")" "$out" 2>/dev/null || python -X utf8 -c "from PIL import Image; Image.open(r'$TMP/s/$(basename "$f")').save(r'$out')"
  # (Story 16 ran scripts/ai_badge.py here; Story 17 stills are 2720x1530 with no AI pill, and the repair smudged the corner)
  ln -f "$out" "$PUB/$n.png"
  echo "still  $n -> $out"
done
for f in "$DL"/scene[0-9][0-9][0-9]-video__*.mp4; do
  n=$(basename "$f" | sed -E 's/^(scene[0-9]{3})-video__.*/\1/')
  out="$VID/$n-CLEAN.mp4"
  [ -s "$out" ] && continue
  rm -rf "$TMP/v"; mkdir -p "$TMP/v/in" "$TMP/v/out"
  fps=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$f")
  ffmpeg -loglevel error -y -i "$f" "$TMP/v/in/%05d.png"
  python -X utf8 "$S/scripts/veo_clean.py" "$TMP/v/in" "$TMP/v/out"
  "$RFF" -loglevel error -y -framerate "$fps" -i "$TMP/v/out/%05d.png" -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -pix_fmt yuv420p -an "$out"
  ln -f "$out" "$PUB/$n-clip.mp4"
  echo "clip   $n -> $out ($(ls "$TMP/v/out" | wc -l) frames)"
done
rm -rf "$TMP"
