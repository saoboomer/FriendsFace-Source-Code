# 🚀 How to Run AmiX RIGHT NOW

## ✅ Everything is Ready!

- ✅ Supabase project configured
- ✅ Auth enabled and working
- ✅ All code implemented

## 🏃 Run It in 3 Steps

### Step 1: Install Dependencies

```bash
# Client
cd client
npm install

# Signaling Server (in another terminal or after)
cd ../signaling
npm install
```

### Step 2: Start Signaling Server

**Terminal 1:**
```bash
cd signaling
npm start
```

You should see: `[✔] AmiX Signaling Server listening on ws://localhost:8080`

### Step 3: Start Client

**Terminal 2:**
```bash
cd client
npm start
```

## 🧪 Test It

1. **Register User A:**
   ```
   amix> register alice@test.com password123
   amix> login alice@test.com password123
   ```
   Copy your peer ID and public key!

2. **Register User B (new terminal):**
   ```
   amix> register bob@test.com password456
   amix> login bob@test.com password456
   ```
   Copy your peer ID and public key!

3. **Connect:**
   - Terminal 1: `connect <bob_peer_id> <bob_public_key>`
   - Terminal 2: `connect <alice_peer_id> <alice_public_key>`

4. **Send Message:**
   - Terminal 1: `send <bob_peer_id> Hello from Alice!`
   - Check Terminal 2 - message should appear!

## 🌐 Deploy to Render (Optional)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AmiX"
   # Create repo on GitHub, then:
   git remote add origin https://github.com/YOUR_USERNAME/amix.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Render:**
   - Go to https://dashboard.render.com
   - New → Web Service
   - Connect GitHub → Select `amix` repo
   - Settings:
     - **Name**: `amix-signaling`
     - **Root Directory**: `signaling`
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
   - Create Web Service

3. **Update Client:**
   After deployment, update `client/.env`:
   ```
   SIGNALING_URL=wss://amix-signaling.onrender.com
   ```
   (Use `wss://` for secure WebSocket)

## 📋 Commands

- `register <email> <password>` - Create account
- `login <email> <password>` - Login
- `connect <peer_id> <public_key>` - Connect to peer
- `send <peer_id> <message>` - Send message
- `help` - Show help
- `exit` - Quit

## 🔧 Troubleshooting

**Can't connect to signaling server?**
- Make sure signaling server is running
- Check `SIGNALING_URL` in `client/.env`

**Auth errors?**
- Supabase is already configured in `client/.env`
- Project is active and ready

**Peer connection fails?**
- Make sure both use same signaling server
- Verify peer IDs and public keys are correct

