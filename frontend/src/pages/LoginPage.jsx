import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login({ username, password });
      const user = res.data.user;
      if (user.role === 'admin') navigate('/admin');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">

      {/* Login Card */}
      <div className="w-full max-w-md rounded-xl border bg-white p-6 shadow-sm">
        
        <h1 className="text-center text-2xl font-bold text-slate-800">Login</h1>
        <p className="mt-1 text-center text-xs text-slate-500">
          Geo Attendance Viewer
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm bg-blue-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Password with Eye Toggle */}
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border px-3 py-2 pr-10 text-sm bg-blue-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-700"
              >
                {showPassword ? (
                  // Eye Open
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 
                      0 8.268 2.943 9.542 7-1.274 4.057-5.065 
                      7-9.542 7-4.477 
                      0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  // Eye Closed
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 
                      16.06 7.024 19 12 19c1.676 0 3.275-.33 
                      4.727-.927M20.02 15.777A10.45 10.45 0 0022.066 
                      12C20.774 7.94 16.976 5 12 5c-1.676 
                      0-3.275.33-4.727.927" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                      d="M3 3l18 18" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Error Box */}
          <div className="min-h-[34px]">
            {error && (
              <p className="rounded-lg bg-rose-100 border border-rose-300 p-2 text-xs text-rose-700">
                {error}
              </p>
            )}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full rounded-lg 
              bg-green-600 
              hover:bg-green-700 
              active:bg-green-800
              disabled:bg-green-300
              text-white 
              font-semibold 
              py-2.5 
              shadow-sm 
              transition-all
              disabled:cursor-not-allowed
            "
          >
            {loading ? 'Logging in…' : 'Login'}
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-4 text-center text-xs text-slate-600">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>

      {/* Footer Branding */}
      <p className="mt-6 text-[10px] text-slate-500 opacity-75 tracking-wide text-center">
        Designed by <span className="font-semibold text-slate-700">TrackTechBytezz</span>
      </p>
    </div>
  );
}
