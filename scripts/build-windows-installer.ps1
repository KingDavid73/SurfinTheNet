param([switch]$PatchOnly)

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$compilerCandidates = @(
  (Join-Path $projectRoot "artifacts\tools\InnoSetup\ISCC.exe"),
  (Join-Path $env:LOCALAPPDATA "Programs\Inno Setup 6\ISCC.exe"),
  (Join-Path $env:ProgramFiles "Inno Setup 6\ISCC.exe")
)

if (${env:ProgramFiles(x86)}) {
  $compilerCandidates += Join-Path ${env:ProgramFiles(x86)} "Inno Setup 6\ISCC.exe"
}

$compiler = $compilerCandidates |
  Where-Object { Test-Path -LiteralPath $_ } |
  Select-Object -First 1

if (-not $compiler) {
  throw "Inno Setup 6 is required. Install JRSoftware.InnoSetup with winget, then rerun npm.cmd run make:windows."
}

Push-Location $projectRoot
try {
  & npm.cmd run package
  if ($LASTEXITCODE -ne 0) {
    throw "Electron packaging failed with exit code $LASTEXITCODE."
  }

  $version = (Get-Content -Raw package.json | ConvertFrom-Json).version
  if ($version -notmatch '^\d+\.\d+\.\d+$') { throw "Expected a numeric release version." }
  $output = Join-Path $projectRoot "out\make\inno\$version"
  $script = Join-Path $projectRoot "installer\windows.iss"
  $prefix = "SurfinTheNet-$version"
  if (-not $PatchOnly) {
    & $compiler "/DMyAppVersion=$version" $script
    if ($LASTEXITCODE -ne 0) { throw "Windows setup compilation failed with exit code $LASTEXITCODE." }
  }
  & $compiler "/DMyAppVersion=$version" /DPatch $script
  if ($LASTEXITCODE -ne 0) { throw "Windows patch compilation failed with exit code $LASTEXITCODE." }
  $files = Get-ChildItem -LiteralPath $output -File -Filter "$prefix-*" |
    Where-Object { $_.Extension -in '.exe', '.bin' } | Sort-Object Name
  $files | ForEach-Object {
    $hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $_.FullName).Hash
    "$hash  $($_.Name)"
  } | Set-Content -LiteralPath (Join-Path $output 'SHA256SUMS.txt') -Encoding ascii
  Write-Host "Release files: $output"
} finally {
  Pop-Location
}
