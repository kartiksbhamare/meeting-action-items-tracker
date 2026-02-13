import { Router } from 'express';
import { extractActionItems } from '../services/llm.js';

export const transcriptsRouter = Router();

transcriptsRouter.post('/', async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || typeof content !== 'string') {
      return res.status(400).json({ error: 'Transcript content is required' });
    }
    const trimmed = content.trim();
    if (!trimmed) {
      return res.status(400).json({ error: 'Transcript cannot be empty' });
    }

    const db = req.app.get('db');
    const insertTranscript = db.prepare(
      'INSERT INTO transcripts (content) VALUES (?)'
    );
    const { lastInsertRowid } = insertTranscript.run(trimmed);
    const transcriptId = lastInsertRowid;

    const actionItems = await extractActionItems(trimmed);

    const insertItem = db.prepare(`
      INSERT INTO action_items (transcript_id, task, owner, due_date, status)
      VALUES (?, ?, ?, ?, 'open')
    `);

    for (const item of actionItems) {
      insertItem.run(
        transcriptId,
        item.task || 'Untitled task',
        item.owner || null,
        item.dueDate || null
      );
    }

    const transcript = db.prepare('SELECT * FROM transcripts WHERE id = ?').get(transcriptId);
    const items = db.prepare('SELECT * FROM action_items WHERE transcript_id = ?').all(transcriptId);

    res.status(201).json({
      transcript: {
        id: transcript.id,
        content: transcript.content,
        created_at: transcript.created_at,
      },
      actionItems: items,
    });
  } catch (err) {
    console.error('Error processing transcript:', err);
    res.status(500).json({
      error: err.message || 'Failed to process transcript',
    });
  }
});

transcriptsRouter.get('/', (req, res) => {
  try {
    const db = req.app.get('db');
    const rows = db.prepare(`
      SELECT id, substr(content, 1, 200) as content_preview, created_at
      FROM transcripts
      ORDER BY created_at DESC
      LIMIT 5
    `).all();
    res.json(rows);
  } catch (err) {
    console.error('Error fetching transcripts:', err);
    res.status(500).json({ error: 'Failed to fetch transcripts' });
  }
});

transcriptsRouter.get('/:id/items', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid transcript ID' });
    }
    const db = req.app.get('db');
    const items = db.prepare('SELECT * FROM action_items WHERE transcript_id = ? ORDER BY id').all(id);
    res.json(items);
  } catch (err) {
    console.error('Error fetching items:', err);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});
