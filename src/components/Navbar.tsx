import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

const navItems = [
  { label: "About", href: "/#about" },
  {
    label: "Events",
    href: "/#events",
    dropdown: [
      { label: "E-Summit", href: "/events/e-summit" },
      { label: "Egnition", href: "/events/egnition" },
      { label: "Lumora", href: "/events/lumora" },
    ],
  },
  { label: "Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className="fixed top-0 left-0 right-0 h-[72px] z-50 flex items-center"
        style={{
          background: "var(--bg-navbar)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderBottom: "1px solid var(--glass-border)",
        }}
      >
        <div className="flex items-center justify-between w-full max-w-[1200px] mx-auto px-4">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-lg text-[var(--text-primary)]"
          >
            <img
              src="/ecell-logo.jpeg"
              alt="E-Cell KGEC"
              className="w-10 h-10 rounded-full object-cover"
            />
            <span>
              E-Cell <span className="text-[var(--accent)]">KGEC</span>
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                <a
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg
                  text-sm font-medium text-[var(--text-secondary)]
                  hover:text-[var(--text-primary)]
                  transition"
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                  )}
                </a>

                {/* Desktop Dropdown */}
                {item.dropdown && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 mt-2 min-w-[220px]
                    rounded-xl p-2 opacity-0 invisible
                    group-hover:opacity-100 group-hover:visible
                    transition shadow-xl"
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block px-3 py-2 rounded-lg text-sm
                        text-[var(--text-secondary)]
                        hover:text-[var(--accent)]
                        hover:bg-[var(--accent-dim)]
                        transition"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-2 ">
            <AnimatedThemeToggler/>

            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className="h-0.5 w-6 bg-[var(--text-primary)]" />
              <span className="h-0.5 w-6 bg-[var(--text-primary)]" />
              <span className="h-0.5 w-6 bg-[var(--text-primary)]" />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{
            background: "var(--bg-primary)",
            paddingTop: "72px",
          }}
        >
          <div className="px-6 pt-6 space-y-2">

            {navItems.map((item) => (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between py-3
                  text-lg text-[var(--text-primary)]"
                  onClick={() =>
                    item.dropdown
                      ? setOpenDropdown(
                          openDropdown === item.label ? null : item.label
                        )
                      : (window.location.href = item.href)
                  }
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      className={`transition-transform ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {/* Mobile Dropdown */}
                {item.dropdown && openDropdown === item.label && (
                  <div className="pl-4 pb-2 space-y-2">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block text-[var(--text-secondary)] hover:text-[var(--accent)]"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      )}
    </>
  );
}