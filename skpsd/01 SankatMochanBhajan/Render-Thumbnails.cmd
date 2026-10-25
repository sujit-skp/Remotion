@echo off
setlocal
title sUjIt P - Render Thumbnails (Sankat Mochan Bhajan)
cd /d "%~dp0..\.."

echo ============================================================
echo   sUjIt P: 03 skp-SankatMochanBhajan - Thumbnails Render
echo   Compositions : Thumb-SankatMochan-Part1, Thumb-SankatMochan-Part2, Thumb-SankatMochan-Part3
echo   Resolution   : 3840x2160 UHD (--scale=2) / 8K (--scale=4)
echo ============================================================
echo.

npx remotion still src/index.ts Thumb-SankatMochan-Part1 "Stories/03 skp-SankatMochanBhajan/media/images/thumbnails/thumb1.png" --scale=2
npx remotion still src/index.ts Thumb-SankatMochan-Part2 "Stories/03 skp-SankatMochanBhajan/media/images/thumbnails/thumb2.png" --scale=2
npx remotion still src/index.ts Thumb-SankatMochan-Part3 "Stories/03 skp-SankatMochanBhajan/media/images/thumbnails/thumb3.png" --scale=2

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo   SUCCESS: Thumbnails rendered to media/images/thumbnails/
    echo ============================================================
) else (
    echo.
    echo [ERROR] Thumbnail render failed.
)

pause
