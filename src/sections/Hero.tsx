import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Sparkles, X, Images, Users, ChevronRight, Linkedin } from 'lucide-react';
import Stack from '../components/Stack';
import Marquee from '../components/Marquee';
import Folder from '../components/Folder';
import { Highlighter } from '../components/magicui/highlighter';
import { useTheme } from '../hooks/useTheme';
import CountUp from '../components/ui/count-up';

type ExpandedPanel = null | 'gallery' | 'team';

const galleryImages = [
    "/gallery/1.jpg",
    "/gallery/1 (1).jpg",
    "/gallery/2.jpg",
    "/gallery/2 (1).jpg",
    "/gallery/3.jpg",
    "/gallery/3 (1).jpg",
    "/gallery/4.jpg",
    "/gallery/4 (1).jpg",
    "/gallery/5.jpg",
    "/gallery/5 (1).jpg",
    "/gallery/6.jpg",
    "/gallery/6 (1).jpg",
];

export const facultyMembers = [
    { name: "Dr. Sourabh Kr. Das", role: "Principal", image: "/team/sourabh-das.jpg", linkedin: "https://www.kgec.edu.in/principal" },
    { name: "Prof. Dr. Santanu Das", role: "Chairman", image: "/team/santanu-das.jpg", linkedin: "https://www.linkedin.com/in/santanu-das-856ba328/" },
    { name: "Dr. Sudip Kr. Adhikary", role: "Secretary", image: "/team/sudip-adhikary.jpg", linkedin: "https://www.linkedin.com/in/sudip-kumar-adhikari-7549b02b/?locale=n" },
    { name: "Asst. Prof. Md Iqbal Quraishi", role: "Treasurer", image: "/team/iqbal.jpg", linkedin: "https://www.linkedin.com/in/md-iqbal-quraishi-9b8a2663/" },
    { name: "Dr. Himadri Sekhar Dutta", role: "Member", image: "/team/himadri.jpg", linkedin: "https://scholar.google.com/citations?user=GjTIhJ8AAAAJ&hl=en" },
    { name: "Dr. Barun Mandal", role: "Member", image: "/team/barun-mandal.jpg", linkedin: "https://www.researchgate.net/profile/Barun-Mandal" },
    { name: "Dr. Biswanath Chakraborty", role: "Member", image: "/team/biswanath.jpg", linkedin: "https://www.linkedin.com/in/dr-biswanath-chakraborty-8a861025/" },
];

export const leadingMembers = [
    { name: "Sarit Paira", role: "Additional Secretary", dept: "ECE, 4th Year", image: "/team/sarit-paira.jpg", linkedin: "https://www.linkedin.com/in/sarit-paira-134801242/" },
    { name: "Soumili Sahu", role: "Joint Secretary", dept: "EE, 4th Year", image: "/team/soumili-sahu.webp", linkedin: "https://www.linkedin.com/in/soumili-sahu-674485268/" },
    { name: "Rupam Mandal", role: "Joint Secretary", dept: "ECE, 4th Year", image: "/team/rupam-mandal.webp", linkedin: "https://www.linkedin.com/in/mandalrupam/" },
    { name: "Dyutimoy Bhuniya", role: "Joint Secretary", dept: "IT, 4th Year", image: "/team/dyutimoy.webp", linkedin: "https://www.linkedin.com/in/dyutimoy-bhunia-7241a1254/" },
    { name: "Saptarshi Chatterjee", role: "Web/Tech Lead", dept: "EE, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1764952583/Saptarshi_Chatterjee_EE_u8zhry.webp", linkedin: "https://www.linkedin.com/in/saptarshi-chatterjee-3a8270262/" },
    { name: "Indrakshi Chatterjee", role: "Web/Tech Lead", dept: "EE, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1765282152/WhatsApp_Image_2025-12-06_at_12.09.42_vqxbrq.jpg", linkedin: "https://www.linkedin.com/in/indrakshi-chatterjee-b02b97258/" },
    { name: "Puspendu Bar", role: "Public Relations & Sponsorship Head", dept: "IT, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1765282153/WhatsApp_Image_2025-12-06_at_12.09.59_mput7m.jpg", linkedin: "https://www.linkedin.com/in/puspendu-bar-73a149254/" },
    { name: "Udipta Maiti", role: "Public Relations & Sponsorship Head", dept: "ME, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1764953885/Udipta_Maiti_ME_nmnujy.webp", linkedin: "https://www.linkedin.com/in/udipta-maiti-88b193205/" },
    { name: "Arghya Bala", role: "Design Head", dept: "CSE, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1764952725/Arghya_Bala_CSE_rfki5t.webp", linkedin: "https://www.linkedin.com/in/arghya-bala-6a0bba253/" },
    { name: "Samya Halder", role: "Design Head", dept: "ECE, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1765282152/WhatsApp_Image_2025-12-06_at_12.22.41_udnisj.jpg", linkedin: "https://www.linkedin.com/in/vylarion/" },
    { name: "Ishika Senapati", role: "Internal Communication & Content Head", dept: "IT, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1764953144/Ishika_Senapati_IT_q1yo4s.webp", linkedin: "https://www.linkedin.com/in/ishika-senapati-1291a3254/" },
    { name: "Saikat Roy", role: "Internal Communication & Content Head", dept: "IT, 4th Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1764952995/IMG_3054_e84ab2.webp", linkedin: "https://www.linkedin.com/in/saikat-roy-5b0341281/" },
];

