import { Router } from 'express';

export const itemsRouter = Router();

itemsRouter.get('/', (req, res) => {
  try {
    const { status, transcript_id } = req.query;
    const db = req.app.get('db');
    let sql = 'SELECT * FROM action_items WHERE 1=1';
    const params = [];

    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    if (transcript_id) {
      sql += ' AND transcript_id = ?';
      params.push(parseInt(transcript_id, 10));
    }
    sql += ' ORDER BY created_at DESC';

    const items = db.prepare(sql).all(...params);
    res.json(items);
  } catch (err) {
    console.error('Error fetching items:', err);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

itemsRouter.post('/', (req, res) => {
  try {
    const { transcript_id, task, owner, due_date } = req.body;
    if (!task || typeof task !== 'string' || !task.trim()) {
      return res.status(400).json({ error: 'Task is required' });
    }
    const transcriptId = transcript_id ? parseInt(transcript_id, 10) : null;
    if (transcriptId !== null && isNaN(transcriptId)) {
      return res.status(400).json({ error: 'Invalid transcript_id' });
    }

    const db = req.app.get('db');
    const insert = db.prepare(`
      INSERT INTO action_items (transcript_id, task, owner, due_date, status)
      VALUES (?, ?, ?, ?, 'open')
    `);
    const { lastInsertRowid } = insert.run(
      transcriptId,
      task.trim(),
      owner?.trim() || null,
      due_date || null
    );
    const item = db.prepare('SELECT * FROM action_items WHERE id = ?').get(lastInsertRowid);
    res.status(201).json(item);
  } catch (err) {
    console.error('Error adding item:', err);
    res.status(500).json({ error: 'Failed to add item' });
  }
});

itemsRouter.patch('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid item ID' });
    }
    const { task, owner, due_date, status } = req.body;
    const db = req.app.get('db');

    const existing = db.prepare('SELECT * FROM action_items WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Item not found' });
    }

    const updates = [];
    const params = [];
    if (task !== undefined) {
      updates.push('task = ?');
      params.push(typeof task === 'string' ? task.trim() : task);
    }
    if (owner !== undefined) {
      updates.push('owner = ?');
      params.push(owner?.trim() || null);
    }
    if (due_date !== undefined) {
      updates.push('due_date = ?');
      params.push(due_date || null);
    }
    if (status !== undefined && ['open', 'done'].includes(status)) {
      updates.push('status = ?');
      params.push(status);
    }

    if (updates.length === 0) {
      return res.json(existing);
    }
    params.push(id);
    db.prepare(`UPDATE action_items SET ${updates.join(', ')} WHERE id = ?`).run(...params);
    const updated = db.prepare('SELECT * FROM action_items WHERE id = ?').get(id);
    res.json(updated);
  } catch (err) {
    console.error('Error updating item:', err);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

itemsRouter.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid item ID' });
    }
    const db = req.app.get('db');
    const result = db.prepare('DELETE FROM action_items WHERE id = ?').run(id);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting item:', err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});
