# sUjIt P - Dual 4K Master Render Orchestrator
# Composition 1: SankatMochanBhajan-Part1-4K (Day 1 Release)
# Composition 2: SankatMochanBhajan-Part2-4K (Day 2 Release)

$ErrorActionPreference = "Continue"
$projectRoot = "C:\Users\Sujit Prasad\Documents\Remotion\DevKathaHQ"
Set-Location $projectRoot

$storyDir = Join-Path $projectRoot "Stories\03 skp-SankatMochanBhajan"
$videoDir = Join-Path $storyDir "media\videos"
if (-not (Test-Path $videoDir)) { New-Item -ItemType Directory -Path $videoDir -Force }

$logPath = Join-Path $storyDir "render_pipeline.log"
function Log-Info($msg) {
    $timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
    $line = "[$timestamp] $msg"
    Write-Host $line -ForegroundColor Cyan
    Add-Content -Path $logPath -Value $line -Encoding UTF8
}

Log-Info "============================================================"
Log-Info "  CHANNEL: sUjIt P (Zero Logos / Zero Watermarks)"
Log-Info "  STARTING DUAL 4K MASTER RENDER PIPELINE"
Log-Info "============================================================"

# PART 1 RENDER
$part1File = "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part1-4K.mp4"
$part1Full = Join-Path $projectRoot $part1File
Log-Info "Starting Part 1 4K Render: SankatMochanBhajan-Part1-4K -> $part1File"
$t1 = Get-Date

cmd /c "npx remotion render src/index.ts SankatMochanBhajan-Part1-4K `"$part1File`" --scale=2 --crf=14 --gl=angle"
$code1 = $LASTEXITCODE
$dur1 = (Get-Date) - $t1

if ($code1 -eq 0 -and (Test-Path $part1Full)) {
    $item1 = Get-Item $part1Full
    $mb1 = [math]::Round($item1.Length / 1MB, 2)
    Log-Info "PART 1 COMPLETE! File: $part1File | Size: $mb1 MB | Render Time: $($dur1.ToString('mm\:ss'))"
} else {
    Log-Info "ERROR: Part 1 Render failed with exit code $code1"
    exit 1
}

# 60-second hardware cooldown buffer
Log-Info "Cooling down GPU for 60 seconds before Part 2..."
Start-Sleep -Seconds 60

# PART 2 RENDER
$part2File = "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part2-4K.mp4"
$part2Full = Join-Path $projectRoot $part2File
Log-Info "Starting Part 2 4K Render: SankatMochanBhajan-Part2-4K -> $part2File"
$t2 = Get-Date

cmd /c "npx remotion render src/index.ts SankatMochanBhajan-Part2-4K `"$part2File`" --scale=2 --crf=14 --gl=angle"
$code2 = $LASTEXITCODE
$dur2 = (Get-Date) - $t2

if ($code2 -eq 0 -and (Test-Path $part2Full)) {
    $item2 = Get-Item $part2Full
    $mb2 = [math]::Round($item2.Length / 1MB, 2)
    Log-Info "PART 2 COMPLETE! File: $part2File | Size: $mb2 MB | Render Time: $($dur2.ToString('mm\:ss'))"
} else {
    Log-Info "ERROR: Part 2 Render failed with exit code $code2"
    exit 2
}

Log-Info "============================================================"
Log-Info "  ALL 4K MASTER RENDERS COMPLETED SUCCESSFULLY!"
Log-Info "============================================================"

# Verification
$v1 = ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 $part1Full
$v2 = ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 $part2Full
Log-Info "Part 1 Stream Probe: $v1"
Log-Info "Part 2 Stream Probe: $v2"
