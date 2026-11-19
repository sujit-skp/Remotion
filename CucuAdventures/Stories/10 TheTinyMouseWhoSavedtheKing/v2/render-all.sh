#!/bin/sh
# 4K picture in 3 parts (paper-popup engine, GPU ANGLE), then events for the mix. Run from this folder.
set -e
E=../../../popup/engine; O=media/videos/parts
node $E/render.mjs lion events
node $E/render.mjs lion video $O/part1.mp4 --fps 30 --res 2 --from 0 --to 122
node $E/render.mjs lion video $O/part2.mp4 --fps 30 --res 2 --from 122 --to 244
node $E/render.mjs lion video $O/part3.mp4 --fps 30 --res 2 --from 244 --to 364.666
echo ALL-PARTS-DONE
