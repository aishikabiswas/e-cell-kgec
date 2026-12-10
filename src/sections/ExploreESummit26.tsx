import { Link } from 'react-router-dom';
import { Brain, HelpCircle, Briefcase, Mic, ArrowRight } from 'lucide-react';
import { Highlighter } from '../components/magicui/highlighter';

const eSummitEvents = [
  {
    title: 'Cipher',
    desc: 'An immersive cryptic crossword and business puzzle solving quest designed to stretch your logic and business awareness to their absolute limits.',
    icon: <Brain className="w-6 h-6" />,
    badge: 'Logic & Puzzle',
    img: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'BizQuiz',
    desc: 'The ultimate business trivia showdown covering startup histories, finance innovations, brand stories, and global market trends.',
    icon: <HelpCircle className="w-6 h-6" />,
    badge: 'Trivia & Brand',
    img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Chase the Case',
    desc: 'Solve complex, real-world case studies designed by top industry firms, presenting your strategic blueprints to an elite panel of experts.',
    icon: <Briefcase className="w-6 h-6" />,
    badge: 'Strategy & Consulting',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Speakers Session',
    desc: 'Inspirational keynotes and fireside chats with visionary founders, industry leaders, and tech trailblazers shaping tomorrow.',
    icon: <Mic className="w-6 h-6" />,
    badge: 'Keynotes & Panel',
    img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600&auto=format&fit=crop',
  },
];

export default function ExploreESummit26() {
  return (
    <section className="relative py-20 bg-[var(--bg-secondary)] overflow-hidden" id="explore-esummit">
      {/* Grid Overlay */}
      <div className="absolute inset-0 hero-grid-overlay opacity-40 pointer-events-none z-0" />
      
      {/* Glow blobs */}
      <div className="absolute -top-32 left-[-60px] w-[500px] h-[400px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-[120px] pointer-events-none z-0 animate-pulse-glow" />
      <div className="absolute bottom-[-80px] right-[-40px] w-[350px] h-[280px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[100px] pointer-events-none z-0 animate-pulse-glow [animation-direction:reverse] [animation-duration:8s]" />

      <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest">
              Upcoming Flagship
            </span>
          </div>

          <h2 className="text-[clamp(2.2rem,5vw,3rem)] font-extrabold leading-tight tracking-tight text-[var(--text-primary)] mb-4">
            Explore <Highlighter action="highlight" color="#F7931E">E-Summit-26</Highlighter>
          </h2>
          
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base">
            Get a sneak peek into the major competitions, strategic hackathons, and visionary speaker forums
            crafting the landscape of innovation this year.
          </p>
        </div>

        {/* 4 Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {eSummitEvents.map((event, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col bg-[var(--bg-card)] rounded-[1.5rem] border border-[var(--border)] overflow-hidden transition-all duration-300 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-glow)] hover:-translate-y-1"
            >
              {/* Event Image Banner */}
              <div className="relative h-40 w-full overflow-hidden">
                <img
                  src={event.img}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] to-transparent" />
                
                {/* Event Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-block px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider bg-black/60 text-[var(--accent)] border border-[var(--accent)]/20 backdrop-blur-sm">
                    {event.badge}
                  </span>
                </div>
              </div>

              {/* Content area */}
              <div className="flex flex-col flex-grow p-6 pt-4">
                {/* Icon & Title Row */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-[var(--accent-dim)] text-[var(--accent)] shrink-0 transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:text-black">
                    {event.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {event.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed flex-grow">
                  {event.desc}
                </p>
              </div>

              {/* Interactive glow border effect */}
              <div className="absolute inset-0 rounded-[1.5rem] pointer-events-none border border-transparent group-hover:border-[var(--accent)]/30 transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Explore More Button */}
        <div className="text-center">
          <Link
            to="/e-summit-26"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 font-bold text-[1rem] rounded-full bg-[var(--accent)] text-black transition-all duration-250 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)] group"
          >
            <span>Explore More</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
