import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Trophy, Users, Star, X, CheckCircle2, ShieldAlert, Award } from 'lucide-react';

export default function ChaseCasePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    teamName: '',
    membersCount: '3',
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
        teamName: '',
        membersCount: '3',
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
                Consulting Hackathon
              </div>

              <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold leading-tight tracking-tight mb-4">
                Chase the Case <span className="text-[var(--accent)]">2026</span>
              </h1>

              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8 leading-relaxed">
                Step into the shoes of elite corporate advisers. Resolve real-world industrial hurdles, 
                ideate disruptive market strategies, and defend your roadmap before top venture capitalists.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] mb-10">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[var(--accent)]" />
                  <span>March 15, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[var(--accent)]" />
                  <span>Seminar Hall Complex, KGEC</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-base rounded-full bg-[var(--accent)] text-black transition-all duration-250 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)] cursor-pointer"
                >
                  Register for Chase the Case <Star size={18} className="fill-black" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[var(--border)] aspect-[4/3] max-h-[420px] shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop"
                alt="Chase the Case Event"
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
                    <span className="text-2xl font-extrabold text-[var(--text-primary)]">₹50,000</span>
                    <span className="text-sm font-bold text-[var(--accent)] ml-1">Prize</span>
                  </span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Total Prize Pool</span>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Users size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">2–4 Members</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Team Size Requirement</span>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Award size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">VC Pitching</span>
                </div>
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Direct feedback from investors</span>
              </div>
            </div>

            {/* About and Rules */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                  About <span className="text-[var(--accent)]">Chase the Case</span>
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Chase the Case is E-Summit-26's premier strategic consulting challenge. Designed in partnership with 
                  top consulting groups and incubators, this competition gives student teams a deep look into high-stakes management decisions. 
                  Given a highly descriptive, unfiltered corporate scenario, teams will have to analyze operational pipelines, 
                  assess cash reserves, diagnose competitive challenges, and frame a growth strategy.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <ShieldAlert size={20} className="text-[var(--accent)]" />
                  Rules & Guidelines
                </h3>
                <ul className="space-y-3 text-sm text-[var(--text-secondary)] list-disc list-inside">
                  <li>Participating teams must have a minimum of 2 and a maximum of 4 members.</li>
                  <li>Round 1 involves online abstract submissions based on the released case statement.</li>
                  <li>Top 8 selected teams will gain access to the physical presentation round at the KGEC campus.</li>
                  <li>Teams will have exactly 10 minutes to present their consulting deck, followed by an intense Q&A session with judges.</li>
                  <li>Judging criteria covers financial viability, implementation pragmatism, structure, and deck aesthetics.</li>
                  <li>Submissions sent past the stated timeline will be subject to scoring penalties.</li>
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
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Register for Chase the Case</h3>
                <p className="text-sm text-[var(--text-secondary)] mb-6">
                  Provide your team information below to sign up for our elite strategic consulting challenge.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                        Team Name *
                      </label>
                      <input
                        type="text"
                        name="teamName"
                        required
                        value={formData.teamName}
                        onChange={handleInputChange}
                        placeholder="e.g. Apex Consultants"
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                        Team Size *
                      </label>
                      <select
                        name="membersCount"
                        value={formData.membersCount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm appearance-none"
                      >
                        <option value="2">2 Members</option>
                        <option value="3">3 Members</option>
                        <option value="4">4 Members</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                      Team Leader Name *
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
                      Leader Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. leader@domain.com"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                        Leader Phone *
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
                        College / Institution *
                      </label>
                      <input
                        type="text"
                        name="college"
                        required
                        value={formData.college}
                        onChange={handleInputChange}
                        placeholder="e.g. KGEC"
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 font-bold text-sm bg-[var(--accent)] text-black rounded-xl transition-all duration-250 hover:bg-[var(--accent-hover)] hover:shadow-[var(--shadow-glow)] cursor-pointer text-center"
                    >
                      Complete Team Signup
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 flex flex-col items-center">
                <CheckCircle2 size={64} className="text-[var(--accent)] mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Team Registration Secured!</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6">
                  Great job, <span className="text-[var(--text-primary)] font-bold">{formData.name}</span>! 
                  Your team **{formData.teamName}** is officially registered for **Chase the Case**. The case problem files have been emailed.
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
