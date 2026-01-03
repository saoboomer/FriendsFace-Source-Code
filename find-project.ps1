# Script to find and display project location
Write-Host "=== Finding AmiX Project ===" -ForegroundColor Cyan

# Try to find the project by looking for key files
$keyFiles = @("client\src\core\auth.js", "signaling\server.js", "client\package.json")

Write-Host "`nSearching for project files..." -ForegroundColor Yellow

# Check current directory
$currentDir = Get-Location
Write-Host "`nCurrent directory: $currentDir" -ForegroundColor White

if ((Test-Path "client\src\core\auth.js") -and (Test-Path "signaling\server.js")) {
    Write-Host "`n✓ FOUND! You are in the project root directory!" -ForegroundColor Green
    Write-Host "Full path: $currentDir" -ForegroundColor Cyan
    exit 0
}

# Check if we're in client directory
if ((Test-Path "src\core\auth.js") -and (Test-Path "..\signaling\server.js")) {
    $projectRoot = (Get-Item "..").FullName
    Write-Host "`n✓ FOUND! Project root is:" -ForegroundColor Green
    Write-Host "$projectRoot" -ForegroundColor Cyan
    Write-Host "`nYou are currently in: $currentDir" -ForegroundColor Yellow
    Write-Host "Run: cd .." -ForegroundColor Yellow
    exit 0
}

# Check if we're in signaling directory
if ((Test-Path "server.js") -and (Test-Path "..\client\src\core\auth.js")) {
    $projectRoot = (Get-Item "..").FullName
    Write-Host "`n✓ FOUND! Project root is:" -ForegroundColor Green
    Write-Host "$projectRoot" -ForegroundColor Cyan
    Write-Host "`nYou are currently in: $currentDir" -ForegroundColor Yellow
    Write-Host "Run: cd .." -ForegroundColor Yellow
    exit 0
}

Write-Host "`n✗ Project files not found in current location" -ForegroundColor Red
Write-Host "`nTo find your project:" -ForegroundColor Yellow
Write-Host "1. In Cursor, look at the left sidebar file explorer" -ForegroundColor White
Write-Host "2. You should see 'client' and 'signaling' folders" -ForegroundColor White
Write-Host "3. Right-click on the parent folder (project root)" -ForegroundColor White
Write-Host "4. Select 'Reveal in File Explorer' or 'Open in Terminal'" -ForegroundColor White
Write-Host "`nOr check the workspace path shown at the top of Cursor's window" -ForegroundColor White

