# SiteSathi - Play Store release (App Bundle / AAB) builder
#
# Usage:
#   .\build-aab.ps1
#
# Produces:
#   android/app/build/outputs/bundle/release/app-release.aab
#
# What it does (in order):
#   1. Build the web app        (npm run build -> dist/)
#   2. Sync it into Android    (npx cap sync android, with flaky-SSD fallback)
#   3. Build the release AAB   (gradlew assembleRelease)
#
# Requires the upload keystore at the repo root:
#   play-upload-keystore.jks   (see PUBLISH.md - one-time creation)

$ErrorActionPreference = 'Stop'

# --- Toolchain: use a bundled JDK if present, else JAVA_HOME ---------
$Jdk = "G:\Site App\sitesathi\jdk-17\jdk-17.0.21.1+2"
if (-not (Test-Path "$Jdk\bin\java.exe")) {
    if (-not $env:JAVA_HOME -or -not (Test-Path "$env:JAVA_HOME\bin\java.exe")) {
        Write-Error "No JDK found: bundled jdk-17 missing and JAVA_HOME points to nothing. Set JAVA_HOME to a JDK (17/21)."
    }
    Write-Warning "Bundled JDK not found - using JAVA_HOME=$env:JAVA_HOME"
} else {
    $env:JAVA_HOME = $Jdk
}
$env:PATH = "$env:JAVA_HOME\bin;" + $env:PATH

# --- Sanity: keystore present? --------------------------------------
if (-not (Test-Path "G:\Site App\sitesathi\play-upload-keystore.jks")) {
    Write-Error "play-upload-keystore.jks not found at repo root. Create it first - see PUBLISH.md (Section 1)."
}

Set-Location "G:\Site App\sitesathi"

Write-Host "`n[1/3] Building web app (dist/)..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "npm build failed" }

Write-Host "`n[2/3] Syncing into Android (cap sync)..." -ForegroundColor Cyan

$Pub    = "G:\Site App\sitesathi\android\app\src\main\assets\public"
$Plugin = "G:\Site App\sitesathi\android\capacitor-cordova-android-plugins"

function Remove-Flaky($path) {
    # The external SSD intermittently denies access on these generated dirs;
    # retry until the flap clears (up to ~45s per dir).
    for ($i = 0; $i -lt 45; $i++) {
        try {
            if (Test-Path $path) { Remove-Item -Recurse -Force $path -ErrorAction Stop }
            return
        } catch {
            Start-Sleep -Milliseconds 1000
        }
    }
}

Remove-Flaky $Pub
Remove-Flaky $Plugin

npx cap sync android
$syncOk = ($LASTEXITCODE -eq 0)

# Even when cap sync reports failure (stale plugin-stub rmdir on this drive),
# the build only actually needs the fresh web assets in place. Fall back to a
# direct dist -> assets/public copy.
if (-not $syncOk) {
    Write-Warning "cap sync failed; falling back to a direct web-assets copy."
    $done = $false
    for ($i = 0; $i -lt 45 -and -not $done; $i++) {
        try {
            if (-not (Test-Path $Pub)) {
                New-Item -ItemType Directory -Path $Pub -ErrorAction Stop | Out-Null
            }
            Copy-Item -Path "G:\Site App\sitesathi\dist\*" -Destination $Pub -Recurse -Force -ErrorAction Stop
            $done = Test-Path (Join-Path $Pub "index.html")
        } catch {
            Start-Sleep -Milliseconds 1500
        }
    }
    if (-not $done) { throw "could not get web assets into $Pub" }
}
if (Test-Path (Join-Path $Pub "index.html")) {
    Write-Host "Web assets in place for the Android build."
} else {
    throw "web assets missing from $Pub"
}

Write-Host "`n[3/3] Building release AAB..." -ForegroundColor Cyan
Set-Location "G:\Site App\sitesathi\android"
& ".\gradlew.bat" assembleRelease --no-daemon
if ($LASTEXITCODE -ne 0) { throw "gradle assembleRelease failed" }

$Out = "G:\Site App\sitesathi\android\app\build\outputs\bundle\release\app-release.aab"
Write-Host "`nRelease bundle ready:" -ForegroundColor Green
Write-Host "   $Out"
Write-Host "`nNext: upload it in Play Console - Create app release. See PUBLISH.md (Section 4)."
