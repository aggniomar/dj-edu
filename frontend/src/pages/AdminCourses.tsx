import { useEffect, useState } from 'react';
import useSWR from 'swr';
import api from '../services/api';
import { useToast } from '../components/Toast';

const fetcher = (url: string) => api.get(url).then(r => r.data);

interface Course {
  id: number;
  title: string;
  description: string;
  skill_level: string;
  duration_minutes?: number;
  format?: 'self_paced' | 'live_class' | 'workshop' | 'bootcamp';
  price: number;
  genre_id: number | null;
  is_published: boolean;
}

export default function AdminCourses() {
  const { data, mutate } = useSWR('/admin/courses', fetcher);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const { showToast } = useToast();
  const [genres, setGenres] = useState<Array<{id:number; name:string}>>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skill_level: 'beginner',
    format: 'self_paced',
    duration_hours: '',
    price: '',
    genre_id: '',
    is_published: false
  });

  const handleInputChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const res = await api.get('/genres');
        setGenres(res.data || []);
      } catch (err) {
        console.error('Failed to load genres', err);
      }
    };
    loadGenres();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      // Prepare payload with correct types
      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        skill_level: formData.skill_level,
        format: formData.format,
        duration_hours: formData.duration_hours ? parseInt(formData.duration_hours as any, 10) : 0,
        price: formData.price ? parseFloat(formData.price as any) : 0,
        genre_id: formData.genre_id ? parseInt(formData.genre_id as any, 10) : null,
        is_published: !!formData.is_published,
      } as any;

      if (editingCourse) {
        await api.put(`/admin/courses/${editingCourse.id}`, payload);
        showToast('Course updated successfully!', 'success');
      } else {
        await api.post('/admin/courses', payload);
        showToast('Course created successfully!', 'success');
      }
      mutate();
      setShowForm(false);
      setEditingCourse(null);
      setFormData({
        title: '',
        description: '',
        skill_level: 'beginner',
        format: 'self_paced',
        duration_hours: '',
        price: '',
        genre_id: '',
        is_published: false
      });
    } catch (error: any) {
      console.error('Error saving course:', error);
      const msg = error?.response?.data?.message
        || (error?.response?.data?.errors && Object.values(error.response.data.errors).flat().join(' '))
        || 'Failed to save course. Please try again.';
      showToast(String(msg), 'error');
    }
  };

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      skill_level: course.skill_level,
      format: (course as any).format || 'self_paced',
      duration_hours: (course as any).duration_minutes != null ? Math.round(((course as any).duration_minutes as number) / 60).toString() : '',
      price: (course.price != null ? course.price : '').toString(),
      genre_id: course.genre_id?.toString() || '',
      is_published: course.is_published
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await api.delete(`/admin/courses/${id}`);
        showToast('Course deleted successfully!', 'success');
        mutate();
      } catch (error) {
        console.error('Error deleting course:', error);
        showToast('Failed to delete course. Please try again.', 'error');
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCourse(null);
    setFormData({
      title: '',
      description: '',
      skill_level: 'beginner',
      format: 'self_paced',
      duration_hours: '',
      price: '',
      genre_id: '',
      is_published: false
    });
  };

  return (
    <div className="min-h-screen animated-bg">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Course Management</h1>
            <p className="text-gray-300 text-lg">Create, edit, and manage courses for RaveClub Academy</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            Add New Course
          </button>
        </div>

        {/* Course Form */}
        {showForm && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editingCourse ? 'Edit Course' : 'Create New Course'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Course Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                    placeholder="Enter course title"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Skill Level</label>
                  <select
                    name="skill_level"
                    value={formData.skill_level}
                    onChange={handleInputChange}
                    className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="masterclass">Masterclass</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Format</label>
                  <select
                    name="format"
                    value={(formData as any).format}
                    onChange={handleInputChange}
                    className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  >
                    <option value="self_paced">Self-paced</option>
                    <option value="live_class">Live class</option>
                    <option value="workshop">Workshop</option>
                    <option value="bootcamp">Bootcamp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Duration (Hours)</label>
                  <input
                    type="number"
                    name="duration_hours"
                    value={formData.duration_hours}
                    onChange={handleInputChange}
                    className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                    placeholder="Enter duration in hours"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Price (MAD)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                    placeholder="Enter price in MAD"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
                  <select
                    name="genre_id"
                    value={formData.genre_id}
                    onChange={handleInputChange}
                    className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  >
                    <option value="">Select Genre</option>
                    {genres.map(g => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="is_published"
                    checked={formData.is_published}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-400 bg-dark-700 border-dark-600 rounded focus:ring-primary-400 focus:ring-2"
                  />
                  <label className="ml-2 text-sm font-medium text-gray-300">Published</label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                  placeholder="Enter course description"
                  required
                />
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary">
                  {editingCourse ? 'Update Course' : 'Create Course'}
                </button>
                <button type="button" onClick={handleCancel} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Courses List */}
        <div className="card">
          <h2 className="text-2xl font-bold text-white mb-6">All Courses</h2>
          {data?.courses?.length > 0 ? (
            <div className="space-y-4">
              {data.courses.map((course: Course) => (
                <div key={course.id} className="flex items-center p-4 bg-dark-700 rounded-lg">
                  <div className="w-12 h-12 bg-primary-400 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-lg">🎧</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium text-lg">{course.title}</h3>
                    <p className="text-gray-400 text-sm mb-1">{course.description}</p>
                    <div className="flex gap-4 text-sm text-gray-400">
                      <span>Level: {course.skill_level}</span>
                      <span>Format: {(course as any).format || '—'}</span>
                      <span>Duration: {((course as any).duration_minutes != null ? Math.round(((course as any).duration_minutes as number) / 60) : 0)}h</span>
                      <span>Price: {course.price} MAD</span>
                      <span className={`px-2 py-1 rounded text-xs ${
                        course.is_published 
                          ? 'bg-green-600 text-white' 
                          : 'bg-yellow-600 text-white'
                      }`}>
                        {course.is_published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(course)}
                      className="px-3 py-1 bg-primary-400 text-white rounded text-sm hover:bg-primary-300 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(course.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-500 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-dark-700 rounded-full flex items-center justify-center">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Courses Yet</h3>
              <p className="text-gray-400 mb-4">Start building your course library by creating your first course.</p>
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary"
              >
                Create First Course
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
