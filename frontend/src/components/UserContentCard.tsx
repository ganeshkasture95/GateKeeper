import { useQuery } from '@tanstack/react-query';
import { getUserContent } from '../api/contentApi';

export default function UserContentCard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['userContent'],
    queryFn: getUserContent,
  });

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">👤</span>
        <h2 className="text-lg font-semibold text-slate-800">User Area</h2>
        <span className="ml-auto text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
          USER + ADMIN
        </span>
      </div>

      {isLoading && (
        <p className="text-slate-400 text-sm animate-pulse">Fetching content…</p>
      )}
      {isError && (
        <p className="text-rose-500 text-sm">Failed to load user content.</p>
      )}
      {data && (
        <p className="text-slate-600">{data.message}</p>
      )}
    </div>
  );
}
