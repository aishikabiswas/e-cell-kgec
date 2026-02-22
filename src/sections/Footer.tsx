// import { Github, Linkedin, Instagram, Facebook, ArrowUpRight } from 'lucide-react';

// const footerLinks = {
//     'Quick Links': [
//         { label: 'Home', href: '#hero' },
//         { label: 'About', href: '#about' },
//         { label: 'Events', href: '#events' },
//         { label: 'Team', href: '#team' },
//         { label: 'Contact', href: '#contact' },
//     ],
//     'Resources': [
//         { label: 'Startup Guide', href: '#' },
//         { label: 'Mentorship Program', href: '#' },
//         { label: 'Blog', href: '#' },
//         { label: 'Newsletter', href: '#' },
//     ],
//     'Connect': [
//         { label: 'KGEC Official', href: 'https://kgec.edu.in', external: true },
//         { label: 'LinkedIn', href: '#', external: true },
//         { label: 'Instagram', href: '#', external: true },
//         { label: 'GitHub', href: '#', external: true },
//     ],
// };

// const socialLinks = [
//     { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/company/kgec-e-cell/', label: 'LinkedIn' },
//     { icon: <Instagram size={18} />, href: 'https://www.instagram.com/kgec.ecell/', label: 'Instagram' },
//     { icon: <Facebook size={18} />, href: 'https://www.facebook.com/KGEC.ECELL', label: 'Facebook' },
// ];

// export default function Footer() {
//     return (
//         <footer className="pt-20 pb-8 border-t border-[var(--border)] bg-[var(--bg-primary)]">
//             <div className="max-w-[1200px] mx-auto px-6">
//                 <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-16">
//                     {/* Brand */}
//                     <div>
//                         <div className="flex items-center gap-2.5 mb-5">
//                             <img src="/ecell-logo.jpeg" alt="E-Cell KGEC" className="w-10 h-10 rounded-full object-cover" />
//                             <span className="text-lg font-bold text-[var(--text-primary)]">
//                                 E-Cell <span className="text-[var(--accent)]">KGEC</span>
//                             </span>
//                         </div>
//                         <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-6 max-w-xs">
//                             Empowering innovation, leadership, and startup culture at
//                             Kalyani Government Engineering College.
//                         </p>
//                         <div className="flex items-center gap-3">
//                             {socialLinks.map((social) => (
//                                 <a
//                                     key={social.label}
//                                     href={social.href}
//                                     aria-label={social.label}
//                                     className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)]"
//                                 >
//                                     {social.icon}
//                                 </a>
//                             ))}
//                         </div>
//                     </div>

//                     {/* Link Columns */}
//                     {Object.entries(footerLinks).map(([title, links]) => (
//                         <div key={title} >
//                             <h4 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-5">{title}</h4>
//                             <ul className="flex flex-col gap-3">
//                                 {links.map((link) => (
//                                     <li key={link.label}>
//                                         <a
//                                             href={link.href}
//                                             className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
//                                             target={(link as any).external ? '_blank' : undefined}
//                                         >
//                                             {link.label}
//                                             {(link as any).external && <ArrowUpRight size={12} />}
//                                         </a>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     ))}
//                 </div>

//                 <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--border)]">
//                     <p className="text-xs text-[var(--text-muted)]">© {new Date().getFullYear()} E-Cell KGEC. All rights reserved.</p>
//                     <p className="text-xs text-[var(--text-muted)]">Built with ❤️ by the E-Cell Tech Team</p>
//                 </div>
//             </div>
//         </footer>
//     );
// }
import { useState } from 'react';
import { Github, Linkedin, Instagram, Facebook, ArrowUpRight, ChevronDown } from 'lucide-react';

