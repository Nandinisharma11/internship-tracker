import { useState } from 'react';
import { STATUSES } from './constants.js';

const empty = { company: '', role: '', status: 'Applied', deadline: '', notes: '' };

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [values, setValues] = useState(() =>
    initial ? { ...empty, ...initial, deadline: initial.deadline?.slice(0, 10) ?? '' } : empty
  );
  const [saving, setSaving] = useState(false);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const { company, role, status, deadline, notes } = values;
    const ok = await onSave({ company, role, status, deadline: deadline || null, notes });
    setSaving(false);
    if (ok && !initial) setValues(empty);
  }

  return (
    <form onSubmit={submit}>
      <label>Company<input name="company" value={values.company} onChange={change} required maxLength={80} /></label>
      <label>Role<input name="role" value={values.role} onChange={change} required maxLength={80} /></label>
      <label>Status
        <select name="status" value={values.status} onChange={change}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Deadline<input type="date" name="deadline" value={values.deadline} onChange={change} /></label>
      <label className="wide">Notes<textarea name="notes" value={values.notes} onChange={change} maxLength={500} /></label>
      <div className="wide">
        <button disabled={saving}>{saving ? 'Saving…' : initial ? 'Save changes' : 'Add application'}</button>
        {initial && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
