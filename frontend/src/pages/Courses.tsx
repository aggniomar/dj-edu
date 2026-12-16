import { Link } from 'react-router-dom';
import { useState } from 'react';
import useSWR from 'swr';
import api from '../services/api';

const fetcher = (url: string) => api.get(url).then(r => r.data);

export default function Courses() {
  const { data, isLoading } = useSWR('/courses', fetcher);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  // Track enrolled state per course
  const [enrolledMap, setEnrolledMap] = useState<{ [id: number]: boolean }>({});
  const handleEnroll = async (courseId: number) => {
    try {
      await api.post(`/courses/${courseId}/enroll`);
      setEnrolledMap((prev) => ({ ...prev, [courseId]: true }));
    } catch (err) {
      alert('Failed to enroll.');
    }
  };

  const courses = data?.data || [];

  const filteredCourses = courses.filter((course: any) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === '' || course.genre?.name === selectedGenre;
    const matchesLevel = selectedLevel === '' || course.skill_level === selectedLevel;

    return matchesSearch && matchesGenre && matchesLevel;
  });

  const genres = [...new Set(courses.map((course: any) => course.genre?.name).filter(Boolean))] as string[];
  const levels = ['beginner', 'intermediate', 'advanced'];
  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-400/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text neon-text">
            COURSES
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Master every genre of electronic music with our comprehensive course library.
            From beginner basics to advanced production techniques.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="card">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Find Your Perfect Course</h2>
            
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 pl-12 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <span className="text-gray-400">🔍</span>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
                <select
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                >
                  <option value="">All Genres</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Skill Level</label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors"
                >
                  <option value="">All Levels</option>
                  {levels.map((level) => (
                    <option key={level} value={level} className="capitalize">{level}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="text-center">
              <p className="text-gray-300">
                {isLoading ? 'Loading courses...' : `${filteredCourses.length} course${filteredCourses.length !== 1 ? 's' : ''} found`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Display */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400 mb-4"></div>
              <p className="text-gray-300 text-lg">Loading courses...</p>
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course: any) => {
                const publishedClass = course.is_published
                  ? 'border-4 border-green-500 shadow-green-400/30'
                  : 'border-4 border-yellow-500 shadow-yellow-400/30';
                const enrolled = enrolledMap[course.id];
                return (
                  <div
                    key={course.id}
                    className={`card group hover:scale-105 transition-all duration-300 flex flex-col items-center p-6 ${publishedClass}`}
                  >
                    <div className={`w-28 h-28 mb-4 flex items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-300 overflow-hidden relative`}>
                      {/* Placeholder for image or icon */}
                      <span className="text-6xl">🎧</span>
                      {course.is_published && (
                        <span className="absolute top-2 right-2 text-green-400 text-2xl" title="Published">✔️</span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-primary-300 mb-2 text-center">{course.title}</h3>
                    <p className="text-gray-300 mb-4 text-center">{course.description}</p>
                    <div className="flex justify-between items-center w-full mb-2">
                      <span className="text-sm text-primary-400 font-medium capitalize">{course.skill_level}</span>
                      <span className="text-sm text-gray-400">{course.duration_hours}h</span>
                    </div>
                    <div className="flex justify-between items-center w-full mb-2">
                      <span className="text-lg font-bold text-primary-300">{course.price} MAD</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        course.is_published 
                          ? 'bg-green-600 text-white' 
                          : 'bg-yellow-600 text-white'
                      }`}>
                        {course.is_published ? 'Available' : 'Coming Soon'}
                      </span>
                    </div>
                    {course.is_published && !enrolled && (
                      <button
                        className="btn-primary mt-4 w-full"
                        onClick={() => handleEnroll(course.id)}
                      >
                        Enroll
                      </button>
                    )}
                    {enrolled && (
                      <div className="mt-4 w-full text-center text-green-400 font-semibold">Enrolled!</div>
                    )}
                    {/* Add image upload or display here if available */}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-primary-400 to-primary-300 rounded-full flex items-center justify-center">
                <span className="text-4xl">📚</span>
              </div>
              <h2 className="text-3xl font-bold mb-6 text-primary-300">
                {courses.length === 0 ? 'No Courses Available Yet' : 'No Courses Match Your Search'}
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {courses.length === 0 
                  ? "We're currently building our course library! Our expert instructors are working hard to create comprehensive, high-quality courses."
                  : "Try adjusting your search terms or filters to find what you're looking for."
                }
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/register" className="btn-primary text-lg px-8 py-4">
                  Join Early Access
                </Link>
                <Link to="/coaching" className="btn-secondary text-lg px-8 py-4">
                  Book 1-on-1 Coaching
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>


      {/* Early Access Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Early Access Benefits
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Exclusive Access</h3>
              <p className="text-gray-300">
                Be the first to access new courses as they're released. Get early bird pricing and exclusive content.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-400">Direct Feedback</h3>
              <p className="text-gray-300">
                Your input shapes our courses. Help us create the content you want to see and learn from.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Founding Member</h3>
              <p className="text-gray-300">
                Join as a founding member and get lifetime benefits, special recognition, and priority support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-800/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-300">
            Ready to Be Among the First?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our early access program and help us build the ultimate DJ education platform.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Join Early Access
            </Link>
            <Link to="/coaching" className="btn-secondary text-lg px-8 py-4">
              Book Coaching Session
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


