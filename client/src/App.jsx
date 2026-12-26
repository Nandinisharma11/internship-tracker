import { useCallback, useEffect, useRef, useState } from 'react';
import * as api from './api.js';
import { STATUSES } from './constants.js';
import ApplicationForm from './ApplicationForm.jsx';
import ApplicationList from './ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const latest = useRef(0);

  const load = useCallback(async () => {
    const id = ++latest.current; // ignore responses that arrive out of order
    try {
      const data = await api.list(filters);
      if (id !== latest.current) return;
      setItems(data);
      setError('');
    } catch (err) {
      if (id === latest.current) setError(err.message);
    } finally {
      if (id === latest.current) setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  async function run(action) {
    try {
      await action();
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function save(values) {
    const ok = await run(() => (editing ? api.update(editing._id, values) : api.create(values)));
    if (ok) setEditing(null);
    return ok;
  }

  function remove(item) {
    if (!window.confirm(`Delete ${item.role} at ${item.company}?`)) return;
    if (editing?._id === item._id) setEditing(null);
    run(() => api.remove(item._id));
  }

  const setFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>Internship Tracker</h1>
      <p>Keep every application, status and deadline in one place.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
      <div className="filters">
        <input name="search" aria-label="Search" placeholder="Search company or role" value={filters.search} onChange={setFilter} />
        <select name="status" aria-label="Filter by status" value={filters.status} onChange={setFilter}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {loading ? <p>Loading…</p> : (
        <ApplicationList
          items={items}
          onEdit={setEditing}
          onDelete={remove}
          onStatus={(item, status) => run(() => api.update(item._id, { status }))}
        />
      )}
    </main>
  );
}
