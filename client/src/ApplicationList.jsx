import { STATUSES } from './constants.js';

export default function ApplicationList({ items, onEdit, onDelete, onStatus }) {
  if (!items.length) return <p>No applications found. Add one above or change the filters.</p>;

  return (
    <ul>
      {items.map((item) => (
        <li key={item._id} data-status={item.status}>
          <div>
            <h2>{item.role}</h2>
            <p>{item.company}</p>
            {item.deadline && <p>Deadline: {new Date(item.deadline).toLocaleDateString(undefined, { timeZone: 'UTC' })}</p>}
            {item.notes && <p className="notes">{item.notes}</p>}
          </div>
          <div className="actions">
            <select aria-label={`Status for ${item.company}`} value={item.status} onChange={(e) => onStatus(item, e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => onEdit(item)}>Edit</button>
            <button onClick={() => onDelete(item)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
