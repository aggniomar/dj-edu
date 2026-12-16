import useSWR from 'swr';
import { Link } from 'react-router-dom';
import api from '../services/api';

const fetcher = (url: string) => api.get(url).then(r => r.data);

export default function DashboardAdmin() {
  const { data } = useSWR('/admin/dashboard', fetcher);
  const stats = data?.stats || {};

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
            <h1 className="text-4xl font-bold gradient-text mb-2">Admin Dashboard</h1>
            <p className="text-gray-300 text-lg">Manage RaveClub Academy platform and users</p>
          </div>
          <button 
            onClick={handleSignOut}
            className="btn-secondary"
          >
            Sign Out
          </button>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {Object.entries(stats).map(([k,v]) => (
            <div key={k} className="card text-center">
              <div className="text-sm text-gray-400 mb-2">{k}</div>
              <div className="text-3xl font-bold text-primary-300">{v as any}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-2xl font-bold text-primary-300">User Management</h3>
            </div>
            <p className="text-gray-300 mb-6">Manage users, approve coaches, and handle registrations.</p>
            <Link 
              to="/admin/users" 
              className="btn-primary"
            >
              Manage Users
            </Link>
          </div>

          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-2xl font-bold text-primary-400">Course Management</h3>
            </div>
            <p className="text-gray-300 mb-6">Review and manage all courses on the platform.</p>
            <Link 
              to="/admin/courses" 
              className="btn-primary"
            >
              Manage Courses
            </Link>
          </div>

          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">🎤</span>
              </div>
              <h3 className="text-2xl font-bold text-primary-400">Sessions Management</h3>
            </div>
            <p className="text-gray-300 mb-6">View and manage all coaching sessions dropped by coaches.</p>
            <Link 
              to="/admin/sessions" 
              className="btn-primary"
            >
              Manage Sessions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


