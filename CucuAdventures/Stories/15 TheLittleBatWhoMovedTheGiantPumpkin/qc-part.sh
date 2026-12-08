#!/usr/bin/env bash
# QC a part or the joined film with the shared tools/qc-video.sh. Run from this folder.
#   bash qc-part.sh <1|2|3|film>   -> media/videos/qc/qc<n>.txt + qc<n>-sheet.jpg; PASS/FAIL line in qc/summary.txt
set -uo pipefail
n="$1"; Q=media/videos/qc; mkdir -p $Q; FROM=(0 0 100 200); FR=(0 3000 3000 3034)
if [ "$n" = film ]; then in=media/videos/LittleBatGiantPumpkin-4K.mp4; start=0; want=9034; endok=7
else in=media/videos/parts/part$n.mp4; start=${FROM[$n]}; want=${FR[$n]}; endok=$([ "$n" = 3 ] && echo 7 || echo 0); fi
bash ../../../tools/qc-video.sh "$in" media/audio/film-voice.wav $start $want $Q/qc$n.txt $Q/qc$n-sheet.jpg --label "$n" --lufs -14 --end-ok $endok --every 3 | tee -a $Q/summary.txt
