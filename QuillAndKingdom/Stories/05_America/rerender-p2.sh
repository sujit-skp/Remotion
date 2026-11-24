#!/usr/bin/env bash
# Re-render Part 2 (Native skin tone) in a gap of render-chain.sh: wait for render.lock to clear, hold stills.lock
# (the chain waits for it), render 4K --only 2 --no-join, QC, rest 2.5 min, release. Run from QuillAndKingdom/.
V=Stories/05_America/media/videos
while true; do
  while [ -f "$V/render.lock" ]; do sleep 10; done
  touch "$V/stills.lock"; sleep 2
  [ -f "$V/render.lock" ] && { rm -f "$V/stills.lock"; sleep 5; continue; }
  break
done
echo "$(date +%H:%M) part 2 re-render start" >> $V/chain.log
node ../tools/render-parts.mjs US-Film $V/America-4K.mp4 --4k --only 2 --no-join > $V/render4k-p2-redo.log 2>&1
bash ../tools/qc-video.sh $V/America-Part2-4K.mp4 public/stories/05_America/voiceover.wav 150 4500 $V/qc2.txt $V/qc2.jpg --label part2-redo --lufs -16.6 --end-ok 0 --every 3 --under 18 > /dev/null 2>&1
echo "$(date +%H:%M) part 2 re-render: $(tail -1 $V/qc2.txt) — GPU rest 2.5 min" >> $V/chain.log
sleep 150
rm -f "$V/stills.lock"
