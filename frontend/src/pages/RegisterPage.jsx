// frontend/src/pages/RegisterPage.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { api } from '../services/api.js';

const DEPARTMENTS = ['MCA', 'MSC', 'MCOM', 'MBA'];

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    fullName: '',
    password: '',
    department: 'MCA'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // username availability state
  const [usernameStatus, setUsernameStatus] = useState(null); // null | 'checking' | 'ok' | 'taken'
  const [usernameSuggestions, setUsernameSuggestions] = useState([]);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === 'username') {
      // reset availability info while typing
      setUsernameStatus(null);
      setUsernameSuggestions([]);
    }
  };

  const checkUsername = async () => {
    const username = form.username.trim();
    if (!username) return;

    setUsernameStatus('checking');
    setUsernameSuggestions([]);

    try {
      const res = await api.get(`/auth/username-check/${encodeURIComponent(username)}`);
      if (res.data.available) {
        setUsernameStatus('ok');
      } else {
        setUsernameStatus('taken');
        setUsernameSuggestions(res.data.suggestions || []);
      }
    } catch {
      setUsernameStatus(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (usernameStatus === 'taken') {
        setError('Username is not available. Please choose another one.');
        setLoading(false);
        return;
      }

      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-6">
      {/* Card */}
      <div className="w-full max-w-md rounded-xl border bg-white p-6 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-slate-800">Register</h1>
        <p className="mt-1 text-center text-xs text-slate-500">Create your account</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Username + availability */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              onBlur={checkUsername}
              required
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm bg-blue-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            />
            {usernameStatus === 'checking' && (
              <p className="mt-1 text-[11px] text-slate-500">Checking availability…</p>
            )}
            {usernameStatus === 'ok' && (
              <p className="mt-1 text-[11px] text-emerald-600">Username is available.</p>
            )}
            {usernameStatus === 'taken' && (
              <div className="mt-1 text-[11px] text-rose-600">
                <p>Username is already taken. Try one of these:</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {usernameSuggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, username: s }));
                        setUsernameStatus('ok');
                        setUsernameSuggestions([]);
                      }}
                      className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] text-rose-700 border border-rose-200 hover:bg-rose-100"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm bg-blue-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm bg-blue-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Password + Eye Toggle */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <div className="relative mt-1">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-lg border px-3 py-2 pr-10 text-sm bg-blue-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-700"
              >
                {/* keep your existing SVG icons here */}
              </button>
            </div>
          </div>

          {/* Department ONLY */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Department</label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm bg-blue-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Error Box */}
          <div className="min-h-[34px]">
            {error && (
              <p className="rounded-lg bg-rose-100 border border-rose-300 p-2 text-xs text-rose-700">
                {error}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full rounded-lg 
              bg-green-600 hover:bg-green-700 active:bg-green-800
              disabled:bg-green-300
              text-white font-semibold 
              py-2.5 shadow-sm transition-all
              disabled:cursor-not-allowed
            "
          >
            {loading ? 'Registering…' : 'Register'}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>

      {/* Branding Footer */}
      <p className="mt-6 text-[10px] text-slate-500 opacity-75 tracking-wide text-center">
        Designed by <span className="font-semibold text-slate-700">TrackTechBytezz</span>
      </p>
    </div>
  );
}
