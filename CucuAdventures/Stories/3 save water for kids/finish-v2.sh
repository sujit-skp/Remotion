#!/usr/bin/env bash
# Round-2 fixes (2026-10-06): render everything after the approved Part1-review. GPU or CPU is picked per machine.
# Run from CucuAdventures/ (detached so it isn't capped):
#   nohup bash "Stories/3 save water for kids/finish-v2.sh" > "Stories/3 save water for kids/finish-v2-log.txt" 2>&1 &
set -e
D="Stories/3 save water for kids"
R="$D/renders"
log() { echo "[$(date +%H:%M:%S)] $*"; }
# 1. the approved part 1 (Part1-review.mp4, with readable name tags) becomes film part 1 (video only, same encoder settings)
ffmpeg -hide_banner -loglevel error -y -i "$R/Part1-review.mp4" -an -c:v copy "$R/parts/Last-Drop-4K-01.mp4"
log "part 1 taken from Part1-review.mp4"
# 2. film parts 2–14 (the new voiceover shifts every part), then the audio and the join
bash "$D/render-all.sh" film --only 2,3,4,5,6,7,8,9,10,11,12,13,14
# 3. the 5 Shorts (caption slots + 4K), 4. thumbnails 8K, community posts, Pinterest pins
bash "$D/render-all.sh" shorts
bash "$D/render-all.sh" stills
log "FINISH-V2 DONE"
