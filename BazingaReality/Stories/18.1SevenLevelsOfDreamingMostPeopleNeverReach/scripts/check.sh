#!/usr/bin/env bash
# Story 18.1 quick code gate (run from BazingaReality/): type-check, lint and sound check side by side.
T=$(mktemp -d)
(npx tsc -p src/Dreaming/dream.tsc.json 2>&1 | grep "src/Dreaming" > "$T/tsc"; echo "tsc: $(wc -l < "$T/tsc") problem(s) in src/Dreaming" >> "$T/tsc") &
(npx eslint src/Dreaming > "$T/lint" 2>&1; echo "eslint exit $?" >> "$T/lint") &
(npx esbuild src/Dreaming/check-sfx.tsx --bundle --platform=node --outfile="$T/sfx.cjs" --log-level=error > "$T/sfx" 2>&1 && node "$T/sfx.cjs" 2>/dev/null >> "$T/sfx"; echo "sfx exit $?" >> "$T/sfx") &
wait; cat "$T/tsc" "$T/lint" "$T/sfx"; rm -rf "$T"
