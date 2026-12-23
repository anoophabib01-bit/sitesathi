$ErrorActionPreference = 'Stop'
$root = 'G:\Site App\sitesathi'
$pub = Join-Path $root 'android\app\src\main\assets\public'

# 1) Remove stale assets/public (retry to outlast lock contention)
for ($i = 0; $i -lt 12 -and (Test-Path $pub); $i++) {
  Remove-Item -Recurse -Force $pub -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 1500
}
if (Test-Path $pub) { Write-Output 'BLOCKED: cannot remove assets/public'; exit 1 }

# 2) Recreate it (retry)
for ($i = 0; $i -lt 12 -and -not (Test-Path $pub); $i++) {
  New-Item -ItemType Directory -Path $pub -ErrorAction SilentlyContinue | Out-Null
  Start-Sleep -Milliseconds 1500
}
if (-not (Test-Path $pub)) { Write-Output 'BLOCKED: cannot create assets/public'; exit 1 }

# 3) Copy dist contents in (retry the whole copy)
$copied = $false
for ($i = 0; $i -lt 8 -and -not $copied; $i++) {
  try {
    Copy-Item -Path (Join-Path $root 'dist\*') -Destination $pub -Recurse -Force
    $copied = (Test-Path (Join-Path $pub 'index.html'))
  } catch { Start-Sleep -Milliseconds 2000 }
}
if (-not $copied) { Write-Output 'BLOCKED: dist copy failed'; exit 1 }
Write-Output 'ASSETS-READY'
exit 0
