#!/usr/bin/env bash
# Join 001 Cuba: the 17 rendered video parts (no re-encode, joined through MPEG-TS — the mp4 concat demuxer dropped frames
# on Bazinga Story 12) + the film audio rendered in 10-minute WAV chunks (root rule "full audio in chunks"). 18000 frames at
# 30 fps = exactly 600 s = 28,800,000 samples at 48 kHz, so the PCM chunks join without a gap. Then the whole-film QC.
# Run from QuillAndKingdom/:  bash Stories/001_WhyUsaAttackedCuba/join.sh
set -euo pipefail
V=Stories/001_WhyUsaAttackedCuba/media/videos
P="$V/parts"
OUT="$V/Cuba-4K.mp4"
N=17
TOTAL=72120   # FILM_SECONDS 2404 × 30
VOICE=public/stories/001_WhyUsaAttackedCuba/voiceover.wav
for n in $(seq -w 1 $N); do [ -f "$P/Cuba-4K-$n.mp4" ] || { echo "missing part $n"; exit 1; }; done
[ -f "$V/render.lock" ] && { echo "a render is running (render.lock) — join later"; exit 1; }
# one render at a time on this machine: wait for 002 Canada's part to finish
while [ -f Stories/002_AmericaTriedToTakeCanada/media/videos/render.lock ]; do sleep 5; done
touch "$V/render.lock"
rm -f "$P"/audio-chunk-*.wav "$P"/part-*.ts
i=0
for ((a = 0; a < TOTAL; a += 18000)); do
  b=$((a + 17999)); ((b >= TOTAL)) && b=$((TOTAL - 1))
  f=$(printf "%s/audio-chunk-%02d.wav" "$P" "$i")
  echo "$(date '+%H:%M:%S') audio chunk $i: frames $a-$b"
  npx remotion render src/index.ts CU-Film "$f" --codec=wav --frames=$a-$b --gl=angle 2>&1 | grep -iE "error|\+ " || true
  [ -f "$f" ] || { echo "audio chunk $i failed"; rm -f "$V/render.lock"; exit 1; }
  # Remotion adds 16 empty samples at the end of a WAV chunk = a click in mid-word at the seam (found 2026-12-29 at 10:00)
  ffmpeg -y -loglevel error -i "$f" -af "atrim=end_sample=$(((b - a + 1) * 1600))" -c:a pcm_s16le "$f.trim.wav" && mv -f "$f.trim.wav" "$f"
  i=$((i + 1))
done
(cd "$P" && ls audio-chunk-*.wav) | sed "s#^#file '#; s#\$#'#" > "$P/audio-list.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$P/audio-list.txt" -c copy "$P/Cuba-4K-audio.wav"
echo "$(date '+%H:%M:%S') parts → MPEG-TS"
ts=""
for n in $(seq -w 1 $N); do
  ffmpeg -y -loglevel error -i "$P/Cuba-4K-$n.mp4" -map 0:v -c copy -bsf:v h264_mp4toannexb -f mpegts "$P/part-$n.ts"
  ts="$ts|$P/part-$n.ts"
done
echo "$(date '+%H:%M:%S') muxing → $OUT"
ffmpeg -y -loglevel error -i "concat:${ts#|}" -i "$P/Cuba-4K-audio.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k \
  -movflags +faststart -shortest "$OUT"
rm -f "$P"/audio-chunk-*.wav "$P/audio-list.txt" "$P/Cuba-4K-audio.wav" "$P"/part-*.ts
rm -f "$V/render.lock"
ls -la "$OUT"
echo "$(date '+%H:%M:%S') JOIN DONE — film QC"
bash ../tools/qc-video.sh "$OUT" "$VOICE" 0 $TOTAL "$V/qc-film.txt" "$V/qc-film.jpg" --label film --lufs -16.6 --end-ok 6 --every 3 --under 18 > /dev/null 2>&1
tail -1 "$V/qc-film.txt"