export const convenors = [
    { name: "Sanjib Roy", role: "Convenor", dept: "ME, 3rd Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1765289748/Screenshot_2025-12-09_at_7.45.33_PM_pawqon.png", linkedin: "https://www.linkedin.com/in/sanjib-roy-449260291/" },
    { name: "Nadira Sultana", role: "Convenor", dept: "IT, 3rd Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1765287311/WhatsApp_Image_2025-12-09_at_18.56.33_emeobm.jpg", linkedin: "https://www.linkedin.com/in/nadira-sultana-38b71028a/" },
    { name: "Shatadru Dhar", role: "Convenor", dept: "IT, 3rd Year", image: "https://res.cloudinary.com/dkxskaege/image/upload/v1765289844/Screenshot_2025-12-09_at_7.47.13_PM_ysslhx.png", linkedin: "https://www.linkedin.com/in/shatadru-dhar/" },
];

const allMembers = [...facultyMembers, ...leadingMembers, ...convenors];

interface Member {
    name: string;
    role: string;
    image: string;
    linkedin: string;
    dept?: string;
}

export default function Hero() {
    const [expanded, setExpanded] = useState<ExpandedPanel>(null);
    const [selectedMember, setSelectedMember] = useState<Member | null>(null);
    const { isDark } = useTheme();
    const underlineColor = isDark ? '#ffffff' : '#000000';

    // Lock body scroll when a panel is open
    useEffect(() => {
        if (expanded) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [expanded]);

    const handleExpand = (panel: ExpandedPanel) => {
        setExpanded(expanded === panel ? null : panel);
    };

    // Gallery expanded content — scrolling marquee rows
    const galleryExpandedContent = (
        <div className="animate-fade-in-up h-full flex flex-col relative z-[1] overflow-hidden">
            <div className="flex items-center gap-3.5 mb-6">
                <div className="w-11 h-11 rounded-xl bg-black/15 text-black flex items-center justify-center">
                    <Images size={22} />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-black mb-0.5">Event Gallery</h3>
                    <p className="text-base text-black/60">Highlights from our flagship events</p>
                </div>
            </div>
            <div className="flex flex-col gap-4 flex-1 justify-center">
                <Marquee className="[--duration:25s] [--gap:1rem]" pauseOnHover>
                    {galleryImages.map((src, i) => (
                        <div key={i} className="w-[280px] h-[200px] rounded-xl overflow-hidden border-2 border-black/10 shrink-0 transition-transform duration-300 hover:scale-105 cursor-pointer">
                            <img src={src} alt={`Event ${i + 1}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </Marquee>
                <Marquee className="[--duration:30s] [--gap:1rem]" reverse pauseOnHover>
                    {[...galleryImages].reverse().map((src, i) => (
                        <div key={i} className="w-[280px] h-[200px] rounded-xl overflow-hidden border-2 border-black/10 shrink-0 transition-transform duration-300 hover:scale-105 cursor-pointer">
                            <img src={src} alt={`Event ${i + 1}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </Marquee>
            </div>
        </div>
    );

    // Team expanded content (shared between desktop inline and mobile portal)
    const teamExpandedContent = (
        <div className="animate-fade-in-up h-full flex flex-col relative z-[1]">
            <div className="flex items-center gap-3.5 mb-7">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-dim)] text-[var(--accent)] flex items-center justify-center">
                    <Users size={22} />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-0.5">Our Team</h3>
                    <p className="text-base text-[var(--text-secondary)]">The people behind E-Cell KGEC</p>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-8 pb-4">
                {/* Faculty Section */}
                <div>
                    <h4 className="text-[1.35rem] font-bold text-[var(--accent)] mb-5 flex items-center gap-2">
                        <span>Faculty Body</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-4"></div>
                    </h4>
                    <div className="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">
                        {facultyMembers.map((m, i) => (
                            <div
                                key={i}
                                onClick={(e) => { e.stopPropagation(); setSelectedMember(m); }}
                                className="flex gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-glow)] items-center cursor-pointer group"
                            >
                                <div className="w-12 h-12 rounded-full bg-cover bg-center shrink-0 border border-[var(--border)] group-hover:scale-105 transition-transform" style={{ backgroundImage: `url(${m.image})` }}></div>
                                <div className="min-w-0">
                                    <h5 className="text-sm font-bold text-[var(--text-primary)] truncate" title={m.name}>{m.name}</h5>
                                    <p className="text-xs font-medium text-[var(--accent)] truncate">{m.role}</p>
                                    <div className="text-[var(--text-muted)] mt-1 group-hover:text-[#0077b5] transition-colors">
                                        <Linkedin size={14} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Leading Members Section */}
                <div className="mt-4">
                    <h4 className="text-[1.35rem] font-bold text-[var(--accent)] mb-5 flex items-center gap-2">
                        <span>Leading Members</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-4"></div>
                    </h4>
                    <div className="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">
                        {leadingMembers.map((m, i) => (
                            <div
                                key={i}
                                onClick={(e) => { e.stopPropagation(); setSelectedMember(m); }}
                                className="flex gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-glow)] items-center cursor-pointer group"
                            >
                                <div className="w-12 h-12 rounded-full bg-cover bg-center shrink-0 border border-[var(--border)] group-hover:scale-105 transition-transform" style={{ backgroundImage: `url(${m.image})` }}></div>
                                <div className="min-w-0">
                                    <h5 className="text-sm font-bold text-[var(--text-primary)] truncate" title={m.name}>{m.name}</h5>
                                    <p className="text-xs font-medium text-[var(--accent)] truncate">{m.role}</p>
                                    <p className="text-[10px] text-[var(--text-secondary)] truncate">{m.dept}</p>
                                    <div className="text-[var(--text-muted)] mt-1 group-hover:text-[#0077b5] transition-colors">
                                        <Linkedin size={14} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Convenors Section */}
                <div className="mt-4">
                    <h4 className="text-[1.35rem] font-bold text-[var(--accent)] mb-5 flex items-center gap-2">
                        <span>Conveners</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-4"></div>
                    </h4>
                    <div className="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">
                        {convenors.map((m, i) => (
                            <div
                                key={i}
                                onClick={(e) => { e.stopPropagation(); setSelectedMember(m); }}
                                className="flex gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-glow)] items-center cursor-pointer group"
                            >
                                <div className="w-12 h-12 rounded-full bg-cover bg-center shrink-0 border border-[var(--border)] group-hover:scale-105 transition-transform" style={{ backgroundImage: `url(${m.image})` }}></div>
                                <div className="min-w-0">
                                    <h5 className="text-sm font-bold text-[var(--text-primary)] truncate" title={m.name}>{m.name}</h5>
                                    <p className="text-xs font-medium text-[var(--accent)] truncate">{m.role}</p>
                                    <p className="text-[10px] text-[var(--text-secondary)] truncate">{m.dept}</p>
                                    <div className="text-[var(--text-muted)] mt-1 group-hover:text-[#0077b5] transition-colors">
                                        <Linkedin size={14} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <section className="relative min-h-screen flex items-stretch pt-[var(--navbar-height)]" id="hero">
            {/* Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Grid overlay */}
                <div className="absolute inset-0 z-[1] hero-grid-overlay" />
                <div className="absolute w-[500px] h-[500px] rounded-full bg-[var(--accent)] top-[-150px] right-[-50px] opacity-10 blur-[120px] animate-pulse-glow" />
                <div className="absolute w-[350px] h-[350px] rounded-full bg-[var(--accent)] bottom-[-80px] left-[-30px] opacity-[0.06] blur-[120px] animate-pulse-glow [animation-direction:reverse] [animation-duration:8s]" />
            </div>

            {/* ===== MOBILE PORTAL OVERLAY ===== */}
            {/* Renders at document.body to escape all section stacking contexts */}
            {expanded && createPortal(
                <>
                    {/* Backdrop — mobile only, desktop uses inline grid expansion */}
                    <div
                        className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm md:hidden"
                        onClick={() => setExpanded(null)}
                    />
                    {/* Expanded Panel — mobile only */}
                    <div
                        className={`fixed z-[9999] top-[90px] left-4 right-4 bottom-4 rounded-3xl shadow-2xl p-7 flex flex-col cursor-default md:hidden ${expanded === 'gallery' ? 'bg-[var(--accent)]' : 'bg-[var(--bg-secondary)] border border-[var(--border)]'}`}
                    >
                        <button
                            className={`absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all duration-150 hover:scale-110 cursor-pointer ${expanded === 'gallery' ? 'bg-black/30 text-white hover:bg-black/50' : 'bg-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--border-hover)]'}`}
                            onClick={() => setExpanded(null)}
                        >
                            <X size={20} />
                        </button>
                        {expanded === 'gallery' ? galleryExpandedContent : teamExpandedContent}
                    </div>
                </>,
                document.body
            )}

            <div className="relative z-[1] w-full pt-4 pb-4 flex flex-col max-w-[1200px] mx-auto px-6">
                {/* Bento Grid */}
                <div className="grid grid-cols-[1.4fr_1fr] grid-rows-[1fr_1fr] gap-4 flex-1 min-h-0 relative max-md:flex max-md:flex-col max-md:min-h-0">

                    {/* === LEFT BOX — Main Content === */}
                    <div className={`row-span-2 col-span-1 rounded-3xl border border-[var(--border)] overflow-hidden relative bg-[var(--bg-card)] flex items-center p-12 transition-all duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${expanded ? 'hidden' : 'max-md:w-full max-md:min-h-[500px] max-md:flex-1'}`}>
                        <div className="flex flex-col">
                            <div className="inline-flex items-center gap-2 px-[18px] py-2 bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.25)] rounded-full text-xs font-semibold text-[var(--accent)] uppercase tracking-wider mb-6 w-fit animate-fade-in-up">
                                <Sparkles size={14} />
                                Entrepreneurship Cell — KGEC
                            </div>

                            <h1 className="text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.12] mb-[18px] animate-fade-in-up [animation-delay:0.1s]">
                                Igniting the Spirit of{' '}
                                <Highlighter
                                    action="underline"
                                    color={underlineColor}
                                    className="bg-gradient-to-br from-[var(--accent)] via-[#ffd700] to-[var(--accent)] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient-shift font-extrabold inline-block"
                                >
                                    Innovation
                                </Highlighter>
                            </h1>

                            <p className="text-base max-w-[480px] mb-7 leading-relaxed animate-fade-in-up [animation-delay:0.2s]">
                                Empowering students to explore startups, leadership, creativity,
                                and business innovation. We turn ideas into impactful ventures.
                            </p>

                            <div className="flex items-center gap-3.5 mb-9 animate-fade-in-up [animation-delay:0.3s] max-md:flex-col max-md:items-start">
                                <a href="#events" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-semibold text-[0.95rem] rounded-full bg-[var(--accent)] text-black transition-all duration-250 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]">
                                    Explore Events <ArrowRight size={18} />
                                </a>
                                <a href="#about" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-semibold text-[0.95rem] rounded-full border-[1.5px] border-[var(--border-hover)] text-[var(--text-primary)] bg-transparent transition-all duration-250 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)]">
                                    Learn More
                                </a>
                            </div>

                            <div className="flex items-center gap-8 animate-fade-in-up [animation-delay:0.4s] max-sm:gap-5">
                                <div className="flex flex-col gap-0.5">
                                    <span>
                                    <CountUp to={10} className="text-[1.6rem] max-sm:text-xl font-extrabold text-[var(--accent)] tracking-tight" />
                                    <span className="text-[1.6rem] max-sm:text-xl text-[var(--accent)] uppercase tracking-wider">+</span>
                                    </span>
                                    <span className="text-[0.72rem] font-medium text-[var(--text-muted)] uppercase tracking-wider">Years Active</span>
                                </div>
                                <div className="w-px h-9 bg-[var(--border)]" />
                                <div className="flex flex-col gap-0.5">
                                    <span>
                                    <CountUp to={100} className="text-[1.6rem] max-sm:text-xl font-extrabold text-[var(--accent)] tracking-tight" />
                                    <span className="text-[1.6rem] max-sm:text-xl text-[var(--accent)] uppercase tracking-wider">+</span>
                                    </span>
                                    <span className="text-[0.72rem] font-medium text-[var(--text-muted)] uppercase tracking-wider">Events Hosted</span>
                                </div>
                                <div className="w-px h-9 bg-[var(--border)]" />
                                <div className="flex flex-col gap-0.5">
                                    <span>
                                    <CountUp to={20000} className="text-[1.6rem] max-sm:text-xl font-extrabold text-[var(--accent)] tracking-tight" />
                                    <span className="text-[1.6rem] max-sm:text-xl text-[var(--accent)] uppercase tracking-wider">+</span>
                                    </span>
                                    <span className="text-[0.72rem] font-medium text-[var(--text-muted)] uppercase tracking-wider">Atendees</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* === RIGHT TOP — Gallery Box === */}
                    {/* On mobile: click triggers portal overlay (no expansion here). On desktop: expands inline via grid. */}
                    <div
                        className={`rounded-3xl border overflow-hidden relative bg-[var(--accent)] border-[rgba(247,147,30,0.3)] cursor-pointer p-7 flex flex-col justify-center transition-all duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] max-md:w-full max-md:h-[250px] ${expanded === 'gallery' ? 'col-[1/-1] row-[1/-1] z-[2000] !cursor-default !p-11' : 'col-start-2 row-start-1'} ${expanded === 'team' ? 'hidden' : ''}`}
                        onClick={() => handleExpand('gallery')}
                    >
                        {expanded === 'gallery' && (
                            <button
                                className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center bg-black/30 text-white z-10 transition-all duration-150 hover:bg-black/50 hover:scale-110 cursor-pointer max-md:hidden"
                                onClick={(e) => { e.stopPropagation(); setExpanded(null); }}
                            >
                                <X size={20} />
                            </button>
                        )}

                        {/* Always show collapsed preview (mobile never shows expanded inline) */}
                        <div className={`flex items-center gap-4 h-full animate-fade-in relative z-[1] overflow-hidden ${expanded === 'gallery' ? 'max-md:flex md:hidden' : ''}`}>
                            <div className="flex-1 flex flex-col gap-2.5 min-w-0">
                                <div className="w-11 h-11 rounded-xl bg-black/15 text-black flex items-center justify-center shrink-0">
                                    <Images size={22} />
                                </div>
                                <h3 className="text-lg font-bold text-black">Event Gallery</h3>
                                <p className="text-sm text-black/60">Relive our best moments</p>
                                <div className="flex items-center gap-1 text-xs font-semibold text-black/70 mt-1">
                                    <span>View all</span>
                                    <ChevronRight size={14} />
                                </div>
                            </div>
                            <div className="w-[180px] h-[180px] max-md:w-[140px] max-md:h-[140px] max-[380px]:w-[110px] max-[380px]:h-[110px] shrink-0 relative" onClick={(e) => e.stopPropagation()}>
                                <Stack
                                    randomRotation={false}
                                    sensitivity={200}
                                    sendToBackOnClick={true}
                                    cards={galleryImages.map((src, i) => (
                                        <img key={i} src={src} alt={`Event ${i + 1}`} className="w-full h-full object-cover" />
                                    ))}
                                    autoplay
                                    autoplayDelay={1000}
                                    pauseOnHover={false}
                                />
                            </div>
                        </div>

                        {/* Desktop expanded content (inline) */}
                        {expanded === 'gallery' && (
                            <div className="hidden md:block h-full">
                                {galleryExpandedContent}
                            </div>
                        )}
                    </div>

                    {/* === RIGHT BOTTOM — Team Box === */}
                    {/* On mobile: click triggers portal overlay. On desktop: expands inline via grid. */}
                    <div
                        className={`rounded-3xl border border-[var(--border)] relative bg-[var(--bg-secondary)] cursor-pointer p-7 flex flex-col justify-center transition-all duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] max-md:w-full max-md:h-[250px] ${expanded === 'team' ? 'col-[1/-1] row-[1/-1] z-[2000] !cursor-default !p-11 overflow-hidden' : 'col-start-2 row-start-2'} ${expanded === 'gallery' ? 'hidden' : ''}`}
                        onClick={() => handleExpand('team')}
                    >
                        {expanded === 'team' && (
                            <button
                                className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--border)] text-[var(--text-primary)] z-10 transition-all duration-150 hover:bg-[var(--border-hover)] hover:scale-110 cursor-pointer max-md:hidden"
                                onClick={(e) => { e.stopPropagation(); setExpanded(null); }}
                            >
                                <X size={20} />
                            </button>
                        )}

                        {/* Always show collapsed preview */}
                        <div className={`flex items-center justify-between h-full w-full relative z-[1] overflow-hidden ${expanded === 'team' ? 'max-md:flex md:hidden' : ''}`}>
                            {/* Left Content */}
                            <div className="flex flex-col gap-3.5 flex-1 min-w-0">
                                <div className="w-11 h-11 rounded-xl bg-[var(--accent-dim)] text-[var(--accent)] flex items-center justify-center shrink-0">
                                    <Users size={22} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-0.5">Our Team</h3>
                                    <p className="text-sm text-[var(--text-secondary)]">Meet the changemakers</p>
                                </div>
                                <div className="flex items-center">
                                    {allMembers.slice(0, 4).map((m, i) => (
                                        <div key={i} className="w-9 h-9 rounded-full bg-cover bg-center border-2 border-[var(--bg-secondary)] -ml-2 first:ml-0" style={{ backgroundImage: `url(${m.image})`, zIndex: 10 - i }}>
                                        </div>
                                    ))}
                                    <span className="text-xs font-semibold text-[var(--text-muted)] ml-2.5">+{allMembers.length - 4} more</span>
                                </div>
                                <div className="flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] mt-1">
                                    <span>Meet all</span>
                                    <ChevronRight size={14} />
                                </div>
                            </div>

                            {/* Right Content: Folder — hidden on mobile */}
                            <div className="shrink-0 relative mt-[-10px] hidden md:block" onClick={(e) => e.stopPropagation()}>
                                <Folder
                                    color="#F7931E"
                                    size={1.1}
                                    items={[
                                        <div className="w-full h-full flex items-center justify-center bg-white rounded-lg border border-gray-200">
                                            <span className="text-[10px] font-bold text-black uppercase tracking-wider text-center px-1">Faculty<br />Body</span>
                                        </div>,
                                        <div className="w-full h-full flex items-center justify-center bg-white rounded-lg border border-gray-200">
                                            <span className="text-[10px] font-bold text-black uppercase tracking-wider text-center px-1">Convenors</span>
                                        </div>,
                                        <div className="w-full h-full flex items-center justify-center bg-white rounded-lg border border-gray-200">
                                            <span className="text-[10px] font-bold text-black uppercase tracking-wider text-center px-1">Leading<br />Members</span>
                                        </div>,
                                    ]}
                                />
                                <div className="absolute top-[110%] left-0 right-0 text-center pointer-events-none whitespace-nowrap">
                                    <span className="text-[10px] font-medium text-[var(--text-muted)] opacity-60">View Cards</span>
                                </div>
                            </div>
                        </div>

                        {/* Desktop expanded content (inline) */}
                        {expanded === 'team' && (
                            <div className="hidden md:block h-full">
                                {teamExpandedContent}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Profile Modal — also via portal to escape stacking contexts */}
            {selectedMember && createPortal(
                <div
                    className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
                    onClick={() => setSelectedMember(null)}
                >
                    <div
                        className="relative w-full max-w-sm bg-[var(--bg-card)] border border-[var(--accent)] rounded-3xl p-8 shadow-2xl animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-2"
                            onClick={() => setSelectedMember(null)}
                        >
                            <X size={24} />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            <div
                                className="w-32 h-32 rounded-full bg-cover bg-center border-4 border-[var(--bg-secondary)] shadow-xl mb-6"
                                style={{ backgroundImage: `url(${selectedMember.image})` }}
                            />

                            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">{selectedMember.name}</h3>
                            <div className="inline-block px-4 py-1.5 rounded-full bg-[var(--accent-dim)] border border-[rgba(247,147,30,0.3)] mb-4">
                                <span className="text-sm font-bold text-[var(--accent)] uppercase tracking-wide">{selectedMember.role}</span>
                            </div>

                            {(selectedMember as any).dept && (
                                <p className="text-[var(--text-secondary)] font-medium mb-6">{(selectedMember as any).dept}</p>
                            )}

                            <a
                                href={selectedMember.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0077b5] text-white font-semibold transition-all hover:bg-[#006396] hover:scale-105 hover:shadow-lg"
                            >
                                <Linkedin size={20} />
                                Connect on LinkedIn
                            </a>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
}
