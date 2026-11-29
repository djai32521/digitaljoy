param([switch]$SkipBuild)
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$nginxRoot = 'D:\nginx-1.31.7'
if (-not $SkipBuild) {
    Push-Location -LiteralPath $projectRoot
    try {
        $ErrorActionPreference = 'Continue'
        & node 'node_modules\typescript\bin\tsc' -b
        $typeCheckResult = $LASTEXITCODE
        $ErrorActionPreference = 'Stop'
        if ($typeCheckResult -ne 0) { throw 'TypeScript check failed.' }
        $ErrorActionPreference = 'Continue'
        & node 'node_modules\vite\bin\vite.js' build
        $buildResult = $LASTEXITCODE
        $ErrorActionPreference = 'Stop'
        if ($buildResult -ne 0) { throw 'Production build failed.' }
    } finally { Pop-Location }
}
$dist = Join-Path $projectRoot 'dist'
$webRoot = Join-Path $nginxRoot 'html'
if (-not (Test-Path -LiteralPath (Join-Path $dist 'index.html'))) { throw 'Missing dist/index.html.' }
if (-not (Test-Path -LiteralPath $webRoot)) { throw 'Nginx document root missing.' }
$backup = Join-Path $nginxRoot ('backups\html-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $backup -ErrorAction Stop | Out-Null
Get-ChildItem -LiteralPath $webRoot -Force | Copy-Item -Destination $backup -Recurse -Force
try {
    Get-ChildItem -LiteralPath $dist -Force | Where-Object { $_.Name -ne 'index.html' } | Copy-Item -Destination $webRoot -Recurse -Force
    Copy-Item -LiteralPath (Join-Path $dist 'index.html') -Destination (Join-Path $webRoot 'index.html') -Force
    $prefix = $dist.TrimEnd('\') + '\'
    foreach ($file in (Get-ChildItem -LiteralPath $dist -File -Recurse)) {
        $relative = $file.FullName.Substring($prefix.Length)
        $deployed = Join-Path $webRoot $relative
        if ((Get-FileHash -LiteralPath $file.FullName).Hash -ne (Get-FileHash -LiteralPath $deployed).Hash) { throw "Deployment mismatch: $relative" }
    }
    $deployedIndex = [IO.File]::ReadAllText((Join-Path $dist 'index.html'))
    $scriptPath = [regex]::Match($deployedIndex, 'src="([^"]+\.js)"').Groups[1].Value
    foreach ($domain in @('djoy.shop','www.djoy.shop')) {
        $response = Invoke-WebRequest -Uri "https://$domain/" -UseBasicParsing -TimeoutSec 20
        if (-not $response.Content.Contains($scriptPath)) { throw "Unexpected homepage: $domain" }
        Write-Output "$domain HTTP $($response.StatusCode)"
    }
} catch {
    Get-ChildItem -LiteralPath $backup -Force | Copy-Item -Destination $webRoot -Recurse -Force
    throw
}
Write-Output "Backup: $backup"
Write-Output 'Deployed to https://djoy.shop/'
