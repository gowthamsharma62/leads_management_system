# Helper script to run npm commands bypassing PowerShell execution policy
# Usage: .\npm-install.ps1

$npmPath = "C:\Program Files\nodejs\npm.cmd"

if (Test-Path $npmPath) {
    Write-Host "Installing npm packages..." -ForegroundColor Green
    & $npmPath install
} else {
    Write-Host "npm.cmd not found at: $npmPath" -ForegroundColor Red
    Write-Host "Trying to find npm in PATH..." -ForegroundColor Yellow
    $npmPath = Get-Command npm.cmd -ErrorAction SilentlyContinue
    if ($npmPath) {
        & $npmPath install
    } else {
        Write-Host "npm not found. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    }
}

