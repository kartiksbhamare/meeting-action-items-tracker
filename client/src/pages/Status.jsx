import { useState, useEffect } from 'react';
import { api } from '../api';

export default function Status() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getHealth();
      setStatus(data);
    } catch (err) {
      setError(err.message || 'Failed to reach backend.');
      setStatus({ backend: 'error', database: 'unknown', llm: 'unknown' });
    } finally {
      setLoading(false);
    }
  };

  const statusLabel = (status) => {
    switch (status) {
      case 'ok': return { label: 'OK', class: 'ok' };
      case 'no_key': return { label: 'No API key', class: 'warn' };
      default: return { label: 'Error', class: 'error' };
    }
  };

  if (loading) return <div className="page"><p>Loading…</p></div>;
  if (error && !status) return <div className="page"><p className="error">{error}</p></div>;

  return (
    <div className="page">
      <h1>Status</h1>
      <p className="subtitle">Health of backend, database, and LLM connection.</p>

      {error && <p className="error">{error}</p>}

      <div className="status-grid">
        <div className="status-card">
          <h3>Backend</h3>
          <span className={`badge ${statusLabel(status?.backend || 'unknown').class}`}>
            {statusLabel(status?.backend || 'unknown').label}
          </span>
        </div>
        <div className="status-card">
          <h3>Database</h3>
          <span className={`badge ${statusLabel(status?.database || 'unknown').class}`}>
            {statusLabel(status?.database || 'unknown').label}
          </span>
        </div>
        <div className="status-card">
          <h3>LLM</h3>
          <span className={`badge ${statusLabel(status?.llm || 'unknown').class}`}>
            {statusLabel(status?.llm || 'unknown').label}
          </span>
        </div>
      </div>

      <p className="status-note">
        LLM requires OPENAI_API_KEY for extracting action items. If set to "No API key", add it to your environment.
      </p>
    </div>
  );
}
