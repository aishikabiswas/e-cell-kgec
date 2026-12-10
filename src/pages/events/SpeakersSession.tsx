import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Users, Star, X, CheckCircle2, Award, Mic } from 'lucide-react';

export default function SpeakersSessionPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    sessionInterest: 'all',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        college: '',
        sessionInterest: 'all',
      });
    }, 300);
  };

  const speakers = [
    {
      name: 'Smriti Tomar',
      role: 'Co-Founder & CEO at StackWealth',
      img: '/speakers/Smriti-Tomar.jpg',
      topic: 'Fintech Disruption & Venture Capital Scaling',
    },
    {
      name: 'Vishnu Mohta',
      role: 'Co-Founder at Hoichoi TV',
      img: '/speakers/Vishnu-Mohta.webp',
      topic: 'Bootstrapping Vernacular Media & OTT Engineering',
    },
    {
      name: 'Pauline Laravoire',
      role: 'Sustainability Lead at Techno India Group',
      img: '/speakers/Pauline-Laravoire.jpg',
      topic: 'Impact Entrepreneurship & Eco-Conscious Startups',
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      
      {/* Hero Section */}
      <section className="relative pt-[calc(72px+4rem)] pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-grid-overlay opacity-50 pointer-events-none z-0" />
        <div className="absolute -top-32 left-[-60px] w-[500px] h-[400px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px] pointer-events-none z-0" />
        
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <Link
            to="/e-summit-26"
            className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm font-medium mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to E-Summit-26
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-6">
                Visionary Panels
              </div>

              <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold leading-tight tracking-tight mb-4">
                Speakers Session <span className="text-[var(--accent)]">2026</span>
              </h1>

              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8 leading-relaxed">
                Connect with the architects of modern commerce. Engage in dynamic keynote panels, 
                fireside discussions, and direct mentorship circles with unicorn founders and leaders.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] mb-10">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[var(--accent)]" />
                  <span>March 13–15, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[var(--accent)]" />
                  <span>Main Auditorium, KGEC</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-base rounded-full bg-[var(--accent)] text-black transition-all duration-250 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)] cursor-pointer"
                >
                  Book Session Pass <Star size={18} className="fill-black" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[var(--border)] aspect-[4/3] max-h-[420px] shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1000&auto=format&fit=crop"
                alt="Speakers Session Event"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Details & Structure */}
      <section className="relative py-16 bg-[var(--bg-secondary)]">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Quick Cards */}
            <div className="space-y-4">
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Mic size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">6+ Pioneers</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Guest Speakers</span>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Users size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">Open Pass</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Eligibility</span>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Award size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">Q&A Round</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Direct interaction with audience</span>
              </div>
            </div>

            {/* About and Panels */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                  About <span className="text-[var(--accent)]">Speakers Session</span>
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  The Speakers Session at E-Summit-26 brings elite visionaries and pathbreakers on a common stage. 
                  Get access to direct, high-value keynotes detailing startup building, venture capitalization, sustainability integration, 
                  and high-velocity scaling. Each keynote is structured to culminate in an interactive Q&A session, 
                  allowing attendees to seek precise insights directly from industrial game-changers.
                </p>
              </div>

              {/* Speaker Profiles */}
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                  <Star size={20} className="text-[var(--accent)]" />
                  Highlighted Panelists
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {speakers.map((speaker, idx) => (
                    <div
                      key={idx}
                      className="group relative flex flex-col bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-4 transition-all hover:border-[var(--accent)]/40 hover:shadow-lg"
                    >
                      <div className="w-full h-36 rounded-xl overflow-hidden mb-4 bg-gray-900 border border-[var(--border)]">
                        <img
                          src={speaker.img}
                          alt={speaker.name}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            // Fallback in case local asset isn't present
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop';
                          }}
                        />
                      </div>
                      <h4 className="text-sm font-bold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors">
                        {speaker.name}
                      </h4>
                      <p className="text-[11px] text-[var(--accent)] font-semibold mb-2">
                        {speaker.role}
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed mt-auto">
                        Topic: {speaker.topic}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* REGISTRATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-[var(--bg-card)] border border-[var(--border)] rounded-3xl p-8 shadow-2xl">
            
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-1 rounded-full hover:bg-[var(--border)]"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              <div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Book Speakers Session Pass</h3>
                <p className="text-sm text-[var(--text-secondary)] mb-6">
                  Secure your dedicated session access key to enter the Main Auditorium panel forums.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Aishika Biswas"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. aishika@domain.com"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 9876543210"
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                        Session Preference *
                      </label>
                      <select
                        name="sessionInterest"
                        value={formData.sessionInterest}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm appearance-none"
                      >
                        <option value="all">All Speaker Sessions Pass</option>
                        <option value="fintech">Fintech (Smriti Tomar)</option>
                        <option value="ott">OTT & Vernacular (Vishnu Mohta)</option>
                        <option value="sustainability">Sustainability (Pauline Laravoire)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                      College / University Name *
                    </label>
                    <input
                      type="text"
                      name="college"
                      required
                      value={formData.college}
                      onChange={handleInputChange}
                      placeholder="e.g. Kalyani Government Engineering College"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 font-bold text-sm bg-[var(--accent)] text-black rounded-xl transition-all duration-250 hover:bg-[var(--accent-hover)] hover:shadow-[var(--shadow-glow)] cursor-pointer text-center"
                    >
                      Book Ticket Pass
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 flex flex-col items-center">
                <CheckCircle2 size={64} className="text-[var(--accent)] mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Access Key Reserved!</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6">
                  Great job, <span className="text-[var(--text-primary)] font-bold">{formData.name}</span>! 
                  Your seat pass for the E-Summit-26 **Speakers Session** has been confirmed. The ticket pass details and session timetable have been emailed.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="px-6 py-2.5 font-bold text-sm border border-[var(--border-hover)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[var(--text-primary)] rounded-full transition-all duration-250"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </main>
  );
}
