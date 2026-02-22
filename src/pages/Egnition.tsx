import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Users, Mic2, Lightbulb } from 'lucide-react';
import CountUp from '../components/ui/count-up';

export const egnitionSpeakers = [
  {
    imgurl: '/egnition/sonaliroy.png',
    name: 'Prof. Sonali Roy',
    title: 'COO at RISE Foundation',
    linkedinUrl: 'https://www.linkedin.com/in/sonali-roy-a631b667/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_verification_details%3Bed0bQ6MNT5O%2Fn5%2F%2Bdx8EJA%3D%3D',
  },
  {
    imgurl: '/egnition/krishna-bose.jpg',
    name: 'Krishna Bose',
    title: 'Head of Engineering at TagMango',
    linkedinUrl: 'https://www.linkedin.com/in/krishnabose/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_verification_details%3Bwsx2FDHF%2F2Ra2QaRsnKhkW0%3D%3D',
  },
  {
    imgurl: '/egnition/Mohammad-Hasan.jpg',
    name: 'Mohammad Hasan',
    title: 'Co-Founder: Tagmango & Fleapo',
    linkedinUrl: 'https://www.linkedin.com/in/mohammadhasan7/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_verification_details%3BnyKkubteN2TW7kT9HVYw%3D%3D',
  },
  {
    imgurl: '/egnition/Subhasis-Chatterjee.jpg',
    name: 'Subhasis Chatterjee',
    title: 'Founder & CEO at ConnectIndia',
    linkedinUrl: 'https://www.linkedin.com/in/subhasischatterjee1/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_verification_details%3BYCO1jxb9TEWKt0lhvNR3ng%3D%3D',
  },
  {
    imgurl: '/egnition/Abhishek-Bhuin.jpg',
    name: 'Abhishek Bhuin',
    title: 'SAP Integration Lead at TechM',
    linkedinUrl: 'https://www.linkedin.com/in/abhishek-bhuin/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_verification_details%3B70mriOmkSG52B6kiJAA963D%3D',
  },
  {
    imgurl: '/egnition/vishal-kumar.jpg',
    name: 'Vishal Kumar',
    title: 'Study Abroad Mentor',
    linkedinUrl: 'https://www.linkedin.com/in/vishalkumar1982/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_verification_details%3ByHN%28Z8D7D2FQRJ8Zb%2FY5fPZw%3D%3D',
  },
];

