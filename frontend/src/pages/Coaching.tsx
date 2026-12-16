import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import useSWR from 'swr';
import api from '../services/api';

export default function Coaching() {
  // Fetch published coaching sessions
  const { data: sessions } = useSWR('coaching-sessions?status=confirmed', (url) => api.get(url).then(r => r.data));
  const navigate = useNavigate();
  // Track booking state per session
  const [bookedMap, setBookedMap] = useState<{ [id: number]: 'booked' | 'taken' }>({});
  const handleBook = async (sessionId: number) => {
    try {
      await api.post(`/coaching-sessions/${sessionId}/book`);
      setBookedMap((prev) => ({ ...prev, [sessionId]: 'booked' }));
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 401) {
        navigate('/login');
      } else if (status === 409) {
        setBookedMap((prev) => ({ ...prev, [sessionId]: 'taken' }));
      } else {
        alert('Failed to book session.');
      }
    }
  };

  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-400/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text neon-text">
            COACHING
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Get personalized 1-on-1 coaching sessions with expert DJs and producers.
            Accelerate your learning with direct feedback and guidance.
          </p>
        </div>
      </section>

      {/* Published Coaching Sessions Section */}
      {sessions && sessions.data && sessions.data.length > 0 && (
        <section className="py-20 bg-gradient-to-br from-primary-400/10 to-accent-main/10">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12 text-primary-300">
              Available Coaching Sessions
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sessions.data.map((session: any) => {
                const booked = bookedMap[session.id];
                return (
                  <div
                    key={session.id}
                    className={`card group hover:scale-105 transition-all duration-300 flex flex-col items-center p-6 border-4 border-primary-400/40 shadow-primary-400/10`}
                  >
                    <div className="w-28 h-28 mb-4 flex items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-300 overflow-hidden relative">
                      {/* Placeholder for image or icon */}
                      <span className="text-6xl">🎤</span>
                      <span className="absolute top-2 right-2 text-green-400 text-2xl" title="Published">✔️</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary-300 mb-2 text-center">{session.title}</h3>
                    <div className="text-gray-400 text-sm mb-2 text-center">Coach: <span className="text-primary-400 font-semibold">{session.coach?.name || 'N/A'}</span></div>
                    <div className="text-gray-300 mb-4 text-center">{session.description}</div>
                    <div className="flex justify-between items-center w-full mb-2">
                      <span className="text-sm text-primary-400 font-medium">{session.scheduled_at ? new Date(session.scheduled_at).toLocaleString() : 'TBA'}</span>
                      <span className="text-sm text-gray-400">{session.duration_minutes || 'TBA'} min</span>
                    </div>
                    <div className="flex justify-between items-center w-full mb-2">
                      <span className="text-lg font-bold text-primary-300">{session.price ? `${session.price} MAD` : 'Free'}</span>
                    </div>
                    {!booked && (
                      <button
                        className="btn-primary mt-4 w-full"
                        onClick={() => handleBook(session.id)}
                      >
                        Book
                      </button>
                    )}
                    {booked === 'booked' && (
                      <div className="mt-4 w-full text-center text-green-400 font-semibold">Booked!</div>
                    )}
                    {booked === 'taken' && (
                      <div className="mt-4 w-full text-center text-yellow-400 font-semibold">Already booked</div>
                    )}
                    {/* Add image upload or display here if available */}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* No Coaching Available Section */}
      {!(sessions && sessions.data && sessions.data.length > 0) && (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="card mb-12">
              <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-primary-400 to-primary-300 rounded-full flex items-center justify-center">
                <span className="text-4xl">🎯</span>
              </div>
              <h2 className="text-3xl font-bold mb-6 text-primary-300">
                No Coaching Sessions Available Yet
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We're currently setting up our coaching program! Our expert instructors are preparing 
                to offer personalized 1-on-1 sessions that will help you master DJing and music production.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <Link to="/register" className="btn-primary text-lg px-8 py-4">
                  Join Early Access
                </Link>
                <Link to="/courses" className="btn-secondary text-lg px-8 py-4">
                  View Coming Courses
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Coming Soon Coaching Types */}
      <section className="py-20 bg-dark-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Coaching Types Coming Soon
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎧</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">DJ Fundamentals</h3>
              <p className="text-gray-300 mb-4">Learn the basics of DJing, beatmatching, mixing, and equipment setup with personalized guidance.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • 1-on-1 Sessions</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎛️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Music Production</h3>
              <p className="text-gray-300 mb-4">Master music production software, sound design, and track creation with expert feedback.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • 1-on-1 Sessions</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎪</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">Live Performance</h3>
              <p className="text-gray-300 mb-4">Develop stage presence, crowd reading skills, and live performance techniques.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • 1-on-1 Sessions</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎤</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Advanced Techniques</h3>
              <p className="text-gray-300 mb-4">Master advanced DJ techniques, scratching, and genre-specific mixing styles.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • 1-on-1 Sessions</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">Career Guidance</h3>
              <p className="text-gray-300 mb-4">Get advice on building your DJ career, networking, and industry connections.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • 1-on-1 Sessions</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎵</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Genre Specialization</h3>
              <p className="text-gray-300 mb-4">Deep dive into specific genres like EDM, House, Techno, or Hip-Hop with genre experts.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • 1-on-1 Sessions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Coaching Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Why Choose 1-on-1 Coaching?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Personalized Learning</h3>
              <p className="text-gray-300">
                Get customized lessons tailored to your skill level, goals, and learning style. No one-size-fits-all approach.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-400">Faster Progress</h3>
              <p className="text-gray-300">
                Accelerate your learning with direct feedback, instant corrections, and focused attention on your specific needs.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Expert Mentorship</h3>
              <p className="text-gray-300">
                Learn from industry professionals who have real-world experience and can share insider tips and techniques.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-800/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-300">
            Ready for Personalized Coaching?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Be the first to know when our coaching sessions become available. Join our early access program today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Join Early Access
            </Link>
            <Link to="/courses" className="btn-secondary text-lg px-8 py-4">
              View Coming Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
