# Frontend Setup Instructions

The Next.js frontend has been generated in `c:/client/web`.

## 1. Install Dependencies
The automated installation might currently be running. If it hangs, please cancel it and run:

```powershell
cd c:/client/web
npm install
npm install lucide-react @supabase/supabase-js
```

## 2. Configure Environment
Create a file named `.env.local` in `c:/client/web/` with the following content:

```env
NEXT_PUBLIC_SUPABASE_URL=https://yzumvdumldkcwbkvijjl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl6dW12ZHVtbGRrY3dia3ZpampsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyMTMyMDEsImV4cCI6MjA4Mjc4OTIwMX0.3bibBy773JiNQtdNIVBJKdlnzzWVYsdam1vbvtGAy1s
NEXT_PUBLIC_SIGNALING_URL=wss://amix-real.onrender.com
```

## 3. Run the App
Start the development server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
Open a **second browser window** (Incognito/Private) to test P2P messaging between two users.
