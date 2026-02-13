import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { getDb, initSchema } from './db/schema.js';
import { healthRouter } from './routes/health.js';
import { transcriptsRouter } from './routes/transcripts.js';
import { itemsRouter } from './routes/items.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Initialize database
const db = getDb();
initSchema(db);
app.set('db', db);

// API routes
app.use('/api/health', healthRouter);
app.use('/api/transcripts', transcriptsRouter);
app.use('/api/items', itemsRouter);

// Serve static client in production (../../client/dist from server/src = repo root)
const clientDir = path.join(__dirname, '../../client/dist');
if (process.env.NODE_ENV === 'production' || process.env.SERVE_CLIENT === 'true') {
  app.use(express.static(clientDir));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) {
      res.status(404).json({ error: 'Not found' });
    } else {
      res.sendFile(path.join(clientDir, 'index.html'));
    }
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
