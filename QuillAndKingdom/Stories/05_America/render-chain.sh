#!/usr/bin/env bash
# Overnight 4K chain for 05 America (user, 2026-11-24: "after each rendering part give gpu rest for 2.5 minutes").
# Parts are straight 150-s cuts (render-parts.mjs without --vo): part N = 150·(N−1) … 150·N s; 25 parts for 61:46.
# For each part N = 1..25: wait until N is listed in media/videos/ready.txt (shots written + dense stills checked),
# wait while a stills check holds the GPU (media/videos/stills.lock), hold render.lock, render 4K (--no-join),
# QC with tools/qc-video.sh (log only — a FAIL is noted for a human, the chain goes on), drop the lock, rest 150 s.
# After part 25: join.sh (audio in 10-min chunks) → whole-film QC. `touch media/videos/STOP` stops between parts.
# Run from QuillAndKingdom/:  bash Stories/05_America/render-chain.sh [first part] >> Stories/05_America/media/videos/chain.log 2>&1
set -uo pipefail
S=Stories/05_America
V=$S/media/videos
OUT=$V/America-4K.mp4
VOICE=public/stories/05_America/voiceover.wav
N=25
FIRST=${1:-1}
mkdir -p "$V"; touch "$V/ready.txt"
TOTAL=$(npx remotion compositions src/index.ts 2>/dev/null | awk '$1=="US-Film"{print $4}')
[ -n "$TOTAL" ] || TOTAL=111180  # 3706 s × 30 (the lookup can come back empty)
echo "$(date +%H:%M) chain start: parts $FIRST..$N, film frames $TOTAL"
for n in $(seq "$FIRST" $N); do
  until grep -qx "$n" "$V/ready.txt"; do
    [ -f "$V/STOP" ] && { rm -f "$V/STOP"; echo "$(date +%H:%M) STOP — not starting part $n"; exit 0; }
    sleep 30
  done
  while [ -f "$V/stills.lock" ]; do sleep 10; done
  touch "$V/render.lock"; sleep 2
  while [ -f "$V/stills.lock" ]; do rm -f "$V/render.lock"; sleep 15; touch "$V/render.lock"; sleep 2; done
  log="$V/render4k-p$n.log"
  t0=$(date +%s)
  echo "$(date +%H:%M) part $n: render start"
  node ../tools/render-parts.mjs US-Film "$OUT" --4k --only "$n" --no-join > "$log" 2>&1
  prev="$V/America-Part$n-4K.mp4"
  if ! grep -q "Part $n complete" "$log"; then rm -f "$V/render.lock"; echo "$(date +%H:%M) part $n: RENDER FAILED (see $log)"; exit 1; fi
  s0=$(( (n - 1) * 4500 )); e0=$(( n * 4500 )); (( e0 > TOTAL )) && e0=$TOTAL
  endok=0; [ "$n" = "$N" ] && endok=6
  bash ../tools/qc-video.sh "$prev" "$VOICE" $(( (n - 1) * 150 )) $(( e0 - s0 )) "$V/qc$n.txt" "$V/qc$n.jpg" --label "part$n" --lufs -16.6 --end-ok $endok --every 3 --under 18 > /dev/null 2>&1
  rm -f "$V/render.lock"
  echo "$(date +%H:%M) part $n: rendered in $(( ($(date +%s) - t0) / 60 )) min — $(tail -1 "$V/qc$n.txt")"
  if [ "$n" != "$N" ]; then
    echo "$(date +%H:%M) part $n: GPU rest 2.5 min"; sleep 150
    [ -f "$V/STOP" ] && { rm -f "$V/STOP"; echo "$(date +%H:%M) STOP — stopping after part $n"; exit 0; }
  fi
done
echo "$(date +%H:%M) all parts rendered — GPU rest 2.5 min, then join"; sleep 150
touch "$V/render.lock"
bash $S/join.sh
bash ../tools/qc-video.sh "$OUT" "$VOICE" 0 "$TOTAL" "$V/qc-film.txt" "$V/qc-film.jpg" --label film --lufs -16.6 --end-ok 6 --every 60 --under 18 > /dev/null 2>&1
rm -f "$V/render.lock"
echo "$(date +%H:%M) FILM DONE — $(tail -1 "$V/qc-film.txt")"
