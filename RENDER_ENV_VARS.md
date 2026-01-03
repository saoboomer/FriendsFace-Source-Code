# Render Environment Variables Setup

## Required Environment Variables

For the signaling server, set these in Render:

### Option 1: Manual Entry (Recommended)

In Render dashboard, add these environment variables:

1. **NODE_ENV**
   - Key: `NODE_ENV`
   - Value: `production`

2. **PORT** (Optional - Render auto-assigns)
   - Key: `PORT`
   - Value: `10000`
   - Note: Render will assign a port automatically, but setting this helps

3. **HOST** (Optional - defaults work)
   - Key: `HOST`
   - Value: `0.0.0.0`
   - Note: This is the default, but good to set explicitly

### Option 2: Add from .env File

If you want to use "Add from .env":

1. Create a `.env` file in the `signaling` folder with:
   ```
   NODE_ENV=production
   PORT=10000
   HOST=0.0.0.0
   ```

2. In Render dashboard, click "Add from .env"
3. Select or paste the contents

**⚠️ Important:** 
- Don't commit `.env` files to GitHub (they're in .gitignore)
- The `.env` file is just for local reference
- Render will read the variables you set in the dashboard

## What Each Variable Does

- **NODE_ENV=production**: Tells Node.js it's running in production mode
- **PORT=10000**: Port for the server (Render will override with its assigned port)
- **HOST=0.0.0.0**: Listen on all network interfaces (required for Render)

## Minimum Required

Actually, **NONE of these are strictly required** - the server has defaults:
- PORT defaults to 8080 (but Render will assign its own)
- HOST defaults to 0.0.0.0
- NODE_ENV is optional but recommended for production

**You can deploy without any environment variables** and it will work! But setting `NODE_ENV=production` is recommended.

