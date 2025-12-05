export default function AttendanceSummary({ summary, activeTab, onTabChange }) {
  const tabs = ['today', 'week', 'month'];

  const tabLabel = {
    today: 'Today',
    week: 'This Week',
    month: 'This Month'
  };

  const current = summary?.[activeTab] || { total: 0, present: 0, absent: 0, percentage: 0 };

  return (
    <div className="mt-4 rounded-xl border bg-white p-4 shadow-sm">
      <div className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`flex-1 rounded-lg px-3 py-1 text-xs font-medium ${
              activeTab === tab
                ? 'bg-primary text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tabLabel[tab]}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-slate-50 p-2">
          <p className="text-[11px] text-muted">Total</p>
          <p className="mt-1 text-sm font-semibold">{current.total}</p>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2">
          <p className="text-[11px] text-emerald-700">Present</p>
          <p className="mt-1 text-sm font-semibold text-emerald-800">{current.present}</p>
        </div>
        <div className="rounded-lg bg-rose-50 p-2">
          <p className="text-[11px] text-rose-700">Absent</p>
          <p className="mt-1 text-sm font-semibold text-rose-800">{current.absent}</p>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-slate-600">
        Attendance: <span className="font-semibold">{current.percentage.toFixed(1)}%</span>
      </p>
    </div>
  );
}
