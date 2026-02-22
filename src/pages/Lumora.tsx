import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Music2, Users, Star } from 'lucide-react';
import CountUp from '../components/ui/count-up';

export default function LumoraPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero - same layout as E-Summit */}
      <section className="relative pt-[calc(72px+4rem)] pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-grid-overlay opacity-50 pointer-events-none z-0" />
        <div className="absolute -top-32 left-[-60px] w-[500px] h-[400px] rounded-full bg-[var(--accent)] opacity-[0.07] blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[-80px] right-[-40px] w-[350px] h-[280px] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[100px] pointer-events-none z-0" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm font-medium mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-6">
                Idea-Pitching
              </div>

              <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)] mb-4">
                <span className="text-[var(--accent)]">Lumora</span>
              </h1>

              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8">
                LUMORA is the prestigious idea-pitching competition hosted by us where visionary students present innovative ideas that blend creativity, technology, and impact.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] mb-10">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[var(--accent)]" />
                  <span>May 20, 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[var(--accent)]" />
                  <span>MSB Seminar Hall, KGEC</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[var(--border)] aspect-[4/3] max-h-[420px] shadow-lg">
              <img
                src="/lumora/hero.jpg"
                alt="Lumora"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content - same grid as E-Summit: stats first, about lg:col-span-2 */}
      <section className="relative py-16 bg-[var(--bg-secondary)]">
        <div className="absolute -top-32 right-[-60px] w-[400px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[100px] pointer-events-none" />
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Music2 size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-bold text-[var(--text-primary)]">
                    <CountUp to={200} className="text-[1.6rem] max-sm:text-xl font-extrabold text-[var(--text-primary)] tracking-tight" />
                    <span className="text-[1.6rem] max-sm:text-xl text-[var(--text-primary)] uppercase tracking-wider">+</span>
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Performers</span>
              </div>
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Users size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-bold text-[var(--text-primary)]">
                    <CountUp to={2000} className="text-[1.6rem] max-sm:text-xl font-extrabold text-[var(--text-primary)] tracking-tight" />
                    <span className="text-[1.6rem] max-sm:text-xl text-[var(--text-primary)] uppercase tracking-wider">+</span>
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Participants</span>
              </div>
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Star size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-bold text-[var(--text-primary)]">
                    <CountUp to={100} className="text-[1.6rem] max-sm:text-xl font-extrabold text-[var(--text-primary)] tracking-tight" />
                    <span className="text-[1.6rem] max-sm:text-xl text-[var(--text-primary)] uppercase tracking-wider">+</span>
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Ideas</span>
              </div>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">About <span className="text-[var(--accent)]">Lumora</span></h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                LUMORA is the prestigious idea-pitching competition and cultural night hosted by E-Cell KGEC. Visionary students present innovative ideas that blend creativity, technology, and impact. It offers a dynamic platform to showcase solutions, gain recognition, and connect with mentors, helping young entrepreneurs turn their concepts into real-world opportunities.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                The evening also features live bands, electrifying performances, and an unforgettable celebration—making Lumora the perfect blend of entrepreneurship and culture with 20+ performers and a capacity of 2000.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Past Judges - 3 cards with LinkedIn on hover */}
      <section className="py-20 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              Past <span className="text-[var(--accent)]">Judges</span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl">
              Industry leaders and experts who have graced the Lumora judging panel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Subhasis Chatterjee",
                title: "Founder & CEO, ConnectIndia, Digital Content Strategist, Thought Leader in Branding & Marketing",
                img: "/lumora/sub.jpeg",
                linkedinUrl: "https://www.linkedin.com/in/subhasischatterjee1/",
              },
              {
                name: "Sashwata Roy",
                title: "Director - International Business (UK & Europe), Vashini Exports, Global Sales Leader, Expert in Market Expansion & Strategic Partnerships",
                img: "/lumora/sash.jpg",
                linkedinUrl: "#",
              },
              {
                name: "Sushobhan Mukherjee",
                title: "Chairman, InfoSec Foundation, CEO, Prime Infoserv LLP, Cybersecurity Leader and Entrepreneur",
                img: "/lumora/sush.jpg",
                linkedinUrl: "#",
              },
            ].map((judge, i) => (
              <div
                key={i}
                className="group relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--accent)]/50 transition-all duration-300"
              >
                <div className="relative h-[240px] overflow-hidden">
                  <img
                    src={judge.img}
                    alt={judge.name}
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  {/* LinkedIn button - visible on hover */}
                  <a
                    href={judge.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg z-10"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-11 14v-7H5v7h3zm-1.5-8.1a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM19 17v-4.2c0-2.2-1.2-3.3-2.9-3.3-1.3 0-1.9.7-2.2 1.2V10h-3v7h3v-3.8c0-1 .2-2 1.5-2s1.5 1.1 1.5 2.1V17h3z" />
                    </svg>
                  </a>
                </div>
                <div className="p-5 bg-[var(--bg-card)]">
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                    {judge.name}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {judge.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Gallery - same structure as E-Summit */}
      <section className="relative py-24 bg-[var(--bg-secondary)] overflow-hidden">
        <div className="absolute -top-24 right-[-80px] w-[420px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px]" />
        <div className="absolute bottom-[-80px] left-[-80px] w-[420px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <div className="mb-12 max-w-xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-4">
              Moments Captured
            </span>
            <h2 className="text-3xl font-bold text-[var(--text-primary)]">
              Lumora <span className="text-[var(--accent)]">Gallery</span>
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              Real moments. Real energy. Real innovation.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">
            {["/lumora/1.jpg", "/lumora/2.jpg", "/lumora/3.jpg", "/lumora/4.jpg", "/lumora/5.jpg", "/lumora/6.jpg", "/lumora/7.jpg", "/lumora/hero.jpg"].map((img, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl ${i % 5 === 0 ? "col-span-2 row-span-2" : ""} ${i === 6 ? "row-span-2" : ""} ${i === 7 ? "row-span-2" : ""}`}
              >
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
