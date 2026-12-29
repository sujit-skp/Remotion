#!/usr/bin/env bash
# Every check of ONE part before its render (GPU, one job after another). Run from BazingaReality/:
#   bash "Stories/18.1…/scripts/gate.sh" <N> <from s> <to s> <bundleDir to create> [--no-neon]
# check.sh → neon scan → bundle → stills every 1.5 s (renders/stills-pN) → motion frames every 0.1 s (renders/motion-pN,
# mNNN.N.jpg = film time) → layout-qa at 0.25 s (renders/qaN/flags.txt). Stops at the first failure; look at the results by eye.
set -u
N=$1; A=$2; Z=$3; B=$4; S="Stories/18.2HowDifferentIQLevelsActuallyExperienceReality70To160"; R="$S/renders"
bash "$S/scripts/check.sh" > "$R/check.log" 2>&1; tail -5 "$R/check.log"
grep -q "tsc: 0 problem" "$R/check.log" && grep -q "eslint exit 0" "$R/check.log" && grep -q "sfx exit 0" "$R/check.log" || { echo "STOP: code check failed"; exit 1; }
bash "$S/scripts/gpu-free.sh" || { echo "STOP: GPU busy"; exit 1; }
[ "${5:-}" = "--no-neon" ] || { cp src/IQLevels/lib/neon-shots.json "$R/neon-before.json"; bash "$S/scripts/neon-scan.sh" "$A" "$Z" | tail -14; }
npx remotion bundle src/IQLevels/entry.tsx --out-dir="$B" > /dev/null 2>&1 || { echo "STOP: bundle failed"; exit 1; }
bash "$S/scripts/stills.sh" "$B" "$A" "$Z" 1.5 "$R/stills-p$N" 0.5
M="$R/motion-p$N"; rm -rf "$M"; mkdir -p "$M"
npx remotion render "$B" IQ-QA "$M" --sequence --image-format=jpeg --frames=0-$(python -c "print(int(($Z-$A)*10)-1)") --scale=0.2 --gl=angle --concurrency=3 \
  --props="{\"qaLayer\":\"all\",\"start\":$A,\"step\":0.1}" --log=error
python -X utf8 -c "
import sys,glob,os
for i,f in enumerate(sorted(glob.glob(sys.argv[1]+'/*.jp*g'))): os.replace(f, f'{sys.argv[1]}/m{float(sys.argv[2])+i*0.1:06.1f}.jpg')
print(len(glob.glob(sys.argv[1]+'/m*.jpg')),'motion frames')" "$M" "$A"
# layout-qa in two halves side by side (small 480x270 stills; user 2026-12-29: finish slow checks sooner). Results: qa<N>a + qa<N>b → qa<N>/flags.txt
H=$(python -c "print(round(($A+$Z)/2*4)/4)"); mkdir -p "$R/qa$N"
qa() { rm -f "$R/qa$N$1"/sheet-*.png; node ../tools/layout-qa.mjs "$B" IQ-QA "$R/qa$N$1" --from "$2" --to "$3" > "$R/qa$N$1.log" 2>&1 || echo "layout-qa $1 FAILED (see qa$N$1.log)"; }
FREE=$(powershell -NoProfile -Command "[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1024)" | tr -dc 0-9); echo "free RAM ${FREE} MB"
if [ "${FREE:-0}" -ge 3000 ]; then qa a "$A" "$H" & qa b "$H" "$Z" & wait; else qa a "$A" "$H"; qa b "$H" "$Z"; fi  # 8 GB laptop: side by side only with room
cat "$R/qa${N}a/flags.txt" "$R/qa${N}b/flags.txt" > "$R/qa$N/flags.txt"
cut -c1-150 "$R/qa$N/flags.txt"; date
