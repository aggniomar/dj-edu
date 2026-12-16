import { Link } from 'react-router-dom';

export default function Events() {
  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-400/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text neon-text">
            EVENTS
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join our community events, workshops, and networking opportunities.
            Connect with fellow DJs and music producers in Morocco.
          </p>
        </div>
      </section>

      {/* No Events Available Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="card mb-12">
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-primary-400 to-primary-300 rounded-full flex items-center justify-center">
              <span className="text-4xl">🎪</span>
            </div>
            <h2 className="text-3xl font-bold mb-6 text-primary-300">
              No Events Available Yet
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We're planning exciting community events, workshops, and networking opportunities! 
              Stay tuned for DJ meetups, production workshops, and industry events coming soon.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
              <Link to="/register" className="btn-primary text-lg px-8 py-4">
                Join Early Access
              </Link>
              <Link to="/coaching" className="btn-secondary text-lg px-8 py-4">
                Book Coaching Session
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Event Types */}
      <section className="py-20 bg-dark-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Events Coming Soon
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎧</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">DJ Workshops</h3>
              <p className="text-gray-300 mb-4">Hands-on workshops covering DJ fundamentals, advanced techniques, and equipment mastery.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • Monthly Events</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎛️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Production Masterclasses</h3>
              <p className="text-gray-300 mb-4">Learn music production from industry experts with live demonstrations and Q&A sessions.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • Bi-weekly Events</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">Networking Meetups</h3>
              <p className="text-gray-300 mb-4">Connect with fellow DJs, producers, and industry professionals in casual networking events.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • Weekly Meetups</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎪</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Live Performances</h3>
              <p className="text-gray-300 mb-4">Showcase your skills at community events and get feedback from peers and professionals.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • Monthly Showcases</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">DJ Battles</h3>
              <p className="text-gray-300 mb-4">Compete in friendly DJ battles and showcase your skills in a supportive community environment.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • Quarterly Battles</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎵</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Genre Nights</h3>
              <p className="text-gray-300 mb-4">Dedicated nights focusing on specific genres like House, Techno, EDM, and Hip-Hop.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • Weekly Genre Nights</div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Why Join Our Events?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Build Your Network</h3>
              <p className="text-gray-300">
                Connect with like-minded DJs, producers, and industry professionals. Build relationships that last a lifetime.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-400">Learn from Experts</h3>
              <p className="text-gray-300">
                Get hands-on experience and learn from industry professionals who share their knowledge and techniques.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Showcase Your Skills</h3>
              <p className="text-gray-300">
                Perform in front of peers, get feedback, and build confidence in a supportive community environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-20 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Join Our Growing Community
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary-300 mb-2">1</div>
              <div className="text-gray-300">Active Member</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary-400 mb-2">0</div>
              <div className="text-gray-300">Events Hosted</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary-300 mb-2">1</div>
              <div className="text-gray-300">Expert Instructor</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary-400 mb-2">100%</div>
              <div className="text-gray-300">Community Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-300">
            Ready to Join the Community?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Be the first to know about upcoming events and help us build the ultimate DJ community in Morocco.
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