export default function EgnitionPage() {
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
                Fresher&apos;s Orientation
              </div>

              <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)] mb-4">
                Egnition
              </h1>

              <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8">
                Egnition is the Fresher&apos;s Orientation by E-Cell KGEC that introduces newcomers to entrepreneurship,
                innovation, and the exciting journey of turning ideas into impact.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] mb-10">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[var(--accent)]" />
                  <span>January 21, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-[var(--accent)]" />
                  <span>AAB Seminar Hall, KGEC</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[var(--border)] aspect-[4/3] max-h-[420px] shadow-lg">
              <img
                src="/egnition/hero2.jpg"
                alt="Egnition 2025"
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
                  <Users size={24} className="text-[var(--accent)]" />
                  <span>
                    <CountUp to={100} className="text-2xl font-bold text-[var(--text-primary)] tracking-tight" />
                    <span className="text-2xl max-sm:text-xl text-[var(--text-primary)] uppercase tracking-wider">+</span>
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Teams</span>
              </div>
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Mic2 size={24} className="text-[var(--accent)]" />
                  <span>
                    <CountUp to={10} className="text-2xl font-bold text-[var(--text-primary)] tracking-tight" />
                    <span className="text-2xl max-sm:text-xl text-[var(--text-primary)] uppercase tracking-wider">+</span>
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Speakers</span>
              </div>
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Lightbulb size={24} className="text-[var(--accent)]" />
                  <span>
                    <CountUp to={30} className="text-2xl font-bold text-[var(--text-primary)] tracking-tight" />
                    <span className="text-2xl max-sm:text-xl text-[var(--text-primary)] uppercase tracking-wider">+</span>
                  </span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Competitions</span>
              </div>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">About <span className="text-[var(--accent)]">Egnition</span></h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                Egnition is the Fresher&apos;s Orientation by E-Cell KGEC that introduces newcomers to entrepreneurship, innovation, and the exciting journey of turning ideas into impact. It features workshops, speaker sessions, competitions, and networking designed to equip freshers with the knowledge and confidence to explore the entrepreneurial ecosystem.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                With 100+ teams, 10+ speakers, and 30+ competitions, Egnition 2025 is the perfect launchpad to test your skills, meet like-minded builders, and discover what E-Cell KGEC has to offer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights - same structure as E-Summit Events */}
      <section className="py-20 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              Highlights at <span className="text-[var(--accent)]">Egnition</span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl">
              A curated lineup of sessions and activities crafted to welcome freshers into the world of entrepreneurship and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-8">
            {[
              { title: "BizQuiz Competition", desc: "BizQuiz is a fast-paced battle of brains testing your knowledge of business, startups, markets, brands, and finance!", img: "/egnition/2.jpg" },
              { title: "Ciphher", desc: "Cipher is  A crossword puzzle competition testing your knowledge in various fields of business and entrepreneurship.", img: "/egnition/3.jpg" },
              { title: "AdSpoof", desc: "AdSpoof challenges participants to craft humorous, exaggerated, or unconventional advertisements for fictional or real products", img: "/egnition/4.jpg" },
              
            ].map((event, i) => (
              <div
                key={i}
                className="group relative h-[340px] rounded-2xl overflow-hidden border border-[var(--border)] cursor-pointer bg-black"
              >
                <img
                  src={event.img}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_40px_var(--accent)] pointer-events-none" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-white text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-gray-200 text-sm leading-relaxed">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 relative rounded-3xl p-10 bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-[var(--accent)] opacity-10 blur-[120px]" />
            <div className="absolute bottom-[-80px] right-[-80px] w-64 h-64 bg-[var(--accent)] opacity-10 blur-[120px]" />
            <p className="relative z-10 text-[var(--text-secondary)] text-lg leading-relaxed max-w-4xl">
              Egnition is more than an orientation — it&apos;s your first step into a community of builders, thinkers, and doers. Whether you&apos;re curious about startups or ready to pitch your idea, Egnition 2025 is the place to start your journey with E-Cell KGEC.
            </p>
          </div>
        </div>
      </section>

      {/* Speakers - same section as E-Summit */}
      <section className="relative py-24 bg-[var(--bg-primary)] overflow-hidden">
        <div className="absolute top-[-80px] left-0 w-[600px] h-[350px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]" />
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12 max-w-xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-4">
              Voices That Inspire
            </span>
            <h2 className="text-3xl font-bold text-[var(--text-primary)]">
              Egnition <span className="text-[var(--accent)]">Speakers</span>
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              Founders, leaders, and creators sharing their journey at Egnition.
            </p>
          </div>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-6 animate-scroll-x hover:[animation-play-state:paused]">
            {[...egnitionSpeakers, ...egnitionSpeakers].map((s, i) => (
              <div
                key={i}
                className="w-[220px] shrink-0 group relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-glow)] transition-all"
              >
                <div className="relative h-[240px] overflow-hidden">
                  <img src={s.imgurl} alt={s.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <a href={s.linkedinUrl} target="_blank" rel="noopener noreferrer" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0077b5] text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-11 14v-7H5v7h3zm-1.5-8.1a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM19 17v-4.2c0-2.2-1.2-3.3-2.9-3.3-1.3 0-1.9.7-2.2 1.2V10h-3v7h3v-3.8c0-1 .2-2 1.5-2s1.5 1.1 1.5 2.1V17h3z" />
                    </svg>
                  </a>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">{s.name}</h3>
                  <p className="text-[11px] text-[var(--text-secondary)] mt-1">{s.title}</p>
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
              Egnition <span className="text-[var(--accent)]">Gallery</span>
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              Real moments. Real energy. Real innovation.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">
            {["/egnition/1.jpg", "/egnition/2.jpg", "/egnition/3.jpg", "/egnition/4.jpg", "/egnition/5.jpg", "/egnition/6.jpg", "/egnition/7.jpg", "/egnition/8.jpg"].map((img, i) => (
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
