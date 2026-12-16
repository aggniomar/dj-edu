import { Link } from 'react-router-dom';

export default function RaveTalk() {
  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-400/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text neon-text">
            RAVE TALK
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect, share, and learn with the RaveClub community. 
            Get tips from coaches, share your progress, and discuss all things DJ and music production.
          </p>
        </div>
      </section>

      {/* No Content Available Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="card mb-12">
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-primary-400 to-primary-300 rounded-full flex items-center justify-center">
              <span className="text-4xl">💬</span>
            </div>
            <h2 className="text-3xl font-bold mb-6 text-primary-300">
              No Content Available Yet
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We're building our community platform! Soon you'll be able to share tips, ask questions, 
              get advice from coaches, and connect with fellow DJs and producers.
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

      {/* Coming Soon Features */}
      <section className="py-20 bg-dark-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Community Features Coming Soon
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">Discussion Forums</h3>
              <p className="text-gray-300 mb-4">Join conversations about DJ techniques, equipment reviews, and industry news with the community.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • Community Driven</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Coach Q&A</h3>
              <p className="text-gray-300 mb-4">Get direct answers from expert coaches on your burning questions about DJing and production.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • Expert Advice</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎵</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">Track Sharing</h3>
              <p className="text-gray-300 mb-4">Share your latest tracks, get feedback, and discover new music from fellow community members.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • Music Sharing</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Tips & Tutorials</h3>
              <p className="text-gray-300 mb-4">Access quick tips, mini-tutorials, and helpful resources shared by coaches and experienced DJs.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • Daily Tips</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-400/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-300">Achievement Sharing</h3>
              <p className="text-gray-300 mb-4">Celebrate your milestones, share your progress, and motivate others in their DJ journey.</p>
              <div className="text-sm text-primary-400 font-medium">Coming Soon • Progress Tracking</div>
            </div>

            <div className="card group hover:scale-105 transition-all duration-300 border-2 border-dashed border-primary-300/50">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎪</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-400">Event Discussions</h3>
              <p className="text-gray-300 mb-4">Discuss upcoming events, share experiences from past events, and plan meetups with the community.</p>
              <div className="text-sm text-primary-300 font-medium">Coming Soon • Event Community</div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Why Join RaveTalk?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Connect & Network</h3>
              <p className="text-gray-300">
                Build relationships with fellow DJs, producers, and industry professionals. Expand your network and find collaboration opportunities.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-300 to-primary-400 rounded-lg flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-400">Learn & Share</h3>
              <p className="text-gray-300">
                Share your knowledge, learn from others, and get expert advice. The community grows stronger when everyone contributes.
              </p>
            </div>

            <div className="card text-center group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-primary-400 to-primary-300 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary-300">Stay Updated</h3>
              <p className="text-gray-300">
                Get the latest industry news, equipment reviews, and trends. Stay ahead of the curve in the ever-evolving world of electronic music.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Guidelines Preview */}
      <section className="py-20 bg-dark-800/30">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary-300">
            Community Guidelines
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-bold mb-4 text-primary-300">✅ Do's</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Be respectful and supportive</li>
                <li>• Share constructive feedback</li>
                <li>• Help fellow community members</li>
                <li>• Share your knowledge and experience</li>
                <li>• Keep discussions relevant to DJing and music</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4 text-primary-400">❌ Don'ts</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Spam or self-promote excessively</li>
                <li>• Share copyrighted material</li>
                <li>• Use offensive language or harassment</li>
                <li>• Post irrelevant content</li>
                <li>• Disrespect others' opinions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-300">
            Ready to Join the Conversation?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Be among the first to help shape our community platform and connect with fellow DJs and producers.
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
