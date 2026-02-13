import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Transcript() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const trimmed = content.trim();
    if (!trimmed) {
      setError('Please paste a meeting transcript.');

      return;
    }

    setLoading(true);
    try {
      const { transcript, actionItems } = await api.postTranscript(trimmed);
      navigate(`/items?transcript_id=${transcript.id}`, { state: { transcript, actionItems } });
    } catch (err) {
      setError(err.message || 'Failed to extract action items.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Paste transcript</h1>
      <p className="subtitle">Paste your meeting transcript below.</p>

      <form onSubmit={handleSubmit} className="transcript-form">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste your meeting transcript here..."
          rows={12}
          disabled={loading}
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading || !content.trim()}>
          {loading ? 'Extracting…' : 'Extract action items'}
        </button>
      </form>
    </div>
  );
}
