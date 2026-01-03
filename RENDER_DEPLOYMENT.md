# 🚀 Deploy Signaling Server to Render

Your repository: https://github.com/saoboomer/AMIX

## Step-by-Step Deployment

### Step 1: Go to Render Dashboard
1. Open: https://dashboard.render.com
2. Sign in (or create free account)

### Step 2: Create New Web Service
1. Click **"New +"** button (top right)
2. Select **"Web Service"**

### Step 3: Connect GitHub Repository
1. Click **"Connect GitHub"** (if not already connected)
2. Authorize Render to access your GitHub
3. Search for: `AMIX` or `saoboomer/AMIX`
4. Select the repository: **`saoboomer/AMIX`**
5. Click **"Connect"**

### Step 4: Configure Service Settings

Fill in these settings:

- **Name**: `amix-signaling`
- **Environment**: `Node`
- **Region**: Choose closest to you (e.g., `Oregon (US West)`)
- **Branch**: `main` (or your default branch)
- **Root Directory**: `signaling` ⚠️ **THIS IS CRITICAL**
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: `Free` (or choose paid for always-on)

### Step 5: Environment Variables (Optional but Recommended)

Click **"Advanced"** → **"Add Environment Variable"**:

- **Key**: `NODE_ENV` | **Value**: `production`
- **Key**: `PORT` | **Value**: `10000` (Render auto-assigns, but set for consistency)

### Step 6: Deploy
1. Click **"Create Web Service"**
2. Wait 2-3 minutes for deployment
3. Watch the build logs

### Step 7: Get Your URL

Once deployed, Render will show your service URL:
- Example: `https://amix-signaling.onrender.com`

**For WebSocket, use `wss://` (secure):**
- `wss://amix-signaling.onrender.com`

### Step 8: Update Client Configuration

Edit `client/.env`:
```
SIGNALING_URL=wss://amix-signaling.onrender.com
```
(Replace with your actual Render URL)

## ✅ Done!

Your signaling server is now live on Render!

## Troubleshooting

- **Build fails?** Check that Root Directory is set to `signaling`
- **Connection fails?** Make sure you're using `wss://` not `ws://`
- **Service sleeping?** Free tier services sleep after 15 min (first request may be slow)

