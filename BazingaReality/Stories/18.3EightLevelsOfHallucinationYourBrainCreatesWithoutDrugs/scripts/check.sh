#!/usr/bin/env bash
# Story 18.2 quick code gate (run from BazingaReality/): type-check, lint and sound check side by side.
T=$(mktemp -d)
(npx tsc -p src/Halluc/halluc.tsc.json 2>&1 | grep "src/Halluc" > "$T/tsc"; echo "tsc: $(wc -l < "$T/tsc") problem(s) in src/Halluc" >> "$T/tsc") &
(npx eslint src/Halluc > "$T/lint" 2>&1; echo "eslint exit $?" >> "$T/lint") &
(npx esbuild src/Halluc/check-sfx.tsx --bundle --platform=node --outfile="$T/sfx.cjs" --log-level=error > "$T/sfx" 2>&1 && node "$T/sfx.cjs" 2>/dev/null >> "$T/sfx"; echo "sfx exit $?" >> "$T/sfx") &
wait; cat "$T/tsc" "$T/lint" "$T/sfx"; rm -rf "$T"
