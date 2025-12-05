// Simple admin attendance viewer placeholder
import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';

export default function AttendanceViewer() {
  const [department, setDepartment] = useState('MCA');
  const [semester, setSemester] = useState(1);
  const [section, setSection] = useState('A');
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadAttendance = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/attendance', {
        params: { department, semester, section }
      });
      setRecords(res.data || []);
    } catch {
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttendance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [department, semester, section]);

  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-800">Attendance View</h2>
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
      </div>

      {loading ? (
        <p className="mt-4 text-sm text-slate-600">Loading...</p>
      ) : (
        <div className="mt-4 max-h-80 overflow-auto text-xs">
          {records.length === 0 ? (
            <p className="text-slate-600">No attendance records found.</p>
          ) : (
            <table className="min-w-full border text-left text-xs">
              <thead className="bg-slate-100">
                <tr>
                  <th className="border px-2 py-1">Date</th>
                  <th className="border px-2 py-1">Student</th>
                  <th className="border px-2 py-1">Present / Total</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r._id}>
                    <td className="border px-2 py-1">
                      {new Date(r.date).toLocaleDateString()}
                    </td>
                    <td className="border px-2 py-1">{r.user?.fullName || '-'}</td>
                    <td className="border px-2 py-1">
                      {r.presentCount}/{r.totalPeriods}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
