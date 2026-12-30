#!/usr/bin/env bash
# Story 18.3 (from 18.2, stills only: user 2026-12-28 "lets avoid videos"): remove the Flow star from the downloaded stills
# (scripts/still_dewm.py) → media/images/flow/sceneNNN-CLEAN.png, hard-linked to public/flow/halluc/sceneNNN.png.
# Skips stills already done, 4 at a time. Originals stay in Downloads until the clean copies are checked.
#   bash scripts/flow-clean.sh [<downloads dir>]
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; BR="$(cd "$S/../.." && pwd)"
DL="${1:-$USERPROFILE/Downloads/DevKathaHQ/18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs}"
IMG="$S/media/images/flow"; PUB="$BR/public/flow/halluc"
mkdir -p "$IMG" "$PUB"; shopt -s nullglob
one() {
  n=$(basename "$1" | sed -E 's/^(scene[0-9]{3})__.*/\1/'); out="$2/$n-CLEAN.png"
  [ -f "$out" ] && exit 0
  python -X utf8 "$4/scripts/still_dewm.py" "$1" "$out"; ln -f "$out" "$3/$n.png"; echo "still $n"
}
export -f one
printf '%s\0' "$DL"/scene[0-9][0-9][0-9]__*.png "$DL"/scene[0-9][0-9][0-9]__*.jpg | xargs -0 -P 4 -I{} bash -c 'one "$@"' _ {} "$IMG" "$PUB" "$S"
