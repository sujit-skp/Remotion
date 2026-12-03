#!/usr/bin/env bash
# 2.5D (kit3d) version of Story 18, one part in 4K on the GPU path (root CLAUDE.md: never x264/CPU):
# Chrome draws JPEG frames (--gl=angle, --scale=2, 3 workers) -> NVENC (p4, VBR cq 18, spatial AQ) -> + the 2.5D mix slice -> QC.
#   bash render-3d-part.sh <1|2|3>   (run from this story folder; part 1 = 0-118 s, part 2 = 118-227.2 s, part 3 = 227.2 s-end)
set -u
N=$1
# each part is its own composition starting at frame 0; START = its film time (s) for the mix slice + QC
case $N in
  1) COMP=Seat3D-Part1; FROM=0; TO=3539; START=0 ;;
  2) COMP=Seat3D-Part2; FROM=0; TO=3275; START=118 ;;
  3) COMP=Seat3D-Part3; FROM=0; TO=${P3_LAST:?set P3_LAST = last frame of Seat3D-Part3}; START=227.2 ;;
  *) echo "part 1, 2 or 3"; exit 1 ;;
esac
END_OK=0; [ "$N" = 3 ] && END_OK=7
ST="$(pwd)"; CA="$ST/../.."; ROOT="$CA/.."
OUTD="$ST/media/videos/3d"; mkdir -p "$OUTD" "$ST/media/videos/qc"
OUT="$OUTD/SeatForMouse-3D-Part$N-4K.mp4"
TMP="${TMPDIR:-/tmp}/s3d-p$N"; rm -rf "$TMP"; mkdir -p "$TMP"
NV="$ROOT/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
say() { echo "$(date +%H:%M:%S) $*" | tee -a "$ST/render-times.txt"; }
powershell -NoProfile -Command "Add-Type -Name P -Namespace W -MemberDefinition '[DllImport(\"kernel32.dll\")] public static extern uint SetThreadExecutionState(uint f);'; [W.P]::SetThreadExecutionState(0x80000001) | Out-Null; Start-Sleep -Seconds 5400" > /dev/null 2>&1 &
KA=$!
cd "$CA"
say "3D part$N start (frames $FROM-$TO)"
npx remotion bundle src/seat3d.ts --out-dir="$TMP/bundle" > "$TMP/bundle.log" 2>&1 || { say "bundle FAILED"; kill $KA; exit 1; }
npx remotion render "$TMP/bundle" $COMP "$TMP/frames" --frames=$FROM-$TO --sequence --image-format=jpeg --jpeg-quality=95 --scale=2 --gl=angle --concurrency=3 > "$TMP/video.log" 2>&1 || { say "frame render FAILED ($TMP/video.log)"; kill $KA; exit 1; }
FIRST=$(ls "$TMP/frames" | grep '\.jpeg$' | sort -V | head -1)
PRE=$(echo "$FIRST" | sed -E 's/[0-9]+\.jpeg$//'); NUM=$(echo "$FIRST" | sed -E 's/^.*[^0-9]([0-9]+)\.jpeg$/\1/; s/^([0-9]+)\.jpeg$/\1/')
say "frames done ($(ls "$TMP/frames" | grep -c '\.jpeg$')); NVENC"
"$NV" -hide_banner -loglevel error -y -framerate 30 -start_number $((10#$NUM)) -i "$TMP/frames/$PRE%0${#NUM}d.jpeg" -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -spatial-aq 1 -b:v 0 -pix_fmt yuv420p "$TMP/video.mp4" || { say "NVENC FAILED"; kill $KA; exit 1; }
rm -rf "$TMP/frames"
cd "$ST"
A=media/audio/film3d-mix.m4a
[ -f $A ] && [ $A -nt media/audio/film3d-mix.wav ] || ffmpeg -v error -y -i media/audio/film3d-mix.wav -af "loudnorm=I=-14:TP=-2.0:LRA=11" -ar 48000 -c:a aac -b:a 192k $A
ffmpeg -v error -y -i "$TMP/video.mp4" -ss $START -t $(awk "BEGIN{print ($TO-$FROM+1)/30}") -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$OUT" || { say "mux FAILED"; kill $KA; exit 1; }
rm -rf "$TMP"
say "3D part$N video done -> $OUT; QC"
bash ../../../tools/qc-video.sh "$OUT" media/audio/film-voice.wav $START $((TO-FROM+1)) media/videos/qc/qc3d-$N.txt media/videos/qc/qc3d-$N-sheet.jpg --label "3D part$N" --lufs -14 --end-ok $END_OK --every 3 | tee -a render-times.txt
kill $KA 2>/dev/null
say "3D part$N DONE"
