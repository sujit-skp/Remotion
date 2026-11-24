#!/usr/bin/env bash
# Join 05 America: concatenate the 25 rendered video parts (no re-encode) and mux the film audio, rendered in 10-minute WAV
# chunks (root rule "full audio in chunks": one 43-min audio render swaps on 8 GB RAM). 18000 frames at 30 fps = exactly
# 600 s = 28,800,000 samples at 48 kHz, so the PCM chunks join without a gap. Run from QuillAndKingdom/.
set -euo pipefail
V=Stories/05_America/media/videos
P="$V/parts"
OUT="$V/America-4K.mp4"
N=25
TOTAL=$(npx remotion compositions src/index.ts 2>/dev/null | awk '$1=="US-Film"{print $4}')
[ -n "$TOTAL" ] || TOTAL=111180  # 3706 s × 30 (the lookup can come back empty)
echo "film frames: $TOTAL"
for n in $(seq -w 1 $N); do [ -f "$P/America-4K-$n.mp4" ] || { echo "missing part $n"; exit 1; }; done
rm -f "$P"/audio-chunk-*.wav
i=0
for ((a = 0; a < TOTAL; a += 18000)); do
  b=$((a + 17999)); ((b >= TOTAL)) && b=$((TOTAL - 1))
  f=$(printf "%s/audio-chunk-%02d.wav" "$P" "$i")
  echo "$(date '+%H:%M:%S') audio chunk $i: frames $a-$b"
  npx remotion render src/index.ts US-Film "$f" --codec=wav --frames=$a-$b 2>&1 | grep -iE "error|\+ " || true
  [ -f "$f" ] || { echo "audio chunk $i failed"; exit 1; }
  i=$((i + 1))
done
(cd "$P" && ls audio-chunk-*.wav) | sed "s#^#file '#; s#\$#'#" > "$P/audio-list.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$P/audio-list.txt" -c copy "$P/America-4K-audio.wav"
for n in $(seq -w 1 $N); do echo "file 'America-4K-$n.mp4'"; done > "$P/video-list.txt"
echo "$(date '+%H:%M:%S') muxing → $OUT"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$P/video-list.txt" -i "$P/America-4K-audio.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest "$OUT"
rm -f "$P"/audio-chunk-*.wav "$P/audio-list.txt" "$P/video-list.txt" "$P/America-4K-audio.wav"
ls -la "$OUT"
echo "$(date '+%H:%M:%S') JOIN DONE"
