import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Trophy, Users, Star, X, CheckCircle2, ShieldAlert, Award } from 'lucide-react';

export default function BizQuizPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    teammate: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        teammate: '',
      });
    }, 300);
  };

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
                Corporate Trivia
              </div>

              <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold leading-tight tracking-tight mb-4">
                BizQuiz <span className="text-[var(--accent)]">2026</span>
              </h1>

              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8 leading-relaxed">
                Step into the high-octane quiz arena. Match wits against the sharpest corporate minds on 
                startup history, market giants, visual brand campaigns, and finance breakthroughs.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] mb-10">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[var(--accent)]" />
                  <span>March 14, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[var(--accent)]" />
                  <span>AAB Seminar Hall, KGEC</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-base rounded-full bg-[var(--accent)] text-black transition-all duration-250 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)] cursor-pointer"
                >
                  Register for BizQuiz <Star size={18} className="fill-black" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[var(--border)] aspect-[4/3] max-h-[420px] shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop"
                alt="BizQuiz Event"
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
                  <Trophy size={24} className="text-[var(--accent)]" />
                  <span>
                    <span className="text-2xl font-extrabold text-[var(--text-primary)]">₹20,000</span>
                    <span className="text-sm font-bold text-[var(--accent)] ml-1">Prize</span>
                  </span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Total Prize Pool</span>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Users size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">1–2 Members</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Team Size Limit</span>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Award size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">Fast-paced</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Buzzer round finale</span>
              </div>
            </div>

            {/* About and Rules */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                  About <span className="text-[var(--accent)]">BizQuiz</span>
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  BizQuiz-26 is our flagship corporate and business trivia challenge. Crafted with the perfect blend of 
                  historical context and contemporary news, this quiz covers anything and everything under the business tag: 
                  from logo modifications and merger strategies to tech unicorn histories and macroeconomic quirks. 
                  Test your quick recall, logical deduction, and confidence under time pressure.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <ShieldAlert size={20} className="text-[var(--accent)]" />
                  Rules & Guidelines
                </h3>
                <ul className="space-y-3 text-sm text-[var(--text-secondary)] list-disc list-inside">
                  <li>Each team may consist of a single individual or up to two members.</li>
                  <li>Cross-college teams are fully permitted to compete.</li>
                  <li>Round 1 is a rapid pen-and-paper elimination test comprising 25 curated questions.</li>
                  <li>The top 6 teams will advance to the grand, multi-tiered live-buzzer stage finals.</li>
                  <li>Buzzer rounds carry negative marking for incorrect guesses. Keep your strategy sharp!</li>
                  <li>All decisions made by the Quizmaster are final, incontestable, and binding.</li>
                </ul>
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
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Register for BizQuiz</h3>
                <p className="text-sm text-[var(--text-secondary)] mb-6">
                  Provide your details below to secure your team slot for the BizQuiz trivia challenge.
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
                        Teammate Name (Optional)
                      </label>
                      <input
                        type="text"
                        name="teammate"
                        value={formData.teammate}
                        onChange={handleInputChange}
                        placeholder="e.g. Rohan Sen (Leave blank if Solo)"
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                      />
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
                      Complete BizQuiz Signup
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 flex flex-col items-center">
                <CheckCircle2 size={64} className="text-[var(--accent)] mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">BizQuiz Registration Confirmed!</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6">
                  Great job, <span className="text-[var(--text-primary)] font-bold">{formData.name}</span>! 
                  Your registration for **BizQuiz** has been confirmed. Trivia guides and rounds schedules have been emailed.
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
