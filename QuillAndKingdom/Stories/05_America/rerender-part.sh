#!/usr/bin/env bash
# Re-render part N after a fix, in a gap of render-chain.sh. Run from QuillAndKingdom/.
# Usage: bash Stories/05_America/rerender-part.sh N <stills from s> <stills to s>. Holds stills.lock (the chain waits): GPU rest →
# stills of the fix → wait for media/videos/GO<N> (a human looked; ABORT<N> or
# 15 min without GO$N = no render) → 4K --only $N --no-join → QC → rest → release.
N=$1; FROM=$2; TO=$3
V=Stories/05_America/media/videos
OUT="C:/Users/SUJITP~1/AppData/Local/Temp/claude/be8bca45ca39786f/ce202f77-4301-46f8-a9ab-5ed7bb7b3e77/scratchpad/st-p$N"
rm -f $V/GO$N $V/ABORT$N
while true; do
  while [ -f "$V/render.lock" ]; do sleep 5; done
  touch "$V/stills.lock"; sleep 1
  [ -f "$V/render.lock" ] && { rm -f "$V/stills.lock"; sleep 5; continue; }
  break
done
echo "$(date +%H:%M) part $N fix: GPU rest 2.5 min, then stills $FROM–$TO s" >> $V/chain.log
sleep 150
COMP=US-Check bash tools/stills_sheet.sh $FROM $TO "$OUT" 2 30
echo "STILLS READY"
for i in $(seq 1 90); do [ -f $V/GO$N ] || [ -f $V/ABORT$N ] && break; sleep 10; done
if [ ! -f $V/GO$N ]; then echo "$(date +%H:%M) part $N fix: not approved — no re-render" >> $V/chain.log; rm -f "$V/stills.lock" $V/ABORT$N; exit 0; fi
rm -f $V/GO$N
echo "$(date +%H:%M) part $N re-render start" >> $V/chain.log
node ../tools/render-parts.mjs US-Film $V/America-4K.mp4 --4k --only $N --no-join > $V/render4k-p$N-redo.log 2>&1
bash ../tools/qc-video.sh $V/America-Part$N-4K.mp4 public/stories/05_America/voiceover.wav $(( (N - 1) * 150 )) 4500 $V/qc$N.txt $V/qc$N.jpg --label part$N-redo --lufs -16.6 --end-ok 0 --every 3 --under 18 > /dev/null 2>&1
echo "$(date +%H:%M) part $N re-render: $(tail -1 $V/qc$N.txt) — GPU rest 2.5 min" >> $V/chain.log
sleep 150
rm -f "$V/stills.lock"
