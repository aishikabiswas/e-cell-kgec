import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, Linkedin } from 'lucide-react';
import { facultyMembers, leadingMembers, convenors } from '../sections/Hero';

type Member = { name: string; role: string; image: string; linkedin: string; dept?: string };

function TeamCard({ member, section }: { member: Member; section: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={member.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-glow)] hover:-translate-y-1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full h-[260px] overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${member.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center transition-all duration-200 shadow-lg opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100">
          <Linkedin size={20} />
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            {section}
          </span>
        </div>
      </div>
      <div className="p-5 flex flex-col gap-1">
        <h3 className={`text-lg font-bold leading-snug transition-colors ${hovered ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}`}>
          {member.name}
        </h3>
        <p className="text-sm font-medium text-[var(--accent)]">
          {member.role}
        </p>
        {member.dept && (
          <p className="text-xs text-[var(--text-secondary)]">
            {member.dept}
          </p>
        )}
      </div>
    </a>
  );
}

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero */}
      <section className="relative pt-[calc(72px+4rem)] pb-12 overflow-hidden">
        <div className="absolute inset-0 hero-grid-overlay opacity-50 pointer-events-none z-0" />
        <div className="absolute -top-32 left-[-60px] w-[500px] h-[400px] rounded-full bg-[var(--accent)] opacity-[0.07] blur-[120px] pointer-events-none z-0" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm font-medium mb-8 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <div className="flex items-center gap-3.5 mb-2">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent-dim)] text-[var(--accent)] flex items-center justify-center">
              <Users size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[var(--text-primary)]">Our <span className="text-[var(--accent)]">Team</span></h1>
              <p className="text-[var(--text-secondary)] mt-1">The people behind E-Cell KGEC</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team sections - big cards like events/speakers */}
      <section className="relative py-12 pb-24 bg-[var(--bg-secondary)]">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 space-y-16">
          {/* Faculty Body */}
          <div>
            <h2 className="text-xl font-bold text-[var(--accent)] mb-8 flex items-center gap-2">
              <span>Faculty Body</span>
              <div className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-4" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {facultyMembers.map((m, i) => (
                <TeamCard key={i} member={m} section="Faculty" />
              ))}
            </div>
          </div>

          {/* Leading Members */}
          <div>
            <h2 className="text-xl font-bold text-[var(--accent)] mb-8 flex items-center gap-2">
              <span>Leading Members</span>
              <div className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-4" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {leadingMembers.map((m, i) => (
                <TeamCard key={i} member={m} section="Leading Member" />
              ))}
            </div>
          </div>

          {/* Convenors */}
          <div>
            <h2 className="text-xl font-bold text-[var(--accent)] mb-8 flex items-center gap-2">
              <span>Convenors</span>
              <div className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-4" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {convenors.map((m, i) => (
                <TeamCard key={i} member={m} section="Convenor" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
