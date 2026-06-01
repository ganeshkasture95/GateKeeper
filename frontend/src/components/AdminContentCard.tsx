import { useQuery } from '@tanstack/react-query';
import { getAdminContent } from '../api/contentApi';

export default function AdminContentCard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['adminContent'],
    queryFn: getAdminContent,
  });

  return (
    <div className="bg-white border border-rose-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">🛡️</span>
        <h2 className="text-lg font-semibold text-slate-800">Admin Area</h2>
        <span className="ml-auto text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-medium">
          ADMIN only
        </span>
      </div>

      {isLoading && (
        <p className="text-slate-400 text-sm animate-pulse">Fetching content…</p>
      )}
      {isError && (
        <p className="text-rose-500 text-sm">Failed to load admin content.</p>
      )}
      {data && (
        <p className="text-slate-600">{data.message}</p>
      )}
    </div>
  );
}
