#!/usr/bin/env bash
# 2.5D film: join the three 4K parts (video only, via MPEG-TS — the concat demuxer on MP4 dropped frames in Story 12) and
# lay the whole-film mix over it ONCE (loudness -14 LUFS over the whole film, so the joins have no level steps), then QC.
#   bash join-3d.sh      (from this story folder, after render-3d-part.sh 1, 2 and 3)
set -u
ST="$(pwd)"; D="$ST/media/videos/3d"; TMP="${TMPDIR:-/tmp}/s3d-join"; rm -rf "$TMP"; mkdir -p "$TMP"
OUT="$ST/media/videos/SeatForMouse-4K.mp4"
say() { echo "$(date +%H:%M:%S) $*" | tee -a "$ST/render-times.txt"; }
for n in 1 2 3; do
  [ -f "$D/SeatForMouse-3D-Part$n-4K.mp4" ] || { say "join: part $n missing"; exit 1; }
  ffmpeg -v error -y -i "$D/SeatForMouse-3D-Part$n-4K.mp4" -map 0:v -c copy -bsf:v h264_mp4toannexb -f mpegts "$TMP/p$n.ts" || exit 1
done
ffmpeg -v error -y -i "concat:$TMP/p1.ts|$TMP/p2.ts|$TMP/p3.ts" -c copy "$TMP/video.mp4" || exit 1
ffmpeg -v error -y -i media/audio/film3d-mix.wav -af "loudnorm=I=-14:TP=-2.0:LRA=11" -ar 48000 -c:a aac -b:a 192k "$TMP/audio.m4a" || exit 1
ffmpeg -v error -y -i "$TMP/video.mp4" -i "$TMP/audio.m4a" -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart "$OUT" || exit 1
rm -rf "$TMP"
say "3D film joined -> $OUT; QC"
bash ../../../tools/qc-video.sh "$OUT" media/audio/film-voice.wav 0 9356 media/videos/qc/qcfilm.txt media/videos/qc/qcfilm-sheet.jpg --label "3D film" --lufs -14 --end-ok 7 --every 3 | tee -a render-times.txt
