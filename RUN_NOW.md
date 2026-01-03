# 🚀 RUN AMIX RIGHT NOW

## ✅ Everything is Ready!

- ✅ Supabase configured: `https://yzumvdumldkcwbkvijjl.supabase.co`
- ✅ Auth working (verified)
- ✅ All code implemented
- ✅ Environment variables set in `client/.env`

## 🏃 Run It in 2 Terminals

### Terminal 1: Signaling Server

```bash
cd signaling
npm install
npm start
```

**Expected output:**
```
[✔] AmiX Signaling Server listening on ws://localhost:8080
[ℹ] Ready to relay WebRTC signaling messages
```

### Terminal 2: Client

```bash
cd client
npm install
npm start
```

**Expected output:**
```
╔══════════════════════════════════════╗
║ AmiX - P2P Messaging System         ║
╚══════════════════════════════════════╝
[ℹ] Type "help" for available commands
[ℹ] Type "exit" to quit
────────────────────────────────────────────
amix> 
```

## 🧪 Quick Test

1. **Register & Login:**
   ```
   amix> register test@example.com password123
   amix> login test@example.com password123
   ```
   You'll see your peer ID and public key!

2. **Open another terminal, repeat for second user**

3. **Connect peers using the peer IDs and public keys**

4. **Send messages!**

## 📤 Push to GitHub

```bash
# In project root
git init
git add .
git commit -m "Initial commit: AmiX"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/amix.git
git branch -M main
git push -u origin main
```

## 🌐 Deploy to Render

1. Go to https://dashboard.render.com
2. New → Web Service
3. Connect GitHub → Select `amix` repo
4. Settings:
   - **Root Directory**: `signaling` ⚠️
   - **Build**: `npm install`
   - **Start**: `npm start`
5. Deploy
6. Update `client/.env`:
   ```
   SIGNALING_URL=wss://your-app.onrender.com
   ```

## 📋 Commands

- `register <email> <password>`
- `login <email> <password>`
- `connect <peer_id> <public_key>`
- `send <peer_id> <message>`
- `help`
- `exit`

