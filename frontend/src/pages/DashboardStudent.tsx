import useSWR from 'swr';
import api from '../services/api';

const fetcher = (url: string) => api.get(url).then(r => r.data);

export default function DashboardStudent() {
  const { data } = useSWR('/student/dashboard', fetcher);
  const user = data?.user;

  const handleSignOut = async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
  };

  return (
    <div className="min-h-screen animated-bg">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-gray-300 text-lg">Ready to continue your DJ journey?</p>
          </div>
          <button 
            onClick={handleSignOut}
            className="btn-secondary"
          >
            Sign Out
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">🎧</span>
              </div>
              <h2 className="text-xl font-bold text-primary-300">My Courses</h2>
            </div>
            <p className="text-gray-300 mb-4">Continue your enrolled courses and track progress</p>
            <div className="text-sm text-gray-400">
              <span className="text-primary-300">{data?.enrollments?.length || 0} Active</span>
            </div>
          </div>
          
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">🎵</span>
              </div>
              <h2 className="text-xl font-bold text-primary-400">Coaching Sessions</h2>
            </div>
            <p className="text-gray-300 mb-4">Book 1-on-1 sessions with expert DJs</p>
            <div className="text-sm text-gray-400">
              <span className="text-primary-300">{data?.coaching_sessions?.length || 0} Scheduled</span>
            </div>
          </div>
          
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">💬</span>
              </div>
              <h2 className="text-xl font-bold text-primary-300">Messages</h2>
            </div>
            <p className="text-gray-300 mb-4">Chat with your coaches directly</p>
            <div className="text-sm text-gray-400">
              <span className="text-primary-300">Click the message button to start chatting!</span>
            </div>
          </div>
          
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">📊</span>
              </div>
              <h2 className="text-xl font-bold text-primary-300">Progress</h2>
            </div>
            <p className="text-gray-300 mb-4">Track your learning achievements</p>
            <div className="text-sm text-gray-400">
              <span className="text-primary-300">75% Complete</span> • <span>12 Badges</span>
            </div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="card mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Enrolled Courses</h3>
          {data?.enrollments?.length > 0 ? (
            <div className="space-y-4">
              {data.enrollments.map((enrollment: any) => (
                <div key={enrollment.id} className="flex items-center p-4 bg-dark-700 rounded-lg">
                  <div className="w-10 h-10 bg-primary-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-sm">🎧</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{enrollment.course?.title}</p>
                    <p className="text-gray-400 text-sm">Progress: {enrollment.progress_percentage || 0}%</p>
                  </div>
                  <div className="text-primary-300 text-sm font-medium">
                    {enrollment.status === 'active' ? 'Active' : 'Completed'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No enrolled courses yet. Start your journey!</p>
          )}
        </div>

        {/* Coaching Sessions */}
        <div className="card">
          <h3 className="text-2xl font-bold text-white mb-6">Coaching Sessions</h3>
          {data?.coaching_sessions?.length > 0 ? (
            <div className="space-y-4">
              {data.coaching_sessions.map((session: any) => (
                <div key={session.id} className="flex items-center p-4 bg-dark-700 rounded-lg">
                  <div className="w-10 h-10 bg-primary-300 rounded-full flex items-center justify-center mr-4">
                    <span className="text-sm">🎵</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{session.title}</p>
                    <p className="text-gray-400 text-sm">Scheduled: {new Date(session.scheduled_at).toLocaleDateString()}</p>
                  </div>
                  <div className="text-primary-300 text-sm font-medium">
                    {session.status}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No coaching sessions scheduled. Book one today!</p>
          )}
        </div>
      </div>
    </div>
  );
}


