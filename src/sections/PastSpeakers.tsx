// import { useState, useEffect, useRef } from 'react';
// import { Linkedin, ChevronLeft, ChevronRight } from 'lucide-react';

// const members = [
//     {
//         imgurl: '/speakers/Pauline-Laravoire.jpg',
//         name: 'Pauline Laravoire',
//         title: 'Sustainability at Techno India Group',
//         linkedinUrl: 'https://www.linkedin.com/in/paulinelaravoire',
//     },
//     {
//         imgurl: '/speakers/Vishnu-Mohta.webp',
//         name: 'Vishnu Mohta',
//         title: 'Co-Founder at Hoichoi TV',
//         linkedinUrl: 'https://www.linkedin.com/in/vishnumohta/',
//     },
//     {
//         imgurl: '/speakers/Smriti-Tomar.jpg',
//         name: 'Smriti Tomar',
//         title: 'Co-Founder & CEO at StackWealth',
//         linkedinUrl: 'https://www.linkedin.com/in/smrititomar/',
//     },
//     {
//         imgurl: '/speakers/Pranab-Dan.jpg',
//         name: 'Pranab Kumar Dan',
//         title: 'Professor at IIT, Kharagpur',
//         linkedinUrl: 'https://www.linkedin.com/in/pranab-dan-66a2b6134/',
//     },
//     {
//         imgurl: '/speakers/Vivek-Dahiya.webp',
//         name: 'Vivek Dahiya',
//         title: 'Associate at Australian Trade Mark Attorney',
//         linkedinUrl: 'https://www.linkedin.com/in/vivek-dahiya/',
//     },
//     {
//         imgurl: '/speakers/Rajeev-YSR.jpg',
//         name: 'Rajeev YSR',
//         title: 'CEO at ThunderPlus',
//         linkedinUrl: 'https://www.linkedin.com/in/rajeevysr/',
//     },
//     {
//         imgurl: '/speakers/Saurabh-Jain.jpg',
//         name: 'Saurabh Jain',
//         title: 'Founder at Fun2Do Labs',
//         linkedinUrl: 'https://www.linkedin.com/in/saurabhskj/',
//     },
//     {
//         imgurl: '/speakers/ridhima-arora.webp',
//         name: 'Ridhima Arora',
//         title: 'Founder at Namhya Foods',
//         linkedinUrl: 'https://www.linkedin.com/in/ridhima-arora-65b51423/',
//     },
//     {
//         imgurl: '/speakers/paresh-gupta.jpg',
//         name: 'Paresh Gupta',
//         title: 'Founder & Chairman at GCEC Global Foundation',
//         linkedinUrl: 'https://www.linkedin.com/in/pareshgupta1/',
//     },
//     {
//         imgurl: '/speakers/jaya-jha.webp',
//         name: 'Jaya Jha',
//         title: 'Head of Product at Give',
//         linkedinUrl: 'https://www.linkedin.com/in/jayajha/',
//     },
//     {
//         imgurl: '/speakers/Arijit-Bhattacharyya.webp',
//         name: 'Arijit Bhattacharyya',
//         title: 'Founder & CEO at Virtualinfocom',
//         linkedinUrl: 'https://www.linkedin.com/in/arijitbhattacharyya/',
//     },
//     {
//         imgurl: '/speakers/garima-mehta.jpg',
//         name: 'Garima Mehta',
//         title: 'UX Lead at SilverFern',
//         linkedinUrl: 'https://www.linkedin.com/in/qalamkaari-garima/',
//     },
//     {
//         imgurl: '/speakers/Deepak-Pareek.jpg',
//         name: 'Deepak Pareek',
//         title: 'Co-Founder & Creative Producer at Iceberg Creations',
//         linkedinUrl: 'https://www.linkedin.com/in/dkpareek/',
//     },
// ];

