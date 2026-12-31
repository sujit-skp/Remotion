#!/usr/bin/env bash
# 003 Finland: the quick checks before stills, side by side: word cues + type check of the film's own files (incremental).
python -X utf8 tools/finland_cues.py & a=$!
npx tsc -p src/stories/finland/tsconfig.check.json & b=$!
wait $a; ra=$?; wait $b; rb=$?
echo "cues $ra, types $rb"; exit $((ra + rb))
