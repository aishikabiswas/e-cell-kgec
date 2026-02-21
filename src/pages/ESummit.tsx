import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Users, Mic2, Trophy } from 'lucide-react';

export default function ESummitPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero */}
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

      {/* Left Content */}
      <div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-6">
          Flagship Event
        </div>

        <h1 className="text-[clamp(2.5rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)] mb-4">
          E-<span className="text-[var(--accent)]">Summit</span>
        </h1>

        <p className="text-lg text-[var(--text-secondary)] max-w-xl mb-8">
          E-Summit is the cornerstone event of EGNITION, bringing together aspiring entrepreneurs,
          industry experts, and startup enthusiasts on a common platform.
        </p>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)] mb-10">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-[var(--accent)]" />
            <span>March 15–17, 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-[var(--accent)]" />
            <span>KGEC Campus</span>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div className="rounded-2xl overflow-hidden border border-[var(--border)] aspect-[4/3] max-h-[420px] shadow-lg">
        <img
          src="/e-summit/hero.jpg"
          alt="E-Summit 2025"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />
      </div>

    </div>
  </div>
</section>

      {/* Content */}
      <section className="relative py-16 bg-[var(--bg-secondary)]">
        <div className="absolute -top-32 right-[-60px] w-[400px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[100px] pointer-events-none" />
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">


            <div className="space-y-4">
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Users size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-bold text-[var(--text-primary)]">2000+</span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Attendees</span>
              </div>
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Mic2 size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-bold text-[var(--text-primary)]">15+</span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Speakers</span>
              </div>
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
                <div className="flex items-center gap-3 mb-2">
                  <Trophy size={24} className="text-[var(--accent)]" />
                  <span className="text-2xl font-bold text-[var(--text-primary)]">₹2L+</span>
                </div>
                <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">Prizes</span>
              </div>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">About <span className="text-[var(--accent)]">E-Summit</span></h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
              E-Summit is the cornerstone event of EGNITION, bringing together aspiring entrepreneurs, industry experts, and startup enthusiasts on a common platform. It features keynote speeches, panel discussions, startup pitching sessions, and networking opportunities designed to equip students with the knowledge and confidence to navigate the entrepreneurial landscape. With insights from successful founders and business leaders, E-Summit fosters an environment where innovation thrives, ideas take shape, and future entrepreneurs find the inspiration to embark on their startup journey.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
              The event culminates in a live pitch competition where participants showcase their startup ideas, receive feedback from industry professionals, and compete for prizes totaling ₹2L+. E-Summit is not just a competition—it's a launchpad for aspiring entrepreneurs to launch their ventures and connect with a network of mentors, investors, and peers who share their passion for innovation and entrepreneurship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
