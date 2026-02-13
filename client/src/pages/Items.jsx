import { useState, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import ActionItemList from '../components/ActionItemList';

export default function Items() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const transcriptIdParam = searchParams.get('transcript_id');
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [transcriptId, setTranscriptId] = useState(null);

  const loadItems = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filter !== 'all') params.status = filter;
      if (transcriptIdParam) params.transcript_id = transcriptIdParam;
      const data = await api.getItems(params);
      setItems(data);
      if (transcriptIdParam) setTranscriptId(parseInt(transcriptIdParam, 10));
    } catch (err) {
      setError(err.message || 'Failed to load items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location.state?.actionItems && filter === 'all' && !transcriptIdParam) {
      setItems(location.state.actionItems);
      setTranscriptId(location.state.transcript?.id ?? null);
      setLoading(false);
    } else {
      loadItems();
    }
  }, [filter, transcriptIdParam, location.state]);

  const handleRefresh = () => loadItems();

  return (
    <div className="page">
      <h1>Action items</h1>

      <div className="filter-tabs">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={filter === 'open' ? 'active' : ''}
          onClick={() => setFilter('open')}
        >
          Open
        </button>
        <button
          className={filter === 'done' ? 'active' : ''}
          onClick={() => setFilter('done')}
        >
          Done
        </button>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading…</p>
      ) : (
        <ActionItemList
          items={items}
          transcriptId={transcriptId}
          onUpdate={handleRefresh}
        />
      )}
    </div>
  );
}
