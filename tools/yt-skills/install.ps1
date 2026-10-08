# Links every skill in this folder into the global Claude Code skills folder
# (%USERPROFILE%\.claude\skills) as a directory junction, so they work in every project
# and edits here are live everywhere. Safe to run again.  Run: powershell -File tools\yt-skills\install.ps1
$src = $PSScriptRoot
$dst = Join-Path $env:USERPROFILE ".claude\skills"
New-Item -ItemType Directory -Force $dst | Out-Null
Get-ChildItem $src -Directory | Where-Object { Test-Path (Join-Path $_.FullName "SKILL.md") } | ForEach-Object {
    $link = Join-Path $dst $_.Name
    if (Test-Path $link) {
        $item = Get-Item $link -Force
        if ($item.LinkType -eq "Junction") { $item.Delete() } else { Write-Host "skip $($_.Name): a real folder already exists at $link"; return }
    }
    New-Item -ItemType Junction -Path $link -Target $_.FullName | Out-Null
    Write-Host "linked $($_.Name)"
}