<section className="py-20 bg-[var(--bg-primary)]">
  <div className="max-w-[1200px] mx-auto px-6">

    {/* Heading */}
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
        Competitions at <span className="text-[var(--accent)]">E-Summit</span>
      </h2>
      <p className="text-[var(--text-secondary)] max-w-2xl">
        A curated lineup of high-impact competitions crafted to challenge your intellect, creativity,
        and entrepreneurial spirit.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {[
        {
          title: "Cipher",
          desc: "A crossword puzzle competition testing your knowledge in various fields of business and entrepreneurship.",
          img: "/e-summit/cipher.jpg"
        },
        {
          title: "Stock War",
          desc: "A virtual stock trading battle where participants make real-time decisions to maximize their portfolio.",
          img: "/e-summit/stock-war.jpg"
        },
        {
          title: "BizQuiz",
          desc: "A fast-paced quiz covering startups, market trends, brands, entrepreneurs, and finance.",
          img: "/e-summit/biz-quiz.jpg"
        },
        {
          title: "Chase The Case",
          desc: "Develop and pitch a complete business plan before mentors and judges.",
          img: "/e-summit/chase-the-case.jpg"
        }
      ].map((event, i) => (
        <div
          key={i}
          className="group relative h-[340px] rounded-2xl overflow-hidden border border-[var(--border)] cursor-pointer bg-black"
        >

          {/* Image */}
          <img
            src={event.img}
            alt={event.title}
            className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />

          {/* Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_40px_var(--accent)] pointer-events-none" />

          {/* Content */}
          <div className="absolute bottom-0 p-6">
            <h3 className="text-white text-xl font-semibold mb-2">
              {event.title}
            </h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              {event.desc}
            </p>
          </div>

        </div>
      ))}

    </div>

    {/* Highlight Paragraph */}
    <div className="mt-20 relative rounded-3xl p-10 bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden">

      {/* Glow blobs */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-[var(--accent)] opacity-10 blur-[120px]" />
      <div className="absolute bottom-[-80px] right-[-80px] w-64 h-64 bg-[var(--accent)] opacity-10 blur-[120px]" />

      <p className="relative z-10 text-[var(--text-secondary)] text-lg leading-relaxed max-w-4xl">
        These competitions are more than just contests — they are immersive experiences that push
        participants to think critically, act strategically, and innovate fearlessly. From cracking
        business puzzles to battling in virtual stock markets and pitching transformative ideas,
        E-Summit provides the ultimate arena to discover your entrepreneurial edge and rise as a
        future leader.
      </p>

    </div>

  </div>
</section>

{/* Speakers - carousel full-bleed from left edge */}
<section className="relative py-24 bg-[var(--bg-primary)] overflow-hidden">

  {/* Ambient glow */}
  <div className="absolute top-[-80px] left-0 w-[600px] h-[350px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]" />

  {/* Heading stays in constrained width */}
  <div className="max-w-[1200px] mx-auto px-6">
    <div className="mb-12 max-w-xl">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-4">
        Voices That Inspire
      </span>

      <h2 className="text-3xl font-bold text-[var(--text-primary)]">
        EGNITION <span className="text-[var(--accent)]">Speakers</span>
      </h2>

      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        Visionary founders, leaders, and creators sharing their journey at E-Summit.
      </p>
    </div>
  </div>

  {/* Carousel full-bleed: starts at left edge of viewport, no white space */}
  <div className="relative w-full overflow-hidden">
    <div className="flex gap-6 animate-scroll-x hover:[animation-play-state:paused]">

        {[...[
          {
            img: "/speakers/Pauline-Laravoire.jpg",
            name: "Pauline Laravoire",
            title: "Sustainability at Techno India Group",
            linkedin: "#",
          },
          {
            img: "/speakers/Vishnu-Mohta.webp",
            name: "Vishnu Mohta",
            title: "Co-Founder at Hoichoi TV",
            linkedin: "#",
          },
          {
            img: "/speakers/Smriti-Tomar.jpg",
            name: "Smriti Tomar",
            title: "Co-Founder & CEO at StackWealth",
            linkedin: "#",
          },
          {
            img: "/speakers/Pranab-Dan.jpg",
            name: "Pranab Kumar Dan",
            title: "Professor at IIT Kharagpur",
            linkedin: "#",
          },
          {
            img: "/speakers/Vivek-Dahiya.webp",
            name: "Vivek Dahiya",
            title: "Associate at Australian Trade Mark Attorney",
            linkedin: "#",
          },
          {
            img: "/speakers/Rajeev-YSR.jpg",
            name: "Rajeev YSR",
            title: "CEO at ThunderPlus",
            linkedin: "#",
          }
        ],
        ...[
          {
            img: "/speakers/Pauline-Laravoire.jpg",
            name: "Pauline Laravoire",
            title: "Sustainability at Techno India Group",
            linkedin: "#",
          },
          {
            img: "/speakers/Vishnu-Mohta.webp",
            name: "Vishnu Mohta",
            title: "Co-Founder at Hoichoi TV",
            linkedin: "#",
          },
          {
            img: "/speakers/Smriti-Tomar.jpg",
            name: "Smriti Tomar",
            title: "Co-Founder & CEO at StackWealth",
            linkedin: "#",
          },
          {
            img: "/speakers/Pranab-Dan.jpg",
            name: "Pranab Kumar Dan",
            title: "Professor at IIT Kharagpur",
            linkedin: "#",
          },
          {
            img: "/speakers/Vivek-Dahiya.webp",
            name: "Vivek Dahiya",
            title: "Associate at Australian Trade Mark Attorney",
            linkedin: "#",
          },
          {
            img: "/speakers/Rajeev-YSR.jpg",
            name: "Rajeev YSR",
            title: "CEO at ThunderPlus",
            linkedin: "#",
          }
        ]].map((s, i) => (
          <div
            key={i}
            className="w-[220px] shrink-0 group relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-glow)] transition-all"
          >
            <div className="relative h-[240px] overflow-hidden">
              <img
                src={s.img}
                alt={s.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <a
                href={s.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0077b5] text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-11 14v-7H5v7h3zm-1.5-8.1a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM19 17v-4.2c0-2.2-1.2-3.3-2.9-3.3-1.3 0-1.9.7-2.2 1.2V10h-3v7h3v-3.8c0-1 .2-2 1.5-2s1.5 1.1 1.5 2.1V17h3z" />
                </svg>
              </a>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                {s.name}
              </h3>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                {s.title}
              </p>
            </div>
          </div>
        ))}

    </div>
  </div>
</section>
{/* Gallery */}
<section className="relative py-24 bg-[var(--bg-secondary)] overflow-hidden">

  {/* Ambient glow */}
  <div className="absolute -top-24 right-[-80px] w-[420px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px]" />
  <div className="absolute bottom-[-80px] left-[-80px] w-[420px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]" />

  <div className="relative z-10 max-w-[1200px] mx-auto px-6">

    {/* Heading */}
    <div className="mb-12 max-w-xl">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-4">
        Moments Captured
      </span>

      <h2 className="text-3xl font-bold text-[var(--text-primary)]">
        E-Summit <span className="text-[var(--accent)]">Gallery</span>
      </h2>

      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        Real moments. Real energy. Real innovation.
      </p>
    </div>

    {/* Masonry Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">

      {[
        "/e-summit/1.jpg",
        "/e-summit/2.jpg",
        "/e-summit/3.jpg",
        "/e-summit/4.jpg",
        "/e-summit/5.jpg",
        "/e-summit/6.jpg",
        "/e-summit/7.jpg",
        "/e-summit/8.jpg",
      ].map((img, i) => (
        <div
          key={i}
          className={`
            group relative overflow-hidden rounded-2xl
            ${i % 5 === 0 ? "col-span-2 row-span-2" : ""}
            ${i === 6 ? "row-span-2" : ""}
            ${i === 7 ? "row-span-2" : ""}
          `}
        >

          {/* Image */}
          <img
            src={img}
            alt={`Gallery ${i + 1}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />

        </div>
      ))}

    </div>

  </div>
</section>

    </main>
  );
}
