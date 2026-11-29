#!/bin/sh
# Final 4K run: parts 1-3 back to back (render-all.sh: render, sound, QC each) -> join (finish.sh) -> film QC.
# Keeps Windows from idle-sleeping while it runs (2026-11-22 the laptop slept and killed the render).
# Times and QC lines go to render-times.txt.      sh run-final.sh > run-final.log 2>&1
cd "$(dirname "$0")" || exit 1
powershell -NoProfile -Command "Add-Type -Name P -Namespace W -MemberDefinition '[DllImport(\"kernel32.dll\")] public static extern uint SetThreadExecutionState(uint f);'; [W.P]::SetThreadExecutionState(0x80000001) | Out-Null; Start-Sleep -Seconds 7200" > /dev/null 2>&1 &
KA=$!
echo "--- 4K final, $(date +%Y-%m-%d) ---" >> render-times.txt
if sh render-all.sh > render-4k.log 2>&1 && sh finish.sh > finish.log 2>&1; then
  s=$(date +%s)
  bash qc-part.sh film | tee -a render-times.txt
  echo "film QC $(( $(date +%s) - s )) s, done $(date +%H:%M:%S)" >> render-times.txt
  echo FINAL-DONE
else
  echo "4K CHAIN FAILED $(date +%H:%M:%S)" | tee -a render-times.txt
fi
kill $KA 2>/dev/null
