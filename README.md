# Meeting Action Items Tracker

A web app to extract and manage action items from meeting transcripts using AI.

## Features

- **Paste transcript** — Paste meeting notes and extract action items (task, owner, due date)
- **Edit, add, delete** — Full CRUD for action items
- **Mark done** — Toggle items as open or done
- **Filter** — View all, open, or done items
- **History** — Last 5 transcripts processed
- **Status page** — Health of backend, database, and LLM connection

## How to Run

### Option 1: Docker (recommended)

```bash
docker-compose up --build
```

Open http://localhost:3001

Set `OPENAI_API_KEY` in your environment or create a `.env` file:

```
OPENAI_API_KEY=your_key_here
```

### Option 2: Local development

**Backend**

```bash
cd server
npm install
cp .env.example .env
# Edit .env and add OPENAI_API_KEY
npm run dev
```

**Frontend**

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 (Vite proxies /api to the backend)

### Option 3: Production build

```bash
cd client && npm install && npm run build
cd ../server && npm install
NODE_ENV=production SERVE_CLIENT=true node src/index.js
```

## Tech Stack

- **Frontend**: React, Vite, React Router
- **Backend**: Node.js, Express
- **Database**: SQLite (better-sqlite3)
- **LLM**: OpenAI GPT-4o-mini

## What's Done

- [x] Paste transcript and extract action items
- [x] Edit, add, delete action items
- [x] Mark items as done
- [x] Filter by open/done
- [x] Last 5 transcripts history
- [x] Status page (backend, database, LLM)
- [x] Empty/wrong input handling
- [x] Docker one-command run

## Deployment

See [DEPLOY.md](DEPLOY.md) for Railway, Render, and Vercel instructions.

## What's Not Done

- [ ] User authentication
- [ ] Export to CSV/PDF
- [ ] PostgreSQL for production scaling
- [ ] Unit/integration tests
