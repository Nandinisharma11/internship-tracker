async function request(path = '', options = {}) {
  const res = await fetch(`/api/applications${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || 'Cannot reach the server. Is the API running?');
  return data;
}

export const list = (filters) => request(`?${new URLSearchParams(filters)}`);
export const create = (body) => request('', { method: 'POST', body: JSON.stringify(body) });
export const update = (id, body) => request(`/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
export const remove = (id) => request(`/${id}`, { method: 'DELETE' });
