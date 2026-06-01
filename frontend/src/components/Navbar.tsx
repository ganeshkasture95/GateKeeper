import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { name, role, logout } = useAuth();

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold tracking-tight text-indigo-400">GateKeeper</span>
        {role && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              role === 'ADMIN'
                ? 'bg-rose-600 text-white'
                : 'bg-indigo-600 text-white'
            }`}
          >
            {role}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        {name && <span className="text-sm text-slate-300">Hi, {name}</span>}
        <button
          onClick={logout}
          className="text-sm bg-slate-700 hover:bg-slate-600 transition-colors px-3 py-1.5 rounded-md"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
