import useSWR from 'swr';
import api from '../services/api';

export default function AdminSessionsManagement() {
  const { data, error } = useSWR('/admin/coaching-sessions', (url) => api.get(url).then(r => r.data));

  if (error) return <div className="text-red-500">Failed to load sessions.</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div className="card mt-10 p-6">
      <h2 className="text-2xl font-bold mb-6 text-primary-400">Sessions Management</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((session: any) => {
          const statusClass =
            (session.status === 'confirmed'
              ? 'bg-green-700 text-green-300'
              : session.status === 'pending'
              ? 'bg-yellow-700 text-yellow-300'
              : 'bg-gray-700 text-gray-300') +
            ' px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide';
          return (
            <div key={session.id} className="bg-dark-800 rounded-xl shadow-lg p-6 flex flex-col items-center border-2 border-dark-600 relative group hover:scale-105 transition-all duration-300">
              <div className="w-28 h-28 mb-4 flex items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-300 border-4 border-primary-400 overflow-hidden">
                {/* Placeholder for image or icon */}
                <span className="text-6xl">🎤</span>
              </div>
              <h3 className="text-xl font-bold text-primary-300 mb-2 text-center">{session.title}</h3>
              <div className="text-gray-400 text-sm mb-2 text-center">Coach: <span className="text-primary-400 font-semibold">{session.coach?.name || 'N/A'}</span></div>
              <div className="text-xs text-gray-500 mb-2 text-center">{session.coach?.email}</div>
              <div className="flex items-center gap-2 mb-2">
                <span className={statusClass}>{session.status}</span>
                <span className="bg-dark-700 text-primary-400 px-2 py-1 rounded text-xs">{session.scheduled_at ? new Date(session.scheduled_at).toLocaleString() : 'TBA'}</span>
              </div>
              <div className="flex items-center gap-4 mb-2">
                <span className="bg-dark-700 text-gray-300 px-3 py-1 rounded text-xs">{session.duration_minutes || 'N/A'} min</span>
                <span className="bg-dark-700 text-primary-300 px-3 py-1 rounded text-xs">{session.price ? `${session.price} MAD` : 'Free'}</span>
              </div>
              {/* Add image upload or display here if available */}
            </div>
          );
        })}
      </div>
    </div>
  );
}