// // Triple the array so we can loop seamlessly in both directions
// const looped = [...members, ...members, ...members];
// const CARD_WIDTH = 220;
// const CARD_GAP = 20;
// const CARD_STEP = CARD_WIDTH + CARD_GAP;
// // Start in the middle copy so we can go backward too
// const INITIAL_OFFSET = members.length;

// function SpeakerCard({ member }: { member: typeof members[0] }) {
//     const [hovered, setHovered] = useState(false);

//     return (
//         <div
//             className="relative w-[220px] shrink-0 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-glow)] hover:-translate-y-1"
//             onMouseEnter={() => setHovered(true)}
//             onMouseLeave={() => setHovered(false)}
//         >
//             <div className="relative w-full h-[240px] overflow-hidden">
//                 <img
//                     src={member.imgurl}
//                     alt={member.name}
//                     className={`w-full h-full object-cover object-top transition-transform duration-500 ${hovered ? 'scale-105' : 'scale-100'}`}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
//                 <a
//                     href={member.linkedinUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     onClick={(e) => e.stopPropagation()}
//                     className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0077b5] text-white flex items-center justify-center transition-all duration-200 shadow-lg ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}
//                 >
//                     <Linkedin size={16} />
//                 </a>
//             </div>
//             <div className="px-4 py-4">
//                 <h3 className={`text-sm font-bold leading-snug mb-1 transition-colors ${hovered ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}`}>
//                     {member.name}
//                 </h3>
//                 <p className="text-[11px] text-[var(--text-secondary)] leading-snug line-clamp-2">
//                     {member.title}
//                 </p>
//             </div>
//         </div>
//     );
// }

// export default function PastSpeakers() {
//     const [offset, setOffset] = useState(INITIAL_OFFSET);
//     const [animated, setAnimated] = useState(true);
//     const [paused, setPaused] = useState(false);
//     const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

//     // When offset drifts outside the middle copy, silently reset without animation
//     useEffect(() => {
//         if (offset >= members.length * 2) {
//             // Reached end of second copy — jump back to same position in first copy (no animation)
//             setTimeout(() => {
//                 setAnimated(false);
//                 setOffset(offset - members.length);
//             }, 400);
//         } else if (offset < members.length) {
//             // Went before middle copy — jump forward to same position in second copy (no animation)
//             setTimeout(() => {
//                 setAnimated(false);
//                 setOffset(offset + members.length);
//             }, 400);
//         }
//     }, [offset]);

//     // Re-enable animation after the silent jump
//     useEffect(() => {
//         if (!animated) {
//             const t = setTimeout(() => setAnimated(true), 20);
//             return () => clearTimeout(t);
//         }
//     }, [animated]);

//     const next = () => setOffset(prev => prev + 1);
//     const prev = () => setOffset(prev => prev - 1);

//     useEffect(() => {
//         if (!paused) {
//             intervalRef.current = setInterval(next, 1200);
//         }
//         return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
//     }, [paused]);

//     // Dot position relative to the middle copy
//     const dotIndex = ((offset - members.length) % members.length + members.length) % members.length;

//     return (
//         <section className="relative py-24 bg-[var(--bg-primary)] overflow-hidden" id="past-speakers">
//             {/* Ambient glow */}
//             <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[130px] pointer-events-none z-0 animate-pulse-glow" />
//             <div className="absolute bottom-[-60px] left-[-80px] w-[400px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.04] blur-[100px] pointer-events-none z-0 animate-pulse-glow [animation-direction:reverse] [animation-duration:9s]" />

//             {/* Heading */}
//             <div className="relative z-10 text-center mb-14 max-w-4xl mx-auto px-6">
//                 <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-5">
//                     Voices That Inspire
//                 </span>
//                 <h2 className="text-[clamp(2.2rem,4.5vw,3rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)]">
//                     Our{' '}
//                     <span className="bg-gradient-to-br from-[var(--accent)] via-[#ffd700] to-[var(--accent)] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient-shift">
//                         Past Speakers
//                     </span>
//                 </h2>
//                 <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] max-w-xl mx-auto">
//                     Industry leaders, founders, and visionaries who've graced the E-Cell KGEC stage.
//                 </p>
//             </div>

