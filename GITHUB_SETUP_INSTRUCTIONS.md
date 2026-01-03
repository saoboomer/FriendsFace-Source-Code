# 🚀 Push AmiX to GitHub - Step by Step

## Quick Setup Script

1. **Open PowerShell in your project root directory** (where `client/` and `signaling/` folders are)

2. **Run the setup script:**
   ```powershell
   .\client\setup-git.ps1
   ```

   Or if that doesn't work, run the commands manually below.

## Manual Setup (Alternative)

### Step 1: Navigate to Project Root

Open PowerShell/terminal in the directory that contains both `client/` and `signaling/` folders.

### Step 2: Initialize Git

```powershell
git init
```

### Step 3: Create .gitignore

Create a file named `.gitignore` in the project root with this content:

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

### Step 4: Add and Commit Files

```powershell
git add .
git commit -m "Initial commit: AmiX P2P messaging system"
```

### Step 5: Create GitHub Repository

1. Go to: **https://github.com/new**
2. Repository name: `amix`
3. Description (optional): "Peer-to-peer messaging system with end-to-end encryption"
4. Choose **Public** or **Private**
5. **⚠️ IMPORTANT: DO NOT** check any boxes (no README, .gitignore, or license)
6. Click **"Create repository"**

### Step 6: Connect and Push

GitHub will show you commands. Run these (replace `YOUR_USERNAME` with your actual GitHub username):

```powershell
git remote add origin https://github.com/YOUR_USERNAME/amix.git
git branch -M main
git push -u origin main
```

You'll be prompted for your GitHub username and password/token.

### Step 7: Verify

Go to `https://github.com/YOUR_USERNAME/amix` - you should see all your code!

## Next: Deploy to Render

After pushing to GitHub, you can deploy the signaling server to Render. See the deployment instructions.

