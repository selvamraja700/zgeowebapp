// frontend/src/components/admin/TimetableEditor.jsx
import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function TimetableEditor() {
  const [department, setDepartment] = useState('MCA');
  const [semester, setSemester] = useState(1);
  const [section, setSection] = useState('A');
  const [day, setDay] = useState('Monday');
  const [periods, setPeriods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadTimetable = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/timetable', {
        params: { department, semester, section, dayOfWeek: day }
      });
      setPeriods(res.data?.periods || []);
    } catch {
      setPeriods([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTimetable();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [department, semester, section, day]);

  const updatePeriod = (index, field, value) => {
    setPeriods((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [field]: value } : p))
    );
  };

  const addPeriod = () => {
    setPeriods((prev) => [
      ...prev,
      {
        periodNumber: prev.length + 1,
        startTime: '',
        endTime: '',
        subjectCode: '',
        subjectName: '',
        roomNo: ''
      }
    ]);
  };

  const save = async () => {
    setSaving(true);
    try {
      await api.post('/admin/timetable', {
        department,
        semester,
        section,
        dayOfWeek: day,
        periods
      });
      alert('Timetable saved');
    } catch {
      alert('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-800">Timetable Management</h2>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="rounded-lg border px-2 py-1"
        >
          <option>MCA</option>
          <option>MSC</option>
          <option>MCOM</option>
          <option>MBA</option>
        </select>
        <input
          type="number"
          min={1}
          max={8}
          value={semester}
          onChange={(e) => setSemester(Number(e.target.value))}
          className="w-20 rounded-lg border px-2 py-1"
          placeholder="Sem"
        />
        <select
          value={section}
          onChange={(e) => setSection(e.target.value)}
          className="rounded-lg border px-2 py-1"
        >
          <option>A</option>
          <option>B</option>
          <option>C</option>
        </select>
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          className="rounded-lg border px-2 py-1"
        >
          {DAYS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="mt-4 text-sm text-slate-600">Loading...</p>
      ) : (
        <div className="mt-4 space-y-2 text-xs">
          {periods.map((p, idx) => (
            <div
              key={idx}
              className="grid grid-cols-6 gap-2 rounded-lg bg-slate-50 p-2"
            >
              <input
                type="number"
                value={p.periodNumber}
                onChange={(e) =>
                  updatePeriod(idx, 'periodNumber', Number(e.target.value))
                }
                className="rounded border px-1 py-1"
                placeholder="#"
              />
              <input
                type="time"
                value={p.startTime}
                onChange={(e) => updatePeriod(idx, 'startTime', e.target.value)}
                className="rounded border px-1 py-1"
              />
              <input
                type="time"
                value={p.endTime}
                onChange={(e) => updatePeriod(idx, 'endTime', e.target.value)}
                className="rounded border px-1 py-1"
              />
              <input
                type="text"
                value={p.subjectCode}
                onChange={(e) => updatePeriod(idx, 'subjectCode', e.target.value)}
                className="rounded border px-1 py-1"
                placeholder="Code"
              />
              <input
                type="text"
                value={p.subjectName}
                onChange={(e) => updatePeriod(idx, 'subjectName', e.target.value)}
                className="rounded border px-1 py-1"
                placeholder="Subject"
              />
              <input
                type="text"
                value={p.roomNo}
                onChange={(e) => updatePeriod(idx, 'roomNo', e.target.value)}
                className="rounded border px-1 py-1"
                placeholder="Room"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addPeriod}
            className="mt-2 rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800 hover:bg-slate-200"
          >
            + Add Period
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-green-600 disabled:opacity-60"
      >
        {saving ? 'Saving...' : 'Save Timetable'}
      </button>
    </div>
  );
}
