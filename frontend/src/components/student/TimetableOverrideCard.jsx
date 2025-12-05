import { useState } from 'react';
import { api } from '../../services/api.js';

const OPTIONS = [
  { value: 'none', label: 'No change (use today)' },
  { value: 'Monday', label: 'Use Monday order' },
  { value: 'Tuesday', label: 'Use Tuesday order' },
  { value: 'Wednesday', label: 'Use Wednesday order' },
  { value: 'Thursday', label: 'Use Thursday order' },
  { value: 'Friday', label: 'Use Friday order' }
];

export default function TimetableOverrideCard({ initialValue = 'none', onChanged }) {
  const [value, setValue] = useState(initialValue);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.post('/student/override-day', {
        overrideDay: value === 'none' ? null : value
      });
      onChanged?.(value);
    } catch (e) {
      console.error(e);
      alert('Failed to save override');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-800">
        Any change in today&apos;s timetable order?
      </h2>
      <p className="mt-1 text-xs text-slate-600">
        Choose another weekday if classes follow a different day&apos;s order.
      </p>
      <div className="mt-3 flex items-center gap-3">
        <select
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full rounded-lg border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white hover:bg-green-600 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
