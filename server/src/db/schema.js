import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function getDb() {
  const url = process.env.DATABASE_URL;
  const dbPath = url && url.startsWith('sqlite:')
    ? url.replace('sqlite:', '')
    : process.env.DATABASE_PATH || path.join(__dirname, '../../data.db');
  const dir = path.dirname(dbPath);
  if (dir && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  return db;
}

export function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS transcripts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS action_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      transcript_id INTEGER,
      task TEXT NOT NULL,
      owner TEXT,
      due_date TEXT,
      status TEXT DEFAULT 'open' CHECK (status IN ('open', 'done')),
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (transcript_id) REFERENCES transcripts(id)
    );

    CREATE INDEX IF NOT EXISTS idx_action_items_transcript ON action_items(transcript_id);
    CREATE INDEX IF NOT EXISTS idx_action_items_status ON action_items(status);
  `);
}
