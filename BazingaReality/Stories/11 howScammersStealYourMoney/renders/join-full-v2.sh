#!/usr/bin/env bash
# Story 11 v2 (neon): join the eleven 4K parts into the full film with one continuous audio track (run from BazingaReality/).
# Audio rendered in 3 chunks of ~10–11 min (CLAUDE.md: long films in chunks; edges at part boundaries, which sit in pauses),
# concatenated losslessly, then muxed. The picture's last 2 s fade to black inside Part 11; the audio fades with it here.
set -e
S="Stories/11 howScammersStealYourMoney"
V="$S/mediav2"
P="$V"
A="$S/mediav2/audio-tmp"
OUT="$V/How Scammers Steal Your Money v2 - FULL-4K.mp4"
mkdir -p "$A"
# chunk edges = cumulative frame counts of the part files (after parts 4 and 8)
frames() { ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 "$P/part$1-v2-4K.mp4" | tr -cd 0-9; }
E1=0; for i in 01 02 03 04; do E1=$((E1 + $(frames $i))); done
E2=$E1; for i in 05 06 07 08; do E2=$((E2 + $(frames $i))); done
E3=$E2; for i in 09 10 11; do E3=$((E3 + $(frames $i))); done
EDGES=(0 $E1 $E2 $E3)
echo "edges: ${EDGES[*]}"
rm -f "$A"/audio-chunk-*.wav
for k in 0 1 2; do
  a=${EDGES[$k]}; b=$(( ${EDGES[$((k+1))]} - 1 ))
  [ $k -eq 2 ] && b=""   # last chunk: to the end of SC-Full
  echo "audio chunk $k: frames $a-$b"
  npx remotion render src/ScamV2/part1/entry.tsx SCV2-Full "$A/audio-chunk-$k.wav" --codec=wav --frames=$a-$b
done
( cd "$A" && for k in 0 1 2; do echo "file 'audio-chunk-$k.wav'"; done > chunks.txt && ffmpeg -y -v error -f concat -safe 0 -i chunks.txt -c copy full-audio.wav )
( cd "$P" && for i in 01 02 03 04 05 06 07 08 09 10 11; do echo "file 'part$i-v2-4K.mp4'"; done > list.txt )
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -y -v error -f concat -safe 0 -i "$P/list.txt" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -f "$P/list.txt" "$A/chunks.txt" "$A"/audio-chunk-*.wav "$A/full-audio.wav"
echo "done: $OUT"
rmdir "$A" 2>/dev/null || true