//             {/* Carousel with arrows on left/right */}
//             <div
//                 className="relative z-10 flex items-center gap-3 px-2"
//                 onMouseEnter={() => setPaused(true)}
//                 onMouseLeave={() => setPaused(false)}
//             >
//                 {/* Left arrow */}
//                 <button
//                     onClick={prev}
//                     className="shrink-0 w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)] z-10"
//                 >
//                     <ChevronLeft size={18} />
//                 </button>

//                 {/* Track */}
//                 <div className="relative flex-1 overflow-hidden">
//                     {/* Left fade */}
//                     <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 z-10 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
//                     {/* Right fade */}
//                     <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 z-10 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />

//                     <div
//                         className="flex gap-5 py-2"
//                         style={{
//                             transform: `translateX(-${offset * CARD_STEP}px)`,
//                             transition: animated ? 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
//                             width: `${looped.length * CARD_STEP}px`,
//                         }}
//                     >
//                         {looped.map((m, i) => (
//                             <SpeakerCard key={i} member={m} />
//                         ))}
//                     </div>
//                 </div>

//                 {/* Right arrow */}
//                 <button
//                     onClick={next}
//                     className="shrink-0 w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)] z-10"
//                 >
//                     <ChevronRight size={18} />
//                 </button>
//             </div>

//             {/* Dot indicators */}
//             <div className="relative z-10 flex items-center justify-center gap-1.5 mt-6">
//                 {members.map((_, i) => (
//                     <button
//                         key={i}
//                         onClick={() => setOffset(members.length + i)}
//                         className={`rounded-full transition-all duration-300 ${i === dotIndex ? 'w-5 h-2 bg-[var(--accent)]' : 'w-2 h-2 bg-[var(--border-hover)]'}`}
//                     />
//                 ))}
//             </div>
//         </section>
//     );
// }

import { useState, useEffect, useRef } from 'react';
import { Linkedin, ChevronLeft, ChevronRight } from 'lucide-react';

const members = [
    {
        imgurl: '/speakers/Pauline-Laravoire.jpg',
        name: 'Pauline Laravoire',
        title: 'Sustainability at Techno India Group',
        linkedinUrl: 'https://www.linkedin.com/in/paulinelaravoire',
    },
    {
        imgurl: '/speakers/Vishnu-Mohta.webp',
        name: 'Vishnu Mohta',
        title: 'Co-Founder at Hoichoi TV',
        linkedinUrl: 'https://www.linkedin.com/in/vishnumohta/',
    },
    {
        imgurl: '/speakers/Smriti-Tomar.jpg',
        name: 'Smriti Tomar',
        title: 'Co-Founder & CEO at StackWealth',
        linkedinUrl: 'https://www.linkedin.com/in/smrititomar/',
    },
    {
        imgurl: '/speakers/Pranab-Dan.jpg',
        name: 'Pranab Kumar Dan',
        title: 'Professor at IIT, Kharagpur',
        linkedinUrl: 'https://www.linkedin.com/in/pranab-dan-66a2b6134/',
    },
    {
        imgurl: '/speakers/Vivek-Dahiya.webp',
        name: 'Vivek Dahiya',
        title: 'Associate at Australian Trade Mark Attorney',
        linkedinUrl: 'https://www.linkedin.com/in/vivek-dahiya/',
    },
    {
        imgurl: '/speakers/Rajeev-YSR.jpg',
        name: 'Rajeev YSR',
        title: 'CEO at ThunderPlus',
        linkedinUrl: 'https://www.linkedin.com/in/rajeevysr/',
    },
    {
        imgurl: '/speakers/Saurabh-Jain.jpg',
        name: 'Saurabh Jain',
        title: 'Founder at Fun2Do Labs',
        linkedinUrl: 'https://www.linkedin.com/in/saurabhskj/',
    },
    {
        imgurl: '/speakers/ridhima-arora.webp',
        name: 'Ridhima Arora',
        title: 'Founder at Namhya Foods',
        linkedinUrl: 'https://www.linkedin.com/in/ridhima-arora-65b51423/',
    },
    {
        imgurl: '/speakers/paresh-gupta.jpg',
        name: 'Paresh Gupta',
        title: 'Founder & Chairman at GCEC Global Foundation',
        linkedinUrl: 'https://www.linkedin.com/in/pareshgupta1/',
    },
    {
        imgurl: '/speakers/jaya-jha.webp',
        name: 'Jaya Jha',
        title: 'Head of Product at Give',
        linkedinUrl: 'https://www.linkedin.com/in/jayajha/',
    },
    {
        imgurl: '/speakers/Arijit-Bhattacharyya.webp',
        name: 'Arijit Bhattacharyya',
        title: 'Founder & CEO at Virtualinfocom',
        linkedinUrl: 'https://www.linkedin.com/in/arijitbhattacharyya/',
    },
    {
        imgurl: '/speakers/garima-mehta.jpg',
        name: 'Garima Mehta',
        title: 'UX Lead at SilverFern',
        linkedinUrl: 'https://www.linkedin.com/in/qalamkaari-garima/',
    },
    {
        imgurl: '/speakers/Deepak-Pareek.jpg',
        name: 'Deepak Pareek',
        title: 'Co-Founder & Creative Producer at Iceberg Creations',
        linkedinUrl: 'https://www.linkedin.com/in/dkpareek/',
    },
];

