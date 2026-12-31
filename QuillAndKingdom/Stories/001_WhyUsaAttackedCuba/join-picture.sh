#!/usr/bin/env bash
# Rejoin 001 Cuba after a PICTURE-ONLY fix in some parts: joins the 17 video parts (MPEG-TS, no re-encode) and keeps the
# soundtrack of the finished film as it is (no audio render). Use join.sh instead when any sound, music or timing changed.
# Run from QuillAndKingdom/:  bash Stories/001_WhyUsaAttackedCuba/join-picture.sh   → media/videos/Cuba-4K.mp4 + film QC
set -euo pipefail
V=Stories/001_WhyUsaAttackedCuba/media/videos; P="$V/parts"; OUT="$V/Cuba-4K.mp4"
FILM="$V/Why America Can't Leave Cuba Alone.mp4"
VOICE=public/stories/001_WhyUsaAttackedCuba/voiceover.wav
[ -f "$FILM" ] || { echo "no finished film to take the soundtrack from"; exit 1; }
[ -f "$V/render.lock" ] && { echo "a render is running (render.lock) — join later"; exit 1; }
for n in $(seq -w 1 17); do [ -f "$P/Cuba-4K-$n.mp4" ] || { echo "missing part $n"; exit 1; }; done
touch "$V/render.lock"; trap 'rm -f "$V/render.lock" "$P"/part-*.ts' EXIT
ts=""
for n in $(seq -w 1 17); do
  ffmpeg -y -loglevel error -i "$P/Cuba-4K-$n.mp4" -map 0:v -c copy -bsf:v h264_mp4toannexb -f mpegts "$P/part-$n.ts"
  ts="$ts|$P/part-$n.ts"
done
ffmpeg -y -loglevel error -i "concat:${ts#|}" -i "$FILM" -map 0:v -map 1:a -c copy -movflags +faststart "$OUT"
rm -f "$P"/part-*.ts
echo "$(date '+%H:%M:%S') JOIN DONE — film QC"
bash ../tools/qc-video.sh "$OUT" "$VOICE" 0 72120 "$V/qc-film.txt" "$V/qc-film.jpg" --label film --lufs -16.6 --end-ok 6 --every 3 --under 18 > /dev/null 2>&1
tail -1 "$V/qc-film.txt"
