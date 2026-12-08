#!/bin/sh
# 4K picture in 3 parts (WebCodecs GPU H.264 inside Chrome = render.mjs wcvideo).
#   sh render-all.sh          -> all parts        sh render-all.sh 2   -> only part 2
set -e
E=../../popup/engine; O=media/videos/parts; mkdir -p $O
FROM="0 100 200"; TO="100 200 301.13"
pick() { echo $1 | cut -d' ' -f$2; }
node $E/render.mjs pock events
for n in ${1:-1 2 3}; do
  s=$(date +%s); echo "4K part$n  start $(date +%H:%M:%S)" >> render-times.txt
  node $E/render.mjs pock wcvideo $O/part$n.mp4 --fps 30 --res 2 --mbps 60 --from $(pick "$FROM" $n) --to $(pick "$TO" $n)
  echo "4K part$n  render done $(date +%H:%M:%S)  ($(( $(date +%s) - s )) s)" >> render-times.txt
  echo "done part$n"
  sh parts-audio.sh $n
  bash qc-part.sh $n | tee -a render-times.txt || true
done
echo ALL-PARTS-DONE
