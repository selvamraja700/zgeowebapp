import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import ProfilePanel from './ProfilePanel.jsx';

export default function Navbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <h1 className="text-lg font-semibold text-primary">
          Geo-based Attendance
        </h1>
        {user && (
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-medium"
          >
            {user.fullName?.[0] || 'U'}
          </button>
        )}
      </div>
      {open && <ProfilePanel onClose={() => setOpen(false)} />}
    </header>
  );
}
