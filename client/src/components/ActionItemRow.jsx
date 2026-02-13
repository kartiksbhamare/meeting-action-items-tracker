import { useState } from 'react';

export default function ActionItemRow({ item, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [task, setTask] = useState(item.task);
  const [owner, setOwner] = useState(item.owner || '');
  const [dueDate, setDueDate] = useState(item.due_date || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setError('');
    setSaving(true);
    try {
      await onUpdate(item.id, {
        task: task.trim(),
        owner: owner.trim() || null,
        due_date: dueDate || null,
      });
      setEditing(false);
    } catch (err) {
      setError(err.message || 'Failed to update.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleDone = async () => {
    try {
      await onUpdate(item.id, {
        status: item.status === 'done' ? 'open' : 'done',
      });
    } catch (err) {
      setError(err.message || 'Failed to update.');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this item?')) return;
    try {
      await onDelete(item.id);
    } catch (err) {
      setError(err.message || 'Failed to delete.');
    }
  };

  if (editing) {
    return (
      <li className="item-row editing">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Task"
        />
        <input
          type="text"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          placeholder="Owner"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          placeholder="Due date"
        />
        <div className="actions">
          <button onClick={handleSave} disabled={saving || !task.trim()}>
            Save
          </button>
          <button onClick={() => setEditing(false)} disabled={saving}>
            Cancel
          </button>
        </div>
        {error && <span className="error">{error}</span>}
      </li>
    );
  }

  return (
    <li className={`item-row ${item.status}`}>
      <input
        type="checkbox"
        checked={item.status === 'done'}
        onChange={handleToggleDone}
        title={item.status === 'done' ? 'Mark open' : 'Mark done'}
      />
      <div className="item-content">
        <span className="task">{item.task}</span>
        {item.owner && <span className="owner">{item.owner}</span>}
        {item.due_date && <span className="due">{item.due_date}</span>}
      </div>
      <div className="actions">
        <button onClick={() => setEditing(true)}>Edit</button>
        <button onClick={handleDelete} className="danger">Delete</button>
      </div>
      {error && <span className="error">{error}</span>}
    </li>
  );
}
