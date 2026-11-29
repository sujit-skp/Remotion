#!/bin/sh
# 4K picture in 3 parts (paper-popup engine; WebCodecs GPU H.264 inside Chrome = render.mjs wcvideo, 2026-11-23 — ~1.4x faster
# than the screenshot+NVENC path, same quality; the old path is `video`). One part after another, no rest (user 2026-11-23);
# sound + QC after each; start/end/seconds of every part go to render-times.txt. Run from this folder.
#   sh render-all.sh          → all parts        sh render-all.sh 2   → only part 2
# Render a part in 4K only after its 720p copy (preview.sh <n>) passed the check.
set -e
E=../../popup/engine; O=media/videos/parts; mkdir -p $O
FROM="0 120 240"; TO="120 240 354.86"
pick() { echo $1 | cut -d' ' -f$2; }
node $E/render.mjs buffalo events
for n in ${1:-1 2 3}; do
  s=$(date +%s); echo "4K part$n  start $(date +%H:%M:%S)" >> render-times.txt
  node $E/render.mjs buffalo wcvideo $O/part$n.mp4 --fps 30 --res 2 --mbps 60 --from $(pick "$FROM" $n) --to $(pick "$TO" $n)
  echo "4K part$n  render done $(date +%H:%M:%S)  ($(( $(date +%s) - s )) s)" >> render-times.txt
  echo "done part$n"
  sh parts-audio.sh $n
  bash qc-part.sh $n | tee -a render-times.txt || true
done
echo ALL-PARTS-DONE
