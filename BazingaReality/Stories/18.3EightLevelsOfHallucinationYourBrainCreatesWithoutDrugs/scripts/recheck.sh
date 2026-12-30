#!/usr/bin/env bash
# After small fixes to a part that already passed gate.sh: code check → new bundle → ALL stills again (1.5 s, big sheets) → layout-qa on the
# changed ranges → join with the part before. bash recheck.sh <N> <from> <to> <new bundle> <work dir> [from:to …changed ranges]
set -u
N=$1; A=$2; Z=$3; B=$4; W=$5; shift 5; S="Stories/18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs"; R="$S/renders"
bash "$S/scripts/check.sh" > "$R/check.log" 2>&1; tail -5 "$R/check.log"
grep -q "tsc: 0 problem" "$R/check.log" && grep -q "eslint exit 0" "$R/check.log" && grep -q "sfx exit 0" "$R/check.log" || { echo "STOP: code check failed"; exit 1; }
bash "$S/scripts/gpu-free.sh" || { echo "STOP: GPU busy"; exit 1; }
npx remotion bundle src/Halluc/entry.tsx --out-dir="$B" > "$R/bundle.log" 2>&1 || { echo "STOP: bundle failed"; exit 1; }
bash "$S/scripts/stills.sh" "$B" "$A" "$Z" 1.5 "$R/stills-p$N" 0.5
rm -f "$W/b${N}_"*.jpg; python -X utf8 "$S/scripts/big-sheets.py" "$R/stills-p$N" "$W/b${N}_"
for q in "$@"; do node ../tools/layout-qa.mjs "$B" HL-QA "$R/qa${N}r" --from "${q%%:*}" --to "${q##*:}" > "$R/qa${N}r.log" 2>&1 || echo "layout-qa $q FAILED"; grep -E "events:| R1  | R4 | R5 " "$R/qa${N}r/flags.txt" | cut -c1-130; done
bash "$S/scripts/join-check.sh" "$N" "$B" "$W/join$N"; date +%T
