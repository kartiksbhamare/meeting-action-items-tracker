const API_BASE = import.meta.env.VITE_API_URL || `${window.location.origin}/api`;

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  let res;
  try {
    res = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch (err) {
    throw new Error('Network error. Is the backend running?');
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getHealth: () => request('/health'),
  postTranscript: (content) =>
    request('/transcripts', { method: 'POST', body: JSON.stringify({ content }) }),
  getTranscripts: () => request('/transcripts'),
  getTranscriptItems: (id) => request(`/transcripts/${id}/items`),
  getItems: (params) => {
    const q = new URLSearchParams(params).toString();
    return request(`/items${q ? `?${q}` : ''}`);
  },
  postItem: (item) =>
    request('/items', { method: 'POST', body: JSON.stringify(item) }),
  patchItem: (id, updates) =>
    request(`/items/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  deleteItem: (id) =>
    request(`/items/${id}`, { method: 'DELETE' }),
};
