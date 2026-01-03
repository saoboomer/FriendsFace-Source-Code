# AmiX Client

The AmiX client application with clean separation between core logic and CLI interface.

## Structure

- `/src/core/` - UI-agnostic core logic (reusable by any interface)
- `/src/cli/` - Temporary CLI placeholder interface

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials and signaling server URL.

3. Run the client:

```bash
npm start
```

## Environment Variables

- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `SIGNALING_URL` - WebSocket URL of signaling server (default: ws://localhost:8080)

## Core Modules

### auth.js
Supabase authentication (register, login, logout, session management).

### identity.js
Identity and key management. Generates ECDH key pairs, manages peer IDs, stores keys locally.

### crypto.js
End-to-end encryption using Web Crypto API (ECDH + AES-GCM).

### signaling.js
WebSocket client for signaling server communication. Handles offer/answer/ICE candidate exchange.

### webrtc.js
WebRTC RTCPeerConnection and DataChannel management.

### messaging.js
High-level messaging interface that orchestrates all other modules. This is the main API that UI layers use.

## CLI Interface

The CLI is a **temporary placeholder** for development and testing. It can be completely replaced by a Web UI without modifying core logic.

See main README.md for usage examples.
