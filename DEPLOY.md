# Deployment Guide

## Prerequisites

1. Push your code to GitHub first (see GitHub Setup below).
2. Get a free API key: [Groq](https://console.groq.com) (recommended, free tier) or [OpenAI](https://platform.openai.com).

---

## Option A: Single App (Railway / Render)

Deploy the full stack as one service. The server serves the built React app.

### Railway (easiest)

1. Create account at [railway.app](https://railway.app)
2. "New Project" → "Deploy from GitHub" → connect your repo
3. Add environment variables:
   - `GROQ_API_KEY` or `OPENAI_API_KEY` (required for extraction)
   - `NODE_ENV=production`
   - `SERVE_CLIENT=true`
4. Railway auto-detects the build from `railway.json`. Or in Settings set:
   - Build: `cd client && npm ci && npm run build && cd ../server && npm ci`
   - Start: `cd server && node src/index.js`
5. Deploy. Your app will be at `https://your-app.up.railway.app`

### Render

1. Create account at [render.com](https://render.com)
2. "New" → "Web Service" → connect GitHub repo
3. Build: `cd client && npm ci && npm run build && cd ../server && npm ci`
4. Start: `cd server && node src/index.js`
5. Add `GROQ_API_KEY` or `OPENAI_API_KEY` in Environment (Dashboard → Environment)
6. Deploy. Data is ephemeral by default; add a disk for persistence if needed

---

## Option B: Separate Frontend + Backend

**Backend** (Railway / Render): Deploy `server/` only. Set `PORT` from platform.

**Frontend** (Vercel):

1. Connect repo to [vercel.com](https://vercel.com)
2. Root directory: `client`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable: `VITE_API_URL=https://your-backend-url.railway.app/api`

---

## GitHub Setup

1. Create a new repository on GitHub
2. Initialize and push:

```bash
cd assignment
git init
git add .
git commit -m "Initial commit: Meeting Action Items Tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Ensure `.env` and `data.db` are in `.gitignore` (they are).
