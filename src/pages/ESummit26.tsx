import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Star, X, CheckCircle2, ChevronRight, HelpCircle, Brain, Briefcase, Mic } from 'lucide-react';

export default function ESummit26Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    event: 'all',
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
        event: 'all',
      });
    }, 300);
  };

  const openRegistrationForEvent = (eventSlug: string) => {
    setFormData((prev) => ({ ...prev, event: eventSlug }));
    setIsModalOpen(true);
  };

  const eventsList = [
    {
      title: 'Cipher',
      slug: 'cipher',
      desc: 'The cryptic crossword challenge testing logic, vocabulary, lateral business thinking, and startup history under strict time constraints.',
      icon: <Brain className="w-6 h-6 text-[var(--accent)]" />,
      img: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=600&auto=format&fit=crop',
      date: 'March 13, 2026',
      prizes: '₹15,000+',
      team: '1–2 Members',
      category: 'Logic & Puzzle',
    },
    {
      title: 'BizQuiz',
      slug: 'bizquiz',
      desc: 'The ultimate business trivia battleground testing your recall and agility on corporate structures, visual brandings, and tech giants.',
      icon: <HelpCircle className="w-6 h-6 text-[var(--accent)]" />,
      img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop',
      date: 'March 14, 2026',
      prizes: '₹20,000+',
      team: '1–2 Members',
      category: 'Corporate Trivia',
    },
    {
      title: 'Chase the Case',
      slug: 'chase-the-case',
      desc: 'Dive into intense strategic case study solving. Diagnose commercial hurdles and defend your roadmap before an elite VC jury.',
      icon: <Briefcase className="w-6 h-6 text-[var(--accent)]" />,
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop',
      date: 'March 15, 2026',
      prizes: '₹50,000+',
      team: '2–4 Members',
      category: 'Consulting Hackathon',
    },
    {
      title: 'Speakers Session',
      slug: 'speakers-session',
      desc: 'Engage with unicorn founders, venture capitals, and tech leaders as they detail their scaling secrets in panels and open Q&As.',
      icon: <Mic className="w-6 h-6 text-[var(--accent)]" />,
      img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600&auto=format&fit=crop',
      date: 'March 13–15, 2026',
      prizes: 'Access Certificate',
      team: 'Dedicated pass required',
      category: 'Keynotes & Panel',
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      
      {/* Cinematic Hero */}
      <section className="relative pt-[calc(72px+4rem)] pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-grid-overlay opacity-50 pointer-events-none z-0" />
        <div className="absolute -top-32 left-[-60px] w-[500px] h-[400px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[-80px] right-[-40px] w-[350px] h-[280px] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[100px] pointer-events-none z-0" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm font-medium mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            
            {/* Left Column Content */}
            <div className="flex flex-col">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-6 w-fit">
                E-Summit 2026
              </div>

              <h1 className="text-[clamp(2.5rem,5vw,3.8rem)] font-extrabold leading-tight tracking-tight mb-4">
                Innovate. Disrupt. <span className="text-[var(--accent)]">Empower.</span>
              </h1>

              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8 leading-relaxed">
                Welcome to the ultimate launchpad where pathbreaking ideas confront the business leaders of tomorrow. 
                Engage in highly competitive strategic battles, cryptic challenges, and visionary talks.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] mb-10">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[var(--accent)] animate-pulse" />
                  <span className="font-semibold">March 13–15, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[var(--accent)]" />
                  <span className="font-semibold">KGEC Campus</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-base rounded-full bg-[var(--accent)] text-black transition-all duration-250 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)] cursor-pointer"
                >
                  Register Now <Star size={18} className="fill-black" />
                </button>
              </div>
            </div>

            {/* Right Column Visual Banner */}
            <div className="relative rounded-3xl overflow-hidden border border-[var(--border)] aspect-[4/3] max-h-[420px] shadow-2xl group">
              <img
                src="/esummit.png"
                alt="E-Summit 2026"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>

          </div>
        </div>
      </section>

      {/* Events Showcase Section (Highly Highlighted) */}
      <section className="py-20 bg-[var(--bg-secondary)] relative">
        <div className="absolute -top-32 right-[-60px] w-[400px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-100px] left-[-80px] w-[500px] h-[350px] rounded-full bg-[var(--accent)] opacity-[0.04] blur-[120px] pointer-events-none" />
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-4">
              Featured Lineup
            </span>
            <h2 className="text-[clamp(2.2rem,5vw,3rem)] font-extrabold text-[var(--text-primary)] mb-3">
              Explore Our <span className="text-[var(--accent)]">E-Summit-26 Competitions</span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base">
              Step into the specialized arenas designed to challenge your technical logic, brand knowledge, 
              business strategy, and industrial worldview.
            </p>
          </div>

          {/* Expanded 2-Column highlighted Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {eventsList.map((event, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col bg-[var(--bg-card)] border border-[var(--border)] rounded-3xl overflow-hidden hover:border-[var(--accent)]/50 transition-all duration-300 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.4)]"
              >
                {/* Event Image Banner */}
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    src={event.img}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-[var(--bg-card)]/40 to-transparent" />
                  
                  {/* Overlay Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-block px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider bg-black/60 text-[var(--accent)] border border-[var(--accent)]/20 backdrop-blur-sm">
                      {event.category}
                    </span>
                  </div>
                </div>

                {/* Event Content */}
                <div className="flex flex-col flex-grow p-8">
                  
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2.5 rounded-xl bg-[var(--accent-dim)] shrink-0 group-hover:bg-[var(--accent)] group-hover:text-black transition-colors duration-300">
                      {event.icon}
                    </div>
                    <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {event.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
                    {event.desc}
                  </p>

                  {/* Key specs bento grid inside the card */}
                  <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] mb-8 text-xs">
                    <div className="flex flex-col gap-1 text-center">
                      <span className="text-[var(--text-muted)] font-semibold uppercase tracking-wider text-[10px]">Date</span>
                      <span className="text-[var(--text-primary)] font-bold truncate" title={event.date}>{event.date}</span>
                    </div>
                    <div className="flex flex-col gap-1 text-center border-x border-[var(--border)]">
                      <span className="text-[var(--text-muted)] font-semibold uppercase tracking-wider text-[10px]">Prizes</span>
                      <span className="text-[var(--accent)] font-bold truncate" title={event.prizes}>{event.prizes}</span>
                    </div>
                    <div className="flex flex-col gap-1 text-center">
                      <span className="text-[var(--text-muted)] font-semibold uppercase tracking-wider text-[10px]">Team size</span>
                      <span className="text-[var(--text-primary)] font-bold truncate" title={event.team}>{event.team}</span>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
                    <Link
                      to={`/e-summit-26/${event.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span>Event Details</span>
                      <ChevronRight size={16} />
                    </Link>

                    <button
                      onClick={() => openRegistrationForEvent(event.slug)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-black text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)] cursor-pointer"
                    >
                      Register Now
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* REGISTRATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-[var(--bg-card)] border border-[var(--border)] rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-1 rounded-full hover:bg-[var(--border)]"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              <div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                  E-Summit 2026 Registration
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-6">
                  Fill in your details below to request access and register for the E-Summit 2026.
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
                        Selected Event *
                      </label>
                      <select
                        name="event"
                        value={formData.event}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm appearance-none"
                      >
                        <option value="all">All Events (Full Pass)</option>
                        <option value="cipher">Cipher</option>
                        <option value="bizquiz">BizQuiz</option>
                        <option value="chase-the-case">Chase the Case</option>
                        <option value="speakers-session">Speakers Session</option>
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
                      Complete Registration
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 flex flex-col items-center">
                <CheckCircle2 size={64} className="text-[var(--accent)] mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Registration Successful!</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6">
                  Thank you, <span className="text-[var(--text-primary)] font-bold">{formData.name}</span>! 
                  Your spot for <span className="text-[var(--accent)] font-semibold">{formData.event === 'all' ? 'All E-Summit Events' : formData.event.toUpperCase()}</span> has been securely reserved. Check your email for further instructions.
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
