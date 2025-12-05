export default function AdminSidebar({ activeView, onChangeView }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'timetables', label: 'Timetables' },
    { id: 'attendance', label: 'Attendance View' },
    { id: 'users', label: 'Users (optional)' }
  ];

  return (
    <aside className="w-full rounded-xl border bg-white p-3 shadow-sm md:w-56">
      <h2 className="mb-2 text-sm font-semibold text-slate-800">Admin</h2>
      <nav className="space-y-1 text-sm">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`flex w-full items-center rounded-lg px-3 py-2 text-left ${
              activeView === item.id
                ? 'bg-primary text-white'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
