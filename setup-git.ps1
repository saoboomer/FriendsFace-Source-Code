# Git Setup Script for AmiX
# Run this from the PROJECT ROOT directory (parent of client/ and signaling/)

Write-Host "=== AmiX Git Setup ===" -ForegroundColor Cyan

# Check if we're in the right directory
if (-not (Test-Path "client") -or -not (Test-Path "signaling")) {
    Write-Host "ERROR: Please run this script from the project root directory" -ForegroundColor Red
    Write-Host "The directory should contain both 'client' and 'signaling' folders" -ForegroundColor Yellow
    exit 1
}

Write-Host "`n[1/5] Initializing Git repository..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "Git repository already exists" -ForegroundColor Green
} else {
    git init
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to initialize git" -ForegroundColor Red
        exit 1
    }
    Write-Host "✓ Git initialized" -ForegroundColor Green
}

Write-Host "`n[2/5] Creating .gitignore..." -ForegroundColor Yellow
$gitignoreContent = @"
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Environment variables
.env
.env.local
.env.production

# AmiX identity storage
client/.amix/
.amix/

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS files
.DS_Store
Thumbs.db
*.swp
*.swo

# IDE
.vscode/
.idea/
*.sublime-*

# Build outputs
dist/
build/
*.tsbuildinfo

# Vercel
.vercel

# Temporary files
*.tmp
*.temp
"@

if (-not (Test-Path ".gitignore")) {
    $gitignoreContent | Out-File -FilePath ".gitignore" -Encoding UTF8
    Write-Host "✓ .gitignore created" -ForegroundColor Green
} else {
    Write-Host ".gitignore already exists" -ForegroundColor Green
}

Write-Host "`n[3/5] Adding files to git..." -ForegroundColor Yellow
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to add files" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Files added" -ForegroundColor Green

Write-Host "`n[4/5] Committing files..." -ForegroundColor Yellow
git commit -m "Initial commit: AmiX P2P messaging system"
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to commit" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Files committed" -ForegroundColor Green

Write-Host "`n[5/5] Next steps:" -ForegroundColor Cyan
Write-Host "1. Go to https://github.com/new" -ForegroundColor White
Write-Host "2. Create a new repository named 'amix'" -ForegroundColor White
Write-Host "3. DO NOT initialize with README, .gitignore, or license" -ForegroundColor Yellow
Write-Host "4. After creating, run these commands:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/amix.git" -ForegroundColor Gray
Write-Host "   git branch -M main" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host "`n(Replace YOUR_USERNAME with your GitHub username)" -ForegroundColor Yellow

Write-Host "`n=== Setup Complete ===" -ForegroundColor Green

