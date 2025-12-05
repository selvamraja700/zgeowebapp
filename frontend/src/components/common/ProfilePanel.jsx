import { useAuth } from '../../hooks/useAuth.js';

export default function ProfilePanel({ onClose }) {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onClose?.();
  };

  if (!user) return null;

  return (
    <div className="border-t bg-white">
      <div className="mx-auto max-w-5xl px-4 py-3 text-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">{user.fullName}</p>
            <p className="text-xs text-muted">@{user.username}</p>
            <p className="mt-1 text-xs text-muted">
              {user.department} • Sem {user.semester} • Sec {user.section}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-md bg-danger px-3 py-1 text-xs font-medium text-white hover:bg-red-600"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