// Triple the array so we can loop seamlessly in both directions
const looped = [...members, ...members, ...members];
const CARD_WIDTH = 220;
const CARD_GAP = 20;
const CARD_STEP = CARD_WIDTH + CARD_GAP;
// Start in the middle copy so we can go backward too
const INITIAL_OFFSET = members.length;

function SpeakerCard({ member }: { member: typeof members[0] }) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className="relative w-[220px] shrink-0 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-glow)] hover:-translate-y-1"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className="relative w-full h-[240px] overflow-hidden">
                <img
                    src={member.imgurl}
                    alt={member.name}
                    className={`w-full h-full object-cover object-top transition-transform duration-500 ${hovered ? 'scale-105' : 'scale-100'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0077b5] text-white flex items-center justify-center transition-all duration-200 shadow-lg ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}
                >
                    <Linkedin size={16} />
                </a>
            </div>
            <div className="px-4 py-4">
                <h3 className={`text-sm font-bold leading-snug mb-1 transition-colors ${hovered ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}`}>
                    {member.name}
                </h3>
                <p className="text-[11px] text-[var(--text-secondary)] leading-snug line-clamp-2">
                    {member.title}
                </p>
            </div>
        </div>
    );
}

export default function PastSpeakers() {
    const [offset, setOffset] = useState(INITIAL_OFFSET);
    const [animated, setAnimated] = useState(true);
    const [paused, setPaused] = useState(false);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [mobileShift, setMobileShift] = useState(0);

    // Calculate the extra centering shift needed on mobile
    useEffect(() => {
        const calculate = () => {
            if (trackRef.current) {
                const containerWidth = trackRef.current.offsetWidth;
                // On desktop many cards are visible so no extra centering needed.
                // On mobile we want the active card centred: shift = (containerWidth - CARD_WIDTH) / 2
                // We only apply this when the container is narrower than ~2 cards wide.
                if (containerWidth < CARD_WIDTH * 2 + CARD_GAP) {
                    setMobileShift((containerWidth - CARD_WIDTH) / 2);
                } else {
                    setMobileShift(0);
                }
            }
        };
        calculate();
        window.addEventListener('resize', calculate);
        return () => window.removeEventListener('resize', calculate);
    }, []);

    // When offset drifts outside the middle copy, silently reset without animation
    useEffect(() => {
        if (offset >= members.length * 2) {
            setTimeout(() => {
                setAnimated(false);
                setOffset(offset - members.length);
            }, 400);
        } else if (offset < members.length) {
            setTimeout(() => {
                setAnimated(false);
                setOffset(offset + members.length);
            }, 400);
        }
    }, [offset]);

    // Re-enable animation after the silent jump
    useEffect(() => {
        if (!animated) {
            const t = setTimeout(() => setAnimated(true), 20);
            return () => clearTimeout(t);
        }
    }, [animated]);

    const next = () => setOffset(prev => prev + 1);
    const prev = () => setOffset(prev => prev - 1);

    useEffect(() => {
        if (!paused) {
            intervalRef.current = setInterval(next, 1200);
        }
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, [paused]);

    // Dot position relative to the middle copy
    const dotIndex = ((offset - members.length) % members.length + members.length) % members.length;

    return (
        <section className="relative py-24 bg-[var(--bg-primary)] overflow-hidden" id="past-speakers">
            {/* Ambient glow */}
            <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[var(--accent)] opacity-[0.06] blur-[130px] pointer-events-none z-0 animate-pulse-glow" />
            <div className="absolute bottom-[-60px] left-[-80px] w-[400px] h-[300px] rounded-full bg-[var(--accent)] opacity-[0.04] blur-[100px] pointer-events-none z-0 animate-pulse-glow [animation-direction:reverse] [animation-duration:9s]" />

            {/* Heading */}
            <div className="relative z-10 text-center mb-14 max-w-4xl mx-auto px-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-5">
                    Voices That Inspire
                </span>
                <h2 className="text-[clamp(2.2rem,4.5vw,3rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)]">
                    Our{' '}
                    <span className="bg-gradient-to-br from-[var(--accent)] via-[#ffd700] to-[var(--accent)] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient-shift">
                        Past Speakers
                    </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] max-w-xl mx-auto">
                    Industry leaders, founders, and visionaries who've graced the E-Cell KGEC stage.
                </p>
            </div>

            {/* Carousel with arrows on left/right */}
            <div
                className="relative z-10 flex items-center gap-3 px-2"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                {/* Left arrow */}
                <button
                    onClick={prev}
                    className="shrink-0 w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)] z-10"
                >
                    <ChevronLeft size={18} />
                </button>

                {/* Track */}
                <div ref={trackRef} className="relative flex-1 overflow-hidden">
                    {/* Left fade */}
                    <div className="hidden md:flex pointer-events-none absolute left-0 top-0 bottom-0 w-10 z-10 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
                    {/* Right fade */}
                    <div className="hidden md:flex pointer-events-none absolute right-0 top-0 bottom-0 w-10 z-10 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />

                    <div
                        className="flex gap-5 py-2"
                        style={{
                            // mobileShift centres the active card on narrow screens; is 0 on desktop
                            transform: `translateX(calc(${mobileShift}px - ${offset * CARD_STEP}px))`,
                            transition: animated ? 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
                            width: `${looped.length * CARD_STEP}px`,
                        }}
                    >
                        {looped.map((m, i) => (
                            <SpeakerCard key={i} member={m} />
                        ))}
                    </div>
                </div>

                {/* Right arrow */}
                <button
                    onClick={next}
                    className="shrink-0 w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)] z-10"
                >
                    <ChevronRight size={18} />
                </button>
            </div>

            {/* Dot indicators */}
            <div className="relative z-10 flex items-center justify-center gap-1.5 mt-6">
                {members.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setOffset(members.length + i)}
                        className={`rounded-full transition-all duration-300 ${i === dotIndex ? 'w-5 h-2 bg-[var(--accent)]' : 'w-2 h-2 bg-[var(--border-hover)]'}`}
                    />
                ))}
            </div>
        </section>
    );
}