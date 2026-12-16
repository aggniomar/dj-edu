import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  is_verified: boolean;
  created_at: string;
  bio?: string;
  specializations?: string[];
}

interface UserFormData {
  name: string;
  email: string;
  password?: string;
  role: string;
  is_verified: boolean;
  bio?: string;
  specializations?: string[];
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<UserFormData>();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      console.log('API Response:', res.data); // Debug log
      // Handle paginated response - users are in res.data.data
      const usersData = res.data.data || res.data;
      console.log('Users data:', usersData); // Debug log
      setUsers(Array.isArray(usersData) ? usersData : []);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  const handleToggleVerification = async (user: User) => {
    try {
      await api.put(`/admin/users/${user.id}`, {
        is_verified: !user.is_verified
      });
      setUsers(users.map(u => 
        u.id === user.id ? { ...u, is_verified: !user.is_verified } : u
      ));
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  };

  const handleApprove = async (user: User) => {
    try {
      const res = await api.patch(`/admin/users/${user.id}/approve`);
      setUsers(users.map(u => (u.id === user.id ? { ...u, ...res.data } : u)));
    } catch (error) {
      console.error('Failed to approve coach:', error);
    }
  };

  const handleReject = async (user: User) => {
    if (!window.confirm(`Reject ${user.name}'s coach application? The account becomes a student account.`)) return;
    try {
      const res = await api.patch(`/admin/users/${user.id}/reject`);
      setUsers(users.map(u => (u.id === user.id ? { ...u, ...res.data } : u)));
    } catch (error) {
      console.error('Failed to reject coach:', error);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setValue('name', user.name);
    setValue('email', user.email);
    setValue('role', user.role);
    setValue('is_verified', user.is_verified);
    setValue('bio', user.bio || '');
    setValue('specializations', user.specializations || []);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingUser(null);
    reset();
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingUser(null);
    reset();
  };

  const onSubmit = async (data: UserFormData) => {
    try {
      if (editingUser) {
        // Update existing user
        const response = await api.put(`/admin/users/${editingUser.id}`, data);
        setUsers(users.map(u => u.id === editingUser.id ? response.data : u));
      } else {
        // Create new user
        const response = await api.post('/admin/users', data);
        setUsers([response.data, ...users]);
      }
      handleCloseForm();
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  };

  if (loading) return (
    <div className="min-h-screen animated-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-accent-main border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-300 text-lg">Loading users...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen animated-bg">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          
            <h1 className="text-4xl font-bold gradient-text mb-2">User Management</h1>
            <p className="text-gray-300 text-lg">Manage RaveClub Academy users and permissions</p>
          </div>
          <button 
            onClick={handleAddNew}
            className="btn-primary"
          >
            Add User
          </button>
        </div>

      {/* User Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="card w-full max-w-md mx-4">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editingUser ? 'Edit User' : 'Add New User'}
            </h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input
                  {...register('name', { required: 'Name is required' })}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors"
                  type="text"
                  placeholder="Enter full name"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{String(errors.name.message)}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  {...register('email', { required: 'Email is required' })}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors"
                  type="email"
                  placeholder="Enter email address"
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{String(errors.email.message)}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Password {editingUser && '(leave blank to keep current)'}</label>
                <input
                  {...register('password')}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors"
                  type="password"
                  placeholder="Enter password"
                />
                {errors.password && <p className="text-red-400 text-sm mt-1">{String(errors.password.message)}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                <select
                  {...register('role', { required: 'Role is required' })}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors"
                >
                  <option value="">Choose role</option>
                  <option value="student">🎧 Student</option>
                  <option value="coach">🎵 Coach</option>
                  <option value="admin">⚡ Admin</option>
                </select>
                {errors.role && <p className="text-red-400 text-sm mt-1">{String(errors.role.message)}</p>}
              </div>

              <div>
                <label className="flex items-center text-gray-300">
                  <input
                    {...register('is_verified')}
                    type="checkbox"
                    className="mr-3 w-4 h-4 text-accent-main bg-dark-700 border-dark-600 rounded focus:ring-accent-main focus:ring-2"
                  />
                  Verified User
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Bio (optional)</label>
                <textarea
                  {...register('bio')}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors"
                  rows={3}
                  placeholder="Enter user bio"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  {editingUser ? 'Update User' : 'Create User'}
                </button>
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-dark-600">
            <thead className="bg-dark-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-dark-800 divide-y divide-dark-600">
              {(users || []).map((user) => (
                <tr key={user.id} className="hover:bg-dark-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      user.role === 'admin' ? 'bg-accent-main/20 text-accent-light border border-accent-main/30' :
                      user.role === 'coach' ? 'bg-accent-light/20 text-accent-main border border-accent-light/30' :
                      'bg-accent-main/20 text-accent-light border border-accent-main/30'
                    }`}>
                      {user.role === 'admin' ? '⚡ Admin' : user.role === 'coach' ? '🎵 Coach' : '🎧 Student'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {user.role === 'coach' && !user.is_verified ? (
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                          ⏳ Pending coach
                        </span>
                        <button
                          onClick={() => handleApprove(user)}
                          className="px-3 py-1 text-xs font-semibold rounded-full bg-green-500/20 text-green-300 border border-green-500/30 hover:bg-green-500/30"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(user)}
                          className="px-3 py-1 text-xs font-semibold rounded-full bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                    <button
                      onClick={() => handleToggleVerification(user)}
                      className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
                        user.is_verified 
                          ? 'bg-accent-light/20 text-accent-light border border-accent-light/30 hover:bg-accent-light/30' 
                          : 'bg-accent-main/20 text-accent-main border border-accent-main/30 hover:bg-accent-main/30'
                      }`}
                    >
                      {user.is_verified ? '✓ Verified' : '⏳ Pending'}
                    </button>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                    <button
                      onClick={() => handleEdit(user)}
                      className="text-accent-light hover:text-accent-main transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
