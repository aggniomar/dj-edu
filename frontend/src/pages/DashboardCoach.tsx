import React, { useState } from 'react';
import useSWR, { mutate } from 'swr';
import api from '../services/api';




export default function DashboardCoach() {
  const { data, error } = useSWR('/coach/dashboard', (url: string) => api.get(url).then((r: any) => r.data));
  const user = data?.user;
  const pendingApproval = error?.response?.status === 403 && error?.response?.data?.pending_approval;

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

  if (pendingApproval) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center p-6">
        <div className="card max-w-lg w-full text-center">
          <div className="text-6xl mb-4">⏳</div>
          <h1 className="text-3xl font-bold gradient-text mb-4">Application pending</h1>
          <p className="text-gray-300 mb-6">
            Thanks for applying to coach! An admin needs to approve your account before you can
            publish courses and coaching sessions. Please check back later.
          </p>
          <button onClick={handleSignOut} className="btn-secondary">Sign Out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-bg">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Coach Dashboard</h1>
            <p className="text-gray-300 text-lg">Welcome back, {user?.name}! Manage your courses and sessions.</p>
          </div>
          <button 
            onClick={handleSignOut}
            className="btn-secondary"
          >
            Sign Out
          </button>
        </div>
        {/* My Courses */}
        <div className="card mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">My Courses</h3>
          {data?.courses?.length > 0 ? (
            <div className="space-y-4">
              {data.courses.map((course: any) => (
                <div key={course.id} className="flex items-center p-4 bg-dark-700 rounded-lg">
                  <div className="w-10 h-10 bg-primary-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-sm">🎧</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{course.title}</p>
                    <p className="text-gray-400 text-sm">Students: {course.enrollment_count || 0}</p>
                  </div>
                  <div className="text-primary-300 text-sm font-medium">
                    {course.is_published ? 'Published' : 'Draft'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No courses created yet. Start teaching!</p>
          )}
        </div>
        {/* Coaching Sessions CRUD */}
        <div className="card mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">My Coaching Sessions</h3>
          <SessionForm onCreated={() => mutate('/coach/dashboard')} coachId={user?.id} />
          {data?.coaching_sessions?.length > 0 ? (
            <div className="space-y-4 mt-8">
              {data.coaching_sessions.map((session: any) => (
                <SessionItem key={session.id} session={session} onChanged={() => mutate('/coach/dashboard')} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No coaching sessions created yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

interface SessionFormProps {
  onCreated: () => void;
  coachId: number;
}

function SessionForm({ onCreated, coachId }: SessionFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    scheduled_at: '',
    duration_minutes: '',
    price: '',
    publish: false,
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, type, value, checked } = e.target as HTMLInputElement;
    setForm(f => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/coaching-sessions', {
        ...form,
        coach_id: coachId,
        scheduled_at: form.scheduled_at ? new Date(form.scheduled_at).toISOString() : null,
        status: form.publish ? 'confirmed' : 'pending',
      });
      setForm({ title: '', description: '', scheduled_at: '', duration_minutes: '', price: '', publish: false });
      setOpen(false);
      onCreated();
    } catch (err) {
      alert('Error creating session');
    }
    setLoading(false);
  };
  return (
    <div className="mb-6">
      <button className="btn-primary mb-4" onClick={() => setOpen((o: boolean) => !o)}>{open ? 'Cancel' : 'Create New Session'}</button>
      {open && (
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Create New Coaching Session</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Session Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  placeholder="Enter session title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Scheduled At</label>
                <input
                  type="datetime-local"
                  name="scheduled_at"
                  value={form.scheduled_at}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Duration (Minutes)</label>
                <input
                  type="number"
                  name="duration_minutes"
                  value={form.duration_minutes}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  placeholder="Enter duration in minutes"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Price (MAD)</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  placeholder="Enter price (optional)"
                />
              </div>
              <div className="flex items-center mt-8">
                <input
                  type="checkbox"
                  id="publish-create"
                  name="publish"
                  checked={form.publish}
                  onChange={handleChange}
                  className="w-4 h-4 text-primary-400 bg-dark-700 border-dark-600 rounded focus:ring-primary-400 focus:ring-2"
                />
                <label htmlFor="publish-create" className="ml-2 text-sm font-medium text-gray-300">Publish</label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                placeholder="Enter session description"
              />
            </div>
            <div className="flex gap-4">
              <button className="btn-primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Session'}</button>
              <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

interface SessionItemProps {
  session: any;
  onChanged: () => void;
}

function SessionItem({ session, onChanged }: SessionItemProps) {
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({
    ...session,
    publish: session.status === 'confirmed',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, type, value, checked } = e.target as HTMLInputElement;
    setForm((f: typeof form) => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/coaching-sessions/${session.id}`, {
        ...form,
        scheduled_at: form.scheduled_at ? new Date(form.scheduled_at).toISOString() : null,
        status: form.publish ? 'confirmed' : 'pending',
      });
      setEdit(false);
      onChanged();
    } catch (err) {
      alert('Error updating session');
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await api.delete(`/coaching-sessions/${session.id}`);
      onChanged();
    } catch (err) {
      alert('Error deleting session');
    }
    setLoading(false);
  };

  const handleTogglePublish = async () => {
    setLoading(true);
    try {
      const newStatus = session.status === 'confirmed' ? 'pending' : 'confirmed';
      await api.put(`/coaching-sessions/${session.id}`, { status: newStatus });
      onChanged();
    } catch (err) {
      alert('Error updating status');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 p-4 bg-dark-700 rounded-lg">
      {edit ? (
        <div className="card mb-4 w-full">
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Session Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  placeholder="Enter session title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Scheduled At</label>
                <input
                  type="datetime-local"
                  name="scheduled_at"
                  value={form.scheduled_at ? form.scheduled_at.slice(0, 16) : ''}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Duration (Minutes)</label>
                <input
                  type="number"
                  name="duration_minutes"
                  value={form.duration_minutes}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  placeholder="Enter duration in minutes"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Price (MAD)</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  placeholder="Enter price (optional)"
                />
              </div>
              <div className="flex items-center mt-8">
                <input
                  type="checkbox"
                  id="publish-edit"
                  name="publish"
                  checked={form.publish}
                  onChange={handleChange}
                  className="w-4 h-4 text-primary-400 bg-dark-700 border-dark-600 rounded focus:ring-primary-400 focus:ring-2"
                />
                <label htmlFor="publish-edit" className="ml-2 text-sm font-medium text-gray-300">Publish</label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                placeholder="Enter session description"
              />
            </div>
            <div className="flex gap-4">
              <button className="btn-primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
              <button className="btn-secondary" type="button" onClick={() => setEdit(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <>
          <div className="flex-1">
            <div className="font-bold text-white">{session.title}</div>
            <div className="text-gray-400 text-sm">{session.scheduled_at ? new Date(session.scheduled_at).toLocaleString() : ''}</div>
            <div className="text-gray-400 text-sm">Status: <span className={session.status === 'confirmed' ? 'text-green-400' : 'text-yellow-400'}>{session.status}</span></div>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary" onClick={() => setEdit(true)}>Edit</button>
            <button className="btn-danger" onClick={handleDelete} disabled={loading}>Delete</button>
            <button className="btn-primary" onClick={handleTogglePublish} disabled={loading}>
              {session.status === 'confirmed' ? 'Unpublish' : 'Publish'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}


