@echo off
setlocal
title sUjIt P - Render Thumbnails (Jai Jai Jai Bajrangbali)
cd /d "%~dp0..\..\DevKathaHQ"

echo ============================================================
echo   sUjIt P (@skpsd) : 02 JaiJaiJaiBajarangBali - Thumbnails & Community Post
echo   Compositions : Thumb-JaiJaiJai-Dancing, Thumb-JaiJaiJai-Darshan, Thumb-JaiJaiJai-Protector, CommunityPost-JaiJaiJai
echo   Resolution   : 3840x2160 UHD (Thumbnails) / 2048x2048 Square (Community Post)
echo ============================================================
echo.

call npx remotion still src/index.ts Thumb-JaiJaiJai-Dancing "%~dp0media\images\thumbnails\thumb1.png" --scale=2
call npx remotion still src/index.ts Thumb-JaiJaiJai-Darshan "%~dp0media\images\thumbnails\thumb2.png" --scale=2
call npx remotion still src/index.ts Thumb-JaiJaiJai-Protector "%~dp0media\images\thumbnails\thumb3.png" --scale=2
call npx remotion still src/index.ts CommunityPost-JaiJaiJai "%~dp0media\images\community_post.png"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo   SUCCESS: Thumbnails and Community Post rendered!
    echo ============================================================
) else (
    echo.
    echo [ERROR] Thumbnail render failed.
)

pause
