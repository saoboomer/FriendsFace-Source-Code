# Push AmiX to GitHub - Quick Guide

You're in: `C:\client`

## Step 1: Initialize Git (if not done)

```powershell
cd C:\client
git init
```

## Step 2: Create .gitignore

Create `.gitignore` file in `C:\client` with this content:

```
node_modules/
package-lock.json
.env
.env.local
client/.amix/
*.log
.DS_Store
.vscode/
.idea/
```

## Step 3: Add and Commit

```powershell
cd C:\client
git add .
git commit -m "Initial commit: AmiX P2P messaging system"
```

## Step 4: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `amix`
3. **DO NOT** check any boxes (no README, .gitignore, license)
4. Click "Create repository"

## Step 5: Push to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/amix.git
git branch -M main
git push -u origin main
```

You'll be prompted for your GitHub username and password/token.

## Step 6: Deploy to Render

After pushing to GitHub:
1. Go to https://dashboard.render.com
2. New → Web Service
3. Connect GitHub → Select `amix` repo
4. Settings:
   - Root Directory: `signaling`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Deploy!

