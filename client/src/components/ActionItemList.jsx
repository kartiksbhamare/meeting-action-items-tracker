import { useState } from 'react';
import { api } from '../api';
import ActionItemRow from './ActionItemRow';

export default function ActionItemList({ items, transcriptId, onUpdate }) {
  const [newTask, setNewTask] = useState('');
  const [newOwner, setNewOwner] = useState('');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  const handleAdd = async (e) => {
    e.preventDefault();
    const task = newTask.trim();
    if (!task) {
      setError('Task is required.');
      return;
    }
    setError('');
    setAdding(true);
    try {
      await api.postItem({
        transcript_id: transcriptId,
        task,
        owner: newOwner.trim() || null,
      });
      setNewTask('');
      setNewOwner('');
      onUpdate?.();
    } catch (err) {
      setError(err.message || 'Failed to add item.');
    } finally {
      setAdding(false);
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      await api.patchItem(id, updates);
      onUpdate?.();
    } catch (err) {
      throw err;
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteItem(id);
      onUpdate?.();
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="action-items">
      <form onSubmit={handleAdd} className="add-form">
        <input
          type="text"
          placeholder="New task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          disabled={adding}
        />
        <input
          type="text"
          placeholder="Owner"
          value={newOwner}
          onChange={(e) => setNewOwner(e.target.value)}
          disabled={adding}
        />
        <button type="submit" disabled={adding || !newTask.trim()}>
          Add
        </button>
      </form>
      {error && <p className="error">{error}</p>}

      {items.length === 0 ? (
        <p className="empty">No action items yet.</p>
      ) : (
        <ul className="item-list">
          {items.map((item) => (
            <ActionItemRow
              key={item.id}
              item={item}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
