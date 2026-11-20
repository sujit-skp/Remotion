#!/usr/bin/env bash
# Runs beside render-rest.sh without Claude: mix check for every part as its QC line appears, then the whole-film QC
# after "FILM DONE". Log: media/videos/auto-qc.log. Run from QuillAndKingdom/:  bash Stories/04_India/auto-qc.sh <first part>
set -uo pipefail
V=Stories/04_India/media/videos
VO=public/stories/04_India/voiceover.wav
L="$V/auto-qc.log"
mix() { py -3.11 -I tools/mixcheck.py "$1" "$VO" "$2" 2>&1 | grep -E "under voice|loudest|in gaps" | tr '\n' ' '; }
for n in $(seq "${1:-6}" 18); do
  until grep -qE "part $n: QC|FAIL|STOP|not continuing" "$V/render-rest.log"; do sleep 60; done
  grep -qE "part $n: QC ok" "$V/render-rest.log" || { echo "$(date +%H:%M) chain stopped before part $n passed — see render-rest.log" >> "$L"; exit 1; }
  echo "$(date +%H:%M) part $n mix: $(mix "$V/India-Part$n-4K.mp4" $(( (n - 1) * 150 )))" >> "$L"
done
until grep -qE "FILM DONE|FAIL" "$V/render-rest.log"; do sleep 60; done
F="$V/India-4K.mp4"
[ -f "$F" ] || { echo "$(date +%H:%M) no joined film — see render-rest.log" >> "$L"; exit 1; }
{
  echo "$(date +%H:%M) == WHOLE FILM QC: $F"
  bash tools/qc_part.sh "$F" "$V/qc-film-first.jpg"
  ffmpeg -v error -y -i "$F" -vf "fps=1/60,scale=480:-2,tile=6x8:padding=4" -frames:v 1 "$V/qc-film.jpg" && echo "sheet (1 frame/min): $V/qc-film.jpg"
  echo "film mix: $(mix "$F" 0)"
  echo "$(date +%H:%M) WHOLE FILM QC DONE"
} >> "$L" 2>&1
