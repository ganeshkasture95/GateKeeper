import Navbar from '../components/Navbar';
import UserContentCard from '../components/UserContentCard';
import AdminContentCard from '../components/AdminContentCard';
import { useAuth } from '../hooks/useAuth';

export default function DashboardPage() {
  const { name, role } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {name ?? 'User'} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            You are signed in as <span className="font-medium">{role}</span>.
          </p>
        </div>

        <div className="grid gap-5">
          <UserContentCard />
          {role === 'ADMIN' && <AdminContentCard />}
        </div>
      </main>
    </div>
  );
}