const footerLinks = {
    'Quick Links': [
        { label: 'Home', href: '#hero' },
        { label: 'About', href: '#about' },
        { label: 'Events', href: '#events' },
        { label: 'Team', href: '#team' },
        { label: 'Contact', href: '#contact' },
    ],
    'Resources': [
        { label: 'Startup Guide', href: '#' },
        { label: 'Mentorship Program', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Newsletter', href: '#' },
    ],
    'Connect': [
        { label: 'KGEC Official', href: 'https://kgec.edu.in', external: true },
        { label: 'LinkedIn', href: '#', external: true },
        { label: 'Instagram', href: '#', external: true },
        { label: 'GitHub', href: '#', external: true },
    ],
};

const socialLinks = [
    { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/company/kgec-e-cell/', label: 'LinkedIn' },
    { icon: <Instagram size={18} />, href: 'https://www.instagram.com/kgec.ecell/', label: 'Instagram' },
    { icon: <Facebook size={18} />, href: 'https://www.facebook.com/KGEC.ECELL', label: 'Facebook' },
];

function AccordionSection({ title, links }: { title: string; links: typeof footerLinks['Quick Links'] }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-b border-[var(--border)]">
            <button
                onClick={() => setOpen(prev => !prev)}
                className="w-full flex items-center justify-between py-4 text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider"
            >
                {title}
                <ChevronDown
                    size={16}
                    className={`text-[var(--text-muted)] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                />
            </button>
            <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: open ? `${links.length * 44}px` : '0px' }}
            >
                <ul className="flex flex-col gap-3 pb-4">
                    {links.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
                                target={(link as any).external ? '_blank' : undefined}
                                rel={(link as any).external ? 'noopener noreferrer' : undefined}
                            >
                                {link.label}
                                {(link as any).external && <ArrowUpRight size={12} />}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="pt-16 pb-8 border-t border-[var(--border)] bg-[var(--bg-primary)]">
            <div className="max-w-[1200px] mx-auto px-6">

                {/* ── Brand block — always visible ── */}
                <div className="flex flex-col items-center text-center md:hidden mb-8">
                    <div className="flex items-center gap-2.5 mb-4">
                        <img src="/ecell-logo.jpeg" alt="E-Cell KGEC" className="w-10 h-10 rounded-full object-cover" />
                        <span className="text-lg font-bold text-[var(--text-primary)]">
                            E-Cell <span className="text-[var(--accent)]">KGEC</span>
                        </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-5 max-w-xs">
                        Empowering innovation, leadership, and startup culture at
                        Kalyani Government Engineering College.
                    </p>
                    {/* Social icons row */}
                    <div className="flex items-center gap-3 mb-8">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                aria-label={social.label}
                                className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)]"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* ── Mobile: accordion link sections ── */}
                <div className="md:hidden border-t border-[var(--border)] mb-8">
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <AccordionSection key={title} title={title} links={links} />
                    ))}
                </div>

                {/* ── Desktop: original 4-col grid ── */}
                <div className="hidden md:grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-16">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-5">
                            <img src="/ecell-logo.jpeg" alt="E-Cell KGEC" className="w-10 h-10 rounded-full object-cover" />
                            <span className="text-lg font-bold text-[var(--text-primary)]">
                                E-Cell <span className="text-[var(--accent)]">KGEC</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-6 max-w-xs">
                            Empowering innovation, leadership, and startup culture at
                            Kalyani Government Engineering College.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-dim)]"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-5">{title}</h4>
                            <ul className="flex flex-col gap-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
                                            target={(link as any).external ? '_blank' : undefined}
                                            rel={(link as any).external ? 'noopener noreferrer' : undefined}
                                        >
                                            {link.label}
                                            {(link as any).external && <ArrowUpRight size={12} />}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* ── Bottom bar ── */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-2 pt-8 border-t border-[var(--border)]">
                    <p className="text-xs text-[var(--text-muted)]">© {new Date().getFullYear()} E-Cell KGEC. All rights reserved.</p>
                    <p className="text-xs text-[var(--text-muted)]">Built with ❤️ by the E-Cell Tech Team</p>
                </div>
            </div>
        </footer>
    );
}