#!/usr/bin/env bash
# 1.1 Norway, the pattern for the next films: GATE, then render + QC part N, then (QC = PASS) 2 minutes of GPU rest and the contact sheets of part N+1.
# Usage (from QuillAndKingdom/): bash tools/norway_next.sh <N>      GATE_ONLY=1 … = only the gate, no render
# The gate (user, 2027-01-02: "we should not make these mistakes in future, strict rule") refuses to render part N while
#   - a word cue or a type is wrong,
#   - a photo shows a border of its scan (tools/photo_edges.py; a photo you have LOOKED at and that is fine goes into PHOTO_OK),
#   - LayoutGuard finds a text that is covered by the chapter card (COVER), outside its box (SPILL) or cut by the frame (EDGE) in part N.
set -uo pipefail
cd "$(dirname "$0")/.."; n="${1:?part number}"; S=Stories/1.1NaziOccupiedNorway; V=$S/media/videos; Q="$TEMP/noq"; export QK_ENTRY=src/stories/norway/entry.tsx
# looked at, fine: paper, white sky, dark mount = arrival … shetlandstone. Real faults that the user left in this film: haakon1945, quisling_radio
PHOTO_OK=arrival,londonnews_diary,telegram9april,wickstrom_press,shetlandstone,haakon1945,quisling_radio
[ -f "$V/render.lock" ] && { echo "a render is running"; exit 1; }
bash tools/norway_check.sh || { echo "GATE: cues or types are wrong, not rendering"; exit 1; }
python -X utf8 tools/photo_edges.py src/stories/norway "$S" --ok $PHOTO_OK || { echo "GATE: a photo shows its scan border, use crop=, not rendering"; exit 1; }
e=$((n * 150)); [ $e -gt 2286 ] && e=2286
node tools/check_stills.mjs NO-Check "$Q/gate$n" $(((n - 1) * 150)) $e 4 2>&1 | grep -v "Tab " | tee "$Q/gate$n.txt"
grep -q "layout findings: 0" "$Q/gate$n.txt" || { echo "GATE: fix every finding above first, not rendering"; exit 1; }
echo "GATE part $n: clean"; [ -n "${GATE_ONLY:-}" ] && exit 0
bash $S/render-part.sh "$n" || exit 1
tail -1 "$V/qc$n.txt" | grep -q "PASS" || { echo "QC of part $n did not pass: stop"; exit 1; }
[ "$n" -ge 16 ] && exit 0
bash tools/norway_sheet.sh sheet $((n + 1))
