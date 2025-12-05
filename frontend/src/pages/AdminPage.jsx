// frontend/src/pages/AdminPage.jsx
import { useState } from 'react';
import Navbar from '../components/common/Navbar.jsx';
import AdminSidebar from '../components/admin/AdminSidebar.jsx';
import TimetableEditor from '../components/admin/TimetableEditor.jsx';
import AttendanceViewer from '../components/admin/AttendanceViewer.jsx';

export default function AdminPage() {
  const [activeView, setActiveView] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row">
        <AdminSidebar activeView={activeView} onChangeView={setActiveView} />

        <section className="flex-1 rounded-xl border bg-white p-4 shadow-sm">
          {activeView === 'dashboard' && (
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Admin Dashboard</h2>
              <p className="mt-2 text-sm text-slate-600">
                Use the sidebar to manage timetables and view attendance.
              </p>
            </div>
          )}

          {activeView === 'timetables' && <TimetableEditor />}

          {activeView === 'attendance' && <AttendanceViewer />}

          {activeView === 'users' && (
            <p className="text-sm text-slate-600">
              User management can be added later (optional for now).
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
