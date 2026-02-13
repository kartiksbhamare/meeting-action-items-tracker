import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

export default function History() {
  const [transcripts, setTranscripts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getTranscripts();
      setTranscripts(data);
    } catch (err) {
      setError(err.message || 'Failed to load history.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (str) => {
    if (!str) return '';
    const d = new Date(str);
    return d.toLocaleString();
  };

  return (
    <div className="page">
      <h1>Transcript history</h1>
      <p className="subtitle">Last 5 transcripts you processed.</p>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading…</p>
      ) : transcripts.length === 0 ? (
        <p className="empty">No transcripts yet. Paste one to get started.</p>
      ) : (
        <ul className="history-list">
          {transcripts.map((t) => (
            <li key={t.id}>
              <Link to={`/items?transcript_id=${t.id}`} state={null}>
                <span className="preview">
                  {t.content_preview}
                  {t.content_preview?.length >= 200 ? '…' : ''}
                </span>
                <span className="date">{formatDate(t.created_at)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
