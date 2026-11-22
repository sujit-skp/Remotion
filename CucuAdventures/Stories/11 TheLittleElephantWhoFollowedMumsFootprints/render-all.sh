#!/bin/sh
# 4K picture in 3 parts (paper-popup engine, GPU ANGLE + NVENC), 5 min GPU rest between parts. Run from this folder.
#   sh render-all.sh          → all parts        sh render-all.sh 2   → only part 2
set -e
E=../../popup/engine; O=media/videos/parts
FROM="0 97 194"; TO="97 194 290.434"
pick() { echo $1 | cut -d' ' -f$2; }
node $E/render.mjs elephant events
for n in ${1:-1 2 3}; do
  node $E/render.mjs elephant video $O/part$n.mp4 --fps 30 --res 2 --from $(pick "$FROM" $n) --to $(pick "$TO" $n)
  echo "done part$n"
  sh parts-audio.sh $n
  if [ -z "$1" ] && [ $n -lt 3 ]; then echo "GPU rest 5 min"; sleep 300; fi
done
echo ALL-PARTS-DONE
