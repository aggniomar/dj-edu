import { Link } from 'react-router-dom';
import './HomeBackground.css';

export default function Home() {
  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-main/10 via-transparent to-accent-light/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="mb-8">
            <h1 className="text-6xl sm:text-8xl font-black mb-6 gradient-text neon-text">
              RAVE
            </h1>
            <h2 className="text-4xl sm:text-6xl font-bold mb-4 text-white">
              Learn. Mix. Master.
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join Morocco's premier DJ academy. Master electronic music production, 
              learn from industry experts, and turn your passion into profession.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Join RaveClub Academy
            </Link>
            <Link to="/courses" className="btn-secondary text-lg px-8 py-4">
              Explore Courses
            </Link>
          </div>

          {/* Genre Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {['EDM', 'House', 'Techno', 'Hip-Hop', 'Trap', 'Drum & Bass'].map((genre, index) => (
              <span 
                key={genre}
                className="px-4 py-2 rounded-full text-sm font-medium bg-dark-700 border border-accent-main/30 text-accent-light hover:bg-accent-main hover:text-white transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-dark-800/50 overflow-hidden">
        {/* Animated 3D Music/DJ SVG Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Vinyl Record */}
          <svg className="absolute top-10 left-10 animate-float-slow glow-white" width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="55" stroke="white" strokeWidth="6" fill="#222" opacity="0.7" />
            <circle cx="60" cy="60" r="20" stroke="white" strokeWidth="3" fill="#444" opacity="0.8" />
            <circle cx="60" cy="60" r="6" fill="white" />
          </svg>
          {/* Headphones */}
          <svg className="absolute bottom-16 right-24 animate-float-medium glow-white" width="100" height="100" viewBox="0 0 100 100" fill="none">
            <path d="M20 60a30 30 0 0 1 60 0" stroke="white" strokeWidth="6" fill="none"/>
            <rect x="10" y="60" width="20" height="30" rx="8" fill="#333" stroke="white" strokeWidth="3" opacity="0.8"/>
            <rect x="70" y="60" width="20" height="30" rx="8" fill="#333" stroke="white" strokeWidth="3" opacity="0.8"/>
          </svg>
          {/* Musical Note */}
          <svg className="absolute top-1/2 left-1/3 animate-float-fast glow-white" width="60" height="60" viewBox="0 0 60 60" fill="none">
            <ellipse cx="20" cy="50" rx="10" ry="6" fill="#fff" opacity="0.7"/>
            <rect x="18" y="10" width="4" height="30" fill="#fff"/>
            <rect x="18" y="10" width="20" height="4" fill="#fff"/>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Why Choose RaveClub Academy?
          </h2>
          <div className="space-y-12">
            {/* Feature 1 */}
            <div className="flex flex-col md:flex-row items-center md:items-stretch gap-8 group">
              <div className="flex-1 order-2 md:order-1 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2 text-accent-light">Expert Instructors</h3>
                <p className="text-gray-300 text-lg">
                  Learn from Morocco's top DJs and producers with years of industry experience.
                </p>
              </div>
              <div className="flex-1 order-1 md:order-2 flex justify-center items-center">
                <div className="w-24 h-24 bg-gradient-to-r from-accent-main to-accent-light rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl cursor-pointer">
                  <span className="text-5xl">🎧</span>
                </div>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="flex flex-col md:flex-row items-center md:items-stretch gap-8 group">
              <div className="flex-1 flex justify-center items-center">
                <div className="w-24 h-24 bg-gradient-to-r from-accent-light to-accent-main rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl cursor-pointer">
                  <span className="text-5xl">🎵</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2 text-accent-main">All Genres</h3>
                <p className="text-gray-300 text-lg">
                  Master every electronic music genre from EDM to Techno, House to Trap.
                </p>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="flex flex-col md:flex-row items-center md:items-stretch gap-8 group">
              <div className="flex-1 order-2 md:order-1 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2 text-accent-light">Career Ready</h3>
                <p className="text-gray-300 text-lg">
                  Get industry connections and opportunities to perform at real events.
                </p>
              </div>
              <div className="flex-1 order-1 md:order-2 flex justify-center items-center">
                <div className="w-24 h-24 bg-gradient-to-r from-accent-main to-accent-light rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl cursor-pointer">
                  <span className="text-5xl">🚀</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

          {/* Launch Story Section */}
          <section className="py-20 bg-dark-800/30">
            <div className="relative max-w-6xl mx-auto px-6">
              {/* Futuristic geometric/artistic background */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-accent-main/60 via-primary-400/40 to-white/10 rounded-full blur-3xl opacity-70 animate-pulse-slow"></div>
                <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-tr from-primary-300/60 via-accent-light/40 to-white/10 rounded-full blur-2xl opacity-60 animate-pulse-fast"></div>
                <svg className="absolute left-1/2 top-0 -translate-x-1/2" width="400" height="80" viewBox="0 0 400 80" fill="none">
                  <ellipse cx="200" cy="40" rx="180" ry="30" fill="url(#ellipseGrad)" opacity="0.18"/>
                  <defs>
                    <linearGradient id="ellipseGrad" x1="0" y1="40" x2="400" y2="40" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00fff0"/>
                      <stop offset="1" stopColor="#ff00ea"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h2 className="text-5xl font-black mb-10 text-center bg-clip-text text-transparent bg-gradient-to-r from-accent-main via-primary-400 to-accent-light drop-shadow-neon">
                The Beginning of Something Big
              </h2>
              <div className="backdrop-blur-xl bg-white/10 border border-accent-main/30 rounded-3xl shadow-2xl p-10 flex flex-col md:flex-row gap-10 items-center">
                <div className="flex-1 text-lg text-white/90">
                  <p className="mb-6 font-semibold text-accent-main text-2xl">RaveClub Academy is brand new!<br/>Be among the first to join Morocco's premier DJ education platform and shape its future.</p>
                  <ul className="space-y-4 mt-6">
                    <li className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-accent-main animate-pulse"></span><span className="font-bold text-primary-400">Early Adopter Benefits:</span> Get exclusive access to new courses and special pricing.</li>
                    <li className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-primary-400 animate-pulse"></span><span className="font-bold text-primary-400">Founding Members:</span> Direct input on platform development and features.</li>
                    <li className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-accent-light animate-pulse"></span><span className="font-bold text-primary-400">Shape the Platform:</span> Your feedback and participation will build the future of DJ education in Morocco.</li>
                  </ul>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="relative w-72 h-72 flex items-center justify-center">
                    <div className="absolute w-full h-full rounded-full bg-gradient-to-br from-accent-main/40 to-primary-400/30 blur-2xl animate-pulse-slow"></div>
                    <img src="/images/launch-dj.png" alt="DJ Launch" className="w-64 h-64 object-contain rounded-2xl shadow-2xl border-4 border-accent-main bg-white/20 backdrop-blur-xl" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Coming Soon Courses Section */}
          <section className="py-20">
            <div className="relative max-w-7xl mx-auto px-6">
              {/* Futuristic background shapes */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute -top-32 right-0 w-96 h-96 bg-gradient-to-br from-primary-400/60 via-accent-main/30 to-white/10 rounded-full blur-3xl opacity-70 animate-pulse-fast"></div>
                <svg className="absolute left-0 bottom-0" width="300" height="120" viewBox="0 0 300 120" fill="none">
                  <rect x="0" y="40" width="300" height="40" rx="20" fill="url(#rectGrad)" opacity="0.13"/>
                  <defs>
                    <linearGradient id="rectGrad" x1="0" y1="60" x2="300" y2="60" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00fff0"/>
                      <stop offset="1" stopColor="#ff00ea"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h2 className="text-5xl font-black mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-accent-main to-accent-light drop-shadow-neon">
                Courses Coming Soon
              </h2>
              <div className="backdrop-blur-xl bg-white/10 border border-primary-400/30 rounded-3xl shadow-2xl p-12 flex flex-col gap-10">
                <div className="grid md:grid-cols-3 gap-10">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-accent-main">EDM & Progressive</h3>
                    <p className="text-white/80">Master the art of building energy, creating drops, and keeping crowds moving with progressive house and big room EDM.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-accent-main">Deep House & Techno</h3>
                    <p className="text-white/80">Learn the fundamentals of four-on-the-floor, minimal mixing, and underground sound design.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-accent-main">Hip-Hop & Trap</h3>
                    <p className="text-white/80">Master scratching, beat juggling, and the art of mixing hip-hop with modern trap elements.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-accent-main">Music Production</h3>
                    <p className="text-white/80">Create your own tracks from scratch using industry-standard software and techniques.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-accent-main">DJ Fundamentals</h3>
                    <p className="text-white/80">Start from the basics: beatmatching, mixing, and understanding your equipment.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-accent-main">Live Performance</h3>
                    <p className="text-white/80">Learn stage presence, crowd reading, and how to handle live performance situations.</p>
                  </div>
                </div>
                <div className="text-center text-primary-400 font-semibold mt-6 text-xl tracking-wide">All courses: <span className="text-accent-main">Coming Soon • Early Access</span></div>
              </div>
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section className="py-20 bg-dark-800/50">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
                Why RaveClub Academy?
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🏆</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-primary-300">Industry Experts</h3>
                  <p className="text-gray-300">Learn from Morocco's top DJs and producers with real-world experience</p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-primary-300 to-primary-400 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-primary-400">Personalized Learning</h3>
                  <p className="text-gray-300">1-on-1 coaching sessions tailored to your goals and skill level</p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🌍</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-primary-300">Global Community</h3>
                  <p className="text-gray-300">Connect with DJs worldwide and build your network</p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-primary-300 to-primary-400 rounded-full flex items-center justify-center">
                    <span className="text-3xl">💼</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-primary-400">Career Support</h3>
                  <p className="text-gray-300">Get help with bookings, contracts, and industry connections</p>
                </div>
              </div>
            </div>
          </section>

          {/* Early Community Section */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
                Join Our Growing Community
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="card">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-400 rounded-full flex items-center justify-center mr-4">
                      <span className="text-lg">🚀</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Be a Pioneer</h4>
                      <div className="text-primary-300">Early Adopter</div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"Join us as we build Morocco's premier DJ education platform from the ground up. Your input shapes our future!"</p>
                </div>

                <div className="card">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-300 rounded-full flex items-center justify-center mr-4">
                      <span className="text-lg">🎯</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Direct Access</h4>
                      <div className="text-primary-400">1-on-1 Coaching</div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"Get personalized coaching from our expert instructor. Learn at your own pace with direct feedback and guidance."</p>
                </div>

                <div className="card">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-400 rounded-full flex items-center justify-center mr-4">
                      <span className="text-lg">🌟</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Shape the Future</h4>
                      <div className="text-primary-300">Founding Member</div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"Help us create the courses and features you want. Your feedback directly influences our platform development."</p>
                </div>
              </div>
            </div>
          </section>

          {/* Early Stats Section */}
          <section className="py-20 bg-dark-800/30">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
                Join the RaveClub Family
              </h2>
              
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold text-primary-300 mb-2">1</div>
                  <div className="text-gray-300">Active Student</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-primary-400 mb-2">1</div>
                  <div className="text-gray-300">Expert Instructor</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-primary-300 mb-2">0</div>
                  <div className="text-gray-300">Courses Available</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-primary-400 mb-2">100%</div>
                  <div className="text-gray-300">Early Adopter Rate</div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold mb-6 text-primary-300">
                Ready to Start Your DJ Journey?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Be among the first to join Morocco's premier DJ education platform and help us build something amazing together.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/register" className="btn-primary text-lg px-8 py-4">
                  Start Learning Today
                </Link>
                <Link to="/events" className="btn-secondary text-lg px-8 py-4">
                  View Upcoming Events
                </Link>
              </div>
            </div>
          </section>
        </div>
      );
    }


